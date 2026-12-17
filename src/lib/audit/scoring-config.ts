export const SCORING_VERSION = 1;

export const SCORING_CONFIG = {
  weights: {
    profile: 35,
    photos: 20,
    reviews: 30,
    competitiveness: 15,
  },
  profile: {
    operationalPoints: 15,
    phonePoints: 25,
    hoursPoints: 25,
    websitePoints: 15,
    categoryPoints: 20,
    nameCleanMaxPoints: 10,
    nameCleanPartialPoints: 5,
    maxTitleChars: 60,
    maxTitleWords: 7,
  },
  photos: {
    countTiers: [
      { min: 8, points: 75, status: 'pass' as const },
      { min: 4, points: 50, status: 'partial' as const },
      { min: 1, points: 25, status: 'partial' as const },
      { min: 0, points: 0, status: 'fail' as const },
    ],
    hdMinWidthPx: 720,
    qualityMaxPoints: 25,
    qualityPartialPoints: 12,
  },
  reviews: {
    ratingMaxPoints: 40,
    volumeMaxPoints: 35,
    recencyMaxPoints: 25,
    recencyWindowDays: 90,
  },
  competitiveness: {
    ratingMaxPoints: 50,
    reviewsMaxPoints: 50,
    alwaysPassRatingFloor: 4.5,
    medianToleranceDiff: -0.1,
  },
} as const;
