import type { Metadata, Viewport } from 'next';
// Agent Studio Google Ads landing page (/lu/agentic-ai-workforce.html), built from the site's approved sections.
// The header, hero, lead form and footer are in components/lu/ProductAdPage, shared with the other product campaign pages.
import AgentBuilder from '@/components/agent-builder/AgentBuilder';
import ConnectedCanvas from '@/components/agent-studio/ConnectedCanvas';
import Lifecycle, { BuildArt as BlocksArt, DeployArt, DesignArt, GovernArt as GuardedArt, type LifecycleStep } from '@/components/agent-studio/Lifecycle';
import Icon from '@/components/ds/Icon';
import { BookButton, FormButton } from '@/components/lu/CtaButtons';
import Pillars, { type Pillar } from '@/components/lu/Pillars';
import ProductAdPage from '@/components/lu/ProductAdPage';
import { BuildArt, ConnectArt, GovernArt } from '@/components/lu/WorkforceArt';
import FaqSection from '@/components/sections/FaqSection';
import HookBanner from '@/components/sections/HookBanner';

const TITLE = 'Agentic AI Workforce: Agent Studio | Scout';
const SHARE = 'Design, deploy, and govern your agentic AI workforce in one low-code studio. Built by anyone. Governed by default.';
const PAGE_URL = 'https://www.scoutagentics.com/lu/agentic-ai-workforce.html';
const IMAGE = 'https://www.scoutagentics.com/Images/agentstudio.webp';

export const metadata: Metadata = {
  title: TITLE,
  description: 'Build your agentic AI workforce with Scout Agent Studio. Design, deploy, and govern AI agents in one low-code studio with policy enforcement and human oversight.',
  keywords: 'Agent Studio, agentic AI workforce, low-code AI agents, AI agent builder, AI governance, Scout',
  robots: 'noindex,nofollow',
  authors: { name: 'Scout' },
  alternates: { canonical: PAGE_URL },
  openGraph: { type: 'website', siteName: 'Scout Agentics', title: TITLE, description: SHARE, url: PAGE_URL, images: IMAGE },
  twitter: { card: 'summary_large_image', title: TITLE, description: SHARE, images: IMAGE },
  other: { title: TITLE },
};

export const viewport: Viewport = { themeColor: '#071823' };

const EVENT = 'mc_cta_click';
const BOOK = { event: EVENT, attr: 'data-mc-calendly' } as const;
const TO_FORM = { event: EVENT, attr: 'data-mc-cta', card: 'mc-form-card', header: '.mc-header' } as const;

const QUESTIONS: LifecycleStep[] = [
  { title: 'Who can build agents?', text: 'Help business users and engineers turn ideas into agents with a guided, low-code builder.', Art: DesignArt },
  { title: 'How do they get work done?', text: 'Orchestrate multi-step workflows across the tools and data your teams already use.', Art: BlocksArt },
  { title: 'Are guardrails in place?', text: 'Attach policies, traceability, and an owner before an agent runs.', Art: GuardedArt },
  { title: 'Can agents work together?', text: 'Design agents that coordinate as a governed swarm alongside Scout platform agents.', Art: DeployArt },
];

const PILLARS: Pillar[] = [
  {
    title: 'Design & Build', Art: BuildArt,
    items: [
      ['Visual Agent Builder', 'Define each agent’s role, behavior, and reasoning on a guided, low-code canvas.'],
      ['Workflow orchestration', 'Assemble modular agents and orchestrate multi-step workflows across teams.'],
    ],
  },
  {
    title: 'Govern', Art: GovernArt,
    items: [
      ['Policy enforcement', 'Apply guardrails and permissioned access from the start, built on Promise Theory.'],
      ['Human-in-the-loop controls', 'Keep people involved with explainable behavior and agent traceability.'],
    ],
  },
  {
    title: 'Deploy & Connect', Art: ConnectArt,
    items: [
      ['Tool & data integrations', 'Connect production agents to the systems and data your business already runs on.'],
      ['Multi-agent swarm design', 'Build agents that coordinate as a governed swarm alongside Scout platform agents.'],
    ],
  },
];

const BUILDER_FEATURES = [
  { title: 'Guided configuration', text: 'Set the role, behavior, model, and tone to match the work your agent needs to do.' },
  { title: 'Governance from the start', text: 'Bring policy enforcement, traceability, and human oversight into the agent lifecycle.' },
];

const FAQS = [
  { question: 'What is Agent Studio?', answer: 'Agent Studio is Scout’s low-code studio for designing, deploying, and governing AI agents. It gives business users and engineers a shared, guided path from an idea to production.' },
  { question: 'Do I need to write code?', answer: 'No. The guided builder helps you name your agent, describe its role, choose a model and tone, and connect tools without writing code.' },
  { question: 'Can agents connect to our existing systems?', answer: 'Yes. Agent Studio supports tool and data integrations with governed, permissioned access. Our team can walk through the systems and workflows you want to connect.' },
  { question: 'Can I customize agent behavior?', answer: 'Yes. Define the agent’s role, behavior, reasoning, model, and tone, then assemble workflows using modular blocks.' },
  { question: 'Are people kept in the loop?', answer: 'Yes. Agent Studio includes human-in-the-loop controls, policy enforcement, explainability, and agent traceability across the lifecycle.' },
  { question: 'Can multiple agents work together?', answer: 'Yes. You can design agents that coordinate as a governed swarm and join Scout’s supervisory platform agents.' },
  { question: 'What happens after I submit the form?', answer: 'Our team follows up to understand your use case and show you how to build and govern agents in Agent Studio.' },
];

export default function Page() {
  return (
    <ProductAdPage
      ids="mc"
      book={BOOK}
      links={[
        { href: '#mc-capabilities', label: 'Capabilities' },
        { href: '#mc-chat', label: 'Agent builder' },
        { href: '#mc-faq', label: 'FAQ' },
      ]}
      action="See Agent Studio in Action"
      hero={{
        eyebrow: 'Agent Studio · Agentic AI workforce',
        title: 'Build Your Agentic AI Workforce.',
        accent: 'Governed from Day One.',
        lead: 'Give every team the power to build agents safely. Agent Studio brings design, deployment, and governance together in one guided, low-code studio.',
        points: [
          'Build agents with a guided, low-code canvas',
          'Connect your existing tools and data with permissioned access',
          'Keep agents explainable, accountable, and under human oversight',
        ],
        action: 'Request an Agent Studio Demo',
        art: <AgentBuilder cta={{ event: EVENT, where: 'hero-builder' }} />,
      }}
      contact={{
        title: <>Build your AI workforce <span>with Agent Studio</span></>,
        lead: 'Turn your next idea into a governed agent. Tell us where to reach you for a live walkthrough.',
        steps: ['You share your contact details.', 'Our team follows up to learn about your use case.', 'We show you Agent Studio in action.'],
        formTitle: 'Request an Agent Studio Demo',
      }}
      footer="Agent Studio is a Scout solution for building and governing your agentic AI workforce."
      formEvents={{ start: 'mc_form_start', submit: 'mc_demo_submit' }}
    >
      <Lifecycle
        id="mc-challenge"
        titleId="mc-challenge-title"
        eyebrow={null}
        title={<>Great agent ideas need a <span>governed path to production</span></>}
        lead="Give business users and engineers one shared way to build, connect, and govern agents."
        steps={QUESTIONS}
      >
        <div className="awf-bridge" data-reveal="">
          <div>
            <strong>Agent Studio gives every team one governed place to build.</strong>
            <p>Move from an idea to a working agent with control built into every step.</p>
          </div>
          <BookButton className="btn ags-btn-primary" {...BOOK} where="bridge">See Agent Studio in action<Icon name="arrow" /></BookButton>
        </div>
      </Lifecycle>

      <Pillars
        id="mc-capabilities"
        titleId="mc-cap-title"
        title={<>Design, deploy and govern, <span className="ags-fix-accent">all from one place</span></>}
        lead="Agent Studio takes your agents from a guided first build to governed production, with shared tools, clear policies, and human oversight."
        pillars={PILLARS}
      />

      <HookBanner title="See your AI workforce take shape" lead="See how your team can design, deploy, and govern agents for real business workflows.">
        <FormButton className="hkb-main" {...TO_FORM} where="panel">Explore Capabilities<Icon name="arrow" /></FormButton>
      </HookBanner>

      <ConnectedCanvas
        id="mc-chat"
        titleId="mc-chat-title"
        eyebrow={null}
        title={<>Describe the work. <span>Build the agent.</span></>}
        lead="Name your agent, describe what it should do, choose a model and tone, and connect your tools. The guided builder takes you from an idea to a working agent."
        steps={['Define the role', 'Choose a model', 'Connect tools']}
        features={BUILDER_FEATURES}
      >
        <div className="awf-after">
          <p>Build agents that coordinate with each other and join Scout’s supervisory platform agents.</p>
          <FormButton className="btn ags-btn-primary" {...TO_FORM} where="chat">See the Agent Builder in action<Icon name="arrow" /></FormButton>
          <span>Live walkthrough with our team</span>
        </div>
      </ConnectedCanvas>

      <FaqSection
        id="mc-faq"
        title="Questions about Agent Studio"
        items={FAQS}
        action={<FormButton className="fsplit-more" {...TO_FORM} where="faq">Talk to an Expert<Icon name="arrow" /></FormButton>}
      />
    </ProductAdPage>
  );
}
