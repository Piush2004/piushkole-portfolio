import { MetadataRoute } from 'next';
import { profile } from '@/data/profile';
import { getSiteUrl } from '@/lib/utils';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...[
      '/about',
      '/skills',
      '/projects',
      '/services',
      '/contact',
      ...profile.projects.flatMap(({ id }) => [`/projects/${id}`, `/projects/${id}/how-it-works`]),
    ].map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
