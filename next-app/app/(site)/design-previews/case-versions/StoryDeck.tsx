'use client';

import './story-deck.css';
import { useRef, type PointerEvent } from 'react';
import Icon from '../../../../components/ds/Icon';
import { Heading, More, Result, STORIES } from './parts';
import { useSteps } from './useSteps';

const N = STORIES.length;

/** 3. A deck in space: the story in front is sharp, its neighbours lean away. Swipe, drag, use the arrows or press a neighbour. */
export default function StoryDeck() {
  const { box, on, auto, pick } = useSteps(N, 6);
  const from = useRef<number | null>(null);
  const go = (step: number) => pick((on + step + N) % N);
  const drop = (e: PointerEvent) => { const start = from.current; from.current = null; if (start !== null && Math.abs(e.clientX - start) > 45) go(e.clientX < start ? 1 : -1); };
  return (
    <section className="cv c3" aria-label="Version 3: Story deck">
      <div className="sc-wrap">
        <Heading />
        <div className="c3-deck" ref={box} onPointerDown={(e) => { from.current = e.clientX; }} onPointerUp={drop} onPointerCancel={() => { from.current = null; }} onDragStart={(e) => e.preventDefault()}>
          {STORIES.map((s, i) => {
            const place = ['front', 'right', 'left'][(i - on + N) % N];
            return (
              <article key={s.title} data-place={place} data-on={i === on || undefined}>
                <img src={s.image} alt="" width={1200} height={800} loading="lazy" style={{ objectPosition: s.focus }} />
                {i === on ? <div className="c3-chip"><Result story={s} /></div> : <button type="button" onClick={() => pick(i)} aria-label={`Show: ${s.title}`} />}
              </article>
            );
          })}
        </div>
        <div className="c3-foot">
          <button type="button" className="c3-arrow c3-back" onClick={() => go(-1)} aria-label="Previous case study"><Icon name="arrow" /></button>
          <div className="c3-words">{STORIES.map((s, i) => <div key={s.title} data-on={i === on || undefined} inert={i !== on}><h3>{s.title}</h3><p>{s.text}</p><More story={s} /></div>)}</div>
          <button type="button" className="c3-arrow" onClick={() => go(1)} aria-label="Next case study"><Icon name="arrow" /></button>
        </div>
        <div className="c3-dots" data-auto={auto || undefined} aria-hidden="true">{STORIES.map((s, i) => <i key={s.title} data-on={i === on || undefined} />)}</div>
      </div>
    </section>
  );
}
