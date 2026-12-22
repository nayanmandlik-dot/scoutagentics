import './business-outcomes.css';
import PlayInView from './PlayInView';
import { BookDemoLink } from '../ds/BookDemo';

const OUTCOMES = [
  { figure: '85', unit: '%', title: 'Reduction in Alert Noise', text: 'Filter out redundant and cascading alerts automatically' },
  { figure: '10', unit: 'x', title: 'Faster Root Cause Detection', text: 'AI-powered correlation identifies issues in seconds' },
  { figure: '70', unit: '%', title: 'Faster Incident Resolution', text: 'Reduce MTTR with intelligent prioritization and routing' },
  { figure: '99.9', unit: '%', title: 'Service Reliability', text: 'Predictive intelligence prevents incidents before impact' },
];

/** Passes through the centre of each sphere; the spheres' sizes and offsets are in business-outcomes.css. */
const SIGNAL = 'M181 145C310 145 400 256 528 256S725 133 846 133 1070 224 1193 224';

/** Event Intelligence page, "Business Outcomes": the four figures in glass spheres joined by one signal line. */
export default function BusinessOutcomes() {
  return (
    <section className="outc">
      <PlayInView className="outc-play">
        <div className="container">
          <div className="outc-head">
            <div>
              <h2>Business Outcomes</h2>
              <p className="outc-lead">Measurable impact on your operations</p>
            </div>
            <BookDemoLink className="btn eis-outcomes-cta-button">
              Schedule a Demo <i className="fas fa-arrow-right ms-2" aria-hidden="true"></i>
            </BookDemoLink>
          </div>
          <div className="outc-row">
            <svg className="outc-wire" viewBox="0 0 1360 460" preserveAspectRatio="none" aria-hidden="true">
              <path d={SIGNAL} />
              <path className="outc-run" pathLength={100} d={SIGNAL} />
            </svg>
            {OUTCOMES.map(({ figure, unit, title, text }) => (
              <div key={title} className="outc-item">
                <div className="outc-orb"><b>{figure}<span>{unit}</span></b></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
