import ControlCheck from '../agent-studio/ControlCheck';
import FirstAgent from '../agent-studio/FirstAgent';
import BlogCards from '../sections/BlogCards';

/*
 * Mission Control sections that use the same designs as Agent Studio. Only the words live here; the
 * layouts are in components/agent-studio, so a design change there reaches both pages.
 */

export const OneDashboard = () => (
  <ControlCheck
    eyebrow="One Dashboard"
    title={<>Monitor, govern, and launch — <span>all from one place.</span></>}
    lead="Mission Control gives leadership complete command of the AI workforce: see what every agent is doing, set the rules they operate under, and kick off work — without leaving the hub. It keeps your whole workforce organized, connected, and governed."
    controls={['Monitor agent activity', 'Govern access & behavior', 'Launch AI-powered workflows', 'Complete workforce visibility', 'Rename & organize agents', 'Human-in-the-loop controls']}
    numbers={[]}
  />
);

export const WorkforceInsights = () => (
  <BlogCards
    title={<>Latest insights on <span>governed AI workforces</span></>}
    lead="Explore expert perspectives on coordinating, governing, and scaling AI agents in the enterprise."
    slugs={['promise-theory-benefits-for-a-reliable-agentic-workforce', 'how-to-combine-promise-theory-with-swarm-intelligence-agents', 'ai-agent-governance-enterprise-framework']}
    more
  />
);

export const SeeYourWorkforce = () => (
  <FirstAgent
    title={<>See your AI workforce <span>in action.</span></>}
    lead="Book a demo and take command of every agent across your organization — from a single hub."
    action="Schedule a Demo"
    points={[]}
    left={[
      { icon: 'person', text: 'HR manager', width: 156 },
      { icon: 'chart', text: 'FinOps agent', width: 160 },
      { icon: 'pulse', text: 'SRE agent', width: 140 },
      { icon: 'plus', text: 'Your own agents', width: 184 },
    ]}
    right={[
      { icon: 'eye', text: 'Monitor', width: 124 },
      { icon: 'shield', text: 'Govern', width: 119 },
      { icon: 'play', text: 'Launch', width: 118 },
      { icon: 'grid', text: 'Organize', width: 133 },
    ]}
  />
);
