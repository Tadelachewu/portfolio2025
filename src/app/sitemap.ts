import type { MetadataRoute } from 'next';
import { posts } from '@/app/portfolio-data';
import { SECTIONS, sectionHref } from '@/lib/sections';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = posts.reduce((latest, post) => (post.date > latest ? post.date : latest), '');
  const lastModified = latestPost ? new Date(latestPost) : new Date();

  return [
    ...SECTIONS.map((section) => ({
      url: section === 'home' ? SITE_URL : `${SITE_URL}${sectionHref(section)}`,
      lastModified,
      changeFrequency: section === 'home' || section === 'posts' ? ('weekly' as const) : ('monthly' as const),
      priority: section === 'home' ? 1 : 0.9,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/posts/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
