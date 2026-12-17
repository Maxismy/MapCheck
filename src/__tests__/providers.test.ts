import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  GooglePlacesProvider,
  NEARBY_FIELD_MASK,
  PLACE_DETAILS_ENTERPRISE_FIELD_MASK,
  PLACE_DETAILS_FIELD_MASK,
  TEXT_SEARCH_FIELD_MASK,
} from '@/lib/providers/google-places-provider';
import { MockDataProvider } from '@/lib/providers/mock-provider';
import { ProviderError } from '@/lib/providers/types';

describe('MockDataProvider', () => {
  it('serves demo-* presets and rejects non-preset lookups honestly with 503', async () => {
    const provider = new MockDataProvider();

    const preset = await provider.resolveListingAndCompetitors({
      originalInput: 'https://maps.app.goo.gl/demo-society',
      extractedUrl: 'https://maps.app.goo.gl/demo-society',
      resolvedUrl: 'https://maps.app.goo.gl/demo-society',
      placeId: 'mock_demo-society',
      resolutionMethod: 'mock_preset',
    });
    expect(preset.listing.primaryType).toBe('housing_complex');

    // Returned bundles are cloned safely so mutations do not leak across requests
    preset.listing.displayName = 'Mutated';
    const freshPreset = await provider.resolveListingAndCompetitors({
      originalInput: 'https://maps.app.goo.gl/demo-society',
      extractedUrl: 'https://maps.app.goo.gl/demo-society',
      resolvedUrl: 'https://maps.app.goo.gl/demo-society',
      placeId: 'mock_demo-society',
      resolutionMethod: 'mock_preset',
    });
    expect(freshPreset.listing.displayName).toContain('Greenwood Residency');

    await expect(
      provider.resolveListingAndCompetitors({
        originalInput: 'Ganesh Kirana Store',
        extractedUrl: 'Ganesh Kirana Store',
        resolvedUrl: 'Ganesh Kirana Store',
        queryText: 'Ganesh Kirana Store',
        resolutionMethod: 'text_search',
      }),
    ).rejects.toMatchObject({ status: 503 });
  });
});

describe('GooglePlacesProvider', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('pins exact cost-tier field masks so accidental billing escalations fail CI', () => {
    expect(TEXT_SEARCH_FIELD_MASK).toBe('places.id');
    expect(NEARBY_FIELD_MASK).toBe(
      'places.id,places.displayName,places.primaryTypeDisplayName,places.rating,places.userRatingCount',
    );
    expect(PLACE_DETAILS_ENTERPRISE_FIELD_MASK).toBe(
      'id,displayName,formattedAddress,location,primaryType,primaryTypeDisplayName,types,businessStatus,nationalPhoneNumber,websiteUri,regularOpeningHours.weekdayDescriptions,photos.widthPx,photos.heightPx,rating,userRatingCount',
    );
    expect(PLACE_DETAILS_FIELD_MASK).toBe(
      `${PLACE_DETAILS_ENTERPRISE_FIELD_MASK},reviews.rating,reviews.publishTime,reviews.relativePublishTimeDescription,reviews.text`,
    );
  });

  it('uses pageSize/regionCode for searchText, DISTANCE/1000m for searchNearby, and supports disabling reviews', async () => {
    vi.stubEnv('GOOGLE_PLACES_INCLUDE_REVIEWS', 'false');

    const fetchMock = vi
      .fn()
      // 1. places:searchText
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ places: [{ id: 'ChIJTargetPlace123' }] }), {
          status: 200,
        }),
      )
      // 2. Place Details
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'ChIJTargetPlace123',
            displayName: { text: 'Ganesh Chai Corner' },
            formattedAddress: '12th Main, Bengaluru',
            location: { latitude: 12.9716, longitude: 77.5946 },
            primaryType: 'cafe',
            primaryTypeDisplayName: { text: 'Cafe' },
            types: ['cafe', 'food'],
            businessStatus: 'OPERATIONAL',
            nationalPhoneNumber: '098450 11111',
            regularOpeningHours: { weekdayDescriptions: ['Mon: 8-8'] },
            photos: [{ widthPx: 1200, heightPx: 900 }],
            rating: 4.5,
            userRatingCount: 42,
          }),
          { status: 200 },
        ),
      )
      // 3. places:searchNearby
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            places: [
              { id: 'ChIJTargetPlace123', displayName: { text: 'Self' } },
              {
                id: 'ChIJComp1',
                displayName: { text: 'Neighbour Cafe' },
                primaryTypeDisplayName: { text: 'Tea House' },
                rating: 4.3,
                userRatingCount: 80,
              },
            ],
          }),
          { status: 200 },
        ),
      );

    vi.stubGlobal('fetch', fetchMock);

    const provider = new GooglePlacesProvider('test-api-key');
    const result = await provider.resolveListingAndCompetitors({
      originalInput: 'Ganesh Chai Corner Bengaluru',
      extractedUrl: 'Ganesh Chai Corner Bengaluru',
      resolvedUrl: 'Ganesh Chai Corner Bengaluru',
      queryText: 'Ganesh Chai Corner Bengaluru',
      coords: { lat: 12.9716, lng: 77.5946 },
      resolutionMethod: 'text_search',
    });

    expect(fetchMock).toHaveBeenCalledTimes(3);

    const searchTextInit = fetchMock.mock.calls[0][1] as RequestInit;
    const searchTextBody = JSON.parse(String(searchTextInit.body)) as Record<string, unknown>;
    expect(searchTextBody.pageSize).toBe(1);
    expect(searchTextBody.regionCode).toBe('IN');
    expect(searchTextBody.maxResultCount).toBeUndefined();
    expect((searchTextInit.headers as Record<string, string>)['X-Goog-FieldMask']).toBe(
      TEXT_SEARCH_FIELD_MASK,
    );

    const detailsHeaders = (fetchMock.mock.calls[1][1] as RequestInit)
      .headers as Record<string, string>;
    expect(detailsHeaders['X-Goog-FieldMask']).toBe(PLACE_DETAILS_ENTERPRISE_FIELD_MASK);

    const nearbyInit = fetchMock.mock.calls[2][1] as RequestInit;
    const nearbyBody = JSON.parse(String(nearbyInit.body)) as {
      rankPreference?: string;
      locationRestriction?: { circle?: { radius?: number } };
    };
    expect(nearbyBody.rankPreference).toBe('DISTANCE');
    expect(nearbyBody.locationRestriction?.circle?.radius).toBe(1000.0);

    expect(result.competitors).toEqual([
      {
        placeId: 'ChIJComp1',
        displayName: 'Neighbour Cafe',
        categoryLabel: 'Tea House',
        rating: 4.3,
        userRatingCount: 80,
      },
    ]);
  });

  it('falls back to text search once when a URL placeId returns 404 stale ID', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const fetchMock = vi
      .fn()
      // 1. Stale placeId 404
      .mockResolvedValueOnce(
        new Response('{"error":{"message":"Place not found"}}', { status: 404 }),
      )
      // 2. Fallback searchText
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ places: [{ id: 'ChIJFreshPlaceId999' }] }), {
          status: 200,
        }),
      )
      // 3. Fresh details
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'ChIJFreshPlaceId999',
            displayName: { text: 'Fresh Chai Stall' },
            types: ['cafe'],
          }),
          { status: 200 },
        ),
      );

    vi.stubGlobal('fetch', fetchMock);

    const provider = new GooglePlacesProvider('test-api-key');
    const result = await provider.resolveListingAndCompetitors({
      originalInput: 'https://www.google.com/maps/place/Fresh+Chai+Stall/...',
      extractedUrl: 'https://www.google.com/maps/place/Fresh+Chai+Stall/...',
      resolvedUrl: 'https://www.google.com/maps/place/Fresh+Chai+Stall/...',
      placeId: 'ChIJStalePlaceId000',
      queryText: 'Fresh Chai Stall',
      resolutionMethod: 'direct_url',
    });

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(result.listing.placeId).toBe('ChIJFreshPlaceId999');
    expect(warnSpy).toHaveBeenCalled();
  });

  it('rejects malformed Place IDs and handles 429, 404, malformed JSON, and timeouts cleanly', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const provider = new GooglePlacesProvider('super-secret-api-key');

    await expect(
      provider.resolveListingAndCompetitors({
        originalInput: 'bad',
        extractedUrl: 'bad',
        resolvedUrl: 'bad',
        placeId: '../etc/passwd',
        resolutionMethod: 'direct_url',
      }),
    ).rejects.toMatchObject({ status: 400 });

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('Quota exceeded on project', { status: 429 }))
      .mockResolvedValueOnce(new Response('Not found', { status: 404 }))
      .mockResolvedValueOnce(new Response('{invalid json', { status: 200 }))
      // Retry path tests: 2 sequential 500s -> 502, then 2 sequential network failures -> 504
      .mockResolvedValueOnce(new Response('upstream error 1', { status: 500 }))
      .mockResolvedValueOnce(new Response('upstream error 2', { status: 500 }))
      // Schema mismatch: missing required id string -> 502
      .mockResolvedValueOnce(new Response(JSON.stringify({ wrongShape: true }), { status: 200 }))
      .mockRejectedValueOnce(new Error('network timeout 1'))
      .mockRejectedValueOnce(new Error('network timeout 2'));
    vi.stubGlobal('fetch', fetchMock);

    await expect(
      provider.resolveListingAndCompetitors({
        originalInput: 'id',
        extractedUrl: 'id',
        resolvedUrl: 'id',
        placeId: 'ChIJValidPlaceId123',
        resolutionMethod: 'direct_url',
      }),
    ).rejects.toMatchObject({ status: 429 });

    await expect(
      provider.resolveListingAndCompetitors({
        originalInput: 'id',
        extractedUrl: 'id',
        resolvedUrl: 'id',
        placeId: 'ChIJValidPlaceId123',
        resolutionMethod: 'direct_url',
      }),
    ).rejects.toMatchObject({ status: 404 });

    await expect(
      provider.resolveListingAndCompetitors({
        originalInput: 'id',
        extractedUrl: 'id',
        resolvedUrl: 'id',
        placeId: 'ChIJValidPlaceId123',
        resolutionMethod: 'direct_url',
      }),
    ).rejects.toMatchObject({ status: 502 });

    await expect(
      provider.resolveListingAndCompetitors({
        originalInput: 'id',
        extractedUrl: 'id',
        resolvedUrl: 'id',
        placeId: 'ChIJValidPlaceId123',
        resolutionMethod: 'direct_url',
      }),
    ).rejects.toMatchObject({ status: 502 });

    await expect(
      provider.resolveListingAndCompetitors({
        originalInput: 'id',
        extractedUrl: 'id',
        resolvedUrl: 'id',
        placeId: 'ChIJValidPlaceId123',
        resolutionMethod: 'direct_url',
      }),
    ).rejects.toMatchObject({ status: 502 });

    await expect(
      provider.resolveListingAndCompetitors({
        originalInput: 'id',
        extractedUrl: 'id',
        resolvedUrl: 'id',
        placeId: 'ChIJValidPlaceId123',
        resolutionMethod: 'direct_url',
      }),
    ).rejects.toBeInstanceOf(ProviderError);

    const logText = warnSpy.mock.calls.map((c) => String(c[0])).join('\n');
    expect(logText).toContain('Quota exceeded');
    expect(logText).not.toContain('super-secret-api-key');
  });

  it('logs and skips without failing primary report if searchNearby throws', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'ChIJOnlyDetails123',
            displayName: { text: 'Solo Store' },
            location: { latitude: 19.0, longitude: 72.8 },
            primaryType: 'store',
            types: ['store'],
          }),
          { status: 200 },
        ),
      )
      .mockRejectedValueOnce(new Error('Nearby failure'));
    vi.stubGlobal('fetch', fetchMock);

    const provider = new GooglePlacesProvider('test-api-key');
    const result = await provider.resolveListingAndCompetitors({
      originalInput: 'id',
      extractedUrl: 'id',
      resolvedUrl: 'id',
      placeId: 'ChIJOnlyDetails123',
      resolutionMethod: 'direct_url',
    });

    expect(result.listing.displayName).toBe('Solo Store');
    expect(result.competitors).toEqual([]);
    expect(warnSpy).toHaveBeenCalled();
  });
});
