'use client';

import { Check, Copy, Printer, QrCode } from 'lucide-react';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { UI_COPY, type Lang } from '@/lib/content/i18n';
import type { VisibilityReport } from '@/types';
import { getGoogleReviewUrl } from './theme';

interface ReviewToolsCardProps {
  listing: VisibilityReport['listing'];
  lang: Lang;
}

export function ReviewToolsCard({ listing, lang }: ReviewToolsCardProps) {
  const copy = UI_COPY[lang];
  const { url: reviewUrl, isDemo } = getGoogleReviewUrl(listing);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedId, setCopiedId] = useState<'positive' | 'negative' | null>(null);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(reviewUrl, {
      width: 240,
      margin: 1,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then((dataUrl) => {
        if (active) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [reviewUrl]);

  async function copyReply(kind: 'positive' | 'negative', text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(kind);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  function handlePrintPosterOnly() {
    document.body.classList.add('print-poster-only');
    const cleanup = () => {
      document.body.classList.remove('print-poster-only');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    window.setTimeout(cleanup, 1500);
  }

  return (
    <div className="space-y-5">
      {/* Printable Counter Review QR Poster */}
      <section
        aria-labelledby="qr-heading"
        className="studio-card print-break-inside-avoid rounded-2xl p-5 sm:p-6"
      >
        <div className="no-print flex items-start gap-2.5">
          <QrCode
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800 dark:text-emerald-400"
            aria-hidden="true"
          />
          <div>
            <h2
              id="qr-heading"
              className="text-lg font-bold text-slate-950 dark:text-slate-50"
            >
              {copy.qrTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {copy.qrSubtitle}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center dark:border-emerald-800 dark:bg-[#0c1412] print:mt-0 print:border-solid print:border-slate-900 print:bg-white">
          <p className="text-xl font-bold text-slate-950 dark:text-slate-50 print:text-slate-950">
            {listing.displayName}
          </p>
          {qrDataUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- local base64 QR data URL
            <img
              src={qrDataUrl}
              alt={`QR code for customers to review ${listing.displayName} on Google Maps`}
              width={200}
              height={200}
              className="mt-4 rounded-xl border border-slate-200 bg-white p-2"
            />
          )}
          <p className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100 print:text-slate-900">
            {copy.qrScanHint}
          </p>
          {isDemo && (
            <p className="no-print mt-1 text-xs text-slate-600 dark:text-slate-300">
              {copy.qrDemoNote}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handlePrintPosterOnly}
          className="no-print mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition-[background-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          {copy.qrPrintBtn}
        </button>
      </section>

      {/* Copyable Review Reply Templates */}
      <section
        aria-labelledby="replies-heading"
        className="no-print studio-card rounded-2xl p-5 sm:p-6"
      >
        <h2
          id="replies-heading"
          className="text-lg font-bold text-slate-950 dark:text-slate-50"
        >
          {copy.replyTitle}
        </h2>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
          {copy.replySubtitle}
        </p>

        <div role="status" aria-live="polite" className="sr-only">
          {copiedId ? copy.copiedBtn : ''}
        </div>

        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-emerald-950 dark:bg-[#0c1412]">
            <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
              {copy.replyPositiveLabel}
            </p>
            <p className="mt-1.5 text-sm text-slate-900 dark:text-slate-100">
              {copy.replyPositiveText}
            </p>
            <button
              type="button"
              onClick={() => void copyReply('positive', copy.replyPositiveText)}
              className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#101917] dark:text-slate-100 dark:hover:bg-emerald-950"
            >
              {copiedId === 'positive' ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  {copy.copiedBtn}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.copyBtn}
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-emerald-950 dark:bg-[#0c1412]">
            <p className="text-xs font-bold text-amber-900 dark:text-amber-300">
              {copy.replyNegativeLabel}
            </p>
            <p className="mt-1.5 text-sm text-slate-900 dark:text-slate-100">
              {copy.replyNegativeText}
            </p>
            <button
              type="button"
              onClick={() => void copyReply('negative', copy.replyNegativeText)}
              className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#101917] dark:text-slate-100 dark:hover:bg-emerald-950"
            >
              {copiedId === 'negative' ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  {copy.copiedBtn}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.copyBtn}
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
