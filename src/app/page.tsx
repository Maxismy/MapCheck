'use client';

import { Check, MapPin, RotateCcw, Star } from 'lucide-react';
import Link from 'next/link';
import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from 'react';
import { AppHeader } from '@/components/home/AppHeader';
import { SamplePresets } from '@/components/home/SamplePresets';
import { ScannerForm } from '@/components/home/ScannerForm';
import { ReportView } from '@/components/report/ReportView';
import { LANGUAGE_OPTIONS, toBcp47Lang, type Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import {
  detectLanguageFromTags,
  sanitizeCampaignRef,
} from '@/lib/security/request-helpers';
import {
  safeGet,
  safeSessionGet,
  safeSessionSet,
  safeSet,
} from '@/lib/storage/safe-storage';
import type { ResolvedMapsLink, VisibilityReport } from '@/types';

const LANG_STORAGE_KEY = 'mapcheck_lang';
const LANG_EVENT = 'mapcheck-lang-change';
const SESSION_REPORT_KEY = 'mapcheck_last_session';
const SESSION_REPORT_EVENT = 'mapcheck-session-report-change';

interface SavedSessionReport {
  input: string;
  report: VisibilityReport;
}

function subscribeLang(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(LANG_EVENT, onStoreChange);
  window.addEventListener('popstate', onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(LANG_EVENT, onStoreChange);
    window.removeEventListener('popstate', onStoreChange);
  };
}

function getClientLangSnapshot(): Lang {
  try {
    const paramLang = new URLSearchParams(window.location.search).get('lang')?.trim();
    if (paramLang && LANGUAGE_OPTIONS.some((o) => o.code === paramLang)) {
      return paramLang as Lang;
    }
  } catch {
    // Ignore URL errors
  }

  const saved = safeGet<string>(LANG_STORAGE_KEY, '');
  if (saved && LANGUAGE_OPTIONS.some((o) => o.code === saved)) {
    return saved as Lang;
  }

  if (typeof navigator !== 'undefined') {
    const tags =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : [];
    if (tags.length > 0) {
      return detectLanguageFromTags(tags);
    }
  }
  return 'en';
}

function getServerLangSnapshot(): Lang {
  return 'en';
}

function subscribeSessionReport(onStoreChange: () => void) {
  window.addEventListener(SESSION_REPORT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener(SESSION_REPORT_EVENT, onStoreChange);
  };
}

function getSessionReportRaw(): string {
  try {
    return window.sessionStorage.getItem(SESSION_REPORT_KEY) ?? '';
  } catch {
    return '';
  }
}

function subscribeLocationQuery(onStoreChange: () => void) {
  window.addEventListener('popstate', onStoreChange);
  return () => {
    window.removeEventListener('popstate', onStoreChange);
  };
}

function getLocationQuery(): string {
  try {
    const q = new URLSearchParams(window.location.search).get('q');
    return q ? q.slice(0, 2000) : '';
  } catch {
    return '';
  }
}

function getLocationCampaignRef(): string {
  try {
    return sanitizeCampaignRef(new URLSearchParams(window.location.search).get('ref')) ?? '';
  } catch {
    return '';
  }
}

export default function HomePage() {
  const lang = useSyncExternalStore(
    subscribeLang,
    getClientLangSnapshot,
    getServerLangSnapshot,
  );
  const campaignRef = useSyncExternalStore(
    subscribeLocationQuery,
    getLocationCampaignRef,
    () => '',
  );
  const { ui: copy } = useLocaleBundle(lang);

  const rawSession = useSyncExternalStore(
    subscribeSessionReport,
    getSessionReportRaw,
    () => '',
  );
  const savedSession = useMemo<SavedSessionReport | null>(() => {
    if (!rawSession) return null;
    return safeSessionGet<SavedSessionReport | null>(SESSION_REPORT_KEY, null);
  }, [rawSession]);

  const urlQuery = useSyncExternalStore(
    subscribeLocationQuery,
    getLocationQuery,
    () => '',
  );
  const [userEditedInput, setUserEditedInput] = useState<string | null>(null);
  const input = userEditedInput ?? urlQuery;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<{
    resolved: ResolvedMapsLink;
    report: VisibilityReport;
    queryUsed: string;
  } | null>(null);

  useEffect(() => {
    document.documentElement.lang = toBcp47Lang(lang);
  }, [lang]);

  function handleChangeLang(nextLang: Lang) {
    if (safeSet(LANG_STORAGE_KEY, nextLang)) {
      window.dispatchEvent(new Event(LANG_EVENT));
    }
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', nextLang);
        window.history.replaceState(null, '', url.pathname + url.search);
      }
    } catch {
      // Ignore history errors
    }
  }

  function clearActiveReport() {
    safeSessionSet(SESSION_REPORT_KEY, null);
    window.dispatchEvent(new Event(SESSION_REPORT_EVENT));
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('q');
      window.history.replaceState(null, '', url.pathname + url.search);
    } catch {
      // Ignore history errors
    }
  }

  function saveActiveReport(queryUsed: string, nextReport: VisibilityReport) {
    safeSessionSet(SESSION_REPORT_KEY, { input: queryUsed, report: nextReport });
    window.dispatchEvent(new Event(SESSION_REPORT_EVENT));
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('q', queryUsed.slice(0, 200));
      window.history.replaceState(null, '', url.pathname + url.search);
    } catch {
      // Ignore history errors
    }
  }

  function handleGoHome() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPendingConfirm(null);
    clearActiveReport();
    setError(null);
    setUserEditedInput('');
  }

  async function runCheck(linkText: string, forceMock = false) {
    setLoading(true);
    setError(null);
    setPendingConfirm(null);

    try {
      const response = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: linkText,
          forceMock,
          lang,
          ...(campaignRef ? { ref: campaignRef } : {}),
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        resolved?: ResolvedMapsLink;
        report?: VisibilityReport;
      };

      if (!response.ok || !data.report) {
        setError(data.error || 'Could not check that listing. Please try again.');
        return;
      }

      if (data.resolved?.resolutionMethod === 'text_search') {
        setPendingConfirm({
          resolved: data.resolved,
          report: data.report,
          queryUsed: linkText,
        });
        return;
      }

      saveActiveReport(linkText, data.report);
    } catch {
      setError('No internet connection or server error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runCheck(input);
  }

  const activeReport = savedSession?.report ?? null;

  return (
    <div lang={toBcp47Lang(lang)} className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-slate-950 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white dark:focus:bg-emerald-400 dark:focus:text-emerald-950"
      >
        Skip to main content
      </a>

      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6 sm:py-8 lg:px-8"
      >
        <AppHeader
          lang={lang}
          onChangeLang={handleChangeLang}
          onGoHome={handleGoHome}
        />

        {activeReport ? (
          <ReportView
            report={activeReport}
            lang={lang}
            campaignRef={campaignRef || undefined}
            onReset={() => {
              setPendingConfirm(null);
              clearActiveReport();
              setError(null);
            }}
          />
        ) : pendingConfirm ? (
          <section
            aria-labelledby="confirm-shop-heading"
            className="mx-auto max-w-xl animate-studio-in studio-card rounded-2xl p-6 sm:p-8"
          >
            <h1
              id="confirm-shop-heading"
              className="display-heading text-2xl font-bold text-slate-950 dark:text-slate-50"
            >
              {copy.confirmShopHeading}
            </h1>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-emerald-950 dark:bg-[#0c1412]">
              <p className="text-lg font-bold text-slate-950 dark:text-white">
                {pendingConfirm.report.listing.displayName}
              </p>
              <p className="mt-0.5 text-xs font-medium text-emerald-900 dark:text-emerald-300">
                {pendingConfirm.report.listing.categoryLabel}
              </p>
              {pendingConfirm.report.listing.formattedAddress && (
                <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-700 dark:text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{pendingConfirm.report.listing.formattedAddress}</span>
                </p>
              )}
              <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                {pendingConfirm.report.listing.rating
                  ? `${pendingConfirm.report.listing.rating.toFixed(1)}★`
                  : '—'}{' '}
                ({pendingConfirm.report.listing.userRatingCount ?? 0} {copy.reviewsWord})
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  saveActiveReport(pendingConfirm.queryUsed, pendingConfirm.report);
                  setPendingConfirm(null);
                }}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.985] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {copy.confirmShopYes}
              </button>
              <button
                type="button"
                onClick={() => setPendingConfirm(null)}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-[background-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.985] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {copy.confirmShopNo}
              </button>
            </div>
          </section>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 lg:pt-6">
              <ScannerForm
                lang={lang}
                input={input}
                loading={loading}
                error={error}
                onInputChange={setUserEditedInput}
                onClear={() => {
                  setUserEditedInput('');
                  setError(null);
                  try {
                    const url = new URL(window.location.href);
                    url.searchParams.delete('q');
                    window.history.replaceState(null, '', url.pathname + url.search);
                  } catch {
                    // Ignore history errors
                  }
                }}
                onSubmit={handleSubmit}
              />
            </div>

            <div className="lg:col-span-5">
              <SamplePresets
                lang={lang}
                loading={loading}
                onSelectPreset={(url) => {
                  setUserEditedInput(url);
                  void runCheck(url, true);
                }}
              />
            </div>
          </div>
        )}
      </main>

      <footer className="no-print border-t border-slate-200/80 bg-white/60 dark:border-emerald-950 dark:bg-[#0c1412]/80">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-700 dark:text-slate-300 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            MapCheck · {copy.tagline}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={`/create-listing?lang=${lang}`}
              className="font-semibold text-emerald-900 underline decoration-emerald-700/40 underline-offset-2 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              Create Listing
            </Link>
            <Link
              href={`/guides?lang=${lang}`}
              className="font-semibold text-emerald-900 underline decoration-emerald-700/40 underline-offset-2 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              Guides
            </Link>
            <Link
              href="/how-we-calculate"
              className="font-semibold text-slate-700 hover:underline dark:text-slate-300"
            >
              How We Calculate
            </Link>
            <Link
              href="/privacy"
              className="font-semibold text-slate-700 hover:underline dark:text-slate-300"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="font-semibold text-slate-700 hover:underline dark:text-slate-300"
            >
              Terms
            </Link>
            <span>{copy.freeBadge}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
