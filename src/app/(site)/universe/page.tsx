import type { Metadata } from 'next';
import UniverseSection from '@/components/universe-section';
import { PERSON_ID } from '@/lib/profile';
import { SITE_URL } from '@/lib/site';
import { FAVORITES, PEOPLE, TECH_ASPIRATIONS, UNIVERSE_IMAGES } from '@/lib/universe';

export const metadata: Metadata = {
  title: 'My Personal Universe',
  description:
    'Tadele Mesfin’s favorites (Ethiopian traditional songs, comedy, reading, tech news and new tools) and aspirations: the hero Belay Zeleke, the scientist Kitaw Ejigu, and aviation.',
  keywords: ['Tadele Mesfin', 'Belay Zeleke', 'በላይ ዘለቀ', 'Kitaw Ejigu', 'ቅጣው እጅጉ', 'Ethiopian traditional music', 'Ethiopian Airlines Boeing 787', 'aviation'],
  alternates: { canonical: '/universe' },
};

const absolute = (src: string) => new URL(src, SITE_URL).toString();

// Describes the page for search engines and AI: whose page it is, the people it is about
// (linked to their Wikipedia articles) and the photos with their licenses and credits.
const universeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/universe#page`,
  url: `${SITE_URL}/universe`,
  name: 'My Personal Universe',
  about: { '@id': PERSON_ID },
  author: { '@id': PERSON_ID },
  mentions: [
    ...PEOPLE.map((person) => ({
      '@type': 'Person',
      name: person.fullName ?? person.name,
      alternateName: [person.name, person.nameAmharic],
      description: person.summary,
      sameAs: person.wikipedia,
      ...(person.image && { image: absolute(person.image.src) }),
    })),
    ...TECH_ASPIRATIONS.map((tech) => ({ '@type': 'Thing', name: tech.title, description: tech.summary })),
    ...FAVORITES.map((fav) => ({ '@type': 'Thing', name: fav.title, description: fav.description })),
  ],
  image: UNIVERSE_IMAGES.map((image) => ({
    '@type': 'ImageObject',
    contentUrl: absolute(image.src),
    caption: image.alt,
    width: image.width,
    height: image.height,
    ...(image.credit && {
      creditText: image.credit.author,
      creator: { '@type': 'Person', name: image.credit.author },
      license: image.credit.licenseUrl,
      acquireLicensePage: image.credit.sourceUrl,
    }),
  })),
};

export default function Page() {
  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(universeJsonLd) }}
      />
      <UniverseSection />
    </div>
  );
}
