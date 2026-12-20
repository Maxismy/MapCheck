'use client';

import { MessageSquareQuote, Tag, Target } from 'lucide-react';
import type { Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import type {
  CompetitorBenchmark,
  PlaceReviewSample,
  ReviewThemeMatch,
  VisibilityReport,
} from '@/types';

interface CompetitorRadarProps {
  listing: VisibilityReport['listing'];
  competitors: CompetitorBenchmark;
  reviewHighlights?: PlaceReviewSample[];
  reviewThemes?: ReviewThemeMatch[];
  lang: Lang;
}

export function CompetitorRadar({
  listing,
  competitors,
  reviewHighlights,
  reviewThemes,
  lang,
}: CompetitorRadarProps) {
  const { ui: copy } = useLocaleBundle(lang);

  const topByReviews = [...competitors.topCompetitors].sort(
    (a, b) => (b.userRatingCount ?? 0) - (a.userRatingCount ?? 0),
  )[0];
  const topByRating = [...competitors.topCompetitors].sort(
    (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
  )[0];
  const reviewsNeeded =
    topByReviews && (topByReviews.userRatingCount ?? 0) > (listing.userRatingCount ?? 0)
      ? (topByReviews.userRatingCount ?? 0) - (listing.userRatingCount ?? 0)
      : 0;
  const ratingGapTarget =
    topByRating && (topByRating.rating ?? 0) > (listing.rating ?? 0) + 0.05
      ? topByRating
      : null;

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

      {competitors.competitorCount === 0 ||
      competitors.availabilityReason === 'insufficient_peer_metrics' ? (
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
          {competitors.availabilityReason === 'lookup_failed'
            ? 'Nearby comparison could not be loaded right now (lookup temporarily unavailable). This section is excluded from your score so you are not penalized.'
            : competitors.availabilityReason === 'missing_location_or_category'
              ? 'Nearby comparison is unavailable because this listing is missing coordinates or a primary category.'
              : competitors.availabilityReason === 'insufficient_peer_metrics'
                ? 'Nearby listings were found, but rating and review metrics were unavailable for comparison.'
                : copy.nearbyEmpty}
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
                  ({copy.nearbyAvg} {competitors.medianRating ?? '—'}★
                  {typeof competitors.ratingSampleCount === 'number'
                    ? `, n=${competitors.ratingSampleCount}`
                    : ''}
                  )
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
                  ({copy.nearbyAvg} {competitors.medianReviewCount ?? '—'}
                  {typeof competitors.reviewCountSampleCount === 'number'
                    ? `, n=${competitors.reviewCountSampleCount}`
                    : ''}
                  )
                </span>
              </p>
            </div>
          </div>

          {competitors.topCompetitors.length > 0 && (
            <>
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900/70 dark:bg-emerald-950/35">
                <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-950 dark:text-emerald-200">
                  <Target className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400" aria-hidden="true" />
                  {copy.beatGoalTitle}
                </p>
                <ul className="mt-1.5 space-y-1 text-xs font-medium text-slate-900 dark:text-slate-100">
                  {reviewsNeeded > 0 && topByReviews && (
                    <li>• {copy.beatGoalNeedReviews(reviewsNeeded, topByReviews.displayName)}</li>
                  )}
                  {ratingGapTarget?.rating && (
                    <li>
                      • {copy.beatGoalNeedRating(ratingGapTarget.rating, ratingGapTarget.displayName)}
                    </li>
                  )}
                  {reviewsNeeded === 0 && !ratingGapTarget && (
                    <li>• {copy.beatGoalAhead}</li>
                  )}
                </ul>
              </div>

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
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-900 dark:text-slate-100">
                          {comp.displayName}
                        </p>
                        {comp.categoryLabel && (
                          <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                            {comp.categoryLabel}
                          </p>
                        )}
                      </div>
                      <span className="tabular-nums shrink-0 text-slate-700 dark:text-slate-300">
                        {comp.rating ? `${comp.rating.toFixed(1)}★` : '—'} ·{' '}
                        {comp.userRatingCount ?? 0} {copy.reviewsWord}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </>
      )}

      {reviewThemes && reviewThemes.length > 0 && (
        <div className="mt-5 border-t border-slate-200 pt-4 dark:border-emerald-950">
          <p className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
            <Tag
              className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400"
              aria-hidden="true"
            />
            {copy.reviewThemesTitle}
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {reviewThemes.map((theme) => (
              <li
                key={theme.id}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-200"
              >
                {copy.reviewThemeLine(
                  theme.count,
                  theme.totalSampled,
                  copy.reviewThemes[theme.id],
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {reviewHighlights && reviewHighlights.length > 0 && (
        <div className="mt-5 border-t border-slate-200 pt-4 dark:border-emerald-950">
          <p className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
            <MessageSquareQuote
              className="h-4 w-4 shrink-0 text-emerald-800 dark:text-emerald-400"
              aria-hidden="true"
            />
            {copy.reviewHighlightsTitle}
          </p>
          <ul className="mt-2.5 space-y-2.5">
            {reviewHighlights.map((rev, idx) => (
              <li
                key={`${idx}-${rev.publishTime ?? 'sample'}`}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-emerald-950 dark:bg-[#0c1412]"
              >
                <div className="flex items-center justify-between gap-2 font-semibold text-slate-800 dark:text-slate-200">
                  <span>{rev.rating}★</span>
                  {rev.relativePublishTimeDescription && (
                    <span className="font-normal text-slate-600 dark:text-slate-300">
                      {rev.relativePublishTimeDescription}
                    </span>
                  )}
                </div>
                {rev.text && (
                  <p className="mt-1.5 line-clamp-4 leading-relaxed text-slate-800 dark:text-slate-200">
                    “{rev.text}”
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
