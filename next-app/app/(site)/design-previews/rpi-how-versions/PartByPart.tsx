'use client';

import './part-by-part.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Custom, FACTORS, Ring, Title } from './parts';
import { useSteps } from './useSteps';

const SHARES = FACTORS.map((f) => f.share);

/** 3. The score as a ring in four parts. The factor in view lights up its part and shows its weight in the middle. */
export default function PartByPart() {
  const { box, on, auto, pick } = useSteps(FACTORS.length, 4);
  return (
    <section className="pv w3" aria-label="Version 3: The ring, part by part">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="w3-two" ref={box}>
          <div className="w3-ring"><Ring shares={SHARES} on={on} /><div>{FACTORS.map(({ name, share }, i) => <p key={name} data-on={i === on || undefined} aria-hidden={i !== on}><b className="pv-num">{share}%</b><span>{name}</span></p>)}</div></div>
          <div>
            <ul data-auto={auto || undefined}>{FACTORS.map(({ name, text, share }, i) => <li key={name} data-f={i} data-on={i === on || undefined}><button type="button" aria-pressed={i === on} onClick={() => pick(i)}><span><strong>{name}</strong>{text}</span><b className="pv-num">{share}%</b></button><i key={String(i === on)} /></li>)}</ul>
            <div className="w3-own"><Custom /></div>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
