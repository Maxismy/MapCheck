'use client';

import { useEffect } from 'react';

/**
 * Registers the lightweight WebAPK Service Worker in supporting browsers
 * so Android Chrome installs MapCheck with full share_target OS integration.
 */
export function PwaRegister() {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('serviceWorker' in navigator)
    ) {
      return;
    }

    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .catch(() => {
        // Non-fatal in unsupported/restricted contexts
      });
  }, []);

  return null;
}
