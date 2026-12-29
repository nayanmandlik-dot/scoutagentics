import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import AgentBuilder from '../../../../components/agent-builder/AgentBuilder';
import '../../../../components/agent-studio/fix-story.css';
import '../../../../components/agent-studio/agentstudio-responsive.css';
import '../../../../components/sections/page-rhythm.css';
import BuildProblem from '../../../../components/agent-studio/BuildProblem';
import ConnectedCanvas from '../../../../components/agent-studio/ConnectedCanvas';
import ControlCheck from '../../../../components/agent-studio/ControlCheck';
import Lifecycle from '../../../../components/agent-studio/Lifecycle';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';
import BlogCards from '../../../../components/sections/BlogCards';
import LiveProof from '../../../../components/sections/LiveProof';
import { CASES } from '../../../../data/proof-stories';
import HookBanner from '../../../../components/sections/HookBanner';
import Icon from '../../../../components/ds/Icon';
import DemoButton from '../../../../components/ds/DemoButton';

export const metadata: Metadata = {
  title: 'Agent Studio Build & Govern AI Agents | Scout',
  description: "Agent Studio is Scout's low-code studio to design, deploy, and govern production-ready AI agents — no engineering required.",
  keywords: 'agent studio, low-code ai agent builder, ai agent governance, build ai agents',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/feature/agentstudio.html' },
  openGraph: {
    title: 'Agent Studio — Build & Govern AI Agents | Scout',
    description: "Agent Studio is Scout's low-code studio to design, deploy, and govern production-ready AI agents — no engineering required.",
    url: 'https://www.scoutagentics.com/feature/agentstudio.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
      secureUrl: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
      width: 1200,
      height: 630,
      type: 'image/png',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Studio — Build & Govern AI Agents | Scout',
    description: "Agent Studio is Scout's low-code studio to design, deploy, and govern production-ready AI agents — no engineering required.",
    images: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
  },
  other: { title: 'Agent Studio Build & Govern AI Agents | Scout' },
};

export default function Page() {
  return (
    <>
      {/* DM Sans is only for the labels inside the animated visuals, as on the live site */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,600&display=swap" />
      <link rel="preload" as="image" href="/Images/Social/threesectioncommonbg.svg" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      <link rel="stylesheet" href="/site/css/case-study-footer.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="/site/css/agentstudio.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Organization\",\n  \"name\": \"Scout\",\n  \"url\": \"https://www.scoutagentics.com/\",\n  \"logo\": \"https://www.scoutagentics.com/Images/Scout.webp\",\n  \"contactPoint\": {\n    \"@type\": \"ContactPoint\",\n    \"telephone\": \"770-614-8246 ext.1\",\n    \"contactType\": \"customer support\",\n    \"areaServed\": \"US\",\n    \"availableLanguage\": [\"English\"]\n  },\n  \"sameAs\": [\n    \"https://www.facebook.com/people/Scoutitai/61563679722770/\",\n    \"https://x.com/ScoutITAi_ANI\",\n    \"https://www.youtube.com/@ScoutAgentics\",\n    \"https://www.linkedin.com/company/99357118\"\n  ]\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-agentstudio">
      <div className="ags-page-bg">
        <section className="ags-hero" id="main-content">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 col-12 ags-hero-copy">
                <div className="ags-hero-badge">
                  <span className="ags-badge-dot" aria-hidden="true"></span>
                  <h1 className="ags-badge-text">
                    Agent Studio, Management, and Governance
                  </h1>
                </div>
                <h2 className="ags-hero-headline">
                  {"From idea to governed agent - "}
                  <span className="ags-hero-accent">
                    in days, not quarters.
                  </span>
                </h2>
                <p className="ags-hero-description">
                  {"Give every team the power to build agents — "}
                  <strong>
                    safely
                  </strong>
                  {". Agent Studio is a "}
                  <strong>
                    low-code
                  </strong>
                  {" studio where "}
                  <strong>
                    anyone
                  </strong>
                  {" can design, deploy, and govern production-ready agents in minutes — no engineering required, and no cutting corners on control."}
                </p>
                <ul className="ags-hero-points">
                  <li className="ags-hero-point">
                    <span className="ags-point-icon" aria-hidden="true">
                      {" "}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5"></path>
                      </svg>
                      {" "}
                    </span>
                    {" "}
                    <span>
                      Built by anyone
                    </span>
                  </li>
                  <li className="ags-hero-point">
                    <span className="ags-point-icon" aria-hidden="true">
                      {" "}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5"></path>
                      </svg>
                      {" "}
                    </span>
                    {" "}
                    <span>
                      Governed by default
                    </span>
                  </li>
                  <li className="ags-hero-point">
                    <span className="ags-point-icon" aria-hidden="true">
                      {" "}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5"></path>
                      </svg>
                      {" "}
                    </span>
                    {" "}
                    <span>
                      Production-ready
                    </span>
                  </li>
                </ul>
                <div className="ags-hero-buttons">
                  <BookDemoButton type="button" className="btn ags-btn-primary sc-hero-demo" title="Book a 30-min Call">
                    {"Schedule a Demo "}
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </BookDemoButton>
                  {" "}
                  <button type="button" className="btn ags-btn-secondary" title="Start your 7-Day Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                    Explore the Platform
                  </button>
                </div>
              </div>
              <div className="col-lg-6 col-12 ags-hero-visual">
                <AgentBuilder />
              </div>
            </div>
            <div className="ags-trust-badges">
              <p className="ags-trust-label">
                TRUSTED AND CERTIFIED
              </p>
              <div className="ags-trust-container">
                <div className="ags-trust-card">
                  <img src="/Images/nav-icons/aws-qualify.svg" alt="AWS Qualified Software Partner" className="ags-trust-logo" />
                  <div className="ags-trust-text">
                    <span className="ags-trust-title">
                      AWS Qualified Software
                    </span>
                    {" "}
                    <span className="ags-trust-sub">
                      Verified Partner
                    </span>
                  </div>
                </div>
                <div className="ags-trust-card">
                  <a href="http://trust.anisolutions.com" className="ags-trust-link" target="_blank">
                    {" "}
                    <img src="/Images/nav-icons/hippacompliant.svg" alt="HIPAA Compliant" className="ags-trust-logo" />
                    <div className="ags-trust-text">
                      <span className="ags-trust-title">
                        HIPAA Compliant
                      </span>
                      {" "}
                      <span className="ags-trust-sub">
                        Healthcare Ready
                      </span>
                    </div>
                  </a>
                </div>
                <div className="ags-trust-card">
                  <a href="http://trust.anisolutions.com" className="ags-trust-link" target="_blank">
                    {" "}
                    <img src="/Images/nav-icons/soc2type2.svg" alt="SOC 2 Type II Certified" className="ags-trust-logo" />
                    <div className="ags-trust-text">
                      <span className="ags-trust-title">
                        SOC 2 Type II
                      </span>
                      {" "}
                      <span className="ags-trust-sub">
                        Certified
                      </span>
                    </div>
                  </a>
                </div>
                <div className="ags-trust-card">
                  <img src="/Images/nav-icons/trustpilotnew.svg" alt="Trustpilot rating" className="ags-trust-logo" />
                  <div className="ags-trust-text">
                    <span className="ags-trust-title">
                      Trustpilot
                    </span>
                    {" "}
                    <span className="ags-trust-sub">
                      4.6 / 5
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <BuildProblem />
        <section className="ags-fix ags-story">
          <div className="container">
            <div className="ags-fix-header">
              <span className="ags-fix-eyebrow">
                The fix
              </span>
              <h2 className="ags-fix-heading">
                {"One safe studio. "}
                <span className="ags-fix-accent">
                  Built for everyone.
                </span>
              </h2>
              <p className="ags-fix-intro">
                Agent Studio replaces the free-for-all with a single, guided place to build — where governance is the default, not an afterthought.
              </p>
            </div>
            <div className="row g-4 align-items-stretch ags-fix-list">
              <div className="col-lg-4 col-md-6 col-12">
                <div className="ags-fix-card ags-fix-card--studio">
                  <div className="ags-fix-visual" aria-hidden="true">
                    <svg viewBox="0 0 280 112" focusable="false">
                      <rect className="agsv-panel" x="88" y="14" width="104" height="88" rx="10"></rect>
                      <path className="agsv-rule" d="M88 31h104"></path>
                      <circle className="agsv-muted" cx="98" cy="22.5" r="2.5"></circle>
                      <circle className="agsv-muted" cx="107" cy="22.5" r="2.5"></circle>
                      <circle className="agsv-muted" cx="116" cy="22.5" r="2.5"></circle>
                      <rect className="agsv-glow" x="88" y="14" width="104" height="88" rx="10"></rect>
                      <g className="agsv-agent" style={{"--dx":"-80px","--dy":"-26px","animationDelay":"0.00s"} as React.CSSProperties}>
                        <rect className="agsv-node" x="104" y="42" width="28" height="20" rx="5"></rect>
                        <circle className="agsv-dot" cx="113" cy="52" r="3"></circle>
                        <path className="agsv-bar" d="M119 52h7"></path>
                      </g>
                      <g className="agsv-agent" style={{"--dx":"82px","--dy":"-20px","animationDelay":"0.12s"} as React.CSSProperties}>
                        <rect className="agsv-node" x="148" y="42" width="28" height="20" rx="5"></rect>
                        <circle className="agsv-dot" cx="157" cy="52" r="3"></circle>
                        <path className="agsv-bar" d="M163 52h7"></path>
                      </g>
                      <g className="agsv-agent" style={{"--dx":"-74px","--dy":"12px","animationDelay":"0.24s"} as React.CSSProperties}>
                        <rect className="agsv-node" x="104" y="70" width="28" height="20" rx="5"></rect>
                        <circle className="agsv-dot" cx="113" cy="80" r="3"></circle>
                        <path className="agsv-bar" d="M119 80h7"></path>
                      </g>
                      <g className="agsv-agent" style={{"--dx":"76px","--dy":"8px","animationDelay":"0.36s"} as React.CSSProperties}>
                        <rect className="agsv-node" x="148" y="70" width="28" height="20" rx="5"></rect>
                        <circle className="agsv-dot" cx="157" cy="80" r="3"></circle>
                        <path className="agsv-bar" d="M163 80h7"></path>
                      </g>
                    </svg>
                  </div>
                  <p className="ags-fix-title">
                    One place to build
                  </p>
                  <p className="ags-fix-text">
                    Every agent lives in one governed studio — shared, reusable, and visible. No more shadow agents.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-12">
                <div className="ags-fix-card ags-fix-card--lowcode">
                  <div className="ags-fix-visual" aria-hidden="true">
                    <svg viewBox="0 0 280 112" focusable="false">
                      <path className="agsv-track" d="M80 56h34M166 56h34"></path>
                      <path className="agsv-link agsv-link-1" pathLength="1" d="M80 56h34"></path>
                      <path className="agsv-link agsv-link-2" pathLength="1" d="M166 56h34"></path>
                      <g className="agsv-block agsv-block-1">
                        <rect className="agsv-node" x="28" y="39" width="52" height="34" rx="8"></rect>
                        <circle className="agsv-dot" cx="41" cy="56" r="4"></circle>
                        <path className="agsv-bar" d="M51 51h18M51 61h12"></path>
                      </g>
                      <g className="agsv-block agsv-block-2">
                        <rect className="agsv-node" x="114" y="39" width="52" height="34" rx="8"></rect>
                        <circle className="agsv-dot" cx="127" cy="56" r="4"></circle>
                        <path className="agsv-bar" d="M137 51h18M137 61h12"></path>
                      </g>
                      <g className="agsv-block agsv-block-3">
                        <rect className="agsv-node" x="200" y="39" width="52" height="34" rx="8"></rect>
                        <circle className="agsv-dot" cx="213" cy="56" r="4"></circle>
                        <path className="agsv-bar" d="M223 51h18M223 61h12"></path>
                      </g>
                      <g className="agsv-user agsv-user-biz">
                        <path className="agsv-cursor-biz" d="M54 66l11 5-5 1.600-2 5.400z"></path>
                        <rect className="agsv-tag-biz" x="12" y="76" width="56" height="17" rx="8.500"></rect>
                        <text x="40" y="88">
                        Business
                        </text>
                      </g>
                      <g className="agsv-user agsv-user-eng">
                        <path className="agsv-cursor-eng" d="M226 66l-11 5 5 1.600 2 5.400z"></path>
                        <rect className="agsv-tag-eng" x="212" y="76" width="56" height="17" rx="8.500"></rect>
                        <text x="240" y="88">
                        Engineer
                        </text>
                      </g>
                    </svg>
                  </div>
                  <p className="ags-fix-title">
                    Low-code, for every skill level
                  </p>
                  <p className="ags-fix-text">
                    No code required — business users and engineers build side by side, and ideas ship in days, not quarters.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-12">
                <div className="ags-fix-card ags-fix-card--governed">
                  <div className="ags-fix-visual" aria-hidden="true">
                    <svg viewBox="0 0 280 112" focusable="false">
                      <g className="agsv-check agsv-check-1">
                        <rect className="agsv-node" x="12" y="14" width="112" height="23" rx="11.500"></rect>
                        <path className="agsv-tick" pathLength="1" d="M22 25.5l3.500 3.500 6.500-7"></path>
                        <text x="39" y="29.5">
                        Guardrails
                        </text>
                      </g>
                      <g className="agsv-check agsv-check-2">
                        <rect className="agsv-node" x="12" y="45" width="112" height="23" rx="11.500"></rect>
                        <path className="agsv-tick" pathLength="1" d="M22 56.5l3.500 3.500 6.500-7"></path>
                        <text x="39" y="60.5">
                        Traceability
                        </text>
                      </g>
                      <g className="agsv-check agsv-check-3">
                        <rect className="agsv-node" x="12" y="76" width="112" height="23" rx="11.500"></rect>
                        <path className="agsv-tick" pathLength="1" d="M22 87.5l3.500 3.500 6.500-7"></path>
                        <text x="39" y="91.5">
                        Owner
                        </text>
                      </g>
                      <path className="agsv-link agsv-link-gate" pathLength="1" d="M124 56h28"></path>
                      <path className="agsv-shield" d="M176 30l22 8v16c0 14-9 24-22 29-13-5-22-15-22-29V38z"></path>
                      <path className="agsv-seal" pathLength="1" d="M167 56l7 7 12-13"></path>
                      <path className="agsv-link agsv-link-run" pathLength="1" d="M198 56h30"></path>
                      <g className="agsv-run">
                        <circle className="agsv-run-ring" cx="247" cy="56" r="18"></circle>
                        <path className="agsv-run-play" d="M242 47.500l14 8.500-14 8.500z"></path>
                      </g>
                    </svg>
                  </div>
                  <p className="ags-fix-title">
                    Governed from the first line
                  </p>
                  <p className="ags-fix-text">
                    Guardrails, traceability, and an owner are attached before an agent ever runs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Lifecycle />
        <ConnectedCanvas />
        <ControlCheck />
        <BlogCards
          title={<>Latest insights on <span>agent governance</span></>}
          lead="Explore expert perspectives on building, securing, and governing AI agents in the enterprise."
          slugs={['ai-agent-governance-enterprise-framework', 'trusted-ai-agents-framework-enterprise-teams', 'ai-agent-security-enterprise-trust-gap']}
          more
        />
        <LiveProof
          title={<>Proof that <span>governed agents</span> work</>}
          lead="See how teams use Scout's Promise Engine to build, coordinate, and govern autonomous AI agents."
          stories={[CASES.multiAgents, CASES.agentDrift, CASES.swarm]}
        />
        <HookBanner
          title="Build your first agent today."
          lead="Go from idea to a governed, production-ready agent — fast."
          points={['Built by anyone', 'Governed by default', 'Production-ready']}
        >
          <DemoButton className="hkb-main">See Agent Studio in Action<Icon name="arrow" /></DemoButton>
          <a href="/contact-us.html" className="hkb-more" title="Talk to an Expert">Talk to an Expert</a>
        </HookBanner>
      </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="Capterra Shortlist 2024 badge" />
      <GtmNoScript />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.hotjar} />
    </>
  );
}
