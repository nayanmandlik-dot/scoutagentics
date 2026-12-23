import './network.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, Form, Heading, Lead, Points, vars } from './parts';

/** Agents on a loose grid (same places on every visit), each joined to its near neighbours. */
let seed = 21;
const random = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const AGENTS = Array.from({ length: 45 }, (_, i) => [Math.round((i % 9) * 132 + 20 + random() * 96), Math.round(Math.floor(i / 9) * 172 + 24 + random() * 118)]);
const LINKS = AGENTS.flatMap(([x, y], a) => AGENTS.map(([u, v], b) => [a, b, Math.hypot(u - x, v - y)]).filter(([, b, far]) => b > a && far < 172)).map(([a, b]) => [a, b]);
/** Twelve of the links carry a promise, one after the other. */
const ACTIVE = LINKS.filter((_, i) => i % Math.floor(LINKS.length / 12) === 0).slice(0, 12);

/** 4. Split screen: independent agents that keep promises to each other fill the left side; the form is a tall side panel. */
export default function Network() {
  return (
    <section className="ph p4" aria-label="Version 4: Agent network">
      <PlayInView className="ph-play p4-two">
        <div className="p4-left">
          <svg className="p4-net" viewBox="0 0 1200 880" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            {LINKS.map(([a, b]) => <path key={`${a}-${b}`} d={`M${AGENTS[a].join(' ')}L${AGENTS[b].join(' ')}`} stroke="#8fc3d3" strokeOpacity="0.24" strokeWidth="1.3" />)}
            {AGENTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 ? 4 : 6} fill="#5fb4c9" />)}
            {ACTIVE.map(([a, b], i) => <g key={i} style={vars({ '--i': (i * 5) % 12 })}><path className="p4-run" pathLength={100} d={`M${AGENTS[a].join(' ')}L${AGENTS[b].join(' ')}`} /><circle className="p4-end" cx={AGENTS[a][0]} cy={AGENTS[a][1]} r="6" /><circle className="p4-end p4-late" cx={AGENTS[b][0]} cy={AGENTS[b][1]} r="6" /></g>)}
          </svg>
          <div className="p4-words ph-rise"><Badge /><Heading /><Lead /><Buttons /><Points /></div>
        </div>
        <div className="p4-panel ph-glass"><Form /></div>
      </PlayInView>
    </section>
  );
}
