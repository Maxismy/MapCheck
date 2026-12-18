import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { SCORING_VERSION } from '@/lib/audit/scoring-config';
import { getRuntimeConfig, isLivePlacesEnabled, isUpstashConfigured } from '@/lib/config/env';

function extractProvidedHealthToken(request: NextRequest): string | null {
  const auth = request.headers.get('authorization');
  if (auth) {
    const match = auth.match(/^Bearer\s+(.+)$/i);
    if (match?.[1]) {
      return match[1].trim();
    }
  }
  const headerToken = request.headers.get('x-healthcheck-token')?.trim();
  return headerToken || null;
}

function tokensEqualConstantTime(provided: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(provided).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export async function GET(request: NextRequest) {
  const configuredToken = process.env.HEALTHCHECK_TOKEN?.trim();
  const providedToken = extractProvidedHealthToken(request);

  // In production, diagnostic details require matching HEALTHCHECK_TOKEN; public uptime always sees { status: 'ok' }
  const showDiagnostics = configuredToken
    ? Boolean(providedToken && tokensEqualConstantTime(providedToken, configuredToken))
    : process.env.NODE_ENV !== 'production';

  if (!showDiagnostics) {
    return NextResponse.json(
      { status: 'ok' },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store',
        },
      },
    );
  }

  const cfg = getRuntimeConfig();
  return NextResponse.json(
    {
      status: 'ok',
      mode: isLivePlacesEnabled() ? 'google_places' : 'mock',
      rateLimiter: isUpstashConfigured() ? 'upstash_redis' : 'in_memory',
      rateLimitSecretConfigured: cfg.rateLimitSecretConfigured,
      maxDailyLiveScans: cfg.maxDailyLiveScans ?? null,
      scoringVersion: SCORING_VERSION,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
      },
    },
  );
}
