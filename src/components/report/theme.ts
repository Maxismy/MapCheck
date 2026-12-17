import { getLoadedLocale, localizeAction, type Lang } from '@/lib/content/i18n';
import type { ScoreBand, VisibilityReport } from '@/types';

export function getBandTheme(band: ScoreBand, lang: Lang) {
  const verdictText = getLoadedLocale(lang).ui.verdicts[band];
  switch (band) {
    case 'good':
      return {
        cardBg: 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/60',
        badge:
          'bg-emerald-100 text-emerald-950 dark:bg-emerald-900/80 dark:text-emerald-100',
        circleBg: 'bg-emerald-800 text-white dark:bg-emerald-500 dark:text-emerald-950',
        verdictText,
      };
    case 'okay':
      return {
        cardBg: 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/50',
        badge:
          'bg-amber-100 text-amber-950 dark:bg-amber-900/80 dark:text-amber-100',
        circleBg: 'bg-amber-600 text-white dark:bg-amber-400 dark:text-amber-950',
        verdictText,
      };
    case 'needs_work':
      return {
        cardBg: 'border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/50',
        badge:
          'bg-rose-100 text-rose-950 dark:bg-rose-900/80 dark:text-rose-100',
        circleBg: 'bg-rose-700 text-white dark:bg-rose-500 dark:text-white',
        verdictText,
      };
  }
}

export function getGoogleMapsOpenUrl(listing: VisibilityReport['listing']): string {
  const isMock = listing.placeId.startsWith('mock_');
  const query = encodeURIComponent(listing.displayName);
  if (!isMock) {
    return `https://www.google.com/maps/search/?api=1&query=${query}&query_place_id=${encodeURIComponent(listing.placeId)}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getGoogleReviewUrl(listing: VisibilityReport['listing']): {
  url: string;
  isDemo: boolean;
} {
  const isMock = listing.placeId.startsWith('mock_');
  if (!isMock) {
    return {
      url: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(listing.placeId)}`,
      isDemo: false,
    };
  }
  return {
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.displayName)}`,
    isDemo: true,
  };
}

export function buildWhatsAppShareUrl(
  report: VisibilityReport,
  lang: Lang,
  appOrigin = '',
): string {
  const locale = getLoadedLocale(lang);
  const topFixes = report.actions
    .slice(0, 3)
    .map((a, idx) => `${idx + 1}. ${localizeAction(a, lang).title}`)
    .join('\n');

  const sampleTag = report.dataSource === 'mock' ? `[${locale.ui.demoDataBadge}]\n` : '';
  const header = report.isPermanentlyClosed
    ? `*${report.listing.displayName} — ${locale.ui.permClosedBadge}*`
    : locale.whatsappHeader(report.listing.displayName, report.overallScore);
  const footer = appOrigin
    ? `${locale.whatsappFooterPrefix} ${appOrigin}`
    : '';

  const text = [
    `${sampleTag}${header}`,
    '',
    locale.whatsappSub,
    topFixes,
    '',
    footer,
  ]
    .filter(Boolean)
    .join('\n');
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function buildInviteNeighbourWhatsAppUrl(
  lang: Lang,
  appOrigin = '',
): string {
  const locale = getLoadedLocale(lang);
  const text = locale.ui.checkNeighbourText(appOrigin || 'https://mapcheck.app');
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function buildProgressWhatsAppUrl(
  shopName: string,
  prevScore: number,
  currScore: number,
  lang: Lang,
  appOrigin = '',
): string {
  const locale = getLoadedLocale(lang);
  const text = locale.ui.shareProgressText(
    shopName,
    prevScore,
    currScore,
    appOrigin || 'https://mapcheck.app',
  );
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export interface HelperStepPayload {
  title: string;
  whatToDo: string;
  guidePath?: string;
}

export function buildHelperWhatsAppUrl(params: {
  shopName: string;
  steps: HelperStepPayload[];
  mapsUrl: string;
  lang: Lang;
  appOrigin?: string;
}): string {
  const locale = getLoadedLocale(params.lang);
  const origin = params.appOrigin || '';
  const lines: string[] = [locale.ui.helperWaIntro(params.shopName), ''];

  params.steps.slice(0, 5).forEach((step, idx) => {
    lines.push(`${idx + 1}. *${step.title}*`);
    lines.push(`   ${step.whatToDo}`);
    if (step.guidePath && origin) {
      lines.push(`   ${origin}${step.guidePath}`);
    }
  });

  lines.push('', params.mapsUrl);
  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}
