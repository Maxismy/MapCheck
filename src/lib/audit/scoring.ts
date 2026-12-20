import { SCORING_CONFIG } from './scoring-config';
import type {
  CheckStatus,
  CompetitorAvailabilityReason,
  CompetitorBenchmark,
  CompetitorSummary,
  IndividualCheckResult,
  ListingCategoryBucket,
  PlaceListing,
  ScoreBand,
  SectionScore,
} from '@/types';

const SOCIETY_TYPES = new Set([
  'housing_complex',
  'apartment_complex',
  'apartment_building',
  'condominium_complex',
  'residential_area',
]);

const EATERY_TYPES = new Set([
  'restaurant',
  'cafe',
  'coffee_shop',
  'tea_house',
  'bakery',
  'fast_food_restaurant',
  'meal_takeaway',
  'food_court',
  'ice_cream_shop',
  'sweet_shop',
  'indian_restaurant',
  'breakfast_restaurant',
]);

const GENERIC_TYPES = new Set([
  'point_of_interest',
  'establishment',
  'premise',
  'locality',
  'store',
  'food',
]);

function bucketFromTypes(types: string[]): ListingCategoryBucket | null {
  if (types.some((t) => SOCIETY_TYPES.has(t))) {
    return 'society';
  }
  if (types.some((t) => EATERY_TYPES.has(t))) {
    return 'eatery';
  }
  if (
    types.some(
      (t) =>
        (t.includes('store') && t !== 'store') ||
        t.includes('salon') ||
        t.includes('repair') ||
        t === 'pharmacy' ||
        t === 'clinic' ||
        t === 'dentist' ||
        t === 'gym',
    )
  ) {
    return 'shop';
  }
  return null;
}

export function classifyCategoryBucket(listing: PlaceListing): ListingCategoryBucket {
  if (listing.primaryType) {
    const primaryMatch = bucketFromTypes([listing.primaryType]);
    if (primaryMatch) return primaryMatch;
  }

  const secondaryTypes = listing.types.filter((t) => Boolean(t) && t !== listing.primaryType);
  const secondaryMatch = bucketFromTypes(secondaryTypes);
  if (secondaryMatch) return secondaryMatch;

  if (/\b(society|chs|residency|apartments|enclave|towers)\b/i.test(listing.displayName)) {
    return 'society';
  }

  return 'other';
}

function tier<TStatus extends CheckStatus>(
  value: number,
  tiers: ReadonlyArray<{ readonly min: number; readonly points: number; readonly status: TStatus }>,
): { points: number; status: TStatus } {
  const matched = tiers.find((t) => value >= t.min) ?? tiers[tiers.length - 1];
  return { points: matched.points, status: matched.status };
}

function interpolateLinear(
  value: number,
  minIn: number,
  maxIn: number,
  minOut: number,
  maxOut: number,
): number {
  if (value <= minIn) return minOut;
  if (value >= maxIn) return maxOut;
  const ratio = (value - minIn) / (maxIn - minIn);
  return Math.round(minOut + ratio * (maxOut - minOut));
}

export function getScoreBand(score: number): { band: ScoreBand; label: string } {
  if (score >= SCORING_CONFIG.bands.goodMin) {
    return { band: 'good', label: 'Good' };
  }
  if (score >= SCORING_CONFIG.bands.okayMin) {
    return { band: 'okay', label: 'Okay' };
  }
  return { band: 'needs_work', label: 'Needs work' };
}

export function computeMedian(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) {
    return sorted[mid];
  }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

function normalizeSectionScore(checks: IndividualCheckResult[]): number {
  const applicable = checks.filter((c) => c.status !== 'na');
  const totalMax = applicable.reduce((acc, c) => acc + c.maxPoints, 0);
  if (totalMax === 0) return 100;
  const totalEarned = applicable.reduce((acc, c) => acc + c.earnedPoints, 0);
  return Math.round((totalEarned / totalMax) * 100);
}

const NAME_SPAM_KEYWORDS_RE =
  /\b(best|cheapest|cheap|number\s*1|no\.?\s*1|top\s*rated|near\s*me|24x7|24\s*hours|home\s*delivery|free\s*delivery|offer|offers|discount|discounts|lowest\s*price|open\s*now)\b/i;

const NAME_SPAM_SEPARATORS_RE = /\||\/\/|★|✅|🔥/;

export function analyzeDisplayNameHygiene(
  displayName: string,
  bucket: ListingCategoryBucket = 'other',
): {
  status: 'pass' | 'partial' | 'fail';
  detail: string;
} {
  const trimmed = displayName.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const hasPromoKeywords = NAME_SPAM_KEYWORDS_RE.test(trimmed);
  const hasSeparatorSpam = NAME_SPAM_SEPARATORS_RE.test(trimmed);
  const isOverlong =
    bucket !== 'society' &&
    (trimmed.length > SCORING_CONFIG.profile.maxTitleChars ||
      wordCount > SCORING_CONFIG.profile.maxTitleWords);

  if (hasPromoKeywords || hasSeparatorSpam) {
    return {
      status: 'partial',
      detail:
        'Worth reviewing: keep only the words that appear on your physical signboard so automated Google filters do not flag extra keywords.',
    };
  }

  if (isOverlong) {
    return {
      status: 'partial',
      detail: `Name has ${wordCount} words (${trimmed.length} characters). Shorter signboard names are safer and easier to scan.`,
    };
  }

  return {
    status: 'pass',
    detail: 'Clean signboard-style name with no risky promotional keywords.',
  };
}

function scoreProfileSection(
  listing: PlaceListing,
  bucket: ListingCategoryBucket,
): SectionScore {
  const cfg = SCORING_CONFIG.profile;
  const isSociety = bucket === 'society';
  const rawStatus = listing.businessStatus?.trim();

  const statusCheck: IndividualCheckResult = !rawStatus
    ? {
        id: 'profile_operational',
        label: 'Listing open status',
        status: 'na',
        earnedPoints: 0,
        maxPoints: 0,
        detail: 'Business open status was not returned by Google.',
      }
    : rawStatus === 'OPERATIONAL'
      ? {
          id: 'profile_operational',
          label: 'Listing open status',
          status: 'pass',
          earnedPoints: cfg.operationalPoints,
          maxPoints: cfg.operationalPoints,
          detail: 'Marked as open and operational.',
        }
      : {
          id: 'profile_operational',
          label: 'Listing open status',
          status: 'fail',
          earnedPoints: 0,
          maxPoints: cfg.operationalPoints,
          detail: `Current status is ${rawStatus}.`,
        };

  const phoneCheck: IndividualCheckResult = {
    id: 'profile_phone',
    label: 'Phone number listed',
    status: listing.nationalPhoneNumber ? 'pass' : 'fail',
    earnedPoints: listing.nationalPhoneNumber ? cfg.phonePoints : 0,
    maxPoints: cfg.phonePoints,
    detail: listing.nationalPhoneNumber
      ? `Phone number visible (${listing.nationalPhoneNumber}).`
      : 'No phone number found on the listing.',
  };

  const hoursCheck: IndividualCheckResult = isSociety
    ? {
        id: 'profile_hours',
        label: 'Opening hours',
        status: 'na',
        earnedPoints: 0,
        maxPoints: 0,
        detail: 'Skipped for residential societies (not required).',
      }
    : {
        id: 'profile_hours',
        label: 'Opening hours',
        status: listing.hasRegularOpeningHours ? 'pass' : 'fail',
        earnedPoints: listing.hasRegularOpeningHours ? cfg.hoursPoints : 0,
        maxPoints: cfg.hoursPoints,
        detail: listing.hasRegularOpeningHours
          ? 'Weekly opening hours are filled in.'
          : 'Opening hours are missing.',
      };

  const websiteCheck: IndividualCheckResult =
    isSociety && !listing.websiteUri
      ? {
          id: 'profile_website',
          label: 'Website or social link',
          status: 'na',
          earnedPoints: 0,
          maxPoints: 0,
          detail: 'Optional for residential societies.',
        }
      : {
          id: 'profile_website',
          label: 'Website or social link',
          status: listing.websiteUri ? 'pass' : 'fail',
          earnedPoints: listing.websiteUri ? cfg.websitePoints : 0,
          maxPoints: cfg.websitePoints,
          detail: listing.websiteUri
            ? 'Website or link is attached.'
            : 'No website, Instagram, or WhatsApp link added.',
        };

  const typeIsGeneric = !listing.primaryType || GENERIC_TYPES.has(listing.primaryType);
  const hasSpecificCategory =
    !typeIsGeneric || Boolean(!listing.primaryType && listing.primaryTypeDisplayName);

  const categoryCheck: IndividualCheckResult = {
    id: 'profile_category',
    label: 'Specific business category',
    status: hasSpecificCategory ? 'pass' : 'fail',
    earnedPoints: hasSpecificCategory ? cfg.categoryPoints : 0,
    maxPoints: cfg.categoryPoints,
    detail: hasSpecificCategory
      ? `Category set to ${listing.primaryTypeDisplayName || listing.primaryType}.`
      : 'Category is missing or too generic.',
  };

  const nameHygiene = analyzeDisplayNameHygiene(listing.displayName, bucket);
  const nameHygieneCheck: IndividualCheckResult = {
    id: 'profile_name_clean',
    label: 'Name hygiene (signboard check)',
    status: nameHygiene.status,
    earnedPoints:
      nameHygiene.status === 'pass'
        ? cfg.nameCleanMaxPoints
        : nameHygiene.status === 'partial'
          ? cfg.nameCleanPartialPoints
          : 0,
    maxPoints: cfg.nameCleanMaxPoints,
    detail: nameHygiene.detail,
  };

  const checks = [
    statusCheck,
    phoneCheck,
    hoursCheck,
    websiteCheck,
    categoryCheck,
    nameHygieneCheck,
  ];
  const score = normalizeSectionScore(checks);
  const weightPercent = SCORING_CONFIG.weights.profile;

  const missingCount = checks.filter((c) => c.status === 'fail').length;
  const oneLineSummary =
    missingCount === 0
      ? 'All key contact and profile details are complete.'
      : `${missingCount} key profile detail${missingCount === 1 ? ' is' : 's are'} missing.`;

  return {
    id: 'profile',
    title: 'Profile Completeness',
    weightPercent,
    score,
    weightedContribution: Number(((score * weightPercent) / 100).toFixed(1)),
    oneLineSummary,
    checks,
  };
}

function scorePhotosSection(listing: PlaceListing): SectionScore {
  const cfg = SCORING_CONFIG.photos;
  const count = listing.photos.length; // Google Places API (New) returns up to 10
  const countTier = tier(count, cfg.countTiers);

  const countCheck: IndividualCheckResult = {
    id: 'photos_count',
    label: 'Photo count (up to 10 visible)',
    status: countTier.status,
    earnedPoints: countTier.points,
    maxPoints: cfg.countMaxPoints,
    detail:
      count === 0
        ? 'No photos found on the listing.'
        : count >= 10
          ? '10+ photos visible (maximum returned by public API).'
          : `${count} photo${count === 1 ? '' : 's'} visible via API.`,
  };

  const hdCount = listing.photos.filter((p) => p.widthPx >= cfg.hdMinWidthPx).length;
  const hdStatus: IndividualCheckResult['status'] =
    count === 0 ? 'fail' : hdCount >= Math.ceil(count / 2) ? 'pass' : 'partial';
  const hdPoints =
    count === 0
      ? 0
      : hdStatus === 'pass'
        ? cfg.qualityMaxPoints
        : cfg.qualityPartialPoints;

  const qualityCheck: IndividualCheckResult = {
    id: 'photos_quality',
    label: 'Clear photo resolution',
    status: hdStatus,
    earnedPoints: hdPoints,
    maxPoints: cfg.qualityMaxPoints,
    detail:
      count === 0
        ? 'Add bright, sharp photos so resolution can be verified.'
        : `${hdCount} of ${count} visible photos are high resolution (${cfg.hdMinWidthPx}px+ wide).`,
  };

  const checks = [countCheck, qualityCheck];
  const score = normalizeSectionScore(checks);
  const weightPercent = SCORING_CONFIG.weights.photos;

  const oneLineSummary =
    count === 0
      ? 'No photos are visible — listings with photos earn much more trust.'
      : count >= cfg.targetCount
        ? 'Good photo coverage across the 10 photos visible via the API.'
        : `Only ${count} photo${count === 1 ? '' : 's'} visible; adding clear photos will help visitors.`;

  return {
    id: 'photos',
    title: 'Photos',
    weightPercent,
    score,
    weightedContribution: Number(((score * weightPercent) / 100).toFixed(1)),
    oneLineSummary,
    checks,
  };
}

function scoreReviewsSection(
  listing: PlaceListing,
  nowMs = Date.now(),
  reviewsIncluded = true,
): SectionScore {
  const cfg = SCORING_CONFIG.reviews;
  const rating = listing.rating ?? 0;
  const reviewCount = listing.userRatingCount ?? 0;

  let ratingPoints = 0;
  let ratingStatus: IndividualCheckResult['status'] = 'fail';
  if (reviewCount === 0 || !listing.rating) {
    ratingPoints = 0;
    ratingStatus = 'fail';
  } else if (rating >= cfg.ratingGoodMin) {
    ratingPoints = interpolateLinear(
      rating,
      cfg.ratingGoodMin,
      cfg.ratingGoodTop,
      cfg.ratingGoodFloorPoints,
      cfg.ratingMaxPoints,
    );
    ratingStatus = 'pass';
  } else if (rating >= cfg.ratingOkayMin) {
    ratingPoints = interpolateLinear(
      rating,
      cfg.ratingOkayMin,
      cfg.ratingGoodMin,
      cfg.ratingOkayFloorPoints,
      cfg.ratingGoodFloorPoints,
    );
    ratingStatus = 'partial';
  } else {
    ratingPoints = interpolateLinear(
      rating,
      cfg.ratingLowMin,
      cfg.ratingOkayMin,
      cfg.ratingLowFloorPoints,
      cfg.ratingOkayFloorPoints,
    );
    ratingStatus = 'fail';
  }

  const ratingCheck: IndividualCheckResult = {
    id: 'reviews_rating',
    label: 'Overall star rating',
    status: ratingStatus,
    earnedPoints: ratingPoints,
    maxPoints: cfg.ratingMaxPoints,
    detail: listing.rating
      ? `Rated ${listing.rating.toFixed(1)} out of 5.`
      : 'No star rating yet.',
  };

  let volumePoints = 0;
  let volumeStatus: IndividualCheckResult['status'] = 'fail';
  if (reviewCount >= cfg.volumeGoodMin) {
    volumePoints = cfg.volumeMaxPoints;
    volumeStatus = 'pass';
  } else if (reviewCount >= cfg.volumeMidMin) {
    volumePoints = interpolateLinear(
      reviewCount,
      cfg.volumeMidMin,
      cfg.volumeGoodMin,
      cfg.volumeMidFloorPoints,
      cfg.volumeMaxPoints,
    );
    volumeStatus = 'partial';
  } else if (reviewCount >= cfg.volumeLowMin) {
    volumePoints = interpolateLinear(
      reviewCount,
      cfg.volumeLowMin,
      cfg.volumeMidMin,
      cfg.volumeLowFloorPoints,
      cfg.volumeMidFloorPoints,
    );
    volumeStatus = 'partial';
  } else if (reviewCount >= 1) {
    volumePoints = interpolateLinear(
      reviewCount,
      1,
      cfg.volumeLowMin,
      cfg.volumeSingleFloorPoints,
      cfg.volumeLowFloorPoints,
    );
    volumeStatus = 'fail';
  }

  const volumeCheck: IndividualCheckResult = {
    id: 'reviews_volume',
    label: 'Total review volume',
    status: volumeStatus,
    earnedPoints: volumePoints,
    maxPoints: cfg.volumeMaxPoints,
    detail: `${reviewCount} total Google review${reviewCount === 1 ? '' : 's'}.`,
  };

  const recencyWindowMs = cfg.recencyWindowDays * 24 * 60 * 60 * 1000;
  const hasRecentReview = listing.reviews.some((r) => {
    if (!r.publishTime) return false;
    const parsed = Date.parse(r.publishTime);
    if (!Number.isFinite(parsed)) return false;
    // Reject future timestamps so unverified clocks cannot earn recency credit
    return parsed <= nowMs && nowMs - parsed <= recencyWindowMs;
  });

  const reviewsDisabledWithCount =
    !reviewsIncluded && reviewCount > 0 && listing.reviews.length === 0;
  const sampleCoversAll = reviewsIncluded && reviewCount <= listing.reviews.length;
  const recencyStatus: IndividualCheckResult['status'] = hasRecentReview
    ? 'pass'
    : reviewsDisabledWithCount
      ? 'na'
      : sampleCoversAll
        ? 'fail'
        : 'na';

  const recencyCheck: IndividualCheckResult = {
    id: 'reviews_recency',
    label: 'Recent review activity',
    status: recencyStatus,
    earnedPoints: recencyStatus === 'pass' ? cfg.recencyMaxPoints : 0,
    maxPoints: recencyStatus === 'na' ? 0 : cfg.recencyMaxPoints,
    detail:
      recencyStatus === 'pass'
        ? `At least one sampled review was posted in the last ${cfg.recencyWindowDays} days.`
        : reviewsDisabledWithCount
          ? 'Review samples are disabled in server settings, so recent activity cannot be confirmed.'
          : recencyStatus === 'na'
            ? 'Google shares only a few reviews, so recent activity can\'t be confirmed.'
            : `No recent reviews in the last ${cfg.recencyWindowDays} days.`,
  };

  const checks = [ratingCheck, volumeCheck, recencyCheck];
  const score = normalizeSectionScore(checks);
  const weightPercent = SCORING_CONFIG.weights.reviews;

  const oneLineSummary =
    reviewCount === 0
      ? 'No customer reviews yet — getting your first 10 reviews is top priority.'
      : `${rating.toFixed(1)}★ across ${reviewCount} reviews${
          recencyStatus === 'pass'
            ? ' with recent activity.'
            : reviewsDisabledWithCount
              ? ' (review samples disabled in server settings).'
              : recencyStatus === 'na'
                ? ' (recent review activity cannot be confirmed from sample).'
                : ', but recent reviews are slowing down.'
        }`;

  return {
    id: 'reviews',
    title: 'Reviews & Reputation',
    weightPercent,
    score,
    weightedContribution: Number(((score * weightPercent) / 100).toFixed(1)),
    oneLineSummary,
    checks,
  };
}

function unavailableCompetitorDetail(reason: CompetitorAvailabilityReason): string {
  switch (reason) {
    case 'lookup_failed':
      return 'Nearby comparison lookup failed temporarily; excluded from your score so you are not penalized.';
    case 'missing_location_or_category':
      return 'Listing is missing coordinates or a primary category, so nearby peers could not be searched.';
    case 'insufficient_peer_metrics':
      return 'Nearby listings were found, but rating and review metrics were unavailable to compare.';
    case 'no_matches':
    default:
      return `No comparable nearby listings found within ${SCORING_CONFIG.competitiveness.radiusMeters} m.`;
  }
}

function scoreCompetitivenessSection(
  listing: PlaceListing,
  competitors: CompetitorSummary[],
  availabilityReason?: CompetitorAvailabilityReason,
): { section: SectionScore; benchmark: CompetitorBenchmark } {
  const cfg = SCORING_CONFIG.competitiveness;
  const ratings = competitors
    .map((c) => c.rating)
    .filter((r): r is number => typeof r === 'number' && Number.isFinite(r) && r > 0);
  const counts = competitors
    .map((c) => c.userRatingCount)
    .filter((c): c is number => typeof c === 'number' && Number.isFinite(c) && c >= 0);

  const medianRating = computeMedian(ratings);
  const medianReviewCount = computeMedian(counts);
  const resolvedEmptyReason: CompetitorAvailabilityReason =
    availabilityReason && availabilityReason !== 'available'
      ? availabilityReason
      : 'no_matches';

  const weightPercent = SCORING_CONFIG.weights.competitiveness;

  const baseBenchmark: CompetitorBenchmark = {
    competitorCount: competitors.length,
    ratingSampleCount: ratings.length,
    reviewCountSampleCount: counts.length,
    availabilityReason:
      competitors.length === 0 ? resolvedEmptyReason : 'available',
    medianRating: medianRating !== null ? Number(medianRating.toFixed(1)) : null,
    medianReviewCount:
      medianReviewCount !== null ? Math.round(medianReviewCount) : null,
    topCompetitors: [...competitors]
      .sort((a, b) => (b.userRatingCount ?? 0) - (a.userRatingCount ?? 0))
      .slice(0, 5),
  };

  if (competitors.length === 0) {
    const detail = unavailableCompetitorDetail(resolvedEmptyReason);
    return {
      benchmark: baseBenchmark,
      section: {
        id: 'competitiveness',
        title: 'Local Competitiveness',
        weightPercent,
        score: 0,
        weightedContribution: 0,
        excluded: true,
        oneLineSummary: detail,
        checks: [
          {
            id: 'comp_unavailable',
            label: 'Nearby comparison',
            status: 'na',
            earnedPoints: 0,
            maxPoints: 0,
            detail,
          },
        ],
      },
    };
  }

  const hasListingRating =
    typeof listing.rating === 'number' && Number.isFinite(listing.rating) && listing.rating > 0;
  const hasListingReviews =
    typeof listing.userRatingCount === 'number' &&
    Number.isFinite(listing.userRatingCount) &&
    listing.userRatingCount >= 0;

  let compRatingCheck: IndividualCheckResult;
  if (!hasListingRating || medianRating === null) {
    compRatingCheck = {
      id: 'comp_rating',
      label: 'Rating vs. nearby listings',
      status: 'na',
      earnedPoints: 0,
      maxPoints: 0,
      detail: !hasListingRating
        ? 'Your listing has no star rating yet to compare.'
        : 'Nearby ratings were not available for comparison.',
    };
  } else {
    const listingRating = listing.rating as number;
    const ratingDiff = Number((listingRating - medianRating).toFixed(2));
    const highRatingPass =
      listingRating >= cfg.alwaysPassRatingFloor ||
      ratingDiff >= cfg.medianToleranceDiff;
    const compRatingPoints = highRatingPass
      ? cfg.ratingMaxPoints
      : ratingDiff >= cfg.ratingPartialDiff
        ? interpolateLinear(
            ratingDiff,
            cfg.ratingPartialDiff,
            cfg.medianToleranceDiff,
            cfg.ratingPartialFloorPoints,
            cfg.ratingPartialTopPoints,
          )
        : interpolateLinear(
            ratingDiff,
            cfg.ratingFailMinDiff,
            cfg.ratingPartialDiff,
            cfg.ratingFailFloorPoints,
            cfg.ratingPartialFloorPoints,
          );
    const compRatingStatus: IndividualCheckResult['status'] = highRatingPass
      ? 'pass'
      : ratingDiff >= cfg.ratingPartialDiff
        ? 'partial'
        : 'fail';

    compRatingCheck = {
      id: 'comp_rating',
      label: 'Rating vs. nearby listings',
      status: compRatingStatus,
      earnedPoints: compRatingPoints,
      maxPoints: cfg.ratingMaxPoints,
      detail: highRatingPass
        ? `Your ${listingRating.toFixed(1)}★ matches or leads nearby listings (median ${medianRating.toFixed(1)}★, n=${ratings.length}).`
        : `Your ${listingRating.toFixed(1)}★ vs. nearby median ${medianRating.toFixed(1)}★ (n=${ratings.length}).`,
    };
  }

  let compVolumeCheck: IndividualCheckResult;
  if (!hasListingReviews || medianReviewCount === null) {
    compVolumeCheck = {
      id: 'comp_reviews',
      label: 'Reviews vs. nearby listings',
      status: 'na',
      earnedPoints: 0,
      maxPoints: 0,
      detail: !hasListingReviews
        ? 'Your review count was not available to compare.'
        : 'Nearby review counts were not available for comparison.',
    };
  } else {
    const listingReviews = listing.userRatingCount as number;
    const ratio =
      medianReviewCount > 0
        ? listingReviews / medianReviewCount
        : listingReviews > 0
          ? 1
          : 0;
    const compVolumePoints =
      ratio >= 1
        ? cfg.reviewsMaxPoints
        : interpolateLinear(ratio, 0, 1, cfg.reviewRatioFloorPoints, cfg.reviewsMaxPoints);
    const compVolumeStatus: IndividualCheckResult['status'] =
      ratio >= cfg.reviewRatioPassMin
        ? 'pass'
        : ratio >= cfg.reviewRatioPartialMin
          ? 'partial'
          : 'fail';

    compVolumeCheck = {
      id: 'comp_reviews',
      label: 'Reviews vs. nearby listings',
      status: compVolumeStatus,
      earnedPoints: compVolumePoints,
      maxPoints: cfg.reviewsMaxPoints,
      detail: `Your ${listingReviews} reviews vs. nearby median ${Math.round(medianReviewCount)} (n=${counts.length}).`,
    };
  }

  if (compRatingCheck.status === 'na' && compVolumeCheck.status === 'na') {
    const detail = unavailableCompetitorDetail('insufficient_peer_metrics');
    return {
      benchmark: {
        ...baseBenchmark,
        availabilityReason: 'insufficient_peer_metrics',
      },
      section: {
        id: 'competitiveness',
        title: 'Local Competitiveness',
        weightPercent,
        score: 0,
        weightedContribution: 0,
        excluded: true,
        oneLineSummary: detail,
        checks: [compRatingCheck, compVolumeCheck],
      },
    };
  }

  const checks = [compRatingCheck, compVolumeCheck];
  const score = normalizeSectionScore(checks);

  const oneLineSummary =
    compRatingCheck.status === 'pass' && compVolumeCheck.status === 'pass'
      ? 'Matching or leading nearby listings on rating and reviews.'
      : compRatingCheck.status === 'pass' && compVolumeCheck.status === 'na'
        ? 'Your rating is strong compared with nearby listings.'
        : compRatingCheck.status === 'pass'
          ? 'Your rating is strong; building more reviews will help close the gap with nearby shops.'
          : compRatingCheck.status === 'na' && compVolumeCheck.status === 'pass'
            ? 'Review count matches or leads nearby listings.'
            : 'Nearby listings currently have stronger ratings or more reviews.';

  return {
    benchmark: baseBenchmark,
    section: {
      id: 'competitiveness',
      title: 'Local Competitiveness',
      weightPercent,
      score,
      weightedContribution: Number(((score * weightPercent) / 100).toFixed(1)),
      oneLineSummary,
      checks,
    },
  };
}

export interface ScoreListingOptions {
  competitorAvailabilityReason?: CompetitorAvailabilityReason;
  reviewsIncluded?: boolean;
}

export function scoreListing(
  listing: PlaceListing,
  competitors: CompetitorSummary[],
  nowMs = Date.now(),
  options: ScoreListingOptions = {},
): {
  categoryBucket: ListingCategoryBucket;
  overallScore: number;
  scoreBand: ScoreBand;
  bandLabel: string;
  sections: SectionScore[];
  competitors: CompetitorBenchmark;
} {
  const categoryBucket = classifyCategoryBucket(listing);
  const profile = scoreProfileSection(listing, categoryBucket);
  const photos = scorePhotosSection(listing);
  const reviews = scoreReviewsSection(
    listing,
    nowMs,
    options.reviewsIncluded ?? true,
  );
  const { section: competitiveness, benchmark } = scoreCompetitivenessSection(
    listing,
    competitors,
    options.competitorAvailabilityReason,
  );

  const rawSections = [profile, photos, reviews, competitiveness];
  const active = rawSections.filter((s) => !s.excluded);
  const totalWeight = active.reduce((n, s) => n + s.weightPercent, 0);

  const sections = rawSections.map((s) =>
    s.excluded || totalWeight === 0
      ? { ...s, weightedContribution: 0 }
      : {
          ...s,
          weightedContribution: Number(
            (((s.score * s.weightPercent) / totalWeight) * 100 / 100).toFixed(1),
          ),
        },
  );

  const overallScore =
    totalWeight > 0
      ? Math.round(
          active.reduce((n, s) => n + s.score * s.weightPercent, 0) / totalWeight,
        )
      : 0;

  const isPermanentlyClosed = listing.businessStatus === 'CLOSED_PERMANENTLY';
  const { band, label } = isPermanentlyClosed
    ? { band: 'needs_work' as ScoreBand, label: 'Permanently closed' }
    : getScoreBand(overallScore);

  return {
    categoryBucket,
    overallScore,
    scoreBand: band,
    bandLabel: label,
    sections,
    competitors: benchmark,
  };
}
