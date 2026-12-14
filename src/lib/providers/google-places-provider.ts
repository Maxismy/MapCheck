import type {
  CompetitorSummary,
  LatLng,
  PlaceListing,
  ResolvedMapsLink,
} from '@/types';
import { ProviderError, type PlacesDataProvider } from './types';

const PLACES_API_BASE = 'https://places.googleapis.com/v1';

// Strict field masks prevent accidental Enterprise+Atmosphere escalation where unnecessary
const PLACE_DETAILS_FIELD_MASK = [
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
  'reviews.rating',
  'reviews.publishTime',
  'reviews.relativePublishTimeDescription',
].join(',');

// Nearby Search stays on Enterprise SKU by omitting reviews/editorialSummary
const NEARBY_FIELD_MASK = [
  'places.id',
  'places.displayName',
  'places.rating',
  'places.userRatingCount',
].join(',');

interface GooglePlaceResponse {
  id: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  location?: { latitude?: number; longitude?: number };
  primaryType?: string;
  primaryTypeDisplayName?: { text?: string };
  types?: string[];
  businessStatus?: string;
  nationalPhoneNumber?: string;
  websiteUri?: string;
  regularOpeningHours?: { weekdayDescriptions?: string[] };
  photos?: Array<{ widthPx?: number; heightPx?: number }>;
  rating?: number;
  userRatingCount?: number;
  reviews?: Array<{
    rating?: number;
    publishTime?: string;
    relativePublishTimeDescription?: string;
  }>;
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
  ): Promise<T> {
    let response: Response;
    try {
      response = await fetch(`${PLACES_API_BASE}${path}`, {
        ...init,
        signal: AbortSignal.timeout(8000),
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': this.apiKey,
          'X-Goog-FieldMask': fieldMask,
          ...(init.headers || {}),
        },
      });
    } catch {
      throw new ProviderError(
        'Google Places request timed out or could not connect. Please try again.',
        504,
      );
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

    if (!response.ok) {
      throw new ProviderError(
        'Google Places service is temporarily unavailable. Please try again shortly.',
        502,
      );
    }

    return (await response.json()) as T;
  }

  private async resolvePlaceIdViaTextSearch(
    queryText: string,
    coords?: LatLng,
  ): Promise<string> {
    const body: Record<string, unknown> = {
      textQuery: queryText,
      maxResultCount: 1,
    };

    if (coords) {
      body.locationBias = {
        circle: {
          center: { latitude: coords.lat, longitude: coords.lng },
          radius: 500.0,
        },
      };
    }

    const data = await this.fetchGoogle<{ places?: Array<{ id?: string }> }>(
      '/places:searchText',
      { method: 'POST', body: JSON.stringify(body) },
      'places.id', // Essentials IDs-Only SKU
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

  private async fetchPlaceDetails(placeId: string): Promise<PlaceListing> {
    if (!/^[A-Za-z0-9_-]{8,128}$/.test(placeId)) {
      throw new ProviderError('Invalid Google Place ID format.', 400);
    }

    const raw = await this.fetchGoogle<GooglePlaceResponse>(
      `/places/${encodeURIComponent(placeId)}`,
      { method: 'GET' },
      PLACE_DETAILS_FIELD_MASK,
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
      })),
    };
  }

  private async fetchNearbyCompetitors(listing: PlaceListing): Promise<CompetitorSummary[]> {
    if (!listing.location || !listing.primaryType) {
      return [];
    }

    try {
      const data = await this.fetchGoogle<{ places?: GooglePlaceResponse[] }>(
        '/places:searchNearby',
        {
          method: 'POST',
          body: JSON.stringify({
            includedPrimaryTypes: [listing.primaryType],
            maxResultCount: 10,
            locationRestriction: {
              circle: {
                center: {
                  latitude: listing.location.lat,
                  longitude: listing.location.lng,
                },
                radius: 2000.0,
              },
            },
          }),
        },
        NEARBY_FIELD_MASK,
      );

      return (data.places ?? [])
        .filter((p) => p.id && p.id !== listing.placeId)
        .map((p) => ({
          placeId: p.id,
          displayName: p.displayName?.text || 'Nearby Listing',
          rating: p.rating,
          userRatingCount: p.userRatingCount,
        }));
    } catch {
      // Competitor lookup failure should not fail the primary listing report
      return [];
    }
  }

  async resolveListingAndCompetitors(resolved: ResolvedMapsLink) {
    const placeId =
      resolved.placeId ??
      (await this.resolvePlaceIdViaTextSearch(
        resolved.queryText || '',
        resolved.coords,
      ));

    const listing = await this.fetchPlaceDetails(placeId);
    const competitors = await this.fetchNearbyCompetitors(listing);

    return { listing, competitors };
  }
}
