'use client';

import { ArrowUpRight, Star } from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import type { Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { cn } from '@/lib/utils/cn';
import type { ScoreBand, SectionScore } from '@/types';

interface SamplePresetsProps {
  lang: Lang;
  loading: boolean;
  onSelectPreset: (url: string) => void;
}

interface SpecimenPreview {
  id: string;
  tabLabel: string;
  url: string;
  name: string;
  area: string;
  score: number;
  band: ScoreBand;
  rating: string;
  reviews: number;
  photos: number;
  bars: Array<{ id: SectionScore['id']; score: number }>;
}

const SPECIMENS: readonly SpecimenPreview[] = [
  {
    id: 'mock_demo-chai',
    tabLabel: 'Tea Stall',
    url: 'https://maps.app.goo.gl/demo-chai',
    name: 'Chai Sutta & Snacks Corner',
    area: 'Indiranagar, Bengaluru',
    score: 74,
    band: 'okay',
    rating: '4.1',
    reviews: 34,
    photos: 2,
    bars: [
      { id: 'profile', score: 86 },
      { id: 'photos', score: 50 },
      { id: 'reviews', score: 80 },
    ],
  },
  {
    id: 'mock_demo-kirana',
    tabLabel: 'Kirana',
    url: 'https://maps.app.goo.gl/demo-kirana',
    name: 'Sri Lakshmi Kirana & General Store',
    area: 'Kothrud, Pune',
    score: 42,
    band: 'needs_work',
    rating: '3.7',
    reviews: 9,
    photos: 0,
    bars: [
      { id: 'profile', score: 64 },
      { id: 'photos', score: 0 },
      { id: 'reviews', score: 45 },
    ],
  },
  {
    id: 'mock_demo-society',
    tabLabel: 'Society',
    url: 'https://maps.app.goo.gl/demo-society',
    name: 'Greenwood Residency Co-op Society',
    area: 'Thane West',
    score: 92,
    band: 'good',
    rating: '4.4',
    reviews: 58,
    photos: 6,
    bars: [
      { id: 'profile', score: 100 },
      { id: 'photos', score: 75 },
      { id: 'reviews', score: 91 },
    ],
  },
  {
    id: 'mock_demo-salon',
    tabLabel: 'Salon',
    url: 'https://maps.app.goo.gl/demo-salon',
    name: 'Royal Hair & Grooming Studio',
    area: 'Malviya Nagar, Jaipur',
    score: 100,
    band: 'good',
    rating: '4.7',
    reviews: 195,
    photos: 10,
    bars: [
      { id: 'profile', score: 100 },
      { id: 'photos', score: 100 },
      { id: 'reviews', score: 100 },
    ],
  },
];

function bandVisuals(band: ScoreBand) {
  if (band === 'good') {
    return {
      stroke: '#059669',
      pill: 'bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700/60',
      bar: 'bg-emerald-700 dark:bg-emerald-500',
    };
  }
  if (band === 'okay') {
    return {
      stroke: '#d97706',
      pill: 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700/60',
      bar: 'bg-amber-600 dark:bg-amber-400',
    };
  }
  return {
    stroke: '#e11d48',
    pill: 'bg-rose-50 text-rose-900 border-rose-200 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-700/60',
    bar: 'bg-rose-600 dark:bg-rose-500',
  };
}

export function SamplePresets({
  lang,
  loading,
  onSelectPreset,
}: SamplePresetsProps) {
  const { ui: copy } = useLocaleBundle(lang);
  const [activeId, setActiveId] = useState<string>(SPECIMENS[0].id);
  const current = SPECIMENS.find((s) => s.id === activeId) ?? SPECIMENS[0];
  const visuals = bandVisuals(current.band);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (current.score / 100) * circumference;

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % SPECIMENS.length;
    else if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + SPECIMENS.length) % SPECIMENS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = SPECIMENS.length - 1;
    else return;

    e.preventDefault();
    const nextItem = SPECIMENS[nextIndex];
    setActiveId(nextItem.id);
    const btn = document.getElementById(`specimen-tab-${nextItem.id}`);
    btn?.focus();
  }

  return (
    <aside
      aria-labelledby="specimen-heading"
      className="animate-studio-delay studio-card overflow-hidden rounded-2xl"
    >
      <div className="border-b border-slate-200/80 bg-slate-50/70 px-5 py-4 dark:border-emerald-950 dark:bg-[#0c1412]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="specimen-heading"
            className="text-sm font-bold text-slate-950 dark:text-slate-50"
          >
            {copy.samplesTitle}
          </h2>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {copy.samplesSubtitle}
          </span>
        </div>

        <div
          role="tablist"
          aria-label={copy.samplesTitle}
          className="mt-3 grid grid-cols-4 gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-emerald-900/70 dark:bg-[#101917]"
        >
          {SPECIMENS.map((item, index) => {
            const selected = item.id === current.id;
            return (
              <button
                key={item.id}
                id={`specimen-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="specimen-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={cn(
                  'min-h-[40px] rounded-lg px-2 py-1 text-xs font-semibold transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.98]',
                  selected
                    ? 'bg-slate-950 text-white shadow-2xs dark:bg-emerald-500 dark:text-emerald-950'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-emerald-950/70 dark:hover:text-white',
                )}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="specimen-tabpanel"
        role="tabpanel"
        aria-labelledby={`specimen-tab-${current.id}`}
        className="p-5 sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <span
              className={cn(
                'inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                visuals.pill,
              )}
            >
              {copy.verdicts[current.band]}
            </span>
            <h3 className="truncate text-lg font-bold text-slate-950 dark:text-slate-50">
              {current.name}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {current.area}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-medium text-slate-700 dark:text-slate-200">
              <span className="inline-flex items-center gap-1">
                <Star
                  className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                  aria-hidden="true"
                />
                <span className="tabular-nums font-bold text-slate-950 dark:text-white">
                  {current.rating}
                </span>
                <span className="tabular-nums text-slate-600 dark:text-slate-300">
                  ({current.reviews} {copy.reviewsWord})
                </span>
              </span>
              <span className="text-slate-400 dark:text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">
                {current.photos} {copy.photosWord}
              </span>
            </div>
          </div>

          <div
            className="relative flex h-20 w-20 shrink-0 items-center justify-center"
            role="img"
            aria-label={`${current.score} ${copy.outOf100}`}
          >
            <svg
              className="h-full w-full -rotate-90"
              viewBox="0 0 84 84"
              aria-hidden="true"
            >
              <circle
                cx="42"
                cy="42"
                r={radius}
                className="fill-white stroke-slate-200 dark:fill-[#101917] dark:stroke-emerald-950"
                strokeWidth="7"
              />
              <circle
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                stroke={visuals.stroke}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset,stroke] duration-300 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="tabular-nums text-xl font-extrabold leading-none text-slate-950 dark:text-white">
                {current.score}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-300">
                /100
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 dark:border-emerald-950">
          {current.bars.map((bar) => (
            <div key={bar.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {copy.sections[bar.id]}
                </span>
                <span className="tabular-nums font-bold text-slate-950 dark:text-white">
                  {bar.score}/100
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-emerald-950/70">
                <div
                  className={cn(
                    'h-full rounded-full transition-[width,background-color] duration-300 ease-out',
                    visuals.bar,
                  )}
                  style={{ width: `${bar.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => onSelectPreset(current.url)}
          className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-slate-950 hover:bg-slate-950 hover:text-white active:scale-[0.99] disabled:opacity-60 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:bg-emerald-500 dark:hover:text-emerald-950"
        >
          <span>{copy.checkButton}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
