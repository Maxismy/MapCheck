import crypto from 'node:crypto';
import { logEvent } from '@/lib/observability/logger';
import { getRuntimeConfig, isUpstashConfigured } from '../config/env';

const EPHEMERAL_HMAC_SECRET = crypto.randomBytes(32).toString('hex');
let warnedMissingSecret = false;

function getRateLimitHmacSecret(): string {
  const configured = process.env.RATE_LIMIT_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }

  if (!warnedMissingSecret && isUpstashConfigured()) {
    warnedMissingSecret = true;
    logEvent('warn', 'rate_limit_secret_missing', {
      note: 'Set dedicated RATE_LIMIT_SECRET (32+ chars) so multi-instance Upstash hashes stay consistent.',
    });
  }

  return EPHEMERAL_HMAC_SECRET;
}

export function isRateLimitSecretConfigured(): boolean {
  const configured = process.env.RATE_LIMIT_SECRET?.trim();
  return Boolean(configured && configured.length >= 16);
}

export function hashClientIp(rawIp: string): string {
  return crypto
    .createHmac('sha256', getRateLimitHmacSecret())
    .update(rawIp.trim() || 'unknown')
    .digest('hex')
    .slice(0, 16);
}

interface WindowEntry {
  count: number;
  resetAt: number;
}

const MAX_TRACKED_KEYS = 5000;
const ipBuckets = new Map<string, WindowEntry>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

function pruneExpiredBuckets(now: number): void {
  for (const [key, entry] of ipBuckets.entries()) {
    if (now >= entry.resetAt) {
      ipBuckets.delete(key);
    }
  }
}

/**
 * Memory-bounded fixed-window rate limiter for local/single-instance fallback use.
 */
export function checkInMemoryRateLimit(
  key: string,
  maxRequests = 12,
  windowMs = 60 * 60 * 1000,
): RateLimitResult {
  const now = Date.now();

  if (ipBuckets.size >= MAX_TRACKED_KEYS) {
    pruneExpiredBuckets(now);
    if (ipBuckets.size >= MAX_TRACKED_KEYS) {
      const oldestKey = ipBuckets.keys().next().value;
      if (oldestKey !== undefined) {
        ipBuckets.delete(oldestKey);
      }
    }
  }

  const existing = ipBuckets.get(key);

  if (!existing || now >= existing.resetAt) {
    ipBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: maxRequests - 1,
      retryAfterSeconds: 0,
    };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSeconds: 0,
  };
}

/**
 * Uses Upstash Redis REST (free tier) when configured for serverless multi-instance safety,
 * and falls back cleanly to the bounded in-memory limiter when unconfigured.
 */
export async function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  fallbackMaxRequests?: number,
): Promise<RateLimitResult> {
  if (!isUpstashConfigured()) {
    return checkInMemoryRateLimit(key, maxRequests, windowMs);
  }

  const { upstashRedisRestUrl, upstashRedisRestToken } = getRuntimeConfig();
  if (!upstashRedisRestUrl || !upstashRedisRestToken) {
    return checkInMemoryRateLimit(key, maxRequests, windowMs);
  }

  const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));
  const redisKey = `rl:${key}`;
  const strictFallbackCap =
    fallbackMaxRequests ?? (key.startsWith('live:') ? 3 : maxRequests);

  try {
    const res = await fetch(`${upstashRedisRestUrl}/pipeline`, {
      method: 'POST',
      signal: AbortSignal.timeout(2000),
      headers: {
        Authorization: `Bearer ${upstashRedisRestToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', redisKey],
        ['EXPIRE', redisKey, windowSeconds, 'NX'],
        ['TTL', redisKey],
      ]),
    });

    if (!res.ok) {
      logEvent('warn', 'upstash_rate_limit_fallback', {
        status: res.status,
        keyPrefix: key.split(':')[0],
        fallbackCap: strictFallbackCap,
      });
      return checkInMemoryRateLimit(key, strictFallbackCap, windowMs);
    }

    const payload = (await res.json()) as Array<{ result?: number }>;
    const count = Number(payload?.[0]?.result ?? 1);
    const ttl = Math.max(1, Number(payload?.[2]?.result ?? windowSeconds));

    return {
      allowed: count <= maxRequests,
      remaining: Math.max(0, maxRequests - count),
      retryAfterSeconds: count > maxRequests ? ttl : 0,
    };
  } catch (err) {
    logEvent('warn', 'upstash_rate_limit_fallback', {
      reason: err instanceof Error ? err.name : 'unknown',
      keyPrefix: key.split(':')[0],
      fallbackCap: strictFallbackCap,
    });
    return checkInMemoryRateLimit(key, strictFallbackCap, windowMs);
  }
}

/**
 * Global circuit-breaker capping total live Google Places lookups per UTC day across all IPs,
 * keeping monthly usage strictly inside Google's 1,000-call free tier ($0).
 */
export async function checkGlobalDailyLiveQuota(
  maxPerDay: number,
  nowMs = Date.now(),
): Promise<RateLimitResult> {
  const utcDay = new Date(nowMs).toISOString().slice(0, 10);
  const windowMs = 24 * 60 * 60 * 1000;
  return checkRateLimit(
    `global_live_day:${utcDay}`,
    maxPerDay,
    windowMs,
    Math.min(maxPerDay, 5),
  );
}

/**
 * Best-effort anonymous counter increment for privacy-safe aggregate metrics (no PII).
 * Writes to Upstash Redis with bounded TTL when configured and silently skips if offline.
 */
export async function recordAnonymousCounter(
  key: string,
  ttlSeconds = 30 * 24 * 60 * 60,
): Promise<void> {
  if (!isUpstashConfigured()) return;

  const { upstashRedisRestUrl, upstashRedisRestToken } = getRuntimeConfig();
  if (!upstashRedisRestUrl || !upstashRedisRestToken) return;

  const redisKey = `cnt:${key}`;
  try {
    await fetch(`${upstashRedisRestUrl}/pipeline`, {
      method: 'POST',
      signal: AbortSignal.timeout(1500),
      headers: {
        Authorization: `Bearer ${upstashRedisRestToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', redisKey],
        ['EXPIRE', redisKey, ttlSeconds, 'NX'],
      ]),
    });
  } catch {
    // Non-critical telemetry increment; never interrupt user requests
  }
}
