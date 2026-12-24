'use client';

import './one-open.css';
import { REASONS, Title } from './parts';
import { useSteps } from './useSteps';

/** 3. Four tall panels. One is wide open with its picture and text; the others wait with their titles. */
export default function OneOpen() {
  const { box, on, auto, pick } = useSteps(REASONS.length, 5);
  return (
    <section className="pv y3" aria-label="Version 3: One opens at a time">
      <div className="sc-wrap" ref={box}>
        <div className="pv-mid"><Title /></div>
        <ul data-auto={auto || undefined}>
          {REASONS.map(({ title, text, Picture }, i) => (
            <li key={title} data-on={i === on || undefined}>
              <div className="y3-pic"><Picture /></div>
              <h3><button type="button" aria-expanded={i === on} onClick={() => pick(i)}>{title}</button></h3>
              <div className="y3-more"><p className="pv-say">{text}</p></div><i key={String(i === on)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
