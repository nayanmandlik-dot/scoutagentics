'use client';

import { useEffect } from 'react';

export type LegacyScript = { src: string; type?: string; id?: string };

declare global {
  interface Window { __legacyStarted?: boolean }
}

/**
 * Runs the site's original scripts, in their original order, once React has hydrated,
 * so that scripts which move or edit DOM nodes cannot cause hydration mismatches.
 */
export default function LegacyRuntime({ scripts }: { scripts: LegacyScript[] }) {
  useEffect(() => {
    if (window.__legacyStarted) return;
    window.__legacyStarted = true;

    // Put back inline handlers (onclick="openGCalPopup()" and friends).
    document.querySelectorAll('*').forEach((el) => {
      for (const { name, value } of Array.from(el.attributes)) {
        if (name.startsWith('data-lx-')) el.setAttribute(name.slice('data-lx-'.length), value);
      }
    });

    const loads = scripts.map(({ src, type, id }) => new Promise<void>((resolve) => {
      const el = document.createElement('script');
      el.src = src;
      if (type) el.type = type;
      if (id) el.id = id;
      el.async = false; // keep execution order
      el.onload = el.onerror = () => resolve();
      document.body.appendChild(el);
    }));

    Promise.all(loads).then(() => {
      // These events fired before the scripts above could subscribe.
      document.dispatchEvent(new Event('DOMContentLoaded'));
      if (document.readyState === 'complete') window.dispatchEvent(new Event('load'));
    });
  }, [scripts]);

  return null;
}
