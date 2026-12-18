import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { BrandLogo } from './BrandLogo';

interface StaticPageShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

/**
 * Shared accessible frame for MapCheck trust, legal, and methodology pages.
 */
export function StaticPageShell({
  title,
  subtitle,
  children,
}: StaticPageShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-emerald-950">
          <BrandLogo />
          <nav aria-label="Trust and methodology links" className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link
              href="/create-listing"
              className="rounded-lg px-2.5 py-1.5 text-emerald-900 hover:bg-emerald-50 hover:text-emerald-950 dark:text-emerald-300 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-200"
            >
              Create Listing
            </Link>
            <Link
              href="/how-we-calculate"
              className="rounded-lg px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-slate-50"
            >
              How We Calculate
            </Link>
            <Link
              href="/privacy"
              className="rounded-lg px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-slate-50"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="rounded-lg px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-slate-50"
            >
              Terms
            </Link>
            <Link
              href="/guides"
              className="rounded-lg px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-emerald-950/60 dark:hover:text-slate-50"
            >
              Guides
            </Link>
          </nav>
        </header>

        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-emerald-900 hover:underline dark:text-emerald-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to MapCheck Scanner
          </Link>
          <h1 className="display-heading mt-3 text-2xl font-bold text-slate-950 dark:text-slate-50 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {subtitle}
          </p>
        </div>

        <div className="space-y-6">{children}</div>
      </main>

      <footer className="border-t border-slate-200/80 bg-white/60 dark:border-emerald-950 dark:bg-[#0c1412]/80">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-700 dark:text-slate-300 sm:flex-row sm:items-center sm:px-6">
          <span>
            MapCheck is an independent free utility — not affiliated with Google LLC.
          </span>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <Link href="/how-we-calculate" className="hover:underline">
              How We Calculate
            </Link>
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
