import './break-or-recover.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { REASONS, Title, vars } from './parts';

/** Four shocks hit both lines, one above each reason. */
const AT = [170, 510, 850, 1190];
const HOLDS = `M0 190${AT.map((x) => `H${x - 62}C${x - 36} 190 ${x - 26} 246 ${x} 246S${x + 36} 190 ${x + 62} 190`).join('')}H1360`;

/** 2. Two lines meet the same four shocks. Traditional automation breaks at the first; Promise Theory dips and comes back every time. */
export default function BreakOrRecover() {
  return (
    <section className="pv y2" aria-label="Version 2: Break or recover">
      <PlayInView className="sc-wrap pv-play">
        <Title />
        <div className="y2-chart">
          <svg viewBox="0 0 1360 270" fill="none" aria-hidden="true">
            {AT.map((x, i) => <g key={x} style={vars({ '--i': i })}><path className="y2-hit" d={`M${x} 14V262`} /><circle className="y2-back" cx={x + 62} cy="190" r="9" /></g>)}
            <path className="y2-old" d="M0 74H164" /><g className="y2-bits"><path d="M184 82l54 15" /><path d="M262 88l48-13" /><path d="M340 100l38 13" /><path d="M412 108l30-7" /><path d="M474 118l20 7" /></g>
            <path className="y2-new" d={HOLDS} pathLength={100} /><path className="y2-head" d={HOLDS} pathLength={100} />
          </svg>
          <b className="y2-a">Traditional automation</b><b className="y2-b">Promise Theory</b>
        </div>
        <ul>{REASONS.map(({ title, text }, i) => <li key={title} style={vars({ '--i': i })}><h3>{title}</h3><p className="pv-say">{text}</p></li>)}</ul>
      </PlayInView>
    </section>
  );
}
