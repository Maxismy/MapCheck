import { ArrowLeft, CheckCircle2, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BrandLogo } from '@/components/common/BrandLogo';
import { GUIDES, type GuideSlug } from '@/lib/content/guides';
import { LANGUAGE_OPTIONS, toBcp47Lang, type Lang } from '@/lib/content/i18n-types';

export function generateStaticParams() {
  return (Object.keys(GUIDES) as GuideSlug[]).map((slug) => ({ slug }));
}

export default async function GuideDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { slug } = await params;
  const { lang: rawLang } = await searchParams;

  if (!(slug in GUIDES)) {
    notFound();
  }

  const lang: Lang = LANGUAGE_OPTIONS.some((o) => o.code === rawLang)
    ? (rawLang as Lang)
    : 'en';
  const guide = GUIDES[slug as GuideSlug];

  return (
    <main
      lang={toBcp47Lang(lang)}
      className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10"
    >
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-emerald-950">
        <BrandLogo />
        <nav aria-label="Guide languages" className="flex flex-wrap gap-1.5">
          {LANGUAGE_OPTIONS.map((opt) => (
            <Link
              key={opt.code}
              href={`/guides/${slug}?lang=${opt.code}`}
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

      <article className="studio-card rounded-2xl p-6 sm:p-8">
        <Link
          href={`/guides?lang=${lang}`}
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-emerald-900 hover:underline dark:text-emerald-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Guides
        </Link>

        <h1 className="display-heading mt-3 text-2xl font-bold text-slate-950 dark:text-slate-50 sm:text-3xl">
          {guide.title[lang]}
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {guide.summary[lang]}
        </p>

        <ol className="mt-6 space-y-3">
          {guide.steps[lang].map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 dark:border-emerald-950 dark:bg-[#0c1412] dark:text-slate-100"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>
                <strong className="mr-1.5">{idx + 1}.</strong>
                {step}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100">
          <Lightbulb
            className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300"
            aria-hidden="true"
          />
          <p>{guide.tip[lang]}</p>
        </div>

        <div className="mt-6 pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-950 dark:bg-emerald-500 dark:text-emerald-950"
          >
            Back to MapCheck Scanner
          </Link>
        </div>
      </article>
    </main>
  );
}
