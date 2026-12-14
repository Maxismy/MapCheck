import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateVisibilityReport } from '@/lib/audit/report';
import { isLivePlacesEnabled } from '@/lib/config/env';
import { LinkResolutionError } from '@/lib/maps/link-resolver';
import { createRequestId, logEvent } from '@/lib/observability/logger';
import { ProviderError } from '@/lib/providers/types';
import { checkRateLimit } from '@/lib/security/rate-limit';

const CheckRequestSchema = z.object({
  input: z
    .string({
      error: 'Please paste a Google Maps link or type your shop name.',
    })
    .max(2000, 'Input is too long. Please paste only the Google Maps link.'),
  forceMock: z.boolean().optional(),
});

export async function POST(request: NextRequest) {
  const requestId = createRequestId();
  const startedAt = Date.now();
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'local';

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400, headers: { 'X-Request-Id': requestId } },
    );
  }

  const parsed = CheckRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstMessage =
      parsed.error.issues[0]?.message ||
      'Please paste a Google Maps link or type your shop name.';
    return NextResponse.json(
      { error: firstMessage },
      { status: 400, headers: { 'X-Request-Id': requestId } },
    );
  }

  const { input, forceMock = false } = parsed.data;
  const liveMode = isLivePlacesEnabled(forceMock);

  const limit = liveMode
    ? await checkRateLimit(`live:${ip}`, 10, 60 * 60 * 1000)
    : await checkRateLimit(`demo:${ip}`, 60, 60 * 1000);

  if (!limit.allowed) {
    logEvent('warn', 'check_rate_limited', { requestId, liveMode });
    return NextResponse.json(
      {
        error: liveMode
          ? `You have checked several listings recently. Please wait about ${Math.ceil(limit.retryAfterSeconds / 60)} minute(s) and try again.`
          : 'Too many requests in a short time. Please wait a few seconds and try again.',
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(limit.retryAfterSeconds),
          'X-Request-Id': requestId,
        },
      },
    );
  }

  try {
    const result = await generateVisibilityReport(input, { forceMock });
    logEvent('info', 'check_completed', {
      requestId,
      durationMs: Date.now() - startedAt,
      dataSource: result.report.dataSource,
      resolutionMethod: result.resolved.resolutionMethod,
      categoryBucket: result.report.categoryBucket,
      score: result.report.overallScore,
    });

    return NextResponse.json(result, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Request-Id': requestId,
      },
    });
  } catch (err) {
    if (err instanceof LinkResolutionError) {
      logEvent('info', 'check_validation_error', {
        requestId,
        code: err.code,
        durationMs: Date.now() - startedAt,
      });
      return NextResponse.json(
        { error: err.message, code: err.code },
        { status: 400, headers: { 'X-Request-Id': requestId } },
      );
    }

    if (err instanceof ProviderError) {
      logEvent('warn', 'check_provider_error', {
        requestId,
        status: err.status,
        durationMs: Date.now() - startedAt,
      });
      return NextResponse.json(
        { error: err.message },
        { status: err.status, headers: { 'X-Request-Id': requestId } },
      );
    }

    logEvent('error', 'check_unexpected_error', {
      requestId,
      durationMs: Date.now() - startedAt,
    });
    return NextResponse.json(
      {
        error:
          'Something went wrong while checking that listing. Please try again in a moment.',
      },
      { status: 500, headers: { 'X-Request-Id': requestId } },
    );
  }
}
