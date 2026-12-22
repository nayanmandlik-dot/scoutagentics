'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { whenScriptsReady } from '../runtime/SiteScripts';

type Carousel = { dispose: () => void };

declare global {
  interface Window { bootstrap?: { Carousel: (new (el: Element) => Carousel) & { getOrCreateInstance: (el: Element) => Carousel & { to: (index: number) => void } } } }
}

/** Bootstrap carousel that only runs on phones; wider screens show a grid instead. */
export default function MobileCarousel({ id, children }: { id: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let carousel: Carousel | null = null;
    let active = true;
    const update = () => {
      if (window.innerWidth < 768) {
        if (!carousel && root.current && window.bootstrap) carousel = new window.bootstrap.Carousel(root.current);
      } else {
        carousel?.dispose();
        carousel = null;
      }
    };
    whenScriptsReady().then(() => {
      if (!active) return;
      update();
      window.addEventListener('resize', update);
    });
    return () => { active = false; window.removeEventListener('resize', update); };
  }, []);

  return <div ref={root} id={id} className="carousel slide d-md-none" data-bs-ride="carousel">{children}</div>;
}
