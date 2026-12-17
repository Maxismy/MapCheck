import type {
  PlaceReviewSample,
  ReviewThemeId,
  ReviewThemeMatch,
} from '@/types';

const THEME_KEYWORDS: Record<ReviewThemeId, readonly string[]> = {
  parking: [
    'parking',
    'park',
    'car space',
    'bike space',
    'two-wheeler',
    'gaadi',
    'पार्किंग',
    'गाड़ी',
  ],
  price: [
    'price',
    'pricing',
    'cost',
    'rate',
    'rates',
    'cheap',
    'affordable',
    'reasonable',
    'expensive',
    'overpriced',
    'worth',
    'daam',
    'paisa',
    'कीमत',
    'दाम',
    'महंगा',
    'सस्ता',
    'रेट',
  ],
  cleanliness: [
    'clean',
    'cleanliness',
    'hygiene',
    'hygienic',
    'neat',
    'tidy',
    'dirty',
    'messy',
    'safai',
    'saaf',
    'स्वच्छ',
    'साफ',
    'सफ़ाई',
    'गंदा',
  ],
  wait: [
    'wait',
    'waiting',
    'slow',
    'queue',
    'line',
    'crowd',
    'crowded',
    'rush',
    'fast',
    'quick',
    'delay',
    'late',
    'bheed',
    'इंतज़ार',
    'देर',
    'भीड़',
    'जल्दी',
  ],
  staff: [
    'staff',
    'behavior',
    'behaviour',
    'polite',
    'rude',
    'owner',
    'helpful',
    'friendly',
    'service',
    'courteous',
    'vyavhaar',
    'स्टाफ',
    'व्यवहार',
    'सेवा',
  ],
  quality: [
    'quality',
    'taste',
    'fresh',
    'delicious',
    'tasty',
    'stale',
    'authentic',
    'swaad',
    'taaza',
    'स्वाद',
    'ताजा',
    'ताज़ा',
    'बढ़िया',
  ],
};

function matchesKeyword(haystack: string, keyword: string): boolean {
  if (/[^\u0000-\u007F]/.test(keyword) || keyword.includes(' ')) {
    return haystack.includes(keyword);
  }
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${escaped}\\b`, 'i').test(haystack);
}

/**
 * Counts how many sampled customer reviews mention common shop themes (zero AI keys).
 */
export function extractReviewThemes(
  reviews: readonly PlaceReviewSample[],
): ReviewThemeMatch[] {
  const nonEmpty = reviews
    .map((r) => r.text?.trim().toLowerCase() ?? '')
    .filter((t) => t.length > 0);

  if (nonEmpty.length === 0) return [];

  const totalSampled = nonEmpty.length;
  const matches: ReviewThemeMatch[] = [];

  for (const themeId of Object.keys(THEME_KEYWORDS) as ReviewThemeId[]) {
    const keywords = THEME_KEYWORDS[themeId];
    let count = 0;
    for (const reviewText of nonEmpty) {
      if (keywords.some((kw) => matchesKeyword(reviewText, kw))) {
        count += 1;
      }
    }
    if (count > 0) {
      matches.push({ id: themeId, count, totalSampled });
    }
  }

  return matches.sort((a, b) => b.count - a.count);
}
