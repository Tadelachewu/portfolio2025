export type Section = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'posts' | 'contact';

export const SECTIONS: Section[] = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'posts', 'contact'];

// Every section has its own URL so search engines can index it: '/' for home, '/<section>' otherwise.
export function sectionHref(section: Section): string {
  return section === 'home' ? '/' : `/${section}`;
}

export function sectionFromPathname(pathname: string): Section {
  const segment = pathname.split('/')[1] ?? '';
  return (SECTIONS as string[]).includes(segment) ? (segment as Section) : 'home';
}
