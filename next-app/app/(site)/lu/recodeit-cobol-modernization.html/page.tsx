import type { Metadata, Viewport } from 'next';
// RecodeIT Google Ads landing page, migrated from ScoutIT-Marketing/lu/recodeit-cobol-modernization.html.
// Styles: public/lu/css/recodeit-cobol-modernization.css. Behaviour: components/lu.
import { BookButton } from '@/components/lu/CtaButtons';
import HowItWorks from '@/components/lu/HowItWorks';
import { i, Use } from '@/components/lu/icons';
import LeadForm from '@/components/lu/LeadForm';
import LiveVisual from '@/components/lu/LiveVisual';
import LuHeader from '@/components/lu/LuHeader';
import StickyCta from '@/components/lu/StickyCta';
import Stylesheets from '@/components/lu/Stylesheets';
import GtmNoScript from '@/components/runtime/GtmNoScript';
import SiteScripts from '@/components/runtime/SiteScripts';
import { SCRIPTS } from '@/lib/site-scripts';

const TITLE = 'COBOL Modernization Software | RecodeIT by Scout';
const SHARE = 'Understand your legacy COBOL before you modernize it. Analyze, document and map mainframe applications with AI-guided analysis.';
const PAGE_URL = 'https://www.scoutagentics.com/lu/recodeit-cobol-modernization.html';
const IMAGE = 'https://www.scoutagentics.com/Images/recodeit-hero.webp';

export const metadata: Metadata = {
  title: TITLE,
  description: 'RecodeIT is AI-guided COBOL modernization software. Reverse engineer and document legacy COBOL, map DB2 and VSAM data, and plan upgrades, refactoring or modernization to Java.',
  keywords: 'COBOL modernization software, legacy application modernization, reverse engineer COBOL, COBOL to Java, RecodeIT, Scout',
  robots: 'noindex,nofollow',
  authors: { name: 'Scout' },
  alternates: { canonical: PAGE_URL },
  openGraph: { type: 'website', siteName: 'Scout Agentics', title: TITLE, description: SHARE, url: PAGE_URL, images: IMAGE },
  twitter: { card: 'summary_large_image', title: TITLE, description: SHARE, images: IMAGE },
  other: { title: TITLE },
};

export const viewport: Viewport = { themeColor: '#071823' };

// Every action on this page opens the booking popup.
const CTA = { event: 'recodeit_cta_click', attr: 'data-rl-cta' } as const;
const CYAN = { color: '#22d3ee' };

/** One animated dot of the capability diagrams (SVG SMIL, run by LiveVisual only while on screen). */
function Dot({ path, dur, begin, motion, fade }: {
  path: string;
  dur: string;
  begin: string;
  motion?: { keyPoints: string; keyTimes: string };
  fade: { values: string; keyTimes: string };
}) {
  return (
    <circle className="rl-dot" r="4" fill="#73fdff" opacity="0">
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" {...(motion && { ...motion, calcMode: 'linear' })} path={path} />
      <animate attributeName="opacity" values={fade.values} keyTimes={fade.keyTimes} dur={dur} begin={begin} repeatCount="indefinite" />
    </circle>
  );
}
const REVERSE = { keyPoints: '1;0', keyTimes: '0;1' };
const FADE_MAP = { values: '0;1;1;0', keyTimes: '0;.12;.88;1' };
const FORK = { keyPoints: '0;1;1', keyTimes: '0;.5;1' };
const FADE_FORK = { values: '0;1;1;0;0', keyTimes: '0;.06;.46;.5;1' };

/** A validated file row of the "Upload" scene. */
function UploadRow({ n, y, label }: { n: number; y: number; label: string }) {
  return (
    <>
      <g className="rl-row" style={i(n)}><rect className="rl-svg-box" x="20" y={y} width="440" height="54" rx="4" /><use href="#rl-i-file" x="38" y={y + 15} width="24" height="24" style={CYAN} /><text className="rl-svg-t" x="76" y={y + 33}>{label}</text><text className="rl-svg-m" x="402" y={y + 32} textAnchor="end">Validated</text></g>
      <g className="rl-tick rl-pop" style={i(n)}><circle className="rl-svg-hi" cx="432" cy={y + 27} r="11" /><path d={`M427 ${y + 27} l4 4 l7 -8`} fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g>
    </>
  );
}

/** A dashed cluster ring of the "Decide" scene. */
function Ring({ n, cx }: { n: number; cx: number }) {
  return (
    <g className="rl-ring rl-pop" style={i(n)}>
      <circle className="rl-svg-ring" cx={cx} cy="86" r="52" />
      <circle className="rl-svg-dot" cx={cx - 22} cy="72" r="4.5" /><circle className="rl-svg-dot" cx={cx + 18} cy="64" r="4.5" /><circle className="rl-svg-dot" cx={cx - 4} cy="94" r="4.5" /><circle className="rl-svg-dot" cx={cx + 24} cy="100" r="4.5" /><circle className="rl-svg-dot" cx={cx - 24} cy="108" r="4.5" />
    </g>
  );
}

const SCENES = (
  <>
    <g className="rl-sc rl-sc1">
      <UploadRow n={0} y={22} label="COBOL programs" />
      <UploadRow n={1} y={88} label="Copybooks" />
      <UploadRow n={2} y={154} label="JCL" />
      <UploadRow n={3} y={220} label="Data assets" />
      <text className="rl-svg-m rl-late" x="240" y="316" textAnchor="middle">Validated and ready for analysis</text>
    </g>
    <g className="rl-sc rl-sc2">
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(0)} d="M60 70 C125.0 70 125.0 110 190 110" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(1)} d="M60 160 C125.0 160 125.0 110 190 110" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(2)} d="M60 160 C125.0 160 125.0 200 190 200" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(3)} d="M60 250 C125.0 250 125.0 200 190 200" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(4)} d="M60 250 C125.0 250 125.0 280 190 280" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(5, { stroke: '#22d3ee' })} d="M190 110 C265.0 110 265.0 117 340 117" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(6, { stroke: '#22d3ee' })} d="M190 200 C265.0 200 265.0 127 340 127" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(7, { stroke: '#22d3ee' })} d="M190 200 C265.0 200 265.0 243 340 243" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(8, { stroke: '#22d3ee' })} d="M190 280 C265.0 280 265.0 262 340 262" />
      <circle className="rl-svg-node rl-pnode rl-pop" style={i(0)} cx="60" cy="70" r="11" /><circle className="rl-svg-node rl-pnode rl-pop" style={i(1)} cx="60" cy="160" r="11" /><circle className="rl-svg-node rl-pnode rl-pop" style={i(2)} cx="60" cy="250" r="11" /><circle className="rl-svg-node rl-pnode rl-pop" style={i(3)} cx="190" cy="110" r="11" /><circle className="rl-svg-node rl-pnode rl-pop" style={i(4)} cx="190" cy="200" r="11" /><circle className="rl-svg-node rl-pnode rl-pop" style={i(5)} cx="190" cy="280" r="11" />
      <g className="rl-pnode rl-pop" style={i(6)}><rect className="rl-svg-hi" x="340" y="95" width="100" height="44" rx="4" /><text className="rl-svg-t" x="390" y="123" textAnchor="middle">DB2</text></g>
      <g className="rl-pnode rl-pop" style={i(7)}><rect className="rl-svg-hi" x="340" y="228" width="100" height="44" rx="4" /><text className="rl-svg-t" x="390" y="256" textAnchor="middle">VSAM</text></g>
      <text className="rl-svg-m rl-late" x="240" y="316" textAnchor="middle">Programs mapped to the DB2 and VSAM data they use</text>
    </g>
    <g className="rl-sc rl-sc3">
      <rect className="rl-svg-box" x="20" y="24" width="170" height="190" rx="4" />
      <text className="rl-svg-m" x="38" y="50">COBOL source</text>
      <rect className="rl-svg-bar rl-src rl-grow" style={i(0)} x="38" y="68" width="110" height="7" rx="3" />
      <rect className="rl-svg-bar rl-src rl-grow" style={i(1)} x="38" y="90" width="84" height="7" rx="3" />
      <rect className="rl-svg-bar rl-src rl-grow" style={i(2)} x="38" y="112" width="120" height="7" rx="3" />
      <rect className="rl-svg-bar rl-src rl-grow" style={i(3)} x="38" y="134" width="70" height="7" rx="3" />
      <rect className="rl-svg-bar rl-src rl-grow" style={i(4)} x="38" y="156" width="100" height="7" rx="3" />
      <rect className="rl-svg-bar rl-src rl-grow" style={i(5)} x="38" y="178" width="92" height="7" rx="3" />
      <path className="rl-svg-line" d="M200 119 H236 M228 111 L236 119 L228 127" />
      <rect className="rl-svg-box" x="246" y="24" width="214" height="190" rx="4" />
      <text className="rl-svg-m" x="264" y="50">Plain-language explanation</text>
      <rect className="rl-svg-bar-hi rl-exp rl-grow" style={i(0)} x="264" y="68" width="170" height="7" rx="3" />
      <rect className="rl-svg-bar-hi rl-exp rl-grow" style={i(1)} x="264" y="90" width="146" height="7" rx="3" />
      <rect className="rl-svg-bar-hi rl-exp rl-grow" style={i(2)} x="264" y="112" width="176" height="7" rx="3" />
      <rect className="rl-svg-bar-hi rl-exp rl-grow" style={i(3)} x="264" y="134" width="118" height="7" rx="3" />
      <rect className="rl-svg-bar-hi rl-exp rl-grow" style={i(4)} x="264" y="156" width="150" height="7" rx="3" />
      <g className="rl-chip" style={i(0)}><rect className="rl-svg-hi" x="20" y="244" width="136" height="42" rx="4" /><text className="rl-svg-t15" x="88.0" y="270" textAnchor="middle">Business rules</text></g><g className="rl-chip" style={i(1)}><rect className="rl-svg-hi" x="172" y="244" width="136" height="42" rx="4" /><text className="rl-svg-t15" x="240.0" y="270" textAnchor="middle">Data flows</text></g><g className="rl-chip" style={i(2)}><rect className="rl-svg-hi" x="324" y="244" width="136" height="42" rx="4" /><text className="rl-svg-t15" x="392.0" y="270" textAnchor="middle">Specs</text></g>
      <text className="rl-svg-m rl-late" x="240" y="316" textAnchor="middle">Extracted for review</text>
    </g>
    <g className="rl-sc rl-sc4">
      <Ring n={0} cx={90} />
      <Ring n={1} cx={240} />
      <Ring n={2} cx={390} />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(0, { stroke: '#22d3ee' })} d="M90 140 C90 180 90 170 90 214" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(1, { stroke: '#22d3ee' })} d="M240 140 C240 180 240 170 240 214" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(2, { stroke: '#22d3ee' })} d="M390 140 C390 180 390 170 390 214" />
      <g className="rl-chip" style={i(0)}><rect className="rl-svg-box" x="20" y="214" width="140" height="42" rx="4" /><text className="rl-svg-t15" style={{ fontSize: '14px' }} x="90.0" y="240" textAnchor="middle">Upgrade COBOL</text></g><g className="rl-chip" style={i(1)}><rect className="rl-svg-box" x="170" y="214" width="140" height="42" rx="4" /><text className="rl-svg-t15" style={{ fontSize: '14px' }} x="240.0" y="240" textAnchor="middle">Refactor COBOL</text></g><g className="rl-chip" style={i(2)}><rect className="rl-svg-box" x="320" y="214" width="140" height="42" rx="4" /><text className="rl-svg-t15" style={{ fontSize: '14px' }} x="390.0" y="240" textAnchor="middle">Java, C++ and more</text></g>
      <text className="rl-svg-m rl-late" x="240" y="316" textAnchor="middle">Domains and clusters first. Then you choose the path.</text>
    </g>
  </>
);

export default function Page() {
  return (
    <>
      <Stylesheets sheets={['/lu/css/recodeit-cobol-modernization.css']} />
      <GtmNoScript />

      <div className="rl-page">
        {/* Icon sprite (inline: no icon font, no extra request) */}
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
          <defs>
            <symbol id="rl-i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></symbol>
            <symbol id="rl-i-file" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></symbol>
            <symbol id="rl-i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
            <symbol id="rl-i-chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></symbol>
            <symbol id="rl-i-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z M8.5 12l2.5 2.5L16 9.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></symbol>
          </defs>
        </svg>

        {/* Header: logo, in-page links and the single action. No outbound links. */}
        <LuHeader
          p="rl"
          brandHref="#rl-top"
          links={[
            { href: '#rl-how', label: 'How it works' },
            { href: '#rl-usecase', label: 'Use case' },
            { href: '#rl-faq', label: 'FAQ' },
          ]}
          cta={{ label: 'Explore RecodeIT', ...CTA }}
        />

        <main id="rl-main">

          {/* ============ 1. HERO ============ */}
          <section className="rl-hero" id="rl-top" aria-labelledby="rl-hero-title">
            <div className="container lu-container rl-wrap">
              <div className="row align-items-center rl-hero-row">
                <div className="col-lg-6">
                  <h1 className="rl-eyebrow">RecodeIT · AI-guided legacy application modernization</h1>
                  <h2 className="rl-h1" id="rl-hero-title">COBOL Modernization Software That Shows You What Your Code Does</h2>
                  <p className="rl-lead">Analyze, document and map your legacy COBOL and mainframe applications, then plan upgrades, refactoring or modernization to Java, with your team in the loop.</p>
                  <BookButton className="rl-btn" {...CTA} where="hero">Discuss Your Modernization Project <Use id="rl-i-arrow" /></BookButton>
                  <ul className="rl-checks d-flex flex-column" aria-label="Key points">
                    <li><Use id="rl-i-check" />Works from your COBOL, JCL, copybooks and data assets</li>
                    <li><Use id="rl-i-check" />Maps programs to the DB2 and VSAM data they use</li>
                    <li><Use id="rl-i-shield" />Designed to prevent raw company data from being sent to AI</li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <figure className="rl-hero-art">
                    <img src="/Images/recodeit-hero.webp" width={2090} height={1176} alt="RecodeIT analyzing a COBOL source file and producing a dependency map, automatic documentation, COBOL to Java and C++ modernization paths, and performance insights, with sensitive data masked." />
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 2. THE CHALLENGE ============ */}
          <section className="rl-section rl-band" id="rl-challenge" aria-labelledby="rl-challenge-title">
            <div className="container lu-container rl-wrap">
              <div className="rl-head">
                <h2 className="rl-h2" id="rl-challenge-title">Legacy application modernization is risky when you <em>can&apos;t see inside the code</em></h2>
                <p className="rl-lead">Your COBOL applications run core processes. The people who wrote them may be long gone, and nobody can say with confidence what a change will break.</p>
              </div>
              <ol className="row rl-pains">
                <li className="rl-pain col-12 col-sm-6 col-lg-3"><span className="rl-num">01</span><h3 className="rl-h3">No current inventory</h3><p>Programs, copybooks, JCL and data assets are spread across the estate, with no complete list to plan from.</p></li>
                <li className="rl-pain col-12 col-sm-6 col-lg-3"><span className="rl-num">02</span><h3 className="rl-h3">Hidden dependencies</h3><p>DB2 and VSAM connections are undocumented, so the impact of a change is a guess.</p></li>
                <li className="rl-pain col-12 col-sm-6 col-lg-3"><span className="rl-num">03</span><h3 className="rl-h3">Business rules locked in source</h3><p>The logic lives only in code that a few developers can read.</p></li>
                <li className="rl-pain col-12 col-sm-6 col-lg-3"><span className="rl-num">04</span><h3 className="rl-h3">Documentation that no longer exists</h3><p>New team members and stakeholders have nothing to learn from.</p></li>
              </ol>
              <div className="rl-bridge">
                <strong>A full rewrite costs too much and carries too much risk for most teams.</strong>
                <p>RecodeIT gives you the full picture first, so you can choose your next step on evidence.</p>
              </div>
            </div>
          </section>

          {/* ============ 4. KEY CAPABILITIES ============ */}
          <section className="rl-section" id="rl-capabilities" aria-labelledby="rl-cap-title">
            <div className="container lu-container rl-wrap">
              <div className="rl-head">
                <h2 className="rl-h2" id="rl-cap-title">A COBOL code analysis tool built for <em>modernization decisions</em></h2>
              </div>

              <div className="row align-items-center rl-feature">
                <div className="rl-feature-text col-lg-6">
                  <h3 className="rl-h3">Reverse engineer COBOL without reading every line</h3>
                  <p>Explore code, application structures and database interactions. Plain-language explanations of cryptic source, applied in bulk, help your team reverse engineer COBOL logic without going file by file.</p>
                  <p>Map programs to DB2 and VSAM data and see reads, writes and usage patterns in interactive architecture graphs.</p>
                  <p className="rl-why"><b>Why it matters</b>Your team can see what a change touches before making it.</p>
                </div>
                <div className="col-lg-6">
                  <LiveVisual>
                    <svg viewBox="0 0 440 270" role="img" aria-label="Diagram: three programs connected to a DB2 table and a VSAM file, with solid lines for reads and dashed lines for writes.">
                      <rect className="rl-svg-box" x="8" y="28" width="124" height="44" rx="4" /><text className="rl-svg-text" x="70" y="56" textAnchor="middle">Program A</text>
                      <rect className="rl-svg-box" x="8" y="118" width="124" height="44" rx="4" /><text className="rl-svg-text" x="70" y="146" textAnchor="middle">Program B</text>
                      <rect className="rl-svg-box" x="8" y="208" width="124" height="44" rx="4" /><text className="rl-svg-text" x="70" y="236" textAnchor="middle">Program C</text>
                      <rect className="rl-svg-hi" x="308" y="38" width="124" height="52" rx="4" /><text className="rl-svg-text" x="370" y="69" textAnchor="middle">DB2 table</text>
                      <rect className="rl-svg-hi" x="308" y="178" width="124" height="52" rx="4" /><text className="rl-svg-text" x="370" y="209" textAnchor="middle">VSAM file</text>
                      <path className="rl-svg-line" d="M132 50 C220 50 220 56 308 56" />
                      <path className="rl-svg-line rl-march" d="M132 140 C220 140 220 72 308 72" />
                      <path className="rl-svg-line" d="M132 146 C220 146 220 192 308 192" />
                      <path className="rl-svg-line rl-march" d="M132 230 C220 230 220 214 308 214" />
                      <Dot dur="3.6s" begin="0s" motion={REVERSE} fade={FADE_MAP} path="M132 50 C220 50 220 56 308 56" />
                      <Dot dur="3.6s" begin="0.6s" fade={FADE_MAP} path="M132 140 C220 140 220 72 308 72" />
                      <Dot dur="3.6s" begin="1.2s" motion={REVERSE} fade={FADE_MAP} path="M132 146 C220 146 220 192 308 192" />
                      <Dot dur="3.6s" begin="1.8s" fade={FADE_MAP} path="M132 230 C220 230 220 214 308 214" />
                    </svg>
                    <figcaption>Illustrative: programs mapped to the DB2 and VSAM data they read (solid) and write (dashed).</figcaption>
                  </LiveVisual>
                </div>
              </div>

              <div className="row align-items-center rl-feature rl-flip">
                <div className="rl-feature-text col-lg-6 order-lg-2">
                  <h3 className="rl-h3">Legacy code documentation, generated for you</h3>
                  <p>Business rules, data flows and specs come out structured and reviewable, grounded in your real source. Export them for documentation, review and downstream use.</p>
                  <p className="rl-why"><b>Why it matters</b>New team members and stakeholders get something to learn from.</p>
                </div>
                <div className="col-lg-6 order-lg-1">
                  <LiveVisual>
                    <svg viewBox="0 0 440 250" role="img" aria-label="Diagram: COBOL source on the left produces business rules, data flows and specs, which can then be exported for review.">
                      <rect className="rl-svg-box" x="8" y="20" width="140" height="190" rx="4" />
                      <text className="rl-svg-sub" x="24" y="46">COBOL source</text>
                      <rect className="rl-svg-bar rl-docbar" style={i(0)} x="24" y="64" width="92" height="7" rx="3" />
                      <rect className="rl-svg-bar rl-docbar" style={i(1)} x="40" y="82" width="76" height="7" rx="3" />
                      <rect className="rl-svg-bar rl-docbar" style={i(2)} x="40" y="100" width="98" height="7" rx="3" />
                      <rect className="rl-svg-bar rl-docbar" style={i(3)} x="24" y="118" width="64" height="7" rx="3" />
                      <rect className="rl-svg-bar rl-docbar" style={i(4)} x="40" y="136" width="88" height="7" rx="3" />
                      <rect className="rl-svg-bar rl-docbar" style={i(5)} x="40" y="154" width="70" height="7" rx="3" />
                      <rect className="rl-svg-bar rl-docbar" style={i(6)} x="24" y="172" width="80" height="7" rx="3" />
                      <path className="rl-svg-line" d="M148 115 H190 M190 45 V165 M190 45 H228 M190 105 H228 M190 165 H228" />
                      <rect className="rl-svg-hi rl-dochl" style={i(0)} x="228" y="20" width="204" height="50" rx="4" /><text className="rl-svg-text" x="330" y="50" textAnchor="middle">Business rules</text>
                      <rect className="rl-svg-hi rl-dochl" style={i(1)} x="228" y="80" width="204" height="50" rx="4" /><text className="rl-svg-text" x="330" y="110" textAnchor="middle">Data flows</text>
                      <rect className="rl-svg-hi rl-dochl" style={i(2)} x="228" y="140" width="204" height="50" rx="4" /><text className="rl-svg-text" x="330" y="170" textAnchor="middle">Specs</text>
                      <text className="rl-svg-sub rl-docexp" x="330" y="222" textAnchor="middle">Exported for review</text>
                    </svg>
                    <figcaption>Illustrative: documentation extracted from your real source.</figcaption>
                  </LiveVisual>
                </div>
              </div>

              <div className="row align-items-center rl-feature">
                <div className="rl-feature-text col-lg-6">
                  <h3 className="rl-h3">Upgrade, refactor or move to Java. You choose.</h3>
                  <p>Upgrade and refactor existing COBOL, or modernize to Java, C++ and more. See candidate domains and clusters before you reshape the system, so the path you pick fits your business needs.</p>
                  <p className="rl-why"><b>Why it matters</b>You evaluate your COBOL to Java options on evidence, not guesswork.</p>
                </div>
                <div className="col-lg-6">
                  <LiveVisual>
                    <svg viewBox="0 0 440 230" role="img" aria-label="Diagram: an analyzed COBOL estate leads to three options: upgrade COBOL, refactor COBOL, or modernize to Java, C++ and more.">
                      <rect className="rl-svg-hi" x="8" y="80" width="132" height="70" rx="4" />
                      <text className="rl-svg-text" x="74" y="111" textAnchor="middle">Analyzed</text>
                      <text className="rl-svg-text" x="74" y="132" textAnchor="middle">COBOL estate</text>
                      <path className="rl-svg-line" d="M140 115 C210 115 210 38 256 38" />
                      <path className="rl-svg-line" d="M140 115 H256" />
                      <path className="rl-svg-line" d="M140 115 C210 115 210 192 256 192" />
                      <rect className="rl-svg-box rl-forkbox" style={i(0)} x="256" y="14" width="176" height="48" rx="4" /><text className="rl-svg-text" x="344" y="44" textAnchor="middle">Upgrade COBOL</text>
                      <rect className="rl-svg-box rl-forkbox" style={i(1)} x="256" y="91" width="176" height="48" rx="4" /><text className="rl-svg-text" x="344" y="121" textAnchor="middle">Refactor COBOL</text>
                      <rect className="rl-svg-box rl-forkbox" style={i(2)} x="256" y="168" width="176" height="48" rx="4" /><text className="rl-svg-text" x="344" y="198" textAnchor="middle">Java, C++ and more</text>
                      <Dot dur="5s" begin="0s" motion={FORK} fade={FADE_FORK} path="M140 115 C210 115 210 38 256 38" />
                      <Dot dur="5s" begin="0s" motion={FORK} fade={FADE_FORK} path="M140 115 H256" />
                      <Dot dur="5s" begin="0s" motion={FORK} fade={FADE_FORK} path="M140 115 C210 115 210 192 256 192" />
                    </svg>
                    <figcaption>Illustrative: modernization paths RecodeIT helps you plan.</figcaption>
                  </LiveVisual>
                </div>
              </div>

              <div className="row rl-also">
                <p className="rl-also-label col-12">Also in the platform</p>
                <div className="col-md-6">
                  <h3 className="rl-h3">Find performance improvement opportunities</h3>
                  <p>Analyze job logs, CPU usage and database calls. Reports and machine learning help you spot trends and recurring issues.</p>
                </div>
                <div className="col-md-6">
                  <h3 className="rl-h3">Support your developers and connect your data</h3>
                  <p>Work in an integrated code workbench with inline debugging, code explanations and AI-assisted recommendations. Build ETL pipelines for mainframe databases and data lakes.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 5. HOW IT WORKS ============ */}
          <HowItWorks
            title={<>From source code to <em>modernization plan</em> in one guided workspace</>}
            steps={[
              { title: 'Upload your source once', text: 'RecodeIT validates your COBOL, JCL, copybooks and data assets so they are ready for analysis.' },
              { title: 'Analyze and map', text: 'Browse a navigable inventory. See which programs read and write DB2 and VSAM data, and open interactive architecture graphs.' },
              { title: 'Explain and document', text: 'AI-assisted, plain-language explanations of cryptic source. Business rules, data flows and specs are extracted for review.' },
              { title: 'Decide and modernize', text: 'Visualize domains and clusters before you reshape anything. Then upgrade and refactor your COBOL, or modernize to Java.' },
            ]}
            tags={['Step 1 · Upload', 'Step 2 · Analyze and map', 'Step 3 · Explain and document', 'Step 4 · Decide and modernize']}
            scenes={SCENES}
          />

          {/* ============ 6. WHY RECODEIT ============ */}
          <section className="rl-section" id="rl-why" aria-labelledby="rl-why-title">
            <div className="container lu-container rl-wrap">
              <div className="row align-items-start rl-why-grid">
                <div className="col-lg-5">
                  <h2 className="rl-h2" id="rl-why-title">AI mainframe modernization with <em>your team in control</em></h2>
                  <p className="rl-lead">Modernization tooling tends to solve one slice of the problem. RecodeIT is one portfolio-aware platform that architects and executives can both read.</p>
                </div>
                <dl className="rl-defs col-lg-7">
                  <div><dt>Clarity before you commit to change</dt><dd>Visualize domains and clusters before you reshape anything, so risk is visible up front.</dd></div>
                  <div><dt>The estate, not one file at a time</dt><dd>Upload source once, then inventory, map, explain, decompose and extract business logic across the portfolio.</dd></div>
                  <div><dt>One picture for architects and executives</dt><dd>Executives and architects see the same scope and risk as developers, and an executive KPI dashboard summarizes the portfolio.</dd></div>
                  <div><dt>AI with your data protected</dt><dd>Analysis is deterministic and built on code, logs and measurable data. File masking removes sensitive company information before AI processing, and your people review the results.</dd></div>
                </dl>
              </div>

              <div className="rl-usecase" id="rl-usecase">
                <div className="row rl-usecase-row">
                  <div className="col-12 col-xl-4">
                    <h3>Example use case</h3>
                    <p className="rl-h3">Preserve COBOL. Modernize the codebase.</p>
                  </div>
                  <div className="col-12 col-sm-6 col-xl-4">
                    <h3>The situation</h3>
                    <p>A global life sciences organization ran decades of COBOL against DB2 and VSAM on an unsupported compiler release. The upgrade was mandatory, and nobody could say with confidence what it would break.</p>
                    <h3 style={{ marginTop: '20px' }}>What RecodeIT did</h3>
                    <p>The team uploaded source once, inventoried the estate, mapped programs to DB2 and VSAM, explained the source in bulk, extracted business logic and generated deployable COBOL for a supported release.</p>
                  </div>
                  <div className="col-12 col-sm-6 col-xl-4">
                    <h3>The outcome</h3>
                    <ul>
                      <li><Use id="rl-i-check" /><span>Risk was visible before anything changed.</span></li>
                      <li><Use id="rl-i-check" /><span>Leadership and engineering worked from the same picture.</span></li>
                      <li><Use id="rl-i-check" /><span>Proven business logic was kept, not rebuilt.</span></li>
                      <li><Use id="rl-i-check" /><span>The codebase moved to a supported compiler without a rewrite.</span></li>
                    </ul>
                  </div>
                  <div className="rl-usecase-cta col-12">
                    <p>Planning a COBOL upgrade or modernization?</p>
                    <BookButton className="rl-btn" {...CTA} where="usecase">See RecodeIT in Action <Use id="rl-i-arrow" /></BookButton>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============ 7. FAQ (answers objections right before the form) ============ */}
          <section className="rl-section rl-band" id="rl-faq" aria-labelledby="rl-faq-title">
            <div className="container lu-container rl-wrap">
              <div className="rl-head rl-center">
                <h2 className="rl-h2" id="rl-faq-title">Questions about COBOL modernization with <em>RecodeIT</em></h2>
              </div>
              <div className="rl-faq d-flex flex-column">
                <details open>
                  <summary>What is RecodeIT?<Use id="rl-i-chev" /></summary>
                  <p className="rl-ans">RecodeIT helps teams analyze legacy COBOL applications, understand dependencies, identify performance issues and plan improvements.</p>
                </details>
                <details>
                  <summary>Can RecodeIT help me reverse engineer COBOL?<Use id="rl-i-chev" /></summary>
                  <p className="rl-ans">Yes. It explains cryptic source in plain language, applied across many files at once. It also extracts business rules, data flows and specs grounded in your real source, so your team can review them.</p>
                </details>
                <details>
                  <summary>Does RecodeIT support COBOL to Java?<Use id="rl-i-chev" /></summary>
                  <p className="rl-ans">RecodeIT helps teams analyze existing COBOL applications and plan upgrades, refactoring and language conversion to fit their business needs.</p>
                </details>
                <details>
                  <summary>Can it map DB2 and VSAM data?<Use id="rl-i-chev" /></summary>
                  <p className="rl-ans">Yes. RecodeIT maps programs to DB2 and VSAM data, shows reads, writes and usage patterns, and lets you explore dependencies in interactive graphs.</p>
                </details>
                <details>
                  <summary>How does RecodeIT use AI, and how does it protect my data?<Use id="rl-i-chev" /></summary>
                  <p className="rl-ans">Analysis is deterministic and grounded in your code, logs and measurable data. AI supports explanations and recommendations, and your team stays in the loop. File masking removes sensitive company information before AI processing, and RecodeIT is designed to prevent raw company data from being sent to AI.</p>
                </details>
                <details>
                  <summary>What happens after I submit the form?<Use id="rl-i-chev" /></summary>
                  <p className="rl-ans">Our team follows up to learn about your applications and show you how RecodeIT works.</p>
                </details>
              </div>
            </div>
          </section>

          {/* ============ 8. CONVERSION + LEAD FORM ============ */}
          <section className="rl-section" id="rl-contact" aria-labelledby="rl-final-title">
            <div className="container lu-container rl-wrap">
              <div className="row align-items-center rl-final">
                <div className="col-lg-6">
                  <h2 className="rl-h2" id="rl-final-title">See how RecodeIT fits <em>your modernization project</em></h2>
                  <p className="rl-lead">Understand, document and modernize your COBOL and mainframe applications with RecodeIT. Tell us where to reach you.</p>
                  <ol className="rl-next d-flex flex-column" aria-label="What happens next">
                    <li><b aria-hidden="true">1</b><span>You share your contact details.</span></li>
                    <li><b aria-hidden="true">2</b><span>Our team follows up to learn about your applications.</span></li>
                    <li><b aria-hidden="true">3</b><span>We show you how RecodeIT works on your modernization challenge.</span></li>
                  </ol>
                </div>

                <div className="col-lg-6">
                  <div className="rl-form-card" id="rl-form-card" data-rl-form-card="">
                    <div className="rl-intro">
                      <h3 id="rl-form-title">Discuss Your Modernization Project</h3>
                      <p className="rl-sub">Tell us about your project and we will be in touch.</p>
                    </div>
                    <div id="rl-hs-form" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="rl-footer">
          <div className="container lu-container rl-wrap">
            <img src="/Images/Scout-footer.webp" alt="Scout" width={378} height={125} />
            <p>RecodeIT is a Scout solution for legacy application modernization.</p>
            <p>&copy; 2026 Scout. All rights reserved.</p>
          </div>
        </footer>

        {/* Mobile sticky action: appears after the hero, hides while the form is on screen */}
        <StickyCta p="rl" hero="rl-top" card="rl-form-card">
          <BookButton className="rl-btn rl-btn-block" {...CTA} where="sticky">Discuss Your Modernization Project <Use id="rl-i-arrow" /></BookButton>
        </StickyCta>
      </div>

      <LeadForm target="rl-hs-form" events={{ start: 'recodeit_form_start', submit: 'recodeit_demo_submit' }} />
      <SiteScripts scripts={SCRIPTS.campaign} />
    </>
  );
}
