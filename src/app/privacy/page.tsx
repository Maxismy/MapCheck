import type { Metadata } from 'next';
import { StaticPageShell } from '@/components/common/StaticPageShell';

export const metadata: Metadata = {
  title: 'Privacy Policy — MapCheck',
  description:
    'How MapCheck handles public Google Places data, local device storage, rate-limit IP hashing, and zero-account privacy.',
};

export default function PrivacyPage() {
  return (
    <StaticPageShell
      title="Privacy Policy"
      subtitle="Zero logins, zero shopkeeper databases, and transparent browser-only storage."
    >
      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          1. Not Affiliated With Google
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          MapCheck is an independent public visibility checkup tool and is{' '}
          <strong>not affiliated with, endorsed by, or sponsored by Google LLC</strong>. When live
          lookups are enabled, public business metadata is retrieved transiently using the{' '}
          <strong>Google Places API (New)</strong> in accordance with Google attribution
          requirements. Google Maps and Google Places are trademarks of Google LLC.
        </p>
      </section>

      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          2. What MapCheck Does Not Store
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <li>We do not require accounts, passwords, OTPs, or personal profiles.</li>
          <li>
            We do not store raw Google Maps listings, reviews, photos, or competitor datasets in any
            server database. Live API responses stay only in request memory while building your report.
          </li>
          <li>We never log shop names, phone numbers, pasted addresses, or raw IP addresses.</li>
        </ul>
      </section>

      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          3. What Is Saved Locally in Your Browser
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          All personal progress stays strictly on your own phone or computer and can be cleared
          anytime via browser site settings:
        </p>
        <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-emerald-950 dark:bg-[#0c1412]">
            <code className="font-mono text-xs font-bold text-emerald-900 dark:text-emerald-300">
              mapcheck_theme
            </code>{' '}
            — Saves your Light or Dark mode preference.
          </li>
          <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-emerald-950 dark:bg-[#0c1412]">
            <code className="font-mono text-xs font-bold text-emerald-900 dark:text-emerald-300">
              mapcheck_history_&lt;source&gt;_&lt;placeId&gt;
            </code>{' '}
            — Keeps up to 20 derived numeric scores (`before` / `after`) on-device so you can see
            progress over time.
          </li>
          <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-emerald-950 dark:bg-[#0c1412]">
            <code className="font-mono text-xs font-bold text-emerald-900 dark:text-emerald-300">
              mapcheck_done_&lt;source&gt;_&lt;placeId&gt;
            </code>{' '}
            — Remembers which action-plan steps you ticked as done.
          </li>
          <li className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-emerald-950 dark:bg-[#0c1412]">
            <code className="font-mono text-xs font-bold text-emerald-900 dark:text-emerald-300">
              mapcheck_last_report_v1
            </code>{' '}
            (session storage) — Preserves your open report during page refreshes or switching tabs
            on mobile until the tab closes.
          </li>
        </ul>
      </section>

      <section className="studio-card rounded-2xl p-6">
        <h2 className="text-lg font-bold text-slate-950 dark:text-slate-50">
          4. Server Logs & Rate-Limit IP Hashing
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          To prevent quota abuse, incoming requests are rate-limited using a short one-way{' '}
          <strong>HMAC-SHA256</strong> hash (`16` hex characters keyed by a private server secret)
          held only for the `60`-second burst window or `1`-hour live window. Operational JSON logs
          record only anonymous metadata (`requestId`, duration, mode, category bucket, numeric
          score band, and redacted error classes).
        </p>
      </section>
    </StaticPageShell>
  );
}
