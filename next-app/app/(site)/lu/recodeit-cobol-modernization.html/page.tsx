import type { Metadata, Viewport } from 'next';
// RecodeIT Google Ads landing page (/lu/recodeit-cobol-modernization.html). The header, hero, lead form and footer are in
// components/lu/ProductAdPage, shared with the other product campaign pages; styles of its own sections: recodeit-ad.css.
import '@/components/recodeit/recodeit-hero.css';
import '@/components/lu/recodeit-ad.css';
import Lifecycle, { type LifecycleStep } from '@/components/agent-studio/Lifecycle';
import Icon from '@/components/ds/Icon';
import { BookButton } from '@/components/lu/CtaButtons';
import HowItWorks from '@/components/lu/HowItWorks';
import { i } from '@/components/lu/icons';
import LiveVisual from '@/components/lu/LiveVisual';
import ProductAdPage from '@/components/lu/ProductAdPage';
import { HiddenArt, LockedArt, LooseArt, MissingArt } from '@/components/lu/RecodeArt';
import RecodeItHeroVisual from '@/components/recodeit/RecodeItHeroVisual';
import FaqSection from '@/components/sections/FaqSection';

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

const PROBLEMS: LifecycleStep[] = [
  { title: 'No current inventory', text: 'Programs, copybooks, JCL and data assets are spread across the estate, with no complete list to plan from.', Art: LooseArt },
  { title: 'Hidden dependencies', text: 'DB2 and VSAM connections are undocumented, so the impact of a change is a guess.', Art: HiddenArt },
  { title: 'Business rules locked in source', text: 'The logic lives only in code that a few developers can read.', Art: LockedArt },
  { title: 'Documentation that no longer exists', text: 'New team members and stakeholders have nothing to learn from.', Art: MissingArt },
];

const REASONS = [
  ['Clarity before you commit to change', 'Visualize domains and clusters before you reshape anything, so risk is visible up front.'],
  ['The estate, not one file at a time', 'Upload source once, then inventory, map, explain, decompose and extract business logic across the portfolio.'],
  ['One picture for architects and executives', 'Executives and architects see the same scope and risk as developers, and an executive KPI dashboard summarizes the portfolio.'],
  ['AI with your data protected', 'Analysis is deterministic and built on code, logs and measurable data. File masking removes sensitive company information before AI processing, and your people review the results.'],
];

const OUTCOME = [
  'Risk was visible before anything changed.',
  'Leadership and engineering worked from the same picture.',
  'Proven business logic was kept, not rebuilt.',
  'The codebase moved to a supported compiler without a rewrite.',
];

const FAQS = [
  { question: 'What is RecodeIT?', answer: 'RecodeIT helps teams analyze legacy COBOL applications, understand dependencies, identify performance issues and plan improvements.' },
  { question: 'Can RecodeIT help me reverse engineer COBOL?', answer: 'Yes. It explains cryptic source in plain language, applied across many files at once. It also extracts business rules, data flows and specs grounded in your real source, so your team can review them.' },
  { question: 'Does RecodeIT support COBOL to Java?', answer: 'RecodeIT helps teams analyze existing COBOL applications and plan upgrades, refactoring and language conversion to fit their business needs.' },
  { question: 'Can it map DB2 and VSAM data?', answer: 'Yes. RecodeIT maps programs to DB2 and VSAM data, shows reads, writes and usage patterns, and lets you explore dependencies in interactive graphs.' },
  { question: 'How does RecodeIT use AI, and how does it protect my data?', answer: 'Analysis is deterministic and grounded in your code, logs and measurable data. AI supports explanations and recommendations, and your team stays in the loop. File masking removes sensitive company information before AI processing, and RecodeIT is designed to prevent raw company data from being sent to AI.' },
  { question: 'What happens after I submit the form?', answer: 'Our team follows up to learn about your applications and show you how RecodeIT works.' },
];

/** One animated dot of the capability diagrams (SVG SMIL, run by LiveVisual only while on screen). */
function Dot({ path, dur, begin, motion, fade }: {
  path: string;
  dur: string;
  begin: string;
  motion?: { keyPoints: string; keyTimes: string };
  fade: { values: string; keyTimes: string };
}) {
  return (
    <circle className="rl-dot" r="4" fill="#a6effc" opacity="0">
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
      <g className="rl-row" style={i(n)}><rect className="rl-svg-box" x="20" y={y} width="440" height="54" rx="4" /><path className="rl-svg-file" transform={`translate(38 ${y + 15})`} d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6" /><text className="rl-svg-t" x="76" y={y + 33}>{label}</text><text className="rl-svg-m" x="402" y={y + 32} textAnchor="end">Validated</text></g>
      <g className="rl-tick rl-pop" style={i(n)}><circle className="rl-svg-hi" cx="432" cy={y + 27} r="11" /><path d={`M427 ${y + 27} l4 4 l7 -8`} fill="none" stroke="#38d5f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g>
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
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(5, { stroke: '#38d5f5' })} d="M190 110 C265.0 110 265.0 117 340 117" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(6, { stroke: '#38d5f5' })} d="M190 200 C265.0 200 265.0 127 340 127" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(7, { stroke: '#38d5f5' })} d="M190 200 C265.0 200 265.0 243 340 243" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(8, { stroke: '#38d5f5' })} d="M190 280 C265.0 280 265.0 262 340 262" />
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
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(0, { stroke: '#38d5f5' })} d="M90 140 C90 180 90 170 90 214" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(1, { stroke: '#38d5f5' })} d="M240 140 C240 180 240 170 240 214" />
      <path className="rl-svg-edge rl-edge" pathLength="1" style={i(2, { stroke: '#38d5f5' })} d="M390 140 C390 180 390 170 390 214" />
      <g className="rl-chip" style={i(0)}><rect className="rl-svg-box" x="20" y="214" width="140" height="42" rx="4" /><text className="rl-svg-t15" style={{ fontSize: '14px' }} x="90.0" y="240" textAnchor="middle">Upgrade COBOL</text></g><g className="rl-chip" style={i(1)}><rect className="rl-svg-box" x="170" y="214" width="140" height="42" rx="4" /><text className="rl-svg-t15" style={{ fontSize: '14px' }} x="240.0" y="240" textAnchor="middle">Refactor COBOL</text></g><g className="rl-chip" style={i(2)}><rect className="rl-svg-box" x="320" y="214" width="140" height="42" rx="4" /><text className="rl-svg-t15" style={{ fontSize: '14px' }} x="390.0" y="240" textAnchor="middle">Java, C++ and more</text></g>
      <text className="rl-svg-m rl-late" x="240" y="316" textAnchor="middle">Domains and clusters first. Then you choose the path.</text>
    </g>
  </>
);

export default function Page() {
  return (
    <ProductAdPage
      ids="rl"
      className="rcd"
      book={CTA}
      links={[
        { href: '#rl-how', label: 'How it works' },
        { href: '#rl-usecase', label: 'Use case' },
        { href: '#rl-faq', label: 'FAQ' },
      ]}
      action="Explore RecodeIT"
      hero={{
        eyebrow: 'RecodeIT · AI-guided legacy application modernization',
        title: 'COBOL Modernization Software',
        accent: 'That Shows You What Your Code Does',
        lead: 'Analyze, document and map your legacy COBOL and mainframe applications, then plan upgrades, refactoring or modernization to Java, with your team in the loop.',
        points: [
          'Works from your COBOL, JCL, copybooks and data assets',
          'Maps programs to the DB2 and VSAM data they use',
          'Designed to prevent raw company data from being sent to AI',
        ],
        action: 'Discuss Your Modernization Project',
        art: <div className="rch"><RecodeItHeroVisual /></div>,
      }}
      contact={{
        title: <>See how RecodeIT fits <span>your modernization project</span></>,
        lead: 'Understand, document and modernize your COBOL and mainframe applications with RecodeIT. Tell us where to reach you.',
        steps: ['You share your contact details.', 'Our team follows up to learn about your applications.', 'We show you how RecodeIT works on your modernization challenge.'],
        formTitle: 'Discuss Your Modernization Project',
      }}
      footer="RecodeIT is a Scout solution for legacy application modernization."
      formEvents={{ start: 'recodeit_form_start', submit: 'recodeit_demo_submit' }}
    >
      {/* The code inside the hero drawing */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&display=swap" />

      <Lifecycle
        id="rl-challenge"
        titleId="rl-challenge-title"
        eyebrow={null}
        title={<>Legacy application modernization is risky when you <span>can&apos;t see inside the code</span></>}
        lead="Your COBOL applications run core processes. The people who wrote them may be long gone, and nobody can say with confidence what a change will break."
        steps={PROBLEMS}
      >
        <div className="awf-bridge" data-reveal="">
          <strong>A full rewrite costs too much and carries too much risk for most teams.</strong>
          <p>RecodeIT gives you the full picture first, so you can choose your next step on evidence.</p>
        </div>
      </Lifecycle>

      <section className="rcd-cap" id="rl-capabilities" aria-labelledby="rl-cap-title">
        <div className="sc-wrap">
          <h2 id="rl-cap-title">A COBOL code analysis tool built for <em>modernization decisions</em></h2>
          <div className="rcd-row">
            <div data-reveal="">
              <h3 className="form-heading">Reverse engineer COBOL without reading every line</h3>
              <p>Explore code, application structures and database interactions. Plain-language explanations of cryptic source, applied in bulk, help your team reverse engineer COBOL logic without going file by file.</p>
              <p>Map programs to DB2 and VSAM data and see reads, writes and usage patterns in interactive architecture graphs.</p>
              <p className="rcd-matters"><b>Why it matters</b>Your team can see what a change touches before making it.</p>
            </div>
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
          <div className="rcd-row">
            <div data-reveal="">
              <h3 className="form-heading">Legacy code documentation, generated for you</h3>
              <p>Business rules, data flows and specs come out structured and reviewable, grounded in your real source. Export them for documentation, review and downstream use.</p>
              <p className="rcd-matters"><b>Why it matters</b>New team members and stakeholders get something to learn from.</p>
            </div>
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
          <div className="rcd-row">
            <div data-reveal="">
              <h3 className="form-heading">Upgrade, refactor or move to Java. You choose.</h3>
              <p>Upgrade and refactor existing COBOL, or modernize to Java, C++ and more. See candidate domains and clusters before you reshape the system, so the path you pick fits your business needs.</p>
              <p className="rcd-matters"><b>Why it matters</b>You evaluate your COBOL to Java options on evidence, not guesswork.</p>
            </div>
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
          <div className="rcd-also">
            <p>Also in the platform</p>
            <div>
              <h3>Find performance improvement opportunities</h3>
              <p>Analyze job logs, CPU usage and database calls. Reports and machine learning help you spot trends and recurring issues.</p>
            </div>
            <div>
              <h3>Support your developers and connect your data</h3>
              <p>Work in an integrated code workbench with inline debugging, code explanations and AI-assisted recommendations. Build ETL pipelines for mainframe databases and data lakes.</p>
            </div>
          </div>
        </div>
      </section>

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
      
      <section className="rcd-why" id="rl-why" aria-labelledby="rl-why-title">
        <div className="sc-wrap">
          <div className="rcd-why-top">
            <div>
              <h2 id="rl-why-title">AI mainframe modernization with <em>your team in control</em></h2>
              <p>Modernization tooling tends to solve one slice of the problem. RecodeIT is one portfolio-aware platform that architects and executives can both read.</p>
            </div>
            <dl>{REASONS.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          </div>

          <div className="rcd-case" id="rl-usecase" data-reveal="">
            <div className="rcd-case-top">
              <p>Example use case</p>
              <h3 className="form-heading">Preserve COBOL. Modernize the codebase.</h3>
            </div>
            <div className="rcd-case-parts">
              <div>
                <h4>The situation</h4>
                <p>A global life sciences organization ran decades of COBOL against DB2 and VSAM on an unsupported compiler release. The upgrade was mandatory, and nobody could say with confidence what it would break.</p>
              </div>
              <div>
                <h4>What RecodeIT did</h4>
                <p>The team uploaded source once, inventoried the estate, mapped programs to DB2 and VSAM, explained the source in bulk, extracted business logic and generated deployable COBOL for a supported release.</p>
              </div>
              <div>
                <h4>The outcome</h4>
                <ul>{OUTCOME.map((line) => <li key={line}><Icon name="check" />{line}</li>)}</ul>
              </div>
            </div>
            <div className="rcd-case-end">
              <p>Planning a COBOL upgrade or modernization?</p>
              <BookButton className="btn ags-btn-primary" {...CTA} where="usecase">See RecodeIT in Action<Icon name="arrow" /></BookButton>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        id="rl-faq"
        title="Questions about COBOL modernization with RecodeIT"
        items={FAQS}
        action={<BookButton className="fsplit-more" {...CTA} where="faq">Talk to an Expert<Icon name="arrow" /></BookButton>}
      />
    </ProductAdPage>
  );
}
