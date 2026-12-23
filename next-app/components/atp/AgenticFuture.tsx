import './agentic-future.css';
import type { CSSProperties, ReactNode } from 'react';
import { BookDemoButton } from '../ds/BookDemo';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

/** The four round signs: where each stands, its size, and the line that joins it to the AI ball. */
const SIGNS: { at: [number, number]; r: number; link: string; icon: ReactNode }[] = [
  { at: [434, 112], r: 46, link: 'M435 189V159', icon: <><path d="M0-25C6-19 14-17 21-17V-1C21 12 12 21 0 25C-12 21-21 12-21-1V-17C-14-17-6-19 0-25Z" /><path d="M-8 1l6 6L9-5" /></> },
  { at: [701, 207], r: 43, link: 'M516 260L660 218', icon: <g fill="url(#afc-ice)" stroke="none"><rect x="-21" y="1" width="11" height="17" rx="2" /><rect x="-6.5" y="-9" width="11" height="27" rx="2" /><rect x="8" y="-20" width="11" height="38" rx="2" /></g> },
  { at: [339, 445], r: 52, link: 'M404 343L367 401', icon: <><path d="M17 1V-21Q17-25 13-25H-17Q-21-25-21-21V18Q-21 22-17 22H1M-12-13H8M-12-4H8M-12 6H-3" /><circle cx="12" cy="13" r="8" /><path d="M18 19l6 6" /></> },
  { at: [193, 230], r: 45, link: 'M357 261L238 236', icon: <><rect x="-7.5" y="-24" width="15" height="12" rx="2.5" /><path d="M0-12V7M-19 7V1Q-19-2-16-2H16Q19-2 19 1V7" /><rect x="-25" y="7" width="12" height="12" rx="2.5" /><rect x="-6" y="7" width="12" height="12" rx="2.5" /><rect x="13" y="7" width="12" height="12" rx="2.5" /></> },
];
const TREND = [[33, 121], [60, 96], [87, 110], [105, 96], [134, 102], [172, 69]];
const trend = `M${TREND.map((p) => p.join(' ')).join('L')}`;

/** An orbit with small lights on it; the lights travel round (`turn` seconds for one round). */
const Orbit = ({ rx, ry, at, tilt, turn, lights }: { rx: number; ry: number; at: string; tilt: number; turn: number; lights: number[] }) => (
  <g transform={`translate(${at}) rotate(${tilt})`}>
    <ellipse rx={rx} ry={ry} stroke="url(#afc-orbit)" strokeWidth="1.8" />
    {lights.map((from) => <ellipse key={from} className="afc-light" style={{ '--from': -from, '--turn': `${turn}s` } as CSSProperties} rx={rx} ry={ry} pathLength={100} />)}
  </g>
);

/** Decorative scene: the AI ball, its four signs, slow orbits and a small results screen. */
const Scene = () => (
  <svg className="afc-scene" viewBox="14 48 830 480" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="afc-orbit" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#38d5f5" stopOpacity="0.75" /><stop offset="0.5" stopColor="#38b6e0" stopOpacity="0.16" /><stop offset="1" stopColor="#38d5f5" stopOpacity="0.6" /></linearGradient>
      <linearGradient id="afc-ice" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c9fbff" /><stop offset="1" stopColor="#4fdcf5" /></linearGradient>
      <radialGradient id="afc-ball"><stop stopColor="#02467e" /><stop offset="0.62" stopColor="#04609c" /><stop offset="0.84" stopColor="#0f94cf" /><stop offset="1" stopColor="#5fe6ff" /></radialGradient>
      <radialGradient id="afc-halo"><stop offset="0.42" stopColor="#1fb4f0" stopOpacity="0.75" /><stop offset="0.6" stopColor="#1fa5e0" stopOpacity="0.26" /><stop offset="1" stopColor="#1fa5e0" stopOpacity="0" /></radialGradient>
      <radialGradient id="afc-disc"><stop stopColor="#04304a" stopOpacity="0.96" /><stop offset="0.78" stopColor="#053a57" stopOpacity="0.94" /><stop offset="1" stopColor="#0f7ea3" stopOpacity="0.9" /></radialGradient>
      <linearGradient id="afc-screen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#0c7f9f" stopOpacity="0.92" /><stop offset="0.5" stopColor="#064a69" stopOpacity="0.92" /><stop offset="1" stopColor="#05405e" stopOpacity="0.92" /></linearGradient>
      <linearGradient id="afc-under" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#38d5f5" stopOpacity="0.5" /><stop offset="1" stopColor="#38d5f5" stopOpacity="0" /></linearGradient>
    </defs>
    <Orbit rx={389} ry={136} at="413 238" tilt={-6.6} turn={46} lights={[8, 40, 71, 93]} />
    <Orbit rx={300} ry={118} at="384 270" tilt={-27} turn={38} lights={[34, 57]} />
    <Orbit rx={256} ry={46} at="426 250" tilt={-27} turn={30} lights={[2, 52]} />
    <ellipse cx="436" cy="276" rx="126" ry="52" stroke="#38d5f5" strokeOpacity="0.45" strokeWidth="1.8" />

    <path className="afc-wire" d="M516 292L651 337" /><path className="afc-run" style={order(4)} d="M516 292L651 337" pathLength={100} />
    <g transform="matrix(1 -.139 0 1 537 352)">
      <rect width="288" height="166" rx="17" fill="url(#afc-screen)" stroke="#4fd0ea" strokeOpacity="0.85" strokeWidth="1.8" />
      <g strokeWidth="7" strokeLinecap="round" stroke="#7fe3f7">
        <path d="M28 30h3M28 50h3" stroke="#4fe0fb" /><path d="M71 30H168M71 50H112" strokeOpacity="0.22" /><path d="M43 30H66M43 50H66" /><path d="M190 30H262M198 46H262" strokeOpacity="0.45" />
      </g>
      <path d="M24 70V144H174" stroke="#a5ecf9" strokeOpacity="0.7" strokeWidth="1.5" />
      <path d={`${trend}V143H33Z`} fill="url(#afc-under)" />
      <path className="afc-trend" d={trend} pathLength={100} />
      {TREND.map(([x, y], i) => <circle key={x} className="afc-dot" style={order(i)} cx={x} cy={y} r="4.6" fill="#5fe9fd" />)}
      <g strokeWidth="12" transform="rotate(-90 234 100)"><circle cx="234" cy="100" r="25" stroke="#2387ab" /><circle className="afc-ring" cx="234" cy="100" r="25" stroke="#7fdcf5" pathLength={100} /></g>
    </g>

    {SIGNS.map(({ at, r, link, icon }, i) => (
      <g key={link}>
        <path className="afc-wire" d={link} /><path className="afc-run" style={order(i)} d={link} pathLength={100} />
        <g transform={`translate(${at.join(' ')})`}>
          <circle className="afc-hit" style={order(i)} r={r + 13} fill="#38d5f5" />
          <circle r={r} fill="url(#afc-disc)" stroke="#6fdff3" strokeWidth="2.2" />
          <g stroke="url(#afc-ice)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">{icon}</g>
        </g>
      </g>
    ))}

    <circle className="afc-halo" cx="436" cy="268" r="168" fill="url(#afc-halo)" />
    <circle cx="436" cy="268" r="79" fill="url(#afc-ball)" stroke="#dcfbff" strokeWidth="3.5" />
    <circle cx="436" cy="268" r="64" stroke="#7fe3ff" strokeOpacity="0.3" strokeWidth="1.5" />
    <path d="M386 244A56 56 0 0 1 427 212" stroke="#c4f6ff" strokeOpacity="0.75" strokeWidth="10" strokeLinecap="round" /><path d="M494 284A60 60 0 0 1 462 322" stroke="#7fe3ff" strokeOpacity="0.55" strokeWidth="9" strokeLinecap="round" />
    <text x="436" y="291" textAnchor="middle" fontSize="66" fontWeight="700" fill="#fff">AI</text>
  </svg>
);

/** Closing section of the Agentic Transformation Platform page: "Ready to explore your agentic future?". */
export default function AgenticFuture() {
  return (
    <section className="afc" aria-labelledby="future-title">
      <PlayInView className="sc-wrap afc-play">
        <div className="afc-box">
          <svg className="afc-light-shapes" viewBox="0 0 982 295" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <radialGradient id="afc-top" gradientUnits="userSpaceOnUse" cx="925" cy="0" r="230"><stop stopColor="#12b4d8" stopOpacity="0.8" /><stop offset="1" stopColor="#12b4d8" stopOpacity="0" /></radialGradient>
              <radialGradient id="afc-low" gradientUnits="userSpaceOnUse" cx="640" cy="295" r="190" gradientTransform="matrix(1 0 0 .55 0 132.75)"><stop stopColor="#12b4d8" stopOpacity="0.7" /><stop offset="1" stopColor="#12b4d8" stopOpacity="0" /></radialGradient>
              <linearGradient id="afc-hill" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#04607d" /><stop offset="0.5" stopColor="#033a55" /><stop offset="1" stopColor="#033a55" stopOpacity="0" /></linearGradient>
            </defs>
            <path d="M660 0H934C892 24 866 56 792 82C748 97 704 104 660 104Z" fill="url(#afc-top)" />
            <rect x="420" y="180" width="440" height="115" fill="url(#afc-low)" /><path d="M604 295C680 260 790 262 850 268C910 274 950 286 982 295Z" fill="url(#afc-hill)" />
          </svg>
          <div className="afc-copy">
            <h2 id="future-title">Ready to explore your <span>agentic future?</span></h2>
            <p>Book a free Agentic Readiness Assessment and get a prioritized, data-driven roadmap to governed AI.</p>
            <div className="afc-acts">
              <BookDemoButton type="button" className="afc-act afc-act-main" title="Book a Free Assessment">Book a Free Assessment<Icon name="arrow" /></BookDemoButton>
              <a href="/contact-us.html" className="afc-act afc-act-line" title="Talk to an Expert">Talk to an Expert</a>
            </div>
          </div>
          <Scene />
        </div>
      </PlayInView>
    </section>
  );
}
