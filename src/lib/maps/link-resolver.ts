import dns from 'node:dns';
import https from 'node:https';
import type { LatLng, ResolvedMapsLink } from '@/types';

export type LinkErrorCode =
  | 'EMPTY_INPUT'
  | 'NO_URL_FOUND'
  | 'UNSUPPORTED_HOST'
  | 'GENERIC_SEARCH_URL'
  | 'REDIRECT_FAILED';

export class LinkResolutionError extends Error {
  readonly code: LinkErrorCode;

  constructor(code: LinkErrorCode, message: string) {
    super(message);
    this.name = 'LinkResolutionError';
    this.code = code;
  }
}

const MAX_INPUT_LENGTH = 2000;

const SHORT_LINK_HOSTS = new Set([
  'maps.app.goo.gl',
  'goo.gl',
  'share.google',
  'g.co',
  'g.page',
]);

// Strict suffix match prevents lookalike domains like maps.google.evil.com
const GOOGLE_DOMAIN_PATTERN =
  /^(?:[a-z0-9-]+\.)*google\.(?:com|co\.[a-z]{2}|com\.[a-z]{2}|[a-z]{2,3})$/i;

const MOCK_PRESET_SLUGS = new Set([
  'demo-chai',
  'demo-kirana',
  'demo-society',
  'demo-salon',
]);

const SCHEMELESS_GOOGLE_URL_PATTERN =
  /\b(?:maps\.app\.goo\.gl|goo\.gl|share\.google|g\.co|g\.page|(?:www\.|maps\.)?google\.[a-z.]{2,6})\/\S+/i;

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (
    parts.length !== 4 ||
    parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)
  ) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

/**
 * Extracts the first HTTP(S) (or schemeless Google short) URL from pasted share text.
 */
export function extractMapsUrl(rawInput: string): string {
  if (rawInput.length > MAX_INPUT_LENGTH) {
    throw new LinkResolutionError(
      'EMPTY_INPUT',
      'Input is too long. Please paste only the Google Maps link or short share text.',
    );
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new LinkResolutionError(
      'EMPTY_INPUT',
      'Please paste a Google Maps link to check your listing.',
    );
  }

  const fullMatch = trimmed.match(/https?:\/\/[^\s<>"{}|\\^`[\]]+/i);
  if (fullMatch) {
    return fullMatch[0].replace(/[),.;!?]+$/, '');
  }

  const schemelessMatch = trimmed.match(SCHEMELESS_GOOGLE_URL_PATTERN);
  if (schemelessMatch) {
    return `https://${schemelessMatch[0].replace(/[),.;!?]+$/, '')}`;
  }

  throw new LinkResolutionError(
    'NO_URL_FOUND',
    'We could not find a web link in what you pasted. Open your listing in Google Maps, tap Share, and paste the link here.',
  );
}

/**
 * Validates that a hostname belongs to Google Maps or an official Google shortener.
 */
export function isAllowedGoogleHost(hostname: string): boolean {
  const normalized = hostname.toLowerCase();
  return SHORT_LINK_HOSTS.has(normalized) || GOOGLE_DOMAIN_PATTERN.test(normalized);
}

function isValidLatLng(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

function parseCoordsPair(raw: string | null): LatLng | undefined {
  if (!raw) return undefined;
  const m = raw.match(/(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/);
  if (!m) return undefined;
  const lat = Number(m[1]);
  const lng = Number(m[2]);
  return isValidLatLng(lat, lng) ? { lat, lng } : undefined;
}

function parseCoordsFromUrl(url: URL): LatLng | undefined {
  const full = url.toString();

  // Prefer precise place pin coordinates (!3dLAT!4dLNG) over viewport center (@LAT,LNG)
  const pinMatch = full.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (pinMatch) {
    const lat = Number(pinMatch[1]);
    const lng = Number(pinMatch[2]);
    if (isValidLatLng(lat, lng)) {
      return { lat, lng };
    }
  }

  const atMatch = full.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (atMatch) {
    const lat = Number(atMatch[1]);
    const lng = Number(atMatch[2]);
    if (isValidLatLng(lat, lng)) {
      return { lat, lng };
    }
  }

  return (
    parseCoordsPair(url.searchParams.get('ll')) ||
    parseCoordsPair(url.searchParams.get('center'))
  );
}

function cleanPlaceSlug(slug: string): string {
  return decodeURIComponent(slug.replace(/\+/g, ' ')).trim();
}

function extractDirDestination(pathname: string): string | undefined {
  const dirMatch = pathname.match(/\/maps\/dir\/(.+)/i);
  if (!dirMatch) return undefined;
  const segments = dirMatch[1]
    .split('/')
    .map((s) => s.trim())
    .filter(
      (s) =>
        s.length > 0 &&
        !s.startsWith('@') &&
        !s.startsWith('data=') &&
        !s.startsWith('!'),
    );
  if (segments.length === 0) return undefined;
  const last = cleanPlaceSlug(segments[segments.length - 1]);
  return last || undefined;
}

export interface ParsedMapsUrl {
  placeId?: string;
  queryText?: string;
  coords?: LatLng;
}

/**
 * Extracts placeId, place name/query, and coordinates from a resolved Google / Maps URL.
 */
export function parseGoogleMapsUrl(urlString: string): ParsedMapsUrl {
  let url: URL;
  try {
    url = new URL(urlString);
  } catch {
    throw new LinkResolutionError(
      'NO_URL_FOUND',
      'That link does not look like a valid URL. Please copy the link again from Google Maps.',
    );
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new LinkResolutionError(
      'UNSUPPORTED_HOST',
      'Please paste a valid https:// Google Maps link.',
    );
  }

  if (!isAllowedGoogleHost(url.hostname)) {
    throw new LinkResolutionError(
      'UNSUPPORTED_HOST',
      'Please paste a Google link (for example share.google, maps.app.goo.gl, g.co, or google.com/maps).',
    );
  }

  const placeIdFromParam =
    url.searchParams.get('query_place_id') ||
    url.searchParams.get('place_id') ||
    url.searchParams.get('placeid') ||
    undefined;

  const full = url.toString();
  const chijMatch = full.match(/!1s(ChIJ[A-Za-z0-9_-]{10,})/);
  const placeId = placeIdFromParam?.startsWith('ChIJ')
    ? placeIdFromParam
    : chijMatch?.[1];

  const placePathMatch = url.pathname.match(/\/maps\/place\/([^/]+)/i);
  const searchPathMatch = url.pathname.match(/\/maps\/search\/([^/]+)/i);
  const queryFromPath = placePathMatch
    ? cleanPlaceSlug(placePathMatch[1])
    : searchPathMatch && !searchPathMatch[1].startsWith('@')
      ? cleanPlaceSlug(searchPathMatch[1])
      : extractDirDestination(url.pathname);

  const rawParamQuery =
    url.searchParams.get('q') ||
    url.searchParams.get('query') ||
    url.searchParams.get('destination') ||
    undefined;

  const cleanedParamQuery = rawParamQuery?.replace(/^loc:/i, '').trim() || undefined;
  const queryText = (queryFromPath || cleanedParamQuery)?.trim() || undefined;
  const coords = parseCoordsFromUrl(url) || parseCoordsPair(cleanedParamQuery ?? null);

  if (!placeId && !queryText) {
    throw new LinkResolutionError(
      'GENERIC_SEARCH_URL',
      'This link opens a map area rather than a specific shop. Open your exact listing and tap Share, or type your shop name and area.',
    );
  }

  return { placeId, queryText, coords };
}

function shouldFollowRedirectHop(url: URL): boolean {
  const host = url.hostname.toLowerCase();
  if (SHORT_LINK_HOSTS.has(host)) return true;

  const path = url.pathname.toLowerCase();
  if (path === '/share.google' || path === '/url' || path.startsWith('/kgs')) {
    return true;
  }

  return false;
}

async function fetchRedirectLocationStandard(url: string): Promise<string | null> {
  const response = await fetch(url, {
    method: 'GET',
    redirect: 'manual',
    signal: AbortSignal.timeout(4000),
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; MapCheck/1.0)',
    },
  });
  return response.headers.get('location');
}

async function fetchRedirectLocationViaPublicDns(
  urlString: string,
): Promise<string | null> {
  const target = new URL(urlString);
  if (target.protocol !== 'https:') {
    return null;
  }

  const resolver = new dns.Resolver();
  resolver.setServers(['8.8.8.8', '1.1.1.1']);

  const ips = await new Promise<string[]>((resolve, reject) => {
    resolver.resolve4(target.hostname, (err, addresses) => {
      if (err || !addresses?.length) {
        reject(err || new Error('No IPv4 addresses resolved'));
        return;
      }
      resolve(addresses);
    });
  });

  const targetIp = ips[0];
  if (isPrivateOrReservedIpv4(targetIp)) {
    throw new Error('Resolved IP is not a public address');
  }

  return new Promise<string | null>((resolve, reject) => {
    const req = https.get(
      {
        hostname: targetIp,
        port: target.port ? Number(target.port) : 443,
        path: `${target.pathname}${target.search}`,
        servername: target.hostname,
        timeout: 5000,
        headers: {
          Host: target.hostname,
          'User-Agent': 'Mozilla/5.0 (compatible; MapCheck/1.0)',
        },
      },
      (res) => {
        res.resume();
        resolve(res.headers.location ?? null);
      },
    );

    req.on('timeout', () => {
      req.destroy(new Error('Public DNS HTTPS request timed out'));
    });
    req.on('error', reject);
  });
}

async function followGoogleRedirects(startUrl: string): Promise<string> {
  let current = startUrl;
  const maxHops = 6;

  for (let hop = 0; hop < maxHops; hop++) {
    const parsed = new URL(current);
    if (!isAllowedGoogleHost(parsed.hostname)) {
      throw new LinkResolutionError(
        'UNSUPPORTED_HOST',
        'This link redirected outside Google.',
      );
    }

    // Unwrap /url?q=https://... redirectors directly when possible
    if (parsed.pathname.toLowerCase() === '/url') {
      const target = parsed.searchParams.get('q') || parsed.searchParams.get('url');
      if (target && /^https?:\/\//i.test(target)) {
        current = target;
        continue;
      }
    }

    if (!shouldFollowRedirectHop(parsed)) {
      return current;
    }

    let location: string | null = null;
    try {
      location = await fetchRedirectLocationStandard(current);
    } catch {
      try {
        // Fallback for ISPs whose local DNS hijacks or drops Google short-link domains
        location = await fetchRedirectLocationViaPublicDns(current);
      } catch {
        throw new LinkResolutionError(
          'REDIRECT_FAILED',
          'Could not expand that Google link right now. Please try typing your shop name and area instead.',
        );
      }
    }

    if (!location) {
      return current;
    }

    current = new URL(location, current).toString();
  }

  return current;
}

export interface ResolveLinkOptions {
  allowNetwork?: boolean;
}

/**
 * Normalizes pasted share text, expands Google short links safely, and parses place identifiers.
 */
export async function resolveMapsLink(
  rawInput: string,
  options: ResolveLinkOptions = {},
): Promise<ResolvedMapsLink> {
  const extractedUrl = extractMapsUrl(rawInput);
  let url: URL;
  try {
    url = new URL(extractedUrl);
  } catch {
    throw new LinkResolutionError(
      'NO_URL_FOUND',
      'The link you pasted looks incomplete. Please copy the full link or type your shop name and area.',
    );
  }

  if (!isAllowedGoogleHost(url.hostname)) {
    throw new LinkResolutionError(
      'UNSUPPORTED_HOST',
      'Please paste a Google link (share.google, maps.app.goo.gl, g.co, or google.com/maps) — or type your shop name and area.',
    );
  }

  const slug = url.pathname.replace(/^\/+|\/+$/g, '');
  if (
    url.hostname.toLowerCase() === 'maps.app.goo.gl' &&
    MOCK_PRESET_SLUGS.has(slug)
  ) {
    return {
      originalInput: rawInput,
      extractedUrl,
      resolvedUrl: extractedUrl,
      placeId: `mock_${slug}`,
      resolutionMethod: 'mock_preset',
    };
  }

  let resolvedUrl = extractedUrl;
  let resolutionMethod: ResolvedMapsLink['resolutionMethod'] = 'direct_url';

  if (shouldFollowRedirectHop(url)) {
    if (options.allowNetwork === false) {
      throw new LinkResolutionError(
        'REDIRECT_FAILED',
        'Short link expansion requires network access or a full google.com/maps URL.',
      );
    }
    resolvedUrl = await followGoogleRedirects(extractedUrl);
    resolutionMethod = 'redirect';
  }

  const parsed = parseGoogleMapsUrl(resolvedUrl);

  return {
    originalInput: rawInput,
    extractedUrl,
    resolvedUrl,
    placeId: parsed.placeId,
    queryText: parsed.queryText,
    coords: parsed.coords,
    resolutionMethod,
  };
}

/**
 * Accepts either a Google/Maps URL (or schemeless link / share text) OR a plain-text "Shop Name + Area" query.
 */
export async function resolveListingInput(
  rawInput: string,
  options: ResolveLinkOptions = {},
): Promise<ResolvedMapsLink> {
  if (rawInput.length > MAX_INPUT_LENGTH) {
    throw new LinkResolutionError(
      'EMPTY_INPUT',
      'Input is too long. Please enter a short Google Maps link or your shop name and area.',
    );
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new LinkResolutionError(
      'EMPTY_INPUT',
      'Please paste your Google Maps link or type your shop name and area.',
    );
  }

  if (/https?:\/\//i.test(trimmed) || SCHEMELESS_GOOGLE_URL_PATTERN.test(trimmed)) {
    return resolveMapsLink(trimmed, options);
  }

  if (trimmed.length < 3) {
    throw new LinkResolutionError(
      'EMPTY_INPUT',
      'Please type at least 3 letters (for example: "Ganesh Kirana Pune") or paste a Google Maps link.',
    );
  }

  return {
    originalInput: rawInput,
    extractedUrl: '',
    resolvedUrl: '',
    queryText: trimmed,
    resolutionMethod: 'text_search',
  };
}
