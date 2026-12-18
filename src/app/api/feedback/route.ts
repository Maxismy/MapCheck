import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { LANG_CODES } from '@/lib/content/i18n-types';
import { createRequestId, logEvent } from '@/lib/observability/logger';
import { checkRateLimit, hashClientIp, recordAnonymousCounter } from '@/lib/security/rate-limit';
import {
  extractPlatformClientIp,
  readBoundedJsonBody,
  sanitizeCampaignRef,
} from '@/lib/security/request-helpers';

export const runtime = 'nodejs';
export const maxDuration = 10;

const MAX_FEEDBACK_BYTES = 2048;

const FeedbackRequestSchema = z.object({
  checkId: z.enum([
    'profile_operational',
    'profile_phone',
    'profile_hours',
    'profile_website',
    'profile_category',
    'profile_name_clean',
    'photos_count',
    'photos_quality',
    'reviews_rating',
    'reviews_volume',
    'reviews_recency',
    'comp_unavailable',
    'comp_rating',
    'comp_reviews',
  ]),
  lang: z.enum(LANG_CODES),
  ref: z.string().trim().max(40).optional(),
});

export async function POST(request: NextRequest) {
  const requestId = createRequestId();
  const ipHash = hashClientIp(extractPlatformClientIp(request));

  const bodyResult = await readBoundedJsonBody(
    request,
    MAX_FEEDBACK_BYTES,
    requestId,
  );
  if (!bodyResult.ok) {
    return bodyResult.response;
  }

  const parsed = FeedbackRequestSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid feedback payload.' },
      { status: 400, headers: { 'X-Request-Id': requestId } },
    );
  }

  const limit = await checkRateLimit(`feedback:${ipHash}`, 30, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many feedback requests. Please wait a moment.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(limit.retryAfterSeconds),
          'X-Request-Id': requestId,
        },
      },
    );
  }

  const campaignRef = sanitizeCampaignRef(parsed.data.ref);
  const utcDay = new Date().toISOString().slice(0, 10);
  await recordAnonymousCounter(`feedback_day:${utcDay}:${parsed.data.checkId}`);

  logEvent('info', 'check_feedback_flagged', {
    requestId,
    checkId: parsed.data.checkId,
    lang: parsed.data.lang,
    ...(campaignRef ? { campaignRef } : {}),
  });

  return NextResponse.json(
    { ok: true, requestId },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Request-Id': requestId,
      },
    },
  );
}
