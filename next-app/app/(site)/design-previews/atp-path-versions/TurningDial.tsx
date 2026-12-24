'use client';

import './turning-dial.css';
import Icon from '../../../../components/ds/Icon';
import { Head, MOVES, num, vars } from './parts';
import { useMoves } from './useMoves';

/** 4. A large dial turns the current move to the top; its words appear inside. */
export default function TurningDial() {
  const { box, on, auto, pick } = useMoves(4.6);
  return (
    <section className="pv p4" aria-label="Version 4: Turning dial">
      <div className="sc-wrap" ref={box} data-auto={auto || undefined}>
        <Head />
        <div className="p4-stage">
          <div className="p4-dial" style={vars({ '--on': on })}>
            <svg viewBox="0 0 1000 1000" fill="none" aria-hidden="true">
              <circle cx="500" cy="500" r="498" stroke="#8fd3e6" strokeOpacity="0.45" strokeWidth="1.5" />
              <circle cx="500" cy="500" r="478" stroke="#8fd3e6" strokeOpacity="0.5" strokeWidth="13" pathLength={720} strokeDasharray="0.55 3.45" />
              <circle cx="500" cy="500" r="440" stroke="#8fd3e6" strokeOpacity="0.16" />
            </svg>
            {MOVES.map((m, i) => <button key={m.title} type="button" style={vars({ '--i': i })} data-near={Math.abs(i - on) === 1 || undefined} aria-pressed={i === on} onClick={() => pick(i)}><b>{num(i)}</b><span>{m.title}</span></button>)}
          </div>
          <i className="p4-beam" aria-hidden="true" />
          <div className="p4-words" aria-live={auto ? 'off' : 'polite'}>
            {MOVES.map((m, i) => <div key={m.title} data-on={i === on || undefined}><h3>{m.title}</h3><p>{m.text}</p></div>)}
          </div>
          <div className="p4-steps">
            <button type="button" aria-label="Previous move" onClick={() => pick(on - 1)}><Icon name="arrow" /></button>
            <span className="pv-num">{num(on)}<small> / 04</small></span>
            <button type="button" aria-label="Next move" onClick={() => pick(on + 1)}><Icon name="arrow" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
