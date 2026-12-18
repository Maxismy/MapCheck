const DEFAULT_SITE_URL = 'https://mapcheck.app';

/**
 * Resolves the public canonical origin for OpenGraph metadata, robots.txt, and sitemap.xml.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit && /^https?:\/\/[^/\s]+/i.test(explicit)) {
    return explicit.replace(/\/+$/, '');
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd && /^[a-z0-9.-]+$/i.test(vercelProd)) {
    return `https://${vercelProd}`;
  }

  return DEFAULT_SITE_URL;
}
