import './your-screen.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Engine, PROMISES, Stats, STEPS, Ticks, Title, vars } from './parts';

/** 1. The page's own layout. An event travels through the picture; while it is in the engine, the four promise cards light up. */
export default function YourScreen() {
  return (
    <section className="pv x1" aria-label="Version 1: Your layout, moving">
      <PlayInView className="sc-wrap pv-play">
        <div className="x1-head"><Title /></div>
        <div className="x1-two">
          <div>
            <Engine /><Ticks />
            <ul className="x1-cards">{PROMISES.map((p, i) => <li key={p.name} style={vars({ '--i': i })}><span className="pv-ico">{p.icon}</span><div><small>Promise</small><b>{p.name}</b></div></li>)}</ul>
          </div>
          <div className="x1-screen">
            <em>AI²</em>
            <ol>{STEPS.map((s, i) => <li key={s.name} data-main={i === 1 || undefined} style={vars({ '--i': i })}><span>{s.icon}</span><b>{s.name}</b><small>{s.text}</small>{i < 2 && <i><i /></i>}</li>)}</ol>
            <Stats />
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
