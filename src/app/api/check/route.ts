import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { buildVisibilityReportFromResolved } from '@/lib/audit/report';
import { getRuntimeConfig, isLivePlacesEnabled } from '@/lib/config/env';
import { LANG_CODES } from '@/lib/content/i18n-types';
import {
  LinkResolutionError,
  resolveListingInput,
} from '@/lib/maps/link-resolver';
import { createRequestId, logEvent } from '@/lib/observability/logger';
import { ProviderError } from '@/lib/providers/types';
import {
  checkGlobalDailyLiveQuota,
  checkRateLimit,
  hashClientIp,
} from '@/lib/security/rate-limit';
import {
  extractPlatformClientIp,
  readBoundedJsonBody,
  sanitizeCampaignRef,
} from '@/lib/security/request-helpers';

export const runtime = 'nodejs';
export const maxDuration = 30;

const MAX_CONTENT_LENGTH_BYTES = 8192;

const CheckRequestSchema = z.object({
  input: z
    .string({
      error: 'Please paste a Google Maps link or type your shop name.',
    })
    .max(2000, 'Input is too long. Please paste only the Google Maps link.'),
  forceMock: z.boolean().optional(),
  lang: z.enum(LANG_CODES).optional(),
  ref: z.string().trim().max(40).optional(),
});

export async function POST(request: NextRequest) {
  const requestId = createRequestId();
  const startedAt = Date.now();
  const ipHash = hashClientIp(extractPlatformClientIp(request));

  const bodyResult = await readBoundedJsonBody(
    request,
    MAX_CONTENT_LENGTH_BYTES,
    requestId,
  );
  if (!bodyResult.ok) {
    return bodyResult.response;
  }

  const parsed = CheckRequestSchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    const firstMessage =
      parsed.error.issues[0]?.message ||
      'Please paste a Google Maps link or type your shop name.';
    return NextResponse.json(
      { error: firstMessage },
      { status: 400, headers: { 'X-Request-Id': requestId } },
    );
  }

  const { input, forceMock = false, lang, ref } = parsed.data;
  const campaignRef = sanitizeCampaignRef(ref);

  // Cheap burst limit covers parsing & demo requests so failed typos don't burn live Google quota
  const burstLimit = await checkRateLimit(`burst:${ipHash}`, 60, 60 * 1000);
  if (!burstLimit.allowed) {
    logEvent('warn', 'check_rate_limited', { requestId, tier: 'burst' });
    return NextResponse.json(
      { error: 'Too many requests in a short time. Please wait a few seconds and try again.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(burstLimit.retryAfterSeconds),
          'X-Request-Id': requestId,
        },
      },
    );
  }

  try {
    const resolved = await resolveListingInput(input, { allowNetwork: true });

    // Restrict client forceMock ONLY to built-in demo presets
    const allowMockOverride =
      Boolean(forceMock) && resolved.resolutionMethod === 'mock_preset';
    const liveMode = isLivePlacesEnabled(allowMockOverride);

    if (liveMode) {
      // Charge expensive Google quota ONLY after URL resolution/validation succeeds
      const liveLimit = await checkRateLimit(`live:${ipHash}`, 10, 60 * 60 * 1000, 3);
      if (!liveLimit.allowed) {
        logEvent('warn', 'check_rate_limited', { requestId, tier: 'live' });
        return NextResponse.json(
          {
            error: `You have checked several listings recently. Please wait about ${Math.ceil(liveLimit.retryAfterSeconds / 60)} minute(s) and try again.`,
          },
          {
            status: 429,
            headers: {
              'Retry-After': String(liveLimit.retryAfterSeconds),
              'X-Request-Id': requestId,
            },
          },
        );
      }

      const cfg = getRuntimeConfig();
      if (cfg.maxDailyLiveScans !== undefined) {
        const dailyQuota = await checkGlobalDailyLiveQuota(cfg.maxDailyLiveScans);
        if (!dailyQuota.allowed) {
          logEvent('warn', 'check_daily_live_cap_reached', {
            requestId,
            maxDailyLiveScans: cfg.maxDailyLiveScans,
          });
          return NextResponse.json(
            {
              error:
                "Today's free live Google Maps check limit has been reached to keep MapCheck 100% free. You can still explore all 4 sample shop previews below!",
            },
            {
              status: 429,
              headers: {
                'Retry-After': String(dailyQuota.retryAfterSeconds),
                'X-Request-Id': requestId,
              },
            },
          );
        }
      }
    }

    const result = await buildVisibilityReportFromResolved(resolved, {
      forceMock: allowMockOverride,
    });
    logEvent('info', 'check_completed', {
      requestId,
      durationMs: Date.now() - startedAt,
      dataSource: result.report.dataSource,
      resolutionMethod: result.resolved.resolutionMethod,
      categoryBucket: result.report.categoryBucket,
      score: result.report.overallScore,
      scoringVersion: result.report.scoringVersion,
      ...(lang ? { lang } : {}),
      ...(campaignRef ? { campaignRef } : {}),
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
      errorName: err instanceof Error ? err.name : 'UnknownError',
      errorMessage:
        err instanceof Error ? err.message.slice(0, 200) : 'Unexpected failure',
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
