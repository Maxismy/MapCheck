export interface AppRuntimeConfig {
  nodeEnv: string;
  useMockDataFlag: boolean;
  googlePlacesApiKey?: string;
  upstashRedisRestUrl?: string;
  upstashRedisRestToken?: string;
}

export function getRuntimeConfig(): AppRuntimeConfig {
  const googlePlacesApiKey = process.env.GOOGLE_PLACES_API_KEY?.trim() || undefined;
  const upstashRedisRestUrl =
    process.env.UPSTASH_REDIS_REST_URL?.trim() || undefined;
  const upstashRedisRestToken =
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() || undefined;

  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    useMockDataFlag: process.env.USE_MOCK_DATA !== 'false',
    googlePlacesApiKey,
    upstashRedisRestUrl,
    upstashRedisRestToken,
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
