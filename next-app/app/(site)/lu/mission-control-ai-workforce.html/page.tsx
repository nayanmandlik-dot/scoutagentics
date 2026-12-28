import type { Metadata, Viewport } from 'next';
// Mission Control Google Ads landing page, migrated from ScoutIT-Marketing/lu/mission-control-ai-workforce.html.
// Styles: public/lu/css/mission-control-ai-workforce.css. Behaviour: components/lu.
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
const CALENDLY = 'data-mc-calendly';
const TO_FORM = { event: EVENT, attr: 'data-mc-cta', card: 'mc-form-card', header: '.mc-header' } as const;

export default function Page() {
  return (
    <>
      <Stylesheets sheets={['/lu/css/mission-control-ai-workforce.css']} />
      <GtmNoScript />

      <div className="mc-page">
        <McSprite />

        {/* Header: logo, in-page links and the single action. No outbound links. */}
        <LuHeader
          p="mc"
          brandHref="#"
          links={[
            { href: '#mc-capabilities', label: 'Capabilities' },
            { href: '#mc-chat', label: 'Agent chat' },
            { href: '#mc-faq', label: 'FAQ' },
          ]}
          cta={{ label: 'Meet Your AI Workforce', event: EVENT, attr: CALENDLY }}
        />

        <main id="mc-main">

          {/* ============ 1. HERO ============ */}
          <section className="mc-hero" id="mc-top" aria-labelledby="mc-hero-title">
            <div className="container lu-container mc-wrap">
              <div className="row align-items-center mc-hero-row">
                <div className="col-lg-6">
                  <h1 className="mc-eyebrow">Mission Control · AI workforce hub</h1>
                  <h2 className="mc-h1" id="mc-hero-title">Command Your Entire AI Workforce from One Live Hub</h2>
                  <p className="mc-lead">Mission Control is the operational hub for your AI: a live, real-time view of every agent, plus plain-language chat to put them to work.</p>
                  <BookButton className="mc-btn" event={EVENT} attr={CALENDLY} where="hero">Request a Mission Control Demo <Use id="mc-i-arrow" /></BookButton>
                  <ul className="mc-checks d-flex flex-column" aria-label="Key points">
                    <li><Use id="mc-i-check" />Live org view of every agent, monitored in real time</li>
                    <li><Use id="mc-i-check" />Fully customizable for each end user</li>
                    <li><Use id="mc-i-check" />Launch workflows that are explainable, human-in-the-loop and traceable</li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <figure className="mc-hero-art">
                    <span className="mc-hero-art-ring" aria-hidden="true" />
                    <span className="mc-hero-art-ring" aria-hidden="true" />
                    <span className="mc-hero-art-ring" aria-hidden="true" />
                    <img src="/lu/mission-control-final.webp" width={1298} height={1200} alt="Mission Control org view: the Director at the center with agents arranged around it, including Sales, Marketing, Finance, HR, Product, IT Operations, EHR, PMO, Business Intelligence, Special Projects, Compliance and IT Development managers." />
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 2. THE CHALLENGE ============ */}
          <section className="mc-section mc-band" id="mc-challenge" aria-labelledby="mc-challenge-title">
            <div className="container lu-container mc-wrap">
              <div className="mc-head">
                <h2 className="mc-h2" id="mc-challenge-title">An AI workforce is hard to manage when you <em>can&apos;t see it</em></h2>
                <p className="mc-lead">As agents take on more work, IT leaders need one place to answer the basics.</p>
              </div>
              <ol className="row mc-asks">
                <li className="mc-ask col-12 col-sm-6 col-lg-3" data-reveal="" style={i(0)}><span className="mc-num">01</span><h3 className="mc-h3">What agents do we have?</h3><p>See every agent, organized across teams, departments and business functions.</p></li>
                <li className="mc-ask col-12 col-sm-6 col-lg-3" data-reveal="" style={i(1)}><span className="mc-num">02</span><h3 className="mc-h3">What are they doing?</h3><p>Monitor agent activity in real time, not after the fact.</p></li>
                <li className="mc-ask col-12 col-sm-6 col-lg-3" data-reveal="" style={i(2)}><span className="mc-num">03</span><h3 className="mc-h3">Who can use them, and how do they behave?</h3><p>Govern access and behavior from one place.</p></li>
                <li className="mc-ask col-12 col-sm-6 col-lg-3" data-reveal="" style={i(3)}><span className="mc-num">04</span><h3 className="mc-h3">Can our people put them to work?</h3><p>Click an agent and ask in plain language.</p></li>
              </ol>
              <div className="mc-bridge" data-reveal="">
                <strong>Mission Control gives you one live view of your whole AI workforce.</strong>
                <div className="mc-bridge-side">
                  <p>Click below to start chatting, and keep humans in the loop on the work.</p>
                  <BookButton className="mc-btn" event={EVENT} attr={CALENDLY} where="bridge">See agents in action <Use id="mc-i-arrow" /></BookButton>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 3. CAPABILITIES + ACTION PANEL ============ */}
          <section className="mc-section" id="mc-capabilities" aria-labelledby="mc-cap-title">
            <div className="container lu-container mc-wrap">
              <div className="mc-head">
                <h2 className="mc-h2" id="mc-cap-title">Monitor, govern and launch, <em>all from one place</em></h2>
                <p className="mc-lead">Mission Control is the operational hub for your AI, built so your team can see what its agents are doing and keep control of the work.</p>
              </div>

              <div className="row mc-pillars">
                <div className="col-12 col-lg-4">
                  <article className="mc-pillar h-100" data-reveal="" style={i(0)}>
                    <div className="mc-pillar-art" aria-hidden="true">
                      <svg viewBox="0 0 320 120">
                        <path className="mc-svg-edge" d="M14 78 H78 L98 44 L120 106 L142 62 L158 78 H306" pathLength="1" />
                        <path className="mc-svg-edge-hi mc-trace" d="M14 78 H78 L98 44 L120 106 L142 62 L158 78 H306" pathLength="1" />
                        <circle className="mc-svg-node" cx="306" cy="78" r="5" />
                      </svg>
                    </div>
                    <div className="mc-pillar-body">
                      <h3 className="mc-h3">Monitor</h3>
                      <dl>
                        <div><dt>Monitor agent activity</dt><dd>A live, real-time view of every agent.</dd></div>
                        <div><dt>Complete workforce visibility</dt><dd>See how agents are structured across teams, departments and business functions.</dd></div>
                      </dl>
                    </div>
                  </article>
                </div>

                <div className="col-12 col-lg-4">
                  <article className="mc-pillar h-100" data-reveal="" style={i(1)}>
                    <div className="mc-pillar-art" aria-hidden="true">
                      <svg viewBox="0 0 320 120">
                        <path className="mc-svg-edge" d="M52 60 H118 M202 60 H268" />
                        <circle className="mc-svg-node" cx="44" cy="60" r="9" />
                        <circle className="mc-svg-node" cx="276" cy="60" r="9" />
                        <path className="mc-svg-hi" d="M160 14 L198 28 V60 C198 82 182 98 160 106 C138 98 122 82 122 60 V28 Z" />
                        <path className="mc-svg-glyph mc-tick" d="M143 60 L155 72 L178 46" pathLength="1" />
                      </svg>
                    </div>
                    <div className="mc-pillar-body">
                      <h3 className="mc-h3">Govern</h3>
                      <dl>
                        <div><dt>Govern access and behavior</dt><dd>Control who can use your agents and how they behave.</dd></div>
                        <div><dt>Human-in-the-loop controls</dt><dd>Keep your people involved in the work your agents do.</dd></div>
                      </dl>
                    </div>
                  </article>
                </div>

                <div className="col-12 col-lg-4">
                  <article className="mc-pillar h-100" data-reveal="" style={i(2)}>
                    <div className="mc-pillar-art" aria-hidden="true">
                      <svg viewBox="0 0 320 120">
                        <path className="mc-svg-edge" d="M56 60 H264" />
                        <circle className="mc-svg-node" cx="52" cy="60" r="16" />
                        <circle className="mc-svg-glyph" cx="52" cy="56" r="4" /><path className="mc-svg-glyph" d="M44 69a8 6 0 0 1 16 0" />
                        <circle className="mc-svg-dot mc-dot" cx="68" cy="60" r="4" />
                        <circle className="mc-svg-hi" cx="160" cy="60" r="20" />
                        <rect className="mc-svg-glyph" x="148" y="54" width="24" height="17" rx="4" /><path className="mc-svg-glyph" d="M160 54 V48" /><circle className="mc-svg-glyph" cx="160" cy="45" r="2.2" /><circle className="mc-svg-glyph" cx="154.5" cy="62" r="1.4" /><circle className="mc-svg-glyph" cx="165.5" cy="62" r="1.4" /><path className="mc-svg-glyph" d="M144 62 H148 M172 62 H176" />
                        <rect className="mc-svg-hi" x="244" y="44" width="46" height="32" rx="6" />
                        <path className="mc-svg-glyph" d="M258 60 l6 6 l12 -12" />
                      </svg>
                    </div>
                    <div className="mc-pillar-body">
                      <h3 className="mc-h3">Launch</h3>
                      <dl>
                        <div><dt>Launch AI-powered workflows</dt><dd>Launch workflows that are explainable, human-in-the-loop and traceable.</dd></div>
                        <div><dt>Rename and organize agents</dt><dd>Fully customizable for each end user.</dd></div>
                      </dl>
                    </div>
                  </article>
                </div>
              </div>

              <div className="mc-panel" data-reveal="">
                <div>
                  <strong>See your AI workforce in Mission Control</strong>
                  <p>Our team will show you how a live view of every agent, plus plain-language chat, works for you.</p>
                </div>
                <FormButton className="mc-btn" {...TO_FORM} where="panel">Explore Capabilities <Use id="mc-i-arrow" /></FormButton>
              </div>
            </div>
          </section>

          {/* ============ 4. CHAT ============ */}
          <section className="mc-section mc-band" id="mc-chat" aria-labelledby="mc-chat-title">
            <div className="container lu-container mc-wrap">
              <div className="row align-items-center mc-chat">
                <div className="col-lg-6">
                  <h2 className="mc-h2" id="mc-chat-title">Click an agent. <em>Ask away.</em></h2>
                  <p className="mc-lead">Each agent is a doorway for your end users. Open an HR manager, a FinOps agent or an SRE agent and put them to work in plain language.</p>
                  <ul className="mc-agents d-flex flex-wrap list-unstyled" aria-label="Example agents">
                    <li>HR manager</li>
                    <li>FinOps agent</li>
                    <li>SRE agent</li>
                  </ul>
                  <dl className="mc-modes d-flex flex-column">
                    <div className="mc-mode" data-reveal="" style={i(0)}>
                      <span className="mc-mode-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#mc-i-chat" /></svg></span>
                      <div><dt>Model Chat</dt><dd>Direct conversation with the latest AI models.</dd></div>
                    </div>
                    <div className="mc-mode" data-reveal="" style={i(1)}>
                      <span className="mc-mode-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><use href="#mc-i-bot" /></svg></span>
                      <div><dt>Agent Chat</dt><dd>Talk to your own custom agents to get work done.</dd></div>
                    </div>
                  </dl>
                  <p className="mc-chat-note">Agents are customizable: rename and organize them, and tailor the view for each end user.</p>
                  <div className="mc-chat-cta d-flex flex-wrap align-items-center">
                    <FormButton className="mc-btn" {...TO_FORM} where="chat">See Agent Chat in action <Use id="mc-i-arrow" /></FormButton>
                    <span>Live walkthrough with our team</span>
                  </div>
                </div>
                <div className="col-lg-6">
                  <figure className="mc-chat-art ms-lg-auto">
                    <img src="/lu/agent_chat.webp" width={579} height={495} alt="Mission Control Agent Chat screen with two options: Model Chat for direct conversation with the latest AI models, and Agent Chat to talk to your custom agents." />
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 5. FAQ (answers objections right before the form) ============ */}
          <section className="mc-section" id="mc-faq" aria-labelledby="mc-faq-title">
            <div className="container lu-container mc-wrap">
              <div className="mc-head mc-center">
                <h2 className="mc-h2" id="mc-faq-title">Questions about <em>Mission Control</em></h2>
              </div>
              <div className="mc-faq d-flex flex-column">
                <details open>
                  <summary>What is Mission Control?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Mission Control is the operational hub for your AI. It gives you a live, real-time view of every agent, plus plain-language chat to put them to work.</p>
                </details>
                <details>
                  <summary>How can I see my agents?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Three ways: an org chart with the Director at the center, a network view of how agents connect and collaborate, and an app-style Groups home screen where tapping an agent opens it.</p>
                </details>
                <details>
                  <summary>Can my team chat with agents?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Yes. Click an agent and ask away in plain language. Model Chat gives you direct conversation with the latest AI models, and Agent Chat lets you talk to your own custom agents to get work done.</p>
                </details>
                <details>
                  <summary>Can I customize my agents?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Yes. You can rename and organize agents, and Mission Control is fully customizable for each end user.</p>
                </details>
                <details>
                  <summary>Are people kept in the loop?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Mission Control includes human-in-the-loop controls. The workflows you launch are explainable, human-in-the-loop and traceable.</p>
                </details>
                <details>
                  <summary>Which devices is it available on?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Mission Control is available on iPhone, iPad, Apple Vision Pro, Apple Watch and Mac.</p>
                </details>
                <details>
                  <summary>What happens after I submit the form?<Use id="mc-i-chev" /></summary>
                  <p className="mc-ans">Our team follows up to learn about your AI agents and show you Mission Control.</p>
                </details>
              </div>
            </div>
          </section>

          {/* ============ 6. CONVERSION + LEAD FORM ============ */}
          <section className="mc-section mc-band" id="mc-contact" aria-labelledby="mc-final-title">
            <div className="container lu-container mc-wrap">
              <div className="row align-items-center mc-final">
                <div className="col-lg-6">
                  <h2 className="mc-h2" id="mc-final-title">See your AI workforce <em>in Mission Control</em></h2>
                  <p className="mc-lead">Command your entire AI workforce from one live hub. Tell us where to reach you.</p>
                  <ol className="mc-next d-flex flex-column" aria-label="What happens next">
                    <li><b aria-hidden="true">1</b><span>You share your contact details.</span></li>
                    <li><b aria-hidden="true">2</b><span>Our team follows up to learn about your AI agents.</span></li>
                    <li><b aria-hidden="true">3</b><span>We show you Mission Control in action.</span></li>
                  </ol>
                </div>

                <div className="col-lg-6">
                  <div className="mc-form-card" id="mc-form-card">
                    <div className="mc-intro">
                      <h3 id="mc-form-title">Request a Mission Control Demo</h3>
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
            <p>Mission Control is a Scout solution for agentic workforce execution.</p>
            <p>&copy; 2026 Scout. All rights reserved.</p>
          </div>
        </footer>

        {/* Mobile sticky action: appears after the hero, hides while the form is on screen */}
        <StickyCta p="mc" hero="mc-top" card="mc-form-card">
          <BookButton className="mc-btn mc-btn-block" event={EVENT} attr={CALENDLY} where="sticky">Request a Mission Control Demo <Use id="mc-i-arrow" /></BookButton>
        </StickyCta>
      </div>

      <RevealOnScroll />
      <LeadForm target="mc-hs-form" events={{ start: 'mc_form_start', submit: 'mc_demo_submit' }} />
      <SiteScripts scripts={SCRIPTS.campaign} />
    </>
  );
}
