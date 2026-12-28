'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from './track';

/**
 * A RecodeIT capability diagram (<figure class="rl-visual">). Its SVG animations (the moving dots) start
 * paused and run only while the figure is on screen; .is-live marks that state, as on the original page.
 */
export default function LiveVisual({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const svg = el.querySelector('svg');
    const still = prefersReducedMotion();
    try { svg?.pauseAnimations(); } catch { /* No SMIL support: nothing to pause */ }
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        setLive(entry.isIntersecting);
        if (still || !svg) continue;
        try {
          if (entry.isIntersecting) svg.unpauseAnimations();
          else svg.pauseAnimations();
        } catch { /* No SMIL support */ }
      }
    }, { threshold: 0.3 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return <figure ref={ref} className={`rl-visual${live ? ' is-live' : ''}`}>{children}</figure>;
}
