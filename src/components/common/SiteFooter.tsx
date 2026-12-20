'use client';

import Link from 'next/link';
import type { Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';

interface SiteFooterProps {
  maxWidthClass?: 'max-w-4xl' | 'max-w-5xl' | 'max-w-6xl';
  lang?: Lang;
  leftText?: string;
  trailingText?: string;
  showCreateLink?: boolean;
  includeNoPrint?: boolean;
}

/**
 * Unified legal, trust, and navigation footer shared across MapCheck routes.
 */
export function SiteFooter({
  maxWidthClass = 'max-w-5xl',
  lang,
  leftText,
  trailingText,
  showCreateLink = false,
  includeNoPrint = false,
}: SiteFooterProps) {
  const { ui: copy } = useLocaleBundle(lang ?? 'en');
  const querySuffix = lang ? `?lang=${lang}` : '';

  return (
    <footer
      className={`${includeNoPrint ? 'no-print ' : ''}border-t border-slate-200/80 bg-white/60 dark:border-emerald-950 dark:bg-[#0c1412]/80`}
    >
      <div
        className={`mx-auto flex ${maxWidthClass} flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-700 dark:text-slate-300 sm:flex-row sm:items-center sm:px-6 lg:px-8`}
      >
        <span className="font-medium text-slate-900 dark:text-slate-100">
          {leftText ?? copy.footerNav.notAffiliated}
        </span>
        <div className="flex flex-wrap items-center gap-4 font-semibold">
          {showCreateLink && (
            <Link
              href={`/create-listing${querySuffix}`}
              className="text-emerald-900 underline decoration-emerald-700/40 underline-offset-2 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              {copy.footerNav.createListing}
            </Link>
          )}
          <Link
            href={`/guides${querySuffix}`}
            className="text-emerald-900 underline decoration-emerald-700/40 underline-offset-2 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
          >
            {copy.footerNav.guides}
          </Link>
          <Link href="/how-we-calculate" className="hover:underline">
            {copy.footerNav.howWeCalculate}
          </Link>
          <Link href="/privacy" className="hover:underline">
            {copy.footerNav.privacy}
          </Link>
          <Link href="/terms" className="hover:underline">
            {copy.footerNav.terms}
          </Link>
          {trailingText && <span className="font-normal">{trailingText}</span>}
        </div>
      </div>
    </footer>
  );
}
