'use client';

import { useState } from 'react';
import { GovernArt } from '../../../../components/agent-studio/Lifecycle';
import Icon from '../../../../components/ds/Icon';
import { BuilderArt, EIS, EventScene, Explore, FlowArt, STUDIO } from './parts';

const SIDES = [{ of: STUDIO, Open: BuilderArt, Closed: GovernArt }, { of: EIS, Open: FlowArt, Closed: EventScene }];

/** Version 2. Two doors: the one you point at, tab to or tap opens wide, the other steps back. */
export default function P2Expand() {
  const [open, setOpen] = useState(0);
  return (
    <div className="p2">
      {SIDES.map(({ of, Open, Closed }, i) => (
        <article key={of.title} className="sc-card p2-side" data-open={open === i} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(i); }}>
          <div className="p2-copy">
            <p className="sc-kicker">{of.kicker}</p>
            <h3><button type="button" aria-expanded={open === i} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>{of.title}<span className="p2-mark"><Icon name="arrow" /></span></button></h3>
            <p className="pv-sub">{of.sub}</p>
            <div className="p2-more" inert={open !== i}><div><p>{of.text}</p><Explore of={of} /></div></div>
          </div>
          <div className="p2-open"><Open /></div>
          <div className="p2-closed pv-art"><Closed /></div>
        </article>
      ))}
    </div>
  );
}
