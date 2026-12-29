import './workforce-hero.css';
import type { CSSProperties } from 'react';
import { agents } from '../../data/home';
import { BookDemoButton } from '../ds/BookDemo';
import Icon from '../ds/Icon';

/** When each agent's line lights up. Turns alternate across the circle so the movement stays balanced. */
const TURNS = [9, 2, 7, 0, 5, 10, 3, 8, 1, 6, 11, 4];

/** The Director with the twelve department agents around. */
export function AgentCircle() {
  return (
    <div className="wh-org" role="group" aria-label="Mission Control organizational view of Scout AI agents, with The Director at the centre surrounded by department agents">
      <div className="wh-lead">
        <img src="/site/agents/director.webp" alt="" width={198} height={198} fetchPriority="high" />
        <strong>The Director</strong><span>Chief of Staff</span>
      </div>
      <ul>
        {agents.map((a, i) => (
          <li key={a.id} style={{ '--a': `${i * 30 - 90}deg`, '--i': i, '--d': `${TURNS[i] * 2 - 24}s` } as CSSProperties}>
            <i aria-hidden="true" />
            <div><img src={`/site/agents/${a.id}.webp`} alt="" width={112} height={112} /><strong>{a.name}</strong><span>{a.role}</span></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Mission Control first section: words and buttons styled like the homepage hero, next to the homepage's circle of agents. */
export default function WorkforceHero() {
  return (
    <section className="wh" id="main-content">
      <div className="sc-wrap wh-grid">
        <div className="wh-copy">
          <div className="wh-badge"><h1>Mission Control, AI Workforce Hub</h1></div>
          <h2>See Your <span>Entire AI Workforce</span> in Action</h2>
          <p className="wh-text">
            Mission Control is the operational hub for your entire AI. It provides a live organizational view of every AI agent, showing how agents are structured across teams, departments, and business functions, and how they collaborate to support your organization. From a single dashboard, maintain complete visibility into your growing AI workforce — and simply click any agent to begin chatting.
          </p>
          <div className="wh-cta">
            <BookDemoButton type="button" className="wh-act wh-act-main sc-hero-demo" title="Book a 30-min Call">Schedule a Demo<Icon name="arrow" /></BookDemoButton>
            <button type="button" className="wh-act wh-act-ghost" title="Start your 7-Day Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">Explore the Platform</button>
          </div>
        </div>
        <AgentCircle />
      </div>
    </section>
  );
}
