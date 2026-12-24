'use client';

import './results-board.css';
import { useEffect, useRef, type PointerEvent } from 'react';
import { Heading, More, Result, STORIES } from './parts';

const light = (e: PointerEvent<HTMLElement>) => {
  if (e.pointerType !== 'mouse') return;
  const b = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--lx', `${Math.round(e.clientX - b.left)}px`);
  e.currentTarget.style.setProperty('--ly', `${Math.round(e.clientY - b.top)}px`);
};

/** 2. All three at once: the first story large, two beside it. The results lead; a soft light follows the mouse. */
export default function ResultsBoard() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const seen = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) { e.target.setAttribute('data-on', ''); seen.unobserve(e.target); } }), { threshold: 0.35 });
    box.current?.querySelectorAll('article').forEach((a) => seen.observe(a));
    return () => seen.disconnect();
  }, []);
  return (
    <section className="cv c2" aria-label="Version 2: Results board">
      <div className="sc-wrap">
        <Heading />
        <div className="c2-board" ref={box}>
          {STORIES.map((s) => (
            <article key={s.title} onPointerMove={light}>
              <div className="c2-pic"><img src={s.image} alt="" width={1200} height={800} loading="lazy" style={{ objectPosition: s.focus }} /></div>
              <div className="c2-say"><Result story={s} /><div><h3>{s.title}</h3><p>{s.text}</p><More story={s} /></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
