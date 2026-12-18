'use client';

import {
  Bot,
  Check,
  CheckCircle2,
  CircleAlert,
  Code2,
  Copy,
  HelpCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  buildShopAeoFaqs,
  buildShopJsonLd,
  computeAeoSignals,
} from '@/lib/audit/aeo';
import { extractFriendlyArea } from '@/lib/content/description-generator';
import type { Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { cn } from '@/lib/utils/cn';
import type { VisibilityReport } from '@/types';

interface AeoReadinessCardProps {
  report: VisibilityReport;
  lang: Lang;
}

export function AeoReadinessCard({ report, lang }: AeoReadinessCardProps) {
  const { ui: copy } = useLocaleBundle(lang);
  const [copiedTarget, setCopiedTarget] = useState<'faq' | 'schema' | null>(
    null,
  );

  const area = useMemo(
    () => extractFriendlyArea(report.listing.formattedAddress, lang),
    [report.listing.formattedAddress, lang],
  );

  const aeo = useMemo(
    () => computeAeoSignals(report, lang),
    [report, lang],
  );

  const faqs = useMemo(
    () =>
      buildShopAeoFaqs({
        shopName: report.listing.displayName,
        categoryLabel: report.listing.categoryLabel,
        bucket: report.categoryBucket,
        area,
        lang,
      }),
    [report.listing.displayName, report.listing.categoryLabel, report.categoryBucket, area, lang],
  );

  const jsonLd = useMemo(
    () =>
      buildShopJsonLd({
        shopName: report.listing.displayName,
        categoryLabel: report.listing.categoryLabel,
        bucket: report.categoryBucket,
        area,
        faqs,
      }),
    [report.listing.displayName, report.listing.categoryLabel, report.categoryBucket, area, faqs],
  );

  async function handleCopyText(target: 'faq' | 'schema', text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  const faqsPlainText = faqs
    .map((item, idx) => `Q${idx + 1}: ${item.q}\nA: ${item.a}`)
    .join('\n\n');

  const scoreToneClass =
    aeo.score >= 80
      ? 'bg-emerald-100 text-emerald-950 dark:bg-emerald-900/60 dark:text-emerald-200'
      : aeo.score >= 40
        ? 'bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200'
        : 'bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200';

  return (
    <section
      aria-labelledby="aeo-heading"
      className="no-print studio-card rounded-2xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="flex items-start gap-2.5">
          <Bot
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800 dark:text-emerald-400"
            aria-hidden="true"
          />
          <div>
            <h2
              id="aeo-heading"
              className="text-lg font-bold text-slate-950 dark:text-slate-50"
            >
              {copy.aeoTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {copy.aeoSubtitle}
            </p>
          </div>
        </div>

        <span
          className={cn(
            'inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold',
            scoreToneClass,
          )}
        >
          {copy.aeoScoreLabel(aeo.score)}
        </span>
      </div>

      {/* 5 Deterministic AEO Signal Checks */}
      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {aeo.checks.map((signal) => (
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
            <span>{copy.aeoSignals[signal.id]}</span>
          </li>
        ))}
      </ul>

      {/* Customer AI Prompt Preview */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-emerald-950 dark:bg-[#0c1412]">
        <span className="font-bold uppercase tracking-wide text-slate-600 dark:text-slate-400">
          {copy.aeoPromptLabel}:{' '}
        </span>
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          {aeo.promptExample}
        </span>
      </div>

      {/* 5 Copyable Customer FAQs */}
      <div className="mt-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.aeoFaqTitle}
          </h3>
        </div>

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
          onClick={() => void handleCopyText('faq', faqsPlainText)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.99] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
        >
          {copiedTarget === 'faq' ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              {copy.copiedBtn}
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              {copy.aeoFaqCopyBtn}
            </>
          )}
        </button>
      </div>

      {/* Collapsible Schema.org JSON-LD Snippet */}
      <details className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-emerald-950 dark:bg-[#0c1412]/80">
        <summary className="flex min-h-[36px] cursor-pointer list-none items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
          <Code2 className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400" aria-hidden="true" />
          <span>{copy.aeoSchemaTitle}</span>
        </summary>
        <div className="mt-3 space-y-2.5">
          <pre className="max-h-48 overflow-auto rounded-lg border border-slate-200 bg-white p-3 text-[11px] leading-relaxed text-slate-800 dark:border-emerald-950 dark:bg-[#070b0a] dark:text-slate-200">
            <code>{`<script type="application/ld+json">\n${jsonLd}\n</script>`}</code>
          </pre>
          <button
            type="button"
            onClick={() =>
              void handleCopyText(
                'schema',
                `<script type="application/ld+json">\n${jsonLd}\n</script>`,
              )
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-slate-100 dark:hover:bg-emerald-900/60"
          >
            {copiedTarget === 'schema' ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                {copy.copiedBtn}
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                {copy.aeoSchemaCopyBtn}
              </>
            )}
          </button>
        </div>
      </details>

      <div role="status" aria-live="polite" className="sr-only">
        {copiedTarget ? copy.copiedBtn : ''}
      </div>
    </section>
  );
}
