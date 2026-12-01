import type { Metadata } from 'next';
import { AboutPage } from '@/components/section-pages';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Tadele Mesfin Belay, a software engineer from Mertule Mariam, Sar Midir, Ethiopia, working on full-stack development, AI and cybersecurity.',
  alternates: { canonical: '/about' },
};

export default function Page() {
  return <AboutPage />;
}
