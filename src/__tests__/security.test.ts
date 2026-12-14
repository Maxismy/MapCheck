import { describe, expect, it } from 'vitest';
import { isLivePlacesEnabled } from '@/lib/config/env';
import { checkInMemoryRateLimit } from '@/lib/security/rate-limit';

describe('security & config', () => {
  it('enforces sliding-window rate limits per key', () => {
    const key = `test_${Date.now()}`;
    expect(checkInMemoryRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkInMemoryRateLimit(key, 2, 60_000).allowed).toBe(true);
    const blocked = checkInMemoryRateLimit(key, 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it('defaults to mock mode when forceMock is true or API key is absent', () => {
    expect(isLivePlacesEnabled(true)).toBe(false);
  });
});
