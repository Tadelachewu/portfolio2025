'use client';

import { useEffect } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Keeps the favicon in sync with the profile picture an admin uploads (stored in localStorage).
// The default icon comes from the metadata in app/layout.tsx; this only swaps it in the browser.
export default function DynamicFavicon() {
  useEffect(() => {
    const setIcon = (url: string) => {
      document.querySelectorAll("link[rel='icon'], link[rel='shortcut icon'], link[rel='apple-touch-icon']")
        .forEach((link) => link.setAttribute('href', url));
    };

    const handleStorageChange = () => {
      const images = JSON.parse(localStorage.getItem('placeholderImages') || JSON.stringify(PlaceHolderImages));
      const newProfilePic = images.find((p: any) => p.id === 'profile-picture');
      if (!newProfilePic) return;

      // Check if uploaded image exists; if not, fall back to originalImageUrl or default
      const tryUrl = newProfilePic.imageUrl;
      const original = newProfilePic.originalImageUrl || null;
      (async () => {
        try {
          const res = await fetch(tryUrl, { method: 'HEAD' });
          if (res.ok) {
            setIcon(tryUrl);
            return;
          }
        } catch (e) {
          // ignore
        }
        const ok = await new Promise<boolean>((resolve) => {
          const img = new window.Image();
          img.onload = () => resolve(true);
          img.onerror = () => resolve(false);
          img.src = tryUrl;
        });
        if (ok) setIcon(tryUrl);
        else if (original) setIcon(original);
        else setIcon('/favicon.ico');
      })();
    };

    // Listen for custom event from about-section
    window.addEventListener('storage', handleStorageChange);

    // Initial load from localStorage
    handleStorageChange();

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return null;
}
