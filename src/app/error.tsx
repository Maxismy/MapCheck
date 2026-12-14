'use client';

import { RotateCcw } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <div className="mb-6">
        <BrandLogo />
      </div>
      <div className="studio-card w-full rounded-2xl p-6">
        <h1 className="text-xl font-bold text-slate-950 dark:text-slate-50">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          Please try refreshing or starting a fresh shop check.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-950 dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try Again
        </button>
      </div>
    </main>
  );
}
