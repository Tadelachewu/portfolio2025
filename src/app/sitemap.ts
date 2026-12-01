import type { MetadataRoute } from 'next';
import { posts, projects } from '@/app/portfolio-data';
import { POSTS_PER_PAGE, PROJECTS_PER_PAGE } from '@/lib/page-param';
import { SECTIONS, sectionHref } from '@/lib/sections';

// Extra list pages (?page=2, ...) so items past the first page are found too.
function laterPages(path: string, itemCount: number, pageSize: number) {
  const totalPages = Math.ceil(itemCount / pageSize);
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => `${SITE_URL}${path}?page=${i + 2}`);
}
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
    ...[...laterPages('/projects', projects.length, PROJECTS_PER_PAGE), ...laterPages('/posts', posts.length, POSTS_PER_PAGE)].map((url) => ({
      url,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/posts/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
