'use client';

import { useEffect, useEffectEvent, type CSSProperties, type RefObject } from 'react';
import Icon from '../../../../components/ds/Icon';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Runs `start` once, the first time the element is well in view. Skipped for visitors who prefer reduced motion. */
export function useIntro(ref: RefObject<HTMLElement | null>, start: () => void) {
  const run = useEffectEvent(start);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      run();
    }, { threshold: 0.3 });
    seen.observe(el);
    return () => seen.disconnect();
  }, [ref]);
}

export const Kicker = () => <p className="sc-kicker">Why Scout</p>;
export const Heading = () => <h2><span>AI without governance <em className="nv-risk">creates risk.</em></span> <span>AI with governance <em className="nv-trust">creates trust.</em></span></h2>;
export const Lead = () => <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>;
export const More = () => <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>;
