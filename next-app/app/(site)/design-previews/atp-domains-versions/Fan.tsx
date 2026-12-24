import './fan.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { DOMAINS, Head, vars } from './parts';

const ROW = 52;
const line = (i: number) => `M0 260C190 260 170 ${ROW * (i + 0.5)} 400 ${ROW * (i + 0.5)}`;

/** 2. One source on the left, ten fine lines to ten domains. A light travels out to each in turn. */
export default function Fan() {
  return (
    <section className="pv d2" aria-label="Version 2: One source, every domain">
      <PlayInView className="sc-wrap pv-play d2-two">
        <Head />
        <div className="d2-fan">
          <b>ATP</b>
          <svg viewBox="0 0 400 520" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <defs><linearGradient id="d2-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="400" y2="0"><stop stopColor="#38d5f5" stopOpacity="0.75" /><stop offset="1" stopColor="#8fc3d3" stopOpacity="0.32" /></linearGradient></defs>
            {DOMAINS.map((name, i) => <g key={name} style={vars({ '--i': i })}><path d={line(i)} stroke="url(#d2-fade)" strokeWidth="1.5" strokeDasharray={i === 9 ? '3 6' : undefined} /><path className="d2-spark" d={line(i)} pathLength={100} /></g>)}
          </svg>
          <ul>{DOMAINS.map((name, i) => <li key={name} style={vars({ '--i': i })}><i /><span>{name}</span></li>)}</ul>
        </div>
      </PlayInView>
    </section>
  );
}
