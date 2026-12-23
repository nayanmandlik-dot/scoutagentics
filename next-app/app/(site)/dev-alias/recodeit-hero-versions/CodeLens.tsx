'use client';

import './code-lens.css';
import { useState, type PointerEvent } from 'react';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, CODE, Lead, Points, Tokens, vars } from './parts';

/** 1. COBOL fills the right half. A lens drifts over it, or follows the pointer, and shows the same lines in plain language. */
export default function CodeLens() {
  const [hand, setHand] = useState(false);
  const [all, setAll] = useState(false);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${(((e.clientX - box.left) / box.width) * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--y', `${(((e.clientY - box.top) / box.height) * 100).toFixed(1)}%`);
    if (!hand) setHand(true);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => { setHand(false); e.currentTarget.style.removeProperty('--x'); e.currentTarget.style.removeProperty('--y'); };
  return (
    <section className="rv r1" aria-label="Version 1: Code lens">
      <PlayInView className="sc-wrap rv-play r1-grid">
        <div className="r1-copy">
          <Badge />
          <h2>Understand your mainframe applications <span>Modernize with confidence.</span></h2>
          <Lead />
          <Buttons />
          <Points />
        </div>
        <div className="r1-side">
          <div className="r1-view" data-hand={hand || undefined} data-all={all || undefined} onPointerMove={move} onPointerLeave={leave}>
            <ol className="r1-code rv-mono" aria-label="COBOL program PAYROLL.cbl">{CODE.map((l, i) => <li key={i} style={vars({ '--in': l.indent ? 1 : 0 })}><Tokens line={l} /></li>)}</ol>
            <ol className="r1-plain" aria-label="The same program in plain language">{CODE.map((l, i) => <li key={i} style={vars({ '--in': l.indent ? 1 : 0 })}>{l.plain}</li>)}</ol>
            <span className="r1-lens" aria-hidden="true" />
          </div>
          <button type="button" className="r1-all" aria-pressed={all} onClick={() => setAll(!all)}><i aria-hidden="true" />{all ? 'Show the COBOL again' : 'Show it all in plain language'}</button>
        </div>
      </PlayInView>
    </section>
  );
}
