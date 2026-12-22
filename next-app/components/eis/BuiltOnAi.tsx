import './built-on-ai.css';
import PlayInView from './PlayInView';

/** The six reasons, in page order: left, right, left, right. `line` runs from the card to the logo. */
const REASONS = [
  { icon: 'fa-brain', title: 'AI-Native Architecture', line: 'M0 104C90 104 60 330 190 330', text: 'Built from the ground up with AI at its core. Not bolted-on intelligence, but native machine learning that continuously improves with your data, powered by AWS Bedrock and AWS Foundry.' },
  { icon: 'fa-shield-alt', title: 'Promise Theory', line: 'M400 104C310 104 340 330 210 330', text: 'The only Event Intelligence platform built on Promise Theory principles. Ensures autonomous, predictable, and explainable AI decision-making.' },
  { icon: 'fa-heartbeat', title: 'RI² Integration', line: 'M0 330H190', text: 'Seamlessly integrates with our Reliability Performance Index framework. Translate event intelligence into business-level reliability scores.' },
  { icon: 'fa-users-cog', title: 'Agentic AI Workforce', line: 'M400 330H210', text: 'Powered by specialized AI agents for correlation, prediction, drift detection, and executive summarization. These agents are graded using our patented Agentic Integrity Index.' },
  { icon: 'fa-chart-bar', title: 'Enterprise-Grade Scalability', line: 'M0 556C90 556 60 330 190 330', text: 'Process millions of events per second without degradation. Proven at enterprise scale with complex, distributed, multi-cloud environments.' },
  { icon: 'fa-project-diagram', title: 'Agentic Swarm Intelligence', line: 'M400 556C310 556 340 330 210 330', text: 'Powered by a Beehive pattern, Scout replaces rigid API-first orchestration with coordinated AI agents. Specialized agents collaborate, analyze, and execute tasks in parallel. The swarm adapts dynamically to deliver scalable intelligence across complex enterprise workflows.' },
];

/** Event Intelligence page, "Built on AI, Designed for Scale": the Scout logo in the middle, joined to six reasons. */
export default function BuiltOnAi() {
  return (
    <section className="eis-built-section bo" aria-labelledby="built-title">
      <PlayInView className="bo-play">
        <div className="container">
          <div className="bo-head">
            <p className="bo-badge"><i className="fas fa-mountain" aria-hidden="true"></i>Built for Enterprise Scale</p>
            <h2 id="built-title">Built on AI, Designed for Scale</h2>
            <p className="bo-lead">Why Scout is the right choice for Event Intelligence</p>
          </div>
          <div className="bo-map">
            <div className="bo-core" aria-hidden="true">
              <svg viewBox="0 0 400 660" preserveAspectRatio="none" fill="none">
                {REASONS.map((r) => <path key={r.icon} className="bo-line" d={r.line} />)}
                {REASONS.map((r, i) => <path key={r.icon} className={`bo-run bo-run-${i}`} pathLength="100" d={r.line} style={{ animationDelay: `${i * 0.5}s` }} />)}
              </svg>
              <div className="bo-orb"><i /><i /><span><img src="/Images/Scout-footer.webp" alt="" width={378} height={125} loading="lazy" /></span></div>
            </div>
            {REASONS.map((r, i) => (
              <article key={r.icon} className={`bo-reason bo-reason-${i}`}>
                <span className="bo-icon"><i className={`fas ${r.icon}`} aria-hidden="true"></i></span>
                <div><h3>{r.title}</h3><p>{r.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
