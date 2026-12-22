import type { CSSProperties } from 'react';
import '../../../../components/eis/how-it-works.css';
import { at, Box, Drawing, FLOOR, type Look } from '../../../../components/agent-studio/iso';
import Icon, { type IconName } from '../../../../components/ds/Icon';

export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** The section's own words, unchanged. Only the "Explore Agent Studio" link is new: that card has none today. */
export const STUDIO = {
  kicker: 'Scout for Agent Management', title: 'Agent Studio', sub: 'Build, deploy, and govern AI agents.', href: '/feature/agentstudio.html',
  text: 'The studio where you design intelligent agents, orchestrate their workflows, and apply governance across the full lifecycle — from first build to production.',
};
export const EIS = {
  kicker: 'Scout for Observability', title: 'Event Intelligence System', sub: 'Prevent. Predict. Resolve.', href: '/feature/eis.html',
  text: 'Transform millions of events into a dynamic Reliability Intelligence Index (RI²) that reduces alert noise, predicts incidents before they occur, identifies root cause in minutes, and quantifies business impact.',
};
export type Product = typeof STUDIO;

export const Explore = ({ of }: { of: Product }) => <a className="sc-link" href={of.href}>Explore {of.title}<Icon name="arrow" /></a>;
export const Copy = ({ of }: { of: Product }) => (
  <div className="pv-copy">
    <p className="sc-kicker">{of.kicker}</p>
    <h3>{of.title}</h3>
    <p className="pv-sub">{of.sub}</p>
    <p>{of.text}</p>
    <Explore of={of} />
  </div>
);

/** The Agent Builder screen, redrawn in the site's dark colours. The agent's name types itself in. */
export function BuilderArt() {
  return (
    <div className="pv-art bu" aria-hidden="true">
      <div className="bu-top"><b>Agent Builder</b><span className="bu-on">Assistant</span><span>Visual</span><span>Actions</span></div>
      <div className="bu-grid">
        <div><small>Agent Name</small><p className="bu-field"><span className="bu-type">SUPPORT_AGENT_001</span></p></div>
        <div><small>Industry / Area</small><p className="bu-field">Healthcare<Icon name="chevron" /></p></div>
        <div><small>Description</small><p className="bu-field bu-tall"><i /><i /><i /></p></div>
        <div><small>Visibility</small><p className="bu-field bu-pick"><Icon name="check" />Org</p><p className="bu-field bu-dim">Private</p></div>
      </div>
      <p className="bu-go"><Icon name="cube" />Generate Agent Configuration</p>
    </div>
  );
}

const SOURCES = ['Metrics', 'Logs', 'Traces', 'Telemetry'];
const STAGES: { x: number; label: [string, string]; d: string }[] = [
  { x: 208, label: ['Correlation', 'Engine'], d: 'M12 9.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM5 3.500a1.8 1.8 0 1 0 0 3.600 1.8 1.8 0 0 0 0-3.600zM19 3.500a1.8 1.8 0 1 0 0 3.600 1.8 1.8 0 0 0 0-3.600zM5 17a1.8 1.8 0 1 0 0 3.600A1.8 1.8 0 0 0 5 17zM19 17a1.8 1.8 0 1 0 0 3.600 1.8 1.8 0 0 0 0-3.600zM6.500 6.500l3.500 3.500M17.500 6.500L14 10M6.500 17.500L10 14M17.500 17.500L14 14' },
  { x: 320, label: ['Intelligence', 'Layer'], d: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900V16h7v-2.100A6 6 0 0 0 12 3z' },
  { x: 432, label: ['Automated', 'Action'], d: 'M13 3L5 14h6l-1 7 8-11h-6z' },
];
/** Today's picture (events, engine, intelligence, action) with the same labels, drawn to match the dark page. */
export function FlowArt() {
  return (
    <svg className="pv-art fl" viewBox="0 0 480 290" fill="none" aria-hidden="true">
      {SOURCES.map((s, i) => {
        const y = 40 + i * 70, d = `M112 ${y}C152 ${y} 140 145 180 145`;
        return (
          <g key={s}>
            <path className="fl-line" d={d} /><path className="fl-run" pathLength="100" d={d} style={{ animationDelay: `${i * -0.9}s` }} />
            <rect className="fl-pill" x="4" y={y - 19} width="108" height="38" rx="12" /><text x="58" y={y + 5.5}>{s}</text>
          </g>
        );
      })}
      {[236, 348].map((x, i) => <g key={x}><path className="fl-line" d={`M${x} 145h56`} /><path className="fl-run fl-main" pathLength="100" d={`M${x} 145h56`} style={{ animationDelay: `${i * 0.6}s` }} /></g>)}
      {STAGES.map(({ x, label, d }, i) => (
        <g key={x}>
          <rect className={i === 2 ? 'fl-node fl-end' : 'fl-node'} x={x - 28} y="117" width="56" height="56" rx="16" />
          <path className={i === 2 ? 'fl-icon fl-dark' : 'fl-icon'} d={d} transform={`translate(${x - 15} 130) scale(1.25)`} />
          <text x={x} y="198">{label[0]}</text><text x={x} y="217">{label[1]}</text>
        </g>
      ))}
    </svg>
  );
}

const S = 7;
const Slab = () => <Box x={0} y={0} w={S} d={S} h={FLOOR} look="floor" />;
const Cube = ({ x, y, s = 0.95, h = s, look = 'dim' }: { x: number; y: number; s?: number; h?: number; look?: Look }) => <Box x={x} y={y} z={FLOOR} w={s} d={s} h={h} look={look} />;
/** An agent under a governance dome, wired to its tools. */
export function StudioScene() {
  const [bx, by] = at(4.95, 4.95, 1.7);
  const wire = { z: FLOOR, h: 0.1, look: 'lit' as Look };
  return (
    <Drawing box="-250 -80 500 375">
      <Slab />
      <Cube x={0.15} y={3.05} s={0.9} h={0.6} /><Cube x={3.05} y={0.15} s={0.9} h={0.6} />
      <Box x={1.05} y={3.4} w={1} d={0.2} {...wire} /><Box x={3.4} y={1.05} w={0.2} d={1} {...wire} />
      <g className="sn-lift"><Box x={2.55} y={2.55} z={FLOOR} w={1.9} d={1.9} h={1.9} look="lit" /></g>
      <Box x={2.05} y={2.05} z={FLOOR} w={2.9} d={2.9} h={2.75} look="dome" />
      <Box x={4.95} y={3.4} w={1} d={0.2} {...wire} /><Box x={3.4} y={4.95} w={0.2} d={1} {...wire} />
      <Cube x={5.95} y={3.05} s={0.9} h={0.6} /><Cube x={3.05} y={5.95} s={0.9} h={0.6} />
      <g transform={`translate(${bx.toFixed(0)} ${by.toFixed(0)})`}><circle r="21" fill="#071823" stroke="#a6effc" strokeWidth="1.8" /><path d="M-9 0l6 7 12-14" fill="none" stroke="#38d5f5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
    </Drawing>
  );
}

const noise = (n: number) => { const v = Math.sin(n * 91.7 + 4.1) * 43758.5453; return v - Math.floor(v); };
const EVENTS = Array.from({ length: 36 }, (_, i) => ({ i: i % 6, j: Math.floor(i / 6), h: 0.25 + noise(i) * 0.95, hot: noise(i + 60) > 0.74 }))
  .filter((e) => !(e.i > 1 && e.i < 4 && e.j > 1 && e.j < 4)).sort((a, b) => a.i + a.j - b.i - b.j);
const isFront = (e: { i: number; j: number }) => e.i > 3 || e.j > 3;
/** A field of raw events around the one clear signal they add up to. */
export function EventScene() {
  const draw = (list: typeof EVENTS) => list.map((e) => (
    <g key={`${e.i}${e.j}`}>
      <Cube x={0.4 + e.i * 1.1} y={0.4 + e.j * 1.1} s={0.6} h={e.h} />
      {e.hot && <g className="sn-hot" style={{ animationDelay: `${(e.i * 1.3 + e.j * 0.7) % 4}s` }}><Cube x={0.4 + e.i * 1.1} y={0.4 + e.j * 1.1} s={0.6} h={e.h} look="amber" /></g>}
    </g>
  ));
  const [tx, ty] = at(3.45, 3.45, FLOOR + 3);
  return (
    <Drawing box="-250 -80 500 375">
      <Slab />
      {draw(EVENTS.filter((e) => !isFront(e)))}
      <Cube x={2.6} y={2.6} s={1.7} h={3} look="lit" />
      <text x={tx} y={ty + 8} className="sn-text">RI²</text>
      {draw(EVENTS.filter(isFront))}
    </Drawing>
  );
}

/** Agent Studio's four stages, as on its own page. */
export const STAGE_STEPS: { title: string; text: string; icon: IconName }[] = [
  { title: 'Design', text: "Shape each agent's role, behavior, and reasoning on a guided canvas.", icon: 'sliders' },
  { title: 'Build', text: 'Assemble agents from modular blocks and orchestrate their workflows.', icon: 'cube' },
  { title: 'Deploy', text: 'Ship to production connected to the tools and data your agents need.', icon: 'bolt' },
  { title: 'Govern', text: 'Apply policy, oversight, and traceability across the entire lifecycle.', icon: 'shield' },
];
const GRID = Array.from({ length: 7 }, (_, i) => (i + 1) * 0.55).map((n) => [[at(n, 0, FLOOR), at(n, 4.4, FLOOR)], [at(0, n, FLOOR), at(4.4, n, FLOOR)]].map(([a, b]) => `M${a.map((v) => v.toFixed(1)).join(' ')}L${b.map((v) => v.toFixed(1)).join(' ')}`).join('')).join('');
const BLOCKS: [number, number, number, Look][] = [[0, 0, 0, 'lit'], [1, 0, 0, 'dim'], [0, 1, 0, 'dim'], [1, 1, 0, 'lit'], [0, 0, 1, 'dim'], [1, 0, 1, 'dim'], [0, 1, 1, 'lit'], [1, 1, 1, 'ghost']];
export function DesignArt() {
  return <Drawing box="-170 -130 340 330"><Box x={0} y={0} w={4.4} d={4.4} h={FLOOR} look="floor" /><path d={GRID} stroke="#8be9fb" strokeOpacity={0.34} fill="none" /><Box x={1.25} y={1.25} z={FLOOR} w={1.9} d={1.9} h={1.9} look="plan" /></Drawing>;
}
export function BuildArt() {
  const size = { w: 0.93, d: 0.93, h: 0.93 };
  return (
    <Drawing box="-170 -130 340 330">
      <Box x={0} y={0} w={4.4} d={4.4} h={FLOOR} look="floor" />
      {BLOCKS.map(([x, y, z, look]) => <Box key={`${x}${y}${z}`} x={1.25 + x * 0.97} y={1.25 + y * 0.97} z={FLOOR + z * 0.97} {...size} look={look} />)}
      <g className="sn-drop"><Box x={2.22} y={2.22} z={2.75} {...size} look="lit" /></g>
    </Drawing>
  );
}
