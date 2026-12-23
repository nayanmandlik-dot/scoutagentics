import './your-cards.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { BENEFITS, Title, vars } from './parts';

/** 1. The page's own five cards in one row. Each small icon becomes a moving picture of its benefit. */
export default function YourCards() {
  return (
    <section className="pv k1" aria-label="Version 1: Your cards, moving">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <ul>{BENEFITS.map(({ title, text, Picture }, i) => <li key={title} className="pv-glass" style={vars({ '--i': i })}><div className="k1-pic"><Picture /></div><div><h3>{title}</h3><p className="pv-say">{text}</p></div></li>)}</ul>
      </PlayInView>
    </section>
  );
}
