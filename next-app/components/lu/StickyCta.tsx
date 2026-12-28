'use client';

import { useEffect, useState, type ReactNode } from 'react';

type Props = {
  p: 'mc' | 'rl';
  /** id of the hero section: the bar appears once the visitor has scrolled past it. */
  hero: string;
  /** id of the lead form card: the bar hides while the form is on screen. */
  card: string;
  children: ReactNode;
};

/** Mobile sticky action bar (the stylesheet shows it below 992px only). */
export default function StickyCta({ p, hero, card, children }: Props) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById(hero);
    const cardEl = document.getElementById(card);
    if (!heroEl || !cardEl) return;
    const update = () => {
      const r = cardEl.getBoundingClientRect();
      const formInView = r.top < window.innerHeight * 0.85 && r.bottom > window.innerHeight * 0.1;
      const pastHero = window.scrollY > heroEl.offsetTop + heroEl.offsetHeight - 120;
      setOn(pastHero && !formInView);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [hero, card]);

  return <div className={`${p}-sticky${on ? ' is-on' : ''}`} id={`${p}-sticky`}>{children}</div>;
}
