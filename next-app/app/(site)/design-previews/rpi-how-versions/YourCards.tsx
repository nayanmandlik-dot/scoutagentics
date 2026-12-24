import './your-cards.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Custom, FACTORS, Title, vars } from './parts';

const Uptime = () => <svg viewBox="0 0 240 70" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <rect key={i} className="w1-bar" style={vars({ '--n': i })} x={2 + i * 15} y="12" width="8" height="46" rx="4" />)}</svg>;
const Repair = () => <svg viewBox="0 0 240 70" aria-hidden="true"><path className="w1-soft" d="M22 35H226" /><path className="w1-line w1-grow" pathLength={100} d="M22 35H146" /><circle className="w1-bad" cx="18" cy="35" r="12" /><path className="w1-warn" d="M18 29v6.5M18 40v.1" /><g className="w1-done"><circle className="w1-lit" cx="152" cy="35" r="13" /><path className="w1-ink" d="M146.5 35.500l4 4 7-8" /></g></svg>;
const Fewer = () => <svg viewBox="0 0 240 70" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => { const hot = [5, 14, 19, 28, 33].indexOf(i); return <circle key={i} className={hot < 0 ? 'w1-dot' : 'w1-dot w1-hot'} style={vars({ '--n': hot })} data-last={hot === 1 || undefined} cx={8 + (i % 12) * 20.3} cy={15 + Math.floor(i / 12) * 20} r="5.5" />; })}</svg>;
const Speed = () => <svg viewBox="0 0 240 70" aria-hidden="true"><path className="w1-soft" d="M4 60H236" /><path className="w1-line" d="M4 42C22 42 24 20 40 20S60 50 78 50 98 14 116 14 138 44 154 44 174 24 192 24 216 34 236 30" /><path className="w1-run" pathLength={100} d="M4 42C22 42 24 20 40 20S60 50 78 50 98 14 116 14 138 44 154 44 174 24 192 24 216 34 236 30" /></svg>;
const PICTURES = [Uptime, Repair, Fewer, Speed];

/** 1. The page's own four cards and the wide one. Each card shows what is measured and how much it weighs. */
export default function YourCards() {
  return (
    <section className="pv w1" aria-label="Version 1: Your cards, moving">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <ul>{FACTORS.map(({ name, text, share }, i) => { const Picture = PICTURES[i]; return <li key={name} className="pv-glass" style={vars({ '--i': i, '--share': share / 30 })}><p className="pv-num">{share}%</p><i className="w1-weight" /><Picture /><h3>{name}</h3><p className="pv-say">{text}</p></li>; })}</ul>
        <div className="w1-wide pv-glass"><svg viewBox="0 0 190 96" aria-hidden="true">{[16, 48, 80].map((y, i) => <g key={y} style={vars({ '--n': i })}><path className="w1-soft" d={`M8 ${y}H182`} strokeWidth="4" /><circle className="w1-knob" cx={[124, 62, 98][i]} cy={y} r="11" /></g>)}</svg><div><Custom /></div></div>
      </PlayInView>
    </section>
  );
}
