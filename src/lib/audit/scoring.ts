import type {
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
]);

export function classifyCategoryBucket(listing: PlaceListing): ListingCategoryBucket {
  const allTypes = [listing.primaryType, ...listing.types].filter(Boolean) as string[];

  if (allTypes.some((t) => SOCIETY_TYPES.has(t))) {
    return 'society';
  }
  if (allTypes.some((t) => EATERY_TYPES.has(t))) {
    return 'eatery';
  }
  if (
    allTypes.some(
      (t) =>
        t.includes('store') ||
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

  if (/\b(society|chs|residency|apartments|enclave|towers)\b/i.test(listing.displayName)) {
    return 'society';
  }

  return 'other';
}

export function getScoreBand(score: number): { band: ScoreBand; label: string } {
  if (score >= 75) {
    return { band: 'good', label: 'Good' };
  }
  if (score >= 50) {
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

function scoreProfileSection(
  listing: PlaceListing,
  bucket: ListingCategoryBucket,
): SectionScore {
  const isSociety = bucket === 'society';
  const isOperational =
    !listing.businessStatus || listing.businessStatus === 'OPERATIONAL';

  const statusCheck: IndividualCheckResult = {
    id: 'profile_operational',
    label: 'Listing open status',
    status: isOperational ? 'pass' : 'fail',
    earnedPoints: isOperational ? 15 : 0,
    maxPoints: 15,
    detail: isOperational
      ? 'Marked as open and operational.'
      : `Current status is ${listing.businessStatus}.`,
  };

  const phoneCheck: IndividualCheckResult = {
    id: 'profile_phone',
    label: 'Phone number listed',
    status: listing.nationalPhoneNumber ? 'pass' : 'fail',
    earnedPoints: listing.nationalPhoneNumber ? 25 : 0,
    maxPoints: 25,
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
        earnedPoints: listing.hasRegularOpeningHours ? 25 : 0,
        maxPoints: 25,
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
          earnedPoints: listing.websiteUri ? 15 : 0,
          maxPoints: 15,
          detail: listing.websiteUri
            ? 'Website or link is attached.'
            : 'No website, Instagram, or WhatsApp link added.',
        };

  const hasSpecificCategory =
    Boolean(listing.primaryType) && !GENERIC_TYPES.has(listing.primaryType!);

  const categoryCheck: IndividualCheckResult = {
    id: 'profile_category',
    label: 'Specific business category',
    status: hasSpecificCategory ? 'pass' : 'fail',
    earnedPoints: hasSpecificCategory ? 20 : 0,
    maxPoints: 20,
    detail: hasSpecificCategory
      ? `Category set to ${listing.primaryTypeDisplayName || listing.primaryType}.`
      : 'Category is missing or too generic.',
  };

  const checks = [
    statusCheck,
    phoneCheck,
    hoursCheck,
    websiteCheck,
    categoryCheck,
  ];
  const score = normalizeSectionScore(checks);
  const weightPercent = 30;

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
  const count = listing.photos.length; // Google Places API (New) returns up to 10
  let countPoints = 0;
  let countStatus: IndividualCheckResult['status'] = 'fail';

  if (count >= 8) {
    countPoints = 75;
    countStatus = 'pass';
  } else if (count >= 4) {
    countPoints = 50;
    countStatus = 'partial';
  } else if (count >= 1) {
    countPoints = 25;
    countStatus = 'partial';
  }

  const countCheck: IndividualCheckResult = {
    id: 'photos_count',
    label: 'Photo count (up to 10 visible)',
    status: countStatus,
    earnedPoints: countPoints,
    maxPoints: 75,
    detail:
      count === 0
        ? 'No photos found on the listing.'
        : count >= 10
          ? '10+ photos visible (maximum returned by public API).'
          : `${count} photo${count === 1 ? '' : 's'} visible via API.`,
  };

  const hdCount = listing.photos.filter((p) => p.widthPx >= 720).length;
  const hdStatus: IndividualCheckResult['status'] =
    count === 0 ? 'fail' : hdCount >= Math.ceil(count / 2) ? 'pass' : 'partial';
  const hdPoints = count === 0 ? 0 : hdStatus === 'pass' ? 25 : 12;

  const qualityCheck: IndividualCheckResult = {
    id: 'photos_quality',
    label: 'Clear photo resolution',
    status: hdStatus,
    earnedPoints: hdPoints,
    maxPoints: 25,
    detail:
      count === 0
        ? 'Add bright, sharp photos so resolution can be verified.'
        : `${hdCount} of ${count} visible photos are high resolution (720px+ wide).`,
  };

  const checks = [countCheck, qualityCheck];
  const score = normalizeSectionScore(checks);
  const weightPercent = 15;

  const oneLineSummary =
    count === 0
      ? 'No photos are visible — listings with photos earn much more trust.'
      : count >= 8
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

function scoreReviewsSection(listing: PlaceListing, nowMs = Date.now()): SectionScore {
  const rating = listing.rating ?? 0;
  const reviewCount = listing.userRatingCount ?? 0;

  let ratingPoints = 0;
  let ratingStatus: IndividualCheckResult['status'] = 'fail';
  if (reviewCount === 0 || !listing.rating) {
    ratingPoints = 0;
    ratingStatus = 'fail';
  } else if (rating >= 4.3) {
    ratingPoints = 40;
    ratingStatus = 'pass';
  } else if (rating >= 3.8) {
    ratingPoints = 28;
    ratingStatus = 'partial';
  } else {
    ratingPoints = 12;
    ratingStatus = 'fail';
  }

  const ratingCheck: IndividualCheckResult = {
    id: 'reviews_rating',
    label: 'Overall star rating',
    status: ratingStatus,
    earnedPoints: ratingPoints,
    maxPoints: 40,
    detail: listing.rating
      ? `Rated ${listing.rating.toFixed(1)} out of 5.`
      : 'No star rating yet.',
  };

  let volumePoints = 0;
  let volumeStatus: IndividualCheckResult['status'] = 'fail';
  if (reviewCount >= 100) {
    volumePoints = 35;
    volumeStatus = 'pass';
  } else if (reviewCount >= 25) {
    volumePoints = 25;
    volumeStatus = 'partial';
  } else if (reviewCount >= 5) {
    volumePoints = 14;
    volumeStatus = 'partial';
  }

  const volumeCheck: IndividualCheckResult = {
    id: 'reviews_volume',
    label: 'Total review volume',
    status: volumeStatus,
    earnedPoints: volumePoints,
    maxPoints: 35,
    detail: `${reviewCount} total Google review${reviewCount === 1 ? '' : 's'}.`,
  };

  const ninetyDaysMs = 90 * 24 * 60 * 60 * 1000;
  const hasRecentReview = listing.reviews.some((r) => {
    if (!r.publishTime) return false;
    const parsed = Date.parse(r.publishTime);
    return Number.isFinite(parsed) && nowMs - parsed <= ninetyDaysMs;
  });

  const recencyCheck: IndividualCheckResult = {
    id: 'reviews_recency',
    label: 'Recent review activity',
    status: hasRecentReview ? 'pass' : 'fail',
    earnedPoints: hasRecentReview ? 25 : 0,
    maxPoints: 25,
    detail: hasRecentReview
      ? 'At least one sampled review was posted in the last 90 days.'
      : 'No recent reviews in the last 90 days among the 5 sampled reviews.',
  };

  const checks = [ratingCheck, volumeCheck, recencyCheck];
  const score = normalizeSectionScore(checks);
  const weightPercent = 35;

  const oneLineSummary =
    reviewCount === 0
      ? 'No customer reviews yet — getting your first 10 reviews is top priority.'
      : `${rating.toFixed(1)}★ across ${reviewCount} reviews${hasRecentReview ? ' with recent activity.' : ', but recent reviews are slowing down.'}`;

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

function scoreCompetitivenessSection(
  listing: PlaceListing,
  competitors: CompetitorSummary[],
): { section: SectionScore; benchmark: CompetitorBenchmark } {
  const ratings = competitors
    .map((c) => c.rating)
    .filter((r): r is number => typeof r === 'number' && r > 0);
  const counts = competitors
    .map((c) => c.userRatingCount)
    .filter((c): c is number => typeof c === 'number' && c >= 0);

  const medianRating = computeMedian(ratings);
  const medianReviewCount = computeMedian(counts);

  const benchmark: CompetitorBenchmark = {
    competitorCount: competitors.length,
    medianRating: medianRating !== null ? Number(medianRating.toFixed(1)) : null,
    medianReviewCount:
      medianReviewCount !== null ? Math.round(medianReviewCount) : null,
    topCompetitors: [...competitors]
      .sort((a, b) => (b.userRatingCount ?? 0) - (a.userRatingCount ?? 0))
      .slice(0, 5),
  };

  const weightPercent = 20;

  if (competitors.length === 0) {
    return {
      benchmark,
      section: {
        id: 'competitiveness',
        title: 'Local Competitiveness',
        weightPercent,
        score: 50,
        weightedContribution: 10,
        oneLineSummary:
          'Not enough nearby listings in the same category to benchmark.',
        checks: [
          {
            id: 'comp_unavailable',
            label: 'Nearby comparison',
            status: 'na',
            earnedPoints: 0,
            maxPoints: 0,
            detail: 'No comparable nearby listings found within 2 km.',
          },
        ],
      },
    };
  }

  const listingRating = listing.rating ?? 0;
  const listingReviews = listing.userRatingCount ?? 0;

  const ratingDiff = medianRating !== null ? listingRating - medianRating : 0;
  const compRatingPoints =
    ratingDiff >= 0.1 ? 50 : ratingDiff >= -0.2 ? 32 : 12;
  const compRatingStatus: IndividualCheckResult['status'] =
    ratingDiff >= 0.1 ? 'pass' : ratingDiff >= -0.2 ? 'partial' : 'fail';

  const compRatingCheck: IndividualCheckResult = {
    id: 'comp_rating',
    label: 'Rating vs. nearby listings',
    status: compRatingStatus,
    earnedPoints: compRatingPoints,
    maxPoints: 50,
    detail:
      medianRating !== null
        ? `Your ${listingRating.toFixed(1)}★ vs. nearby median ${medianRating.toFixed(1)}★.`
        : 'Nearby ratings unavailable.',
  };

  const ratio =
    medianReviewCount && medianReviewCount > 0
      ? listingReviews / medianReviewCount
      : listingReviews > 0
        ? 1
        : 0;
  const compVolumePoints = ratio >= 1 ? 50 : ratio >= 0.5 ? 28 : 10;
  const compVolumeStatus: IndividualCheckResult['status'] =
    ratio >= 1 ? 'pass' : ratio >= 0.5 ? 'partial' : 'fail';

  const compVolumeCheck: IndividualCheckResult = {
    id: 'comp_reviews',
    label: 'Reviews vs. nearby listings',
    status: compVolumeStatus,
    earnedPoints: compVolumePoints,
    maxPoints: 50,
    detail:
      medianReviewCount !== null
        ? `Your ${listingReviews} reviews vs. nearby median ${Math.round(medianReviewCount)}.`
        : 'Nearby review counts unavailable.',
  };

  const checks = [compRatingCheck, compVolumeCheck];
  const score = normalizeSectionScore(checks);

  const oneLineSummary =
    score >= 75
      ? 'You are ahead of or matching most nearby listings.'
      : 'Nearby listings currently have stronger ratings or more reviews.';

  return {
    benchmark,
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

export function scoreListing(
  listing: PlaceListing,
  competitors: CompetitorSummary[],
  nowMs = Date.now(),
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
  const reviews = scoreReviewsSection(listing, nowMs);
  const { section: competitiveness, benchmark } = scoreCompetitivenessSection(
    listing,
    competitors,
  );

  const sections = [profile, photos, reviews, competitiveness];
  const overallScore = Math.round(
    sections.reduce((sum, s) => sum + (s.score * s.weightPercent) / 100, 0),
  );
  const { band, label } = getScoreBand(overallScore);

  return {
    categoryBucket,
    overallScore,
    scoreBand: band,
    bandLabel: label,
    sections,
    competitors: benchmark,
  };
}
