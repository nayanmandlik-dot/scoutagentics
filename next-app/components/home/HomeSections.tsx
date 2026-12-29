import type { CSSProperties, ReactNode } from 'react';
import { agents } from '../../data/home';
import { TrustBar } from './TrustBar';
import { CASES } from '../../data/proof-stories';
import BlogCards from '../sections/BlogCards';
import HookBanner from '../sections/HookBanner';
import LiveProof from '../sections/LiveProof';
import DemoButton from '../ds/DemoButton';
import Icon from '../ds/Icon';
import TrialButton from '../ds/TrialButton';
import PlayInView from '../eis/PlayInView';
import RisingSteps from '../eis/RisingSteps';
import '../eis/what-is.css';
import BuilderArt from './BuilderArt';

export { default as Challenge } from './Challenge';
export { default as Faq } from './HomeFaq';
export { default as PromiseTheory } from './PromiseTheory';
export { default as Recognition } from './Recognition';
export { default as WhyScout } from './WhyScout';

function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="sc-link" href={href}>{children}<Icon name="arrow" /></a>;
}

export function Hero() {
  return (
    <section className="h-hero" id="main-content">
      <div className="h-hero-shade" aria-hidden="true" />
      <div className="sc-wrap h-hero-halves">
        <div className="h-hero-copy">
          <h1 className="h-hero-title">Build, Deploy &amp; Command<br />AI Agents <span>With Confidence</span></h1>
          <p className="h-hero-desc">
            Scout is a governed AI platform for <strong>governing AI agents responsibly</strong>, helping organizations confidently build, deploy, and command AI agents from a centralized Mission Control. Whether you&apos;re identifying your first AI use case, building intelligent agents, or transforming operational data into action, Scout provides the <strong>governance, visibility, and control</strong> to make AI work — responsibly.
          </p>
          <p className="h-hero-trusted">Trusted by teams adopting AI across enterprises, SaaS, and cloud-first organizations.</p>
          <div className="h-hero-cta">
            <DemoButton className="h-hero-btn h-hero-btn-primary sc-hero-demo">Schedule a Demo<Icon name="arrow" /></DemoButton>
            <TrialButton className="h-hero-btn h-hero-btn-ghost">Explore the Platform</TrialButton>
          </div>
          <TrustBar />
        </div>
        {/* A softer copy of Home-Hero.webm: the same film with thin, pale lines on black, cropped to the circles, and cut so that its end runs into its start. */}
        <div className="h-hero-art">
          <video className="h-hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
            <source src="/Images/Home-Hero-soft.webm" type="video/webm" />
          </video>
          {/* each point sits on one of the end dots of the circles */}
          <ul className="h-hero-points">
            <li><span><Icon name="check" /></span>Explainable AI</li>
            <li><span><Icon name="shield" /></span>Enterprise-grade security</li>
            <li><span><Icon name="eye" /></span>Full auditability</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function MissionControl() {
  return (
    <section className="h-mission">
      <div className="sc-wrap h-mission-grid">
        <div data-reveal="">
          <p className="sc-kicker">Mission Control</p>
          <h2>See Your Entire AI Workforce in Action</h2>
          <p className="sc-lead">
            Mission Control is the space where you access and use AI agents created in AI Studio. It brings your organization’s AI agents together in one place, making it easy for teams to find the right agent and put it to work on their business needs. From individual tasks to everyday workflows, Mission Control gives users a simple, centralized way to work with the AI agents built for their organization.
          </p>
        </div>
        <div className="h-org" data-reveal="" role="group" aria-label="Scout AI workforce: The Director surrounded by AI agent managers">
          <div className="h-org-lead">
            <img src="/site/agents/director.webp" alt="" width={198} height={198} loading="lazy" />
            <strong>The Director</strong><span>Chief of Staff</span>
          </div>
          <ul>
            {agents.map((a, i) => (
              <li key={a.id} style={{ '--a': `${i * 30 - 90}deg`, '--i': i } as CSSProperties}>
                <i aria-hidden="true" />
                <div><img src={`/site/agents/${a.id}.webp`} alt="" width={112} height={112} loading="lazy" /><strong>{a.name}</strong><span>{a.role}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The two products: one wide row each, with the picture on alternating sides. Pictures move only while on screen. */
export function Pillars() {
  return (
    <section className="sc-sec">
      <PlayInView className="sc-wrap h-products">
        <article className="sc-card h-product" data-reveal="">
          <div className="h-product-copy">
            <p className="sc-kicker">Scout for Agent Management</p>
            <h3>Agent Studio</h3>
            <p className="h-product-sub">Build, deploy, and govern AI agents.</p>
            <p>The studio where you design intelligent agents, orchestrate their workflows, and apply governance across the full lifecycle — from first build to production.</p>
            <ArrowLink href="/feature/agentstudio.html">Explore Agent Studio</ArrowLink>
          </div>
          <div className="h-product-art"><BuilderArt /></div>
        </article>
        <article className="sc-card h-product h-product-flip" data-reveal="">
          <div className="h-product-copy">
            <p className="sc-kicker">Scout for Observability</p>
            <h3>Event Intelligence System</h3>
            <p className="h-product-sub">Prevent. Predict. Resolve.</p>
            <p>Transform millions of events into a dynamic Reliability Intelligence Index (RI²) that reduces alert noise, predicts incidents before they occur, identifies root cause in minutes, and quantifies business impact.</p>
            <ArrowLink href="/feature/eis.html">Explore Event Intelligence System</ArrowLink>
          </div>
          <div className="h-product-art"><RisingSteps /></div>
        </article>
      </PlayInView>
    </section>
  );
}

export const Proof = () => (
  <LiveProof
    title={<>Proof that <span>governed AI</span> works</>}
    lead="See how teams run AI agents with confidence, clarity, and control using Scout."
    stories={[CASES.fortune200, CASES.downtime, CASES.ecommerce]}
  />
);

export const Insights = () => (
  <BlogCards
    title="Latest insights from scout"
    lead="Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies."
    slugs={['complete-guide-to-ai-powered-network-monitoring', 'network-observability-vs-traditional-monitoring-2025-comparison', '10-signs-your-network-monitoring-needs-an-upgrade']}
    more
  />
);

export const Closing = () => (
  <HookBanner title="Take Control of Your AI" lead="Transform your organization with governed AI that scales responsibly.">
    <DemoButton className="hkb-main">Schedule a Demo<Icon name="arrow" /></DemoButton>
  </HookBanner>
);

