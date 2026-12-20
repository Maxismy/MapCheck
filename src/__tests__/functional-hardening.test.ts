import { afterEach, describe, expect, it, vi } from 'vitest';
import { computeAeoSignals } from '@/lib/audit/aeo';
import { generateDeterministicActions } from '@/lib/audit/actions';
import { buildVisibilityReportFromResolved } from '@/lib/audit/report';
import { SCORING_CONFIG } from '@/lib/audit/scoring-config';
import { scoreListing } from '@/lib/audit/scoring';
import { GooglePlacesProvider } from '@/lib/providers/google-places-provider';
import { saveBoundedScoreHistory } from '@/lib/storage/safe-storage';
import { buildRecheckIcsContent } from '@/lib/utils/calendar';
import type { PlaceListing } from '@/types';

const BASE_LISTING: PlaceListing = {
  placeId: 'ChIJHardeningTest001',
  displayName: 'Meera Kirana Store',
  formattedAddress: 'MG Road, Kothrud, Pune',
  location: { lat: 18.5074, lng: 73.8077 },
  primaryType: 'grocery_store',
  primaryTypeDisplayName: 'Grocery Store',
  types: ['grocery_store', 'store'],
  businessStatus: 'OPERATIONAL',
  nationalPhoneNumber: '09876543210',
  websiteUri: 'https://wa.me/919876543210',
  hasRegularOpeningHours: true,
  photos: Array.from({ length: 8 }, () => ({ widthPx: 1080, heightPx: 810 })),
  rating: 4.2,
  userRatingCount: 20,
  reviews: [{ rating: 5, publishTime: new Date(Date.UTC(2026, 11, 1)).toISOString() }],
};

describe('functional review hardening', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('maintains SCORING_CONFIG weight and section max-point invariants', () => {
    const w = SCORING_CONFIG.weights;
    expect(w.profile + w.photos + w.reviews + w.competitiveness).toBe(100);

    const p = SCORING_CONFIG.profile;
    // Note: profile_name_clean (10) is an extra hygiene check; core operational fields sum cleanly
    expect(p.operationalPoints + p.phonePoints + p.hoursPoints + p.websitePoints + p.categoryPoints).toBe(100);

    expect(SCORING_CONFIG.photos.countMaxPoints + SCORING_CONFIG.photos.qualityMaxPoints).toBe(100);
    expect(
      SCORING_CONFIG.reviews.ratingMaxPoints +
        SCORING_CONFIG.reviews.volumeMaxPoints +
        SCORING_CONFIG.reviews.recencyMaxPoints,
    ).toBe(100);
    expect(
      SCORING_CONFIG.competitiveness.ratingMaxPoints +
        SCORING_CONFIG.competitiveness.reviewsMaxPoints,
    ).toBe(100);
  });

  it('treats missing businessStatus as na instead of operational pass', () => {
    const missingStatus = scoreListing(
      { ...BASE_LISTING, businessStatus: undefined },
      [],
      Date.UTC(2026, 11, 10),
    );
    const statusCheck = missingStatus.sections
      .find((s) => s.id === 'profile')
      ?.checks.find((c) => c.id === 'profile_operational');
    expect(statusCheck?.status).toBe('na');
    expect(statusCheck?.maxPoints).toBe(0);

    const tempClosed = scoreListing(
      { ...BASE_LISTING, businessStatus: 'CLOSED_TEMPORARILY' },
      [],
      Date.UTC(2026, 11, 10),
    );
    expect(
      tempClosed.sections
        .find((s) => s.id === 'profile')
        ?.checks.find((c) => c.id === 'profile_operational')?.status,
    ).toBe('fail');
  });

  it('accepts recent review timestamps only within [nowMs - 90d, nowMs]', () => {
    const nowMs = Date.UTC(2026, 11, 20, 12, 0, 0);
    const dayMs = 24 * 60 * 60 * 1000;

    const futureOnly = scoreListing(
      {
        ...BASE_LISTING,
        userRatingCount: 1,
        reviews: [{ rating: 5, publishTime: new Date(nowMs + dayMs).toISOString() }],
      },
      [],
      nowMs,
    );
    expect(
      futureOnly.sections
        .find((s) => s.id === 'reviews')
        ?.checks.find((c) => c.id === 'reviews_recency')?.status,
    ).toBe('fail');

    const exactBoundary = scoreListing(
      {
        ...BASE_LISTING,
        userRatingCount: 1,
        reviews: [{ rating: 5, publishTime: new Date(nowMs - 90 * dayMs).toISOString() }],
      },
      [],
      nowMs,
    );
    expect(
      exactBoundary.sections
        .find((s) => s.id === 'reviews')
        ?.checks.find((c) => c.id === 'reviews_recency')?.status,
    ).toBe('pass');

    const justPastBoundary = scoreListing(
      {
        ...BASE_LISTING,
        userRatingCount: 1,
        reviews: [{ rating: 5, publishTime: new Date(nowMs - 90 * dayMs - 1000).toISOString() }],
      },
      [],
      nowMs,
    );
    expect(
      justPastBoundary.sections
        .find((s) => s.id === 'reviews')
        ?.checks.find((c) => c.id === 'reviews_recency')?.status,
    ).toBe('fail');

    const invalidDate = scoreListing(
      {
        ...BASE_LISTING,
        userRatingCount: 1,
        reviews: [{ rating: 5, publishTime: 'not-a-date' }],
      },
      [],
      nowMs,
    );
    expect(
      invalidDate.sections
        .find((s) => s.id === 'reviews')
        ?.checks.find((c) => c.id === 'reviews_recency')?.status,
    ).toBe('fail');
  });

  it('marks competitiveness checks independently unavailable when inputs are missing and tracks sample size', () => {
    const allMissingPeers = scoreListing(BASE_LISTING, [
      { placeId: 'p1', displayName: 'Peer 1' },
      { placeId: 'p2', displayName: 'Peer 2' },
    ]);
    const allMissingSection = allMissingPeers.sections.find(
      (s) => s.id === 'competitiveness',
    );
    expect(allMissingSection?.excluded).toBe(true);
    expect(allMissingPeers.competitors.availabilityReason).toBe(
      'insufficient_peer_metrics',
    );

    const mixedPeers = scoreListing(
      { ...BASE_LISTING, rating: undefined, userRatingCount: 10 },
      [
        { placeId: 'p1', displayName: 'Peer 1', rating: 4.8, userRatingCount: 100 },
        { placeId: 'p2', displayName: 'Peer 2', userRatingCount: 20 },
      ],
    );
    const mixedSection = mixedPeers.sections.find((s) => s.id === 'competitiveness');
    expect(mixedSection?.excluded).toBeFalsy();
    expect(
      mixedSection?.checks.find((c) => c.id === 'comp_rating')?.status,
    ).toBe('na');
    expect(
      mixedSection?.checks.find((c) => c.id === 'comp_reviews')?.status,
    ).toBe('fail');
    expect(mixedPeers.competitors.ratingSampleCount).toBe(1);
    expect(mixedPeers.competitors.reviewCountSampleCount).toBe(2);
  });

  it('distinguishes nearby lookup failure, missing location/category, and reviews disabled', async () => {
    vi.stubEnv('GOOGLE_PLACES_INCLUDE_REVIEWS', 'false');
    const provider = new GooglePlacesProvider('AIzaFakeTestKey123456789012');

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (url: string) => {
        if (String(url).includes(':searchNearby')) {
          return new Response('boom', { status: 500 });
        }
        return new Response(
          JSON.stringify({
            id: 'ChIJLookupFail1234',
            displayName: { text: 'Test Shop' },
            location: { latitude: 18.5, longitude: 73.8 },
            primaryType: 'store',
            userRatingCount: 50,
            rating: 4.4,
            businessStatus: 'OPERATIONAL',
          }),
          { status: 200 },
        );
      }),
    );

    const res = await provider.resolveListingAndCompetitors({
      originalInput: 'test',
      extractedUrl: 'https://maps.google.com',
      resolvedUrl: 'https://maps.google.com',
      placeId: 'ChIJLookupFail1234',
      resolutionMethod: 'direct_url',
    });

    expect(res.competitorAvailabilityReason).toBe('lookup_failed');
    expect(res.reviewsIncluded).toBe(false);

    const scored = scoreListing(res.listing, res.competitors, Date.now(), {
      competitorAvailabilityReason: res.competitorAvailabilityReason,
      reviewsIncluded: res.reviewsIncluded,
    });
    expect(scored.competitors.availabilityReason).toBe('lookup_failed');
    expect(
      scored.sections
        .find((s) => s.id === 'reviews')
        ?.checks.find((c) => c.id === 'reviews_recency')?.detail,
    ).toContain('disabled');
  });

  it('marks AEO review proof as unavailable when reviewsIncluded is false', async () => {
    const { report } = await buildVisibilityReportFromResolved(
      {
        originalInput: 'https://maps.app.goo.gl/demo-salon',
        extractedUrl: 'https://maps.app.goo.gl/demo-salon',
        resolvedUrl: 'https://maps.app.goo.gl/demo-salon',
        placeId: 'mock_demo-salon',
        resolutionMethod: 'mock_preset',
      },
      { forceMock: true },
    );
    report.reviewsIncluded = false;
    report.reviewHighlights = undefined;
    report.reviewThemes = undefined;

    const aeo = computeAeoSignals(report, 'en');
    const proof = aeo.checks.find((c) => c.id === 'proof');
    expect(proof?.status).toBe('unavailable');
    expect(aeo.score).toBe(100);
  });

  it('derives missing photos directly from targetCount and adds contextual competitiveness action', () => {
    for (const count of [0, 1, 7, 8]) {
      const listing = {
        ...BASE_LISTING,
        photos: Array.from({ length: count }, () => ({ widthPx: 1080, heightPx: 810 })),
      };
      const scored = scoreListing(listing, [
        { placeId: 'p1', displayName: 'Peer 1', rating: 4.8, userRatingCount: 200 },
      ]);
      const actions = generateDeterministicActions(
        listing,
        scored.categoryBucket,
        scored.sections,
        scored.competitors,
      );
      const photoAction = actions.find((a) => a.id === 'act_photos');

      if (count === 8) {
        expect(photoAction).toBeUndefined();
      } else if (count === 7) {
        expect(photoAction?.meta?.missingPhotos).toBe(1);
        expect(photoAction?.title).toContain('1 more bright photo');
        expect(photoAction?.title).not.toContain('photos');
      } else if (count === 1) {
        expect(photoAction?.meta?.missingPhotos).toBe(7);
      } else {
        expect(photoAction?.meta?.missingPhotos).toBeUndefined();
      }

      const compAction = actions.find((a) => a.id === 'act_competitiveness');
      expect(compAction).toBeDefined();

      const reviewAction = actions.find((a) => a.id === 'act_get_reviews');
      if (reviewAction) {
        expect(reviewAction.title.toLowerCase()).not.toContain('happy');
        expect(reviewAction.whatToDo.toLowerCase()).not.toContain('good order');
      }
    }
  });

  it('ensures scoring stays bounded [0, 100] and adding positive phone signal never reduces score', () => {
    const withoutPhone = scoreListing(
      { ...BASE_LISTING, nationalPhoneNumber: undefined },
      [],
      Date.UTC(2026, 11, 10),
    );
    const withPhone = scoreListing(
      { ...BASE_LISTING, nationalPhoneNumber: '09876543210' },
      [],
      Date.UTC(2026, 11, 10),
    );
    expect(withoutPhone.overallScore).toBeGreaterThanOrEqual(0);
    expect(withPhone.overallScore).toBeLessThanOrEqual(100);
    expect(withPhone.overallScore).toBeGreaterThanOrEqual(withoutPhone.overallScore);
  });

  it('generates distinct RFC 5545 calendar UIDs for different shops on the same day', () => {
    const nowMs = Date.UTC(2026, 11, 20, 9, 0, 0);
    const icsA = buildRecheckIcsContent({
      shopName: 'Alpha Tea',
      score: 60,
      returnUrl: 'https://mapcheck.app/?q=alpha',
      nowMs,
    });
    const icsB = buildRecheckIcsContent({
      shopName: 'Beta Bakery',
      score: 70,
      returnUrl: 'https://mapcheck.app/?q=beta',
      nowMs,
    });
    const uidA = icsA.match(/^UID:(.+)$/m)?.[1];
    const uidB = icsB.match(/^UID:(.+)$/m)?.[1];
    expect(uidA).toBeTruthy();
    expect(uidB).toBeTruthy();
    expect(uidA).not.toBe(uidB);
  });

  it('preserves prevScore on rerenders, reloads, and unchanged repeat scans', () => {
    const store = new Map<string, string>();
    vi.stubGlobal('window', {
      localStorage: {
        get length() {
          return store.size;
        },
        key: (i: number) => Array.from(store.keys())[i] ?? null,
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => {
          store.set(k, v);
        },
        removeItem: (k: string) => {
          store.delete(k);
        },
      },
    });

    const t1 = Date.UTC(2026, 11, 1, 10, 0, 0);
    const first = saveBoundedScoreHistory('mock', 'place_1', 62, t1);
    expect(first).toEqual({ currentScore: 62, checkedAt: t1 });

    // Rerender / reload with exact same report timestamp
    const rerender = saveBoundedScoreHistory('mock', 'place_1', 62, t1);
    expect(rerender).toEqual({ currentScore: 62, checkedAt: t1 });

    // Newer check with score change rotates prevScore
    const t2 = t1 + 60 * 60 * 1000;
    const improved = saveBoundedScoreHistory('mock', 'place_1', 74, t2);
    expect(improved).toEqual({
      prevScore: 62,
      prevCheckedAt: t1,
      currentScore: 74,
      checkedAt: t2,
    });

    // Newer check with unchanged score preserves earlier delta (62 -> 74)
    const t3 = t2 + 60 * 60 * 1000;
    const unchanged = saveBoundedScoreHistory('mock', 'place_1', 74, t3);
    expect(unchanged?.prevScore).toBe(62);
    expect(unchanged?.currentScore).toBe(74);
  });
});
