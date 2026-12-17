import type { Metadata } from 'next';
import { StaticPageShell } from '@/components/common/StaticPageShell';

export const metadata: Metadata = {
  title: 'Terms of Use — MapCheck',
  description:
    'Terms of use, independent status, Google attribution, and fair-use expectations for MapCheck.',
};

export default function TermsPage() {
  return (
    <StaticPageShell
      title="Terms of Use"
      subtitle="Simple, plain-language terms for using this free shopkeeper visibility checkup tool."
    >
      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          1. Independent Tool & Google Attribution
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          MapCheck is an independent educational and diagnostic tool built to help local shopkeepers
          and housing societies understand how their public map listing appears to customers.{' '}
          <strong>MapCheck is not affiliated with, endorsed by, or connected to Google LLC.</strong>{' '}
          Google Maps™ and Google Places API are trademarks of Google LLC.
        </p>
      </section>

      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          2. Diagnostic Guidance Only
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            Scores (`0–100`) and action checklists are deterministic heuristics based strictly on
            publicly visible listing fields and nearby distance-based comparisons.
          </li>
          <li>
            Google Maps rankings depend on searcher location, query intent, and proprietary ranking
            factors outside MapCheck’s control. Following suggested steps cannot guarantee a specific
            map position.
          </li>
          <li>
            Always verify shop name guidelines directly inside your official Google Business Profile
            account before renaming a listing.
          </li>
        </ul>
      </section>

      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          3. Free Tier & Fair Use
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          MapCheck is provided free of charge with no warranty (&quot;as is&quot;). Automated
          scraping, bulk programmatic polling, or attempts to bypass rate limits (`60/min` demo
          burst, `10/hr` live lookup) are prohibited so free API quota stays available for small
          businesses.
        </p>
      </section>
    </StaticPageShell>
  );
}
