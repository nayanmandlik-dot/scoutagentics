'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Adds data-play while the content is on screen, so its CSS animations run only when someone can see them. */
export default function PlayInView({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(([entry]) => el.toggleAttribute('data-play', entry.isIntersecting), { rootMargin: '-10% 0px' });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
