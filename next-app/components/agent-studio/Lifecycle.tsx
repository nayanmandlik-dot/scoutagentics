import './lifecycle.css';
import type { ReactNode } from 'react';
import { Box, Drawing, FLOOR, at, type Look } from './iso';

const SIZE = 4.4; // floor of every station
const VIEW = '-170 -130 340 330'; // the same for all four, so the floors line up with the connecting line
const Floor = () => <Box x={0} y={0} w={SIZE} d={SIZE} h={FLOOR} look="floor" />;
const Agent = ({ look }: { look: Look }) => <Box x={1.25} y={1.25} z={FLOOR} w={1.9} d={1.9} h={1.9} look={look} />;

/** Design: an outline on a drawing grid. */
export function DesignArt() {
  const line = (a: [number, number], b: [number, number]) => `M${a.map((n) => n.toFixed(1)).join(' ')}L${b.map((n) => n.toFixed(1)).join(' ')}`;
  const grid = Array.from({ length: 7 }, (_, i) => (i + 1) * 0.55)
    .map((n) => line(at(n, 0, FLOOR), at(n, SIZE, FLOOR)) + line(at(0, n, FLOOR), at(SIZE, n, FLOOR))).join('');
  return <Drawing box={VIEW}><Floor /><path d={grid} stroke="#8be9fb" strokeOpacity={0.34} fill="none" /><Agent look="plan" /></Drawing>;
}

/** Build: the agent comes together from blocks; the last one drops into place. */
const BLOCKS: [number, number, number, Look][] = [
  [0, 0, 0, 'lit'], [1, 0, 0, 'dim'], [0, 1, 0, 'dim'], [1, 1, 0, 'lit'],
  [0, 0, 1, 'dim'], [1, 0, 1, 'dim'], [0, 1, 1, 'lit'], [1, 1, 1, 'ghost'],
];
export function BuildArt() {
  const block = { w: 0.93, d: 0.93, h: 0.93 };
  return (
    <Drawing box={VIEW}>
      <Floor />
      {BLOCKS.map(([x, y, z, look]) => <Box key={`${x}${y}${z}`} x={1.25 + x * 0.97} y={1.25 + y * 0.97} z={FLOOR + z * 0.97} {...block} look={look} />)}
      <g className="lc-drop"><Box x={2.22} y={2.22} z={2.75} {...block} look="lit" /></g>
    </Drawing>
  );
}

/** Deploy: the finished agent, connected to tools and data. */
export function DeployArt() {
  return (
    <Drawing box={VIEW}>
      <Floor />
      <Box x={1} y={1} z={FLOOR} w={1.9} d={1.9} h={1.9} look="lit" />
      <Box x={2.9} y={1.75} z={0.55} w={0.75} d={0.3} h={0.14} look="lit" />
      <Box x={1.75} y={2.9} z={0.55} w={0.3} d={0.75} h={0.14} look="lit" />
      <Box x={3.5} y={1.55} z={FLOOR} w={0.7} d={0.7} h={0.7} look="dim" />
      <Box x={1.55} y={3.5} z={FLOOR} w={0.7} d={0.7} h={0.7} look="dim" />
    </Drawing>
  );
}

/** Govern: the same agent, protected and approved. */
export function GovernArt() {
  const [x, y] = at(3.65, 3.65, 1.5);
  return (
    <Drawing box={VIEW}>
      <Floor />
      <Agent look="lit" />
      <Box x={0.75} y={0.75} z={FLOOR} w={2.9} d={2.9} h={2.75} look="dome" />
      <g transform={`translate(${x.toFixed(0)} ${y.toFixed(0)})`}>
        <circle r="21" fill="#071823" stroke="#a6effc" strokeWidth="1.8" />
        <path d="M-9 0l6 7 12-14" fill="none" stroke="#38d5f5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Drawing>
  );
}

export type LifecycleStep = { title: string; text: string; Art: () => ReactNode };

const STEPS: LifecycleStep[] = [
  { title: 'Design', text: "Shape each agent's role, behavior, and reasoning on a guided canvas.", Art: DesignArt },
  { title: 'Build', text: 'Assemble agents from modular blocks and orchestrate their workflows.', Art: BuildArt },
  { title: 'Deploy', text: 'Ship to production connected to the tools and data your agents need.', Art: DeployArt },
  { title: 'Govern', text: 'Apply policy, oversight, and traceability across the entire lifecycle.', Art: GovernArt },
];

type Props = {
  /** Small line above the title; null leaves it out. */
  eyebrow?: string | null;
  title?: ReactNode; lead?: string; steps?: LifecycleStep[];
  id?: string; titleId?: string;
  /** Anything that belongs below the line. */
  children?: ReactNode;
};

/** One agent moves along a line of four stations. The defaults are Agent Studio's "The full lifecycle". */
export default function Lifecycle({
  eyebrow = 'The full lifecycle',
  title = <>From first build to <span>governed production.</span></>,
  lead = 'Agent Studio takes every agent through the same governed path — so what you design is what you can trust in production.',
  steps = STEPS,
  id,
  titleId = 'lifecycle-title',
  children,
}: Props) {
  return (
    <section className="lc" id={id} aria-labelledby={titleId}>
      <div className="container">
        <div className="lc-head">
          {eyebrow && <p className="lc-eyebrow">{eyebrow}</p>}
          <h2 id={titleId}>{title}</h2>
          <p className="lc-lead">{lead}</p>
        </div>
        <ol className="lc-line">
          {steps.map(({ title, text, Art }, i) => (
            <li key={title}>
              <div className="lc-art"><Art />{i < steps.length - 1 && <i className="lc-wire" />}</div>
              <div className="lc-copy">
                <p className="lc-num">0{i + 1}</p>
                <h3>{title}</h3>
                <p className="lc-text">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        {children}
      </div>
    </section>
  );
}
