/** Content and scoring of the AI Agent Governance Assessment. */

export type Answer = 'A' | 'B' | 'C';
type Band = { key: 'established' | 'developing' | 'limited'; label: string; min: number; max: number };

/** Points per answer. */
export const POINTS: Record<Answer, number> = { A: 3, B: 2, C: 1 };

/** Overall result, by total score. */
export const LEVELS: (Band & { summary: string; text: string })[] = [
  {
    key: 'established',
    label: 'Governed & Scaling',
    min: 36,
    max: 45,
    summary: 'Controls are consistent and working in practice.',
    text: 'Your organization has many of the controls needed to operate AI agents responsibly at scale. Your next opportunity is to make governance more continuous—connecting agent behavior, performance, integrity, and business outcomes.',
  },
  {
    key: 'developing',
    label: 'Governance in Progress',
    min: 25,
    max: 35,
    summary: 'Governance has started, but coverage is uneven.',
    text: 'Your organization has started putting AI governance in place, but visibility and controls may vary across teams or agents. As adoption grows, those inconsistencies can create operational and security gaps.',
  },
  {
    key: 'limited',
    label: 'AI Agent Visibility Gap',
    min: 15,
    max: 24,
    summary: 'Adoption may be moving faster than governance.',
    text: 'AI adoption may be moving faster than your governance model. You may not have a complete view of which agents are operating, what they can access, who owns them, or how they behave once deployed. Establishing visibility is the first step toward effective governance.',
  },
];

/** The five areas on the results screen. `questions` are positions in QUESTIONS. */
export const DIMENSIONS = [
  { label: 'Visibility & Ownership', questions: [0, 1, 2] },
  { label: 'Access & Security', questions: [3, 4, 5] },
  { label: 'Guardrails & Governance', questions: [6, 7, 8] },
  { label: 'Monitoring & Intervention', questions: [9, 10, 11] },
  { label: 'Performance & Accountability', questions: [12, 13, 14] },
];

/** Result for one area, by the sum of its three questions. */
export const DIMENSION_LEVELS: Band[] = [
  { key: 'established', label: 'Established', min: 7, max: 9 },
  { key: 'developing', label: 'Developing', min: 5, max: 6 },
  { key: 'limited', label: 'Limited Visibility', min: 3, max: 4 },
];

export const QUESTIONS: { text: string; answers: Record<Answer, string> }[] = [
  {
    text: 'Do you maintain a current inventory of AI agents?',
    answers: {
      A: 'Yes — we have a centralized inventory of agents in use and development.',
      B: 'Some teams track their agents, but we don’t have one complete view.',
      C: 'We’re not sure how many AI agents are currently being used.',
    },
  },
  {
    text: 'Does every agent have a business and technical owner?',
    answers: {
      A: 'Yes — ownership is clearly assigned.',
      B: 'For some agents, but not consistently.',
      C: 'Ownership is often unclear or undocumented.',
    },
  },
  {
    text: 'Can you determine what each agent does and what it affects?',
    answers: {
      A: 'Yes — we can quickly see its purpose, scope, and connected workflows.',
      B: 'Usually, but it requires checking with individual teams or systems.',
      C: 'Not reliably — we have limited visibility into what some agents are doing.',
    },
  },
  {
    text: 'Do you know what data, applications, APIs, and systems agents can access?',
    answers: {
      A: 'Yes — agent access is documented and visible.',
      B: 'We know most connections, but there are gaps.',
      C: 'We don’t have a complete picture of what our agents can access.',
    },
  },
  {
    text: 'Are agent permissions based on least privilege and reviewed?',
    answers: {
      A: 'Yes — permissions are limited and reviewed regularly.',
      B: 'We set permissions initially, but don’t consistently review them.',
      C: 'Permissions vary by team, and we’re not sure they’re consistently controlled.',
    },
  },
  {
    text: 'Can you identify unapproved AI tools or Shadow AI?',
    answers: {
      A: 'Yes — we have processes to identify and manage unapproved AI use.',
      B: 'We have policies, but limited ability to detect unapproved tools.',
      C: 'We don’t currently know which unapproved AI tools employees may be using.',
    },
  },
  {
    text: 'Are policies and guardrails defined?',
    answers: {
      A: 'Yes — agents operate within defined and enforceable boundaries.',
      B: 'We have general AI policies, but agent-specific guardrails are still developing.',
      C: 'We don’t yet have clear operational guardrails for AI agents.',
    },
  },
  {
    text: 'Is governance consistent across teams?',
    answers: {
      A: 'Yes — teams follow a common governance framework.',
      B: 'Some standards exist, but implementation varies by team.',
      C: 'Each team largely handles AI governance differently.',
    },
  },
  {
    text: 'Is there an approval/change process before production?',
    answers: {
      A: 'Yes — agents and major changes go through a defined review process.',
      B: 'Reviews happen, but the process isn’t consistent or fully documented.',
      C: 'Teams can deploy or modify agents without a formal governance review.',
    },
  },
  {
    text: 'Can you monitor agents once they are in production?',
    answers: {
      A: 'Yes — we can monitor agent activity and behavior continuously.',
      B: 'We have logs and basic monitoring, but limited behavioral visibility.',
      C: 'Once an agent is running, we have limited visibility into what it is doing.',
    },
  },
  {
    text: 'Do you have alerts and escalation paths?',
    answers: {
      A: 'Yes — defined alerts and escalation processes cover operational and behavioral issues.',
      B: 'We monitor technical failures, but behavioral or policy issues are harder to detect.',
      C: 'We largely depend on someone noticing and reporting a problem.',
    },
  },
  {
    text: 'Can humans intervene when necessary?',
    answers: {
      A: 'Yes — intervention procedures and controls are clearly defined.',
      B: 'People can intervene, but the process is mostly manual or informal.',
      C: 'We don’t have a clearly defined way to stop or override an agent.',
    },
  },
  {
    text: 'Have you defined KPIs or service expectations?',
    answers: {
      A: 'Yes — production agents have measurable KPIs and service expectations.',
      B: 'Some important agents have KPIs, but it isn’t standardized.',
      C: 'We mostly know whether agents are running, not whether they are performing well.',
    },
  },
  {
    text: 'Can you measure business outcomes as well as technical performance?',
    answers: {
      A: 'Yes — we measure both technical performance and business impact.',
      B: 'We track technical metrics, but business value is harder to quantify.',
      C: 'We don’t currently have a consistent way to measure agent impact.',
    },
  },
  {
    text: 'Do you have sufficient history and traceability?',
    answers: {
      A: 'Yes — we can trace agent activity and decisions when needed.',
      B: 'We retain logs, but reconstructing exactly what happened can be difficult.',
      C: 'We would struggle to explain exactly what an agent did after the fact.',
    },
  },
];
