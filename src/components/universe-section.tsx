'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, ExternalLink, Heart, Laugh, Music, Newspaper, Plane, Sparkles, Star, Users } from 'lucide-react';
import SectionHeader from '@/components/section-header';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FAVORITES, PEOPLE, TECH_ASPIRATIONS, type ImageCredit } from '@/lib/universe';

const FAVORITE_ICONS: Record<string, React.ElementType> = {
  'traditional-songs': Music,
  comedy: Laugh,
  reading: BookOpen,
  'tech-news': Newspaper,
  'explore-tools': Compass,
};

const TABS = ['favorites', 'aspirations'] as const;
type Tab = (typeof TABS)[number];

// Required attribution for the Wikimedia Commons photos.
function Credit({ credit }: { credit: ImageCredit }) {
  return (
    <span className="text-xs text-muted-foreground">
      Photo:{' '}
      <a href={credit.sourceUrl} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
        {credit.author}
      </a>
      ,{' '}
      <a href={credit.licenseUrl} target="_blank" rel="noreferrer license" className="underline-offset-2 hover:underline">
        {credit.license}
      </a>
      , via Wikimedia Commons
    </span>
  );
}

function initials(name: string) {
  return name.split(' ').map((part) => part[0]).join('').slice(0, 2);
}

export default function UniverseSection() {
  const [tab, setTab] = useState<Tab>('favorites');

  // Lets links such as /universe#aspirations open the right tab.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if ((TABS as readonly string[]).includes(hash)) setTab(hash as Tab);
  }, []);

  const changeTab = (value: string) => {
    setTab(value as Tab);
    window.history.replaceState(null, '', `#${value}`);
  };

  return (
    <section id="universe" className="py-16 md:py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Beyond code"
          icon={Sparkles}
          title="My Personal Universe"
          description="The music, laughs, reading and tools Tadele Mesfin enjoys, and the people and technology that inspire Tadele's goals."
        />

        <Tabs value={tab} onValueChange={changeTab}>
          <TabsList className="mb-10 h-auto w-full justify-start gap-1 rounded-full p-1.5 sm:w-auto">
            <TabsTrigger value="favorites" className="flex-1 rounded-full px-5 py-2 sm:flex-none">
              <Heart className="mr-2 h-4 w-4" aria-hidden="true" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="aspirations" className="flex-1 rounded-full px-5 py-2 sm:flex-none">
              <Star className="mr-2 h-4 w-4" aria-hidden="true" />
              Aspirations
            </TabsTrigger>
          </TabsList>

          {/* forceMount keeps both tabs in the HTML, so search engines and AI read all of it; CSS hides the inactive one. */}
          <TabsContent value="favorites" forceMount className="mt-0 data-[state=inactive]:hidden">
            <h2 className="sr-only">Favorites</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FAVORITES.map((fav) => {
                const Icon = FAVORITE_ICONS[fav.id] ?? Heart;
                return (
                  <article key={fav.id} className="flex flex-col rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/15 text-primary-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold">{fav.title}</h3>
                    {fav.titleAmharic && (
                      <p lang="am" className="text-sm text-muted-foreground">{fav.titleAmharic}</p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{fav.description}</p>
                    {fav.items.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {fav.items.map((item) => (
                          <li key={item}><Badge variant="secondary" className="font-medium">{item}</Badge></li>
                        ))}
                      </ul>
                    )}
                    {fav.link && (
                      <Link href={fav.link.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-primary-ink underline-offset-4 hover:underline">
                        {fav.link.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="aspirations" forceMount className="mt-0 space-y-14 data-[state=inactive]:hidden">
            <section aria-labelledby="people-heading">
              <h2 id="people-heading" className="mb-6 flex items-center gap-2 text-xl font-semibold sm:text-2xl">
                <Users className="h-5 w-5 text-primary-ink" aria-hidden="true" />
                People
              </h2>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {PEOPLE.map((person) => (
                  <article key={person.id} className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm sm:flex-row">
                    <figure className="relative flex-shrink-0 sm:w-48">
                      {person.image ? (
                        <>
                          <div className="relative aspect-[4/5] w-full sm:aspect-auto sm:h-full sm:min-h-[16rem]">
                            <Image
                              src={person.image.src}
                              alt={person.image.alt}
                              fill
                              sizes="(min-width: 640px) 192px, 100vw"
                              className="object-cover object-top"
                            />
                          </div>
                          <figcaption className="sr-only">{person.image.alt}</figcaption>
                        </>
                      ) : (
                        <div
                          aria-hidden="true"
                          className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-primary/30 to-accent/30 text-5xl font-bold text-primary-ink sm:aspect-auto sm:h-full sm:min-h-[16rem]"
                        >
                          {initials(person.name)}
                        </div>
                      )}
                    </figure>
                    <div className="flex flex-1 flex-col p-6">
                      <Badge className="mb-3 w-fit">{person.role}</Badge>
                      <h3 className="text-xl font-semibold">{person.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        <span lang="am">{person.nameAmharic}</span>
                        {person.fullName && <> · {person.fullName}</>}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/90">{person.summary}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        <span className="font-medium text-foreground">What inspires Tadele:</span> {person.whyItMatters}
                      </p>
                      <div className="mt-auto flex flex-col gap-2 pt-4">
                        <a href={person.wikipedia} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary-ink underline-offset-4 hover:underline">
                          Read more on Wikipedia
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        {person.image?.credit && <Credit credit={person.image.credit} />}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="tech-heading">
              <h2 id="tech-heading" className="mb-6 flex items-center gap-2 text-xl font-semibold sm:text-2xl">
                <Plane className="h-5 w-5 text-primary-ink" aria-hidden="true" />
                Technology
              </h2>
              {TECH_ASPIRATIONS.map((tech) => (
                <article key={tech.id} className="rounded-xl border bg-card p-6 shadow-sm">
                  <h3 className="text-xl font-semibold">{tech.title}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">{tech.summary}</p>
                  {/* A single photo is shown wide; several photos form a grid. */}
                  <div className={tech.images.length > 1 ? 'mt-6 grid grid-cols-1 gap-5 md:grid-cols-3' : 'mt-6 max-w-3xl'}>
                    {tech.images.map((image) => (
                      <figure key={image.src} className="overflow-hidden rounded-lg border bg-muted/40">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          sizes={tech.images.length > 1 ? '(min-width: 768px) 33vw, 100vw' : '(min-width: 768px) 768px, 100vw'}
                          className="aspect-[3/2] h-auto w-full object-cover"
                        />
                        <figcaption className="space-y-1 p-3">
                          <span className="block text-sm">{image.alt}</span>
                          {image.credit && <Credit credit={image.credit} />}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </article>
              ))}
            </section>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
