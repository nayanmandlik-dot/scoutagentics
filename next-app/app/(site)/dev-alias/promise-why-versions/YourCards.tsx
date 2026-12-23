import './your-cards.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { REASONS, Title, vars } from './parts';

/** 1. The page's own four cards. Each small icon becomes a moving picture of its idea. */
export default function YourCards() {
  return (
    <section className="pv y1" aria-label="Version 1: Your cards, moving">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <ul>{REASONS.map(({ title, text, Picture }, i) => <li key={title} style={vars({ '--i': i })}><div className="y1-pic"><Picture /></div><h3>{title}</h3><p className="pv-say">{text}</p></li>)}</ul>
      </PlayInView>
    </section>
  );
}
