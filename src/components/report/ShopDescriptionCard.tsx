'use client';

import { Camera, Check, Copy, FileText, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { CopyFallbackBox } from '@/components/common/AeoToolkitSnippets';
import {
  generateShopDescription,
  getPhotoShotChecklist,
} from '@/lib/content/description-generator';
import type { Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { useCopyWithFallback } from '@/lib/utils/use-copy';
import type { ListingCategoryBucket, VisibilityReport } from '@/types';

interface ShopDescriptionCardProps {
  listing: VisibilityReport['listing'];
  bucket: ListingCategoryBucket;
  lang: Lang;
}

export function ShopDescriptionCard({
  listing,
  bucket,
  lang,
}: ShopDescriptionCardProps) {
  const { ui: copy } = useLocaleBundle(lang);
  const [variantOffset, setVariantOffset] = useState(0);
  const { copiedKey, failedText, copyText, clearError } =
    useCopyWithFallback<'desc'>();

  const description = generateShopDescription(
    listing,
    bucket,
    lang,
    variantOffset,
  );
  const photoShots = getPhotoShotChecklist(bucket, lang);

  return (
    <div className="space-y-5">
      {/* 1,200+ Template Shop Description Generator */}
      <section
        aria-labelledby="desc-heading"
        className="no-print studio-card rounded-2xl p-5 sm:p-6"
      >
        <div className="flex items-start gap-2.5">
          <FileText
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800 dark:text-emerald-400"
            aria-hidden="true"
          />
          <div>
            <h2
              id="desc-heading"
              className="text-lg font-bold text-slate-950 dark:text-slate-50"
            >
              {copy.descTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {copy.descSubtitle}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-900 dark:border-emerald-950 dark:bg-[#0c1412] dark:text-slate-100">
          {description}
        </div>

        <div role="status" aria-live="polite" className="sr-only">
          {copiedKey === 'desc' ? copy.copiedBtn : ''}
        </div>

        <div className="mt-3 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => void copyText('desc', description)}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.99] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400 sm:flex-none"
          >
            {copiedKey === 'desc' ? (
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
            onClick={() => {
              clearError();
              setVariantOffset((v) => v + 1);
            }}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-[background-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950 sm:flex-none"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            {copy.descShuffle}
          </button>
        </div>

        {failedText && (
          <CopyFallbackBox text={failedText} onDismiss={clearError} />
        )}
      </section>

      {/* 4-Photo Shot Checklist */}
      <section
        aria-labelledby="photos-heading"
        className="report-non-poster studio-card print-break-inside-avoid rounded-2xl p-5 sm:p-6"
      >
        <div className="flex items-start gap-2.5">
          <Camera
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800 dark:text-emerald-400"
            aria-hidden="true"
          />
          <div>
            <h2
              id="photos-heading"
              className="text-lg font-bold text-slate-950 dark:text-slate-50"
            >
              {copy.photoListTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {copy.photoListSubtitle}
            </p>
          </div>
        </div>

        <ol className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {photoShots.map((shot, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 dark:border-emerald-950 dark:bg-[#0c1412] dark:text-slate-100"
            >
              <span
                aria-hidden="true"
                className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-900 text-xs font-bold text-white dark:bg-emerald-500 dark:text-emerald-950"
              >
                {idx + 1}
              </span>
              <span>{shot}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
