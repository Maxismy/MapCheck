import { NextRequest, NextResponse } from 'next/server';

/**
 * Receives Android PWA share_target GET parameters and issues a clean 302 redirect
 * to pre-fill the scanner input without triggering automatic API calls.
 */
export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const combined = [
    searchParams.get('url'),
    searchParams.get('text'),
    searchParams.get('title'),
  ]
    .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    .map((v) => v.trim())
    .join(' ')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, 2000);

  const destination = combined
    ? `/?q=${encodeURIComponent(combined)}`
    : '/';

  return NextResponse.redirect(new URL(destination, request.url), 302);
}
