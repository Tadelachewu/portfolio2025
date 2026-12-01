
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from '@/components/theme-provider';
import DynamicFavicon from '@/components/dynamic-favicon';
import { AuthProvider } from '@/hooks/use-auth';
import { HOMETOWN, NAME_AMHARIC, NAME_AMHARIC_SHORT, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL, SOCIAL_LINKS } from '@/lib/site';
import { PERSON_ID, PERSON_IMAGE } from '@/lib/profile';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: 'Tadele Mesfin Belay', url: SITE_URL }],
  creator: 'Tadele Mesfin Belay',
  keywords: [
    'Tadele Mesfin', 'Tadele Mesfin Belay', NAME_AMHARIC, NAME_AMHARIC_SHORT, 'Software Engineer', 'Full-Stack Developer', 'Ethiopia',
    'Mertule Mariam', 'Mertule Maryam', 'Sar Midir', 'East Gojjam', 'Amhara',
    'Software Engineer from Mertule Mariam', 'Software Engineer from Sar Midir',
    'Next.js', 'Flutter', 'AI', 'MCP', 'Telegram Bot', 'NIB Bank', 'Portfolio',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  // Icons come from files in src/app: favicon.ico, icon.png (square face crop for Google results)
  // and apple-icon.png (phone home screen). DynamicFavicon still swaps in an uploaded photo in the browser.
};

// Tells search engines who this site is about, so they can link it to the social profiles below.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Tadele Mesfin Belay',
  alternateName: ['Tadele Mesfin', NAME_AMHARIC, NAME_AMHARIC_SHORT],
  jobTitle: 'Software Engineer',
  url: SITE_URL,
  image: new URL(PERSON_IMAGE, SITE_URL).toString(),
  description: SITE_DESCRIPTION,
  worksFor: { '@type': 'Organization', name: 'NIB International Bank' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Bahir Dar University' },
  homeLocation: {
    '@type': 'Place',
    name: `${HOMETOWN.town}, ${HOMETOWN.district}, ${HOMETOWN.country}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: HOMETOWN.town,
      addressRegion: `${HOMETOWN.district}, ${HOMETOWN.zone}, ${HOMETOWN.region}`,
      addressCountry: 'ET',
    },
  },
  nationality: { '@type': 'Country', name: HOMETOWN.country },
  knowsAbout: ['Full-Stack Development', 'Next.js', 'Flutter', 'Artificial Intelligence', 'Model Context Protocol', 'Cybersecurity'],
  sameAs: SOCIAL_LINKS,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <DynamicFavicon />
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
