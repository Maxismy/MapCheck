import { getRuntimeConfig, isUpstashConfigured } from '../config/env';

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
 * Memory-bounded sliding-window rate limiter for local/single-instance use.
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
      return checkInMemoryRateLimit(key, maxRequests, windowMs);
    }

    const payload = (await res.json()) as Array<{ result?: number }>;
    const count = Number(payload?.[0]?.result ?? 1);
    const ttl = Math.max(1, Number(payload?.[2]?.result ?? windowSeconds));

    return {
      allowed: count <= maxRequests,
      remaining: Math.max(0, maxRequests - count),
      retryAfterSeconds: count > maxRequests ? ttl : 0,
    };
  } catch {
    return checkInMemoryRateLimit(key, maxRequests, windowMs);
  }
}
