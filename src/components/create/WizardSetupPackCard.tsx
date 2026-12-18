'use client';

import {
  Check,
  ClipboardCheck,
  Copy,
  ExternalLink,
  MessageCircle,
  RefreshCw,
} from 'lucide-react';
import {
  AeoFaqList,
  AeoSchemaDisclosure,
} from '@/components/common/AeoToolkitSnippets';
import type { AeoFaqItem } from '@/lib/audit/aeo';
import type { UiCopySet } from '@/lib/content/i18n';

interface WizardSetupPackCardProps {
  copy: UiCopySet;
  generatedDescription: string;
  onShuffleDescription: () => void;
  faqs: AeoFaqItem[];
  jsonLd: string;
  helperPackUrl: string;
  copiedTarget: 'desc' | 'faq' | 'schema' | 'wa' | null;
  onCopy: (target: 'desc' | 'faq' | 'schema', value: string) => void;
}

/**
 * Step 3 of /create-listing: presents ready description, AEO FAQs, Schema.org JSON-LD,
 * Google Business Profile link, and WhatsApp helper setup pack export.
 */
export function WizardSetupPackCard({
  copy,
  generatedDescription,
  onShuffleDescription,
  faqs,
  jsonLd,
  helperPackUrl,
  copiedTarget,
  onCopy,
}: WizardSetupPackCardProps) {
  return (
    <section
      aria-labelledby="create-step3-heading"
      className="studio-card rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-center gap-2">
        <ClipboardCheck
          className="h-5 w-5 text-emerald-800 dark:text-emerald-400"
          aria-hidden="true"
        />
        <h2
          id="create-step3-heading"
          className="text-lg font-bold text-slate-950 dark:text-slate-50"
        >
          {copy.createPackTitle}
        </h2>
      </div>

      <div className="mt-4">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
          {copy.descTitle}
        </p>
        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-900 dark:border-emerald-950 dark:bg-[#0c1412] dark:text-slate-100">
          {generatedDescription}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCopy('desc', generatedDescription)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-950 dark:bg-emerald-500 dark:text-emerald-950 sm:flex-none"
          >
            {copiedTarget === 'desc' ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                {copy.copiedBtn}
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                {copy.descCopy}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onShuffleDescription}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.descShuffle}
          </button>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-200 pt-4 dark:border-emerald-950">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
          {copy.aeoFaqTitle}
        </p>
        <AeoFaqList
          faqs={faqs}
          copyButtonLabel={copy.aeoFaqCopyBtn}
          copiedLabel={copy.copiedBtn}
          copied={copiedTarget === 'faq'}
          onCopy={(plainText) => onCopy('faq', plainText)}
        />
      </div>

      <AeoSchemaDisclosure
        jsonLd={jsonLd}
        summaryLabel={copy.aeoSchemaTitle}
        copyButtonLabel={copy.aeoSchemaCopyBtn}
        copiedLabel={copy.copiedBtn}
        copied={copiedTarget === 'schema'}
        onCopy={(scriptTag) => onCopy('schema', scriptTag)}
      />

      <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 dark:border-emerald-950">
        <a
          href="https://business.google.com/create"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white shadow-xs transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.99] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          {copy.createOpenGoogleBtn}
        </a>

        <a
          href={helperPackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950/60"
        >
          <MessageCircle
            className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
            aria-hidden="true"
          />
          {copy.createShareHelperBtn}
        </a>
      </div>
    </section>
  );
}
