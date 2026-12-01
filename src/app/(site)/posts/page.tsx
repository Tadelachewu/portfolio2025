import type { Metadata } from 'next';
import { PostsPage } from '@/components/section-pages';
import { pageFromSearchParam } from '@/lib/page-param';

type Props = { searchParams: Promise<{ page?: string | string[] }> };

const DESCRIPTION = 'Articles by Tadele Mesfin on security updates, MCP and APIs, DevOps, generative AI, web development and technology in Ethiopia.';

// Each page of the post list (?page=2, ...) is its own indexable URL.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = pageFromSearchParam((await searchParams).page);
  return page === 1
    ? { title: 'News & Ideas', description: DESCRIPTION, alternates: { canonical: '/posts' } }
    : { title: `News & Ideas (Page ${page})`, description: DESCRIPTION, alternates: { canonical: `/posts?page=${page}` } };
}

export default async function Page({ searchParams }: Props) {
  const page = pageFromSearchParam((await searchParams).page);
  return <PostsPage initialPage={page} />;
}
