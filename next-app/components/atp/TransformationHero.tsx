import './transformation-hero.css';
import type { CSSProperties, ReactNode } from 'react';
import { BookDemoButton } from '../ds/BookDemo';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';
import { Globe, Waves } from './HeroCanvases';

const POINTS = [['Discover AI opportunities', 'ranked by ROI'], ['Build and govern', 'intelligent agents'], ['Optimize operations', 'with AI']];
const v = (o: Record<string, string | number>) => o as CSSProperties;

/* The scene is drawn on a 792 x 580 sheet; every layer uses the same measures. */
const BOX = '0 0 792 580';
/** Lines between the globe and the four objects, each with the spots that glow on it. */
const WIRES: [string, [number, number][]][] = [
  ['M360 160C345 125 300 110 260 115', [[342, 138], [284, 113]]],
  ['M270 278C210 262 150 250 137 213', [[213, 263], [156, 239]]],
  ['M504 184C512 150 535 128 568 129', [[527, 143]]],
  ['M545 278C590 265 635 255 645 220', [[604, 254]]],
  ['M536 324C570 334 596 338 618 346', [[604, 341]]],
  ['M335 468C270 505 220 500 190 457', [[244, 491]]],
  ['M505 468C545 495 590 525 640 512', [[556, 499], [602, 516]]],
];
const BARS = [[22, 26], [44, 38], [73, 53], [96, 64], [119, 76]];
const GEAR = Array.from({ length: 40 }, (_, i) => {
  const a = ((i + 0.5) / 40) * Math.PI * 2, r = i % 4 < 2 ? 37 : 29.5;
  return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
}).join('') + 'Z';

/** A glass plate: its shadowed edge, its face, and a soft outline. */
const Plate = ({ d, edge }: { d: string; edge: [number, number] }) => (
  <>
    <path className="tf-edge" d={d} transform={`translate(${edge[0]} ${edge[1]})`} />
    <path className="tf-aura" d={d} /><path className="tf-face" d={d} />
  </>
);
/** Tiers of the stand, from the floor up: middle y, half width, half height, depth. */
const TIERS = [[418, 204, 48, 22], [404, 178, 41, 13], [393, 146, 33, 6]];

function Scene() {
  return (
    <PlayInView className="tf-scene">
      <svg viewBox={BOX} fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="tf-face" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1488d8" stopOpacity="0.62" /><stop offset="0.5" stopColor="#07327c" stopOpacity="0.88" /><stop offset="1" stopColor="#0a57b5" stopOpacity="0.8" /></linearGradient>
          <linearGradient id="tf-solid" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#8df1ff" /><stop offset="1" stopColor="#1583ea" /></linearGradient>
          <linearGradient id="tf-side" x1="0" x2="1"><stop stopColor="#0b3f97" /><stop offset="0.22" stopColor="#2499ea" /><stop offset="0.5" stopColor="#0a3fa3" /><stop offset="0.82" stopColor="#1c86dd" /><stop offset="1" stopColor="#083078" /></linearGradient>
          <linearGradient id="tf-top" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#072a68" /><stop offset="1" stopColor="#1161c4" /></linearGradient>
          <radialGradient id="tf-pool"><stop stopColor="#38d5f5" stopOpacity="0.6" /><stop offset="1" stopColor="#38d5f5" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx="404" cy="452" rx="330" ry="88" fill="url(#tf-pool)" opacity="0.42" />
        <path className="tf-floor" d="M6 478C60 510 220 540 404 540S730 520 768 494" />
        {TIERS.map(([y, rx, ry, d]) => (
          <g key={y}>
            <path d={`M${404 - rx} ${y}v${d}a${rx} ${ry} 0 0 0 ${rx * 2} 0v${-d}`} fill="url(#tf-side)" stroke="#2bb3f0" strokeOpacity="0.7" />
            <ellipse cx="404" cy={y} rx={rx} ry={ry} fill="url(#tf-top)" stroke="#5fdcff" strokeOpacity="0.85" />
          </g>
        ))}
        <ellipse className="tf-ring-glow" cx="404" cy="392" rx="132" ry="28" /><ellipse className="tf-ring" cx="404" cy="392" rx="132" ry="28" />
        {WIRES.map(([d, spots], i) => (
          <g key={d} style={v({ '--i': i })}>
            <path className="tf-wire-glow" d={d} /><path className="tf-wire" d={d} /><path className="tf-spark" d={d} pathLength={100} />
            {spots.map(([x, y]) => <g key={x}><circle className="tf-spot-glow" cx={x} cy={y} r="11" fill="url(#tf-pool)" /><circle cx={x} cy={y} r="3.6" fill="#d8faff" /></g>)}
          </g>
        ))}
        <path className="tf-orbit" transform="rotate(-12 392 290)" d="M180 290A212 52 0 0 1 604 290" />
        <path className="tf-orbit" transform="rotate(-33 398 262)" d="M240 262A158 32 0 0 1 556 262" />
      </svg>
      <Globe />
      <svg viewBox={BOX} fill="none" aria-hidden="true">
        {([['rotate(-12 392 290)', 'M180 290A212 52 0 0 0 604 290', 0], ['rotate(-33 398 262)', 'M240 262A158 32 0 0 0 556 262', 1]] as const).map(([turn, d, i]) => (
          <g key={turn} transform={turn} style={v({ '--i': i })}><path className="tf-wire-glow" d={d} /><path className="tf-orbit tf-orbit-front" d={d} /><path className="tf-spark tf-spark-orbit" d={d} pathLength={100} /></g>
        ))}
      </svg>

      <div className="tf-item" style={v({ '--i': 0 })}>
        <svg viewBox={BOX} fill="none" aria-hidden="true">
          <Plate d="M34 213L262 187Q272 186 272 191T264 197L42 223Q32 224 32 219T34 213Z" edge={[0, 6]} />
          <Plate d="M53 87L248 65Q258 64 258 74V173Q258 183 248 184L53 206Q43 207 43 197V98Q43 88 53 87Z" edge={[-5, 4]} />
          <g transform="matrix(1 -.112 0 1 43 88)">
            {BARS.map(([x, h], i) => <rect key={x} className="tf-bar" style={v({ '--i': i })} x={x} y={106 - h} width="15" height={h} rx="2" fill="url(#tf-solid)" />)}
            <path className="tf-trend" pathLength={100} d="M29 64L46 52L58 52L80 36L102 36L124 20" /><path className="tf-trend-tip" d="M116 19.5L126 18.5L123 28" />
            <circle cx="177" cy="54" r="19" stroke="#1777d8" strokeWidth="11" /><circle className="tf-donut" cx="177" cy="54" r="19" stroke="#62e4fb" strokeWidth="11" pathLength={100} transform="rotate(-90 177 54)" />
            <path d="M157 92h40M157 100h26" stroke="#7de9ff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
        <span className="tf-tag" style={v({ '--x': '20.5%', '--y': '7.4%' })}><i />AI Insights</span>
      </div>

      <div className="tf-item" style={v({ '--i': 1 })}>
        <svg viewBox={BOX} fill="none" aria-hidden="true">
          <Plate d="M560 188L740 224Q746 227 744 231T736 234L560 199Q555 196 556 192T560 188Z" edge={[0, 6]} />
          <Plate d="M578 85.5L725 106.5Q735 108 735 118V209Q735 219 725 217L578 190Q568 188 568 178V94Q568 84 578 85.5Z" edge={[5, 4]} />
          <g transform="matrix(1 .15 0 1 568 84)">
            <path className="tf-flow" d="M78 34V68M36 68V54Q36 48 42 48H116Q122 48 122 54V68" /><path className="tf-spark" pathLength={100} d="M78 34V48H42Q36 48 36 54V68" /><path className="tf-spark" pathLength={100} style={v({ '--i': 3 })} d="M78 34V48H116Q122 48 122 54V68" />
            {[[62, 13], [20, 64], [62, 64], [106, 64]].map(([x, y], i) => <rect key={x + y} className="tf-node" style={v({ '--i': i })} x={x} y={y} width="33" height="22" rx="4" fill="url(#tf-solid)" />)}
          </g>
        </svg>
        <span className="tf-tag" style={v({ '--x': '80%', '--y': '11.5%' })}><i />Automated Workflows</span>
      </div>

      <div className="tf-item" style={v({ '--i': 2 })}>
        <svg viewBox={BOX} fill="none" aria-hidden="true">
          <Plate d="M16 422L66 404Q72 402 78 403L204 434Q214 437 206 441L108 460Q100 461 93 459L16 432Q6 427 16 422Z" edge={[0, 8]} />
          {[402, 382, 362, 342, 322].map((y) => <g key={y}><path d={`M53 ${y}v17a39 10 0 0 0 78 0v-17`} fill="url(#tf-side)" stroke="#48cdf8" strokeOpacity="0.8" /><ellipse cx="92" cy={y} rx="39" ry="10" fill="url(#tf-top)" stroke="#7de9ff" /></g>)}
          <g transform="translate(150 396)"><g transform="translate(3.5 3)"><path className="tf-gear" d={GEAR} fill="#062a63" stroke="#1b7ed6" /></g><g className="tf-gear"><path d={GEAR} fill="#1163c6" stroke="#6fe3ff" strokeWidth="1.5" strokeLinejoin="round" /></g><circle r="14" fill="#06245a" stroke="#62e4fb" strokeWidth="4" /></g>
        </svg>
        <span className="tf-tag" style={v({ '--x': '13%', '--y': '84.5%' })}>Enterprise Ready</span>
      </div>

      <div className="tf-item" style={v({ '--i': 3 })}>
        <svg viewBox={BOX} fill="none" aria-hidden="true">
          <Plate d="M598 460L640 447Q648 445 656 446L752 465Q761 468 752 472L704 483Q697 484 690 483L598 468Q588 464 598 460Z" edge={[0, 7]} />
          <Plate d="M672 334C688 348 710 354 726 355Q734 356 734 364V446Q734 455 726 456Q672 470 618 452Q610 449 610 441V360Q610 352 618 351C638 350 658 346 672 334Z" edge={[4, 4]} />
          <path d="M672 364C684 374 696 378 706 379V404C706 424 692 440 672 449C652 440 638 424 638 404V379C648 378 660 374 672 364Z" fill="#0b4bb0" fillOpacity="0.7" stroke="#6fe8ff" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M663 402V394a9 9 0 0 1 18 0v8" stroke="#8df1ff" strokeWidth="4" /><rect x="656" y="401" width="32" height="25" rx="4" fill="url(#tf-solid)" /><path d="M672 410v7" stroke="#06327e" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
        <span className="tf-tag" style={v({ '--x': '84%', '--y': '86.5%' })}>Secure &amp; Governed</span>
      </div>
    </PlayInView>
  );
}

/** Agentic Transformation Platform, first section. `children` is the "Trusted and certified" strip. */
export default function TransformationHero({ children }: { children: ReactNode }) {
  return (
    <section className="tf" id="main-content">
      <Waves />
      <div className="sc-wrap">
        <div className="tf-grid">
          <div className="tf-copy">
            <div className="tf-badge"><i aria-hidden="true" /><h1>Agentic Transformation Platform</h1></div>
            <h2>AI Transformation Starts <br />with <span>the Right Opportunity.</span></h2>
            <p className="tf-text">Your AI transformation starts with finding the right opportunity. Scout helps organizations discover where AI will create the greatest impact, build trusted AI agents, and govern them with confidence — all from one agentic platform.</p>
            <ul className="tf-points">{POINTS.map(([a, b]) => <li key={a}><span aria-hidden="true"><Icon name="check" /></span><p>{a} <br />{b}</p></li>)}</ul>
            <div className="tf-cta">
              <BookDemoButton type="button" className="tf-act tf-act-main sc-hero-demo" title="Book a Free Assessment">Book a Free Assessment<Icon name="arrow" /></BookDemoButton>
              <button type="button" className="tf-act tf-act-ghost" title="Start your 7-Day Free Trial" data-bs-toggle="modal" data-bs-target="#scrollableModal">Explore the Platform</button>
            </div>
          </div>
          <Scene />
        </div>
        {children}
      </div>
    </section>
  );
}
