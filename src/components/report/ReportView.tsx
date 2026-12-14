'use client';

import { Info } from 'lucide-react';
import { UI_COPY, type Lang } from '@/lib/content/i18n';
import type { VisibilityReport } from '@/types';
import { ActionChecklist } from './ActionChecklist';
import { CompetitorRadar } from './CompetitorRadar';
import { ReportHero } from './ReportHero';
import { ReviewToolsCard } from './ReviewToolsCard';
import { SectionMatrix } from './SectionMatrix';
import { ShopDescriptionCard } from './ShopDescriptionCard';

interface ReportViewProps {
  report: VisibilityReport;
  lang: Lang;
  onReset: () => void;
}

export function ReportView({ report, lang, onReset }: ReportViewProps) {
  const copy = UI_COPY[lang];

  return (
    <div className="space-y-6">
      {report.dataSource === 'mock' && (
        <div
          role="note"
          className="no-print flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/90 p-4 text-sm text-sky-950 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-100"
        >
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-sky-700 dark:text-sky-300"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">{copy.demoBannerTitle}</p>
            <p className="mt-0.5 text-sky-900 dark:text-sky-200">
              {copy.demoBannerBody}
            </p>
          </div>
        </div>
      )}

      <ReportHero report={report} lang={lang} onReset={onReset} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <ActionChecklist
            key={report.listing.placeId}
            placeId={report.listing.placeId}
            actions={report.actions}
            lang={lang}
          />
          <SectionMatrix sections={report.sections} lang={lang} />
        </div>

        <div className="space-y-6 lg:sticky lg:top-6 lg:col-span-5">
          <CompetitorRadar
            listing={report.listing}
            competitors={report.competitors}
            lang={lang}
          />
          <ShopDescriptionCard
            listing={report.listing}
            bucket={report.categoryBucket}
            lang={lang}
          />
          <ReviewToolsCard listing={report.listing} lang={lang} />
        </div>
      </div>

      <section
        aria-labelledby="about-checkup-heading"
        className="report-non-poster rounded-2xl border border-slate-200 bg-white/85 p-4 text-xs text-slate-700 dark:border-emerald-950 dark:bg-[#101917] dark:text-slate-300"
      >
        <h2
          id="about-checkup-heading"
          className="font-semibold text-slate-900 dark:text-slate-100"
        >
          {copy.aboutTitle}
        </h2>
        <ul className="mt-1.5 list-disc space-y-1 pl-4">
          {report.apiDisclosures.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
