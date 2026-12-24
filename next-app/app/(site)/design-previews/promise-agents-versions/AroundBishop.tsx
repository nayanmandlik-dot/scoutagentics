'use client';

import './around-bishop.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { About, AGENTS, Title, vars } from './parts';
import { useSteps } from './useSteps';

const CENTRE = 5; // The Bishop: "the central coordinator and communicator across agents"
const around = AGENTS.map((_, i) => i).filter((i) => i !== CENTRE);
const place = (i: number) => { if (i === CENTRE) return [50, 50]; const a = ((around.indexOf(i) / around.length) * 2 - 0.5) * Math.PI; return [50 + Math.cos(a) * 39.5, 50 + Math.sin(a) * 39.5].map((n) => Math.round(n * 100) / 100); };

/** 3. The Bishop in the middle, the seven others around it. No boxes; the agent in view is described on the right. */
export default function AroundBishop() {
  const { box, on, auto, pick } = useSteps(AGENTS.length, 6);
  return (
    <section className="pv t3" aria-label="Version 3: The team circle">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="t3-two" ref={box}>
          <div className="t3-round" data-auto={auto || undefined}>
            <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
              <circle cx="50" cy="50" r="39.5" stroke="rgba(120,205,225,.3)" strokeWidth="0.35" />
              {around.map((i) => { const [x, y] = place(i); const lit = i === on || on === CENTRE; return <g key={i} data-lit={lit || undefined} style={vars({ '--i': around.indexOf(i) })}><path className="t3-way" d={`M50 50L${x} ${y}`} />{lit && <path className="t3-run" pathLength={100} d={`M50 50L${x} ${y}`} />}</g>; })}
            </svg>
            <ol>{AGENTS.map(({ name, icon }, i) => { const [x, y] = place(i); return <li key={name} data-on={i === on || undefined} data-main={i === CENTRE || undefined} style={{ left: `${x}%`, top: `${y}%` }}><button type="button" aria-pressed={i === on} onClick={() => pick(i)}><span>{icon}</span><b>{name}</b></button></li>; })}</ol>
          </div>
          <div className="t3-stage">{AGENTS.map(({ name }, i) => <article key={name} data-on={i === on || undefined}><About i={i} /></article>)}</div>
        </div>
      </PlayInView>
    </section>
  );
}
