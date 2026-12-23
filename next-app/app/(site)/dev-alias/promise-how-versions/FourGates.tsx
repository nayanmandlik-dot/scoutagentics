import './four-gates.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Engine, PROMISES, Stats, STEPS, Ticks, Title, vars } from './parts';

const End = ({ step }: { step: (typeof STEPS)[number] }) => <div className="x2-end"><span>{step.icon}</span><b>{step.name}</b><small>{step.text}</small></div>;

/** 2. One line across the page. The event passes four gates, one for each promise, and comes out as a verified action. */
export default function FourGates() {
  return (
    <section className="pv x2" aria-label="Version 2: Four gates">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-top"><div><Title /></div><div><Engine /></div></div>
        <div className="x2-way">
          <i className="x2-line"><i /></i>
          <End step={STEPS[0]} />
          <div className="x2-engine">
            <p><b>{STEPS[1].name}</b><small>{STEPS[1].text}</small></p>
            <ol>{PROMISES.map((p, i) => <li key={p.name} style={vars({ '--i': i })}><span className="pv-ico">{p.icon}</span><b>{p.name}</b></li>)}</ol>
          </div>
          <End step={STEPS[2]} />
        </div>
        <div className="x2-foot"><Ticks /><Stats /></div>
      </PlayInView>
    </section>
  );
}
