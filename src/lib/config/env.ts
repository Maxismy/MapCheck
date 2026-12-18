import { z } from 'zod';

export interface AppRuntimeConfig {
  nodeEnv: string;
  useMockDataFlag: boolean;
  googlePlacesApiKey?: string;
  upstashRedisRestUrl?: string;
  upstashRedisRestToken?: string;
  rateLimitSecretConfigured: boolean;
  maxDailyLiveScans?: number;
}

const RuntimeEnvSchema = z
  .object({
    NODE_ENV: z.string().optional(),
    USE_MOCK_DATA: z
      .string()
      .optional()
      .transform((val) => (val === 'false' ? 'false' : 'true'))
      .pipe(z.enum(['true', 'false'])),
    GOOGLE_PLACES_API_KEY: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    UPSTASH_REDIS_REST_URL: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    UPSTASH_REDIS_REST_TOKEN: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    RATE_LIMIT_SECRET: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
    MAX_DAILY_LIVE_SCANS: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v && v.length > 0 ? Number(v) : undefined))
      .refine(
        (n) => n === undefined || (Number.isInteger(n) && n >= 1 && n <= 10000),
        'MAX_DAILY_LIVE_SCANS must be an integer between 1 and 10000.',
      ),
  })
  .refine(
    (e) =>
      e.USE_MOCK_DATA === 'true' ||
      (typeof e.GOOGLE_PLACES_API_KEY === 'string' && e.GOOGLE_PLACES_API_KEY.length >= 20),
    'Live mode (USE_MOCK_DATA=false) requires a valid GOOGLE_PLACES_API_KEY (>= 20 chars).',
  )
  .refine(
    (e) =>
      !(e.UPSTASH_REDIS_REST_URL && e.UPSTASH_REDIS_REST_TOKEN) ||
      (typeof e.RATE_LIMIT_SECRET === 'string' && e.RATE_LIMIT_SECRET.length >= 32),
    'Distributed Upstash rate limiting requires a dedicated RATE_LIMIT_SECRET (>= 32 chars).',
  );

export function parseAndValidateRuntimeEnv(): AppRuntimeConfig {
  const parsed = RuntimeEnvSchema.parse({
    NODE_ENV: process.env.NODE_ENV,
    USE_MOCK_DATA: process.env.USE_MOCK_DATA,
    GOOGLE_PLACES_API_KEY: process.env.GOOGLE_PLACES_API_KEY,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
    RATE_LIMIT_SECRET: process.env.RATE_LIMIT_SECRET,
    MAX_DAILY_LIVE_SCANS: process.env.MAX_DAILY_LIVE_SCANS,
  });

  return {
    nodeEnv: parsed.NODE_ENV || 'development',
    useMockDataFlag: parsed.USE_MOCK_DATA !== 'false',
    googlePlacesApiKey: parsed.GOOGLE_PLACES_API_KEY,
    upstashRedisRestUrl: parsed.UPSTASH_REDIS_REST_URL,
    upstashRedisRestToken: parsed.UPSTASH_REDIS_REST_TOKEN,
    rateLimitSecretConfigured: Boolean(
      parsed.RATE_LIMIT_SECRET && parsed.RATE_LIMIT_SECRET.length >= 32,
    ),
    maxDailyLiveScans: parsed.MAX_DAILY_LIVE_SCANS,
  };
}

export function getRuntimeConfig(): AppRuntimeConfig {
  const parsed = RuntimeEnvSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV,
    USE_MOCK_DATA: process.env.USE_MOCK_DATA,
    GOOGLE_PLACES_API_KEY: process.env.GOOGLE_PLACES_API_KEY,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN,
    RATE_LIMIT_SECRET: process.env.RATE_LIMIT_SECRET,
    MAX_DAILY_LIVE_SCANS: process.env.MAX_DAILY_LIVE_SCANS,
  });

  if (parsed.success) {
    return {
      nodeEnv: parsed.data.NODE_ENV || 'development',
      useMockDataFlag: parsed.data.USE_MOCK_DATA !== 'false',
      googlePlacesApiKey: parsed.data.GOOGLE_PLACES_API_KEY,
      upstashRedisRestUrl: parsed.data.UPSTASH_REDIS_REST_URL,
      upstashRedisRestToken: parsed.data.UPSTASH_REDIS_REST_TOKEN,
      rateLimitSecretConfigured: Boolean(
        parsed.data.RATE_LIMIT_SECRET && parsed.data.RATE_LIMIT_SECRET.length >= 32,
      ),
      maxDailyLiveScans: parsed.data.MAX_DAILY_LIVE_SCANS,
    };
  }

  // Fallback safely to mock mode when live env validation fails (never silently enable live with bad config)
  const rawSecret = process.env.RATE_LIMIT_SECRET?.trim();
  const rawMaxDaily = process.env.MAX_DAILY_LIVE_SCANS?.trim();
  const parsedMaxDaily = rawMaxDaily ? Number(rawMaxDaily) : undefined;
  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    useMockDataFlag: true,
    googlePlacesApiKey: undefined,
    upstashRedisRestUrl: process.env.UPSTASH_REDIS_REST_URL?.trim() || undefined,
    upstashRedisRestToken: process.env.UPSTASH_REDIS_REST_TOKEN?.trim() || undefined,
    rateLimitSecretConfigured: Boolean(rawSecret && rawSecret.length >= 32),
    maxDailyLiveScans:
      parsedMaxDaily !== undefined &&
      Number.isInteger(parsedMaxDaily) &&
      parsedMaxDaily >= 1 &&
      parsedMaxDaily <= 10000
        ? parsedMaxDaily
        : undefined,
  };
}

export function isLivePlacesEnabled(forceMock = false): boolean {
  if (forceMock) return false;
  const cfg = getRuntimeConfig();
  return !cfg.useMockDataFlag && Boolean(cfg.googlePlacesApiKey);
}

export function isUpstashConfigured(): boolean {
  const cfg = getRuntimeConfig();
  return Boolean(cfg.upstashRedisRestUrl && cfg.upstashRedisRestToken);
}
