import type { CompetitorSummary, PlaceListing, ResolvedMapsLink } from '@/types';
import type { PlacesDataProvider } from './types';

interface MockBundle {
  listing: PlaceListing;
  competitors: CompetitorSummary[];
}

function daysAgoIso(days: number): string {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

const MOCK_BUNDLES: Record<string, MockBundle> = {
  'mock_demo-chai': {
    listing: {
      placeId: 'mock_demo-chai',
      displayName: 'Chai Sutta & Snacks Corner',
      formattedAddress: '12th Main Rd, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
      location: { lat: 12.9718, lng: 77.6412 },
      primaryType: 'cafe',
      primaryTypeDisplayName: 'Tea & Snacks Cafe',
      types: ['cafe', 'restaurant', 'food'],
      businessStatus: 'OPERATIONAL',
      nationalPhoneNumber: '098450 11223',
      websiteUri: undefined,
      hasRegularOpeningHours: true,
      weekdayDescriptions: ['Monday–Sunday: 7:00 AM – 10:30 PM'],
      photos: [
        { widthPx: 1080, heightPx: 810 },
        { widthPx: 640, heightPx: 480 },
      ],
      rating: 4.1,
      userRatingCount: 34,
      reviews: [
        { rating: 5, publishTime: daysAgoIso(14), relativePublishTimeDescription: '2 weeks ago' },
        { rating: 4, publishTime: daysAgoIso(45), relativePublishTimeDescription: 'a month ago' },
        { rating: 3, publishTime: daysAgoIso(120), relativePublishTimeDescription: '4 months ago' },
      ],
    },
    competitors: [
      { placeId: 'c1', displayName: 'Tea Villa & Bites', rating: 4.4, userRatingCount: 112 },
      { placeId: 'c2', displayName: 'Namma Chai Point', rating: 4.3, userRatingCount: 86 },
      { placeId: 'c3', displayName: 'Indiranagar Filter Coffee', rating: 4.5, userRatingCount: 210 },
      { placeId: 'c4', displayName: 'Hot Kettle Cafe', rating: 4.0, userRatingCount: 54 },
      { placeId: 'c5', displayName: 'Bistro Tapri', rating: 4.2, userRatingCount: 68 },
    ],
  },

  'mock_demo-kirana': {
    listing: {
      placeId: 'mock_demo-kirana',
      displayName: 'Sri Lakshmi Kirana & General Store',
      formattedAddress: 'Paud Rd, Rambaug Colony, Kothrud, Pune, Maharashtra 411038',
      location: { lat: 18.5074, lng: 73.8077 },
      primaryType: 'grocery_store',
      primaryTypeDisplayName: 'Grocery Store',
      types: ['grocery_store', 'store'],
      businessStatus: 'OPERATIONAL',
      nationalPhoneNumber: '098220 55441',
      websiteUri: undefined,
      hasRegularOpeningHours: false,
      photos: [],
      rating: 3.7,
      userRatingCount: 9,
      reviews: [
        { rating: 4, publishTime: daysAgoIso(140), relativePublishTimeDescription: '5 months ago' },
        { rating: 3, publishTime: daysAgoIso(210), relativePublishTimeDescription: '7 months ago' },
      ],
    },
    competitors: [
      { placeId: 'k1', displayName: 'Mahalaxmi Super Market', rating: 4.2, userRatingCount: 74 },
      { placeId: 'k2', displayName: 'Daily Needs Kirana', rating: 4.1, userRatingCount: 42 },
      { placeId: 'k3', displayName: 'Patel Provision Store', rating: 4.3, userRatingCount: 51 },
      { placeId: 'k4', displayName: 'Annapurna Mart', rating: 4.0, userRatingCount: 38 },
      { placeId: 'k5', displayName: 'Sai Krupa General Store', rating: 4.4, userRatingCount: 63 },
    ],
  },

  'mock_demo-society': {
    listing: {
      placeId: 'mock_demo-society',
      displayName: 'Greenwood Residency Co-op Housing Society',
      formattedAddress: 'Pokhran Rd No. 2, Vasant Vihar, Thane West, Maharashtra 400610',
      location: { lat: 19.2215, lng: 72.9693 },
      primaryType: 'housing_complex',
      primaryTypeDisplayName: 'Housing Complex',
      types: ['housing_complex', 'apartment_complex'],
      businessStatus: 'OPERATIONAL',
      nationalPhoneNumber: '022 2589 4400',
      websiteUri: undefined,
      hasRegularOpeningHours: false,
      photos: [
        { widthPx: 1440, heightPx: 1080 },
        { widthPx: 1280, heightPx: 960 },
        { widthPx: 1200, heightPx: 900 },
        { widthPx: 1080, heightPx: 810 },
        { widthPx: 1024, heightPx: 768 },
        { widthPx: 960, heightPx: 720 },
      ],
      rating: 4.4,
      userRatingCount: 58,
      reviews: [
        { rating: 5, publishTime: daysAgoIso(19), relativePublishTimeDescription: '3 weeks ago' },
        { rating: 4, publishTime: daysAgoIso(55), relativePublishTimeDescription: '2 months ago' },
        { rating: 5, publishTime: daysAgoIso(80), relativePublishTimeDescription: '3 months ago' },
      ],
    },
    competitors: [
      { placeId: 's1', displayName: 'Hillside Towers CHS', rating: 4.2, userRatingCount: 44 },
      { placeId: 's2', displayName: 'Vasant Vihar Enclave', rating: 4.3, userRatingCount: 51 },
      { placeId: 's3', displayName: 'Neelkanth Woods Society', rating: 4.5, userRatingCount: 79 },
      { placeId: 's4', displayName: 'Emerald Park CHS', rating: 4.1, userRatingCount: 33 },
      { placeId: 's5', displayName: 'Oakwood Apartments', rating: 4.3, userRatingCount: 47 },
    ],
  },

  'mock_demo-salon': {
    listing: {
      placeId: 'mock_demo-salon',
      displayName: 'Royal Hair & Grooming Studio',
      formattedAddress: 'Gaurav Tower Marg, Malviya Nagar, Jaipur, Rajasthan 302017',
      location: { lat: 26.8549, lng: 75.8058 },
      primaryType: 'hair_salon',
      primaryTypeDisplayName: 'Hair Salon',
      types: ['hair_salon', 'beauty_salon'],
      businessStatus: 'OPERATIONAL',
      nationalPhoneNumber: '097820 33110',
      websiteUri: 'https://royalhairjaipur.example.in',
      hasRegularOpeningHours: true,
      weekdayDescriptions: ['Monday–Sunday: 9:30 AM – 9:00 PM'],
      photos: Array.from({ length: 10 }, () => ({ widthPx: 1280, heightPx: 960 })),
      rating: 4.7,
      userRatingCount: 195,
      reviews: [
        { rating: 5, publishTime: daysAgoIso(4), relativePublishTimeDescription: '4 days ago' },
        { rating: 5, publishTime: daysAgoIso(16), relativePublishTimeDescription: '2 weeks ago' },
        { rating: 4, publishTime: daysAgoIso(32), relativePublishTimeDescription: 'a month ago' },
      ],
    },
    competitors: [
      { placeId: 'b1', displayName: 'Looks Unisex Salon', rating: 4.5, userRatingCount: 140 },
      { placeId: 'b2', displayName: 'Jaipur Style Lounge', rating: 4.3, userRatingCount: 88 },
      { placeId: 'b3', displayName: 'Trendz Hair Studio', rating: 4.4, userRatingCount: 112 },
      { placeId: 'b4', displayName: 'Crown Cutters', rating: 4.1, userRatingCount: 64 },
      { placeId: 'b5', displayName: 'Glamour Touch Salon', rating: 4.6, userRatingCount: 155 },
    ],
  },
};

export const MOCK_SAMPLE_PRESETS = [
  {
    id: 'mock_demo-chai',
    label: 'Tea Stall / Cafe',
    url: 'https://maps.app.goo.gl/demo-chai',
    subtitle: 'Missing website, 2 photos',
  },
  {
    id: 'mock_demo-kirana',
    label: 'Kirana Store',
    url: 'https://maps.app.goo.gl/demo-kirana',
    subtitle: 'Needs hours, photos & reviews',
  },
  {
    id: 'mock_demo-society',
    label: 'Housing Society',
    url: 'https://maps.app.goo.gl/demo-society',
    subtitle: 'Tests N/A-aware scoring',
  },
  {
    id: 'mock_demo-salon',
    label: 'Top-Rated Salon',
    url: 'https://maps.app.goo.gl/demo-salon',
    subtitle: 'Strong profile benchmark',
  },
] as const;

function buildCustomPreview(
  bundleKey: keyof typeof MOCK_BUNDLES,
  resolved: ResolvedMapsLink,
): MockBundle {
  const base = MOCK_BUNDLES[bundleKey];
  return {
    ...base,
    listing: {
      ...base.listing,
      placeId: resolved.placeId || `mock_custom_${bundleKey}`,
      displayName: resolved.queryText || base.listing.displayName,
      formattedAddress:
        'Simulated preview — add GOOGLE_PLACES_API_KEY in .env.local for live address, photos & reviews',
    },
  };
}

export class MockDataProvider implements PlacesDataProvider {
  readonly source = 'mock' as const;

  async resolveListingAndCompetitors(resolved: ResolvedMapsLink): Promise<MockBundle> {
    if (resolved.placeId && MOCK_BUNDLES[resolved.placeId]) {
      return MOCK_BUNDLES[resolved.placeId];
    }

    const queryLower = (resolved.queryText || '').toLowerCase();
    if (
      /\b(society|chs|residency|apartment|apartments|enclave|towers|nest|villa|homes|complex)\b/.test(
        queryLower,
      )
    ) {
      return buildCustomPreview('mock_demo-society', resolved);
    }

    if (/\b(salon|spa|parlour|barber|grooming|beauty)\b/.test(queryLower)) {
      return buildCustomPreview('mock_demo-salon', resolved);
    }

    if (/\b(kirana|store|mart|provision|supermarket|shop|hardware|pharmacy)\b/.test(queryLower)) {
      return buildCustomPreview('mock_demo-kirana', resolved);
    }

    return buildCustomPreview('mock_demo-chai', resolved);
  }
}
