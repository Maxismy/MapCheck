import type { CompetitorSummary, PlaceListing, ResolvedMapsLink } from '@/types';

export interface PlacesDataProvider {
  readonly source: 'mock' | 'google_places';
  resolveListingAndCompetitors(resolved: ResolvedMapsLink): Promise<{
    listing: PlaceListing;
    competitors: CompetitorSummary[];
  }>;
}

export class ProviderError extends Error {
  readonly status: number;

  constructor(message: string, status = 502) {
    super(message);
    this.name = 'ProviderError';
    this.status = status;
  }
}
