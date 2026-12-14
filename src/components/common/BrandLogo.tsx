'use client';

import Link from 'next/link';
import type { MouseEvent } from 'react';

interface BrandLogoProps {
  badgeText?: string;
  tagline?: string;
  onGoHome?: () => void;
}

/**
 * Neo-Brutalist MapCheck emblem + wordmark doubling as a semantic Home / Refresh trigger.
 */
export function BrandLogo({ badgeText, tagline, onGoHome }: BrandLogoProps) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (onGoHome) {
      e.preventDefault();
      onGoHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <Link
      href="/"
      onClick={handleClick}
      aria-label="MapCheck — Return to home and reset"
      className="group inline-flex min-h-[44px] items-center gap-3.5 px-1 py-1 text-left"
    >
      {/* Brutalist hard-edged emblem with tactile offset shadow */}
      <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-slate-950 bg-emerald-500 shadow-[3px_3px_0px_#0b1316] transition-[transform,box-shadow] duration-150 ease-out group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[2px_2px_0px_#0b1316] group-active:translate-x-[3px] group-active:translate-y-[3px] group-active:shadow-none dark:border-emerald-300 dark:bg-emerald-400 dark:shadow-[3px_3px_0px_#064e3b] dark:group-hover:shadow-[2px_2px_0px_#064e3b]">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2.5 20.5 8.5v7L12 21.5 3.5 15.5v-7L12 2.5Z"
            fill="#0b1316"
          />
          <path
            d="m8.2 12.2 2.6 2.6 5.2-5.4"
            stroke="#ecfdf5"
            strokeWidth="2.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </span>

      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="display-heading text-xl font-black uppercase tracking-tight text-slate-950 transition-colors duration-150 group-hover:text-emerald-900 dark:text-slate-50 dark:group-hover:text-emerald-300">
            MapCheck
          </span>
          {badgeText && (
            <span className="border-[1.5px] border-slate-950 bg-amber-300 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-950 shadow-[2px_2px_0px_#0b1316] dark:border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200 dark:shadow-[2px_2px_0px_#10b981]">
              {badgeText}
            </span>
          )}
        </span>
        {tagline && (
          <span className="mt-0.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
            {tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
