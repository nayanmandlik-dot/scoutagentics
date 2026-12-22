import type { ReactNode } from 'react';

/** Small isometric drawing kit for the Agent Studio sections. Coordinates are grid units: x right-down, y left-down, z up. */
type Point = [number, number];
const COLORS = {
  lit: { top: '#a6effc', left: '#2cc4ea', right: '#0f7f9c', edge: 'none' },
  dim: { top: '#1d6c84', left: '#134a5d', right: '#0d3443', edge: 'none' },
  floor: { top: '#143848', left: '#0c2a38', right: '#08202c', edge: 'rgba(139,233,251,.38)' },
  ghost: { top: 'rgba(56,213,245,.05)', left: 'rgba(56,213,245,.03)', right: 'rgba(56,213,245,.03)', edge: 'rgba(139,233,251,.55)' },
  plan: { top: 'rgba(56,213,245,.16)', left: 'rgba(56,213,245,.09)', right: 'rgba(56,213,245,.09)', edge: 'rgba(166,239,252,.95)' },
  dome: { top: 'rgba(166,239,252,.22)', left: 'rgba(56,213,245,.1)', right: 'rgba(56,213,245,.17)', edge: 'rgba(166,239,252,.9)' },
  pane: { top: 'rgba(166,239,252,.38)', left: 'rgba(56,213,245,.16)', right: 'rgba(56,213,245,.24)', edge: 'rgba(166,239,252,.7)' },
  incident: { top: '#ffd0c4', left: '#ff8f78', right: '#c9543d', edge: 'none' },
  forecast: { top: 'rgba(251,191,36,.35)', left: 'rgba(251,191,36,.16)', right: 'rgba(251,191,36,.24)', edge: 'rgba(253,214,110,.9)' },
  pale: { top: '#f3fcfe', left: '#c9e9f1', right: '#8dbccb', edge: 'none' },
  mid: { top: '#2b8aa6', left: '#1b657d', right: '#114a5e', edge: 'none' },
  amber: { top: '#ffe08a', left: '#fbbf24', right: '#b9820f', edge: 'none' },
  green: { top: '#d6ffe3', left: '#86ecaa', right: '#3c9f64', edge: 'none' },
  violet: { top: '#e6d2ff', left: '#bd92f5', right: '#7a52b3', edge: 'none' },
  pink: { top: '#ffd3f8', left: '#f592e4', right: '#b0529f', edge: 'none' },
  glass: { top: 'rgba(166,239,252,.55)', left: 'rgba(56,213,245,.16)', right: 'rgba(56,213,245,.24)', edge: 'rgba(166,239,252,.7)' },
};
export type Look = keyof typeof COLORS;

export const at = (x: number, y: number, z: number): Point => [(x - y) * 34.6, (x + y) * 20 - z * 40];
const points = (list: Point[]) => list.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ');

export function Box({ x, y, z = 0, w, d, h, look }: { x: number; y: number; z?: number; w: number; d: number; h: number; look: Look }) {
  const c = COLORS[look];
  const [X, Y, Z] = [x + w, y + d, z + h];
  return (
    <g stroke={c.edge} strokeWidth={1.2} strokeLinejoin="round" strokeDasharray={look === 'ghost' || look === 'forecast' ? '4 4' : undefined}>
      <polygon points={points([at(x, Y, Z), at(X, Y, Z), at(X, Y, z), at(x, Y, z)])} fill={c.left} />
      <polygon points={points([at(X, y, Z), at(X, Y, Z), at(X, Y, z), at(X, y, z)])} fill={c.right} />
      <polygon points={points([at(x, y, Z), at(X, y, Z), at(X, Y, Z), at(x, Y, Z)])} fill={c.top} />
    </g>
  );
}

export const FLOOR = 0.28;
export const Drawing = ({ box, children }: { box: string; children: ReactNode }) => <svg viewBox={box} aria-hidden="true" focusable="false">{children}</svg>;

/** Built in silos: teams on separate islands, each with its own agents. */
const ISLANDS: { at: [number, number, number]; agents: [number, number, number, Look][] }[] = [
  { at: [0, 0, 0], agents: [[0.5, 0.5, 0.8, 'lit'], [1.7, 0.6, 1.5, 'dim'], [0.6, 1.8, 0.6, 'dim']] },
  { at: [4.3, -0.6, 0.9], agents: [[0.6, 0.6, 1.3, 'lit'], [1.8, 0.5, 0.7, 'lit']] },
  { at: [-0.7, 4.2, 0.5], agents: [[0.5, 0.6, 0.7, 'dim'], [1.7, 0.5, 0.9, 'lit'], [1.6, 1.7, 1.5, 'dim']] },
  { at: [4, 4.2, 0], agents: [[0.6, 0.6, 1.6, 'dim'], [1.8, 0.6, 0.8, 'lit']] },
];
export function SilosArt() {
  return (
    <Drawing box="-287 -39 575 337">
      {ISLANDS.map(({ at: [x, y, z], agents }) => (
        <g key={`${x}${y}`} className="bp-island">
          <Box x={x} y={y} z={z} w={3} d={3} h={FLOOR} look="floor" />
          {[...agents].sort((a, b) => a[0] + a[1] - b[0] - b[1]).map(([u, v, h, look]) => (
            <Box key={`${u}${v}`} x={x + u} y={y + v} z={z + FLOOR} w={0.8} d={0.8} h={h} look={look} />
          ))}
        </g>
      ))}
    </Drawing>
  );
}

/** Locked to engineers: ideas queue behind a locked gate; the place beyond it stays empty. */
export function GateArt() {
  const [lockX, lockY] = at(6.9, 1.2, 1.75);
  return (
    <Drawing box="-97 -41 471 311">
      <Box x={0} y={0} w={10.4} d={2.4} h={FLOOR} look="floor" />
      {(['dim', 'dim', 'lit', 'lit'] as Look[]).map((look, i) => <Box key={i} x={0.5 + i * 1.5} y={0.7} z={FLOOR} w={1} d={1} h={1} look={look} />)}
      <Box x={6.7} y={-0.25} z={FLOOR} w={0.22} d={2.9} h={3} look="glass" />
      <Box x={8.3} y={0.7} z={FLOOR} w={1} d={1} h={1} look="ghost" />
      <g transform={`translate(${lockX.toFixed(0)} ${lockY.toFixed(0)})`} stroke="#a6effc" strokeLinejoin="round">
        <circle r="23" fill="#071823" strokeWidth="1.5" />
        <path d="M-8-2h16v11H-8zM-4.5-2v-4a4.5 4.5 0 0 1 9 0v4" fill="none" strokeWidth="2.2" />
      </g>
    </Drawing>
  );
}

/** Ungoverned from birth: exactly half of the 36 agents are lit (monitored), half are only outlines. */
const LIT = new Set<number>([0, 1, 2, 8, 10, 11, 12, 14, 16, 17, 19, 21, 23, 24, 27, 29, 30, 33]);
export function FieldArt() {
  return (
    <Drawing box="-294 -43 589 381">
      <Box x={0} y={0} w={8.1} d={8.1} h={FLOOR} look="floor" />
      {Array.from({ length: 36 }, (_, n) => (
        <Box key={n} x={0.3 + Math.floor(n / 6) * 1.3} y={0.3 + (n % 6) * 1.3} z={FLOOR} w={0.95} d={0.95} h={0.75} look={LIT.has(n) ? 'lit' : 'ghost'} />
      ))}
    </Drawing>
  );
}
