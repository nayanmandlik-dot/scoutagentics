import type { Metadata, Viewport } from 'next';
// Mission Control Google Ads landing page (/lu/mission-control-ai-workforce.html), built from the site's approved sections:
// the Mission Control page's circle of agents and Agent Chat screen, and Agent Studio's line of stations and story cards.
// The header, hero, lead form and footer are in components/lu/ProductAdPage, shared with the other product campaign pages.
import Lifecycle, { GovernArt as GuardedArt, type LifecycleStep } from '@/components/agent-studio/Lifecycle';
import Icon from '@/components/ds/Icon';
import { BookButton, FormButton } from '@/components/lu/CtaButtons';
import { ActivityArt, AskArt, LaunchArt, MonitorArt, TeamArt } from '@/components/lu/MissionArt';
import Pillars, { type Pillar } from '@/components/lu/Pillars';
import ProductAdPage from '@/components/lu/ProductAdPage';
import { GovernArt } from '@/components/lu/WorkforceArt';
import AgentChat from '@/components/mission-control/AgentChat';
import { AgentCircle } from '@/components/mission-control/WorkforceHero';
import FaqSection from '@/components/sections/FaqSection';
import HookBanner from '@/components/sections/HookBanner';

const TITLE = 'Mission Control: AI Workforce Hub | Scout';
const SHARE = 'A live, real-time view of every AI agent, plus plain-language chat to put them to work.';
const PAGE_URL = 'https://www.scoutagentics.com/lu/mission-control-ai-workforce.html';
const IMAGE = 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png';

export const metadata: Metadata = {
  title: TITLE,
  description: 'Mission Control by Scout is the operational hub for your AI workforce: a live, real-time view of every agent, plus plain-language chat to put them to work.',
  keywords: 'Mission Control, AI workforce, AI agent management, agentic operations, AI agent monitoring, Scout',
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
  { title: 'What agents do we have?', text: 'See every agent, organized across teams, departments and business functions.', Art: TeamArt },
  { title: 'What are they doing?', text: 'Monitor agent activity in real time, not after the fact.', Art: ActivityArt },
  { title: 'Who can use them, and how do they behave?', text: 'Govern access and behavior from one place.', Art: GuardedArt },
  { title: 'Can our people put them to work?', text: 'Click an agent and ask in plain language.', Art: AskArt },
];

const PILLARS: Pillar[] = [
  {
    title: 'Monitor', Art: MonitorArt,
    items: [
      ['Monitor agent activity', 'A live, real-time view of every agent.'],
      ['Complete workforce visibility', 'See how agents are structured across teams, departments and business functions.'],
    ],
  },
  {
    title: 'Govern', Art: GovernArt,
    items: [
      ['Govern access and behavior', 'Control who can use your agents and how they behave.'],
      ['Human-in-the-loop controls', 'Keep your people involved in the work your agents do.'],
    ],
  },
  {
    title: 'Launch', Art: LaunchArt,
    items: [
      ['Launch AI-powered workflows', 'Launch workflows that are explainable, human-in-the-loop and traceable.'],
      ['Rename and organize agents', 'Fully customizable for each end user.'],
    ],
  },
];

const FAQS = [
  { question: 'What is Mission Control?', answer: 'Mission Control is the operational hub for your AI. It gives you a live, real-time view of every agent, plus plain-language chat to put them to work.' },
  { question: 'How can I see my agents?', answer: 'Three ways: an org chart with the Director at the center, a network view of how agents connect and collaborate, and an app-style Groups home screen where tapping an agent opens it.' },
  { question: 'Can my team chat with agents?', answer: 'Yes. Click an agent and ask away in plain language. Model Chat gives you direct conversation with the latest AI models, and Agent Chat lets you talk to your own custom agents to get work done.' },
  { question: 'Can I customize my agents?', answer: 'Yes. You can rename and organize agents, and Mission Control is fully customizable for each end user.' },
  { question: 'Are people kept in the loop?', answer: 'Mission Control includes human-in-the-loop controls. The workflows you launch are explainable, human-in-the-loop and traceable.' },
  { question: 'Which devices is it available on?', answer: 'Mission Control is available on iPhone, iPad, Apple Vision Pro, Apple Watch and Mac.' },
  { question: 'What happens after I submit the form?', answer: 'Our team follows up to learn about your AI agents and show you Mission Control.' },
];

export default function Page() {
  return (
    <ProductAdPage
      ids="mc"
      book={BOOK}
      links={[
        { href: '#mc-capabilities', label: 'Capabilities' },
        { href: '#mc-chat', label: 'Agent chat' },
        { href: '#mc-faq', label: 'FAQ' },
      ]}
      action="Meet Your AI Workforce"
      hero={{
        eyebrow: 'Mission Control · AI workforce hub',
        title: 'Command Your Entire AI Workforce',
        accent: 'from One Live Hub',
        lead: 'Mission Control is the operational hub for your AI: a live, real-time view of every agent, plus plain-language chat to put them to work.',
        points: [
          'Live org view of every agent, monitored in real time',
          'Fully customizable for each end user',
          'Launch workflows that are explainable, human-in-the-loop and traceable',
        ],
        action: 'Request a Mission Control Demo',
        art: <AgentCircle />,
      }}
      contact={{
        title: <>See your AI workforce <span>in Mission Control</span></>,
        lead: 'Command your entire AI workforce from one live hub. Tell us where to reach you.',
        steps: ['You share your contact details.', 'Our team follows up to learn about your AI agents.', 'We show you Mission Control in action.'],
        formTitle: 'Request a Mission Control Demo',
      }}
      footer="Mission Control is a Scout solution for agentic workforce execution."
      formEvents={{ start: 'mc_form_start', submit: 'mc_demo_submit' }}
    >
      <Lifecycle
        id="mc-challenge"
        titleId="mc-challenge-title"
        eyebrow={null}
        title={<>An AI workforce is hard to manage when you <span>can&apos;t see it</span></>}
        lead="As agents take on more work, IT leaders need one place to answer the basics."
        steps={QUESTIONS}
      >
        <div className="awf-bridge" data-reveal="">
          <div>
            <strong>Mission Control gives you one live view of your whole AI workforce.</strong>
            <p>Click below to start chatting, and keep humans in the loop on the work.</p>
          </div>
          <BookButton className="btn ags-btn-primary" {...BOOK} where="bridge">See agents in action<Icon name="arrow" /></BookButton>
        </div>
      </Lifecycle>

      <Pillars
        id="mc-capabilities"
        titleId="mc-cap-title"
        title={<>Monitor, govern and launch, <span className="ags-fix-accent">all from one place</span></>}
        lead="Mission Control is the operational hub for your AI, built so your team can see what its agents are doing and keep control of the work."
        pillars={PILLARS}
      />

      <HookBanner title="See your AI workforce in Mission Control" lead="Our team will show you how a live view of every agent, plus plain-language chat, works for you.">
        <FormButton className="hkb-main" {...TO_FORM} where="panel">Explore Capabilities<Icon name="arrow" /></FormButton>
      </HookBanner>

      <AgentChat
        id="mc-chat"
        titleId="mc-chat-title"
        eyebrow={null}
        lead="Each agent is a doorway for your end users. Open an HR manager, a FinOps agent or an SRE agent and put them to work in plain language."
        modeTexts={['Direct conversation with the latest AI models.', 'Talk to your own custom agents to get work done.']}
      >
        <ul className="awf-agents" aria-label="Example agents"><li>HR manager</li><li>FinOps agent</li><li>SRE agent</li></ul>
        <p className="ac-lead">Agents are customizable: rename and organize them, and tailor the view for each end user.</p>
        <div className="awf-ask">
          <FormButton className="btn ags-btn-primary" {...TO_FORM} where="chat">See Agent Chat in action<Icon name="arrow" /></FormButton>
          <span>Live walkthrough with our team</span>
        </div>
      </AgentChat>

      <FaqSection
        id="mc-faq"
        title="Questions about Mission Control"
        items={FAQS}
        action={<FormButton className="fsplit-more" {...TO_FORM} where="faq">Talk to an Expert<Icon name="arrow" /></FormButton>}
      />
    </ProductAdPage>
  );
}
