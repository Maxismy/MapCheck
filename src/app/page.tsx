'use client';

import { useState, useSyncExternalStore, type FormEvent } from 'react';
import { AppHeader } from '@/components/home/AppHeader';
import { SamplePresets } from '@/components/home/SamplePresets';
import { ScannerForm } from '@/components/home/ScannerForm';
import { ReportView } from '@/components/report/ReportView';
import { LANGUAGE_OPTIONS, UI_COPY, type Lang } from '@/lib/content/i18n';
import type { VisibilityReport } from '@/types';

const LANG_STORAGE_KEY = 'mapcheck_lang';
const LANG_EVENT = 'mapcheck-lang-change';

function subscribeLang(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(LANG_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(LANG_EVENT, onStoreChange);
  };
}

function getClientLangSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && LANGUAGE_OPTIONS.some((o) => o.code === saved)) {
      return saved as Lang;
    }
  } catch {
    // Ignore storage access errors in private browsing
  }
  return 'en';
}

function getServerLangSnapshot(): Lang {
  return 'en';
}

export default function HomePage() {
  const lang = useSyncExternalStore(
    subscribeLang,
    getClientLangSnapshot,
    getServerLangSnapshot,
  );
  const copy = UI_COPY[lang];
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<VisibilityReport | null>(null);

  function handleChangeLang(nextLang: Lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      window.dispatchEvent(new Event(LANG_EVENT));
    } catch {
      // Ignore storage errors
    }
  }

  function handleGoHome() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setReport(null);
    setError(null);
    setInput('');
  }

  async function runCheck(linkText: string, forceMock = false) {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: linkText, forceMock }),
      });

      const data = (await response.json()) as {
        error?: string;
        report?: VisibilityReport;
      };

      if (!response.ok || !data.report) {
        setError(data.error || 'Could not check that listing. Please try again.');
        return;
      }

      setReport(data.report);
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

  return (
    <div className="flex min-h-screen flex-col">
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

        {report ? (
          <ReportView
            report={report}
            lang={lang}
            onReset={() => {
              setReport(null);
              setError(null);
            }}
          />
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 lg:pt-6">
              <ScannerForm
                lang={lang}
                input={input}
                loading={loading}
                error={error}
                onInputChange={setInput}
                onClear={() => {
                  setInput('');
                  setError(null);
                }}
                onSubmit={handleSubmit}
              />
            </div>

            <div className="lg:col-span-5">
              <SamplePresets
                lang={lang}
                loading={loading}
                onSelectPreset={(url) => {
                  setInput(url);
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
          <span>{copy.freeBadge}</span>
        </div>
      </footer>
    </div>
  );
}
