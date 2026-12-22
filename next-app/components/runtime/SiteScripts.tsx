'use client';

import { useEffect } from 'react';

declare global {
  interface Window { __siteScripts?: Promise<void> }
}

let markReady: () => void;
const ready = new Promise<void>((resolve) => { markReady = resolve; });

/** Resolves once the page's third-party scripts (Bootstrap, slick…) have loaded. */
export const whenScriptsReady = () => ready;

/** Loads a page's third-party scripts, in order, after React has hydrated. */
export default function SiteScripts({ scripts }: { scripts: string[] }) {
  useEffect(() => {
    window.__siteScripts ??= Promise.all(scripts.map((src) => new Promise<void>((resolve) => {
      const el = document.createElement('script');
      el.src = src;
      el.async = false; // keep execution order
      el.onload = el.onerror = () => resolve();
      document.body.appendChild(el);
    }))).then(() => {
      // Bootstrap starts its carousels on `load`, which has usually fired by now.
      if (document.readyState === 'complete') window.dispatchEvent(new Event('load'));
      markReady();
    });
  }, [scripts]);

  return null;
}
