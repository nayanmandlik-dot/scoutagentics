'use client';

import './stack.css';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Icon, { type IconName } from '../../../../components/ds/Icon';

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The drawing on top of each layer, on a flat 200 x 200 square that is then tilted into perspective. */
const ART: ReactNode[] = [
  <g key="1" className="gs-fill">{Array.from({ length: 16 }, (_, i) => <rect key={i} className="gs-blink" x={34 + (i % 4) * 36} y={34 + Math.floor(i / 4) * 36} width="22" height="22" rx="5" style={vars({ '--d': `${((i * 7) % 16) * 0.2}s` })} />)}</g>,
  <g key="2"><path className="gs-flow" d="M50 52L104 98L152 50M104 98L58 150M104 98L154 146" /><g className="gs-fill">{[[50, 52, 12], [152, 50, 12], [58, 150, 12], [154, 146, 12], [104, 98, 19]].map(([x, y, r]) => <rect key={`${x}${y}`} x={x - r} y={y - r} width={r * 2} height={r * 2} rx="7" />)}</g></g>,
  <g key="3"><rect x="28" y="28" width="144" height="144" rx="20" opacity=".45" /><rect className="gs-pulse" x="54" y="54" width="92" height="92" rx="15" /><rect className="gs-fill" x="80" y="80" width="40" height="40" rx="9" /></g>,
  <g key="4"><path d="M32 60H168M32 100H168M32 140H168" opacity=".28" /><path d="M32 138L64 118L92 128L116 98" /><path className="gs-flow" d="M116 98L168 42" /><rect className="gs-fill" x="107" y="89" width="18" height="18" rx="6" /></g>,
  <g key="5" className="gs-fill">{[136, 104, 74, 44].map((w, i) => <rect key={w} x="32" y={36 + i * 35} width={w} height="22" rx="6" opacity={1 - i * 0.2} />)}</g>,
];

/** The five steps of Scout EIS, in the order used on /feature/eis.html. `x` and `r` are how far each layer drifts without governance. */
const LAYERS = [
  { title: 'Signal Ingestion', bad: 'Thousands of disconnected alerts from separate tools', good: 'Every signal captured and normalized in one place', x: -7, r: -5 },
  { title: 'AI Correlation Engine', bad: 'Teams see the symptoms, but not the cause', good: 'Related events grouped into one clear incident', x: 9, r: 4 },
  { title: 'Impact Analysis', bad: 'No view of which services or users are affected', good: 'Affected services and users known in real time', x: -10, r: 6 },
  { title: 'Predictive Intelligence', bad: 'Issues found only after they cause an impact', good: 'Likely incidents forecast 15\u2060–\u206030 minutes ahead' /* word joiners keep the range on one line */, x: 6, r: -6 },
  { title: 'Intelligent Prioritization', bad: 'Constant firefighting, with everything urgent', good: 'Ranked by severity, impact and risk, then routed', x: -5, r: 4 },
];

const CAPABILITIES: { label: string; icon: IconName }[] = [
  { label: 'Explainable AI', icon: 'bulb' }, { label: 'Human-in-the-loop controls', icon: 'user' }, { label: 'Policy enforcement', icon: 'clipboard' }, { label: 'Agent traceability', icon: 'route' },
  { label: 'Enterprise-grade security', icon: 'shield' }, { label: 'Swarm intelligence', icon: 'nodes' }, { label: 'Built on Promise Theory', icon: 'handshake' },
];

function Slab({ children }: { children?: ReactNode }) {
  return (
    <svg viewBox="0 0 400 176" fill="none" aria-hidden="true">
      <path className="gs-side-l" d="M20 80L200 152V168L20 96Z" /><path className="gs-side-r" d="M380 80L200 152V168L380 96Z" />
      <path className="gs-top" d="M200 8L380 80L200 152L20 80Z" />
      <g className="gs-art" transform="matrix(.9 .36 -.9 .36 200 8)">{children}</g>
    </svg>
  );
}

const Lines = ({ bad, good }: { bad: string; good: string }) => <p className="gs-lines"><span className="gs-bad">{bad}</span><span className="gs-good">{good}</span></p>;

/** Without governance the five layers of the platform drift apart. Governance pulls them into one stack. */
export default function GovernedStack() {
  const [governed, setGoverned] = useState(true); // the finished state is in the HTML, for no-JavaScript and reduced motion
  const stack = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(undefined);

  useEffect(() => {
    const el = stack.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      setGoverned(false);
      if (!entry.isIntersecting) return;
      seen.disconnect();
      timer.current = window.setTimeout(() => setGoverned(true), 2200);
    }, { threshold: 0.35 });
    seen.observe(el);
    return () => { seen.disconnect(); window.clearTimeout(timer.current); };
  }, []);

  const choose = (value: boolean) => { window.clearTimeout(timer.current); setGoverned(value); };

  return (
    <section className="sc-sec gs" data-governed={governed}>
      <div className="sc-wrap">
        <div className="gs-grid">
          <div className="gs-copy" data-reveal="">
            <p className="sc-kicker">Why Scout</p>
            <h2><span>AI without governance creates risk.</span> <span className="sc-tint">AI with governance creates trust.</span></h2>
            <p className="sc-lead">Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.</p>
            <div className="gs-switch" role="group" aria-label="Compare">
              <button type="button" aria-pressed={!governed} onClick={() => choose(false)}>Without governance</button>
              <button type="button" aria-pressed={governed} onClick={() => choose(true)}>With governance</button>
            </div>
            <p>Every Scout solution is built on a governance framework designed to provide transparency, accountability, security, and human oversight from day one.</p>
            <a className="sc-link" href="/promise-theory.html">Learn about our governance framework<Icon name="arrow" /></a>
          </div>
          <div className="gs-stack" ref={stack}>
            <ol>
              {LAYERS.map((l, i) => (
                <li key={l.title} style={vars({ '--n': i, '--x': `${l.x}%`, '--r': `${l.r}deg`, zIndex: 6 - i })}>
                  <div className="gs-slab"><i className="gs-post" /><i className="gs-post gs-post-r" /><div><Slab>{ART[i]}</Slab></div></div>
                  <div className="gs-label"><h3><span>{i + 1}</span>{l.title}</h3><Lines bad={l.bad} good={l.good} /></div>
                </li>
              ))}
            </ol>
            <div className="gs-base" style={vars({ '--n': 5 })}>
              <div className="gs-slab"><div><Slab /></div></div>
              <div className="gs-label"><h3>Scout governance framework</h3><Lines bad="Missing, so nothing holds the layers together" good="Holds every layer together, from day one" /></div>
            </div>
          </div>
        </div>
        <ul className="gs-caps" aria-label="Key capabilities" data-reveal="">{CAPABILITIES.map((c) => <li key={c.label}><Icon name={c.icon} />{c.label}</li>)}</ul>
      </div>
    </section>
  );
}
