import './what-is.css';
import PlayInView from './PlayInView';
import RisingSteps from './RisingSteps';

/** Event Intelligence page, "What Is Event Intelligence?": the original words beside the Rising steps visual. Only the visual moves. */
export default function WhatIsEventIntelligence() {
  return (
    <section className="eis-about-section ei">
      <PlayInView className="ei-play">
        <div className="container">
          <div className="ei-grid">
            <div className="eis-about-content">
              <div className="eis-about-badge"><i className="fas fa-atom" aria-hidden="true"></i><span>Scientific Foundation</span></div>
              <h2 className="eis-about-title">What Is Event Intelligence?</h2>
              <p className="eis-about-description">Event Intelligence goes beyond traditional monitoring. Instead of generating isolated alerts, EIS correlates signals across applications, infrastructure, network, cloud, and business systems to detect patterns, predict failures, and recommend actions.</p>
              <p className="eis-about-description">It transforms raw events into contextual, prioritized, and business-aligned insights. Where monitoring tells you what happened, Event Intelligence tells you why it happened, what will be impacted, and how to fix it.</p>
            </div>
            <RisingSteps />
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
