import './connected-canvas.css';
import type { ReactNode } from 'react';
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

type Props = {
  /** Small line above the title; null leaves it out. */
  eyebrow?: string | null;
  title?: ReactNode; lead?: string; steps?: string[]; features?: { title: string; text: string }[];
  id?: string; titleId?: string;
  /** Anything that belongs below the picture. */
  children?: ReactNode;
};

/** Simple steps flow into one agent, which flows out to its features. The defaults are Agent Studio's "Design & Build". */
export default function ConnectedCanvas({
  eyebrow = 'Design & Build',
  title = <>If you can fill out a form, <span>you can build an agent.</span></>,
  lead = "Agent Studio's low-code builder guides you the whole way: name your agent, describe what it should do, pick a model and tone, connect your tools, and hit generate. No blank page and no engineering degree — just a few simple steps from idea to a working agent.",
  steps = STEPS,
  features = FEATURES,
  id,
  titleId = 'design-build-title',
  children,
}: Props) {
  return (
    <section className="cc" id={id} aria-labelledby={titleId}>
      <div className="container">
        <div className="cc-head">
          {eyebrow && <p className="cc-eyebrow">{eyebrow}</p>}
          <h2 id={titleId}>{title}</h2>
          <p className="cc-lead">{lead}</p>
        </div>
        <div className="cc-canvas">
          <ol className="cc-steps">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
          <Wires rows={steps.length} />
          <div className="cc-hub"><DeployArt /></div>
          <Wires rows={features.length} out />
          <div className="cc-features">
            {features.map(({ title, text }) => <div key={title} className="cc-feature"><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
