'use client';

import { useEffect } from 'react';

/**
 * Counts one read of the article, once per browser tab session, by telling /api/views, which adds it to
 * the WordPress counter. WordPress used to count when it showed the page; now this site shows it.
 */
export default function CountView({ id }: { id: number }) {
  useEffect(() => {
    const key = `scout-viewed-${id}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      // Storage blocked: count anyway.
    }
    const body = JSON.stringify({ id });
    if (!navigator.sendBeacon?.('/api/views', new Blob([body], { type: 'application/json' }))) {
      fetch('/api/views', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {});
    }
  }, [id]);
  return null;
}
