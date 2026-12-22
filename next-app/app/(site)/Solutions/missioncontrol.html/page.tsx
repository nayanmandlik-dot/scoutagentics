import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import AgentChat from '../../../../components/mission-control/AgentChat';
import AgentSignals from '../../../../components/mission-control/AgentSignals';
import CaseCovers from '../../../../components/mission-control/CaseCovers';
import { OneDashboard, SeeYourWorkforce, WorkforceInsights } from '../../../../components/mission-control/MissionControlSections';
import '../../../../components/mission-control/mission-control.css';
import '../../../../components/agent-studio/fix-story.css';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Mission Control See Your Entire AI Workforce | Scout',
  description: "Mission Control is the operational hub for your entire AI — a live view of every agent, how they're organized, and how they collaborate.",
  keywords: 'mission control, ai workforce, ai agent management, agent orchestration dashboard',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Solutions/missioncontrol.html' },
  openGraph: {
    title: 'Mission Control — See Your Entire AI Workforce | Scout',
    description: "Mission Control is the operational hub for your entire AI — a live view of every agent, how they're organized, and how they collaborate.",
    url: 'https://www.scoutagentics.com/Solutions/missioncontrol.html',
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
    title: 'Mission Control — See Your Entire AI Workforce | Scout',
    description: "Mission Control is the operational hub for your entire AI — a live view of every agent, how they're organized, and how they collaborate.",
    images: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
  },
  other: { title: 'Mission Control See Your Entire AI Workforce | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/Images/Social/threesectioncommonbg.svg" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      <link rel="stylesheet" href="/site/css/case-study-footer.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="/site/css/missioncontrol.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Organization\",\n  \"name\": \"Scout\",\n  \"url\": \"https://www.scoutagentics.com/\",\n  \"logo\": \"https://www.scoutagentics.com/Images/Scout.webp\",\n  \"contactPoint\": {\n    \"@type\": \"ContactPoint\",\n    \"telephone\": \"770-614-8246 ext.1\",\n    \"contactType\": \"customer support\",\n    \"areaServed\": \"US\",\n    \"availableLanguage\": [\"English\"]\n  },\n  \"sameAs\": [\n    \"https://www.facebook.com/people/Scoutitai/61563679722770/\",\n    \"https://x.com/ScoutITAi_ANI\",\n    \"https://www.youtube.com/@ScoutAgentics\",\n    \"https://www.linkedin.com/company/99357118\"\n  ]\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-missioncontrol">
      <div className="mc-page-bg">
        <section className="mc-hero" id="main-content">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6 col-12 mc-hero-copy">
                <div className="mc-hero-badge">
                  <span className="mc-badge-dot" aria-hidden="true"></span>
                  <h1 className="mc-badge-text">
                    Mission Control, AI Workforce Hub
                  </h1>
                </div>
                <h2 className="mc-hero-headline">
                  {"See Your "}
                  <span className="mc-hero-accent">
                    Entire AI Workforce
                  </span>
                  {" in Action"}
                </h2>
                <p className="mc-hero-description">
                  Mission Control is the operational hub for your entire AI. It provides a live organizational view of every AI agent, showing how agents are structured across teams, departments, and business functions, and how they collaborate to support your organization. From a single dashboard, maintain complete visibility into your growing AI workforce — and simply click any agent to begin chatting.
                </p>
                <div className="mc-hero-buttons">
                  <BookDemoButton type="button" className="btn mc-btn-primary" title="Book a 30-min Call">
                    {"Schedule a Demo "}
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </BookDemoButton>
                  {" "}
                  <button type="button" className="btn mc-btn-secondary" title="Start your 7-Day Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">
                    Explore the Platform
                  </button>
                </div>
              </div>
              <div className="col-lg-6 col-12 mc-hero-visual">
                <div className="mc-hero-image-wrap">
                  <AgentSignals />
                  <img src="/Images/nav-icons/missioncontrolagents.webp" alt="Mission Control organizational view of Scout AI agents, with The Director at the centre surrounded by department agents" className="mc-hero-image" fetchPriority="high" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="mc-views ags-fix ags-story">
          <div className="container">
            <div className="mc-views-header ags-fix-header">
              <span className="mc-views-eyebrow ags-fix-eyebrow">
                Your workforce, your view
              </span>
              <h2 className="mc-views-heading ags-fix-heading">
                {"One workforce. "}
                <span className="mc-views-accent ags-fix-accent">
                  Three ways to see it.
                </span>
              </h2>
              <p className="mc-views-intro ags-fix-intro">
                However your team thinks about work, Mission Control shows your agents the way that makes sense to you.
              </p>
            </div>
            <div className="row g-4 align-items-stretch mc-views-list ags-fix-list">
              <div className="col-lg-4 col-md-6 col-12">
                <div className="mc-view-card ags-fix-card mc-view-card--org">
                  <div className="mc-view-visual ags-fix-visual" aria-hidden="true">
                    <svg viewBox="0 0 280 112" focusable="false">
                      <path className="mcv-track" d="M66 22C88 22 84 50 102 50M214 22C192 22 196 50 178 50M214 90C192 90 196 62 178 62M66 90C88 90 84 62 102 62"></path>
                      <path className="mcv-line mcv-report-1" pathLength="1" d="M66 22C88 22 84 50 102 50"></path>
                      <path className="mcv-line mcv-report-2" pathLength="1" d="M214 22C192 22 196 50 178 50"></path>
                      <path className="mcv-line mcv-report-3" pathLength="1" d="M214 90C192 90 196 62 178 62"></path>
                      <path className="mcv-line mcv-report-4" pathLength="1" d="M66 90C88 90 84 62 102 62"></path>
                      <g className="mcv-manager mcv-manager-1">
                        <rect className="mcv-box" x="30" y="10" width="36" height="24" rx="7"></rect>
                        <circle className="mcv-fill" cx="48" cy="19" r="3.500"></circle>
                        <path className="mcv-glyph" d="M41.5 29c0-3.500 3-5 6.500-5s6.500 1.500 6.500 5"></path>
                      </g>
                      <g className="mcv-manager mcv-manager-2">
                        <rect className="mcv-box" x="214" y="10" width="36" height="24" rx="7"></rect>
                        <circle className="mcv-fill" cx="232" cy="19" r="3.500"></circle>
                        <path className="mcv-glyph" d="M225.5 29c0-3.500 3-5 6.500-5s6.500 1.500 6.500 5"></path>
                      </g>
                      <g className="mcv-manager mcv-manager-3">
                        <rect className="mcv-box" x="214" y="78" width="36" height="24" rx="7"></rect>
                        <circle className="mcv-fill" cx="232" cy="87" r="3.500"></circle>
                        <path className="mcv-glyph" d="M225.5 97c0-3.500 3-5 6.500-5s6.500 1.500 6.500 5"></path>
                      </g>
                      <g className="mcv-manager mcv-manager-4">
                        <rect className="mcv-box" x="30" y="78" width="36" height="24" rx="7"></rect>
                        <circle className="mcv-fill" cx="48" cy="87" r="3.500"></circle>
                        <path className="mcv-glyph" d="M41.5 97c0-3.500 3-5 6.500-5s6.500 1.500 6.500 5"></path>
                      </g>
                      <rect className="mcv-pulse" x="102" y="41" width="76" height="30" rx="15"></rect>
                      <rect className="mcv-lead" x="102" y="41" width="76" height="30" rx="15"></rect>
                      <text className="mcv-center" x="140" y="60.500">
                        Director
                      </text>
                    </svg>
                  </div>
                  <h3 className="mc-view-title ags-fix-title">
                    Org Chart
                  </h3>
                  <p className="mc-view-text ags-fix-text">
                    Your agents laid out like an org chart — the Director at the center, every manager reporting in.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-12">
                <div className="mc-view-card ags-fix-card mc-view-card--network">
                  <div className="mc-view-visual ags-fix-visual" aria-hidden="true">
                    <svg viewBox="0 0 280 112" focusable="false">
                      <path className="mcv-track" d="M36 36L104 24M36 36L88 84M104 24L88 84M104 24L150 60M88 84L150 60M150 60L204 22M150 60L210 90M204 22L248 52M210 90L248 52M104 24L204 22M88 84L210 90"></path>
                      <path className="mcv-signal mcv-signal-1" pathLength="100" d="M36 36L104 24"></path>
                      <path className="mcv-signal mcv-signal-2" pathLength="100" d="M104 24L150 60"></path>
                      <path className="mcv-signal mcv-signal-3" pathLength="100" d="M150 60L204 22"></path>
                      <path className="mcv-signal mcv-signal-4" pathLength="100" d="M204 22L248 52"></path>
                      <path className="mcv-signal mcv-signal-5" pathLength="100" d="M36 36L88 84"></path>
                      <path className="mcv-signal mcv-signal-6" pathLength="100" d="M88 84L150 60"></path>
                      <path className="mcv-signal mcv-signal-7" pathLength="100" d="M150 60L210 90"></path>
                      <path className="mcv-signal mcv-signal-8" pathLength="100" d="M210 90L248 52"></path>
                      <circle className="mcv-ripple mcv-ripple-1" cx="36" cy="36" r="8" style={{"transformOrigin":"36px 36px"}}></circle>
                      <circle className="mcv-box" cx="36" cy="36" r="8"></circle>
                      <circle className="mcv-fill" cx="36" cy="36" r="3.0"></circle>
                      <circle className="mcv-ripple mcv-ripple-2" cx="88" cy="84" r="8" style={{"transformOrigin":"88px 84px"}}></circle>
                      <circle className="mcv-box" cx="88" cy="84" r="8"></circle>
                      <circle className="mcv-fill" cx="88" cy="84" r="3.0"></circle>
                      <circle className="mcv-ripple mcv-ripple-3" cx="104" cy="24" r="8" style={{"transformOrigin":"104px 24px"}}></circle>
                      <circle className="mcv-box" cx="104" cy="24" r="8"></circle>
                      <circle className="mcv-fill" cx="104" cy="24" r="3.0"></circle>
                      <circle className="mcv-ripple mcv-ripple-4" cx="150" cy="60" r="11" style={{"transformOrigin":"150px 60px"}}></circle>
                      <circle className="mcv-box" cx="150" cy="60" r="11"></circle>
                      <circle className="mcv-fill" cx="150" cy="60" r="4.2"></circle>
                      <circle className="mcv-ripple mcv-ripple-5" cx="204" cy="22" r="8" style={{"transformOrigin":"204px 22px"}}></circle>
                      <circle className="mcv-box" cx="204" cy="22" r="8"></circle>
                      <circle className="mcv-fill" cx="204" cy="22" r="3.0"></circle>
                      <circle className="mcv-ripple mcv-ripple-6" cx="210" cy="90" r="8" style={{"transformOrigin":"210px 90px"}}></circle>
                      <circle className="mcv-box" cx="210" cy="90" r="8"></circle>
                      <circle className="mcv-fill" cx="210" cy="90" r="3.0"></circle>
                      <circle className="mcv-ripple mcv-ripple-7" cx="248" cy="52" r="8" style={{"transformOrigin":"248px 52px"}}></circle>
                      <circle className="mcv-box" cx="248" cy="52" r="8"></circle>
                      <circle className="mcv-fill" cx="248" cy="52" r="3.0"></circle>
                    </svg>
                  </div>
                  <h3 className="mc-view-title ags-fix-title">
                    Network
                  </h3>
                  <p className="mc-view-text ags-fix-text">
                    Watch how agents connect and collaborate across your organization in a live network.
                  </p>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 col-12">
                <div className="mc-view-card ags-fix-card mc-view-card--groups">
                  <div className="mc-view-visual ags-fix-visual" aria-hidden="true">
                    <svg viewBox="0 0 280 112" focusable="false">
                      <rect className="mcv-screen" x="58" y="3" width="164" height="106" rx="14"></rect>
                      <path className="mcv-handle" d="M126 101h28"></path>
                      <g className="mcv-app">
                        <rect className="mcv-box" x="70" y="14" width="32" height="32" rx="9"></rect>
                        <path className="mcv-glyph" transform="translate(86 30)" d="M-6 3v-5M0 3v-9M6 3v-3"></path>
                      </g>
                      <g className="mcv-app mcv-app-target">
                        <rect className="mcv-box" x="106" y="14" width="32" height="32" rx="9"></rect>
                        <path className="mcv-glyph" transform="translate(122 30)" d="M-7-4h14v9H-2l-5 4z"></path>
                      </g>
                      <g className="mcv-app">
                        <rect className="mcv-box" x="142" y="14" width="32" height="32" rx="9"></rect>
                        <path className="mcv-glyph" transform="translate(158 30)" d="M0-8 7-4v5C7 5 4 7 0 8-4 7-7 5-7 1v-5z"></path>
                      </g>
                      <g className="mcv-app">
                        <rect className="mcv-box" x="178" y="14" width="32" height="32" rx="9"></rect>
                        <path className="mcv-glyph" transform="translate(194 30)" d="M-6-6h12M-6 0h12M-6 6h7"></path>
                      </g>
                      <g className="mcv-app">
                        <rect className="mcv-box" x="70" y="56" width="32" height="32" rx="9"></rect>
                        <path className="mcv-glyph" transform="translate(86 72)" d="M0-7a7 7 0 1 0 7 7H0z"></path>
                      </g>
                      <g className="mcv-app">
                        <rect className="mcv-box" x="106" y="56" width="32" height="32" rx="9"></rect>
                        <path className="mcv-glyph" transform="translate(122 72)" d="M-7 4l5-6 4 3 5-7"></path>
                      </g>
                      <g className="mcv-app">
                        <rect className="mcv-box" x="142" y="56" width="32" height="32" rx="9"></rect>
                        <path className="mcv-glyph" transform="translate(158 72)" d="M-6-6h5v5h-5zM1-6h5v5H1zM-6 1h5v5h-5zM1 1h5v5H1z"></path>
                      </g>
                      <g className="mcv-app">
                        <rect className="mcv-box" x="178" y="56" width="32" height="32" rx="9"></rect>
                        <path className="mcv-glyph" transform="translate(194 72)" d="M-5 0l3.500 3.500 7-7"></path>
                      </g>
                      <circle className="mcv-tap-ring" cx="122" cy="30" r="14"></circle>
                      <g className="mcv-window">
                        <rect className="mcv-sheet" x="63" y="8" width="154" height="96" rx="11"></rect>
                        <circle className="mcv-box" cx="80" cy="25" r="9"></circle>
                        <circle className="mcv-fill" cx="80" cy="25" r="3.500"></circle>
                        <path className="mcv-text-bar" d="M96 21h52M96 29h30"></path>
                        <path className="mcv-rule" d="M63 41h154"></path>
                        <g className="mcv-msg mcv-msg-1">
                        <rect className="mcv-bubble" x="74" y="48" width="92" height="15" rx="7.500"></rect>
                        <path className="mcv-text-bar" d="M83 55.500h68"></path>
                        </g>
                        <g className="mcv-msg mcv-msg-2">
                        <rect className="mcv-bubble-reply" x="114" y="68" width="92" height="15" rx="7.500"></rect>
                        <path className="mcv-text-bar" d="M123 75.500h60"></path>
                        </g>
                        <g className="mcv-msg mcv-msg-3">
                        <circle className="mcv-done" cx="82" cy="93" r="6"></circle>
                        <path className="mcv-done-tick" d="M79 93l2.200 2.200 4-4.400"></path>
                        <text className="mcv-status" x="94" y="96.500">
                        Working
                        </text>
                        </g>
                      </g>
                      <g className="mcv-finger">
                        <path className="mcv-pointer" d="M122 30l15 7-6.500 2-3 7z"></path>
                      </g>
                    </svg>
                  </div>
                  <h3 className="mc-view-title ags-fix-title">
                    Groups
                  </h3>
                  <p className="mc-view-text ags-fix-text">
                    A familiar, app-style home screen — tap any agent to open it and get to work.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <AgentChat />
        <OneDashboard />
        <WorkforceInsights />
        <CaseCovers />
        <SeeYourWorkforce />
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
