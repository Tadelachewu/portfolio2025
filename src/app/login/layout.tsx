import type { Metadata } from 'next';

// The admin login is not for visitors, so keep it out of search results.
export const metadata: Metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
