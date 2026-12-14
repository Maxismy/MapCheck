import { UI_COPY, type Lang } from '@/lib/content/i18n';
import type { CompetitorBenchmark, VisibilityReport } from '@/types';

interface CompetitorRadarProps {
  listing: VisibilityReport['listing'];
  competitors: CompetitorBenchmark;
  lang: Lang;
}

export function CompetitorRadar({
  listing,
  competitors,
  lang,
}: CompetitorRadarProps) {
  const copy = UI_COPY[lang];

  return (
    <section
      aria-labelledby="nearby-heading"
      className="report-non-poster studio-card print-break-inside-avoid rounded-2xl p-5 sm:p-6"
    >
      <h2
        id="nearby-heading"
        className="text-lg font-bold text-slate-950 dark:text-slate-50"
      >
        {copy.nearbyTitle}
      </h2>

      {competitors.competitorCount === 0 ? (
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          {copy.nearbyEmpty}
        </p>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-[#0c1412] dark:ring-emerald-950">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {copy.starRatingLabel}
              </p>
              <p className="tabular-nums mt-1 text-xl font-bold text-slate-950 dark:text-white">
                {listing.rating ? `${listing.rating.toFixed(1)}★` : '—'}{' '}
                <span className="text-sm font-normal text-slate-700 dark:text-slate-300">
                  ({copy.nearbyAvg} {competitors.medianRating ?? '—'}★)
                </span>
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 dark:bg-[#0c1412] dark:ring-emerald-950">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {copy.customerReviewsLabel}
              </p>
              <p className="tabular-nums mt-1 text-xl font-bold text-slate-950 dark:text-white">
                {listing.userRatingCount ?? 0}{' '}
                <span className="text-sm font-normal text-slate-700 dark:text-slate-300">
                  ({copy.nearbyAvg} {competitors.medianReviewCount ?? '—'})
                </span>
              </p>
            </div>
          </div>

          {competitors.topCompetitors.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {copy.nearbyListingsPrefix}
              </p>
              <ul className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 dark:divide-emerald-950 dark:border-emerald-950">
                {competitors.topCompetitors.map((comp) => (
                  <li
                    key={comp.placeId}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-sm"
                  >
                    <span className="truncate font-medium text-slate-900 dark:text-slate-100">
                      {comp.displayName}
                    </span>
                    <span className="tabular-nums shrink-0 text-slate-700 dark:text-slate-300">
                      {comp.rating ? `${comp.rating.toFixed(1)}★` : '—'} ·{' '}
                      {comp.userRatingCount ?? 0} {copy.reviewsWord}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
