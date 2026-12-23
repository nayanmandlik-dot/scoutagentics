'use client';

import './five-doors.css';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { Demo, Lead, vars } from './parts';
import { useSteps } from './useSteps';

const Studio = () => <svg viewBox="0 0 300 180" aria-hidden="true"><path className="k4-soft" d="M60 90H118M182 90H214M182 90C200 90 196 40 226 40M182 90C200 90 196 140 226 140" /><path className="k4-run" pathLength={100} d="M60 90H182C200 90 196 40 226 40" /><path className="k4-run k4-late" pathLength={100} d="M60 90H182C200 90 196 140 226 140" /><rect className="k4-box" x="118" y="58" width="64" height="64" rx="18" /><path className="k4-line" d="M150 74l14 8v16l-14 8-14-8V82zM136 82l14 8 14-8M150 90v16" /><circle className="k4-box" cx="44" cy="90" r="16" /><circle className="k4-box" cx="242" cy="40" r="16" /><circle className="k4-box" cx="242" cy="140" r="16" /></svg>;
const Team = () => <div className="k4-team">{['hadley', 'curt', 'director', 'wendy', 'holden'].map((a, i) => <img key={a} src={`/site/agents/${a}.webp`} alt="" width={112} height={112} style={vars({ '--n': i })} />)}</div>;
const Events = () => <svg viewBox="0 0 300 180" aria-hidden="true">{[20, 55, 90, 125, 160].map((y, i) => <g key={y} style={vars({ '--n': i })}><path className="k4-soft" d={`M16 ${y}C110 ${y} 120 90 196 90`} /><path className="k4-run" pathLength={100} d={`M16 ${y}C110 ${y} 120 90 196 90`} /></g>)}<circle className="k4-box" cx="226" cy="90" r="32" /><path className="k4-line" d="M206 90h9l6-15 11 30 6-15h8" /></svg>;
const Score = () => <svg viewBox="0 0 300 180" aria-hidden="true"><circle className="k4-soft k4-wide" cx="150" cy="90" r="70" /><circle className="k4-ring k4-wide" cx="150" cy="90" r="70" pathLength={100} transform="rotate(-90 150 90)" /><text x="151" y="103">RI²</text></svg>;
const Contract = () => <svg viewBox="0 0 300 180" aria-hidden="true"><circle className="k4-line k4-left" cx="118" cy="90" r="58" /><circle className="k4-line k4-right" cx="182" cy="90" r="58" /><path className="k4-fill" d="M150 41.600a58 58 0 0 1 0 96.800a58 58 0 0 1 0-96.800z" /><path className="k4-tick" d="M138 91l9 9 16-19" /></svg>;

/** Names, texts and links as they are on the homepage and the product pages. */
const DOORS = [
  { name: 'Agent Studio', text: 'Build, deploy, and govern AI agents.', href: '/feature/agentstudio.html', Picture: Studio },
  { name: 'Mission Control', text: 'See Your Entire AI Workforce in Action', href: '/Solutions/missioncontrol.html', Picture: Team },
  { name: 'Event Intelligence System', text: 'Prevent. Predict. Resolve.', href: '/feature/eis.html', Picture: Events },
  { name: 'Reliability Intelligence Index (RI²)', text: 'One easy-to-understand number that everyone can track.', href: '/feature/RPI-index.html', Picture: Score },
  { name: 'Promise Theory', text: 'Transparent behavioral contracts rather than rigid rules alone.', href: '/promise-theory.html', Picture: Contract },
];

/** 4. The last banner as a way in: five doors to the five products. One stands open; point, tap or tab to open another. */
export default function FiveDoors() {
  const { box, on, auto, pick } = useSteps(DOORS.length, 3.6);
  return (
    <section className="pv k4" aria-label="Version 4: Five doors">
      <PlayInView className="sc-wrap pv-play">
        <div className="k4-head"><div><h2>Take Control <span>of Your AI</span></h2><Lead /></div><Demo /></div>
        <div className="k4-doors" ref={box} data-auto={auto || undefined}>
          {DOORS.map(({ name, text, href, Picture }, i) => (
            <a key={name} href={href} data-on={i === on || undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)} onFocus={(e) => e.currentTarget.matches(':focus-visible') && pick(i)} onClick={(e) => { if (i !== on) { e.preventDefault(); pick(i); } }}>
              <div className="k4-pic"><Picture /></div>
              <div className="k4-say"><h3>{name}</h3><p>{text}</p></div>
              <span className="k4-go"><Icon name="arrow" /></span>
            </a>
          ))}
        </div>
      </PlayInView>
    </section>
  );
}
