import type { Metadata } from 'next';
import { PostsPage } from '@/components/section-pages';

export const metadata: Metadata = {
  title: 'News & Ideas',
  description: 'Articles by Tadele Mesfin on security updates, MCP and APIs, DevOps, generative AI, web development and technology in Ethiopia.',
  alternates: { canonical: '/posts' },
};

export default function Page() {
  return <PostsPage />;
}
