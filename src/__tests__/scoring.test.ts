import { describe, expect, it } from 'vitest';
import { normalizeIndianMobile } from '@/components/report/ReviewToolsCard';
import {
  buildWhatsAppShareUrl,
  getGoogleMapsOpenUrl,
  getGoogleReviewUrl,
} from '@/components/report/theme';
import {
  generateDeterministicActions,
  getNextReviewMilestone,
} from '@/lib/audit/actions';
import { generateVisibilityReport } from '@/lib/audit/report';
import {
  analyzeDisplayNameHygiene,
  classifyCategoryBucket,
  computeMedian,
  getScoreBand,
  scoreListing,
} from '@/lib/audit/scoring';
import { LANGUAGE_OPTIONS, loadLocale, localizeAction } from '@/lib/content/i18n';
import { resolveMapsLink } from '@/lib/maps/link-resolver';
import { MockDataProvider } from '@/lib/providers/mock-provider';
import type { PlaceListing } from '@/types';

describe('scoreListing & actions', () => {
  it('computes medians, milestones, and score bands accurately', () => {
    expect(computeMedian([])).toBeNull();
    expect(computeMedian([10])).toBe(10);
    expect(computeMedian([10, 30, 20])).toBe(20);
    expect(computeMedian([10, 40, 20, 30])).toBe(25);

    expect(getNextReviewMilestone(3, 400)).toBe(10);
    expect(getNextReviewMilestone(9, 60)).toBe(10);
    expect(getNextReviewMilestone(10, 60)).toBe(25);
    expect(getNextReviewMilestone(12, 18)).toBe(18);
    expect(getNextReviewMilestone(120, 300)).toBe(200);

    expect(getScoreBand(100)).toEqual({ band: 'good', label: 'Good' });
    expect(getScoreBand(75)).toEqual({ band: 'good', label: 'Good' });
    expect(getScoreBand(74)).toEqual({ band: 'okay', label: 'Okay' });
    expect(getScoreBand(50)).toEqual({ band: 'okay', label: 'Okay' });
    expect(getScoreBand(49)).toEqual({ band: 'needs_work', label: 'Needs work' });
    expect(getScoreBand(0)).toEqual({ band: 'needs_work', label: 'Needs work' });
  });

  it('applies N/A-aware scoring for residential societies without website or hours', async () => {
    const provider = new MockDataProvider();
    const resolved = await resolveMapsLink('https://maps.app.goo.gl/demo-society');
    const { listing, competitors } = await provider.resolveListingAndCompetitors(resolved);

    const result = scoreListing(listing, competitors, Date.now());
    expect(result.categoryBucket).toBe('society');

    const profileSection = result.sections.find((s) => s.id === 'profile');
    expect(profileSection?.score).toBe(100);
    expect(
      profileSection?.checks.find((c) => c.id === 'profile_hours')?.status,
    ).toBe('na');
    expect(
      profileSection?.checks.find((c) => c.id === 'profile_website')?.status,
    ).toBe('na');
    expect(result.overallScore).toBeGreaterThanOrEqual(75);
  });

  it('does NOT suggest reading 1-star reviews when a listing has 0 reviews', () => {
    const brandNew: PlaceListing = {
      placeId: 'new_shop',
      displayName: 'New Bakery Corner',
      primaryType: 'bakery',
      types: ['bakery'],
      businessStatus: 'OPERATIONAL',
      hasRegularOpeningHours: true,
      nationalPhoneNumber: '09876543210',
      websiteUri: 'https://example.in',
      photos: [],
      rating: undefined,
      userRatingCount: 0,
      reviews: [],
    };
    const result = scoreListing(brandNew, []);
    const actions = generateDeterministicActions(
      brandNew,
      result.categoryBucket,
      result.sections,
      result.competitors,
    );
    expect(actions.some((a) => a.id === 'act_fix_rating')).toBe(false);
    expect(actions.some((a) => a.id === 'act_get_reviews')).toBe(true);
  });

  it('treats popular-shop recency as unknown (na) when 5-review sample does not cover all reviews', () => {
    const fixedNow = Date.parse('2026-12-01T00:00:00Z');
    const popularShop: PlaceListing = {
      placeId: 'popular_1',
      displayName: 'Famous Sweet Shop',
      primaryType: 'sweet_shop',
      types: ['sweet_shop'],
      businessStatus: 'OPERATIONAL',
      hasRegularOpeningHours: true,
      photos: Array.from({ length: 8 }, () => ({ widthPx: 1200, heightPx: 900 })),
      rating: 4.5,
      userRatingCount: 2000,
      reviews: [
        { rating: 5, publishTime: '2024-01-01T00:00:00Z' },
        { rating: 5, publishTime: '2024-02-01T00:00:00Z' },
        { rating: 4, publishTime: '2024-03-01T00:00:00Z' },
      ],
    };

    const result = scoreListing(popularShop, [], fixedNow);
    const reviews = result.sections.find((s) => s.id === 'reviews');
    const recency = reviews?.checks.find((c) => c.id === 'reviews_recency');
    expect(recency?.status).toBe('na');
    expect(reviews?.score).toBe(100);
  });

  it('excludes empty-competitor section without pulling score toward 50 and handles missing primaryType with displayName', () => {
    const shop: PlaceListing = {
      placeId: 'solo_1',
      displayName: 'Asha Tailors',
      primaryType: undefined,
      primaryTypeDisplayName: 'Tailor Shop',
      types: ['point_of_interest'],
      businessStatus: 'OPERATIONAL',
      nationalPhoneNumber: '09876543210',
      websiteUri: 'https://wa.me/919876543210',
      hasRegularOpeningHours: true,
      photos: Array.from({ length: 10 }, () => ({ widthPx: 1280, heightPx: 960 })),
      rating: 4.7,
      userRatingCount: 150,
      reviews: [{ rating: 5, publishTime: '2026-11-25T00:00:00Z' }],
    };

    const result = scoreListing(shop, [], Date.parse('2026-12-01T00:00:00Z'));
    const profile = result.sections.find((s) => s.id === 'profile');
    const comp = result.sections.find((s) => s.id === 'competitiveness');
    expect(profile?.checks.find((c) => c.id === 'profile_category')?.status).toBe('pass');
    expect(comp?.excluded).toBe(true);
    expect(result.overallScore).toBe(100);

    const genericStore = {
      ...shop,
      primaryType: 'store',
      primaryTypeDisplayName: 'Store',
    };
    const genericRes = scoreListing(genericStore, []);
    expect(
      genericRes.sections
        .find((s) => s.id === 'profile')
        ?.checks.find((c) => c.id === 'profile_category')?.status,
    ).toBe('fail');
  });

  it('handles permanently closed listings with Dedicated band and top reopen action', () => {
    const closedShop: PlaceListing = {
      placeId: 'closed_1',
      displayName: 'Old Hardware Store',
      primaryType: 'hardware_store',
      types: ['hardware_store'],
      businessStatus: 'CLOSED_PERMANENTLY',
      nationalPhoneNumber: '09876543210',
      websiteUri: 'https://example.in',
      hasRegularOpeningHours: true,
      photos: Array.from({ length: 10 }, () => ({ widthPx: 1200, heightPx: 900 })),
      rating: 4.8,
      userRatingCount: 150,
      reviews: [],
    };
    const result = scoreListing(closedShop, []);
    expect(result.scoreBand).toBe('needs_work');
    expect(result.bandLabel).toBe('Permanently closed');

    const actions = generateDeterministicActions(
      closedShop,
      result.categoryBucket,
      result.sections,
      result.competitors,
    );
    expect(actions[0].id).toBe('act_reopen_shop');
    expect(actions[0].kind).toBe('finding');
  });

  it('interpolates ratings smoothly and treats >=4.5 stars as a pass against high medians', () => {
    const base: PlaceListing = {
      placeId: 'smooth_1',
      displayName: 'Precision Coffee',
      primaryType: 'cafe',
      types: ['cafe'],
      businessStatus: 'OPERATIONAL',
      hasRegularOpeningHours: true,
      photos: [],
      rating: 4.29,
      userRatingCount: 50,
      reviews: [],
    };

    const s429 = scoreListing(base, [], Date.parse('2026-12-01T00:00:00Z'));
    const s430 = scoreListing({ ...base, rating: 4.3 }, [], Date.parse('2026-12-01T00:00:00Z'));
    const pts429 = s429.sections.find((s) => s.id === 'reviews')?.checks[0].earnedPoints ?? 0;
    const pts430 = s430.sections.find((s) => s.id === 'reviews')?.checks[0].earnedPoints ?? 0;
    expect(pts430 - pts429).toBeLessThanOrEqual(2);

    const highRated = scoreListing(
      { ...base, rating: 4.8 },
      [{ placeId: 'c1', displayName: 'Neighbour', rating: 4.8, userRatingCount: 50 }],
    );
    const compRating = highRated.sections
      .find((s) => s.id === 'competitiveness')
      ?.checks.find((c) => c.id === 'comp_rating');
    expect(compRating?.status).toBe('pass');
    expect(compRating?.earnedPoints).toBe(50);
  });

  it('prioritizes primaryType in classifyCategoryBucket and skips society word count limit', () => {
    const boutiqueWithCoffee: PlaceListing = {
      placeId: 'cat_1',
      displayName: 'Fab Apparel Studio',
      primaryType: 'clothing_store',
      types: ['clothing_store', 'cafe'],
      businessStatus: 'OPERATIONAL',
      hasRegularOpeningHours: true,
      photos: [],
      reviews: [],
    };
    expect(classifyCategoryBucket(boutiqueWithCoffee)).toBe('shop');

    expect(
      analyzeDisplayNameHygiene(
        'Sunshine Residency Co-operative Housing Society Limited Phase Two',
        'society',
      ).status,
    ).toBe('pass');
    expect(
      analyzeDisplayNameHygiene('Best Chai & Snacks | 24x7 Home Delivery', 'eatery').status,
    ).toBe('partial');
  });

  it('generates finding vs tip badges, staged review goals, honest photo resolution wording, and dynamic localization', async () => {
    const provider = new MockDataProvider();
    const resolved = await resolveMapsLink('https://maps.app.goo.gl/demo-chai');
    const { listing, competitors } = await provider.resolveListingAndCompetitors(resolved);

    const result = scoreListing(listing, competitors, Date.now());
    const actions = generateDeterministicActions(
      listing,
      result.categoryBucket,
      result.sections,
      result.competitors,
    );

    const photosAct = actions.find((a) => a.id === 'act_photos');
    const reviewAct = actions.find((a) => a.id === 'act_get_reviews');
    const replyAct = actions.find((a) => a.id === 'act_reply_reviews');
    expect(photosAct).toBeDefined();
    expect(reviewAct).toBeDefined();
    expect(photosAct?.kind).toBe('finding');
    expect(photosAct?.meta?.missingPhotos).toBe(6);
    expect(reviewAct?.meta?.targetReviews).toBe(50);
    expect(replyAct?.kind).toBe('tip');

    if (!photosAct || !reviewAct) {
      throw new Error('Expected act_photos and act_get_reviews');
    }

    for (const opt of LANGUAGE_OPTIONS) {
      const bundle = await loadLocale(opt.code);
      const locPhoto = localizeAction(photosAct, opt.code);
      const locRev = localizeAction(reviewAct, opt.code);
      expect(locPhoto.title).toContain('6');
      expect(locRev.whatToDo).toContain('50');
      expect(bundle.ui.actionKindFinding.length).toBeGreaterThan(0);
    }
  });

  it('validates Indian mobile numbers strictly in WhatsApp shop link helper', () => {
    expect(normalizeIndianMobile('+91 98765 43210')).toEqual({
      digits: '9876543210',
      isValid: true,
    });
    expect(normalizeIndianMobile('09845011223')).toEqual({
      digits: '9845011223',
      isValid: true,
    });
    expect(normalizeIndianMobile('1234567890').isValid).toBe(false);
    expect(normalizeIndianMobile('98765').isValid).toBe(false);
  });

  it('scores a complete, high-rated salon in the Good band with relative review dates', async () => {
    const provider = new MockDataProvider();
    const resolved = await resolveMapsLink('https://maps.app.goo.gl/demo-salon');
    const { listing, competitors } = await provider.resolveListingAndCompetitors(resolved);

    const result = scoreListing(listing, competitors, Date.now());
    expect(result.scoreBand).toBe('good');
    expect(result.overallScore).toBeGreaterThanOrEqual(85);
  });

  it('includes competitor categories, review highlights, and localized WhatsApp/Maps links', async () => {
    const { report } = await generateVisibilityReport(
      'https://maps.app.goo.gl/demo-chai',
      { forceMock: true },
    );
    expect(report.competitors.topCompetitors[0]?.categoryLabel).toBeTruthy();
    expect(report.reviewHighlights?.length).toBeGreaterThan(0);
    expect(report.reviewHighlights?.[0]?.text).toBeTruthy();

    expect(getGoogleReviewUrl(report.listing).isDemo).toBe(true);
    expect(
      getGoogleReviewUrl({ ...report.listing, placeId: 'ChIJN1t_tDeuEmsRUsoyG83frY4' }),
    ).toEqual({
      url: 'https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4',
      isDemo: false,
    });
    expect(
      getGoogleMapsOpenUrl({ ...report.listing, placeId: 'ChIJN1t_tDeuEmsRUsoyG83frY4' }),
    ).toContain('query_place_id=ChIJN1t_tDeuEmsRUsoyG83frY4');

    await loadLocale('hi');
    const waHi = decodeURIComponent(
      buildWhatsAppShareUrl(report, 'hi', 'https://mapcheck.example.com'),
    );
    const firstActionHi = localizeAction(report.actions[0], 'hi').title;
    expect(waHi).toContain('SAMPLE DATA');
    expect(waHi).toContain(firstActionHi);
    expect(waHi).toContain('https://mapcheck.example.com');

    // Confirm kirana demo stays in needs_work band (< 50) under updated scoring
    const kirana = await generateVisibilityReport(
      'https://maps.app.goo.gl/demo-kirana',
      { forceMock: true },
    );
    expect(kirana.report.overallScore).toBeLessThan(50);
    expect(kirana.report.scoreBand).toBe('needs_work');
  });
});
