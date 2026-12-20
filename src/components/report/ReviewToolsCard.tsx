'use client';

import {
  Check,
  Copy,
  Grid2x2,
  MessageCircle,
  Printer,
  QrCode,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CopyFallbackBox } from '@/components/common/AeoToolkitSnippets';
import type { Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { useCopyWithFallback } from '@/lib/utils/use-copy';
import type { VisibilityReport } from '@/types';
import { getGoogleMapsOpenUrl, getGoogleReviewUrl } from './theme';

interface ReviewToolsCardProps {
  listing: VisibilityReport['listing'];
  lang: Lang;
}

export function normalizeIndianMobile(raw: string): {
  digits: string;
  isValid: boolean;
} {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2);
  }
  digits = digits.replace(/^0+/, '');
  if (digits.length > 10) {
    digits = digits.slice(-10);
  }
  return {
    digits,
    isValid: /^[6-9]\d{9}$/.test(digits),
  };
}

export function normalizeInstagramHandle(raw: string): string | null {
  const cleaned = raw.trim().replace(/^@+/, '');
  return /^[A-Za-z0-9._]{1,30}$/.test(cleaned) ? cleaned : null;
}

function useQrDataUrl(targetUrl: string, width = 220): string {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    if (!targetUrl) {
      return;
    }
    let active = true;
    import('qrcode')
      .then((QRCode) =>
        QRCode.default.toDataURL(targetUrl, {
          width,
          margin: 2,
          errorCorrectionLevel: 'Q',
          color: { dark: '#0f172a', light: '#ffffff' },
        }),
      )
      .then((encoded) => {
        if (active) setDataUrl(encoded);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [targetUrl, width]);

  return targetUrl ? dataUrl : '';
}

function triggerScopedPrint(bodyClass: 'print-poster-only' | 'print-kit-only'): void {
  document.body.classList.add(bodyClass);
  const cleanup = () => {
    document.body.classList.remove(bodyClass);
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  window.print();
  window.setTimeout(cleanup, 1500);
}

export function ReviewToolsCard({ listing, lang }: ReviewToolsCardProps) {
  const { ui: copy } = useLocaleBundle(lang);
  const { url: reviewUrl, isDemo } = getGoogleReviewUrl(listing);
  const directionsUrl = getGoogleMapsOpenUrl(listing);

  const {
    copiedKey: copiedId,
    failedText,
    copyText,
    clearError,
  } = useCopyWithFallback<'positive' | 'negative' | 'waSite'>();
  const [waPhoneInput, setWaPhoneInput] = useState('');
  const [instaInput, setInstaInput] = useState('');

  const { digits: waDigits, isValid: isValidIndianMobile } =
    normalizeIndianMobile(waPhoneInput);
  const showInvalidPhoneHint =
    waDigits.length >= 1 &&
    !isValidIndianMobile &&
    waPhoneInput.replace(/\D/g, '').length >= 10;
  const generatedWaLink = isValidIndianMobile
    ? `https://wa.me/91${waDigits}?text=${encodeURIComponent(`Hi ${listing.displayName}`)}`
    : '';

  const instaHandle = normalizeInstagramHandle(instaInput);
  const instaUrl = instaHandle ? `https://instagram.com/${instaHandle}` : '';

  const reviewQrUrl = useQrDataUrl(reviewUrl, 260);
  const directionsQrUrl = useQrDataUrl(directionsUrl, 200);
  const waQrUrl = useQrDataUrl(generatedWaLink, 200);
  const instaQrUrl = useQrDataUrl(instaUrl, 200);

  const askReviewWhatsAppUrl = `https://wa.me/?text=${encodeURIComponent(
    copy.waReviewMessageTemplate(listing.displayName, reviewUrl),
  )}`;

  function copyReply(kind: 'positive' | 'negative' | 'waSite', text: string) {
    void copyText(kind, text);
  }

  return (
    <div className="space-y-5">
      {/* Printable Counter Review QR Poster */}
      <section
        aria-labelledby="qr-heading"
        className="studio-card print-poster-section print-break-inside-avoid rounded-2xl p-5 sm:p-6"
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
          {reviewQrUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- local base64 QR data URL
            <img
              src={reviewQrUrl}
              alt={`QR code for customers to review ${listing.displayName} on Google Maps`}
              width={200}
              height={200}
              className="mt-4 rounded-xl border border-slate-200 bg-white p-2"
            />
          )}
          <p className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100 print:text-slate-900">
            {copy.qrScanHint}
          </p>
          <p className="mt-1.5 max-w-xs break-all font-mono text-[11px] text-slate-600 dark:text-slate-300 print:text-slate-700">
            {reviewUrl}
          </p>
          {isDemo && (
            <p className="no-print mt-1 text-xs text-slate-600 dark:text-slate-300">
              {copy.qrDemoNote}
            </p>
          )}
        </div>

        <div className="no-print mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => triggerScopedPrint('print-poster-only')}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition-[background-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {copy.qrPrintBtn}
          </button>

          <a
            href={askReviewWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.waAskReviewTitle}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.99] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {copy.waAskReviewBtn}
          </a>
        </div>
      </section>

      {/* Free WhatsApp Website Link Builder */}
      <section
        aria-labelledby="wa-site-heading"
        className="no-print studio-card rounded-2xl p-5 sm:p-6"
      >
        <h2
          id="wa-site-heading"
          className="text-lg font-bold text-slate-950 dark:text-slate-50"
        >
          {copy.waSiteTitle}
        </h2>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
          {copy.waSiteSubtitle}
        </p>

        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <label htmlFor="wa-phone-input" className="sr-only">
            {copy.waPhonePlaceholder}
          </label>
          <input
            id="wa-phone-input"
            type="tel"
            inputMode="numeric"
            value={waPhoneInput}
            onChange={(e) => setWaPhoneInput(e.target.value)}
            placeholder={copy.waPhonePlaceholder}
            maxLength={15}
            className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:outline-emerald-400"
          />

          {generatedWaLink && (
            <button
              type="button"
              onClick={() => void copyReply('waSite', generatedWaLink)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950"
            >
              {copiedId === 'waSite' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  {copy.copiedBtn}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.copyBtn}
                </>
              )}
            </button>
          )}
        </div>

        {showInvalidPhoneHint && (
          <p role="alert" className="mt-2 text-xs font-medium text-rose-700 dark:text-rose-300">
            {copy.waInvalidPhoneHint}
          </p>
        )}

        {generatedWaLink && (
          <p className="mt-2.5 break-all rounded-lg bg-slate-50 px-3 py-2 font-mono text-xs text-emerald-950 ring-1 ring-slate-200 dark:bg-[#0c1412] dark:text-emerald-300 dark:ring-emerald-950">
            {generatedWaLink}
          </p>
        )}
      </section>

      {/* 4-in-1 Shop Starter Kit (Review + Directions + WhatsApp + Instagram QRs) */}
      <section
        aria-labelledby="starter-kit-heading"
        className="studio-card print-kit-section print-break-inside-avoid rounded-2xl p-5 sm:p-6"
      >
        <div className="no-print flex items-start gap-2.5">
          <Grid2x2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800 dark:text-emerald-400"
            aria-hidden="true"
          />
          <div>
            <h2
              id="starter-kit-heading"
              className="text-lg font-bold text-slate-950 dark:text-slate-50"
            >
              {copy.starterKitTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              {copy.starterKitSubtitle}
            </p>
          </div>
        </div>

        <div className="no-print mt-3">
          <label htmlFor="starter-insta-input" className="sr-only">
            {copy.starterKitInstaPlaceholder}
          </label>
          <input
            id="starter-insta-input"
            type="text"
            value={instaInput}
            onChange={(e) => setInstaInput(e.target.value)}
            placeholder={copy.starterKitInstaPlaceholder}
            maxLength={32}
            className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-950 placeholder:text-slate-500 focus:border-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus-visible:outline-emerald-400"
          />
        </div>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-emerald-950 dark:bg-[#0c1412] print:border-slate-900 print:bg-white">
          <p className="mb-3 hidden text-center text-lg font-bold text-slate-950 print:block">
            {listing.displayName}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3 text-center dark:border-emerald-900/70 dark:bg-[#101917] print:border-slate-400 print:bg-white">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 print:text-slate-900">
                {copy.starterKitReviewLabel}
              </span>
              {reviewQrUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- local QR data URI
                <img
                  src={reviewQrUrl}
                  alt={`${copy.starterKitReviewLabel} QR`}
                  width={120}
                  height={120}
                  className="mt-2 rounded-lg bg-white p-1"
                />
              )}
            </div>

            <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3 text-center dark:border-emerald-900/70 dark:bg-[#101917] print:border-slate-400 print:bg-white">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 print:text-slate-900">
                {copy.starterKitDirectionsLabel}
              </span>
              {directionsQrUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- local QR data URI
                <img
                  src={directionsQrUrl}
                  alt={`${copy.starterKitDirectionsLabel} QR`}
                  width={120}
                  height={120}
                  className="mt-2 rounded-lg bg-white p-1"
                />
              )}
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center dark:border-emerald-900/70 dark:bg-[#101917] print:border-slate-400 print:bg-white">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 print:text-slate-900">
                {copy.starterKitWhatsappLabel}
              </span>
              {waQrUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- local QR data URI
                <img
                  src={waQrUrl}
                  alt={`${copy.starterKitWhatsappLabel} QR`}
                  width={120}
                  height={120}
                  className="mt-2 rounded-lg bg-white p-1"
                />
              ) : (
                <p className="mt-2 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                  {copy.starterKitAddWaHint}
                </p>
              )}
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-3 text-center dark:border-emerald-900/70 dark:bg-[#101917] print:border-slate-400 print:bg-white">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 print:text-slate-900">
                {copy.starterKitInstaLabel}
              </span>
              {instaQrUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- local QR data URI
                <img
                  src={instaQrUrl}
                  alt={`${copy.starterKitInstaLabel} QR`}
                  width={120}
                  height={120}
                  className="mt-2 rounded-lg bg-white p-1"
                />
              ) : (
                <p className="mt-2 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
                  {copy.starterKitAddInstaHint}
                </p>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => triggerScopedPrint('print-kit-only')}
          className="no-print mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-900 transition-[background-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.99] dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          {copy.starterKitPrintBtn}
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
        {failedText && (
          <CopyFallbackBox text={failedText} onDismiss={clearError} />
        )}
      </section>
    </div>
  );
}
