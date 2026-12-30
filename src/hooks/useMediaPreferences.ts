'use client';

import { useEffect, useState } from 'react';
import { isWebGLSupported } from '@/lib/webgl';

export interface MediaPreferences {
  isHydrated: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  isTabletOrSmaller: boolean;
  webglSupported: boolean;
}

export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>({
    isHydrated: false,
    prefersReducedMotion: false,
    isMobile: false,
    isTabletOrSmaller: false,
    webglSupported: true,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const tabletQuery = window.matchMedia('(max-width: 1023px)');
    const webgl = isWebGLSupported();

    const sync = () => {
      setPrefs({
        isHydrated: true,
        prefersReducedMotion: motionQuery.matches,
        isMobile: mobileQuery.matches,
        isTabletOrSmaller: tabletQuery.matches,
        webglSupported: webgl,
      });
    };

    sync();

    motionQuery.addEventListener('change', sync);
    mobileQuery.addEventListener('change', sync);
    tabletQuery.addEventListener('change', sync);

    return () => {
      motionQuery.removeEventListener('change', sync);
      mobileQuery.removeEventListener('change', sync);
      tabletQuery.removeEventListener('change', sync);
    };
  }, []);

  return prefs;
}
