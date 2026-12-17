import { describe, expect, it } from 'vitest';
import {
  generateShopDescription,
  getPhotoShotChecklist,
  getTemplateCombinationCount,
} from '@/lib/content/description-generator';
import {
  LANGUAGE_OPTIONS,
  loadLocale,
  localizeAction,
  localizeSectionSummary,
} from '@/lib/content/i18n';
import type { ActionItem, CheckId, ListingCategoryBucket } from '@/types';

const ALL_ACTION_IDS = [
  'act_reopen_shop',
  'act_clean_name',
  'act_hours',
  'act_phone',
  'act_photos',
  'act_photo_quality',
  'act_get_reviews',
  'act_fix_rating',
  'act_website',
  'act_category',
  'act_reply_reviews',
  'act_verify_pin',
  'act_fresh_photos',
  'act_description_services',
  'act_holiday_hours',
] as const;

describe('description-generator ($0 >1000 templates across all 7 languages)', () => {
  const buckets: ListingCategoryBucket[] = ['eatery', 'shop', 'society', 'other'];

  it('provides at least 1,000 unique template combinations per category in all languages', async () => {
    expect(LANGUAGE_OPTIONS.some((l) => l.code === 'hinglish')).toBe(true);
    for (const lang of LANGUAGE_OPTIONS.map((l) => l.code)) {
      for (const bucket of buckets) {
        expect(getTemplateCombinationCount(bucket, lang)).toBeGreaterThanOrEqual(
          1000,
        );
      }
      expect(getPhotoShotChecklist('shop', lang)).toHaveLength(4);
      const bundle = await loadLocale(lang);
      const copy = bundle.ui;
      expect(copy.checkButton.length).toBeGreaterThan(0);
      expect(copy.demoDataBadge.length).toBeGreaterThan(0);
      expect(copy.waSiteTitle.length).toBeGreaterThan(0);
      expect(copy.waAskReviewBtn.length).toBeGreaterThan(0);
      expect(copy.doneCount(2, 5).length).toBeGreaterThan(0);
      expect(copy.progressDeltaLabel(5, 60).length).toBeGreaterThan(0);
      expect(copy.progressDeltaLabel(-3, 60).length).toBeGreaterThan(0);
      expect(copy.progressDeltaLabel(0, 60).length).toBeGreaterThan(0);
      expect(copy.beatGoalNeedReviews(10, 'Top Shop').length).toBeGreaterThan(0);
      expect(copy.beatGoalNeedRating(4.6, 'Top Shop').length).toBeGreaterThan(0);
      expect(
        copy.waReviewMessageTemplate('Test Shop', 'https://example.com'),
      ).toContain('Test Shop');
      expect(copy.checkNeighbourText('https://mapcheck.app').length).toBeGreaterThan(0);
      expect(
        copy.shareProgressText('Test Shop', 48, 71, 'https://mapcheck.app'),
      ).toContain('71');
      expect(bundle.societyReviewAction.whatToDo.length).toBeGreaterThan(0);

      const requiredCheckIds: CheckId[] = [
        'profile_operational',
        'profile_phone',
        'profile_hours',
        'profile_website',
        'profile_category',
        'profile_name_clean',
        'photos_count',
        'photos_quality',
        'reviews_rating',
        'reviews_volume',
        'reviews_recency',
        'comp_unavailable',
        'comp_rating',
        'comp_reviews',
      ];
      for (const cid of requiredCheckIds) {
        expect(copy.checks[cid].length).toBeGreaterThan(0);
      }

      const summary = localizeSectionSummary(
        {
          id: 'photos',
          title: 'Photos',
          weightPercent: 20,
          score: 50,
          weightedContribution: 10,
          oneLineSummary: 'fallback',
          checks: [],
        },
        bundle,
        { photoCountVisible: 2 },
      );
      expect(summary.length).toBeGreaterThan(0);
    }
  });

  it('translates every action ID (including society reviews) into all 5 regional languages', async () => {
    const regionalLangs = ['hi', 'mr', 'ta', 'te', 'kn'] as const;
    for (const lang of regionalLangs) {
      await loadLocale(lang);
    }

    for (const actionId of ALL_ACTION_IDS) {
      const baseAction: ActionItem = {
        id: actionId,
        kind: 'finding',
        title: 'Fallback Title',
        whatToDo: 'Fallback Step',
        whyItMatters: 'Fallback Why',
        effort: 'low',
        impact: 'high',
        priorityScore: 80,
        sectionId: 'profile',
      };

      for (const lang of regionalLangs) {
        const localized = localizeAction(baseAction, lang);
        expect(localized.title).not.toBe('Fallback Title');
        expect(localized.whatToDo).not.toBe('Fallback Step');
        expect(localized.whyItMatters).not.toBe('Fallback Why');
      }
    }

    const societyAction: ActionItem = {
      id: 'act_get_reviews',
      kind: 'finding',
      title: 'Fallback Society',
      whatToDo: 'Fallback WhatsApp group',
      whyItMatters: 'Fallback Why',
      effort: 'medium',
      impact: 'high',
      priorityScore: 88,
      sectionId: 'reviews',
      meta: { targetReviews: 100, isSociety: true },
    };
    for (const lang of regionalLangs) {
      const localized = localizeAction(societyAction, lang);
      expect(localized.whatToDo).toContain('WhatsApp');
      expect(localized.whatToDo).toContain('100');
    }
  });

  it('produces different descriptions for different shops and respects Google 750-char limit', () => {
    const descriptions = new Set<string>();
    for (let i = 0; i < 25; i++) {
      const desc = generateShopDescription(
        {
          placeId: `place_${i}`,
          displayName: `Shop Number ${i}`,
          formattedAddress: `${i} Main Road, Indiranagar, Bengaluru, Karnataka 560038, India`,
          categoryLabel: 'Grocery Store',
          photoCountVisible: 3,
        },
        'shop',
        'en',
      );
      expect(desc.length).toBeLessThanOrEqual(750);
      expect(desc).toContain(`Shop Number ${i}`);
      expect(desc).toContain('Indiranagar, Bengaluru');
      descriptions.add(desc);
    }

    expect(descriptions.size).toBeGreaterThanOrEqual(20);
  });

  it('changes wording on variantOffset shuffle and supports regional scripts', () => {
    const listing = {
      placeId: 'mock_demo-chai',
      displayName: 'Ganesh Tea Stall',
      formattedAddress: '12th Main Rd, Indiranagar, Bengaluru',
      categoryLabel: 'Tea & Snacks Cafe',
      photoCountVisible: 2,
    };

    const en0 = generateShopDescription(listing, 'eatery', 'en', 0);
    const en1 = generateShopDescription(listing, 'eatery', 'en', 1);
    expect(en0).not.toBe(en1);

    for (const lang of ['hi', 'mr', 'ta', 'te', 'kn'] as const) {
      const desc = generateShopDescription(listing, 'eatery', lang, 0);
      expect(desc).toContain('Ganesh Tea Stall');
      expect(desc.length).toBeLessThanOrEqual(750);
    }
  });
});
