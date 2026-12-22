// Header menus. Links and copy are the live site's.
import type { IconName } from '../components/ds/Icon';

export const PORTAL_URL = 'https://portal.scoutitmonitor.com/';

/** `demo` opens the booking popup instead of following a link. */
export type MenuAction = { label: string; href: string } | { label: string; demo: true };
export type MenuItem = { label: string; tag?: string; text: string; href: string; icon: IconName };
export type Menu = {
  label: string;
  title: string;
  intro: string;
  badge?: string;
  stats?: { value: string; label: string }[];
  notes?: { label: string; text: string }[];
  actions: MenuAction[];
  heading: string;
  items: MenuItem[];
};

export const menus: Menu[] = [
  {
    label: 'Features',
    title: 'Platform Features',
    intro: 'Our patented innovations power the agentic era',
    badge: 'All core differentiators are patent pending',
    notes: [
      { label: 'Reliability & Agent Impact Intelligence', text: 'Real-time visibility into reliability performance and the impact of agents across your stack.' },
      { label: 'AI²', text: 'Proprietary agentic integrity and performance scoring that measures what matters most.' },
      { label: 'Mental Map', text: 'Cognitive terrain mapping that visualizes context, relationships, and hidden dependencies.' },
    ],
    actions: [{ label: 'See Platform Demo', demo: true }, { label: 'View Documentation', href: '/Documentation.html' }],
    heading: 'Core Features',
    items: [
      { label: 'Agent Studio', icon: 'cube', href: '/feature/agentstudio.html', text: 'Design, build, and orchestrate AI agents with low-code tools and enterprise guardrails.' },
      { label: 'Centralized Agent Ops', icon: 'gauge', href: '/Solutions/missioncontrol.html', text: 'The only agentic AI platform to operate, monitor, and optimize every agent from a single command center.' },
      { label: 'Agentic Assessment & Discovery', icon: 'search', href: '/assessment.html', text: 'Discover shadow agents, assess your agentic opportunities, and build an agentic roadmap for all parts of your business.' },
      { label: 'Enterprise Event Intelligence', icon: 'nodes', href: '/feature/eis.html', text: 'Ingest any data, business or technical, and our core agent team will correlate across all domains for faster and smarter decisions.' },
      { label: 'Reliability Intelligence Index (RI²)', icon: 'target', href: '/feature/RPI-index.html', text: 'Combined with our award winning mental map, RI² Scoring provides a view into how well agents work with humans and their business impact.' },
      { label: 'Promise Theory Governance', icon: 'shield', href: '/promise-theory.html', text: 'Agents operating in swarms governed by the Promise Theory with constant reinforcement by "The Critic".' },
    ],
  },
  {
    label: 'Solutions',
    title: 'Solutions Overview',
    intro: 'Tailored monitoring for every team & industry',
    stats: [
      { value: '500', label: 'Companies Worldwide' },
      { value: '40%', label: 'Avg. Downtime Reduction' },
      { value: '99.9%', label: 'Uptime SLA Achieved' },
    ],
    actions: [
      { label: 'Read Case Studies', href: '/Case-Studies.html' },
      { label: 'Talk to an Expert', demo: true },
      { label: 'Calculate Your ROI', href: '/feature/RPI-index.html' },
    ],
    heading: 'Solutions',
    items: [
      { label: 'Total Signal', tag: 'EEIS · Enterprise Event Intelligence System', icon: 'eye', href: '/feature/eis.html', text: 'Full-stack monitoring and observability across networks, infrastructure, apps, and AI — one live view.' },
      { label: 'Agentic Ignition', tag: 'ATP · Agentic Transformation Platform', icon: 'bolt', href: '/Solutions/atp.html', text: 'Move from digital to agentic — find high-value AI opportunities and adopt secure, governed agents.' },
      { label: 'The Forge', tag: 'Agentic Studio · Build', icon: 'cube', href: '/feature/agentstudio.html', text: 'Design, build, test, and deploy production-ready AI agents — low-code, with guardrails included.' },
      { label: 'Ground Control', tag: 'Agentic Studio · Management & Governance', icon: 'sliders', href: '/feature/agentstudio.html', text: 'Centralized controls, policies, and lifecycle management for every agent you run.' },
      { label: 'Mission Control', tag: 'Chat · Agentic Workforce Execution', icon: 'target', href: '/Solutions/missioncontrol.html', text: 'Direct your agentic workforce by chat — real-time orchestration that turns intent into action.' },
      { label: 'Legacy Liftoff', tag: 'RecodeIT', icon: 'layers', href: '/Solutions/recodeIT.html', text: 'Bring legacy systems into the agentic era with AI-driven automation and operational intelligence.' },
      { label: 'Healthcare AI Agents', tag: 'Healthcare · Clinical & Revenue Workflows', icon: 'pulse', href: '/Solutions/healthcare-ai-agent.html', text: 'Support clinical documentation, data queries, wound assessment, and denial management with AI agents built for human oversight.' },
    ],
  },
  {
    label: 'Resources',
    title: 'Learning Center',
    intro: 'Expert insights and knowledge to maximize reliability',
    stats: [
      { value: '200+', label: 'Articles & Guides' },
      { value: '50+', label: 'Case Studies Published' },
      { value: '24/7', label: 'Expert Support' },
    ],
    actions: [{ label: 'Subscribe to Newsletter', href: '#sf-newsletter-title' }],
    heading: 'Explore Resources',
    items: [
      { label: 'Blogs', icon: 'book', href: '/blog/', text: 'Latest insights, trends, and best practices in reliability engineering' },
      { label: 'Case Studies', icon: 'award', href: '/Case-Studies.html', text: 'Real customer success stories and measurable results' },
      { label: 'Help Guides', icon: 'clipboard', href: '/Help-guide.html', text: 'Step-by-step tutorials and documentation to get you started' },
      { label: 'Documentation', icon: 'folder', href: '/Documentation.html', text: 'Explore guides, API references, and platform setup instructions' },
    ],
  },
];
