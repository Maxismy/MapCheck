import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/config/site';
import { GUIDES, type GuideSlug } from '@/lib/content/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const guideSlugs = Object.keys(GUIDES) as GuideSlug[];

  return [
    {
      url: siteUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteUrl}/create-listing`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/guides`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...guideSlugs.map((slug) => ({
      url: `${siteUrl}/guides/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${siteUrl}/how-we-calculate`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${siteUrl}/terms`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}
