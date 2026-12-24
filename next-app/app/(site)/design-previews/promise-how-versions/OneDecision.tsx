'use client';

import './one-decision.css';
import { Engine, PROMISES, Stats, STEPS, Ticks, Title, vars } from './parts';
import { useSteps } from './useSteps';

const Check = () => <svg className="x4-check" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path pathLength={10} d="M5.5 12.5l4.2 4.2L18.5 7.8" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/** 4. Follow one decision: the event comes in, the engine checks four promises, a verified action goes out. */
export default function OneDecision() {
  const { box, on, auto, pick } = useSteps(3, 4.6);
  return (
    <section className="pv x4" aria-label="Version 4: One decision, step by step">
      <div className="sc-wrap" ref={box}>
        <div className="pv-top"><div><Title /></div><div><Engine /></div></div>
        <div className="x4-panel">
          <ol data-auto={auto || undefined}>{STEPS.map((s, i) => <li key={s.name} data-on={i === on || undefined} data-past={i < on || undefined}><button type="button" aria-pressed={i === on} onClick={() => pick(i)}><span className="pv-ico">{s.icon}</span><span><b>{s.name}</b><small>{s.text}</small></span><i key={String(i === on)} /></button></li>)}</ol>
          <div className="x4-stage" data-step={on}>
            <div className="x4-event" aria-hidden={on !== 0}><i /><i /><i /><span>{STEPS[0].icon}</span></div>
            <ul className="x4-promises" aria-hidden={on !== 1}>{PROMISES.map((p, i) => <li key={p.name} style={vars({ '--i': i })}><span>{p.icon}</span><em><small>Promise</small>{p.name}</em><u><Check /></u></li>)}</ul>
            <div className="x4-done" aria-hidden={on !== 2}><span><Check /></span><Stats /></div>
          </div>
        </div>
        <Ticks />
      </div>
    </section>
  );
}
