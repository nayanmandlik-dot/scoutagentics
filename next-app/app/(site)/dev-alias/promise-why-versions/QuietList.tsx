import './quiet-list.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { REASONS, Title, vars } from './parts';

/** 4. No boxes: the heading on the left, four quiet rows on the right, each with its small moving picture. */
export default function QuietList() {
  return (
    <section className="pv y4" aria-label="Version 4: Quiet list">
      <PlayInView className="sc-wrap pv-play y4-two">
        <div className="y4-head"><Title /></div>
        <ul>{REASONS.map(({ title, text, Picture }, i) => <li key={title} style={vars({ '--i': i })}><div className="y4-pic"><Picture /></div><div><h3>{title}</h3><p className="pv-say">{text}</p></div></li>)}</ul>
      </PlayInView>
    </section>
  );
}
