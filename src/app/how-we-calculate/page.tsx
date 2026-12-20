import type { Metadata } from 'next';
import { StaticPageShell } from '@/components/common/StaticPageShell';
import { SCORING_CONFIG, SCORING_VERSION } from '@/lib/audit/scoring-config';

export const metadata: Metadata = {
  title: 'How We Calculate Scores — MapCheck',
  description:
    'Exact section weights, N/A rules, what MapCheck cannot inspect via public APIs, and scoring version changelog.',
};

export default function HowWeCalculatePage() {
  const { weights, profile, photos, reviews, competitiveness } = SCORING_CONFIG;

  return (
    <StaticPageShell
      title="How We Calculate Your Visibility Score"
      subtitle={`Transparent ruleset (Scoring v${SCORING_VERSION}) — zero black-box AI, zero hidden penalties for missing public fields.`}
    >
      <section className="studio-card rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
            1. Four-Section Weight Breakdown
          </h2>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-950 dark:bg-emerald-900/80 dark:text-emerald-100">
            Scoring v{SCORING_VERSION}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-emerald-950 dark:bg-[#0c1412]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-950 dark:text-slate-50">Profile Completeness</h3>
              <span className="tabular-nums font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300">
                {weights.profile}%
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Checks operational status ({profile.operationalPoints} pts), phone number (
              {profile.phonePoints} pts), hours ({profile.hoursPoints} pts), website/WhatsApp (
              {profile.websitePoints} pts), exact category ({profile.categoryPoints} pts), and title
              hygiene ({profile.nameCleanMaxPoints} pts; &le;{profile.maxTitleChars} chars).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-emerald-950 dark:bg-[#0c1412]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-950 dark:text-slate-50">Photos & First Impression</h3>
              <span className="tabular-nums font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300">
                {weights.photos}%
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Measures visible API photo count (pass at {photos.countTiers[0].min}+ visible photos,
              up to 10 exposed) plus photo resolution width (&ge;{photos.hdMinWidthPx}px).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-emerald-950 dark:bg-[#0c1412]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-950 dark:text-slate-50">Reviews & Reputation</h3>
              <span className="tabular-nums font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300">
                {weights.reviews}%
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Smoothly interpolates star rating ({reviews.ratingMaxPoints} pts), total review count (
              {reviews.volumeMaxPoints} pts), and recent review activity within{' '}
              {reviews.recencyWindowDays} days ({reviews.recencyMaxPoints} pts).
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-emerald-950 dark:bg-[#0c1412]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-950 dark:text-slate-50">Local Competitiveness</h3>
              <span className="tabular-nums font-mono text-sm font-bold text-emerald-800 dark:text-emerald-300">
                {weights.competitiveness}%
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Compares rating ({competitiveness.ratingMaxPoints} pts, auto-pass &ge;
              {competitiveness.alwaysPassRatingFloor}★ or within 0.1★ of local median) and review
              count ({competitiveness.reviewsMaxPoints} pts) vs nearby same-category places within
              1 km ranked by distance.
            </p>
          </div>
        </div>
      </section>

      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          2. Fair N/A Rules & Excluded Sections
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Housing societies:</strong> Opening hours and websites are marked N/A (not
            penalized), and long official co-operative society names skip the word-count limit.
          </li>
          <li>
            <strong>Review recency fairness:</strong> Public Places responses show at most 5 sampled
            reviews by relevance. If your listing has more than 5 reviews and the sample looks old,
            recency is marked N/A instead of failing.
          </li>
          <li>
            <strong>No nearby competitors:</strong> If no comparable neighbours appear within 1 km,
            Competitiveness is excluded rather than defaulting to 50%, and remaining active sections
            re-scale to 100%.
          </li>
          <li>
            <strong>Permanently closed listings:</strong> Trigger an explicit reopened-listing alert
            state rather than showing a healthy visibility score.
          </li>
        </ul>
      </section>

      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          3. What MapCheck Cannot See From Public Data
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>Total uploaded photos beyond the 10-photo public API sample limit.</li>
          <li>Owner replies to customer reviews, private Q&amp;A, or profile messages.</li>
          <li>Inside-app description text, service tags, or upcoming festival special hours.</li>
          <li>Private Google Business Profile insights (map views, calls, direction taps).</li>
          <li>Verified business ownership status inside Google Business Profile.</li>
        </ul>
      </section>

      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          4. Scoring Changelog
        </h2>
        <div className="mt-3 space-y-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-slate-800 dark:border-emerald-900 dark:bg-emerald-950/35 dark:text-slate-200">
            <p className="font-bold text-slate-950 dark:text-slate-50">
              Version {SCORING_VERSION} (Current)
            </p>
            <p className="mt-1 leading-relaxed">
              Treats missing business status as unknown (N/A) instead of operational, bounds review
              recency against the evaluation timestamp (rejecting future dates), distinguishes
              nearby lookup failures from no matches or missing peer metrics, evaluates rating and
              review peer checks independently with sample sizes, notes when review samples are
              disabled by configuration, and centralizes all weights/thresholds in
              <code className="mx-1 rounded bg-white/80 px-1 py-0.5 text-xs dark:bg-slate-900">
                scoring-config.ts
              </code>
              .
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-700 dark:border-emerald-950 dark:bg-[#0c1412] dark:text-slate-300">
            <p className="font-bold text-slate-950 dark:text-slate-50">
              Version 1
            </p>
            <p className="mt-1 leading-relaxed">
              Introduced distance-ranked 1 km competitor sets, smooth linear rating interpolation,
              staged review targets (
              <code className="rounded bg-white/80 px-1 py-0.5 text-xs dark:bg-slate-900">
                10 → 25 → 50 → 100 → 200
              </code>
              ), zero-review complaint guard, N/A high-volume recency,{' '}
              <code className="rounded bg-white/80 px-1 py-0.5 text-xs dark:bg-slate-900">
                primaryTypeDisplayName
              </code>{' '}
              fallback for niche Indian shop categories, and excluded-section renormalization.
            </p>
          </div>
        </div>
      </section>
    </StaticPageShell>
  );
}
