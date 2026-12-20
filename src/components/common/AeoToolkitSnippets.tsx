'use client';

import {
  Check,
  CheckCircle2,
  CircleAlert,
  Code2,
  Copy,
  MinusCircle,
} from 'lucide-react';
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
  status?: 'pass' | 'missing' | 'unavailable';
}

/**
 * Shared 5-signal pass/attention/unavailable badge grid used by AeoReadinessCard and CreateListingWizard.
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
      {items.map((signal) => {
        const status = signal.status ?? (signal.passed ? 'pass' : 'missing');
        return (
          <li
            key={signal.id}
            className={cn(
              'flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold',
              status === 'pass'
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                : status === 'unavailable'
                  ? 'border-slate-200 bg-slate-100/80 text-slate-700 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300'
                  : 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200',
            )}
          >
            {status === 'pass' ? (
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
            ) : status === 'unavailable' ? (
              <MinusCircle
                className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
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
        );
      })}
    </ul>
  );
}

/**
 * Visible fallback displayed whenever browser clipboard write access is unavailable or denied.
 */
export function CopyFallbackBox({
  text,
  onDismiss,
}: {
  text: string;
  onDismiss?: () => void;
}) {
  return (
    <div
      role="alert"
      className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="font-bold">
          Automatic copy failed — select and copy manually below:
        </p>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="font-bold underline hover:opacity-80"
          >
            Hide
          </button>
        )}
      </div>
      <textarea
        readOnly
        rows={4}
        value={text}
        onFocus={(e) => e.currentTarget.select()}
        className="mt-2 w-full rounded-lg border border-amber-300 bg-white p-2 font-mono text-[11px] text-slate-900 dark:border-amber-800 dark:bg-[#070b0a] dark:text-slate-100"
      />
    </div>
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
  disabled = false,
  variant = 'secondary',
}: {
  faqs: AeoFaqItem[];
  copyButtonLabel: string;
  copiedLabel: string;
  copied: boolean;
  onCopy: (plainText: string) => void;
  disabled?: boolean;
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
        disabled={disabled}
        onClick={() => onCopy(plainText)}
        className={
          variant === 'primary'
            ? 'mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400'
            : 'mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950/60'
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
  disabled = false,
  onCopy,
}: {
  jsonLd: string;
  summaryLabel: string;
  copyButtonLabel: string;
  copiedLabel: string;
  copied: boolean;
  disabled?: boolean;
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
          disabled={disabled}
          onClick={() => onCopy(scriptTag)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-slate-100 dark:hover:bg-emerald-900/60"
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
