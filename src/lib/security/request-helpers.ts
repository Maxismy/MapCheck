import { NextRequest, NextResponse } from 'next/server';

const CAMPAIGN_REF_RE = /^[a-z0-9_-]{1,40}$/;

export function extractPlatformClientIp(request: NextRequest): string {
  const vercelIp = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim();
  if (vercelIp) return vercelIp;

  const cfIp = request.headers.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;

  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
}

export async function readBoundedJsonBody(
  request: NextRequest,
  maxBytes: number,
  requestId: string,
): Promise<{ ok: true; data: unknown } | { ok: false; response: NextResponse }> {
  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: 'Request payload too large.' },
          { status: 413, headers: { 'X-Request-Id': requestId } },
        ),
      };
    }
  }

  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, 'utf8') > maxBytes) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: 'Request payload too large.' },
          { status: 413, headers: { 'X-Request-Id': requestId } },
        ),
      };
    }
    return { ok: true, data: JSON.parse(rawText) };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Invalid JSON request body.' },
        { status: 400, headers: { 'X-Request-Id': requestId } },
      ),
    };
  }
}

export function sanitizeCampaignRef(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const normalized = raw.trim().toLowerCase();
  if (!normalized || !CAMPAIGN_REF_RE.test(normalized)) {
    return undefined;
  }
  return normalized;
}

export function detectLanguageFromTags(
  tags: readonly string[],
): 'hi' | 'mr' | 'ta' | 'te' | 'kn' | 'en' {
  for (const tag of tags) {
    const base = tag.trim().toLowerCase().split(/[-_]/)[0];
    if (base === 'hi' || base === 'mr' || base === 'ta' || base === 'te' || base === 'kn') {
      return base;
    }
    if (base === 'en') {
      return 'en';
    }
  }
  return 'en';
}
