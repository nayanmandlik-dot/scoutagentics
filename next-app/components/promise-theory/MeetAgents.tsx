'use client';

import './meet-agents.css';
import PlayInView from '../eis/PlayInView';
import { Blend, Command, Drift, Forecast, Judge, Path, Transform, Trend } from './AgentPictures';
import { useSteps } from './useSteps';

const Line = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

const AGENTS = [
  { name: 'The Predictor', role: 'Future forecasting', text: 'Anticipates network load, reliability risks, and performance bottlenecks up to 48 hours in advance. Helps teams prepare before impact occurs.', can: ['Predicts failure hotspots and SLA risks', 'Forecasts traffic/load patterns using historical baselines', 'Recommends preventative actions'], Picture: Forecast, icon: <Line d="M4 4v16h16M7 15l4-5 3 3 5-7" /> },
  { name: 'The Drifter', role: 'Drift detection', text: 'Identifies slow, subtle configuration drift, dependency mismatch, and reliability erosion across long periods.', can: ['Highlights config changes that introduce risk', 'Detects system mismatches across environments', 'Maps drift impact to service reliability'], Picture: Drift, icon: <Line d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5" /> },
  { name: 'The Prophet', role: 'Path health', text: 'Predicts optimal routing paths, ISP instability, and upstream provider issues before they degrade experience.', can: ['Detects high-risk network paths', 'Predicts provider failover requirements', 'Suggests alternate routing strategies'], Picture: Path, icon: <Line d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14" /> },
  { name: 'The Blender', role: 'Data correlation', text: 'Correlates logs, metrics, events, and traces from disjointed systems into one unified storyline for fast issue identification.', can: ['Merges cross-tool observability signals', 'Builds complete incident context in seconds', 'Reduces noise with smart clustering'], Picture: Blend, icon: <Line d="M9 3h6M10 3v6L5 18.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9" /> },
  { name: 'The Trender', role: 'Trend analysis', text: 'Analyzes variance, anomaly movement, and KPI drift to detect emerging reliability patterns early.', can: ['Spots upward/downward trends across services', 'Highlights KPI behavior indicating future issues', 'Provides insight into performance direction'], Picture: Trend, icon: <Line d="M3 17l6-6 4 4 8-8M15 7h6v6" /> },
  { name: 'The Bishop', role: 'Command & Communication Agent', text: 'Acts as the central coordinator and communicator across agents, aligning actions, managing escalation, and translating system signals into clear guidance.', can: ['Orchestrates agent actions and workflows', 'Translates signals into clear guidance', 'Manages escalation and team communication'], Picture: Command, icon: <Line d="M12 3v2M12 5c3 2.5 4.5 4.5 4.5 7 0 2-1.5 3.5-4.5 3.5S7.5 14 7.5 12c0-2.5 1.5-4.5 4.5-7zM12 8.5v4M10 10.5h4M9 15.5L7.5 20h9L15 15.5" /> },
  { name: 'The Transformer', role: 'Synthetic Data & Code Transformation Agent', text: 'Generates synthetic data and transforms code to enable safe testing, simulation, and modernization without impacting production systems.', can: ['Generates realistic synthetic datasets', 'Transforms and modernizes application code', 'Enables safe system simulations'], Picture: Transform, icon: <Line d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" /> },
  { name: 'The Critic', role: 'Compliance & Trust Evaluation Agent', text: 'Continuously evaluates agent behavior against ISO 42001 governance and calculates AI² trust scores for transparency and accountability.', can: ['Monitors ISO 42001 compliance', 'Evaluates AI² trust and reliability', 'Flags governance and audit risks'], Picture: Judge, icon: <Line d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6zM9 12l2 2 4-4" /> },
];

/** "Meet Our Agents": the names on the left, one agent at a time on the right. Moves on by itself until a visitor picks a name. */
export default function MeetAgents() {
  const { box, on, auto, pick } = useSteps(AGENTS.length, 6);
  return (
    <section className="moa" aria-labelledby="meet-agents">
      <PlayInView className="sc-wrap moa-play">
        <div className="moa-head">
          <p className="moa-kicker">The agent fleet</p>
          <h2 id="meet-agents">Meet Our <span>Agents</span></h2>
          <p className="moa-lead">A coordinated team of specialized AI agents, each bound by Promise Theory to specific operational domains.</p>
        </div>
        <div className="moa-two" ref={box}>
          <ol data-auto={auto || undefined}>
            {AGENTS.map(({ name, icon }, i) => (
              <li key={name} data-on={i === on || undefined}>
                <button type="button" aria-pressed={i === on} onClick={() => pick(i)}><span>{icon}</span>{name}</button><i key={String(i === on)} />
              </li>
            ))}
          </ol>
          <div className="moa-stage">
            {AGENTS.map(({ name, role, text, can, Picture }, i) => (
              <article key={name} data-on={i === on || undefined}>
                <div>
                  <p className="moa-no">Agent 0{i + 1}</p>
                  <h3>{name}</h3>
                  <p className="moa-role">{role}</p>
                  <p className="moa-text">{text}</p>
                  <p className="moa-can">Capabilities</p>
                  <ul>{can.map((item) => <li key={item}><Line d="M4 12.5l5 5L20 7" />{item}</li>)}</ul>
                </div>
                <div className="moa-pic"><Picture /></div>
              </article>
            ))}
          </div>
        </div>
      </PlayInView>
    </section>
  );
}
