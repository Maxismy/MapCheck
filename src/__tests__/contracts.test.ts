import { describe, expect, it } from 'vitest';
import { generateDeterministicActions } from '@/lib/audit/actions';
import { scoreListing } from '@/lib/audit/scoring';
import { SCORING_VERSION } from '@/lib/audit/scoring-config';
import {
  GoogleNearbyResponseSchema,
  GooglePlaceResponseSchema,
} from '@/lib/providers/google-places-provider';
import type { PlaceListing } from '@/types';

const ANONYMIZED_CAFE_FIXTURE = {
  id: 'ChIJAnonCafe001',
  displayName: { text: 'Corner Filter Coffee & Snacks', languageCode: 'en' },
  formattedAddress: 'Sample Road, Ward 12, Bengaluru, Karnataka 560001, India',
  location: { latitude: 12.9716, longitude: 77.5946 },
  primaryType: 'coffee_shop',
  primaryTypeDisplayName: { text: 'Coffee shop', languageCode: 'en' },
  types: ['coffee_shop', 'cafe', 'food', 'point_of_interest'],
  businessStatus: 'OPERATIONAL',
  nationalPhoneNumber: '080 2222 1111',
  regularOpeningHours: {
    weekdayDescriptions: ['Monday: 7:00 AM – 9:30 PM'],
  },
  photos: Array.from({ length: 6 }, () => ({ widthPx: 1280, heightPx: 960 })),
  rating: 4.4,
  userRatingCount: 72,
  reviews: [
    {
      rating: 5,
      publishTime: '2026-11-28T10:00:00Z',
      relativePublishTimeDescription: '2 weeks ago',
      text: { text: 'Hot filter coffee and crisp vada in the morning.' },
    },
  ],
};

const ANONYMIZED_NEARBY_FIXTURE = {
  places: [
    {
      id: 'ChIJAnonNeighbour1',
      displayName: { text: 'Adjacent Cafe' },
      primaryTypeDisplayName: { text: 'Cafe' },
      rating: 4.3,
      userRatingCount: 85,
    },
    {
      id: 'ChIJAnonNeighbour2',
      displayName: { text: 'Main Street Tea' },
      primaryTypeDisplayName: { text: 'Tea house' },
      rating: 4.1,
      userRatingCount: 40,
    },
  ],
};

const ANONYMIZED_CLOSED_FIXTURE = {
  id: 'ChIJAnonClosed002',
  displayName: { text: 'Metro Traders' },
  primaryType: 'hardware_store',
  types: ['hardware_store', 'point_of_interest'],
  businessStatus: 'CLOSED_PERMANENTLY',
  nationalPhoneNumber: '020 2555 0000',
  rating: 4.6,
  userRatingCount: 110,
};

function toPlaceListing(raw: ReturnType<typeof GooglePlaceResponseSchema.parse>): PlaceListing {
  return {
    placeId: raw.id,
    displayName: raw.displayName?.text || 'Unnamed',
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

describe('Google Places contract fixtures -> scoring regressions', () => {
  it('parses anonymized Places Details & Nearby payloads via zod and scores consistently', () => {
    const details = GooglePlaceResponseSchema.parse(ANONYMIZED_CAFE_FIXTURE);
    const nearby = GoogleNearbyResponseSchema.parse(ANONYMIZED_NEARBY_FIXTURE);
    const listing = toPlaceListing(details);

    const competitors = (nearby.places ?? []).map((p) => ({
      placeId: p.id,
      displayName: p.displayName?.text || 'Nearby',
      categoryLabel: p.primaryTypeDisplayName?.text,
      rating: p.rating,
      userRatingCount: p.userRatingCount,
    }));

    const scored = scoreListing(listing, competitors, Date.parse('2026-12-01T00:00:00Z'));
    expect(SCORING_VERSION).toBe(2);
    expect(scored.categoryBucket).toBe('eatery');
    expect(scored.overallScore).toBeGreaterThanOrEqual(75);
    expect(scored.scoreBand).toBe('good');

    const actions = generateDeterministicActions(
      listing,
      scored.categoryBucket,
      scored.sections,
      scored.competitors,
    );
    expect(actions.some((a) => a.id === 'act_website')).toBe(true);
    expect(actions.some((a) => a.kind === 'tip')).toBe(true);
  });

  it('parses anonymized closed store fixture and prioritizes reopening', () => {
    const details = GooglePlaceResponseSchema.parse(ANONYMIZED_CLOSED_FIXTURE);
    const listing = toPlaceListing(details);
    const scored = scoreListing(listing, [], Date.parse('2026-12-01T00:00:00Z'));

    expect(scored.bandLabel).toBe('Permanently closed');
    const actions = generateDeterministicActions(
      listing,
      scored.categoryBucket,
      scored.sections,
      scored.competitors,
    );
    expect(actions[0]?.id).toBe('act_reopen_shop');
  });
});
