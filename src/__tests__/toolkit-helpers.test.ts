import { afterEach, describe, expect, it, vi } from 'vitest';
import manifest from '@/app/manifest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { normalizeInstagramHandle } from '@/components/report/ReviewToolsCard';
import { buildHelperWhatsAppUrl } from '@/components/report/theme';
import { extractReviewThemes } from '@/lib/audit/review-themes';
import { getSiteUrl } from '@/lib/config/site';
import { loadLocale } from '@/lib/content/i18n';
import {
  detectLanguageFromTags,
  sanitizeCampaignRef,
} from '@/lib/security/request-helpers';
import {
  buildGoogleCalendarReminderUrl,
  buildRecheckIcsContent,
} from '@/lib/utils/calendar';

describe('toolkit helpers (calendar reminder & helper WhatsApp share)', () => {
  const fixedNow = Date.UTC(2026, 11, 17, 12, 0, 0);

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('builds valid Google Calendar URL and RFC 5545 .ics reminder 30 days ahead', () => {
    const gcal = buildGoogleCalendarReminderUrl({
      shopName: 'Chai Corner, Pune',
      score: 74,
      returnUrl: 'https://mapcheck.app/',
      nowMs: fixedNow,
    });

    const parsed = new URL(gcal);
    expect(parsed.origin).toBe('https://calendar.google.com');
    expect(parsed.searchParams.get('action')).toBe('TEMPLATE');
    expect(parsed.searchParams.get('text')).toContain('Chai Corner, Pune');
    expect(parsed.searchParams.get('dates')).toMatch(/^\d{8}T\d{6}Z\/\d{8}T\d{6}Z$/);
    expect(parsed.searchParams.get('details')).toContain('74/100');

    const ics = buildRecheckIcsContent({
      shopName: 'Chai Corner, Pune; Main Rd',
      score: 74,
      returnUrl: 'https://mapcheck.app/',
      nowMs: fixedNow,
    });
    expect(ics).toContain('BEGIN:VCALENDAR\r\n');
    expect(ics).toContain('SUMMARY:Re-check Chai Corner\\, Pune\\; Main Rd on MapCheck\r\n');
    expect(ics).toContain('END:VCALENDAR\r\n');
  });

  it('builds localized WhatsApp instructions for shop helpers with guide links', async () => {
    await loadLocale('hi');
    const url = buildHelperWhatsAppUrl({
      shopName: 'Ganesh Kirana',
      steps: [
        {
          title: 'Add 6 photos',
          whatToDo: 'Upload clear storefront photos.',
          guidePath: '/guides/upload-photos?lang=hi',
        },
      ],
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ganesh',
      lang: 'hi',
      appOrigin: 'https://mapcheck.app',
    });

    expect(url.startsWith('https://wa.me/?text=')).toBe(true);
    const decoded = decodeURIComponent(url.replace('https://wa.me/?text=', ''));
    expect(decoded).toContain('Ganesh Kirana');
    expect(decoded).toContain('Add 6 photos');
    expect(decoded).toContain('https://mapcheck.app/guides/upload-photos?lang=hi');
    expect(decoded).toContain('https://www.google.com/maps/search/?api=1&query=Ganesh');
  });

  it('extracts deterministic multilingual Review Themes from sampled customer reviews', () => {
    const themes = extractReviewThemes([
      { rating: 5, text: 'Great taste and very clean shop. Parking available outside.' },
      { rating: 4, text: 'Good quality and reasonable price, though waiting time is slow.' },
      { rating: 5, text: 'स्टाफ का व्यवहार बहुत अच्छा है और सफ़ाई भी बढ़िया है।' },
      { rating: 3, text: 'No parking nearby and bheed during evening hours.' },
      { rating: 5, text: 'Fresh items always, affordable rate.' },
    ]);

    const byId = new Map(themes.map((t) => [t.id, t]));
    expect(byId.get('parking')?.count).toBe(2);
    expect(byId.get('parking')?.totalSampled).toBe(5);
    expect(byId.get('price')?.count).toBe(2);
    expect(byId.get('cleanliness')?.count).toBe(2);
    expect(byId.get('wait')?.count).toBe(2);
    expect(byId.get('staff')?.count).toBe(1);
    expect(byId.get('quality')?.count).toBe(4);
    // Sorted descending by count (quality = 4 comes first)
    expect(themes[0].id).toBe('quality');
  });

  it('detects browser language tags and sanitizes campaign refs & Instagram handles', () => {
    expect(detectLanguageFromTags(['en-US', 'hi-IN'])).toBe('en');
    expect(detectLanguageFromTags(['hi-IN', 'en-US'])).toBe('hi');
    expect(detectLanguageFromTags(['mr'])).toBe('mr');
    expect(detectLanguageFromTags(['ta-IN'])).toBe('ta');
    expect(detectLanguageFromTags(['fr-FR'])).toBe('en');

    expect(sanitizeCampaignRef('Pune-Traders_01')).toBe('pune-traders_01');
    expect(sanitizeCampaignRef('bad ref!<script>')).toBeUndefined();
    expect(sanitizeCampaignRef('a'.repeat(45))).toBeUndefined();

    expect(normalizeInstagramHandle('@my_chai.shop')).toBe('my_chai.shop');
    expect(normalizeInstagramHandle('javascript:alert(1)')).toBeNull();
  });

  it('generates canonical site URL, robots directives, and sitemap entries cleanly', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://mapcheck.in/');
    expect(getSiteUrl()).toBe('https://mapcheck.in');

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toBe('https://mapcheck.in/sitemap.xml');

    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain('https://mapcheck.in');
    expect(urls).toContain('https://mapcheck.in/guides/hours');
    expect(urls).toContain('https://mapcheck.in/how-we-calculate');
    expect(urls).toContain('https://mapcheck.in/privacy');
    expect(urls).toContain('https://mapcheck.in/terms');

    const pwaManifest = manifest();
    expect(pwaManifest.start_url).toBe('/');
    expect(pwaManifest.scope).toBe('/');
    expect(pwaManifest.display).toBe('standalone');
    expect(pwaManifest.share_target?.action).toBe('/share');
    expect(pwaManifest.icons?.some((i) => i.sizes === '512x512' && i.purpose === 'any')).toBe(
      true,
    );
    expect(
      pwaManifest.icons?.some((i) => i.sizes === '512x512' && i.purpose === 'maskable'),
    ).toBe(true);
  });
});
