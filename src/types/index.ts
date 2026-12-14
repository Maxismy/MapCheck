export type ListingCategoryBucket = 'eatery' | 'shop' | 'society' | 'other';

export type ScoreBand = 'needs_work' | 'okay' | 'good';

export type CheckStatus = 'pass' | 'partial' | 'fail' | 'na';

export type EffortLevel = 'low' | 'medium' | 'high';

export type ImpactLevel = 'high' | 'medium' | 'low';

export type DataSourceMode = 'mock' | 'google_places';

export interface LatLng {
  lat: number;
  lng: number;
}

export interface PlacePhotoMeta {
  widthPx: number;
  heightPx: number;
}

export interface PlaceReviewSample {
  rating: number;
  publishTime?: string;
  relativePublishTimeDescription?: string;
  text?: string;
}

export interface PlaceListing {
  placeId: string;
  displayName: string;
  formattedAddress?: string;
  location?: LatLng;
  primaryType?: string;
  primaryTypeDisplayName?: string;
  types: string[];
  businessStatus?: 'OPERATIONAL' | 'CLOSED_TEMPORARILY' | 'CLOSED_PERMANENTLY' | string;
  nationalPhoneNumber?: string;
  websiteUri?: string;
  hasRegularOpeningHours: boolean;
  weekdayDescriptions?: string[];
  photos: PlacePhotoMeta[];
  rating?: number;
  userRatingCount?: number;
  reviews: PlaceReviewSample[];
}

export interface CompetitorSummary {
  placeId: string;
  displayName: string;
  rating?: number;
  userRatingCount?: number;
}

export interface ResolvedMapsLink {
  originalInput: string;
  extractedUrl: string;
  resolvedUrl: string;
  placeId?: string;
  queryText?: string;
  coords?: LatLng;
  resolutionMethod: 'direct_url' | 'redirect' | 'mock_preset' | 'text_search';
}

export interface IndividualCheckResult {
  id: string;
  label: string;
  status: CheckStatus;
  earnedPoints: number;
  maxPoints: number;
  detail: string;
}

export interface SectionScore {
  id: 'profile' | 'photos' | 'reviews' | 'competitiveness';
  title: string;
  weightPercent: number;
  score: number;
  weightedContribution: number;
  oneLineSummary: string;
  checks: IndividualCheckResult[];
}

export interface ActionItem {
  id: string;
  title: string;
  whatToDo: string;
  whyItMatters: string;
  effort: EffortLevel;
  impact: ImpactLevel;
  priorityScore: number;
  sectionId: SectionScore['id'];
}

export interface CompetitorBenchmark {
  competitorCount: number;
  medianRating: number | null;
  medianReviewCount: number | null;
  topCompetitors: CompetitorSummary[];
}

export interface VisibilityReport {
  generatedAt: string;
  dataSource: DataSourceMode;
  categoryBucket: ListingCategoryBucket;
  listing: {
    placeId: string;
    displayName: string;
    formattedAddress?: string;
    categoryLabel: string;
    businessStatus?: string;
    rating?: number;
    userRatingCount?: number;
    photoCountVisible: number;
  };
  overallScore: number;
  scoreBand: ScoreBand;
  bandLabel: string;
  sections: SectionScore[];
  actions: ActionItem[];
  competitors: CompetitorBenchmark;
  apiDisclosures: string[];
}
