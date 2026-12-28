import type { Metadata, Viewport } from 'next';
// Agent Studio Google Ads landing page, migrated from ScoutIT-Marketing/lu/agentic-ai-workforce.html.
// Shares the Mission Control page design (public/lu/css/mission-control-ai-workforce.css); its capability
// illustrations are in public/lu/css/agentic-ai-workforce.css. Behaviour: components/lu.
import { RevealOnScroll } from '@/components/ds/Motion';
import { BookButton, FormButton } from '@/components/lu/CtaButtons';
import { i, Use } from '@/components/lu/icons';
import LeadForm from '@/components/lu/LeadForm';
import LuHeader from '@/components/lu/LuHeader';
import McSprite from '@/components/lu/McSprite';
import StickyCta from '@/components/lu/StickyCta';
import Stylesheets from '@/components/lu/Stylesheets';
import GtmNoScript from '@/components/runtime/GtmNoScript';
import SiteScripts from '@/components/runtime/SiteScripts';
import { SCRIPTS } from '@/lib/site-scripts';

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
const CALENDLY = 'data-mc-calendly';
const TO_FORM = { event: EVENT, attr: 'data-mc-cta', card: 'mc-form-card', header: '.mc-header' } as const;

export default function Page() {
  return (
    <>
      <Stylesheets sheets={['/lu/css/mission-control-ai-workforce.css', '/lu/css/agentic-ai-workforce.css']} />
      <GtmNoScript />

      <div className="mc-page">
        <McSprite />

        {/* Header: logo, in-page links and the single action. No outbound links. */}
        <LuHeader
          p="mc"
          brandHref="#"
          links={[
            { href: '#mc-capabilities', label: 'Capabilities' },
            { href: '#mc-chat', label: 'Agent builder' },
            { href: '#mc-faq', label: 'FAQ' },
          ]}
          cta={{ label: 'See Agent Studio in Action', event: EVENT, attr: CALENDLY }}
        />

        <main id="mc-main">

          {/* ============ 1. HERO ============ */}
          <section className="mc-hero" id="mc-top" aria-labelledby="mc-hero-title">
            <div className="container lu-container mc-wrap">
              <div className="row align-items-center mc-hero-row">
                <div className="col-lg-6">
                  <h1 className="mc-eyebrow">Agent Studio · Agentic AI workforce</h1>
                  <h2 className="mc-h1" id="mc-hero-title">Build Your Agentic AI Workforce. Governed from Day One.</h2>
                  <p className="mc-lead">Give every team the power to build agents safely. Agent Studio brings design, deployment, and governance together in one guided, low-code studio.</p>
                  <BookButton className="mc-btn" event={EVENT} attr={CALENDLY} where="hero">Request an Agent Studio Demo <Use id="mc-i-arrow" /></BookButton>
                  <ul className="mc-checks d-flex flex-column" aria-label="Key points">
                    <li><Use id="mc-i-check" />Build agents with a guided, low-code canvas</li>
                    <li><Use id="mc-i-check" />Connect your existing tools and data with permissioned access</li>
                    <li><Use id="mc-i-check" />Keep agents explainable, accountable, and under human oversight</li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <figure className="mc-hero-art">
                    <span className="mc-hero-art-ring" aria-hidden="true" />
                    <span className="mc-hero-art-ring" aria-hidden="true" />
                    <span className="mc-hero-art-ring" aria-hidden="true" />
                    <img src="/Images/agentstudio.webp" width={579} height={495} fetchPriority="high" alt="Agent Studio builder for configuring an AI agent, its role, model, tools, and behavior." />
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 2. THE CHALLENGE ============ */}
          <section className="mc-section mc-band" id="mc-challenge" aria-labelledby="mc-challenge-title">
            <div className="container lu-container mc-wrap">
              <div className="mc-head">
                <h2 className="mc-h2" id="mc-challenge-title">Great agent ideas need a <em>governed path to production</em></h2>
                <p className="mc-lead">Give business users and engineers one shared way to build, connect, and govern agents.</p>
              </div>
              <ol className="row mc-asks">
                <li className="mc-ask col-12 col-sm-6 col-lg-3" data-reveal="" style={i(0)}><span className="mc-num">01</span><h3 className="mc-h3">Who can build agents?</h3><p>Help business users and engineers turn ideas into agents with a guided, low-code builder.</p></li>
                <li className="mc-ask col-12 col-sm-6 col-lg-3" data-reveal="" style={i(1)}><span className="mc-num">02</span><h3 className="mc-h3">How do they get work done?</h3><p>Orchestrate multi-step workflows across the tools and data your teams already use.</p></li>
                <li className="mc-ask col-12 col-sm-6 col-lg-3" data-reveal="" style={i(2)}><span className="mc-num">03</span><h3 className="mc-h3">Are guardrails in place?</h3><p>Attach policies, traceability, and an owner before an agent runs.</p></li>
                <li className="mc-ask col-12 col-sm-6 col-lg-3" data-reveal="" style={i(3)}><span className="mc-num">04</span><h3 className="mc-h3">Can agents work together?</h3><p>Design agents that coordinate as a governed swarm alongside Scout platform agents.</p></li>
              </ol>
              <div className="mc-bridge" data-reveal="">
                <strong>Agent Studio gives every team one governed place to build.</strong>
                <div className="mc-bridge-side">
                  <p>Move from an idea to a working agent with control built into every step.</p>
                  <BookButton className="mc-btn" event={EVENT} attr={CALENDLY} where="bridge">See Agent Studio in action <Use id="mc-i-arrow" /></BookButton>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 3. CAPABILITIES + ACTION PANEL ============ */}
          <section className="mc-section" id="mc-capabilities" aria-labelledby="mc-cap-title">
            <div className="container lu-container mc-wrap">
              <div className="mc-head">
                <h2 className="mc-h2" id="mc-cap-title">Design, deploy and govern, <em>all from one place</em></h2>
                <p className="mc-lead">Agent Studio takes your agents from a guided first build to governed production, with shared tools, clear policies, and human oversight.</p>
              </div>

              <div className="row mc-pillars">
                <div className="col-12 col-lg-4">
                  <article className="mc-pillar h-100" data-reveal="" style={i(0)}>
                    <div className="mc-pillar-art aw-art aw-build" aria-hidden="true">
                      <svg viewBox="0 0 320 120" focusable="false">
                        {/* Modular inputs assemble into a configured agent. */}
                        <path className="aw-wire" d="M90 28 H119 Q130 28 130 40 V60 H153 M90 60 H153 M90 92 H119 Q130 92 130 80 V60" />
                        <path className="aw-flow aw-build-flow" d="M90 28 H119 Q130 28 130 40 V60 H153 M90 60 H153 M90 92 H119 Q130 92 130 80 V60" pathLength="1" />
                        <g className="aw-module aw-module-one"><rect className="aw-tile" x="22" y="16" width="68" height="24" rx="5" /><path className="aw-icon" d="M32 24 H41 M32 29 H38 M32 34 H41" /><text className="aw-label" x="48" y="32">Role</text></g>
                        <g className="aw-module aw-module-two"><rect className="aw-tile" x="22" y="48" width="68" height="24" rx="5" /><path className="aw-icon" d="M32 56 L37 53 L42 56 V63 L37 66 L32 63 Z" /><text className="aw-label" x="48" y="64">Model</text></g>
                        <g className="aw-module aw-module-three"><rect className="aw-tile" x="22" y="80" width="68" height="24" rx="5" /><path className="aw-icon" d="M32 88 H42 M35 85 V91 M32 96 H42 M39 93 V99" /><text className="aw-label" x="48" y="96">Tools</text></g>
                        <g className="aw-built-agent"><rect className="aw-tile aw-tile-active" x="153" y="32" width="64" height="56" rx="10" /><path className="aw-icon" d="M185 46 V40 M172 51 H198 V70 H172 Z M180 77 H190 M167 57 V64 M203 57 V64" /><circle className="aw-eye" cx="179" cy="59" r="2" /><circle className="aw-eye" cx="191" cy="59" r="2" /></g>
                        <path className="aw-wire" d="M217 60 H258" />
                        <path className="aw-flow aw-build-output" d="M217 60 H258" pathLength="1" />
                        <g className="aw-build-ready"><circle className="aw-tile" cx="274" cy="60" r="16" /><path className="aw-icon" d="M267 60 L272 65 L281 55" /></g>
                      </svg>
                    </div>
                    <div className="mc-pillar-body">
                      <h3 className="mc-h3">Design &amp; Build</h3>
                      <dl>
                        <div><dt>Visual Agent Builder</dt><dd>Define each agent’s role, behavior, and reasoning on a guided, low-code canvas.</dd></div>
                        <div><dt>Workflow orchestration</dt><dd>Assemble modular agents and orchestrate multi-step workflows across teams.</dd></div>
                      </dl>
                    </div>
                  </article>
                </div>

                <div className="col-12 col-lg-4">
                  <article className="mc-pillar h-100" data-reveal="" style={i(1)}>
                    <div className="mc-pillar-art aw-art aw-govern" aria-hidden="true">
                      <svg viewBox="0 0 320 120" focusable="false">
                        {/* An agent passes policy checks and a human approval gate. */}
                        <path className="aw-wire" d="M54 60 H103 M217 60 H266" />
                        <circle className="aw-tile" cx="38" cy="60" r="16" /><rect className="aw-icon" x="29" y="55" width="18" height="13" rx="3" /><path className="aw-icon" d="M38 55 V49 M34 61 H34.1 M42 61 H42.1" />
                        <rect className="aw-tile" x="103" y="14" width="114" height="92" rx="7" />
                        <path className="aw-wire" d="M103 34 H217" />
                        <circle className="aw-eye" cx="114" cy="24" r="2" /><text className="aw-label" x="124" y="28">Policy checks</text>
                        <path className="aw-policy-line" d="M132 49 H201 M132 69 H190 M132 89 H197" />
                        <path className="aw-icon aw-policy-check aw-check-one" d="M113 48 L118 53 L125 44" pathLength="1" />
                        <path className="aw-icon aw-policy-check aw-check-two" d="M113 68 L118 73 L125 64" pathLength="1" />
                        <path className="aw-icon aw-policy-check aw-check-three" d="M113 88 L118 93 L125 84" pathLength="1" />
                        <path className="aw-scan" d="M108 40 H212" />
                        <g className="aw-approved"><circle className="aw-tile aw-tile-active" cx="282" cy="60" r="18" /><circle className="aw-icon" cx="282" cy="55" r="4" /><path className="aw-icon" d="M273 69 C273 61 291 61 291 69" /><circle className="aw-approval-dot" cx="296" cy="46" r="7" /><path className="aw-approval-tick" d="M293 46 L295 48 L299 44" /></g>
                      </svg>
                    </div>
                    <div className="mc-pillar-body">
                      <h3 className="mc-h3">Govern</h3>
                      <dl>
                        <div><dt>Policy enforcement</dt><dd>Apply guardrails and permissioned access from the start, built on Promise Theory.</dd></div>
                        <div><dt>Human-in-the-loop controls</dt><dd>Keep people involved with explainable behavior and agent traceability.</dd></div>
                      </dl>
                    </div>
                  </article>
                </div>

                <div className="col-12 col-lg-4">
                  <article className="mc-pillar h-100" data-reveal="" style={i(2)}>
                    <div className="mc-pillar-art aw-art aw-deploy" aria-hidden="true">
                      <svg viewBox="0 0 320 120" focusable="false">
                        {/* One deployed agent exchanges work with connected business systems. */}
                        <path className="aw-wire" d="M84 60 H131 Q151 60 151 40 V24 H240 M84 60 H240 M84 60 H131 Q151 60 151 80 V96 H240" />
                        <path className="aw-flow aw-route-one" d="M84 60 H131 Q151 60 151 40 V24 H240" pathLength="1" />
                        <path className="aw-flow aw-route-two" d="M84 60 H240" pathLength="1" />
                        <path className="aw-flow aw-route-three" d="M84 60 H131 Q151 60 151 80 V96 H240" pathLength="1" />
                        <circle className="aw-agent-halo" cx="60" cy="60" r="31" />
                        <rect className="aw-tile aw-tile-active" x="36" y="36" width="48" height="48" rx="12" />
                        <rect className="aw-icon" x="45" y="51" width="30" height="22" rx="5" /><path className="aw-icon" d="M60 51 V44 M54 67 H66" /><circle className="aw-eye" cx="53" cy="59" r="2" /><circle className="aw-eye" cx="67" cy="59" r="2" />
                        <g className="aw-endpoint aw-endpoint-one"><rect className="aw-tile" x="240" y="10" width="60" height="28" rx="5" /><path className="aw-icon" d="M248 19 H258 V29 H248 Z M248 22 H258" /><text className="aw-label" x="264" y="28">Apps</text></g>
                        <g className="aw-endpoint aw-endpoint-two"><rect className="aw-tile" x="240" y="46" width="60" height="28" rx="5" /><ellipse className="aw-icon" cx="253" cy="55" rx="6" ry="3" /><path className="aw-icon" d="M247 55 V64 C247 68 259 68 259 64 V55 M247 60 C247 64 259 64 259 60" /><text className="aw-label" x="264" y="64">Data</text></g>
                        <g className="aw-endpoint aw-endpoint-three"><rect className="aw-tile" x="240" y="82" width="60" height="28" rx="5" /><circle className="aw-icon" cx="253" cy="91" r="3" /><path className="aw-icon" d="M247 102 C247 94 259 94 259 102" /><text className="aw-label" x="264" y="100">Team</text></g>
                      </svg>
                    </div>
                    <div className="mc-pillar-body">
                      <h3 className="mc-h3">Deploy &amp; Connect</h3>
                      <dl>
                        <div><dt>Tool &amp; data integrations</dt><dd>Connect production agents to the systems and data your business already runs on.</dd></div>
                        <div><dt>Multi-agent swarm design</dt><dd>Build agents that coordinate as a governed swarm alongside Scout platform agents.</dd></div>
                      </dl>
                    </div>
                  </article>
                </div>
              </div>

              <div className="mc-panel" data-reveal="">
                <div>
                  <strong>See your AI workforce take shape</strong>
                  <p>See how your team can design, deploy, and govern agents for real business workflows.</p>
                </div>
                <FormButton className="mc-btn" {...TO_FORM} where="panel">Explore Capabilities <Use id="mc-i-arrow" /></FormButton>
              </div>
            </div>
          </section>

          {/* ============ 4. AGENT BUILDER ============ */}
          <section className="mc-section mc-band" id="mc-chat" aria-labelledby="mc-chat-title">
            <div className="container lu-container mc-wrap">
              <div className="row align-items-center mc-chat">
                <div className="col-lg-6">
                  <h2 className="mc-h2" id="mc-chat-title">Describe the work. <em>Build the agent.</em></h2>
                  <p className="mc-lead">Name your agent, describe what it should do, choose a model and tone, and connect your tools. The guided builder takes you from an idea to a working agent.</p>
                  <ul className="mc-agents d-flex flex-wrap list-unstyled" aria-label="Agent builder steps">
                    <li>Define the role</li>
                    <li>Choose a model</li>
                    <li>Connect tools</li>
                  </ul>
                  <dl className="mc-modes d-flex flex-column">
                    <div className="mc-mode" data-reveal="" style={i(0)}>
                      <span className="mc-mode-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#mc-i-chat" /></svg></span>
                      <div><dt>Guided configuration</dt><dd>Set the role, behavior, model, and tone to match the work your agent needs to do.</dd></div>
                    </div>
                    <div className="mc-mode" data-reveal="" style={i(1)}>
                      <span className="mc-mode-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#mc-i-bot" /></svg></span>
                      <div><dt>Governance from the start</dt><dd>Bring policy enforcement, traceability, and human oversight into the agent lifecycle.</dd></div>
                    </div>
                  </dl>
                  <p className="mc-chat-note">Build agents that coordinate with each other and join Scout’s supervisory platform agents.</p>
                  <div className="mc-chat-cta d-flex flex-wrap align-items-center">
                    <FormButton className="mc-btn" {...TO_FORM} where="chat">See the Agent Builder in action <Use id="mc-i-arrow" /></FormButton>
                    <span>Live walkthrough with our team</span>
                  </div>
                </div>
                <div className="col-lg-6">
                  <figure className="mc-chat-art ms-lg-auto">
                    <img src="/Images/agentstudio.webp" width={579} height={495} loading="lazy" alt="Scout Agent Studio guided builder for designing and configuring a custom AI agent." />
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 5. FAQ (answers objections right before the form) ============ */}
          <section className="mc-section" id="mc-faq" aria-labelledby="mc-faq-title">
            <div className="container lu-container mc-wrap">
              <div className="mc-head mc-center">
                <h2 className="mc-h2" id="mc-faq-title">Questions about <em>Agent Studio</em></h2>
              </div>
              <div className="mc-faq d-flex flex-column">
                <details open>
                  <summary>What is Agent Studio?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Agent Studio is Scout’s low-code studio for designing, deploying, and governing AI agents. It gives business users and engineers a shared, guided path from an idea to production.</p>
                </details>
                <details>
                  <summary>Do I need to write code?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">No. The guided builder helps you name your agent, describe its role, choose a model and tone, and connect tools without writing code.</p>
                </details>
                <details>
                  <summary>Can agents connect to our existing systems?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Yes. Agent Studio supports tool and data integrations with governed, permissioned access. Our team can walk through the systems and workflows you want to connect.</p>
                </details>
                <details>
                  <summary>Can I customize agent behavior?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Yes. Define the agent’s role, behavior, reasoning, model, and tone, then assemble workflows using modular blocks.</p>
                </details>
                <details>
                  <summary>Are people kept in the loop?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Yes. Agent Studio includes human-in-the-loop controls, policy enforcement, explainability, and agent traceability across the lifecycle.</p>
                </details>
                <details>
                  <summary>Can multiple agents work together?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Yes. You can design agents that coordinate as a governed swarm and join Scout’s supervisory platform agents.</p>
                </details>
                <details>
                  <summary>What happens after I submit the form?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Our team follows up to understand your use case and show you how to build and govern agents in Agent Studio.</p>
                </details>
              </div>
            </div>
          </section>

          {/* ============ 6. CONVERSION + LEAD FORM ============ */}
          <section className="mc-section mc-band" id="mc-contact" aria-labelledby="mc-final-title">
            <div className="container lu-container mc-wrap">
              <div className="row align-items-center mc-final">
                <div className="col-lg-6">
                  <h2 className="mc-h2" id="mc-final-title">Build your AI workforce <em>with Agent Studio</em></h2>
                  <p className="mc-lead">Turn your next idea into a governed agent. Tell us where to reach you for a live walkthrough.</p>
                  <ol className="mc-next d-flex flex-column" aria-label="What happens next">
                    <li><b aria-hidden="true">1</b><span>You share your contact details.</span></li>
                    <li><b aria-hidden="true">2</b><span>Our team follows up to learn about your use case.</span></li>
                    <li><b aria-hidden="true">3</b><span>We show you Agent Studio in action.</span></li>
                  </ol>
                </div>

                <div className="col-lg-6">
                  <div className="mc-form-card" id="mc-form-card">
                    <div className="mc-intro">
                      <h3 id="mc-form-title">Request an Agent Studio Demo</h3>
                      <p className="mc-sub">Tell us about your project and we will be in touch.</p>
                    </div>
                    <div id="mc-hs-form" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="mc-footer">
          <div className="container lu-container mc-wrap">
            <img src="/Images/Scout-footer.webp" alt="Scout" width={378} height={125} />
            <p>Agent Studio is a Scout solution for building and governing your agentic AI workforce.</p>
            <p>&copy; 2026 Scout. All rights reserved.</p>
          </div>
        </footer>

        {/* Mobile sticky action: appears after the hero, hides while the form is on screen */}
        <StickyCta p="mc" hero="mc-top" card="mc-form-card">
          <BookButton className="mc-btn mc-btn-block" event={EVENT} attr={CALENDLY} where="sticky">Request an Agent Studio Demo <Use id="mc-i-arrow" /></BookButton>
        </StickyCta>
      </div>

      <RevealOnScroll />
      <LeadForm target="mc-hs-form" events={{ start: 'mc_form_start', submit: 'mc_demo_submit' }} />
      <SiteScripts scripts={SCRIPTS.campaign} />
    </>
  );
}
