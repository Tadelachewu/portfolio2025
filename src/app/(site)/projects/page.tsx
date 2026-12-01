import type { Metadata } from 'next';
import { ProjectsPage } from '@/components/section-pages';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Projects by Tadele Mesfin: an AI scientific calculator with MCP, a CV maker web app, Flutter apps, RAG and Telegram bots, and banking systems for NIB Bank.',
  alternates: { canonical: '/projects' },
};

export default function Page() {
  return <ProjectsPage />;
}
