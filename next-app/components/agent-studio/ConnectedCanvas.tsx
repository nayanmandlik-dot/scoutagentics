import './connected-canvas.css';
import { DeployArt } from './Lifecycle';

const STEPS = ['Name your agent', 'Describe what it should do', 'Pick a model and tone', 'Connect your tools', 'Hit generate'];
const FEATURES = [
  { title: 'Visual Agent Builder', text: 'Design intelligent agents on a guided, low-code canvas — define role, behavior, and reasoning without a blank page.' },
  { title: 'Workflow Orchestration', text: 'Orchestrate multi-step agent workflows that automate real work across tools, data, and teams.' },
  { title: 'Tool & Data Integrations', text: 'Connect the systems your business already runs on, with governed, permissioned access.' },
  { title: 'Multi-Agent Swarm Design', text: "Build agents that coordinate as a governed swarm, joining Scout's platform agents." },
];

/** Curves between a column of equal rows and the agent in the middle. */
function Wires({ rows, out = false }: { rows: number; out?: boolean }) {
  return (
    <svg className="cc-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {Array.from({ length: rows }, (_, i) => {
        const y = ((i + 0.5) / rows) * 100;
        const d = out ? `M0 50C55 50 45 ${y} 100 ${y}` : `M0 ${y}C55 ${y} 45 50 100 50`;
        return <g key={y}><path d={d} /><path className="cc-pulse" pathLength={1} d={d} style={{ animationDelay: `${-0.5 * i}s` }} /></g>;
      })}
    </svg>
  );
}

/** Agent Studio "Design & Build" section: five simple steps flow into one agent, which flows out to four features. */
export default function ConnectedCanvas() {
  return (
    <section className="cc" aria-labelledby="design-build-title">
      <div className="container">
        <div className="cc-head">
          <p className="cc-eyebrow">Design &amp; Build</p>
          <h2 id="design-build-title">If you can fill out a form, <span>you can build an agent.</span></h2>
          <p className="cc-lead">
            Agent Studio&apos;s low-code builder guides you the whole way: name your agent, describe what it should do, pick a model and tone, connect your
            tools, and hit generate. No blank page and no engineering degree — just a few simple steps from idea to a working agent.
          </p>
        </div>
        <div className="cc-canvas">
          <ol className="cc-steps">{STEPS.map((step) => <li key={step}>{step}</li>)}</ol>
          <Wires rows={STEPS.length} />
          <div className="cc-hub"><DeployArt /></div>
          <Wires rows={FEATURES.length} out />
          <div className="cc-features">
            {FEATURES.map(({ title, text }) => <div key={title} className="cc-feature"><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
