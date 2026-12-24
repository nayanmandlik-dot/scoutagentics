import './your-layout.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Design, LOG, POINTS, Title, vars } from './parts';

/** 1. The page's own layout. The log writes itself; then each card lights up together with the log lines that prove it. */
export default function YourLayout() {
  return (
    <section className="pv a1" aria-label="Version 1: Your layout, moving">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="a1-two">
          <div className="a1-log">
            <p><i /><i /><i /><span>scout-engine.log</span></p>
            <ol>
              {LOG.map(({ tag, name, value, note, group }, i) => (
                <li key={name} data-tag={tag} style={vars({ '--i': i, '--g': group })}>
                  <b>[{tag}]</b><span>{i === 0 ? 'Initializing Promise Context...' : <>{name}: <em>{value}</em>{note && ` ${note}`}{i === 5 && '.'}</>}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Design />
            <ul>{POINTS.map(({ icon, title, text }, i) => <li key={title} className="pv-glass" style={vars({ '--g': i })}><span className="pv-ico">{icon}</span><div><h3>{title}</h3><p className="pv-say">{text}</p></div></li>)}</ul>
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
