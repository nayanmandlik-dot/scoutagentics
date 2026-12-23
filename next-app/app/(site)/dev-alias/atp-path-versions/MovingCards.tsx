import './moving-cards.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Head, MOVES, num, vars } from './parts';

const GRID = Array.from({ length: 44 }, (_, i) => [20 + (i % 11) * 26, 22 + Math.floor(i / 11) * 29]);
const ZONES = [[98, 51], [202, 80], [254, 22]];

/** Looks across the whole setup; three high-impact zones light up as the lens passes. */
const Assess = () => (
  <svg viewBox="0 0 300 132" fill="none">
    {GRID.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2" fill="#7fb4c6" fillOpacity="0.4" />)}
    {ZONES.map(([x, y], i) => <g key={x} style={vars({ '--z': i })}><circle className="p1-zone" cx={x} cy={y} r="17" fill="#38d5f5" fillOpacity="0.2" stroke="#38d5f5" /><circle cx={x} cy={y} r="4.5" fill="#a9f1ff" /></g>)}
    <g className="p1-lens"><circle cx="150" cy="66" r="34" fill="#38d5f5" fillOpacity="0.07" stroke="#c9f6ff" strokeWidth="1.6" /><path d="M174 90l15 15" stroke="#c9f6ff" strokeWidth="3" strokeLinecap="round" /></g>
  </svg>
);
/** A plan in order: each stretch starts where the last one ends. */
const Roadmap = () => (
  <svg viewBox="0 0 300 132" fill="none">
    {[24, 52, 80, 108].map((y) => <path key={y} d={`M14 ${y}H286`} stroke="#7fb4c6" strokeOpacity="0.2" />)}
    {[[14, 24, 92], [82, 52, 86], [144, 80, 78], [204, 108, 82]].map(([x, y, w], i) => <rect key={y} className="p1-bar" style={vars({ '--z': i })} x={x} y={y - 7} width={w} height="14" rx="7" fill={i ? '#2aa9cf' : '#7deafd'} fillOpacity={1 - i * 0.16} />)}
    <g className="p1-day"><path d="M14 8V124" stroke="#e8fbff" strokeWidth="1.6" /><circle cx="14" cy="8" r="4" fill="#e8fbff" /></g>
  </svg>
);
/** Agents pass the governance check, with a person watching over it. */
const Deploy = () => (
  <svg viewBox="0 0 300 132" fill="none">
    <path d="M14 84H286" stroke="#7fb4c6" strokeOpacity="0.35" strokeWidth="1.6" />
    {[0, 1, 2].map((i) => <g key={i} className="p1-agent" style={vars({ '--z': i })}><circle cx="0" cy="84" r="9" fill="#fbc65a" /><circle className="p1-ok" cx="0" cy="84" r="9" fill="#38d5f5" /></g>)}
    <path d="M150 48c11 8 21 10 30 11v24c0 18-13 30-30 37-17-7-30-19-30-37V59c9-1 19-3 30-11z" fill="#0b4054" stroke="#a9f1ff" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M138 85l9 9 16-18" stroke="#a9f1ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="150" cy="13" r="7" fill="#e8fbff" /><path d="M136 36c0-9 6-13 14-13s14 4 14 13" fill="#e8fbff" />
  </svg>
);
/** One agent becomes many, ring by ring. */
const Scale = () => (
  <svg viewBox="0 0 300 132" fill="none">
    {[0, 1, 2].map((i) => <ellipse key={i} className="p1-ring" style={vars({ '--z': i })} cx="150" cy="66" rx={44 + i * 44} ry={20 + i * 19} stroke="#38d5f5" strokeOpacity={0.6 - i * 0.14} />)}
    {[[194, 66, 0], [106, 66, 0], [150, 46, 0], [212, 39.5, 1], [88, 92.5, 1], [88, 39.5, 1], [212, 92.5, 1], [282, 66, 2], [18, 66, 2], [216, 116.2, 2], [84, 15.8, 2], [216, 15.8, 2], [84, 116.2, 2]].map(([x, y, i]) => <circle key={`${x}-${y}`} className="p1-ring" style={vars({ '--z': i })} cx={x} cy={y} r={6 - i} fill="#7deafd" />)}
    <circle cx="150" cy="66" r="11" fill="#e8fbff" />
  </svg>
);
const ART = [Assess, Roadmap, Deploy, Scale];

/** 1. The page's four cards, each with a small moving drawing. A light goes from card to card. */
export default function MovingCards() {
  return (
    <section className="pv p1" aria-label="Version 1: Your cards, moving">
      <PlayInView className="sc-wrap pv-play">
        <Head />
        <ol className="p1-row">
          {MOVES.map((m, i) => { const Art = ART[i]; return (
            <li key={m.title} className="p1-item" style={vars({ '--i': i })}>
              <div className="p1-art" aria-hidden="true"><Art /></div>
              <span className="pv-num">{num(i)}</span><h3>{m.title}</h3><p>{m.text}</p>
              {i < 3 && <i className="p1-link" aria-hidden="true" />}
            </li>
          ); })}
        </ol>
      </PlayInView>
    </section>
  );
}
