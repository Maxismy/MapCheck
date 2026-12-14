'use client';

import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MinusCircle,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { UI_COPY, type Lang } from '@/lib/content/i18n';
import { cn } from '@/lib/utils/cn';
import type { CheckStatus, SectionScore } from '@/types';

function StatusIcon({ status }: { status: CheckStatus }) {
  switch (status) {
    case 'pass':
      return (
        <CheckCircle2
          className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
          aria-hidden="true"
        />
      );
    case 'partial':
      return (
        <AlertTriangle
          className="h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400"
          aria-hidden="true"
        />
      );
    case 'fail':
      return (
        <XCircle
          className="h-5 w-5 shrink-0 text-rose-700 dark:text-rose-400"
          aria-hidden="true"
        />
      );
    case 'na':
      return (
        <MinusCircle
          className="h-5 w-5 shrink-0 text-slate-600 dark:text-slate-300"
          aria-hidden="true"
        />
      );
  }
}

interface SectionMatrixProps {
  sections: SectionScore[];
  lang: Lang;
}

export function SectionMatrix({ sections, lang }: SectionMatrixProps) {
  const copy = UI_COPY[lang];
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSection((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-labelledby="matrix-heading"
      className="report-non-poster studio-card rounded-2xl p-5 sm:p-6"
    >
      <h2
        id="matrix-heading"
        className="text-lg font-bold text-slate-950 dark:text-slate-50"
      >
        {copy.scoreBreakdownTitle}
      </h2>
      <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
        {copy.scoreBreakdownSubtitle}
      </p>

      <div className="mt-4 space-y-3">
        {sections.map((section) => {
          const isOpen = expandedSection === section.id;
          const panelId = `section-panel-${section.id}`;
          const barColor =
            section.score >= 75
              ? 'bg-emerald-700 dark:bg-emerald-500'
              : section.score >= 50
                ? 'bg-amber-600 dark:bg-amber-400'
                : 'bg-rose-600 dark:bg-rose-500';

          return (
            <div
              key={section.id}
              className="print-break-inside-avoid overflow-hidden rounded-xl border border-slate-200 dark:border-emerald-950"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleSection(section.id)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 p-4 text-left transition-[background-color] duration-150 hover:bg-slate-50 dark:hover:bg-[#0c1412]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-950 dark:text-slate-50">
                      {copy.sections[section.id]}
                    </span>
                    <span className="tabular-nums text-base font-bold text-slate-950 dark:text-white">
                      {section.score}/100
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-emerald-950/70">
                    <div
                      className={cn('h-full rounded-full', barColor)}
                      style={{ width: `${section.score}%` }}
                    />
                  </div>
                  {lang === 'en' && (
                    <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                      {section.oneLineSummary}
                    </p>
                  )}
                </div>
                <span className="no-print shrink-0 text-slate-600 dark:text-slate-300">
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isOpen && (
                <ul
                  id={panelId}
                  className="space-y-2.5 border-t border-slate-100 bg-slate-50 px-4 py-3.5 dark:border-emerald-950 dark:bg-[#0c1412]"
                >
                  {section.checks.map((check) => (
                    <li key={check.id} className="flex items-start gap-2.5 text-sm">
                      <StatusIcon status={check.status} />
                      <div>
                        <p className="font-semibold text-slate-950 dark:text-slate-100">
                          {check.label}
                        </p>
                        <p className="text-slate-700 dark:text-slate-300">
                          {check.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
