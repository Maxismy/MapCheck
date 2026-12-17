import Link from 'next/link';
import { BrandLogo } from '@/components/common/BrandLogo';
import { GUIDES, type GuideSlug } from '@/lib/content/guides';
import { LANGUAGE_OPTIONS, toBcp47Lang, type Lang } from '@/lib/content/i18n-types';

export default async function GuidesIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: rawLang } = await searchParams;
  const lang: Lang = LANGUAGE_OPTIONS.some((o) => o.code === rawLang)
    ? (rawLang as Lang)
    : 'en';

  const slugs = Object.keys(GUIDES) as GuideSlug[];

  return (
    <main
      lang={toBcp47Lang(lang)}
      className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-10"
    >
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-emerald-950">
        <BrandLogo />
        <nav aria-label="Guide languages" className="flex flex-wrap gap-1.5">
          {LANGUAGE_OPTIONS.map((opt) => (
            <Link
              key={opt.code}
              href={`/guides?lang=${opt.code}`}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                lang === opt.code
                  ? 'bg-slate-950 text-white dark:bg-emerald-500 dark:text-emerald-950'
                  : 'border border-slate-200 bg-white text-slate-700 dark:border-emerald-900 dark:bg-[#101917] dark:text-slate-200'
              }`}
            >
              {opt.nativeLabel}
            </Link>
          ))}
        </nav>
      </header>

      <h1 className="display-heading text-2xl font-bold text-slate-950 dark:text-slate-50 sm:text-3xl">
        Free Google Maps Shopkeeper Guides
      </h1>
      <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
        Simple, step-by-step guides to improve your shop visibility in minutes.
      </p>

      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {slugs.map((slug) => {
          const guide = GUIDES[slug];
          return (
            <li key={slug}>
              <Link
                href={`/guides/${slug}?lang=${lang}`}
                className="studio-card block h-full rounded-2xl p-5 transition-[transform,border-color] duration-150 hover:border-emerald-700 dark:hover:border-emerald-500"
              >
                <h2 className="text-base font-bold text-slate-950 dark:text-slate-50">
                  {guide.title[lang]}
                </h2>
                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {guide.summary[lang]}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-950 dark:bg-emerald-500 dark:text-emerald-950"
        >
          Back to MapCheck Scanner
        </Link>
      </div>
    </main>
  );
}
