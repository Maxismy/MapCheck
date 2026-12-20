import { describe, expect, it } from 'vitest';
import {
  buildShopAeoFaqs,
  buildShopJsonLd,
  computeAeoSignals,
  formatAeoFaqsPlainText,
  wrapJsonLdScriptTag,
} from '@/lib/audit/aeo';
import { buildVisibilityReportFromResolved } from '@/lib/audit/report';
import { analyzeDisplayNameHygiene } from '@/lib/audit/scoring';
import { loadLocale } from '@/lib/content/i18n';
import { LANG_CODES, type WizardCategoryId } from '@/lib/content/i18n-types';

describe('AEO signals & Create-Listing wizard helpers', () => {
  it('computes strong AEO readiness for well-populated demo listings', async () => {
    const { report } = await buildVisibilityReportFromResolved(
      {
        originalInput: 'https://maps.app.goo.gl/demo-salon',
        extractedUrl: 'https://maps.app.goo.gl/demo-salon',
        resolvedUrl: 'https://maps.app.goo.gl/demo-salon',
        placeId: 'mock_demo-salon',
        resolutionMethod: 'mock_preset',
      },
      { forceMock: true },
    );

    const aeo = computeAeoSignals(report, 'en');
    expect(aeo.score).toBe(100);
    expect(aeo.checks.every((c) => c.passed)).toBe(true);
    expect(aeo.promptExample.toLowerCase()).toContain('malviya nagar');
  });

  it('penalizes AEO entity check when a listing is permanently closed', async () => {
    const { report } = await buildVisibilityReportFromResolved(
      {
        originalInput: 'https://maps.app.goo.gl/demo-salon',
        extractedUrl: 'https://maps.app.goo.gl/demo-salon',
        resolvedUrl: 'https://maps.app.goo.gl/demo-salon',
        placeId: 'mock_demo-salon',
        resolutionMethod: 'mock_preset',
      },
      { forceMock: true },
    );
    report.isPermanentlyClosed = true;

    const aeo = computeAeoSignals(report, 'en');
    const entityCheck = aeo.checks.find((c) => c.id === 'entity');
    expect(entityCheck?.passed).toBe(false);
    expect(aeo.score).toBe(80);
  });

  it('generates 5 localized AEO FAQs across all 7 languages', () => {
    for (const lang of LANG_CODES) {
      const faqs = buildShopAeoFaqs({
        shopName: 'Ramesh Kirana Store',
        categoryLabel: 'Grocery Store',
        bucket: 'shop',
        area: 'Kothrud, Pune',
        phone: '+91 9876543210',
        hoursText: '9:00 AM – 9:00 PM',
        lang,
      });

      expect(faqs).toHaveLength(5);
      for (const item of faqs) {
        expect(item.q.length).toBeGreaterThan(10);
        expect(item.a.length).toBeGreaterThan(15);
        expect(item.q).toContain('Ramesh Kirana Store');
      }
    }
  });

  it('builds valid Schema.org LocalBusiness + FAQPage JSON-LD', () => {
    const faqs = buildShopAeoFaqs({
      shopName: 'Ganesh Tea Stall',
      categoryLabel: 'Tea Stall & Cafe',
      bucket: 'eatery',
      area: 'Indiranagar, Bengaluru',
      phone: '+91 9876543210',
      hoursText: '7:00 AM – 10:00 PM',
      lang: 'en',
    });

    const raw = buildShopJsonLd({
      shopName: 'Ganesh Tea Stall',
      categoryLabel: 'Tea Stall & Cafe',
      bucket: 'eatery',
      area: 'Indiranagar, Bengaluru',
      phone: '+91 9876543210',
      structuredHours: 'Mo-Su 07:00-22:00',
      websiteUrl: 'https://wa.me/919876543210',
      faqs,
    });

    const parsed = JSON.parse(raw) as {
      '@context': string;
      '@graph': Array<Record<string, unknown>>;
    };

    expect(parsed['@context']).toBe('https://schema.org');
    expect(parsed['@graph']).toHaveLength(2);
    expect(parsed['@graph'][0]['@type']).toBe('FoodEstablishment');
    expect(parsed['@graph'][0].name).toBe('Ganesh Tea Stall');
    expect(parsed['@graph'][0].telephone).toBe('+91 9876543210');
    expect(parsed['@graph'][0].openingHours).toBe('Mo-Su 07:00-22:00');
    expect(parsed['@graph'][0].url).toBe('https://wa.me/919876543210');
    expect(
      (parsed['@graph'][0].address as Record<string, unknown>).addressLocality,
    ).toBe('Indiranagar, Bengaluru');
    expect(
      (parsed['@graph'][0].address as Record<string, unknown>).streetAddress,
    ).toBeUndefined();
    expect(parsed['@graph'][1]['@type']).toBe('FAQPage');
    expect(Array.isArray(parsed['@graph'][1].mainEntity)).toBe(true);
    expect((parsed['@graph'][1].mainEntity as unknown[]).length).toBe(5);

    // Free-form hours & broad "India" area must be omitted instead of mislabeled
    const omitted = JSON.parse(
      buildShopJsonLd({
        shopName: 'Blank Area Shop',
        categoryLabel: 'Store',
        bucket: 'shop',
        area: 'India',
        structuredHours: '9 AM to 9 PM daily',
        websiteUrl: 'javascript:alert(1)',
        faqs,
      }),
    ) as { '@graph': Array<Record<string, unknown>> };
    expect(omitted['@graph'][0].address).toBeUndefined();
    expect(omitted['@graph'][0].openingHours).toBeUndefined();
    expect(omitted['@graph'][0].url).toBeUndefined();
  });

  it('reuses display name hygiene rules cleanly for the new-listing wizard', () => {
    expect(analyzeDisplayNameHygiene('Ramesh Kirana Store', 'shop').status).toBe(
      'pass',
    );
    expect(
      analyzeDisplayNameHygiene('Best Ramesh Kirana 24x7 | Cheapest', 'shop')
        .status,
    ).toBe('partial');
    expect(
      analyzeDisplayNameHygiene(
        'Sunshine Residency Co-operative Housing Society Phase Two Limited',
        'society',
      ).status,
    ).toBe('pass');
  });

  it('provides prefix-free sample names, localized category/hour options, and helper copy across all 7 languages', async () => {
    const categoryKeys: WizardCategoryId[] = [
      'kirana',
      'eatery',
      'bakery',
      'salon',
      'pharmacy',
      'tailor',
      'repair',
      'hardware',
      'clinic',
      'tuition',
      'society',
      'custom',
    ];

    for (const lang of LANG_CODES) {
      const bundle = await loadLocale(lang);
      const { ui } = bundle;
      expect(ui.createDefaultSampleName.length).toBeGreaterThan(3);
      expect(ui.createDefaultSampleName).not.toMatch(/^(e\.g\.|jaise|जैसे|उदा\.)/i);
      expect(ui.createBackToScanner.length).toBeGreaterThan(5);
      expect(ui.createHoursPresets).toHaveLength(5);
      expect(ui.createHelperPackHeader(ui.createDefaultSampleName)).toContain(
        ui.createDefaultSampleName,
      );
      for (const key of categoryKeys) {
        expect(ui.createCategoryOptions[key].length).toBeGreaterThan(3);
      }
    }
  });

  it('formats AEO FAQs cleanly and neutralizes closing script tags in JSON-LD output', () => {
    const faqs = buildShopAeoFaqs({
      shopName: 'Safe </script><script>alert(1)</script> Mart',
      categoryLabel: 'Grocery Store',
      bucket: 'shop',
      area: 'Pune',
      lang: 'en',
    });

    const plain = formatAeoFaqsPlainText(faqs);
    expect(plain).toContain('Q1: ');
    expect(plain).toContain('Q5: ');

    const rawJsonLd = buildShopJsonLd({
      shopName: 'Safe </script><script>alert(1)</script> Mart',
      categoryLabel: 'Grocery Store',
      bucket: 'shop',
      area: 'Pune',
      faqs,
    });
    const wrapped = wrapJsonLdScriptTag(rawJsonLd);
    expect(wrapped.startsWith('<script type="application/ld+json">\n')).toBe(true);
    expect(wrapped.endsWith('\n</script>')).toBe(true);
    expect(wrapped.match(/<\/script>/gi)).toHaveLength(1);
  });
});
