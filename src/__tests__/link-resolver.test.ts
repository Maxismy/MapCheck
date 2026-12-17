import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  extractMapsUrl,
  isPrivateOrReservedIp,
  isPrivateOrReservedIpv4,
  LinkResolutionError,
  parseGoogleMapsUrl,
  resolveListingInput,
  resolveMapsLink,
} from '@/lib/maps/link-resolver';

describe('extractMapsUrl', () => {
  it('extracts URL from multi-line WhatsApp/Google Maps share text', () => {
    const shareText =
      'Chai Sutta & Snacks Corner\n12th Main Rd, Indiranagar\nhttps://maps.app.goo.gl/demo-chai';
    expect(extractMapsUrl(shareText)).toBe('https://maps.app.goo.gl/demo-chai');
  });

  it('strips trailing punctuation from shared URLs', () => {
    expect(
      extractMapsUrl('Check this place: https://maps.app.goo.gl/demo-kirana).'),
    ).toBe('https://maps.app.goo.gl/demo-kirana');
  });

  it('picks the Google Maps URL even when a non-Google URL appears first in pasted text', () => {
    const pasted =
      'Website: https://mybakery.example.in Directions: https://maps.app.goo.gl/demo-chai';
    expect(extractMapsUrl(pasted)).toBe('https://maps.app.goo.gl/demo-chai');
  });

  it('throws EMPTY_INPUT when blank', () => {
    expect(() => extractMapsUrl('   ')).toThrowError(LinkResolutionError);
  });

  it('throws NO_URL_FOUND when no link is present', () => {
    expect(() => extractMapsUrl('Sri Lakshmi Kirana Store Pune')).toThrowError(
      LinkResolutionError,
    );
  });
});

describe('parseGoogleMapsUrl', () => {
  it('extracts ChIJ placeId, queryText, and pin coordinates from full Maps URL', () => {
    const url =
      'https://www.google.com/maps/place/Third+Wave+Coffee/@12.9718,77.6412,17z/data=!3m1!4b1!4m6!3m5!1sChIJN1t_tDeuEmsRUsoyG83frY4!8m2!3d12.971891!4d77.641154';
    const parsed = parseGoogleMapsUrl(url);
    expect(parsed.placeId).toBe('ChIJN1t_tDeuEmsRUsoyG83frY4');
    expect(parsed.queryText).toBe('Third Wave Coffee');
    expect(parsed.coords).toEqual({ lat: 12.971891, lng: 77.641154 });
  });

  it('extracts query_place_id param when present', () => {
    const url =
      'https://www.google.com/maps/search/?api=1&query=My+Shop&query_place_id=ChIJ1234567890abcdef';
    const parsed = parseGoogleMapsUrl(url);
    expect(parsed.placeId).toBe('ChIJ1234567890abcdef');
    expect(parsed.queryText).toBe('My Shop');
  });

  it('rejects generic map viewport URLs with no place or query', () => {
    expect(() =>
      parseGoogleMapsUrl('https://www.google.com/maps/@19.076,72.8777,12z'),
    ).toThrowError(LinkResolutionError);
  });

  it('rejects non-Google hosts', () => {
    expect(() =>
      parseGoogleMapsUrl('https://evil.example.com/maps/place/Test'),
    ).toThrowError(LinkResolutionError);
  });

  it('rejects lookalike Google domains such as google.evil.com', () => {
    expect(() =>
      parseGoogleMapsUrl('https://maps.google.evil.com/maps/place/Test'),
    ).toThrowError(LinkResolutionError);
  });

  it('accepts valid regional Google Maps domains like google.co.in', () => {
    const parsed = parseGoogleMapsUrl(
      'https://www.google.co.in/maps/place/VCR+Corner+Nest/@12.9129,77.6460,17z',
    );
    expect(parsed.queryText).toBe('VCR Corner Nest');
  });

  it('parses Google Search share results with kgmid and q', () => {
    const parsed = parseGoogleMapsUrl(
      'https://www.google.com/search?kgmid=/g/11q8g1qs0j&q=VCR+Corner+Nest&source=sh/x/loc/uni/m1/1',
    );
    expect(parsed.queryText).toBe('VCR Corner Nest');
  });

  it('parses Google Maps directions URLs (/maps/dir/) and review links (?placeid=)', () => {
    const dirParsed = parseGoogleMapsUrl(
      'https://www.google.com/maps/dir//Ganesh+Tea+Stall/@12.9718,77.6412,17z',
    );
    expect(dirParsed.queryText).toBe('Ganesh Tea Stall');
    expect(dirParsed.coords).toEqual({ lat: 12.9718, lng: 77.6412 });

    const reviewParsed = parseGoogleMapsUrl(
      'https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4',
    );
    expect(reviewParsed.placeId).toBe('ChIJN1t_tDeuEmsRUsoyG83frY4');
  });

  it('recognizes share.google, g.co, and g.page as allowed Google shorteners (REDIRECT_FAILED offline)', async () => {
    await expect(
      resolveListingInput('share.google/xi7sKdD4AttrAMh7g', { allowNetwork: false }),
    ).rejects.toMatchObject({ code: 'REDIRECT_FAILED' });

    await expect(
      resolveListingInput('https://g.co/kgs/abc123', { allowNetwork: false }),
    ).rejects.toMatchObject({ code: 'REDIRECT_FAILED' });

    await expect(
      resolveListingInput('https://g.page/r/myshop', { allowNetwork: false }),
    ).rejects.toMatchObject({ code: 'REDIRECT_FAILED' });
  });

  it('rejects oversized inputs to prevent memory/regex abuse', () => {
    const huge = `https://www.google.com/maps/place/${'a'.repeat(2100)}`;
    expect(() => extractMapsUrl(huge)).toThrowError(LinkResolutionError);
  });
});

describe('resolveMapsLink', () => {
  it('resolves mock presets offline without network calls', async () => {
    const resolved = await resolveMapsLink('https://maps.app.goo.gl/demo-society', {
      allowNetwork: false,
    });
    expect(resolved.resolutionMethod).toBe('mock_preset');
    expect(resolved.placeId).toBe('mock_demo-society');
  });
});

describe('resolveListingInput', () => {
  it('accepts plain shop name + area as a text_search fallback', async () => {
    const resolved = await resolveListingInput('Ganesh Kirana Store Kothrud Pune');
    expect(resolved.resolutionMethod).toBe('text_search');
    expect(resolved.queryText).toBe('Ganesh Kirana Store Kothrud Pune');
  });

  it('still rejects non-Google URLs strictly', async () => {
    await expect(
      resolveListingInput('https://evil.example.com/shop'),
    ).rejects.toThrowError(LinkResolutionError);
  });

  it('rejects very short inputs under 3 characters', async () => {
    await expect(resolveListingInput('ab')).rejects.toThrowError(
      LinkResolutionError,
    );
  });

  it('handles malformed percent encoding in place slugs without throwing URIError', () => {
    const parsed = parseGoogleMapsUrl(
      'https://www.google.com/maps/place/100%+Chai+Shop/@12.9718,77.6412,17z',
    );
    expect(parsed.queryText).toBe('100% Chai Shop');
  });
});

describe('SSRF protections & redirect loop limits', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('flags private/reserved IPv4 & IPv6 addresses while allowing public IPs', () => {
    expect(isPrivateOrReservedIpv4('127.0.0.1')).toBe(true);
    expect(isPrivateOrReservedIpv4('169.254.169.254')).toBe(true);
    expect(isPrivateOrReservedIpv4('10.0.0.1')).toBe(true);
    expect(isPrivateOrReservedIpv4('172.16.5.4')).toBe(true);
    expect(isPrivateOrReservedIpv4('192.168.1.1')).toBe(true);
    expect(isPrivateOrReservedIpv4('100.64.0.1')).toBe(true);
    expect(isPrivateOrReservedIpv4('142.250.193.14')).toBe(false);
    expect(isPrivateOrReservedIpv4('8.8.8.8')).toBe(false);

    expect(isPrivateOrReservedIp('::1')).toBe(true);
    expect(isPrivateOrReservedIp('::')).toBe(true);
    expect(isPrivateOrReservedIp('fc00::1')).toBe(true);
    expect(isPrivateOrReservedIp('fd12:3456::1')).toBe(true);
    expect(isPrivateOrReservedIp('fe80::1')).toBe(true);
    expect(isPrivateOrReservedIp('::ffff:127.0.0.1')).toBe(true);
    expect(isPrivateOrReservedIp('2607:f8b0:4005:80b::200e')).toBe(false);
  });

  it('blocks google.xyz, lookalike domains, @ userinfo bypasses, ports, and non-HTTPS schemes', async () => {
    await expect(
      resolveListingInput('https://google.xyz/maps/place/Test'),
    ).rejects.toMatchObject({ code: 'UNSUPPORTED_HOST' });

    await expect(
      resolveListingInput('https://maps.google.top/maps/place/Test'),
    ).rejects.toMatchObject({ code: 'UNSUPPORTED_HOST' });

    await expect(
      resolveListingInput('https://maps.google.com:8080/maps/place/Test'),
    ).rejects.toMatchObject({ code: 'UNSUPPORTED_HOST' });

    await expect(
      resolveListingInput('https://maps.app.goo.gl.evil.com/abc'),
    ).rejects.toMatchObject({ code: 'UNSUPPORTED_HOST' });

    await expect(
      resolveListingInput('https://maps.app.goo.gl@evil.com/maps/place/Test'),
    ).rejects.toMatchObject({ code: 'UNSUPPORTED_HOST' });

    await expect(
      resolveListingInput('javascript:alert(1)'),
    ).rejects.toMatchObject({ code: 'UNSUPPORTED_HOST' });

    await expect(
      resolveListingInput('ftp://127.0.0.1/place'),
    ).rejects.toMatchObject({ code: 'UNSUPPORTED_HOST' });

    expect(() =>
      parseGoogleMapsUrl('ftp://maps.google.com/maps/place/Test'),
    ).toThrowError(LinkResolutionError);
  });

  it('rejects redirects to loopback, metadata, or private IP targets', async () => {
    for (const target of [
      'http://127.0.0.1/latest',
      'http://169.254.169.254/latest/meta-data/',
      'https://10.0.0.5/internal',
    ]) {
      vi.stubGlobal(
        'fetch',
        vi.fn().mockResolvedValueOnce(
          new Response(null, { status: 302, headers: { location: target } }),
        ),
      );

      await expect(
        resolveMapsLink('https://maps.app.goo.gl/some-shop'),
      ).rejects.toMatchObject({ code: 'UNSUPPORTED_HOST' });
    }
  });

  it('enforces maximum redirect hop limit and reports expired short links clearly', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async () =>
        new Response(null, {
          status: 302,
          headers: { location: 'https://maps.app.goo.gl/loop-next' },
        }),
      ),
    );

    await expect(
      resolveMapsLink('https://maps.app.goo.gl/loop-start'),
    ).rejects.toMatchObject({ code: 'REDIRECT_FAILED' });

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValueOnce(new Response('ok', { status: 200 })),
    );

    await expect(
      resolveMapsLink('https://maps.app.goo.gl/expired-link'),
    ).rejects.toMatchObject({ code: 'REDIRECT_FAILED' });
  });
});
