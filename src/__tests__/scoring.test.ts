import { describe, expect, it } from 'vitest';
import { generateDeterministicActions } from '@/lib/audit/actions';
import { scoreListing } from '@/lib/audit/scoring';
import { resolveMapsLink } from '@/lib/maps/link-resolver';
import { MockDataProvider } from '@/lib/providers/mock-provider';

describe('scoreListing & actions', () => {
  it('applies N/A-aware scoring for residential societies without website or hours', async () => {
    const provider = new MockDataProvider();
    const resolved = await resolveMapsLink('https://maps.app.goo.gl/demo-society');
    const { listing, competitors } = await provider.resolveListingAndCompetitors(resolved);

    const result = scoreListing(listing, competitors);
    expect(result.categoryBucket).toBe('society');

    const profileSection = result.sections.find((s) => s.id === 'profile');
    expect(profileSection?.score).toBe(100);
    expect(
      profileSection?.checks.find((c) => c.id === 'profile_hours')?.status,
    ).toBe('na');
    expect(
      profileSection?.checks.find((c) => c.id === 'profile_website')?.status,
    ).toBe('na');
    expect(result.overallScore).toBeGreaterThanOrEqual(75);
  });

  it('penalizes a shop missing hours, photos, and reviews and produces prioritized actions', async () => {
    const provider = new MockDataProvider();
    const resolved = await resolveMapsLink('https://maps.app.goo.gl/demo-kirana');
    const { listing, competitors } = await provider.resolveListingAndCompetitors(resolved);

    const result = scoreListing(listing, competitors);
    expect(result.categoryBucket).toBe('shop');
    expect(result.scoreBand).toBe('needs_work');
    expect(result.overallScore).toBeLessThan(50);

    const actions = generateDeterministicActions(
      listing,
      result.categoryBucket,
      result.sections,
      result.competitors,
    );
    expect(actions.length).toBeGreaterThanOrEqual(5);
    expect(actions.length).toBeLessThanOrEqual(8);
    expect(actions[0].id).toBe('act_hours');
  });

  it('scores a complete, high-rated salon in the Good band with at least 5 actions', async () => {
    const provider = new MockDataProvider();
    const resolved = await resolveMapsLink('https://maps.app.goo.gl/demo-salon');
    const { listing, competitors } = await provider.resolveListingAndCompetitors(resolved);

    const result = scoreListing(listing, competitors);
    expect(result.scoreBand).toBe('good');
    expect(result.overallScore).toBeGreaterThanOrEqual(85);

    const actions = generateDeterministicActions(
      listing,
      result.categoryBucket,
      result.sections,
      result.competitors,
    );
    expect(actions.length).toBeGreaterThanOrEqual(5);
  });
});
