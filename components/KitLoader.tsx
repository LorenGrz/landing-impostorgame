'use client';

import { useEffect } from 'react';

// The taste kit's motion layer (hero entrance) and moments loader rewrite parts of the DOM
// (the h1's word masks, the iris stage). Loading them after React hydrates keeps that out of
// hydration; the head line in layout.tsx shows the hero by CSS if they come later than 700ms.
export default function KitLoader({ base }: { base: string }) {
  useEffect(() => {
    for (const file of ['motion/motion.js', 'moments/moments.js']) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = `${base}/assets/${file}`;
      document.body.append(script);
    }
  }, [base]);
  return null;
}
