import { Traces, type Label } from '../agent-studio/FirstAgent';
import Icon from '../ds/Icon';
import { PromiseStack } from './PromiseStack';
import './promise-theory.css';

/** The words on the lines all come from the section's own text: what goes in on the left, the result on the right. */
const LEFT: Label[] = [
  { icon: 'cube', text: 'Autonomous AI', width: 194 },
  { icon: 'eye', text: 'Transparent', width: 164 },
  { icon: 'text', text: 'Behavioral contracts', width: 220 },
  { icon: 'sort', text: 'Rules', width: 110 },
];
const RIGHT: Label[] = [
  { icon: 'route', text: 'Explainable', width: 160 },
  { icon: 'person', text: 'Accountable', width: 166 },
  { icon: 'target', text: 'Human intent', width: 170 },
  { icon: 'shield', text: 'Governance', width: 164 },
];

/** Homepage "Promise Theory" section on the same panel as Agent Studio's "Build your first agent today". */
export default function PromiseTheory() {
  return (
    <section className="fx fx-promise" id="promise-theory" aria-labelledby="promise-theory-title">
      <div className="sc-wrap">
        <div className="fx-board" data-reveal="">
          <Traces side="left" labels={LEFT} />
          <Traces side="right" labels={RIGHT} />
          {/* Tablets and phones: inputs in a row above the text, results below */}
          <PromiseStack labels={LEFT} rows={[[0, 1, 2, 3]]} side="top" size="tab" seed={7} />
          <PromiseStack labels={LEFT} rows={[[0, 1], [2, 3]]} side="top" size="mob" seed={7} />
          <div className="fx-middle">
            <p className="sc-kicker">Built on a different philosophy</p>
            <h2 id="promise-theory-title">AI governance powered by <span>Promise Theory</span></h2>
            <p className="fx-lead">Scout&apos;s governance framework is powered by Promise Theory, enabling autonomous AI systems to operate through transparent behavioral contracts rather than rigid rules alone.<span className="fx-lead-more"> The result is AI that&apos;s more explainable, more accountable, and better aligned with human intent.</span></p>
            <div className="fx-actions">
              <a className="fx-main" href="/promise-theory.html">Explore the Scout Governance Framework<Icon name="arrow" /></a>
            </div>
          </div>
          <PromiseStack labels={RIGHT} rows={[[0, 1, 2, 3]]} side="bottom" size="tab" seed={19} />
          <PromiseStack labels={RIGHT} rows={[[0, 2], [1, 3]]} side="bottom" size="mob" seed={19} />
        </div>
      </div>
    </section>
  );
}
