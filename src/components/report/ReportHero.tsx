'use client';

import {
  ExternalLink,
  Printer,
  RotateCcw,
  Share2,
  Square,
  Star,
  Volume2,
} from 'lucide-react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  LANGUAGE_OPTIONS,
  localizeAction,
  UI_COPY,
  type Lang,
} from '@/lib/content/i18n';
import { cn } from '@/lib/utils/cn';
import type { VisibilityReport } from '@/types';
import {
  buildWhatsAppShareUrl,
  getBandTheme,
  getGoogleMapsOpenUrl,
} from './theme';

interface ReportHeroProps {
  report: VisibilityReport;
  lang: Lang;
  onReset: () => void;
}

const noopSubscribe = () => () => {};
const getSpeechSupportedClient = () => 'speechSynthesis' in window;
const getSpeechSupportedServer = () => false;
const getOriginClient = () => window.location.origin;
const getOriginServer = () => '';

export function ReportHero({ report, lang, onReset }: ReportHeroProps) {
  const copy = UI_COPY[lang];
  const theme = getBandTheme(report.scoreBand, lang);
  const [speaking, setSpeaking] = useState(false);
  const speechSupported = useSyncExternalStore(
    noopSubscribe,
    getSpeechSupportedClient,
    getSpeechSupportedServer,
  );
  const appOrigin = useSyncExternalStore(
    noopSubscribe,
    getOriginClient,
    getOriginServer,
  );

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function toggleReadAloud() {
    if (!speechSupported) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const localizedTop = report.actions
      .slice(0, 3)
      .map((a) => localizeAction(a, lang));

    const stepsText = localizedTop
      .map((a, i) => `${i + 1}. ${a.title}.`)
      .join(' ');
    const summaryText = `${report.listing.displayName}. ${report.overallScore} ${copy.outOf100}. ${theme.verdictText} ${stepsText}`;

    const langConfig = LANGUAGE_OPTIONS.find((l) => l.code === lang);
    const utterance = new SpeechSynthesisUtterance(summaryText);
    utterance.lang = langConfig?.speechLang ?? 'en-IN';
    utterance.rate = 0.92;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.cancel();
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.max(0, Math.min(100, report.overallScore));
  const dashOffset = circumference - (clampedScore / 100) * circumference;

  const ringStroke =
    report.scoreBand === 'good'
      ? '#059669'
      : report.scoreBand === 'okay'
        ? '#d97706'
        : '#e11d48';

  return (
    <section
      aria-labelledby="report-shop-heading"
      className="report-non-poster animate-studio-in studio-card print-break-inside-avoid rounded-2xl p-5 sm:p-7"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center rounded-full px-3 py-1 text-xs font-bold',
                theme.badge,
              )}
            >
              {theme.verdictText}
            </span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-emerald-900/70 dark:bg-[#0c1412] dark:text-slate-200">
              {report.listing.categoryLabel}
            </span>
          </div>

          <h1
            id="report-shop-heading"
            className="display-heading break-words text-2xl font-bold text-slate-950 dark:text-slate-50 sm:text-3xl"
          >
            {report.listing.displayName}
          </h1>

          {report.listing.formattedAddress && (
            <p className="max-w-[60ch] text-sm text-slate-700 dark:text-slate-300">
              {report.listing.formattedAddress}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-sm text-slate-700 dark:text-slate-200">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Star
                className="h-4 w-4 fill-amber-400 text-amber-500"
                aria-hidden="true"
              />
              <span className="tabular-nums font-bold text-slate-950 dark:text-white">
                {report.listing.rating ? report.listing.rating.toFixed(1) : '—'}
              </span>
              <span className="tabular-nums text-slate-700 dark:text-slate-300">
                ({report.listing.userRatingCount ?? 0} {copy.reviewsWord})
              </span>
            </span>
            <span
              className="text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            >
              |
            </span>
            <span className="tabular-nums font-medium text-slate-700 dark:text-slate-200">
              {report.listing.photoCountVisible} {copy.photosWord}
            </span>
          </div>
        </div>

        <div
          className="flex shrink-0 items-center gap-4 self-start md:self-center"
          role="img"
          aria-label={`${report.overallScore} ${copy.outOf100}`}
        >
          <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
            <svg
              className="h-full w-full -rotate-90"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="fill-white stroke-slate-200 dark:fill-[#101917] dark:stroke-emerald-950"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={ringStroke}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-300 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="tabular-nums text-2xl font-extrabold leading-none text-slate-950 dark:text-white sm:text-3xl">
                {report.overallScore}
              </span>
              <span className="mt-1 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                {copy.outOf100}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="no-print mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5 dark:border-emerald-950">
        {speechSupported && (
          <button
            type="button"
            onClick={toggleReadAloud}
            aria-pressed={speaking}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-[background-color,border-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950/80 sm:flex-none"
          >
            {speaking ? (
              <>
                <Square
                  className="h-4 w-4 fill-slate-900 dark:fill-slate-100"
                  aria-hidden="true"
                />
                {copy.stopVoice}
              </>
            ) : (
              <>
                <Volume2
                  className="h-4 w-4 text-emerald-800 dark:text-emerald-400"
                  aria-hidden="true"
                />
                {copy.listen}
              </>
            )}
          </button>
        )}

        <a
          href={buildWhatsAppShareUrl(report, lang, appOrigin)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.99] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400 sm:flex-none"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          {copy.shareWhatsApp}
        </a>

        <a
          href={getGoogleMapsOpenUrl(report.listing)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-[background-color,border-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950/80 sm:flex-none"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          {copy.openOnMaps}
        </a>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-[background-color,border-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950/80 sm:flex-none"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          {copy.savePdf}
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 transition-[background-color,border-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-200 dark:hover:bg-emerald-950/80 sm:ml-auto sm:w-auto"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {copy.checkAnother}
        </button>
      </div>
    </section>
  );
}
