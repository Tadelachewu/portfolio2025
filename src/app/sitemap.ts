import type { MetadataRoute } from 'next';
import { posts } from '@/app/portfolio-data';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = posts.reduce((latest, post) => (post.date > latest ? post.date : latest), '');

  return [
    {
      url: SITE_URL,
      lastModified: latestPost ? new Date(latestPost) : new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/posts/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
