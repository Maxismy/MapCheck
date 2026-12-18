import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getRuntimeConfig,
  isLivePlacesEnabled,
  isUpstashConfigured,
  parseAndValidateRuntimeEnv,
} from '@/lib/config/env';
import { logEvent } from '@/lib/observability/logger';
import { checkInMemoryRateLimit, checkRateLimit, hashClientIp } from '@/lib/security/rate-limit';

describe('security, logger & config', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('enforces sliding-window rate limits per key and resets after window expires', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-01T00:00:00Z'));

    const key = 'test_window_reset';
    const first = checkInMemoryRateLimit(key, 2, 10_000);
    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);

    const second = checkInMemoryRateLimit(key, 2, 10_000);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);

    const blocked = checkInMemoryRateLimit(key, 2, 10_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(10);

    vi.advanceTimersByTime(10_001);
    const afterReset = checkInMemoryRateLimit(key, 2, 10_000);
    expect(afterReset.allowed).toBe(true);
    expect(afterReset.remaining).toBe(1);
  });

  it('uses Upstash Redis when configured and enforces stricter fallback cap on Redis error', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://upstash.example.com');
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'secret-token');
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify([{ result: 3 }, { result: 1 }, { result: 42 }]), {
          status: 200,
        }),
      )
      .mockResolvedValue(new Response('error', { status: 500 }));
    vi.stubGlobal('fetch', fetchMock);

    const redisBlocked = await checkRateLimit('live:1.2.3.4', 2, 60_000);
    expect(redisBlocked.allowed).toBe(false);
    expect(redisBlocked.retryAfterSeconds).toBe(42);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Live fallback cap restricts strictly to 3 even if configured maxRequests was 10
    expect((await checkRateLimit('live:fallback_strict_ip', 10, 60_000)).allowed).toBe(true);
    expect((await checkRateLimit('live:fallback_strict_ip', 10, 60_000)).allowed).toBe(true);
    expect((await checkRateLimit('live:fallback_strict_ip', 10, 60_000)).allowed).toBe(true);
    expect((await checkRateLimit('live:fallback_strict_ip', 10, 60_000)).allowed).toBe(false);
    expect(warnSpy).toHaveBeenCalled();
  });

  it('validates runtime env with zod and hashes client IPs before rate-limit tracking', () => {
    vi.stubEnv('USE_MOCK_DATA', 'false');
    vi.stubEnv('GOOGLE_PLACES_API_KEY', 'short');
    expect(() => parseAndValidateRuntimeEnv()).toThrow();
    expect(isLivePlacesEnabled(false)).toBe(false);

    vi.stubEnv('USE_MOCK_DATA', 'true');
    vi.stubEnv('GOOGLE_PLACES_API_KEY', 'AIzaFakeKey12345678901234');
    expect(isLivePlacesEnabled(false)).toBe(false);
    expect(isUpstashConfigured()).toBe(false);

    vi.stubEnv('USE_MOCK_DATA', 'false');
    expect(parseAndValidateRuntimeEnv().useMockDataFlag).toBe(false);
    expect(isLivePlacesEnabled(false)).toBe(true);
    expect(isLivePlacesEnabled(true)).toBe(false);
    expect(getRuntimeConfig().useMockDataFlag).toBe(false);

    const hashed = hashClientIp('203.0.113.42');
    expect(hashed).toHaveLength(16);
    expect(hashed).not.toContain('203.0.113.42');
    expect(hashed).toBe(hashClientIp('203.0.113.42'));

    // Key separation: changing unrelated API tokens must NOT change the HMAC key
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'upstash-token-rotated');
    vi.stubEnv('GOOGLE_PLACES_API_KEY', 'AIzaAnotherRotatedKey12345');
    expect(hashClientIp('203.0.113.42')).toBe(hashed);

    // Distributed Upstash rate limiting requires a dedicated 32+ char RATE_LIMIT_SECRET
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://upstash.example.com');
    expect(() => parseAndValidateRuntimeEnv()).toThrow();

    vi.stubEnv('RATE_LIMIT_SECRET', '0123456789abcdef0123456789abcdef');
    vi.stubEnv('MAX_DAILY_LIVE_SCANS', '25');
    const parsedCfg = parseAndValidateRuntimeEnv();
    expect(parsedCfg.rateLimitSecretConfigured).toBe(true);
    expect(parsedCfg.maxDailyLiveScans).toBe(25);
    expect(hashClientIp('203.0.113.42')).not.toBe(hashed);

    vi.stubEnv('MAX_DAILY_LIVE_SCANS', '0');
    expect(() => parseAndValidateRuntimeEnv()).toThrow();
  });

  it('redacts sensitive credential fields from structured JSON logs', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    logEvent('error', 'audit_test_event', {
      requestId: 'req-1',
      apiKey: 'secret-value-1',
      accessToken: 'secret-value-2',
      authorization: 'Bearer abc',
      clientSecret: 'xyz',
      password: 'pw',
      nested: {
        header: 'Bearer nested-jwt-token',
        note: 'failed request ?key=AIzaFakeNestedSecret123456789',
      },
    });

    expect(errorSpy).toHaveBeenCalledTimes(1);
    const logged = JSON.parse(String(errorSpy.mock.calls[0][0])) as {
      requestId: string;
      apiKey: string;
      accessToken: string;
      authorization: string;
      clientSecret: string;
      password: string;
      nested: { header: string; note: string };
    };
    expect(logged.requestId).toBe('req-1');
    expect(logged.apiKey).toBe('[REDACTED]');
    expect(logged.accessToken).toBe('[REDACTED]');
    expect(logged.authorization).toBe('[REDACTED]');
    expect(logged.clientSecret).toBe('[REDACTED]');
    expect(logged.password).toBe('[REDACTED]');
    expect(logged.nested.header).toBe('Bearer [REDACTED]');
    expect(logged.nested.note).toBe('failed request ?key=[REDACTED]');
  });
});
