import './one-large.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { BENEFITS, Field, Title } from './parts';

const FOUR = BENEFITS.slice(0, 4);
const { title: bigTitle, text: bigText } = BENEFITS[4];

/** 2. "10,000+ agents" gets one large picture; the other four benefits stand beside it. */
export default function OneLarge() {
  return (
    <section className="pv k2" aria-label="Version 2: One large, four small">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <div className="k2-two">
          <ul>{FOUR.map(({ title, text, Picture }) => <li key={title} className="pv-glass"><div className="k2-pic"><Picture /></div><h3>{title}</h3><p className="pv-say">{text}</p></li>)}</ul>
          <div className="k2-big pv-glass"><Field /><div><h3>{bigTitle}</h3><p className="pv-say">{bigText}</p></div></div>
        </div>
      </PlayInView>
    </section>
  );
}
