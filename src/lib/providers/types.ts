import type {
  CompetitorAvailabilityReason,
  CompetitorSummary,
  PlaceListing,
  ResolvedMapsLink,
} from '@/types';

export interface PlacesDataResult {
  listing: PlaceListing;
  competitors: CompetitorSummary[];
  competitorAvailabilityReason?: CompetitorAvailabilityReason;
  reviewsIncluded?: boolean;
}

export interface PlacesDataProvider {
  readonly source: 'mock' | 'google_places';
  resolveListingAndCompetitors(resolved: ResolvedMapsLink): Promise<PlacesDataResult>;
}

export class ProviderError extends Error {
  readonly status: number;

  constructor(message: string, status = 502) {
    super(message);
    this.name = 'ProviderError';
    this.status = status;
  }
}
