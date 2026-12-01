import type { Metadata } from 'next';
import { SkillsPage } from '@/components/section-pages';

export const metadata: Metadata = {
  title: 'Skills',
  description: 'Technical skills of Tadele Mesfin: React, Next.js, Flutter, Node.js, NestJS, Python, FastAPI, SQL Server, PostgreSQL, Docker, AI and MCP.',
  alternates: { canonical: '/skills' },
};

export default function Page() {
  return <SkillsPage />;
}
