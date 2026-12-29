'use client';

import { useEffect } from 'react';

/** The embed page lives in an iframe over someone else's site, so it must not paint a background. */
export function TransparentBody() {
  useEffect(() => {
    const prev = [document.documentElement.style.background, document.body.style.background];
    document.documentElement.style.background = 'transparent';
    document.body.style.background = 'transparent';
    return () => {
      document.documentElement.style.background = prev[0];
      document.body.style.background = prev[1];
    };
  }, []);
  return null;
}
