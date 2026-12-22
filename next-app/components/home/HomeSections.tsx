import type { CSSProperties, ReactNode } from 'react';
import { agents, capabilities, caseStudies, faqs, posts, risks, stats, testimonials, trust } from '../../data/home';
import Accordion from '../ds/Accordion';
import DemoButton from '../ds/DemoButton';
import Icon from '../ds/Icon';
import { CountUp } from '../ds/Motion';
import TrialButton from '../ds/TrialButton';

/** Position in a group: later items reveal slightly later. */
const step = (i: number) => ({ '--i': i }) as CSSProperties;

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
      <div className="sc-wrap h-hero-grid">
        <div className="h-hero-copy">
          <h1 className="sc-kicker">Governing AI agents responsibly</h1>
          <h2 className="h-hero-title">Build, Deploy &amp; Command AI Agents <span className="sc-tint">With Confidence</span></h2>
          <p className="sc-lead">
            Scout is a governed AI platform for <strong>governing AI agents responsibly</strong>, helping organizations confidently build, deploy, and command AI agents from a centralized Mission Control. Whether you&apos;re identifying your first AI use case, building intelligent agents, or transforming operational data into action, Scout provides the <strong>governance, visibility, and control</strong> to make AI work — responsibly.
          </p>
          <div className="h-hero-cta">
            <DemoButton>Schedule a Demo<Icon name="arrow" /></DemoButton>
            <TrialButton>Explore the Platform</TrialButton>
          </div>
          <ul className="h-hero-points">
            <li><Icon name="check" />Explainable AI</li>
            <li><Icon name="shield" />Enterprise-grade security</li>
            <li><Icon name="eye" />Full auditability</li>
          </ul>
        </div>
        <div className="h-hero-art">
          <Crosshair />
          <img src="/Images/gartner-badge.webp" alt="Scout recognized as a Cool Vendor by Gartner in the “Coolest Vendor Innovations in AI for IT Operations, 2026” report" width={590} height={471} fetchPriority="high" />
        </div>
      </div>
      <div className="sc-wrap h-trust">
        <div className="h-trust-head">
          <p>Trusted by teams adopting AI across enterprises, SaaS, and cloud-first organizations.</p>
          <p>Trusted and certified</p>
        </div>
        <ul>
          {trust.map((t) => {
            const body = <><img src={t.image} alt="" width={56} height={44} /><span><strong>{t.title}</strong>{t.text}</span></>;
            return <li key={t.title}>{t.href ? <a href={t.href} target="_blank" rel="noopener">{body}</a> : <div>{body}</div>}</li>;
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
        <div data-reveal="">
          <p className="sc-kicker">Why Scout</p>
          <h2>AI without governance creates risk. <span className="sc-tint">AI with governance creates trust.</span></h2>
          <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
          <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
          <ArrowLink href="/promise-theory.html">Learn about our governance framework</ArrowLink>
        </div>
        <div className="sc-card h-caps" data-reveal="">
          <h3>Key capabilities</h3>
          <ul>{capabilities.map((c) => <li key={c.label}><span className="sc-chip"><Icon name={c.icon} /></span>{c.label}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function Challenge() {
  return (
    <section className="sc-sec h-risk">
      <div className="sc-wrap">
        <div className="h-risk-head" data-reveal="">
          <div>
            <p className="sc-kicker">The AI challenge</p>
            <h2>AI Adoption Is Accelerating. <br />AI Governance Must Keep Pace.</h2>
          </div>
          <p className="sc-lead">Organizations are rapidly deploying AI across every department — but many lack the visibility, standards, and oversight needed to manage AI at scale. Without governance, organizations face:</p>
        </div>
        <ul className="h-risks">
          {risks.map((r, i) => <li key={r.label} data-reveal="" style={step(i)}><Icon name={r.icon} /><span>{r.label}</span></li>)}
        </ul>
        <p className="h-risk-foot" data-reveal="">Scout helps organizations scale AI responsibly by putting <strong>governance at the center of every solution.</strong></p>
      </div>
    </section>
  );
}

export function PromiseTheory() {
  return (
    <section className="sc-wrap">
      <div className="h-promise" data-reveal="">
        <Crosshair />
        <p className="sc-kicker">Built on a different philosophy</p>
        <h2>AI governance powered by Promise Theory</h2>
        <p className="sc-lead">Scout&apos;s governance framework is powered by Promise Theory, enabling autonomous AI systems to operate through transparent behavioral contracts rather than rigid rules alone. The result is AI that&apos;s more explainable, more accountable, and better aligned with human intent.</p>
        <a className="sc-btn sc-btn-light" href="/promise-theory.html">Explore the Scout Governance Framework<Icon name="arrow" /></a>
      </div>
    </section>
  );
}

export function Pillars() {
  return (
    <section className="sc-sec">
      <div className="sc-wrap h-pillars">
        <article className="sc-card h-pillar" data-reveal="">
          <div className="h-pillar-copy">
            <p className="sc-kicker">Scout for Agent Management</p>
            <h3>Agent Studio</h3>
            <p className="h-pillar-sub">Build, deploy, and govern AI agents.</p>
            <p>The studio where you design intelligent agents, orchestrate their workflows, and apply governance across the full lifecycle — from first build to production.</p>
          </div>
          <div className="h-pillar-art h-art-studio"><img src="/Images/agentstudio.webp" alt="The Agent Builder screen in Scout Agent Studio" width={579} height={495} loading="lazy" /></div>
        </article>
        <article className="sc-card h-pillar" data-reveal="" style={step(1)}>
          <div className="h-pillar-copy">
            <p className="sc-kicker">Scout for Observability</p>
            <h3>Event Intelligence System</h3>
            <p className="h-pillar-sub">Prevent. Predict. Resolve.</p>
            <p>Transform millions of events into a dynamic Reliability Intelligence Index (RI²) that reduces alert noise, predicts incidents before they occur, identifies root cause in minutes, and quantifies business impact.</p>
            <ArrowLink href="/feature/eis.html">Explore Event Intelligence System</ArrowLink>
          </div>
          <div className="h-pillar-art h-art-eis"><img src="/Images/whatisei.png" alt="Metrics, logs, traces and telemetry flow through a correlation engine and intelligence layer to automated action" width={611} height={273} loading="lazy" /></div>
        </article>
      </div>
    </section>
  );
}

export function Proof() {
  const [lead, ...rest] = caseStudies;
  return (
    <section className="sc-sec h-proof">
      <div className="sc-wrap">
        <div className="h-proof-head" data-reveal="">
          <div>
            <h2>Proof that <span className="sc-tint">governed AI</span> works</h2>
            <p className="sc-lead">See how teams run AI agents with confidence, clarity, and control using Scout.</p>
          </div>
          <dl className="h-stats">
            {stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd><CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} /></dd></div>)}
          </dl>
        </div>
        <div className="h-cases">
          {[lead, ...rest].map((c, i) => (
            <a key={c.href} href={c.href} className="sc-card h-case" data-reveal="" style={step(i)}>
              <span className="h-media"><img src={c.image} alt="" loading="lazy" /></span>
              <span className="h-case-copy"><h3>{c.title}</h3><p>{c.text}</p><span className="sc-link">Read the full story<Icon name="arrow" /></span></span>
            </a>
          ))}
        </div>
        <p className="h-more"><a className="sc-btn sc-btn-quiet" href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a></p>

        <div className="h-quotes">
          <h2 data-reveal="">Discover What Our Clients Have to Say</h2>
          <div>
            {testimonials.map((t, i) => (
              <figure key={t.name} className="sc-card" data-reveal="" style={step(i % 3)}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><img src={t.photo} alt="" width={44} height={44} loading="lazy" /><span><strong>{t.name}</strong>{t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  const [lead, ...rest] = posts;
  return (
    <section className="sc-sec">
      <div className="sc-wrap">
        <div className="h-ins-head" data-reveal="">
          <h2>Latest insights from scout</h2>
          <p className="sc-lead">Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies.</p>
        </div>
        <div className="h-posts">
          <a href={lead.href} className="sc-card h-post-lead" data-reveal="">
            <span className="h-media"><img src={lead.image} alt="" width={1200} height={630} loading="lazy" /></span>
            <span className="h-post-copy"><span className="sc-tag">{lead.category}</span><h3>{lead.title}</h3><small>{lead.date}</small><span className="sc-link">Read blog<Icon name="arrow" /></span></span>
          </a>
          {rest.map((p, i) => (
            <a key={p.href} href={p.href} className="sc-card h-post" data-reveal="" style={step(i + 1)}>
              <span className="sc-tag">{p.category}</span><h3>{p.title}</h3><span className="sc-link">Read blog<Icon name="arrow" /></span>
            </a>
          ))}
          <a className="sc-btn sc-btn-quiet" href="/blog/">View more blogs<Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="sc-sec h-faq">
      <div className="sc-wrap h-faq-grid">
        <div>
          <p className="sc-kicker">Frequently Asked Questions</p>
          <h2>Everything You Need to Know</h2>
          <p className="sc-lead">Get answers to common questions about Scout, our AI agents, and the agentic transformation platform.</p>
        </div>
        <Accordion items={faqs} />
      </div>
    </section>
  );
}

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
