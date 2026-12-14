'use client';

import { Check } from 'lucide-react';
import { useMemo, useSyncExternalStore } from 'react';
import { localizeAction, UI_COPY, type Lang } from '@/lib/content/i18n';
import { cn } from '@/lib/utils/cn';
import type { ActionItem } from '@/types';

interface ActionChecklistProps {
  placeId: string;
  actions: ActionItem[];
  lang: Lang;
}

const PROGRESS_EVENT = 'mapcheck-progress-change';

function subscribeProgress(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(PROGRESS_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(PROGRESS_EVENT, onStoreChange);
  };
}

function getServerProgressSnapshot(): string {
  return '{}';
}

export function ActionChecklist({ placeId, actions, lang }: ActionChecklistProps) {
  const copy = UI_COPY[lang];
  const storageKey = `mapcheck_done_${placeId}`;

  const rawSaved = useSyncExternalStore(
    subscribeProgress,
    () => {
      try {
        return window.localStorage.getItem(storageKey) || '{}';
      } catch {
        return '{}';
      }
    },
    getServerProgressSnapshot,
  );

  const completedIds = useMemo<Record<string, boolean>>(() => {
    try {
      const parsed = JSON.parse(rawSaved) as unknown;
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, boolean>;
      }
    } catch {
      // Ignore malformed storage entries
    }
    return {};
  }, [rawSaved]);

  const toggleActionDone = (id: string) => {
    const next = { ...completedIds, [id]: !completedIds[id] };
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  };

  const completedCount = actions.filter((a) => completedIds[a.id]).length;

  return (
    <section
      aria-labelledby="actions-heading"
      className="report-non-poster studio-card rounded-2xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2
            id="actions-heading"
            className="text-lg font-bold text-slate-950 dark:text-slate-50"
          >
            {copy.stepsTitle}
          </h2>
          <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">
            {copy.stepsSubtitle}
          </p>
        </div>
        {completedCount > 0 && (
          <span
            role="status" aria-live="polite"
            className="no-print rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-950 dark:bg-emerald-900/80 dark:text-emerald-100"
          >
            {copy.doneCount(completedCount, actions.length)}
          </span>
        )}
      </div>

      <ol className="mt-4 space-y-3">
        {actions.map((rawAction, index) => {
          const action = localizeAction(rawAction, lang);
          const isDone = Boolean(completedIds[action.id]);
          return (
            <li
              key={action.id}
              className={cn(
                'print-break-inside-avoid rounded-xl border p-4 transition-[background-color,border-color,opacity] duration-150 ease-out',
                isDone
                  ? 'border-emerald-200 bg-emerald-50/60 opacity-80 dark:border-emerald-800 dark:bg-emerald-950/35'
                  : 'border-slate-200 bg-slate-50/70 dark:border-emerald-950 dark:bg-[#0c1412]',
              )}
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white dark:bg-emerald-500 dark:text-emerald-950"
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3
                    className={cn(
                      'text-base font-bold',
                      isDone
                        ? 'line-through text-slate-600 dark:text-slate-400'
                        : 'text-slate-950 dark:text-slate-50',
                    )}
                  >
                    {action.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {action.whatToDo}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <strong>{copy.whyHelps}</strong> {action.whyItMatters}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 ring-1 ring-slate-200 dark:bg-[#101917] dark:text-slate-200 dark:ring-emerald-900/70">
                        {copy.effort[action.effort]}
                      </span>
                      <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:ring-emerald-800">
                        {copy.impact[action.impact]}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleActionDone(action.id)}
                      aria-pressed={isDone}
                      className={cn(
                        'no-print inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98]',
                        isDone
                          ? 'bg-emerald-800 text-white dark:bg-emerald-500 dark:text-emerald-950'
                          : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#101917] dark:text-slate-100 dark:hover:bg-emerald-950',
                      )}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {isDone ? copy.doneLabel : copy.markDone}
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
