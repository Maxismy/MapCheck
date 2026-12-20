import type { CompetitorSummary, PlaceListing, ResolvedMapsLink } from '@/types';
import { ProviderError, type PlacesDataProvider, type PlacesDataResult } from './types';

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
        {
          rating: 5,
          publishTime: daysAgoIso(14),
          relativePublishTimeDescription: '2 weeks ago',
          text: 'Great masala chai and crispy bun maska. Quick evening service near the corner.',
        },
        {
          rating: 4,
          publishTime: daysAgoIso(45),
          relativePublishTimeDescription: 'a month ago',
          text: 'Good ginger tea and samosas, though seating gets crowded after 6 PM.',
        },
        {
          rating: 3,
          publishTime: daysAgoIso(120),
          relativePublishTimeDescription: '4 months ago',
          text: 'Taste is nice, could improve menu clarity and parking near the shop.',
        },
      ],
    },
    competitors: [
      { placeId: 'c1', displayName: 'Tea Villa & Bites', categoryLabel: 'Cafe', rating: 4.4, userRatingCount: 112 },
      { placeId: 'c2', displayName: 'Namma Chai Point', categoryLabel: 'Tea House', rating: 4.3, userRatingCount: 86 },
      { placeId: 'c3', displayName: 'Indiranagar Filter Coffee', categoryLabel: 'Coffee Shop', rating: 4.5, userRatingCount: 210 },
      { placeId: 'c4', displayName: 'Hot Kettle Cafe', categoryLabel: 'Cafe', rating: 4.0, userRatingCount: 54 },
      { placeId: 'c5', displayName: 'Bistro Tapri', categoryLabel: 'Tea & Snacks Cafe', rating: 4.2, userRatingCount: 68 },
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
        {
          rating: 4,
          publishTime: daysAgoIso(140),
          relativePublishTimeDescription: '5 months ago',
          text: 'Daily essentials and fresh milk are stocked every morning. Helpful owner.',
        },
        {
          rating: 3,
          publishTime: daysAgoIso(210),
          relativePublishTimeDescription: '7 months ago',
          text: 'Good neighbourhood kirana store, wish opening hours were updated on Maps.',
        },
      ],
    },
    competitors: [
      { placeId: 'k1', displayName: 'Mahalaxmi Super Market', categoryLabel: 'Supermarket', rating: 4.2, userRatingCount: 74 },
      { placeId: 'k2', displayName: 'Daily Needs Kirana', categoryLabel: 'Grocery Store', rating: 4.1, userRatingCount: 42 },
      { placeId: 'k3', displayName: 'Patel Provision Store', categoryLabel: 'Indian Grocery Store', rating: 4.3, userRatingCount: 51 },
      { placeId: 'k4', displayName: 'Annapurna Mart', categoryLabel: 'Convenience Store', rating: 4.0, userRatingCount: 38 },
      { placeId: 'k5', displayName: 'Sai Krupa General Store', categoryLabel: 'General Store', rating: 4.4, userRatingCount: 63 },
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
        {
          rating: 5,
          publishTime: daysAgoIso(19),
          relativePublishTimeDescription: '3 weeks ago',
          text: 'Well-maintained gated society with clean garden area and polite security staff.',
        },
        {
          rating: 4,
          publishTime: daysAgoIso(55),
          relativePublishTimeDescription: '2 months ago',
          text: 'Peaceful residential complex near schools and Pokhran Road.',
        },
        {
          rating: 5,
          publishTime: daysAgoIso(80),
          relativePublishTimeDescription: '3 months ago',
          text: 'Easy visitor entry and clear wing signage inside the compound.',
        },
      ],
    },
    competitors: [
      { placeId: 's1', displayName: 'Hillside Towers CHS', categoryLabel: 'Housing Complex', rating: 4.2, userRatingCount: 44 },
      { placeId: 's2', displayName: 'Vasant Vihar Enclave', categoryLabel: 'Apartment Complex', rating: 4.3, userRatingCount: 51 },
      { placeId: 's3', displayName: 'Neelkanth Woods Society', categoryLabel: 'Housing Society', rating: 4.5, userRatingCount: 79 },
      { placeId: 's4', displayName: 'Emerald Park CHS', categoryLabel: 'Housing Complex', rating: 4.1, userRatingCount: 33 },
      { placeId: 's5', displayName: 'Oakwood Apartments', categoryLabel: 'Apartment Building', rating: 4.3, userRatingCount: 47 },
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
        {
          rating: 5,
          publishTime: daysAgoIso(4),
          relativePublishTimeDescription: '4 days ago',
          text: 'Very hygienic studio and skilled stylists. Always on time for appointments.',
        },
        {
          rating: 5,
          publishTime: daysAgoIso(16),
          relativePublishTimeDescription: '2 weeks ago',
          text: 'Clean ambience, transparent pricing, and great haircut suggestion.',
        },
        {
          rating: 4,
          publishTime: daysAgoIso(32),
          relativePublishTimeDescription: 'a month ago',
          text: 'Friendly staff and relaxing head massage. Recommended on weekends with booking.',
        },
      ],
    },
    competitors: [
      { placeId: 'b1', displayName: 'Looks Unisex Salon', categoryLabel: 'Hair Salon', rating: 4.5, userRatingCount: 140 },
      { placeId: 'b2', displayName: 'Jaipur Style Lounge', categoryLabel: 'Beauty Salon', rating: 4.3, userRatingCount: 88 },
      { placeId: 'b3', displayName: 'Trendz Hair Studio', categoryLabel: 'Hair Salon', rating: 4.4, userRatingCount: 112 },
      { placeId: 'b4', displayName: 'Crown Cutters', categoryLabel: 'Barber Shop', rating: 4.1, userRatingCount: 64 },
      { placeId: 'b5', displayName: 'Glamour Touch Salon', categoryLabel: 'Beauty Salon', rating: 4.6, userRatingCount: 155 },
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

export class MockDataProvider implements PlacesDataProvider {
  readonly source = 'mock' as const;

  async resolveListingAndCompetitors(
    resolved: ResolvedMapsLink,
  ): Promise<PlacesDataResult> {
    if (resolved.placeId && MOCK_BUNDLES[resolved.placeId]) {
      const cloned = structuredClone(MOCK_BUNDLES[resolved.placeId]);
      return {
        ...cloned,
        competitorAvailabilityReason:
          cloned.competitors.length > 0 ? 'available' : 'no_matches',
        reviewsIncluded: true,
      };
    }

    throw new ProviderError(
      "Live lookups aren't switched on yet — choose one of the demo presets below or configure GOOGLE_PLACES_API_KEY.",
      503,
    );
  }
}
