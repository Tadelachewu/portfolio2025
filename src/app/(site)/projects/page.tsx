import type { Metadata } from 'next';
import { ProjectsPage } from '@/components/section-pages';
import { pageFromSearchParam } from '@/lib/page-param';

type Props = { searchParams: Promise<{ page?: string | string[] }> };

const DESCRIPTION = 'Projects by Tadele Mesfin: an AI scientific calculator with MCP, a CV maker web app, Flutter apps, RAG and Telegram bots, and banking systems for NIB Bank.';

// Each page of the project list (?page=2, ...) is its own indexable URL.
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = pageFromSearchParam((await searchParams).page);
  return page === 1
    ? { title: 'Projects', description: DESCRIPTION, alternates: { canonical: '/projects' } }
    : { title: `Projects (Page ${page})`, description: DESCRIPTION, alternates: { canonical: `/projects?page=${page}` } };
}

export default async function Page({ searchParams }: Props) {
  const page = pageFromSearchParam((await searchParams).page);
  return <ProjectsPage initialPage={page} />;
}
