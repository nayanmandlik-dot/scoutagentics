'use client';

import './six-verbs.css';
import { Book, DELIVERS, ITEMS, Lead, Title, vars } from './parts';
import { useSteps } from './useSteps';

/** 3. Only words: six large verbs. A soft light rests on one after the other. */
export default function SixVerbs() {
  const { box, on, pick } = useSteps(ITEMS.length, 2.6);
  return (
    <section className="pv a3" aria-label="Version 3: Six verbs">
      <div className="sc-wrap a3-two">
        <div><Title /><Lead /><Book /></div>
        <div>
          <h3 className="a3-sub">{DELIVERS}</h3>
          <div className="a3-list" ref={box} style={vars({ '--on': on })}>
            <i aria-hidden="true" />
            <ul>
              {ITEMS.map(([a, b], i) => <li key={a} data-on={i === on || undefined} onClick={() => pick(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') pick(i); }}><b>{a}</b> <span>{b}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
