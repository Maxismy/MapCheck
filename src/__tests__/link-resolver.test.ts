import { describe, expect, it } from 'vitest';
import {
  extractMapsUrl,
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

  it('recognizes share.google, g.co, and g.page as allowed Google shorteners', async () => {
    await expect(
      resolveListingInput('share.google/xi7sKdD4AttrAMh7g', { allowNetwork: false }),
    ).rejects.toThrowError(LinkResolutionError);

    await expect(
      resolveListingInput('https://g.co/kgs/abc123', { allowNetwork: false }),
    ).rejects.toThrowError(LinkResolutionError);

    await expect(
      resolveListingInput('https://g.page/r/myshop', { allowNetwork: false }),
    ).rejects.toThrowError(LinkResolutionError);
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
});
