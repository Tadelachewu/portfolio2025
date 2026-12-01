// Content of the "My Personal Universe" page (/universe): favorites and aspirations.
// The page, its structured data, the sitemap and /llms.txt all read from here.

export type ImageCredit = {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string; // Wikimedia Commons file page
};

export type UniverseImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  // Required for Wikimedia Commons photos; leave out for photos you own or added yourself.
  credit?: ImageCredit;
};

export type Favorite = {
  id: string;
  title: string;
  titleAmharic?: string;
  description: string;
  // Specific favorites (artists, comedians, books, sites, tools). Add names here and they appear as tags.
  items: string[];
  link?: { href: string; label: string };
};

export type Inspiration = {
  id: string;
  name: string;
  fullName?: string;
  nameAmharic: string;
  role: string; // shown as the category badge
  summary: string;
  whyItMatters: string;
  wikipedia: string;
  image?: UniverseImage;
};

export type TechAspiration = {
  id: string;
  title: string;
  summary: string;
  images: UniverseImage[];
};

const CC_BY_SA_2 = { license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/' };
const CC_BY_SA_4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };

export const FAVORITES: Favorite[] = [
  {
    id: 'traditional-songs',
    title: 'Traditional songs',
    titleAmharic: 'ባህላዊ ዘፈኖች',
    description: 'Ethiopian traditional music, the sound of home and of the culture Tadele grew up in.',
    items: [],
  },
  {
    id: 'comedy',
    title: 'Comedy',
    titleAmharic: 'ኮሜዲ',
    description: 'Ethiopian and international comedy, for a good laugh after a long day of coding.',
    items: [],
  },
  {
    id: 'reading',
    title: 'Reading',
    titleAmharic: 'ንባብ',
    description: 'Books and long articles that teach something new, in technology and beyond.',
    items: [],
  },
  {
    id: 'tech-news',
    title: 'Tech news',
    titleAmharic: 'የቴክኖሎጂ ዜና',
    description: 'Following software releases, security patches and AI news, the same topics covered in News & Ideas.',
    items: [],
    link: { href: '/posts', label: 'Read News & Ideas' },
  },
  {
    id: 'explore-tools',
    title: 'Exploring tools',
    titleAmharic: 'አዳዲስ መሳሪያዎችን መሞከር',
    description: 'Trying new developer tools, frameworks and AI tools, then building real projects with them.',
    items: [],
    link: { href: '/projects', label: 'See the projects' },
  },
];

export const PEOPLE: Inspiration[] = [
  {
    id: 'belay-zeleke',
    name: 'Belay Zeleke',
    fullName: 'Belay Zeleke Lakew',
    nameAmharic: 'በላይ ዘለቀ',
    role: 'Hero',
    summary:
      'Belay Zeleke was an Ethiopian patriot from Bichena in Gojjam who led the Arbegnoch resistance in Gojjam against the Italian occupation of Ethiopia (1936–1941). He died in 1945 and is remembered across Ethiopia as a hero.',
    whyItMatters:
      'Belay Zeleke had no modern schooling and came from a farming family. He was not a king or a noble by birth, yet he rose to lead the resistance. ' +
      'He put himself first in the face of death and hunger, before the fighters he led: courage, humility and leadership by example.',
    wikipedia: 'https://en.wikipedia.org/wiki/Belay_Zeleke',
    image: {
      src: '/images/universe/belay-zeleke.jpg',
      alt: 'Belay Zeleke, Ethiopian patriot and resistance leader, with fellow fighters (about 1940)',
      width: 432,
      height: 640,
      credit: {
        author: 'Unknown photographer (about 1940)',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Belay_Zeleke.jpg',
      },
    },
  },
  {
    id: 'kitaw-ejigu',
    name: 'Kitaw Ejigu',
    nameAmharic: 'ኪታው እጅጉ',
    role: 'Scientist',
    summary:
      'Kitaw Ejigu (1948–2006) was an Ethiopian-American aerospace engineer from Bonga, Kaffa, who worked on spacecraft and satellite systems engineering for NASA. He is often called Ethiopia’s first aerospace scientist.',
    whyItMatters: 'Proof that an Ethiopian engineer can reach the frontier of science and technology.',
    wikipedia: 'https://en.wikipedia.org/wiki/Kitaw_Ejigu',
    image: {
      src: '/images/universe/kitaw-ejigu.jpg',
      alt: 'Kitaw Ejigu, Ethiopian-American aerospace engineer, standing between the Ethiopian and United States flags',
      width: 451,
      height: 671,
    },
  },
];

export const TECH_ASPIRATIONS: TechAspiration[] = [
  {
    id: 'aviation',
    title: 'Aviation and aerospace',
    summary:
      'Aircraft like the Boeing 787 Dreamliner bring together software, electronics and engineering at the highest level. Ethiopian Airlines flies them from Addis Ababa to the world.',
    images: [
      {
        src: '/images/universe/ethiopian-airlines-boeing-787-et-aou-takeoff.jpg',
        alt: 'Ethiopian Airlines Boeing 787-8 Dreamliner ET-AOU climbing after takeoff from Hong Kong',
        width: 1280,
        height: 853,
        credit: { author: 'Windmemories', ...CC_BY_SA_4, sourceUrl: 'https://commons.wikimedia.org/wiki/File:20231210_Boeing_787-8_of_Ethiopian_Airlines_(ET-AOU)_taking_off_at_HKG.jpg' },
      },
      {
        src: '/images/universe/ethiopian-airlines-boeing-787-et-aos.jpg',
        alt: 'Ethiopian Airlines Boeing 787-8 Dreamliner ET-AOS at Addis Ababa Bole International Airport',
        width: 1280,
        height: 853,
        credit: { author: 'Alan Wilson', ...CC_BY_SA_2, sourceUrl: 'https://commons.wikimedia.org/wiki/File:Boeing_787-8_%E2%80%98ET-AOS%E2%80%99_Ethiopian_Airlines_(21685586513).jpg' },
      },
      {
        src: '/images/universe/ethiopian-airlines-boeing-787-et-aoq.jpg',
        alt: 'Ethiopian Airlines Boeing 787-8 Dreamliner ET-AOQ',
        width: 1200,
        height: 800,
        credit: { author: 'Anna Zvereva', ...CC_BY_SA_2, sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ethiopian_Airlines,_ET-AOQ,_Boeing_787-8_Dreamliner_(16269070208).jpg' },
      },
    ],
  },
];

// Every image on the page, for the sitemap and structured data.
export const UNIVERSE_IMAGES: UniverseImage[] = [
  ...PEOPLE.flatMap((person) => (person.image ? [person.image] : [])),
  ...TECH_ASPIRATIONS.flatMap((tech) => tech.images),
];
