'use client';

import { Info } from 'lucide-react';
import dynamic from 'next/dynamic';
import { toBcp47Lang, type Lang } from '@/lib/content/i18n-types';
import { useLocaleBundle } from '@/lib/content/use-locale';
import type { VisibilityReport } from '@/types';
import { ActionChecklist } from './ActionChecklist';
import { CompetitorRadar } from './CompetitorRadar';
import { ReportHero } from './ReportHero';
import { SectionMatrix } from './SectionMatrix';

const ShopDescriptionCard = dynamic(
  () => import('./ShopDescriptionCard').then((m) => m.ShopDescriptionCard),
);
const AeoReadinessCard = dynamic(
  () => import('./AeoReadinessCard').then((m) => m.AeoReadinessCard),
);
const ReviewToolsCard = dynamic(
  () => import('./ReviewToolsCard').then((m) => m.ReviewToolsCard),
);

interface ReportViewProps {
  report: VisibilityReport;
  lang: Lang;
  campaignRef?: string;
  onReset: () => void;
}

export function ReportView({
  report,
  lang,
  campaignRef,
  onReset,
}: ReportViewProps) {
  const { ui: copy } = useLocaleBundle(lang);

  return (
    <div lang={toBcp47Lang(lang)} className="space-y-6">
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
            key={`${report.dataSource}_${report.listing.placeId}`}
            dataSource={report.dataSource}
            placeId={report.listing.placeId}
            shopName={report.listing.displayName}
            overallScore={report.overallScore}
            generatedAt={report.generatedAt}
            mapsUrl={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(report.listing.displayName)}${report.listing.placeId.startsWith('mock_') ? '' : `&query_place_id=${encodeURIComponent(report.listing.placeId)}`}`}
            actions={report.actions}
            lang={lang}
          />
          <SectionMatrix
            sections={report.sections}
            listing={report.listing}
            lang={lang}
            campaignRef={campaignRef}
          />
        </div>

        <div className="space-y-6 lg:sticky lg:top-6 lg:col-span-5">
          <CompetitorRadar
            listing={report.listing}
            competitors={report.competitors}
            reviewHighlights={report.reviewHighlights}
            reviewThemes={report.reviewThemes}
            lang={lang}
          />
          <ShopDescriptionCard
            listing={report.listing}
            bucket={report.categoryBucket}
            lang={lang}
          />
          <AeoReadinessCard report={report} lang={lang} />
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
          {report.dataSource === 'mock' && (
            <li>{copy.aboutDisclosures.sampleMode}</li>
          )}
          <li>
            {report.reviewsIncluded === false
              ? copy.aboutDisclosures.reviewsDisabled
              : copy.aboutDisclosures.publicLimits}
          </li>
          <li>{copy.aboutDisclosures.privateMetrics}</li>
        </ul>
      </section>
    </div>
  );
}
