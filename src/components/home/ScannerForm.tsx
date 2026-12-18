'use client';

import { ArrowRight, CheckCircle2, Loader2, Search, Store, X } from 'lucide-react';
import Link from 'next/link';
import type { FormEvent } from 'react';
import type { Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';

interface ScannerFormProps {
  lang: Lang;
  input: string;
  loading: boolean;
  error: string | null;
  onInputChange: (val: string) => void;
  onClear: () => void;
  onSubmit: (e: FormEvent) => void;
}

export function ScannerForm({
  lang,
  input,
  loading,
  error,
  onInputChange,
  onClear,
  onSubmit,
}: ScannerFormProps) {
  const { ui: copy } = useLocaleBundle(lang);

  return (
    <div className="animate-studio-in space-y-6 sm:space-y-7">
      <div className="space-y-3.5">
        <p className="font-editorial inline-flex items-center gap-2 text-sm italic text-emerald-900 dark:text-emerald-300">
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-700 dark:bg-emerald-400"
            aria-hidden="true"
          />
          {copy.tagline}
        </p>

        <h1
          className="display-heading font-bold text-slate-950 dark:text-slate-50"
          style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3rem)' }}
        >
          {copy.heroTitle}
        </h1>

        <p className="max-w-[54ch] text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
          {copy.heroSubtitle}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-3" noValidate>
        <label
          htmlFor="maps-link-input"
          className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
        >
          {copy.inputLabel}
        </label>

        {/* Elevated spotlight bar with accessible focus styling */}
        <div className="studio-card rounded-2xl p-2 transition-[border-color,box-shadow] duration-150 ease-out focus-within:border-emerald-800 focus-within:ring-4 focus-within:ring-emerald-900/15 dark:focus-within:border-emerald-400 dark:focus-within:ring-emerald-400/20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-1">
              <Search
                className="h-5 w-5 shrink-0 text-slate-600 dark:text-slate-300"
                aria-hidden="true"
              />
              <input
                id="maps-link-input"
                type="text"
                value={input}
                onChange={(e) => onInputChange(e.target.value)}
                placeholder={copy.inputPlaceholder}
                autoComplete="off"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'maps-link-error' : 'maps-link-help'}
                className="min-h-[44px] w-full min-w-0 bg-transparent py-2 text-base text-slate-950 placeholder:text-slate-600 focus:outline-none dark:text-slate-50 dark:placeholder:text-slate-400"
              />
              {input && (
                <button
                  type="button"
                  onClick={onClear}
                  aria-label={copy.clear}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-600 transition-[background-color,color] duration-150 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-emerald-950 dark:hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-6 py-3 text-base font-semibold text-white shadow-xs transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400 sm:w-auto"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  <span>{copy.checking}</span>
                </>
              ) : (
                <>
                  <span>{copy.checkButton}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Screen-reader live status for async check */}
        <div role="status" aria-live="polite" className="sr-only">
          {loading ? copy.checking : ''}
        </div>

        {error && (
          <div
            id="maps-link-error"
            role="alert"
            aria-live="assertive"
            className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-900 dark:border-rose-800 dark:bg-rose-950/70 dark:text-rose-200"
          >
            {error}
          </div>
        )}
      </form>

      <div
        id="maps-link-help"
        className="grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-5 text-sm text-slate-700 dark:border-emerald-950 dark:text-slate-300 sm:grid-cols-2"
      >
        <div className="flex items-start gap-2.5">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>{copy.howToStep1}</span>
        </div>
        <div className="flex items-start gap-2.5">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400"
            aria-hidden="true"
          />
          <span>{copy.howToStep2}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 text-sm dark:border-emerald-900/70 dark:bg-emerald-950/40">
        <span className="inline-flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
          <Store
            className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400"
            aria-hidden="true"
          />
          {copy.homeCreateCtaPrompt}
        </span>
        <Link
          href={`/create-listing?lang=${lang}`}
          className="inline-flex min-h-[40px] items-center font-bold text-emerald-900 underline decoration-emerald-700/50 underline-offset-4 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
        >
          {copy.homeCreateCtaBtn}
        </Link>
      </div>
    </div>
  );
}
