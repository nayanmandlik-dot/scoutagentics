import './one-promise.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { COMMITMENTS, POINTS, Statement, Title, vars } from './parts';

/** 2. No boxes. One promise travels from Agent A to Agent B and passes the three ideas on its way. */
export default function OnePromise() {
  return (
    <section className="pv w2" aria-label="Version 2: One promise, three stops">
      <PlayInView className="sc-wrap pv-play">
        <div className="w2-top"><div><Title /></div><div><Statement /></div></div>
        <div className="w2-way">
          <b className="w2-agent">Agent A</b>
          <div className="w2-track">
            <i className="w2-line"><i /></i><small>Promise</small>
            <ol>{POINTS.map((p, i) => <li key={p.title} className="pv-point" style={vars({ '--i': i })}><span className="pv-ico">{p.icon}</span><h4>{p.title}</h4><p>{p.text}</p></li>)}</ol>
          </div>
          <b className="w2-agent w2-end">Agent B</b>
        </div>
        <p className="w2-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{COMMITMENTS}</p>
      </PlayInView>
    </section>
  );
}
