const VERSION_ENVELOPE = 1;
const MAX_HISTORY_ENTRIES = 20;
const HISTORY_PREFIX = 'mapcheck_history_';

interface VersionedValue<T> {
  v: number;
  data: T;
  updatedAt?: number;
}

export function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<VersionedValue<T>> | T;
    if (
      parsed &&
      typeof parsed === 'object' &&
      'v' in parsed &&
      'data' in parsed &&
      parsed.v === VERSION_ENVELOPE
    ) {
      return (parsed as VersionedValue<T>).data;
    }
    // Support pre-version plain values cleanly during upgrades
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function safeSet(key: string, value: unknown): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const envelope: VersionedValue<unknown> = {
      v: VERSION_ENVELOPE,
      data: value,
      updatedAt: Date.now(),
    };
    window.localStorage.setItem(key, JSON.stringify(envelope));
    return true;
  } catch {
    return false;
  }
}

export interface ScoreHistoryEntry {
  currentScore: number;
  prevScore?: number;
  prevCheckedAt?: number;
  checkedAt: number;
}

/**
 * Stores a bounded (max 20) derived score snapshot history on-device,
 * pruning oldest entries so browser storage stays tiny.
 * Preserves the prior distinct score across rerenders, reloads, and unchanged repeat scans.
 */
export function saveBoundedScoreHistory(
  dataSource: string,
  placeId: string,
  score: number,
  checkedAtMs = Date.now(),
): ScoreHistoryEntry | null {
  if (typeof window === 'undefined') return null;

  const validCheckedAt = Number.isFinite(checkedAtMs) ? checkedAtMs : Date.now();
  const targetKey = `${HISTORY_PREFIX}${dataSource}_${placeId}`;
  const existing = safeGet<ScoreHistoryEntry | null>(targetKey, null);

  let next: ScoreHistoryEntry;
  if (!existing) {
    next = { currentScore: score, checkedAt: validCheckedAt };
  } else if (validCheckedAt <= existing.checkedAt) {
    // Same report or older snapshot (e.g. rerender or session reload) — leave history intact
    return existing;
  } else if (existing.currentScore !== score) {
    next = {
      prevScore: existing.currentScore,
      prevCheckedAt: existing.checkedAt,
      currentScore: score,
      checkedAt: validCheckedAt,
    };
  } else {
    // Genuinely newer scan with the same score — update checkedAt while preserving prevScore
    next = {
      ...(existing.prevScore !== undefined ? { prevScore: existing.prevScore } : {}),
      ...(existing.prevCheckedAt !== undefined
        ? { prevCheckedAt: existing.prevCheckedAt }
        : {}),
      currentScore: score,
      checkedAt: validCheckedAt,
    };
  }

  if (!safeSet(targetKey, next)) {
    return existing ?? next;
  }

  // Enforce cap across mapcheck_history_* entries by evicting oldest checkedAt
  try {
    const historyItems: Array<{ key: string; checkedAt: number }> = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (!k || !k.startsWith(HISTORY_PREFIX)) continue;
      const val = safeGet<ScoreHistoryEntry | null>(k, null);
      historyItems.push({ key: k, checkedAt: val?.checkedAt ?? 0 });
    }

    if (historyItems.length > MAX_HISTORY_ENTRIES) {
      historyItems.sort((a, b) => a.checkedAt - b.checkedAt);
      const excess = historyItems.length - MAX_HISTORY_ENTRIES;
      for (let i = 0; i < excess; i++) {
        if (historyItems[i].key !== targetKey) {
          window.localStorage.removeItem(historyItems[i].key);
        }
      }
    }
  } catch {
    // Ignore enumeration errors
  }

  return next;
}

export function safeSessionGet<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<VersionedValue<T>>;
    if (parsed && typeof parsed === 'object' && 'v' in parsed && 'data' in parsed) {
      return parsed.data as T;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function safeSessionSet(key: string, value: unknown): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const envelope: VersionedValue<unknown> = {
      v: VERSION_ENVELOPE,
      data: value,
      updatedAt: Date.now(),
    };
    window.sessionStorage.setItem(key, JSON.stringify(envelope));
    return true;
  } catch {
    return false;
  }
}
