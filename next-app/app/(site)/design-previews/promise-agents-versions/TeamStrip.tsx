'use client';

import './team-strip.css';
import { useRef } from 'react';
import PlayInView from '../../../../components/eis/PlayInView';
import { About, AGENTS, Title } from './parts';

/** 4. One row of tall cards that moves sideways: swipe, scroll or use the arrows. */
export default function TeamStrip() {
  const row = useRef<HTMLOListElement>(null);
  const move = (by: number) => { const el = row.current; if (el) el.scrollBy({ left: by * ((el.firstElementChild as HTMLElement).offsetWidth + 22), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  return (
    <section className="pv t4" aria-label="Version 4: Side-scrolling team">
      <PlayInView className="pv-play">
        <div className="sc-wrap t4-head"><div><Title /></div><p>{[-1, 1].map((by) => <button key={by} type="button" aria-label={by < 0 ? 'Previous agents' : 'Next agents'} onClick={() => move(by)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={by < 0 ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'} /></svg></button>)}</p></div>
        <ol ref={row} tabIndex={0} aria-label="The eight agents">{AGENTS.map(({ name, Picture }, i) => <li key={name} className="pv-glass"><div className="t4-pic"><Picture /></div><About i={i} /></li>)}</ol>
      </PlayInView>
    </section>
  );
}
