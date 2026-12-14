import { NextResponse } from 'next/server';
import { isLivePlacesEnabled, isUpstashConfigured } from '@/lib/config/env';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      mode: isLivePlacesEnabled() ? 'google_places' : 'mock',
      rateLimiter: isUpstashConfigured() ? 'upstash_redis' : 'in_memory',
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
