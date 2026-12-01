import type { Metadata } from 'next';
import { ExperiencePage } from '@/components/section-pages';

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Work experience of Tadele Mesfin: Junior Software Engineer at NIB Bank and Junior IT Officer at ET Inclusive Finance Technology.',
  alternates: { canonical: '/experience' },
};

export default function Page() {
  return <ExperiencePage />;
}
