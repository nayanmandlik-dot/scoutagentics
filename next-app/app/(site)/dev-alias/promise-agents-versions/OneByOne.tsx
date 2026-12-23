'use client';

import './one-by-one.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { About, AGENTS, Title } from './parts';
import { useSteps } from './useSteps';

/** 2. The names on the left, one agent at a time on the right. The whole team fits on one screen. */
export default function OneByOne() {
  const { box, on, auto, pick } = useSteps(AGENTS.length, 6);
  return (
    <section className="pv t2" aria-label="Version 2: One at a time">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="t2-two" ref={box}>
          <ol data-auto={auto || undefined}>{AGENTS.map(({ name, icon }, i) => <li key={name} data-on={i === on || undefined}><button type="button" aria-pressed={i === on} onClick={() => pick(i)}><span className="pv-ico">{icon}</span>{name}</button><i key={String(i === on)} /></li>)}</ol>
          <div className="t2-stage pv-glass">{AGENTS.map(({ name, Picture }, i) => <article key={name} data-on={i === on || undefined}><div className="t2-words"><About i={i} /></div><div className="t2-pic"><Picture /></div></article>)}</div>
        </div>
      </PlayInView>
    </section>
  );
}
