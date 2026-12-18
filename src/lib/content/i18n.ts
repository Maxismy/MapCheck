import type { ActionItem, SectionScore } from '@/types';
import {
  LANGUAGE_OPTIONS,
  toBcp47Lang,
  type Lang,
  type LocaleBundle,
  type UiCopySet,
  type WizardCategoryId,
} from './i18n-types';
import enLocale from './locales/en';

export { LANGUAGE_OPTIONS, toBcp47Lang };
export type { Lang, LocaleBundle, UiCopySet, WizardCategoryId };

const LOADERS: Record<Lang, () => Promise<LocaleBundle>> = {
  en: async () => enLocale,
  hinglish: async () => (await import('./locales/hinglish')).default,
  hi: async () => (await import('./locales/hi')).default,
  mr: async () => (await import('./locales/mr')).default,
  ta: async () => (await import('./locales/ta')).default,
  te: async () => (await import('./locales/te')).default,
  kn: async () => (await import('./locales/kn')).default,
};

const localeCache: Partial<Record<Lang, LocaleBundle>> = {
  en: enLocale,
};

const listeners = new Set<() => void>();

export function subscribeLocaleCache(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function loadLocale(lang: Lang): Promise<LocaleBundle> {
  const existing = localeCache[lang];
  if (existing) return existing;

  const bundle = await LOADERS[lang]();
  localeCache[lang] = bundle;
  for (const listener of listeners) {
    listener();
  }
  return bundle;
}

export function getLoadedLocale(lang: Lang): LocaleBundle {
  return localeCache[lang] ?? enLocale;
}

export function getLocaleServerSnapshot(): LocaleBundle {
  return enLocale;
}

export function formatActionWithBundle(
  action: ActionItem,
  bundle: LocaleBundle,
  lang: Lang,
): ActionItem {
  if (lang === 'en') {
    return action;
  }

  const baseTranslated =
    action.id === 'act_get_reviews' && action.meta?.isSociety
      ? bundle.societyReviewAction
      : bundle.actions[action.id];
  if (!baseTranslated) {
    return action;
  }

  let title = baseTranslated.title;
  if (action.id === 'act_photos' && action.meta?.missingPhotos) {
    title = bundle.missingPhotosTitle(action.meta.missingPhotos);
  }

  let whatToDo = baseTranslated.whatToDo;
  if (action.id === 'act_get_reviews' && action.meta?.targetReviews) {
    whatToDo = `${whatToDo}${bundle.reviewGoalSuffix(action.meta.targetReviews)}`;
  }

  return {
    ...action,
    title,
    whatToDo,
    whyItMatters: baseTranslated.whyItMatters,
  };
}

export function localizeAction(action: ActionItem, lang: Lang): ActionItem {
  return formatActionWithBundle(action, getLoadedLocale(lang), lang);
}

export function localizeSectionSummary(
  section: SectionScore,
  bundle: LocaleBundle,
  listing?: { rating?: number; userRatingCount?: number; photoCountVisible?: number },
): string {
  const s = bundle.ui.sectionSummaries;
  if (section.id === 'profile') {
    const missing = section.checks.filter((c) => c.status === 'fail').length;
    return missing === 0 ? s.profileComplete : s.profileMissing(missing);
  }
  if (section.id === 'photos') {
    const count = listing?.photoCountVisible ?? (section.score === 0 ? 0 : 1);
    if (count === 0) return s.photosNone;
    return count >= 8 ? s.photosGood : s.photosLow(count);
  }
  if (section.id === 'reviews') {
    const count = listing?.userRatingCount ?? 0;
    if (count === 0) return s.reviewsNone;
    const ratingStr = (listing?.rating ?? 0).toFixed(1);
    const recStatus =
      section.checks.find((c) => c.id === 'reviews_recency')?.status ?? 'na';
    if (recStatus === 'pass') return s.reviewsActive(ratingStr, count);
    if (recStatus === 'fail') return s.reviewsSlow(ratingStr, count);
    return s.reviewsUnknownRecency(ratingStr, count);
  }
  if (section.id === 'competitiveness') {
    if (section.excluded) return s.compExcluded;
    const ratingPass = section.checks.find((c) => c.id === 'comp_rating')?.status === 'pass';
    const volPass = section.checks.find((c) => c.id === 'comp_reviews')?.status === 'pass';
    if (ratingPass && volPass) return s.compAhead;
    return ratingPass ? s.compStrongRating : s.compBehind;
  }
  return section.oneLineSummary;
}
