'use client';

import { Check, CheckCircle2, CircleAlert, Code2, Copy } from 'lucide-react';
import {
  formatAeoFaqsPlainText,
  wrapJsonLdScriptTag,
  type AeoFaqItem,
} from '@/lib/audit/aeo';
import { cn } from '@/lib/utils/cn';

export interface SignalPillItem {
  id: string;
  label: string;
  passed: boolean;
}

/**
 * Shared 5-signal pass/attention badge grid used by AeoReadinessCard and CreateListingWizard.
 */
export function SignalPillGrid({
  items,
  className,
}: {
  items: readonly SignalPillItem[];
  className?: string;
}) {
  return (
    <ul className={cn('grid grid-cols-1 gap-2 sm:grid-cols-2', className)}>
      {items.map((signal) => (
        <li
          key={signal.id}
          className={cn(
            'flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold',
            signal.passed
              ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
              : 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200',
          )}
        >
          {signal.passed ? (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
              aria-hidden="true"
            />
          ) : (
            <CircleAlert
              className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
              aria-hidden="true"
            />
          )}
          <span>{signal.label}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Shared 5-FAQ display + copy button for Google Business Profile Q&A / websites.
 */
export function AeoFaqList({
  faqs,
  copyButtonLabel,
  copiedLabel,
  copied,
  onCopy,
  variant = 'secondary',
}: {
  faqs: AeoFaqItem[];
  copyButtonLabel: string;
  copiedLabel: string;
  copied: boolean;
  onCopy: (plainText: string) => void;
  variant?: 'primary' | 'secondary';
}) {
  const plainText = formatAeoFaqsPlainText(faqs);

  return (
    <>
      <ul className="space-y-2">
        {faqs.map((item) => (
          <li
            key={item.q}
            className="rounded-xl border border-slate-200/80 bg-white/80 p-3 text-xs dark:border-emerald-950 dark:bg-[#0c1412]/80"
          >
            <p className="font-bold text-slate-900 dark:text-slate-100">
              {item.q}
            </p>
            <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
              {item.a}
            </p>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onCopy(plainText)}
        className={
          variant === 'primary'
            ? 'mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.99] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400'
            : 'mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950/60'
        }
      >
        {copied ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            {copiedLabel}
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" aria-hidden="true" />
            {copyButtonLabel}
          </>
        )}
      </button>
    </>
  );
}

/**
 * Shared collapsible Schema.org JSON-LD snippet preview with 1-click copy.
 */
export function AeoSchemaDisclosure({
  jsonLd,
  summaryLabel,
  copyButtonLabel,
  copiedLabel,
  copied,
  onCopy,
}: {
  jsonLd: string;
  summaryLabel: string;
  copyButtonLabel: string;
  copiedLabel: string;
  copied: boolean;
  onCopy: (scriptTag: string) => void;
}) {
  const scriptTag = wrapJsonLdScriptTag(jsonLd);

  return (
    <details className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-emerald-950 dark:bg-[#0c1412]/80">
      <summary className="flex min-h-[36px] cursor-pointer list-none items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
        <Code2
          className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400"
          aria-hidden="true"
        />
        <span>{summaryLabel}</span>
      </summary>
      <div className="mt-3 space-y-2.5">
        <pre className="max-h-48 overflow-auto rounded-lg border border-slate-200 bg-white p-3 text-[11px] leading-relaxed text-slate-800 dark:border-emerald-950 dark:bg-[#070b0a] dark:text-slate-200">
          <code>{scriptTag}</code>
        </pre>
        <button
          type="button"
          onClick={() => onCopy(scriptTag)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-slate-100 dark:hover:bg-emerald-900/60"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              {copiedLabel}
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              {copyButtonLabel}
            </>
          )}
        </button>
      </div>
    </details>
  );
}
