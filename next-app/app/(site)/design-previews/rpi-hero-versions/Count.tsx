'use client';

import { useEffect, useState } from 'react';

/** Counts up to the number once, together with the ring. Without motion (or script) it simply shows the number. */
export default function Count({ to }: { to: number }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    // On a slow connection the number has been readable for a while already: leave it alone.
    if (performance.now() > 4000 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let start = 0;
    const step = (now: number) => {
      start ||= now + 200;
      const t = Math.min(1, Math.max(0, (now - start) / 1900));
      setN(Math.round(to * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return <>{n}</>;
}
