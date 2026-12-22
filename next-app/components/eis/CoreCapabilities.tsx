import './core-capabilities.css';
import PlayInView from './PlayInView';
import { Correlation, Impact, Orchestration, Prediction, RootCause, Visibility } from './capability-objects';

const CAPABILITIES = [
  { Art: Correlation, title: 'Real-Time Event Correlation', text: 'Automatically groups related events across all domains using AI-powered dependency mapping. Reduces thousands of alerts to actionable incidents with clear relationships.' },
  { Art: Visibility, title: 'Cross-Domain Visibility', text: 'Unified view across network, application, infrastructure, and cloud layers. See the complete picture of your operational health in a single pane of glass.' },
  { Art: Prediction, title: 'Predictive Incident Detection', text: 'Machine learning models forecast potential incidents 15-30 minutes before they occur. Prevent failures instead of reacting to them, protecting SLAs proactively.' },
  { Art: RootCause, title: 'Automated Root Cause Analysis', text: 'AI-powered RCA identifies the primary source of failures within minutes. Dependency graphs show exactly how issues propagate through your infrastructure.' },
  { Art: Orchestration, title: 'Intelligent Alert Orchestration', text: 'AI-powered noise suppression, alert deduplication, and smart routing ensure only high-impact incidents reach the right team at the right time. Reduce alert volume by up to 85% while accelerating response.' },
  { Art: Impact, title: 'Business Impact Mapping', text: 'Correlates technical events to business services, revenue streams, and customer segments. Understand the real business impact of every incident immediately.' },
];

/** Event Intelligence page, "Core Capabilities": six floating 3D objects at staggered heights, each above its original words. */
export default function CoreCapabilities() {
  return (
    <section className="cc">
      <PlayInView className="cc-play">
        <div className="container">
          <div className="cc-head">
            <div className="cc-badge"><i className="fas fa-file-alt" aria-hidden="true"></i><span>Enterprise Grade</span></div>
            <h2>Core Capabilities</h2>
            <p className="cc-lead">Everything you need for intelligent event management</p>
          </div>
          <div className="cc-objects">
            {CAPABILITIES.map(({ Art, title, text }) => (
              <div key={title} className="cc-object">
                <div className="cc-art"><Art /></div>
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
