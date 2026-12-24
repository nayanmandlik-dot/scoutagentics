import './recognition.css';
import PlayInView from '../eis/PlayInView';

/**
 * The Gartner Cool Vendor 2026 banner, between "Why Scout" and "The AI challenge".
 * It is a labelled region and not a <section>, so the alternating backgrounds of the sections below stay as they are.
 */
export default function Recognition() {
  return (
    <div className="gcv" role="region" aria-labelledby="gcv-title">
      <div className="sc-wrap" data-reveal="">
        <PlayInView className="gcv-box">
          <div className="gcv-words">
            <p className="sc-kicker">Industry recognition</p>
            <h2 id="gcv-title">Scout Recognized as a <span>Gartner Cool Vendor 2026</span></h2>
            <p className="gcv-report">In &ldquo;Coolest Vendor Innovations in AI for IT Operations, 2026&rdquo; report</p>
            <p>Being named a Gartner® Cool Vendor™ is a significant industry recognition given to select companies that Gartner analysts identify as innovative, impactful, and intriguing within emerging technology markets.</p>
            <small>COOL VENDORS is a trademark of Gartner, Inc. and/or its affiliates.</small>
          </div>
          <div className="gcv-badge">
            {/* Scout's own emblem, in the site's type: it is not Gartner's official badge */}
            <div className="gcv-award" role="img" aria-label="Gartner Cool Vendor 2026">
              <svg className="gcv-ticks" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48.6" pathLength={90} /></svg>
              <i className="gcv-light" />
              <div className="gcv-disc" aria-hidden="true"><span>Gartner<sup>®</sup></span><b>Cool Vendor</b><em>2026</em></div>
            </div>
          </div>
        </PlayInView>
      </div>
    </div>
  );
}
