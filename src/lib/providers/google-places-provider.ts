import { z } from 'zod';
import { SCORING_CONFIG } from '@/lib/audit/scoring-config';
import { logEvent } from '@/lib/observability/logger';
import type {
  CompetitorAvailabilityReason,
  CompetitorSummary,
  LatLng,
  PlaceListing,
  ResolvedMapsLink,
} from '@/types';
import { ProviderError, type PlacesDataProvider } from './types';

const PLACES_API_BASE = 'https://places.googleapis.com/v1';

// Text Search stays on Essentials IDs-Only SKU (10,000 free/month)
export const TEXT_SEARCH_FIELD_MASK = 'places.id';

// Enterprise SKU base fields (1,000 free/month; $20/1k after free cap)
export const PLACE_DETAILS_ENTERPRISE_FIELD_MASK = [
  'id',
  'displayName',
  'formattedAddress',
  'location',
  'primaryType',
  'primaryTypeDisplayName',
  'types',
  'businessStatus',
  'nationalPhoneNumber',
  'websiteUri',
  'regularOpeningHours.weekdayDescriptions',
  'photos.widthPx',
  'photos.heightPx',
  'rating',
  'userRatingCount',
].join(',');

// Adding reviews upgrades Details to Enterprise+Atmosphere (1,000 free/month; $25/1k after).
// Set GOOGLE_PLACES_INCLUDE_REVIEWS=false to stay on the cheaper Enterprise tier above 1k/mo.
export const PLACE_DETAILS_FIELD_MASK = [
  PLACE_DETAILS_ENTERPRISE_FIELD_MASK,
  'reviews.rating',
  'reviews.publishTime',
  'reviews.relativePublishTimeDescription',
  'reviews.text',
].join(',');

// Nearby Search stays on Enterprise SKU by omitting reviews/editorialSummary
export const NEARBY_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.primaryTypeDisplayName',
  'places.rating',
  'places.userRatingCount',
].join(',');

const LocalizedTextSchema = z.object({ text: z.string().optional() }).passthrough();

export const GooglePlaceResponseSchema = z
  .object({
    id: z.string(),
    displayName: LocalizedTextSchema.optional(),
    formattedAddress: z.string().optional(),
    location: z
      .object({
        latitude: z.number().optional(),
        longitude: z.number().optional(),
      })
      .passthrough()
      .optional(),
    primaryType: z.string().optional(),
    primaryTypeDisplayName: LocalizedTextSchema.optional(),
    types: z.array(z.string()).optional(),
    businessStatus: z.string().optional(),
    nationalPhoneNumber: z.string().optional(),
    websiteUri: z.string().optional(),
    regularOpeningHours: z
      .object({
        weekdayDescriptions: z.array(z.string()).optional(),
      })
      .passthrough()
      .optional(),
    photos: z
      .array(
        z
          .object({
            widthPx: z.number().optional(),
            heightPx: z.number().optional(),
          })
          .passthrough(),
      )
      .optional(),
    rating: z.number().optional(),
    userRatingCount: z.number().optional(),
    reviews: z
      .array(
        z
          .object({
            rating: z.number().optional(),
            publishTime: z.string().optional(),
            relativePublishTimeDescription: z.string().optional(),
            text: LocalizedTextSchema.optional(),
            originalText: LocalizedTextSchema.optional(),
          })
          .passthrough(),
      )
      .optional(),
  })
  .passthrough();

export const GoogleSearchTextResponseSchema = z
  .object({
    places: z
      .array(z.object({ id: z.string().optional() }).passthrough())
      .optional(),
  })
  .passthrough();

export const GoogleNearbyResponseSchema = z
  .object({
    places: z.array(GooglePlaceResponseSchema).optional(),
  })
  .passthrough();

type GooglePlaceResponse = z.infer<typeof GooglePlaceResponseSchema>;

function jitterDelayMs(): number {
  return 150 + Math.floor(Math.random() * 200);
}

export class GooglePlacesProvider implements PlacesDataProvider {
  readonly source = 'google_places' as const;
  private readonly apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async fetchGoogle<T>(
    path: string,
    init: RequestInit,
    fieldMask: string,
    schema: z.ZodType<T>,
    deadlineAt: number,
  ): Promise<T> {
    const maxAttempts = 2;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const remainingMs = deadlineAt - Date.now();
      if (remainingMs <= 400) {
        throw new ProviderError(
          'Google Maps took too long to respond. Please try again in a moment.',
          504,
        );
      }

      const timeoutMs = Math.min(7000, remainingMs);
      let response: Response;
      try {
        response = await fetch(`${PLACES_API_BASE}${path}`, {
          ...init,
          signal: AbortSignal.timeout(timeoutMs),
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': this.apiKey,
            'X-Goog-FieldMask': fieldMask,
            ...(init.headers || {}),
          },
        });
      } catch {
        if (attempt < maxAttempts && deadlineAt - Date.now() > 1500) {
          await new Promise((r) => setTimeout(r, jitterDelayMs()));
          continue;
        }
        throw new ProviderError(
          'Google Places request timed out or could not connect. Please try again.',
          504,
        );
      }

      if (!response.ok) {
        let bodySnippet = '';
        try {
          bodySnippet = (await response.text()).slice(0, 300);
        } catch {
          // Ignore body read failure
        }
        logEvent('warn', 'google_places_http_error', {
          path,
          status: response.status,
          attempt,
          bodySnippet,
        });

        if (response.status >= 500 && attempt < maxAttempts && deadlineAt - Date.now() > 1500) {
          await new Promise((r) => setTimeout(r, jitterDelayMs()));
          continue;
        }

        if (response.status === 429) {
          throw new ProviderError(
            'Our free daily Google Maps lookup limit has been reached. Please try again later.',
            429,
          );
        }

        if (response.status === 404) {
          throw new ProviderError(
            'We could not find that place on Google Maps. Please verify the link and try again.',
            404,
          );
        }

        throw new ProviderError(
          'Google Places service is temporarily unavailable. Please try again shortly.',
          502,
        );
      }

      let jsonBody: unknown;
      try {
        jsonBody = await response.json();
      } catch {
        logEvent('warn', 'google_places_malformed_json', { path });
        throw new ProviderError(
          'Google Places returned an unreadable response. Please try again.',
          502,
        );
      }

      const parsed = schema.safeParse(jsonBody);
      if (!parsed.success) {
        logEvent('warn', 'google_places_schema_mismatch', { path });
        throw new ProviderError(
          'Google Places returned an unexpected response shape. Please try again.',
          502,
        );
      }

      return parsed.data;
    }

    throw new ProviderError(
      'Google Places service is temporarily unavailable. Please try again shortly.',
      502,
    );
  }

  private async resolvePlaceIdViaTextSearch(
    queryText: string,
    coords: LatLng | undefined,
    deadlineAt: number,
  ): Promise<string> {
    const body: Record<string, unknown> = {
      textQuery: queryText,
      pageSize: 1,
      regionCode: 'IN',
    };

    if (coords) {
      body.locationBias = {
        circle: {
          center: { latitude: coords.lat, longitude: coords.lng },
          radius: 500.0,
        },
      };
    }

    const data = await this.fetchGoogle(
      '/places:searchText',
      { method: 'POST', body: JSON.stringify(body) },
      TEXT_SEARCH_FIELD_MASK,
      GoogleSearchTextResponseSchema,
      deadlineAt,
    );

    const placeId = data.places?.[0]?.id;
    if (!placeId) {
      throw new ProviderError(
        'We could not match that link to a specific Google Maps listing. Try sharing the exact place link from the Google Maps app.',
        404,
      );
    }

    return placeId;
  }

  private async fetchPlaceDetails(
    placeId: string,
    deadlineAt: number,
  ): Promise<PlaceListing> {
    if (!/^[A-Za-z0-9_-]{8,128}$/.test(placeId)) {
      throw new ProviderError('Invalid Google Place ID format.', 400);
    }

    const detailsMask =
      process.env.GOOGLE_PLACES_INCLUDE_REVIEWS === 'false'
        ? PLACE_DETAILS_ENTERPRISE_FIELD_MASK
        : PLACE_DETAILS_FIELD_MASK;

    const raw = await this.fetchGoogle(
      `/places/${encodeURIComponent(placeId)}`,
      { method: 'GET' },
      detailsMask,
      GooglePlaceResponseSchema,
      deadlineAt,
    );

    return {
      placeId: raw.id,
      displayName: raw.displayName?.text || 'Unnamed Listing',
      formattedAddress: raw.formattedAddress,
      location:
        raw.location?.latitude !== undefined && raw.location?.longitude !== undefined
          ? { lat: raw.location.latitude, lng: raw.location.longitude }
          : undefined,
      primaryType: raw.primaryType,
      primaryTypeDisplayName: raw.primaryTypeDisplayName?.text,
      types: raw.types ?? [],
      businessStatus: raw.businessStatus,
      nationalPhoneNumber: raw.nationalPhoneNumber,
      websiteUri: raw.websiteUri,
      hasRegularOpeningHours: Boolean(raw.regularOpeningHours?.weekdayDescriptions?.length),
      weekdayDescriptions: raw.regularOpeningHours?.weekdayDescriptions,
      photos: (raw.photos ?? []).map((p) => ({
        widthPx: p.widthPx ?? 0,
        heightPx: p.heightPx ?? 0,
      })),
      rating: raw.rating,
      userRatingCount: raw.userRatingCount,
      reviews: (raw.reviews ?? []).map((r) => ({
        rating: r.rating ?? 0,
        publishTime: r.publishTime,
        relativePublishTimeDescription: r.relativePublishTimeDescription,
        text: r.text?.text ?? r.originalText?.text,
      })),
    };
  }

  private async fetchNearbyCompetitors(
    listing: PlaceListing,
    deadlineAt: number,
  ): Promise<{
    competitors: CompetitorSummary[];
    availabilityReason: CompetitorAvailabilityReason;
  }> {
    if (!listing.location || !listing.primaryType) {
      return {
        competitors: [],
        availabilityReason: 'missing_location_or_category',
      };
    }

    try {
      const data = await this.fetchGoogle(
        '/places:searchNearby',
        {
          method: 'POST',
          body: JSON.stringify({
            includedPrimaryTypes: [listing.primaryType],
            maxResultCount: 10,
            rankPreference: 'DISTANCE',
            locationRestriction: {
              circle: {
                center: {
                  latitude: listing.location.lat,
                  longitude: listing.location.lng,
                },
                radius: SCORING_CONFIG.competitiveness.radiusMeters,
              },
            },
          }),
        },
        NEARBY_FIELD_MASK,
        GoogleNearbyResponseSchema,
        deadlineAt,
      );

      const competitors = (data.places ?? [])
        .filter((p: GooglePlaceResponse) => p.id && p.id !== listing.placeId)
        .map((p: GooglePlaceResponse) => ({
          placeId: p.id,
          displayName: p.displayName?.text || 'Nearby Listing',
          categoryLabel: p.primaryTypeDisplayName?.text,
          rating: p.rating,
          userRatingCount: p.userRatingCount,
        }));

      return {
        competitors,
        availabilityReason: competitors.length > 0 ? 'available' : 'no_matches',
      };
    } catch (err) {
      logEvent('warn', 'google_places_nearby_failed', {
        reason: err instanceof Error ? err.message : 'unknown',
      });
      // Competitor lookup failure should not fail the primary listing report
      return {
        competitors: [],
        availabilityReason: 'lookup_failed',
      };
    }
  }

  async resolveListingAndCompetitors(resolved: ResolvedMapsLink) {
    const deadlineAt = Date.now() + 24_000;
    const reviewsIncluded = process.env.GOOGLE_PLACES_INCLUDE_REVIEWS !== 'false';
    let listing: PlaceListing;
    if (resolved.placeId) {
      try {
        listing = await this.fetchPlaceDetails(resolved.placeId, deadlineAt);
      } catch (err) {
        if (
          err instanceof ProviderError &&
          err.status === 404 &&
          resolved.queryText
        ) {
          const fallbackId = await this.resolvePlaceIdViaTextSearch(
            resolved.queryText,
            resolved.coords,
            deadlineAt,
          );
          listing = await this.fetchPlaceDetails(fallbackId, deadlineAt);
        } else {
          throw err;
        }
      }
    } else {
      const placeId = await this.resolvePlaceIdViaTextSearch(
        resolved.queryText || '',
        resolved.coords,
        deadlineAt,
      );
      listing = await this.fetchPlaceDetails(placeId, deadlineAt);
    }

    const { competitors, availabilityReason } = await this.fetchNearbyCompetitors(
      listing,
      deadlineAt,
    );
    return {
      listing,
      competitors,
      competitorAvailabilityReason: availabilityReason,
      reviewsIncluded,
    };
  }
}
