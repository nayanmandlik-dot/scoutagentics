import './integrity-layer.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Engine, PROMISES, Stats, STEPS, Ticks, Title, vars } from './parts';

/** Where each action falls (percent of the width), when it starts, and whether the layer stops it. */
const ACTIONS: [x: number, start: number, stopped?: true][] = [[7, 0], [16, 3.4], [25, 1.5], [34, 5], [43, 2.6, true], [52, 0.7], [61, 4.2], [70, 1.9], [79, 5.6, true], [88, 3], [95, 0.4]];

/** 3. AI actions fall towards one glowing layer. They pass only when the four promises are kept, and leave with a tick. */
export default function IntegrityLayer() {
  return (
    <section className="pv x3" aria-label="Version 3: Integrity layer">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-top"><div><Title /></div><div><Engine /></div></div>
        <div className="x3-fall">
          <p className="x3-in"><b>{STEPS[0].name}</b> {STEPS[0].text}</p>
          <div className="x3-rain" aria-hidden="true">{ACTIONS.map(([x, start, stopped]) => <i key={x} data-stopped={stopped} style={vars({ '--x': `${x}%`, '--start': `${start - 7}s` })}><svg viewBox="0 0 24 24" fill="none"><path d="M6.5 12.5l3.7 3.7 7.3-8" stroke="#04202b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></i>)}</div>
          <div className="x3-layer"><p><b>{STEPS[1].name}</b><small>{STEPS[1].text}</small></p><ul>{PROMISES.map((p, i) => <li key={p.name} style={vars({ '--i': i })}>{p.icon}{p.name}</li>)}</ul></div>
          <p className="x3-out"><b>{STEPS[2].name}</b> {STEPS[2].text}</p>
        </div>
        <div className="x3-foot"><Ticks /><Stats /></div>
      </PlayInView>
    </section>
  );
}
