'use client';

import { useEffect, useRef, useState } from 'react';

/** Goes through the four moves by itself while on screen, until the visitor picks one. */
export function useMoves(seconds: number) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(false);
  const [picked, setPicked] = useState(false);
  useEffect(() => {
    if (picked || !box.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(([e]) => setAuto(e.isIntersecting), { threshold: 0.3 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, [picked]);
  useEffect(() => {
    if (!auto) return;
    const next = setTimeout(() => setOn((on + 1) % 4), seconds * 1000);
    return () => clearTimeout(next);
  }, [auto, on, seconds]);
  const pick = (i: number) => { setPicked(true); setAuto(false); setOn((i + 4) % 4); };
  return { box, on, auto, pick };
}
