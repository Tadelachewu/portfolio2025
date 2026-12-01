import type { Metadata } from 'next';
import { EducationPage } from '@/components/section-pages';

export const metadata: Metadata = {
  title: 'Education',
  description: 'Education of Tadele Mesfin: BSc in Computer Science from Bahir Dar University and Agile Certified Practitioner (ACP) training.',
  alternates: { canonical: '/education' },
};

export default function Page() {
  return <EducationPage />;
}
