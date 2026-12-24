import './why-scout.css';
import { capabilities } from '../../data/home';
import Icon, { type IconName } from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

/** In the order of `capabilities`; the last one is the base of the panel. */
const ICONS: IconName[] = ['bulb', 'user', 'clipboard', 'route', 'shield', 'nodes'];

export default function WhyScout() {
  return (
    <section className="sc-sec">
      <div className="sc-wrap why">
        <PlayInView className="why-side">
          <div className="why-glass" data-reveal="">
            <h3>Key capabilities</h3>
            <ul>{capabilities.map((c, i) => <li key={c}><Icon name={ICONS[i] ?? 'handshake'} />{c}</li>)}</ul>
          </div>
        </PlayInView>
        <div className="why-words" data-reveal="">
          <p className="sc-kicker">Why Scout</p>
          <h2>AI without governance creates risk. <span className="sc-tint">AI with governance creates trust.</span></h2>
          <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
          <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
          <a className="sc-btn sc-btn-quiet" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  );
}
