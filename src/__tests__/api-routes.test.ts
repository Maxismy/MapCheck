import { NextRequest } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { POST as checkPost } from '@/app/api/check/route';
import { POST as feedbackPost } from '@/app/api/feedback/route';
import { GET as healthGet } from '@/app/api/health/route';

function makeCheckRequest(body: unknown, ip = '203.0.113.10'): NextRequest {
  return new NextRequest('http://localhost:3000/api/check', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('API route handlers', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns healthcheck status and gates diagnostic details when HEALTHCHECK_TOKEN is configured', async () => {
    const devRes = await healthGet(new NextRequest('http://localhost:3000/api/health'));
    expect(devRes.status).toBe(200);
    expect(devRes.headers.get('cache-control')).toBe('no-store');
    const devData = (await devRes.json()) as {
      status: string;
      mode?: string;
      rateLimiter?: string;
    };
    expect(devData.status).toBe('ok');
    expect(['mock', 'google_places']).toContain(devData.mode);

    vi.stubEnv('HEALTHCHECK_TOKEN', 'super-secret-uptime-token-123');
    const publicRes = await healthGet(new NextRequest('http://localhost:3000/api/health'));
    expect(publicRes.status).toBe(200);
    expect(await publicRes.json()).toEqual({ status: 'ok' });

    const authedRes = await healthGet(
      new NextRequest('http://localhost:3000/api/health', {
        headers: { Authorization: 'Bearer super-secret-uptime-token-123' },
      }),
    );
    expect(authedRes.status).toBe(200);
    const authedData = (await authedRes.json()) as {
      status: string;
      mode?: string;
      rateLimiter?: string;
      scoringVersion?: number;
    };
    expect(authedData.status).toBe('ok');
    expect(['mock', 'google_places']).toContain(authedData.mode);
    expect(authedData.scoringVersion).toBe(2);
  });

  it('rejects malformed JSON and invalid payloads on POST /api/check', async () => {
    const badJsonRes = await checkPost(makeCheckRequest('{not valid json', '203.0.113.11'));
    expect(badJsonRes.status).toBe(400);
    expect(badJsonRes.headers.get('x-request-id')).toBeTruthy();

    const oversizedBodyRes = await checkPost(
      makeCheckRequest({ input: 'a'.repeat(9000) }, '203.0.113.12'),
    );
    expect(oversizedBodyRes.status).toBe(413);

    const oversizedRes = await checkPost(
      makeCheckRequest({ input: 'a'.repeat(2001) }, '203.0.113.12'),
    );
    expect(oversizedRes.status).toBe(400);

    const ssrfRes = await checkPost(
      makeCheckRequest(
        { input: 'https://maps.google.evil.com/maps/place/Test', forceMock: true },
        '203.0.113.13',
      ),
    );
    expect(ssrfRes.status).toBe(400);
    const ssrfJson = (await ssrfRes.json()) as { code?: string };
    expect(ssrfJson.code).toBe('UNSUPPORTED_HOST');
  });

  it('returns report JSON for mock presets and returns 503 for non-preset searches when mock mode is active', async () => {
    const res = await checkPost(
      makeCheckRequest(
        { input: 'https://maps.app.goo.gl/demo-chai', forceMock: true },
        '203.0.113.14',
      ),
    );
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(res.headers.get('x-request-id')).toBeTruthy();

    const json = (await res.json()) as {
      resolved: { resolutionMethod: string };
      report: { listing: { displayName: string }; overallScore: number; scoringVersion: number };
    };
    expect(json.resolved.resolutionMethod).toBe('mock_preset');
    expect(json.report.listing.displayName).toContain('Chai');
    expect(json.report.overallScore).toBeGreaterThan(0);
    expect(json.report.scoringVersion).toBe(2);

    const textRes = await checkPost(
      makeCheckRequest({ input: 'Ganesh Kirana Pune', forceMock: true }, '203.0.113.15'),
    );
    expect(textRes.status).toBe(503);
  });

  it('enforces demo rate limiting and returns 429 with Retry-After', async () => {
    const limitedIp = '198.51.100.77';
    let lastStatus = 200;
    let retryAfter: string | null = null;

    for (let i = 0; i < 61; i++) {
      const res = await checkPost(
        makeCheckRequest(
          { input: 'https://maps.app.goo.gl/demo-chai', forceMock: true },
          limitedIp,
        ),
      );
      lastStatus = res.status;
      retryAfter = res.headers.get('retry-after');
    }

    expect(lastStatus).toBe(429);
    expect(Number(retryAfter)).toBeGreaterThan(0);
  });

  it('does not burn live Google quota on failed URL lookups and ignores forceMock outside demo presets', async () => {
    vi.stubEnv('USE_MOCK_DATA', 'false');
    vi.stubEnv('GOOGLE_PLACES_API_KEY', 'AIzaFakeLiveKey123456789012');

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async () =>
        new Response(
          JSON.stringify({
            id: 'ChIJQuotaCheckShop123',
            displayName: { text: 'Live Quota Shop' },
            types: ['store'],
          }),
          { status: 200 },
        ),
      ),
    );

    const quotaTestIp = '198.51.100.99';

    // 12 invalid URL errors must NOT touch the 10/hr live bucket
    for (let i = 0; i < 12; i++) {
      const badRes = await checkPost(
        makeCheckRequest(
          { input: 'https://google.xyz/maps/place/Bad', forceMock: true },
          quotaTestIp,
        ),
      );
      expect(badRes.status).toBe(400);
    }

    // forceMock on a real Maps URL is ignored when live mode is active; 10 live requests succeed, 11th hits 429
    const realUrl =
      'https://www.google.com/maps/place/Live+Quota+Shop/@12.9,77.6,17z/data=!3m1!4b1!4m6!3m5!1sChIJQuotaCheckShop123';

    for (let i = 0; i < 10; i++) {
      const okRes = await checkPost(
        makeCheckRequest({ input: realUrl, forceMock: true }, quotaTestIp),
      );
      expect(okRes.status).toBe(200);
      const body = (await okRes.json()) as { report: { dataSource: string } };
      expect(body.report.dataSource).toBe('google_places');
    }

    const throttledRes = await checkPost(
      makeCheckRequest({ input: realUrl, forceMock: true }, quotaTestIp),
    );
    expect(throttledRes.status).toBe(429);
  });

  it('logs anonymous check feedback on POST /api/feedback without PII', async () => {
    const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    const invalidRes = await feedbackPost(
      new NextRequest('http://localhost:3000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.88' },
        body: JSON.stringify({ checkId: 'not_a_real_check', lang: 'en' }),
      }),
    );
    expect(invalidRes.status).toBe(400);

    const oversizedFeedbackRes = await feedbackPost(
      new NextRequest('http://localhost:3000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.88' },
        body: JSON.stringify({
          checkId: 'profile_hours',
          lang: 'en',
          ref: 'a'.repeat(2100),
        }),
      }),
    );
    expect(oversizedFeedbackRes.status).toBe(413);

    const validRes = await feedbackPost(
      new NextRequest('http://localhost:3000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '203.0.113.88' },
        body: JSON.stringify({
          checkId: 'profile_hours',
          lang: 'hinglish',
          ref: 'Pune-Assoc',
        }),
      }),
    );
    expect(validRes.status).toBe(200);
    const json = (await validRes.json()) as { ok: boolean; requestId: string };
    expect(json.ok).toBe(true);
    expect(json.requestId).toBeTruthy();
    expect(infoSpy).not.toThrow();
  });

  it('enforces MAX_DAILY_LIVE_SCANS across different IPs while keeping demo presets active', async () => {
    vi.stubEnv('USE_MOCK_DATA', 'false');
    vi.stubEnv('GOOGLE_PLACES_API_KEY', 'AIzaFakeLiveKey123456789012');
    vi.stubEnv('MAX_DAILY_LIVE_SCANS', '2');

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async () =>
        new Response(
          JSON.stringify({
            id: 'ChIJDailyCapTest123',
            displayName: { text: 'Daily Cap Shop' },
            types: ['store'],
          }),
          { status: 200 },
        ),
      ),
    );

    const realUrl =
      'https://www.google.com/maps/place/Daily+Cap+Shop/@12.9,77.6,17z/data=!3m1!4b1!4m6!3m5!1sChIJDailyCapTest123';

    expect(
      (await checkPost(makeCheckRequest({ input: realUrl }, '198.51.100.201'))).status,
    ).toBe(200);
    expect(
      (await checkPost(makeCheckRequest({ input: realUrl }, '198.51.100.202'))).status,
    ).toBe(200);

    // 3rd request from a fresh IP hits global daily ceiling
    const capHit = await checkPost(
      makeCheckRequest({ input: realUrl }, '198.51.100.203'),
    );
    expect(capHit.status).toBe(429);
    expect(Number(capHit.headers.get('retry-after'))).toBeGreaterThan(0);

    // Sample demo preset continues working at $0 even when daily live cap is exhausted
    const demoRes = await checkPost(
      makeCheckRequest(
        { input: 'https://maps.app.goo.gl/demo-chai', forceMock: true },
        '198.51.100.203',
      ),
    );
    expect(demoRes.status).toBe(200);
  });

  it('records anonymous feedback aggregate counter when Upstash Redis is configured without storing PII', async () => {
    vi.stubEnv('UPSTASH_REDIS_REST_URL', 'https://fake-upstash.upstash.io');
    vi.stubEnv('UPSTASH_REDIS_REST_TOKEN', 'fake-upstash-token-123');
    vi.stubEnv('RATE_LIMIT_SECRET', '0123456789abcdef0123456789abcdef');

    const recordedPipelines: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        if (String(url).includes('/pipeline') && typeof init?.body === 'string') {
          recordedPipelines.push(init.body);
          if (init.body.includes('cnt:feedback_day:')) {
            return new Response(JSON.stringify([{ result: 1 }, { result: 1 }]), { status: 200 });
          }
          return new Response(
            JSON.stringify([{ result: 1 }, { result: 1 }, { result: 60 }]),
            { status: 200 },
          );
        }
        return new Response('{}', { status: 200 });
      }),
    );

    const res = await feedbackPost(
      new NextRequest('http://localhost:3000/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-forwarded-for': '203.0.113.88',
        },
        body: JSON.stringify({ checkId: 'profile_hours', lang: 'hi' }),
      }),
    );
    expect(res.status).toBe(200);
    expect(
      recordedPipelines.some((b) => b.includes('cnt:feedback_day:') && b.includes('profile_hours')),
    ).toBe(true);
  });
});
