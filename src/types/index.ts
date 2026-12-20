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
  categoryLabel?: string;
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

export type CheckId =
  | 'profile_operational'
  | 'profile_phone'
  | 'profile_hours'
  | 'profile_website'
  | 'profile_category'
  | 'profile_name_clean'
  | 'photos_count'
  | 'photos_quality'
  | 'reviews_rating'
  | 'reviews_volume'
  | 'reviews_recency'
  | 'comp_unavailable'
  | 'comp_rating'
  | 'comp_reviews';

export type ActionId =
  | 'act_reopen_shop'
  | 'act_clean_name'
  | 'act_hours'
  | 'act_phone'
  | 'act_photos'
  | 'act_photo_quality'
  | 'act_get_reviews'
  | 'act_fix_rating'
  | 'act_competitiveness'
  | 'act_website'
  | 'act_category'
  | 'act_reply_reviews'
  | 'act_verify_pin'
  | 'act_fresh_photos'
  | 'act_description_services'
  | 'act_holiday_hours';

export interface IndividualCheckResult {
  id: CheckId;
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
  excluded?: boolean;
}

export type ActionKind = 'finding' | 'tip';

export interface ActionItemMeta {
  missingPhotos?: number;
  targetReviews?: number;
  isSociety?: boolean;
}

export interface ActionItem {
  id: ActionId;
  kind: ActionKind;
  title: string;
  whatToDo: string;
  whyItMatters: string;
  effort: EffortLevel;
  impact: ImpactLevel;
  priorityScore: number;
  sectionId: SectionScore['id'];
  meta?: ActionItemMeta;
}

export type CompetitorAvailabilityReason =
  | 'available'
  | 'no_matches'
  | 'lookup_failed'
  | 'missing_location_or_category'
  | 'insufficient_peer_metrics';

export interface CompetitorBenchmark {
  competitorCount: number;
  ratingSampleCount?: number;
  reviewCountSampleCount?: number;
  availabilityReason?: CompetitorAvailabilityReason;
  medianRating: number | null;
  medianReviewCount: number | null;
  topCompetitors: CompetitorSummary[];
}

export type ReviewThemeId =
  | 'parking'
  | 'price'
  | 'cleanliness'
  | 'wait'
  | 'staff'
  | 'quality';

export interface ReviewThemeMatch {
  id: ReviewThemeId;
  count: number;
  totalSampled: number;
}

export interface VisibilityReport {
  scoringVersion: number;
  generatedAt: string;
  dataSource: DataSourceMode;
  reviewsIncluded?: boolean;
  categoryBucket: ListingCategoryBucket;
  listing: {
    placeId: string;
    displayName: string;
    formattedAddress?: string;
    categoryLabel: string;
    businessStatus?: string;
    nationalPhoneNumber?: string;
    weekdayDescriptions?: string[];
    rating?: number;
    userRatingCount?: number;
    photoCountVisible: number;
  };
  overallScore: number;
  scoreBand: ScoreBand;
  bandLabel: string;
  isPermanentlyClosed?: boolean;
  sections: SectionScore[];
  actions: ActionItem[];
  competitors: CompetitorBenchmark;
  reviewHighlights?: PlaceReviewSample[];
  reviewThemes?: ReviewThemeMatch[];
  apiDisclosures: string[];
}
