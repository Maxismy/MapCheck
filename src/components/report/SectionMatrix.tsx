'use client';

import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MinusCircle,
  ThumbsDown,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { localizeSectionSummary, type Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { cn } from '@/lib/utils/cn';
import type { CheckId, CheckStatus, SectionScore, VisibilityReport } from '@/types';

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
  listing?: VisibilityReport['listing'];
  lang: Lang;
  campaignRef?: string;
}

export function SectionMatrix({
  sections,
  listing,
  lang,
  campaignRef,
}: SectionMatrixProps) {
  const bundle = useLocaleBundle(lang);
  const copy = bundle.ui;
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [flaggedChecks, setFlaggedChecks] = useState<Record<string, boolean>>({});

  async function submitCheckFeedback(checkId: CheckId) {
    if (flaggedChecks[checkId]) return;
    setFlaggedChecks((prev) => ({ ...prev, [checkId]: true }));
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkId,
          lang,
          ...(campaignRef ? { ref: campaignRef } : {}),
        }),
      });
    } catch {
      // Non-critical telemetry signal
    }
  }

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
                    <span className="tabular-nums text-sm font-bold text-slate-950 dark:text-white">
                      {section.excluded ? copy.sectionExcluded : `${section.score}/100`}
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-emerald-950/70">
                    {!section.excluded && (
                      <div
                        className={cn('h-full rounded-full', barColor)}
                        style={{ width: `${section.score}%` }}
                      />
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    {localizeSectionSummary(section, bundle, listing)}
                  </p>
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
                  {section.checks.map((check) => {
                    const isFlagged = Boolean(flaggedChecks[check.id]);
                    return (
                      <li
                        key={check.id}
                        className="flex flex-wrap items-start justify-between gap-2 text-sm"
                      >
                        <div className="flex min-w-0 flex-1 items-start gap-2.5">
                          <StatusIcon status={check.status} />
                          <div>
                            <p className="font-semibold text-slate-950 dark:text-slate-100">
                              {copy.checks[check.id] ?? check.label}
                            </p>
                            <p className="text-slate-700 dark:text-slate-300">
                              {check.detail}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => void submitCheckFeedback(check.id)}
                          disabled={isFlagged}
                          className="no-print inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:border-emerald-200 disabled:bg-emerald-50 disabled:text-emerald-900 dark:border-emerald-900 dark:bg-[#101917] dark:text-slate-300 dark:hover:bg-emerald-950 dark:disabled:border-emerald-800 dark:disabled:bg-emerald-950/60 dark:disabled:text-emerald-200"
                        >
                          <ThumbsDown className="h-3 w-3" aria-hidden="true" />
                          {isFlagged ? copy.feedbackSentLabel : copy.feedbackWrongBtn}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
