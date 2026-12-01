import type { Metadata } from 'next';
import { AboutPage } from '@/components/section-pages';
import { FAQS, PERSON_ID } from '@/lib/profile';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Tadele Mesfin Belay, a software engineer from Mertule Mariam, Sar Midir, Ethiopia, working on full-stack development, AI and cybersecurity.',
  alternates: { canonical: '/about' },
};

// Marks this page as Tadele's profile and exposes the FAQ as question/answer pairs.
// The Person itself is defined once in app/layout.tsx and referenced here by its @id.
const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/about#profile`,
      url: `${SITE_URL}/about`,
      name: 'About Tadele Mesfin',
      mainEntity: { '@id': PERSON_ID },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/about#faq`,
      url: `${SITE_URL}/about`,
      about: { '@id': PERSON_ID },
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutPage />
    </>
  );
}
