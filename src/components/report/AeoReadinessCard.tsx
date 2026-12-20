'use client';

import { Bot, HelpCircle } from 'lucide-react';
import { useMemo } from 'react';
import {
  AeoFaqList,
  AeoSchemaDisclosure,
  CopyFallbackBox,
  SignalPillGrid,
} from '@/components/common/AeoToolkitSnippets';
import {
  buildShopAeoFaqs,
  buildShopJsonLd,
  computeAeoSignals,
} from '@/lib/audit/aeo';
import { extractFriendlyArea } from '@/lib/content/description-generator';
import type { Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { cn } from '@/lib/utils/cn';
import { useCopyWithFallback } from '@/lib/utils/use-copy';
import type { VisibilityReport } from '@/types';

interface AeoReadinessCardProps {
  report: VisibilityReport;
  lang: Lang;
}

export function AeoReadinessCard({ report, lang }: AeoReadinessCardProps) {
  const { ui: copy } = useLocaleBundle(lang);
  const { copiedKey, failedText, copyText, clearError } =
    useCopyWithFallback<'faq' | 'schema'>();

  const area = useMemo(() => {
    if (
      !report.listing.formattedAddress ||
      report.listing.formattedAddress.startsWith('Simulated preview')
    ) {
      return undefined;
    }
    return extractFriendlyArea(report.listing.formattedAddress, lang);
  }, [report.listing.formattedAddress, lang]);

  const hoursText = report.listing.weekdayDescriptions?.join('; ');
  const phone = report.listing.nationalPhoneNumber;

  const aeo = useMemo(() => computeAeoSignals(report, lang), [report, lang]);

  const faqs = useMemo(
    () =>
      buildShopAeoFaqs({
        shopName: report.listing.displayName,
        categoryLabel: report.listing.categoryLabel,
        bucket: report.categoryBucket,
        area,
        phone,
        hoursText,
        lang,
      }),
    [
      report.listing.displayName,
      report.listing.categoryLabel,
      report.categoryBucket,
      area,
      phone,
      hoursText,
      lang,
    ],
  );

  const jsonLd = useMemo(
    () =>
      buildShopJsonLd({
        shopName: report.listing.displayName,
        categoryLabel: report.listing.categoryLabel,
        bucket: report.categoryBucket,
        area,
        phone,
        faqs,
      }),
    [
      report.listing.displayName,
      report.listing.categoryLabel,
      report.categoryBucket,
      area,
      phone,
      faqs,
    ],
  );

  const signalItems = useMemo(
    () =>
      aeo.checks.map((signal) => ({
        id: signal.id,
        label:
          signal.status === 'unavailable'
            ? `${copy.aeoSignals[signal.id]} (N/A)`
            : copy.aeoSignals[signal.id],
        passed: signal.passed,
        status: signal.status,
      })),
    [aeo.checks, copy.aeoSignals],
  );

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

      {report.reviewsIncluded === false && (
        <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
          Review samples are currently disabled in server settings, so review proof is marked N/A instead of missing.
        </p>
      )}

      <SignalPillGrid items={signalItems} className="mt-4" />

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-emerald-950 dark:bg-[#0c1412]">
        <span className="font-bold uppercase tracking-wide text-slate-600 dark:text-slate-400">
          {copy.aeoPromptLabel}:{' '}
        </span>
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          {aeo.promptExample}
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.aeoFaqTitle}
          </h3>
          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-950 dark:bg-amber-950/60 dark:text-amber-200">
            Draft — confirm bracketed facts
          </span>
        </div>

        <AeoFaqList
          faqs={faqs}
          copyButtonLabel={copy.aeoFaqCopyBtn}
          copiedLabel={copy.copiedBtn}
          copied={copiedKey === 'faq'}
          onCopy={(plainText) => void copyText('faq', plainText)}
          variant="primary"
        />
      </div>

      <AeoSchemaDisclosure
        jsonLd={jsonLd}
        summaryLabel={copy.aeoSchemaTitle}
        copyButtonLabel={copy.aeoSchemaCopyBtn}
        copiedLabel={copy.copiedBtn}
        copied={copiedKey === 'schema'}
        onCopy={(scriptTag) => void copyText('schema', scriptTag)}
      />

      {failedText && (
        <CopyFallbackBox text={failedText} onDismiss={clearError} />
      )}

      <div role="status" aria-live="polite" className="sr-only">
        {copiedKey ? copy.copiedBtn : ''}
      </div>
    </section>
  );
}
