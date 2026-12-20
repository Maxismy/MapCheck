import { generateDeterministicActions } from './actions';
import { resolveListingInput } from '../maps/link-resolver';
import { getPlacesDataProvider } from '../providers';
import { extractReviewThemes } from './review-themes';
import { SCORING_VERSION } from './scoring-config';
import { scoreListing } from './scoring';
import type { ResolvedMapsLink, VisibilityReport } from '@/types';

export interface BuildReportResult {
  resolved: ResolvedMapsLink;
  report: VisibilityReport;
}

export async function buildVisibilityReportFromResolved(
  resolved: ResolvedMapsLink,
  options: { forceMock?: boolean } = {},
): Promise<BuildReportResult> {
  const provider = getPlacesDataProvider(options.forceMock);
  const {
    listing,
    competitors,
    competitorAvailabilityReason,
    reviewsIncluded = true,
  } = await provider.resolveListingAndCompetitors(resolved);

  const scored = scoreListing(listing, competitors, undefined, {
    competitorAvailabilityReason,
    reviewsIncluded,
  });
  const actions = generateDeterministicActions(
    listing,
    scored.categoryBucket,
    scored.sections,
    scored.competitors,
  );

  const apiDisclosures = [
    reviewsIncluded
      ? 'Public Google Places data returns up to 5 top reviews and up to 10 visible photos.'
      : 'Review samples are currently disabled in server settings; recency and review text themes are marked unavailable rather than failed.',
    'Owner review replies, total photo counts, and private search/call views are not exposed by the public API.',
  ];

  if (provider.source === 'mock') {
    apiDisclosures.unshift(
      'Demo / Mock Mode is active ($0 local mode) — sample listing data is shown instead of live Google Places calls.',
    );
  }

  const reviewHighlights = listing.reviews
    .filter((r) => Boolean(r.text && r.text.trim().length > 0))
    .slice(0, 3);
  const reviewThemes = extractReviewThemes(listing.reviews);

  const report: VisibilityReport = {
    scoringVersion: SCORING_VERSION,
    generatedAt: new Date().toISOString(),
    dataSource: provider.source,
    reviewsIncluded,
    categoryBucket: scored.categoryBucket,
    listing: {
      placeId: listing.placeId,
      displayName: listing.displayName,
      formattedAddress: listing.formattedAddress,
      categoryLabel:
        listing.primaryTypeDisplayName ||
        listing.primaryType?.replace(/_/g, ' ') ||
        'Local Listing',
      businessStatus: listing.businessStatus,
      ...(listing.nationalPhoneNumber
        ? { nationalPhoneNumber: listing.nationalPhoneNumber }
        : {}),
      ...(listing.weekdayDescriptions && listing.weekdayDescriptions.length > 0
        ? { weekdayDescriptions: listing.weekdayDescriptions }
        : {}),
      rating: listing.rating,
      userRatingCount: listing.userRatingCount,
      photoCountVisible: listing.photos.length,
    },
    overallScore: scored.overallScore,
    scoreBand: scored.scoreBand,
    bandLabel: scored.bandLabel,
    ...(listing.businessStatus === 'CLOSED_PERMANENTLY'
      ? { isPermanentlyClosed: true }
      : {}),
    sections: scored.sections,
    actions,
    competitors: scored.competitors,
    ...(reviewHighlights.length > 0 ? { reviewHighlights } : {}),
    ...(reviewThemes.length > 0 ? { reviewThemes } : {}),
    apiDisclosures,
  };

  return { resolved, report };
}

export async function generateVisibilityReport(
  rawInput: string,
  options: { forceMock?: boolean } = {},
): Promise<BuildReportResult> {
  const resolved = await resolveListingInput(rawInput, {
    allowNetwork: true,
  });

  return buildVisibilityReportFromResolved(resolved, options);
}
