import type { CSSProperties, ReactNode } from 'react';
import { agents, capabilities, trust } from '../../data/home';
import { CASES } from '../../data/case-stories';
import BlogCards from '../sections/BlogCards';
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

/** The crosshair from the Scout logo, used as the page's decorative motif. */
function Crosshair({ className = '' }: { className?: string }) {
  return (
    <svg className={`sc-cross ${className}`} viewBox="0 0 400 400" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="200" cy="200" r="190" strokeDasharray="2 9" className="sc-cross-spin" />
      <circle cx="200" cy="200" r="140" />
      <circle cx="200" cy="200" r="90" strokeDasharray="40 8" className="sc-cross-spin sc-cross-back" />
      <path d="M200 0v70M200 330v70M0 200h70M330 200h70" />
    </svg>
  );
}

function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="sc-link" href={href}>{children}<Icon name="arrow" /></a>;
}

export function Hero() {
  return (
    <section className="h-hero" id="main-content">
      <video className="h-hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
        <source src="/Images/Home-Hero.webm" type="video/webm" />
      </video>
      <div className="h-hero-shade" aria-hidden="true" />
      <div className="sc-wrap h-hero-copy">
        <div className="h-hero-badge"><h1>Governing AI agents responsibly</h1></div>
        <h2 className="h-hero-title">Build, Deploy &amp;<br />Command AI Agents <span>With Confidence</span></h2>
        <p className="h-hero-desc">
          Scout is a governed AI platform for <strong>governing AI agents responsibly</strong>, helping organizations confidently build, deploy, and command AI agents from a centralized Mission Control. Whether you&apos;re identifying your first AI use case, building intelligent agents, or transforming operational data into action, Scout provides the <strong>governance, visibility, and control</strong> to make AI work — responsibly.
        </p>
        <p className="h-hero-trusted">Trusted by teams adopting AI across enterprises, SaaS, and cloud-first organizations.</p>
        <div className="h-hero-cta">
          <DemoButton className="h-hero-btn h-hero-btn-primary">Schedule a Demo<Icon name="arrow" /></DemoButton>
          <TrialButton className="h-hero-btn h-hero-btn-ghost">Explore the Platform</TrialButton>
        </div>
        <ul className="h-hero-points">
          <li><span><Icon name="check" /></span>Explainable AI</li>
          <li><span><Icon name="shield" /></span>Enterprise-grade security</li>
          <li><span><Icon name="eye" /></span>Full auditability</li>
        </ul>
        <div className="h-hero-gartner">
          <div className="h-hero-gartner-mark"><strong>Gartner<sup>.</sup></strong><span>COOL<br />VENDOR</span><em>2026</em></div>
          <p>Scout recognized as a <strong>Cool Vendor by Gartner</strong> in &ldquo;Coolest Vendor Innovations in AI for IT Operations, 2026&rdquo; report<small>COOL VENDORS is a trademark of Gartner, Inc. and/or its affiliates.</small></p>
        </div>
      </div>
      <div className="sc-wrap h-certs">
        <p>TRUSTED AND CERTIFIED</p>
        <ul>
          {trust.map((t) => {
            const body = <><img src={t.image} alt="" /><span><strong>{t.title}</strong>{t.text}</span></>;
            return <li key={t.title}>{t.href ? <a href={t.href} target="_blank" rel="noopener">{body}</a> : body}</li>;
          })}
        </ul>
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

export function WhyScout() {
  return (
    <section className="sc-sec">
      <div className="sc-wrap h-why">
        <div className="sc-card h-caps" data-reveal="">
          <h3>Key capabilities</h3>
          <ul>{capabilities.map((c) => <li key={c}><span className="sc-chip"><Icon name="check" /></span>{c}</li>)}</ul>
        </div>
        <div data-reveal="">
          <p className="sc-kicker">Why Scout</p>
          <h2>AI without governance creates risk. <span className="sc-tint">AI with governance creates trust.</span></h2>
          <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
          <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
          <ArrowLink href="/promise-theory.html">Learn about our governance framework</ArrowLink>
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
    ratio="16 / 9"
    more
  />
);

export function Closing() {
  return (
    <section className="h-close">
      <Crosshair />
      <div className="sc-wrap" data-reveal="">
        <h2>Take Control of Your AI</h2>
        <p className="sc-lead">Transform your organization with governed AI that scales responsibly.</p>
        <DemoButton>Schedule a Demo<Icon name="arrow" /></DemoButton>
      </div>
    </section>
  );
}
