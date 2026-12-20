import type {
  ActionId,
  CheckId,
  ReviewThemeId,
  ScoreBand,
  SectionScore,
} from '@/types';

export const LANG_CODES = [
  'en',
  'hinglish',
  'hi',
  'mr',
  'ta',
  'te',
  'kn',
] as const;

export type Lang = (typeof LANG_CODES)[number];

export type WizardCategoryId =
  | 'kirana'
  | 'eatery'
  | 'bakery'
  | 'salon'
  | 'pharmacy'
  | 'tailor'
  | 'repair'
  | 'hardware'
  | 'clinic'
  | 'tuition'
  | 'society'
  | 'custom';

export function toBcp47Lang(lang: Lang): string {
  return lang === 'hinglish' ? 'hi-Latn' : lang;
}

export interface LanguageOption {
  code: Lang;
  nativeLabel: string;
  speechLang: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', speechLang: 'en-IN' },
  { code: 'hinglish', nativeLabel: 'Hinglish', speechLang: 'en-IN' },
  { code: 'hi', nativeLabel: 'हिंदी', speechLang: 'hi-IN' },
  { code: 'mr', nativeLabel: 'मराठी', speechLang: 'mr-IN' },
  { code: 'ta', nativeLabel: 'தமிழ்', speechLang: 'ta-IN' },
  { code: 'te', nativeLabel: 'తెలుగు', speechLang: 'te-IN' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', speechLang: 'kn-IN' },
];

export interface LocalizedActionText {
  title: string;
  whatToDo: string;
  whyItMatters: string;
}

export interface UiCopySet {
  tagline: string;
  freeBadge: string;
  demoDataBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  inputLabel: string;
  inputPlaceholder: string;
  clear: string;
  checkButton: string;
  checking: string;
  howToTitle: string;
  howToStep1: string;
  howToStep2: string;
  samplesTitle: string;
  samplesSubtitle: string;
  demoBannerTitle: string;
  demoBannerBody: string;
  outOf100: string;
  reviewsWord: string;
  photosWord: string;
  listen: string;
  stopVoice: string;
  shareWhatsApp: string;
  savePdf: string;
  checkAnother: string;
  openOnMaps: string;
  stepsTitle: string;
  stepsSubtitle: string;
  whyHelps: string;
  markDone: string;
  doneLabel: string;
  doneCount: (done: number, total: number) => string;
  scoreBreakdownTitle: string;
  scoreBreakdownSubtitle: string;
  nearbyTitle: string;
  nearbyEmpty: string;
  starRatingLabel: string;
  customerReviewsLabel: string;
  nearbyAvg: string;
  nearbyListingsPrefix: string;
  qrTitle: string;
  qrSubtitle: string;
  qrPrintBtn: string;
  qrScanHint: string;
  qrDemoNote: string;
  replyTitle: string;
  replySubtitle: string;
  replyPositiveLabel: string;
  replyPositiveText: string;
  replyNegativeLabel: string;
  replyNegativeText: string;
  copyBtn: string;
  copiedBtn: string;
  descTitle: string;
  descSubtitle: string;
  descShuffle: string;
  descCopy: string;
  photoListTitle: string;
  photoListSubtitle: string;
  aboutTitle: string;
  claimShopPrompt: string;
  progressBaselineLabel: string;
  progressDeltaLabel: (delta: number, prevScore: number) => string;
  beatGoalTitle: string;
  beatGoalNeedReviews: (needed: number, targetName: string) => string;
  beatGoalNeedRating: (targetRating: number, targetName: string) => string;
  beatGoalAhead: string;
  reviewHighlightsTitle: string;
  waSiteTitle: string;
  waSiteSubtitle: string;
  waPhonePlaceholder: string;
  waInvalidPhoneHint: string;
  waAskReviewTitle: string;
  waAskReviewBtn: string;
  waReviewMessageTemplate: (shopName: string, url: string) => string;
  permClosedBadge: string;
  permClosedNotice: string;
  confirmShopHeading: string;
  confirmShopYes: string;
  confirmShopNo: string;
  actionKindFinding: string;
  actionKindTip: string;
  sectionExcluded: string;
  verdicts: Record<ScoreBand, string>;
  effort: { low: string; medium: string; high: string };
  impact: { high: string; medium: string; low: string };
  sections: Record<SectionScore['id'], string>;
  checks: Record<CheckId, string>;
  sectionSummaries: {
    profileComplete: string;
    profileMissing: (n: number) => string;
    photosNone: string;
    photosGood: string;
    photosLow: (n: number) => string;
    reviewsNone: string;
    reviewsActive: (rating: string, count: number) => string;
    reviewsSlow: (rating: string, count: number) => string;
    reviewsUnknownRecency: (rating: string, count: number) => string;
    compExcluded: string;
    compAhead: string;
    compStrongRating: string;
    compBehind: string;
  };
  checkNeighbourBtn: string;
  checkNeighbourText: (url: string) => string;
  shareProgressBtn: string;
  shareProgressText: (
    shopName: string,
    prevScore: number,
    currScore: number,
    url: string,
  ) => string;
  guideLinkLabel: string;
  fixItStartBtn: string;
  fixItExitBtn: string;
  fixItStepOf: (current: number, total: number) => string;
  fixItDoneNextBtn: string;
  fixItSkipBtn: string;
  fixItAllDoneTitle: string;
  fixItAllDoneBody: string;
  helperSendBtn: string;
  helperWaIntro: (shopName: string) => string;
  reminderTitle: string;
  reminderSubtitle: string;
  reminderGoogleCalBtn: string;
  reminderIcsBtn: string;
  feedbackWrongBtn: string;
  feedbackSentLabel: string;
  reviewThemesTitle: string;
  reviewThemeLine: (count: number, total: number, themeLabel: string) => string;
  reviewThemes: Record<ReviewThemeId, string>;
  starterKitTitle: string;
  starterKitSubtitle: string;
  starterKitInstaPlaceholder: string;
  starterKitReviewLabel: string;
  starterKitDirectionsLabel: string;
  starterKitWhatsappLabel: string;
  starterKitInstaLabel: string;
  starterKitAddWaHint: string;
  starterKitAddInstaHint: string;
  starterKitPrintBtn: string;
  // AI Search / AEO Readiness
  aeoTitle: string;
  aeoSubtitle: string;
  aeoScoreLabel: (score: number) => string;
  aeoPromptLabel: string;
  aeoFaqTitle: string;
  aeoFaqCopyBtn: string;
  aeoSchemaTitle: string;
  aeoSchemaCopyBtn: string;
  aeoSignals: {
    entity: string;
    area: string;
    hours: string;
    contact: string;
    proof: string;
  };
  // Guided Create Google Listing Wizard (/create-listing)
  homeCreateCtaPrompt: string;
  homeCreateCtaBtn: string;
  createPageTitle: string;
  createPageSubtitle: string;
  createZeroQuotaNote: string;
  createStepDetailsTitle: string;
  createShopNameLabel: string;
  createShopNamePlaceholder: string;
  createNameCleanOk: string;
  createCategoryLabel: string;
  createAreaLabel: string;
  createAreaPlaceholder: string;
  createPhoneLabel: string;
  createHoursLabel: string;
  createVerifyTitle: string;
  createVerifyItems: readonly [string, string, string];
  createPackTitle: string;
  createOpenGoogleBtn: string;
  createShareHelperBtn: string;
  createBackToScanner: string;
  createDefaultSampleName: string;
  createCustomCategoryPlaceholder: string;
  createCustomHoursOption: string;
  createCustomHoursPlaceholder: string;
  createCategoryOptions: Record<WizardCategoryId, string>;
  createHoursPresets: readonly [string, string, string, string, string];
  createReadinessTitle: string;
  createReadinessSignals: {
    name: string;
    area: string;
    hours: string;
    contact: string;
    video: string;
  };
  createHelperPackHeader: (shopName: string) => string;
  createHelperCategoryPrefix: string;
  createHelperAreaPrefix: string;
  createHelperHoursPrefix: string;
  createHelperPhonePrefix: string;
  createHelperWebsitePrefix: string;
  createHelperDescPrefix: string;
  createHelperCreateLinkPrefix: string;
  aeoDraftBadge: string;
  aboutDisclosures: {
    sampleMode: string;
    publicLimits: string;
    reviewsDisabled: string;
    privateMetrics: string;
  };
  footerNav: {
    createListing: string;
    guides: string;
    howWeCalculate: string;
    privacy: string;
    terms: string;
    notAffiliated: string;
  };
}

export interface LocaleBundle {
  ui: UiCopySet;
  actions: Record<ActionId, LocalizedActionText>;
  societyReviewAction: LocalizedActionText;
  missingPhotosTitle: (n: number) => string;
  reviewGoalSuffix: (target: number) => string;
  whatsappHeader: (shopName: string, score: number) => string;
  whatsappSub: string;
  whatsappFooterPrefix: string;
}
