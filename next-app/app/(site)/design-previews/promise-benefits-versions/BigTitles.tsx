'use client';

import './big-titles.css';
import { BENEFITS, Title } from './parts';
import { useSteps } from './useSteps';

/** 3. Five large titles. The one in view opens its text and shows its picture. No boxes. */
export default function BigTitles() {
  const { box, on, auto, pick } = useSteps(BENEFITS.length, 5);
  return (
    <section className="pv k3" aria-label="Version 3: Big titles">
      <div className="sc-wrap" ref={box}>
        <div className="pv-mid"><Title /></div>
        <div className="k3-two">
          <ul data-auto={auto || undefined}>{BENEFITS.map(({ title, text }, i) => <li key={title} data-on={i === on || undefined}><h3><button type="button" aria-expanded={i === on} onClick={() => pick(i)}>{title}</button></h3><div className="k3-more"><p className="pv-say">{text}</p></div><i key={String(i === on)} /></li>)}</ul>
          <div className="k3-stage">{BENEFITS.map(({ title, Picture }, i) => <div key={title} data-on={i === on || undefined}><Picture /></div>)}</div>
        </div>
      </div>
    </section>
  );
}
