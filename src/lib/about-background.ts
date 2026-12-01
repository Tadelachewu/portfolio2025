import fs from 'node:fs';
import path from 'node:path';

// Background photo of the About section. Server-only: it checks public/storage when the page
// is built, so the photo is in the HTML (indexable by Google Images and AI) instead of being
// found by the browser later. Replace public/storage/tade-bg.jpg (or .png) to change the photo.

const CANDIDATES = ['/storage/tade-bg.jpg', '/storage/tade-bg.png'];

// Describes the photo for search engines, screen readers and AI. Update it if the photo changes,
// or to name the people and the place.
export const ABOUT_BACKGROUND_ALT = 'Three young men in traditional Ethiopian dress outside a rural home in Ethiopia';

export type AboutBackground = { src: string; alt: string };

export function getAboutBackground(): AboutBackground | null {
  const src = CANDIDATES.find((file) => fs.existsSync(path.join(process.cwd(), 'public', file)));
  return src ? { src, alt: ABOUT_BACKGROUND_ALT } : null;
}
