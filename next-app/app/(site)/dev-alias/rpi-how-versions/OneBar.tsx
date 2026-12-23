import './one-bar.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Custom, FACTORS, Title, vars } from './parts';

/** 2. One whole score, divided in the real proportions; each factor stands under its own part. No boxes. */
export default function OneBar() {
  return (
    <section className="pv w2" aria-label="Version 2: One bar">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <ul>{FACTORS.map(({ name, text, share }, i) => <li key={name} data-f={i} style={vars({ '--i': i })}><p className="pv-num">{share}%</p><div><h3>{name}</h3><p className="pv-say">{text}</p></div></li>)}</ul>
        <div className="w2-own"><div><Custom /></div><div className="w2-mix" aria-hidden="true">{FACTORS.map(({ name }, i) => <i key={name} data-f={i} />)}</div></div>
      </PlayInView>
    </section>
  );
}
