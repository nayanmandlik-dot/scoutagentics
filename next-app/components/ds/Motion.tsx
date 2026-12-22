'use client';

import { useEffect, useRef } from 'react';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** What moves on the migrated pages: section headings and the items of each row. */
const AUTO = '.pg section .row > [class*="col"], .pg section .container > h2, .pg section .container > p, .pg [class*="-grid"] > *, .pg [class$="-list"] > article, .pg .dashboard-title';

/**
 * Scroll reveals for every [data-reveal] element on the page. Only elements still below the fold are
 * hidden, and only once JavaScript runs, so content is never lost if the script does not load.
 */
export function RevealOnScroll({ auto = false }: { auto?: boolean }) {
  useEffect(() => {
    if (still()) return;
    if (auto) document.querySelectorAll(AUTO).forEach((el) => {
      // Leave alone anything inside a slider or the Event Intelligence section (only its diagram moves), and anything whose parent already moves.
      if (el.closest('.carousel, .slick-slider, .testimonials-track, dialog, .modal, .ei') || el.parentElement?.closest('[data-reveal]')) return;
      el.setAttribute('data-reveal', '');
      (el as HTMLElement).style.setProperty('--i', String(Math.min(4, Array.prototype.indexOf.call(el.parentElement?.children, el))));
    });
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-reveal', 'in');
        seen.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.setAttribute('data-reveal', 'wait');
      seen.observe(el);
    });
    return () => seen.disconnect();
  }, [auto]);
  return null;
}

/** Counts up to `value` the first time it is seen. The final value is in the HTML. */
export function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = value.toFixed(decimals) + suffix;
  useEffect(() => {
    const el = ref.current;
    if (!el || still()) return;
    let frame = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        el.textContent = t === 1 ? final : (value * (1 - (1 - t) ** 4)).toFixed(decimals) + suffix;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    seen.observe(el);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); el.textContent = final; };
  }, [value, decimals, suffix, final]);
  return <span ref={ref}>{final}</span>;
}

export function BackToTop({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => { if (ref.current) ref.current.dataset.show = String(window.scrollY > 600); };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <button ref={ref} type="button" className="sc-totop" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' })}>{children}</button>
  );
}
