import { describe, expect, it } from 'vitest';
import {
  generateShopDescription,
  getPhotoShotChecklist,
  getTemplateCombinationCount,
} from '@/lib/content/description-generator';
import { LANGUAGE_OPTIONS, UI_COPY } from '@/lib/content/i18n';
import type { ListingCategoryBucket } from '@/types';

describe('description-generator ($0 >1000 templates across 6 languages)', () => {
  const buckets: ListingCategoryBucket[] = ['eatery', 'shop', 'society', 'other'];

  it('provides at least 1,000 unique template combinations per category in all 6 languages', () => {
    for (const lang of LANGUAGE_OPTIONS.map((l) => l.code)) {
      for (const bucket of buckets) {
        expect(getTemplateCombinationCount(bucket, lang)).toBeGreaterThanOrEqual(
          1000,
        );
      }
      expect(getPhotoShotChecklist('shop', lang)).toHaveLength(4);
      expect(UI_COPY[lang].checkButton.length).toBeGreaterThan(0);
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
