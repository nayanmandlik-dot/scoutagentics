import './scan.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Book, DELIVERS, ITEMS, Lead, Title, vars } from './parts';

/** Where each result sits on the 460 x 460 scan, and how far round the light is when it gets there (0 to 1, from the top, clockwise). */
const SPOTS = [[102, 90, 0.882], [40, 230, 0.75], [102, 370, 0.618], [358, 90, 0.118], [420, 230, 0.25], [358, 370, 0.382]];

/** 2. A calm radar in the middle. As its light passes, each of the six results lights up. */
export default function Scan() {
  const side = (from: number) => (
    <ul className={from ? 'a2-right' : 'a2-left'}>
      {ITEMS.slice(from, from + 3).map(([a, b], i) => <li key={a} style={vars({ '--t': SPOTS[from + i][2] })}><b>{a}</b> {b}</li>)}
    </ul>
  );
  return (
    <section className="pv a2" aria-label="Version 2: Readiness scan">
      <PlayInView className="sc-wrap pv-play">
        <div className="a2-head"><Title /><Lead /></div>
        <h3 className="a2-sub">{DELIVERS}</h3>
        <div className="a2-stage">
          {side(0)}
          <div className="a2-scan" aria-hidden="true">
            <i className="a2-beam" />
            <svg viewBox="0 0 460 460" fill="none">
              {[70, 130, 190, 228].map((r, i) => <circle key={r} cx="230" cy="230" r={r} stroke="#8fd3e6" strokeOpacity={[0.5, 0.38, 0.45, 0.14][i]} strokeDasharray={i === 1 ? '3 7' : undefined} />)}
              <circle cx="230" cy="230" r="22" fill="#38d5f5" fillOpacity="0.22" /><circle cx="230" cy="230" r="8" fill="#e8fbff" />
              {SPOTS.map(([x, y, t], i) => <g key={i} style={vars({ '--t': t })}><path className="a2-line" d={`M${x} ${y}H${i < 3 ? -14 : 474}`} /><circle className="a2-glow" cx={x} cy={y} r="21" fill="#38d5f5" /><circle cx={x} cy={y} r="6.5" fill="#c9f6ff" /></g>)}
            </svg>
          </div>
          {side(3)}
        </div>
        <div className="a2-end"><Book /></div>
      </PlayInView>
    </section>
  );
}
