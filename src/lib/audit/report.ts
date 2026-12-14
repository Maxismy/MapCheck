import { generateDeterministicActions } from './actions';
import { resolveListingInput } from '../maps/link-resolver';
import { getPlacesDataProvider } from '../providers';
import { scoreListing } from './scoring';
import type { ResolvedMapsLink, VisibilityReport } from '@/types';

export interface BuildReportResult {
  resolved: ResolvedMapsLink;
  report: VisibilityReport;
}

export async function generateVisibilityReport(
  rawInput: string,
  options: { forceMock?: boolean } = {},
): Promise<BuildReportResult> {
  const provider = getPlacesDataProvider(options.forceMock);
  const resolved = await resolveListingInput(rawInput, {
    allowNetwork: true,
  });

  const { listing, competitors } =
    await provider.resolveListingAndCompetitors(resolved);

  const scored = scoreListing(listing, competitors);
  const actions = generateDeterministicActions(
    listing,
    scored.categoryBucket,
    scored.sections,
    scored.competitors,
  );

  const apiDisclosures = [
    'Public Google Places data returns up to 5 top reviews and up to 10 visible photos.',
    'Owner review replies, total photo counts, and private search/call views are not exposed by the public API.',
  ];

  if (provider.source === 'mock') {
    apiDisclosures.unshift(
      'Demo / Mock Mode is active ($0 local mode) — sample listing data is shown instead of live Google Places calls.',
    );
  }

  const report: VisibilityReport = {
    generatedAt: new Date().toISOString(),
    dataSource: provider.source,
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
      rating: listing.rating,
      userRatingCount: listing.userRatingCount,
      photoCountVisible: listing.photos.length,
    },
    overallScore: scored.overallScore,
    scoreBand: scored.scoreBand,
    bandLabel: scored.bandLabel,
    sections: scored.sections,
    actions,
    competitors: scored.competitors,
    apiDisclosures,
  };

  return { resolved, report };
}
