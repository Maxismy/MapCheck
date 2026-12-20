'use client';

import {
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  ListChecks,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { ACTION_TO_GUIDE } from '@/lib/content/guides';
import { formatActionWithBundle, type Lang } from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { safeGet, safeSet } from '@/lib/storage/safe-storage';
import {
  buildGoogleCalendarReminderUrl,
  buildRecheckIcsContent,
} from '@/lib/utils/calendar';
import { cn } from '@/lib/utils/cn';
import type { ActionItem, DataSourceMode } from '@/types';
import { buildHelperWhatsAppUrl, type HelperStepPayload } from './theme';

interface ActionChecklistProps {
  dataSource: DataSourceMode;
  placeId: string;
  shopName: string;
  overallScore: number;
  generatedAt: string;
  mapsUrl: string;
  actions: ActionItem[];
  lang: Lang;
}

const PROGRESS_EVENT = 'mapcheck-progress-change';
const noopSubscribe = () => () => {};
const getOriginClient = () => window.location.origin;
const getOriginServer = () => '';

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

export function ActionChecklist({
  dataSource,
  placeId,
  shopName,
  overallScore,
  generatedAt,
  mapsUrl,
  actions,
  lang,
}: ActionChecklistProps) {
  const bundle = useLocaleBundle(lang);
  const copy = bundle.ui;
  const storageKey = `mapcheck_done_${dataSource}_${placeId}`;
  const appOrigin = useSyncExternalStore(
    noopSubscribe,
    getOriginClient,
    getOriginServer,
  );

  const rawSaved = useSyncExternalStore(
    subscribeProgress,
    () => {
      try {
        return window.localStorage.getItem(storageKey) || '';
      } catch {
        return '';
      }
    },
    getServerProgressSnapshot,
  );

  const completedIds = useMemo<Record<string, boolean>>(() => {
    if (!rawSaved) return {};
    return safeGet<Record<string, boolean>>(storageKey, {});
  }, [rawSaved, storageKey]);

  const [fallbackCompleted, setFallbackCompleted] = useState<
    Record<string, boolean>
  >({});
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [fixItMode, setFixItMode] = useState(false);
  const [stepCursor, setStepCursor] = useState(0);

  const effectiveCompleted = useMemo<Record<string, boolean>>(
    () => ({ ...completedIds, ...fallbackCompleted }),
    [completedIds, fallbackCompleted],
  );

  const setActionDoneState = (id: string, done: boolean) => {
    const next = { ...effectiveCompleted, [id]: done };
    setFallbackCompleted(next);
    if (safeSet(storageKey, next)) {
      setStorageWarning(null);
      window.dispatchEvent(new Event(PROGRESS_EVENT));
    } else {
      setStorageWarning(
        'Browser storage is blocked or full — progress is kept for this session only.',
      );
    }
  };

  const toggleActionDone = (id: string) => {
    setActionDoneState(id, !effectiveCompleted[id]);
  };

  const formattedActions = useMemo(
    () => actions.map((raw) => formatActionWithBundle(raw, bundle, lang)),
    [actions, bundle, lang],
  );

  const completedCount = formattedActions.filter(
    (a) => effectiveCompleted[a.id],
  ).length;
  const pendingSteps: HelperStepPayload[] = useMemo(() => {
    const remaining = formattedActions.filter(
      (a) => !effectiveCompleted[a.id],
    );
    const sourceList = remaining.length > 0 ? remaining : formattedActions;
    return sourceList.map((a) => ({
      title: a.title,
      whatToDo: a.whatToDo,
      guidePath: ACTION_TO_GUIDE[a.id]
        ? `/guides/${ACTION_TO_GUIDE[a.id]}?lang=${lang}`
        : undefined,
    }));
  }, [formattedActions, effectiveCompleted, lang]);

  const helperWhatsAppUrl = useMemo(
    () =>
      buildHelperWhatsAppUrl({
        shopName,
        steps: pendingSteps,
        mapsUrl,
        lang,
        appOrigin,
      }),
    [shopName, pendingSteps, mapsUrl, lang, appOrigin],
  );

  const parsedGeneratedMs = Date.parse(generatedAt);
  const reminderBaseMs = Number.isFinite(parsedGeneratedMs) ? parsedGeneratedMs : 0;
  const returnUrl = appOrigin ? `${appOrigin}/` : 'https://mapcheck.app';
  const googleCalendarUrl = useMemo(
    () =>
      buildGoogleCalendarReminderUrl({
        shopName,
        score: overallScore,
        returnUrl,
        nowMs: reminderBaseMs,
      }),
    [shopName, overallScore, returnUrl, reminderBaseMs],
  );

  const handleDownloadIcs = () => {
    const ics = buildRecheckIcsContent({
      shopName,
      score: overallScore,
      returnUrl,
      nowMs: Date.now(),
    });
    try {
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'mapcheck-30-day-recheck.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // Ignore download errors in headless/restricted browsers
    }
  };

  const enterFixItMode = () => {
    const firstPending = formattedActions.findIndex(
      (a) => !effectiveCompleted[a.id],
    );
    setStepCursor(firstPending >= 0 ? firstPending : 0);
    setFixItMode(true);
  };

  const safeIndex =
    formattedActions.length > 0
      ? Math.min(Math.max(stepCursor, 0), formattedActions.length - 1)
      : 0;
  const activeAction = formattedActions[safeIndex];
  const allComplete =
    formattedActions.length > 0 && completedCount === formattedActions.length;

  const advanceNextStep = (afterMarkingId?: string) => {
    if (formattedActions.length <= 1) return;
    const isMarkedDone = (id: string) =>
      id === afterMarkingId ? true : Boolean(effectiveCompleted[id]);

    for (let offset = 1; offset < formattedActions.length; offset++) {
      const candidateIdx = (safeIndex + offset) % formattedActions.length;
      if (!isMarkedDone(formattedActions[candidateIdx].id)) {
        setStepCursor(candidateIdx);
        return;
      }
    }
    setStepCursor((safeIndex + 1) % formattedActions.length);
  };

  return (
    <section
      aria-labelledby="actions-heading"
      className="report-non-poster studio-card rounded-2xl p-5 sm:p-6"
    >
      {storageWarning && (
        <p
          role="status"
          className="mb-3 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
        >
          {storageWarning}
        </p>
      )}
      <div className="flex flex-wrap items-start justify-between gap-3">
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

        {formattedActions.length > 0 && (
          <span
            role="status"
            aria-live="polite"
            className={cn(
              'no-print rounded-full px-3 py-1 text-xs font-bold',
              completedCount > 0
                ? 'bg-emerald-100 text-emerald-950 dark:bg-emerald-900/80 dark:text-emerald-100'
                : 'bg-slate-100 text-slate-800 dark:bg-emerald-950/70 dark:text-slate-200',
            )}
          >
            {copy.doneCount(completedCount, formattedActions.length)}
          </span>
        )}
      </div>

      {/* Mode Switch + Send Steps to Helper Bar */}
      {formattedActions.length > 0 && (
        <div className="no-print mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => (fixItMode ? setFixItMode(false) : enterFixItMode())}
            aria-pressed={fixItMode}
            className={cn(
              'inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.98]',
              fixItMode
                ? 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100'
                : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400',
            )}
          >
            {fixItMode ? (
              <>
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                {copy.fixItExitBtn}
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {copy.fixItStartBtn}
              </>
            )}
          </button>

          <a
            href={helperWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-950 transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-100 active:scale-[0.98] dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-100 dark:hover:bg-emerald-950"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {copy.helperSendBtn}
          </a>
        </div>
      )}

      {/* Guided 1-Fix-Per-Screen View */}
      {fixItMode && activeAction ? (
        allComplete ? (
          <div className="mt-4 rounded-2xl border border-emerald-300 bg-emerald-50/80 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/50">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-emerald-700 dark:text-emerald-300"
              aria-hidden="true"
            />
            <h3 className="mt-3 text-lg font-bold text-slate-950 dark:text-slate-50">
              {copy.fixItAllDoneTitle}
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {copy.fixItAllDoneBody}
            </p>
            <button
              type="button"
              onClick={() => setFixItMode(false)}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100"
            >
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              {copy.fixItExitBtn}
            </button>
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border-2 border-emerald-700/30 bg-slate-50/80 p-5 dark:border-emerald-700/60 dark:bg-[#0c1412]">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-emerald-900 dark:text-emerald-300">
              <span>{copy.fixItStepOf(safeIndex + 1, formattedActions.length)}</span>
              <span>
                {activeAction.kind === 'finding'
                  ? copy.actionKindFinding
                  : copy.actionKindTip}
              </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-emerald-950">
              <div
                className="h-full rounded-full bg-emerald-700 transition-[width] duration-200 dark:bg-emerald-400"
                style={{
                  width: `${Math.round(((safeIndex + 1) / formattedActions.length) * 100)}%`,
                }}
              />
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-950 dark:text-slate-50">
              {activeAction.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {activeAction.whatToDo}
            </p>
            <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
              <strong>{copy.whyHelps}</strong> {activeAction.whyItMatters}
            </p>

            {ACTION_TO_GUIDE[activeAction.id] && (
              <div className="mt-3">
                <Link
                  href={`/guides/${ACTION_TO_GUIDE[activeAction.id]}?lang=${lang}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-emerald-900 underline decoration-emerald-700/50 underline-offset-2 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {copy.guideLinkLabel}
                </Link>
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setActionDoneState(activeAction.id, true);
                  advanceNextStep(activeAction.id);
                }}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.98] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {copy.fixItDoneNextBtn}
              </button>
              <button
                type="button"
                onClick={() => advanceNextStep()}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-[background-color,transform] duration-150 ease-out hover:bg-slate-100 active:scale-[0.98] dark:border-emerald-800 dark:bg-[#101917] dark:text-slate-100 dark:hover:bg-emerald-950"
              >
                {copy.fixItSkipBtn}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )
      ) : (
        <ol className="mt-4 space-y-3">
          {formattedActions.map((action, index) => {
            const isDone = Boolean(effectiveCompleted[action.id]);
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

                    {ACTION_TO_GUIDE[action.id] && (
                      <div className="no-print mt-2">
                        <Link
                          href={`/guides/${ACTION_TO_GUIDE[action.id]}?lang=${lang}`}
                          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-bold text-emerald-900 underline decoration-emerald-700/50 underline-offset-2 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-emerald-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          {copy.guideLinkLabel}
                        </Link>
                      </div>
                    )}

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-2">
                        <span
                          className={cn(
                            'rounded-lg px-2.5 py-1 text-xs font-semibold ring-1',
                            action.kind === 'finding'
                              ? 'bg-amber-50 text-amber-950 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:ring-amber-800'
                              : 'bg-sky-50 text-sky-950 ring-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:ring-sky-800',
                          )}
                        >
                          {action.kind === 'finding'
                            ? copy.actionKindFinding
                            : copy.actionKindTip}
                        </span>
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
      )}

      {/* 30-Day Re-Check Calendar Reminder */}
      <div className="no-print mt-5 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-emerald-950 dark:bg-[#0c1412]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-slate-950 dark:text-slate-50">
              {copy.reminderTitle}
            </p>
            <p className="mt-0.5 text-xs text-slate-700 dark:text-slate-300">
              {copy.reminderSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-900 ring-1 ring-slate-300 hover:bg-slate-100 dark:bg-[#101917] dark:text-slate-100 dark:ring-emerald-800 dark:hover:bg-emerald-950"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-emerald-800 dark:text-emerald-400" aria-hidden="true" />
              {copy.reminderGoogleCalBtn}
            </a>
            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-slate-900 ring-1 ring-slate-300 hover:bg-slate-100 dark:bg-[#101917] dark:text-slate-100 dark:ring-emerald-800 dark:hover:bg-emerald-950"
            >
              <Download className="h-3.5 w-3.5 text-emerald-800 dark:text-emerald-400" aria-hidden="true" />
              {copy.reminderIcsBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
