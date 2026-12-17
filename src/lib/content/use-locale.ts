'use client';

import { useEffect, useSyncExternalStore } from 'react';
import {
  getLoadedLocale,
  getLocaleServerSnapshot,
  loadLocale,
  subscribeLocaleCache,
  type Lang,
  type LocaleBundle,
} from './i18n';

/**
 * Dynamically imports only the active regional locale chunk on the client,
 * falling back to English cleanly during SSR and first paint.
 */
export function useLocaleBundle(lang: Lang): LocaleBundle {
  const bundle = useSyncExternalStore(
    subscribeLocaleCache,
    () => getLoadedLocale(lang),
    getLocaleServerSnapshot,
  );

  useEffect(() => {
    void loadLocale(lang);
  }, [lang]);

  return bundle;
}
