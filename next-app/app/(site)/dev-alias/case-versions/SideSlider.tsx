'use client';

import './side-slider.css';
import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import Icon from '../../../../components/ds/Icon';
import { More, Result, STORIES } from './parts';
import { useSteps } from './useSteps';

const N = STORIES.length;
const two = (n: number) => String(n).padStart(2, '0');

/** 4. Words on the left, one story in front on the right and the next one fading off the edge. "View all" lays the three side by side. */
export default function SideSlider() {
  const { box, on, pick } = useSteps(N, 6);
  const [dir, setDir] = useState<'next' | 'back'>('next');
  const [all, setAll] = useState(false);
  const from = useRef<number | null>(null);
  const dragged = useRef(false);
  const go = (step: 1 | -1) => { setDir(step === 1 ? 'next' : 'back'); pick((on + step + N) % N); };
  const down = (e: PointerEvent) => { from.current = e.clientX; dragged.current = false; };
  const up = (e: PointerEvent) => {
    const start = from.current;
    from.current = null;
    if (all || start === null || Math.abs(e.clientX - start) < 45) return;
    dragged.current = true;
    go(e.clientX < start ? 1 : -1);
  };
  // a drag that ends on a link must not open it
  const click = (e: MouseEvent) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } };
  return (
    <section className="cv c4" data-all={all || undefined} aria-label="Version 4: Side slider">
      <div className="sc-wrap c4-wrap">
        <div className="c4-intro">
          <p className="c4-kicker">Case studies</p>
          <h2>Proof that <b><span>governed AI</span> works</b></h2>
          <p className="sc-lead">See how teams run AI agents with confidence, clarity, and control using Scout.</p>
          <a className="sc-btn sc-btn-quiet" href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a>
        </div>
        <div className="c4-side">
          <div className="c4-deck" ref={box} data-dir={dir} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { from.current = null; }} onClickCapture={click} onDragStart={(e) => e.preventDefault()}>
            {STORIES.map((s, i) => {
              const open = all || i === on;
              const place = i === on ? 'front' : i === (on + 1) % N ? 'next' : 'out';
              return (
                <article key={s.title} data-place={place} data-on={open || undefined}>
                  <div className="c4-body" inert={!open}>
                    <img src={s.image} alt="" width={1200} height={800} loading="lazy" style={{ objectPosition: s.focus }} />
                    <div className="c4-words"><div className="c4-row"><Result story={s} /><p className="c4-count"><b>{two(i + 1)}</b> / {two(N)}</p></div><h3>{s.title}</h3><p>{s.text}</p><More story={s} /></div>
                  </div>
                  {!all && place === 'next' && <button type="button" className="c4-show" onClick={() => go(1)} aria-label={`Show: ${s.title}`} />}
                </article>
              );
            })}
          </div>
          <div className="c4-tools">
            {!all && <><button type="button" className="c4-arrow c4-back" onClick={() => go(-1)} aria-label="Previous case study"><Icon name="arrow" /></button><button type="button" className="c4-arrow" onClick={() => go(1)} aria-label="Next case study"><Icon name="arrow" /></button></>}
            <button type="button" className="c4-all" onClick={() => { pick(on); setAll(!all); }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><rect x="3.500" y="8" width="13" height="11.500" rx="2" /><path d="M7.500 4.500h11a2 2 0 0 1 2 2v9" strokeLinecap="round" /></svg>
              {all ? 'One at a time' : 'View all'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
