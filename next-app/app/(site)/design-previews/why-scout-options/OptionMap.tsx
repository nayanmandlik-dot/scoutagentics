import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import { GOVERNANCE, Heading, Lead, More, STEPS, vars } from './content';

const SOURCES = ['Network', 'Apps', 'Cloud', 'Logs', 'Metrics', 'Traces'];
/** Centres on a 1360 x 540 canvas. */
const AT = [[310, 270], [600, 270], [915, 130], [915, 410], [1240, 270]];
const LINKS = ['M310 270H600', 'M600 270C760 270 750 130 915 130', 'M600 270C760 270 750 410 915 410', 'M915 130C1080 130 1070 270 1240 270', 'M915 410C1080 410 1070 270 1240 270'];

/** Option 4. The workflow as a connected map, standing on the governance layer. */
export default function OptionMap() {
  return (
    <section className="sc-sec wo-4">
      <PlayInView className="sc-wrap">
        <div className="wo-4-head"><p className="sc-kicker">Why Scout</p><Heading /><Lead /></div>
        <div className="wo-4-map">
          <svg className="wo-4-lines" viewBox="0 0 1360 540" preserveAspectRatio="none" fill="none" aria-hidden="true">
            {SOURCES.map((s, i) => <path key={s} className="wo-4-raw" d={`M60 ${45 + i * 90}C190 ${45 + i * 90} 170 270 310 270`} />)}
            {LINKS.map((d) => <path key={d} d={d} />)}
            {SOURCES.map((s, i) => <path key={s} className="wo-4-run wo-4-rawrun" pathLength="100" d={`M60 ${45 + i * 90}C190 ${45 + i * 90} 170 270 310 270`} style={{ animationDelay: `${(i * 7 % 6) * 0.45}s` }} />)}
            {LINKS.map((d, i) => <path key={d} className="wo-4-run" pathLength="100" d={d} style={{ animationDelay: `${[0, 1, 1, 2, 2][i] * 0.8}s` }} />)}
            {[310, 600, 915, 1240].map((x) => <path key={x} className="wo-4-drop" d={`M${x} ${x === 915 ? 410 : 270}V540`} />)}
          </svg>
          <ul className="wo-4-src" aria-label="Sources">{SOURCES.map((s, i) => <li key={s} style={vars({ '--y': `${(45 + i * 90) / 5.4}%` })}>{s}</li>)}</ul>
          <ol className="wo-4-nodes">
            {STEPS.map((s, i) => (
              <li key={s.title} style={vars({ '--x': `${AT[i][0] / 13.6}%`, '--y': `${AT[i][1] / 5.4}%` })}>
                <div><span className="sc-chip"><Icon name={s.icon} /></span><p className="wo-step">Step {i + 1}</p></div>
                <h3>{s.title}</h3><p>{s.short}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="wo-4-rail">
          <div><h3>Scout governance framework</h3><p>Built on Promise Theory, under every step</p></div>
          <ul>{GOVERNANCE.map((g) => <li key={g.label}><Icon name={g.icon} />{g.label}</li>)}</ul>
        </div>
        <p className="wo-4-more"><More /></p>
      </PlayInView>
    </section>
  );
}
