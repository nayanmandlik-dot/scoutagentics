import './trace-back.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Design, LOG, POINTS, Title, vars } from './parts';

/** 2. "Trace exactly why an agent acted": a light starts at the record and travels back to where the promise began. */
export default function TraceBack() {
  return (
    <section className="pv a2" aria-label="Version 2: Trace it back">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="a2-path">
          <i className="a2-light" />
          <ol>{LOG.map(({ name, value, note }, i) => <li key={name} style={vars({ '--back': 5 - i })}><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 12.5l4 4 8-9" /></svg></i><b>{name}</b><span>{value}{note && <small>{note}</small>}</span></li>)}</ol>
        </div>
        <div className="a2-words">
          <div><Design /></div>
          <ul>{POINTS.map(({ icon, title, text }) => <li key={title}><span className="pv-ico">{icon}</span><h3>{title}</h3><p className="pv-say">{text}</p></li>)}</ul>
        </div>
      </PlayInView>
    </section>
  );
}
