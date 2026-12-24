import './between.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, Form, Heading, Lead, Points, PROMISES, vars } from './parts';

/** Two promises on one side of the form, joined to it by fine lines. */
const Side = ({ from }: { from: 0 | 2 }) => (
  <div className="p3-side" data-right={from === 2 || undefined}>
    <svg viewBox="0 0 300 300" preserveAspectRatio="none" fill="none" aria-hidden="true">
      {[60, 240].map((y, i) => { const d = `M0 ${y}C170 ${y} 130 150 300 150`; return <g key={y} style={vars({ '--i': from + i })}><path d={d} stroke="#38d5f5" strokeOpacity="0.42" strokeWidth="1.6" /><path className="p3-run" pathLength={100} d={d} /></g>; })}
    </svg>
    {PROMISES.slice(from, from + 2).map((name, i) => <b key={name} style={vars({ '--i': from + i, top: i ? '80%' : '20%' })}><i />{name}</b>)}
  </div>
);

/** 3. Everything centred. Four promises meet in the middle, where the form is. */
export default function Between() {
  return (
    <section className="ph p3" aria-label="Version 3: Promises meet">
      <PlayInView className="sc-wrap ph-play">
        <div className="p3-head ph-rise"><Badge /><Heading /><Lead /><Buttons /></div>
        <div className="p3-row"><Side from={0} /><div className="p3-form ph-glass"><Form /></div><Side from={2} /></div>
        <Points />
      </PlayInView>
    </section>
  );
}
