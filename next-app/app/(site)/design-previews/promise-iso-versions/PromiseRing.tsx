import './promise-ring.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Design, LOG, POINTS, Title, vars } from './parts';

/** 4. The six log entries as one circle that closes around ISO 42001. No boxes. */
export default function PromiseRing() {
  return (
    <section className="pv a4" aria-label="Version 4: Six checks, one circle">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="a4-two">
          <div className="a4-round">
            <div className="a4-ring">
              <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
                <circle cx="160" cy="160" r="146" stroke="rgba(130,205,224,.2)" strokeWidth="9" />
                {LOG.map(({ name }, i) => <circle key={name} className="a4-arc" style={vars({ '--i': i })} cx="160" cy="160" r="146" pathLength={600} strokeDasharray="88 600" strokeDashoffset={-(i * 100 + 6)} transform="rotate(-90 160 160)" />)}
                <circle className="a4-glow" cx="160" cy="160" r="116" />
                <path className="a4-shield" d="M160 78c13 9 26 13 40 13v29c0 25-16 42-40 51-24-9-40-26-40-51V91c14 0 27-4 40-13zM143 122l12 12 23-25" />
              </svg>
              <p><b>ISO 42001</b></p>
            </div>
            <ol>{LOG.map(({ name, value, note }, i) => <li key={name} style={vars({ '--i': i })}><b>{name}</b><span>{value} {note}</span></li>)}</ol>
          </div>
          <div>
            <Design />
            <ul>{POINTS.map(({ icon, title, text }) => <li key={title}><span className="pv-ico">{icon}</span><div><h3>{title}</h3><p className="pv-say">{text}</p></div></li>)}</ul>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
