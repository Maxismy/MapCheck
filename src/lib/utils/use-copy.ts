'use client';

import { useCallback, useState } from 'react';

export interface CopyState<K extends string> {
  copiedKey: K | null;
  failedKey: K | null;
  failedText: string | null;
  copyText: (key: K, text: string) => Promise<boolean>;
  clearError: () => void;
}

/**
 * Copies text via the async Clipboard API and exposes a selectable text fallback
 * whenever clipboard access is unavailable or denied by the browser.
 */
export function useCopyWithFallback<K extends string>(): CopyState<K> {
  const [copiedKey, setCopiedKey] = useState<K | null>(null);
  const [failedKey, setFailedKey] = useState<K | null>(null);
  const [failedText, setFailedText] = useState<string | null>(null);

  const copyText = useCallback(async (key: K, text: string): Promise<boolean> => {
    try {
      if (
        typeof navigator === 'undefined' ||
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== 'function'
      ) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(text);
      setFailedKey(null);
      setFailedText(null);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
      return true;
    } catch {
      setCopiedKey(null);
      setFailedKey(key);
      setFailedText(text);
      return false;
    }
  }, []);

  const clearError = useCallback(() => {
    setFailedKey(null);
    setFailedText(null);
  }, []);

  return { copiedKey, failedKey, failedText, copyText, clearError };
}
