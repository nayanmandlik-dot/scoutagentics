import './your-cards.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { AGENTS, Can, number, Title, vars } from './parts';

/** 1. The page's own eight cards, two in a row. Each small icon becomes a moving picture of the agent's work. */
export default function YourCards() {
  return (
    <section className="pv t1" aria-label="Version 1: Your cards, moving">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <ol>
          {AGENTS.map(({ name, role, text, can, Picture }, i) => (
            <li key={name} className="pv-glass" style={vars({ '--i': i })}>
              <div className="t1-top"><div className="t1-pic"><Picture /></div><div><p className="pv-no">{number(i)}</p><h3>{name}</h3><p className="pv-role">{role}</p></div></div>
              <p className="pv-say">{text}</p><Can items={can} />
            </li>
          ))}
        </ol>
      </PlayInView>
    </section>
  );
}
