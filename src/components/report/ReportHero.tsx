'use client';

import {
  AlertOctagon,
  Award,
  Building2,
  ExternalLink,
  Printer,
  RotateCcw,
  Share2,
  Square,
  Star,
  Store,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import {
  formatActionWithBundle,
  LANGUAGE_OPTIONS,
  type Lang,
} from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import {
  safeGet,
  saveBoundedScoreHistory,
  type ScoreHistoryEntry,
} from '@/lib/storage/safe-storage';
import { cn } from '@/lib/utils/cn';
import type { VisibilityReport } from '@/types';
import {
  buildInviteNeighbourWhatsAppUrl,
  buildProgressWhatsAppUrl,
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
const getOriginClient = () => window.location.origin;
const getOriginServer = () => '';
const HISTORY_EVENT = 'mapcheck-history-updated';

function historyStorageKey(dataSource: string, placeId: string): string {
  return `mapcheck_history_${dataSource}_${placeId}`;
}

function subscribeHistory(onStoreChange: () => void): () => void {
  window.addEventListener(HISTORY_EVENT, onStoreChange);
  window.addEventListener('storage', onStoreChange);
  return () => {
    window.removeEventListener(HISTORY_EVENT, onStoreChange);
    window.removeEventListener('storage', onStoreChange);
  };
}

function subscribeSpeechVoices(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return () => {};
  }
  window.speechSynthesis.addEventListener('voiceschanged', onStoreChange);
  return () => {
    window.speechSynthesis.removeEventListener('voiceschanged', onStoreChange);
  };
}

function hasSpeechVoiceFor(prefix: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return false;
  return voices.some((v) => v.lang.toLowerCase().startsWith(prefix.toLowerCase()));
}

export function ReportHero({ report, lang, onReset }: ReportHeroProps) {
  const bundle = useLocaleBundle(lang);
  const copy = bundle.ui;
  const theme = getBandTheme(report.scoreBand, lang);
  const [speaking, setSpeaking] = useState(false);
  const langConfig = LANGUAGE_OPTIONS.find((l) => l.code === lang);
  const voicePrefix = langConfig?.speechLang.split('-')[0] ?? 'en';
  const speechSupported = useSyncExternalStore(
    subscribeSpeechVoices,
    () => hasSpeechVoiceFor(voicePrefix),
    () => false,
  );
  const appOrigin = useSyncExternalStore(
    noopSubscribe,
    getOriginClient,
    getOriginServer,
  );
  const storageKey = historyStorageKey(report.dataSource, report.listing.placeId);
  const rawHistory = useSyncExternalStore(
    subscribeHistory,
    () => {
      try {
        return window.localStorage.getItem(storageKey) ?? '';
      } catch {
        return '';
      }
    },
    () => '',
  );
  const history = useMemo<ScoreHistoryEntry | null>(() => {
    if (!rawHistory) return null;
    return safeGet<ScoreHistoryEntry | null>(storageKey, null);
  }, [rawHistory, storageKey]);

  const isPermClosed =
    Boolean(report.isPermanentlyClosed) ||
    report.listing.businessStatus === 'CLOSED_PERMANENTLY';

  useEffect(() => {
    if (isPermClosed) return;
    const generatedAtMs = Date.parse(report.generatedAt);
    if (
      saveBoundedScoreHistory(
        report.dataSource,
        report.listing.placeId,
        report.overallScore,
        Number.isFinite(generatedAtMs) ? generatedAtMs : undefined,
      )
    ) {
      window.dispatchEvent(new Event(HISTORY_EVENT));
    }
  }, [
    report.dataSource,
    report.listing.placeId,
    report.overallScore,
    report.generatedAt,
    isPermClosed,
  ]);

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
      .map((a) => formatActionWithBundle(a, bundle, lang));

    const stepsText = localizedTop
      .map((a, i) => `${i + 1}. ${a.title}.`)
      .join(' ');
    const summaryText = `${report.listing.displayName}. ${report.overallScore} ${copy.outOf100}. ${theme.verdictText} ${stepsText}`;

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
                isPermClosed
                  ? 'bg-rose-100 text-rose-950 dark:bg-rose-900/80 dark:text-rose-100'
                  : theme.badge,
              )}
            >
              {isPermClosed ? copy.permClosedBadge : theme.verdictText}
            </span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-emerald-900/70 dark:bg-[#0c1412] dark:text-slate-200">
              {report.listing.categoryLabel}
            </span>
            {report.dataSource === 'mock' && (
              <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-950 dark:border-sky-800 dark:bg-sky-950/70 dark:text-sky-200">
                {copy.demoDataBadge}
              </span>
            )}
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

          {isPermClosed && (
            <div
              role="alert"
              className="mt-2 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-950 dark:border-rose-900/80 dark:bg-rose-950/60 dark:text-rose-100"
            >
              <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300" aria-hidden="true" />
              <span>{copy.permClosedNotice}</span>
            </div>
          )}

          <div className="no-print flex flex-wrap items-center gap-x-4 gap-y-2 pt-1.5 text-xs">
            {!isPermClosed && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-800 dark:bg-[#0c1412] dark:text-slate-200">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                {history && typeof history.prevScore === 'number'
                  ? copy.progressDeltaLabel(
                      report.overallScore - history.prevScore,
                      history.prevScore,
                    )
                  : copy.progressBaselineLabel}
              </span>
            )}

            <a
              href="https://business.google.com/create"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-emerald-900 underline decoration-emerald-700/50 underline-offset-2 hover:text-emerald-950 dark:text-emerald-300 dark:decoration-emerald-400/50 dark:hover:text-emerald-200"
            >
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.claimShopPrompt}
            </a>
          </div>
        </div>

        {isPermClosed ? (
          <div
            className="flex shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-rose-300 bg-rose-50 px-5 py-4 text-center dark:border-rose-800 dark:bg-rose-950/50"
            role="status"
          >
            <AlertOctagon
              className="h-8 w-8 text-rose-700 dark:text-rose-300"
              aria-hidden="true"
            />
            <span className="mt-1.5 text-xs font-bold text-rose-950 dark:text-rose-100">
              {copy.permClosedBadge}
            </span>
          </div>
        ) : (
          <div
            className="flex shrink-0 items-center gap-4 self-start md:self-center"
            role="img"
            aria-label={`Score ${report.overallScore} ${copy.outOf100}, ${theme.verdictText}`}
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
                  className="transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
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
        )}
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

        <a
          href={buildInviteNeighbourWhatsAppUrl(lang, appOrigin)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-[background-color,border-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950/80 sm:flex-none"
        >
          <Store className="h-4 w-4 text-emerald-800 dark:text-emerald-400" aria-hidden="true" />
          {copy.checkNeighbourBtn}
        </a>

        {history &&
          typeof history.prevScore === 'number' &&
          report.overallScore > history.prevScore && (
            <a
              href={buildProgressWhatsAppUrl(
                report.listing.displayName,
                history.prevScore,
                report.overallScore,
                lang,
                appOrigin,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-950 transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-100 active:scale-[0.99] dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-100 sm:flex-none"
            >
              <Award className="h-4 w-4 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
              {copy.shareProgressBtn}
            </a>
          )}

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
