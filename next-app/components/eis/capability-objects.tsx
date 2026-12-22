import type { CSSProperties } from 'react';
import { at, Box, Drawing, FLOOR, type Look } from '../agent-studio/iso';

/** One 3D object per core capability, drawn with the Agent Studio cube kit. The moving parts are named cc-* and animated in core-capabilities.css. */
type Spot = [number, number, number];
const vars = (v: Record<string, string>) => v as CSSProperties;
type Placed = [number, number, ...unknown[]];
const depth = (a: Placed, b: Placed) => a[0] + a[1] - b[0] - b[1];

/** A lit route across the floor, with a pulse running along it. */
function Route({ spots, color = '#8be9fb' }: { spots: Spot[]; color?: string }) {
  const d = `M${spots.map((s) => at(...s).map((n) => n.toFixed(1)).join(' ')).join('L')}`;
  return (
    <g fill="none" stroke={color} strokeWidth={3.5} strokeLinejoin="round">
      <path d={d} strokeOpacity={0.28} />
      <path className="cc-run" pathLength={100} d={d} />
    </g>
  );
}

/** Real-Time Event Correlation: scattered events draw together into one block. */
const EVENTS: [number, number, number, boolean][] = [
  [0, 0, 0.55, false], [0, 1, 0.35, false], [2, 0, 0.55, false], [0, 3, 0.8, false], [1, 1, 1, true], [3, 0, 0.35, false], [1, 2, 1.5, true],
  [2, 1, 1.5, true], [0, 4, 0.35, false], [2, 2, 1, true], [4, 0, 0.55, false], [1, 4, 0.55, false], [2, 3, 1.5, true], [3, 2, 1.5, true],
  [4, 1, 0.8, false], [3, 3, 0.35, false], [4, 3, 0.55, false], [3, 4, 0.8, false], [4, 4, 0.35, false],
];
function Correlation() {
  return (
    <Drawing box="-235 -35 471 305">
      <Box x={0} y={0} w={6.4} d={6.4} h={FLOOR} look="floor" />
      {[...EVENTS].sort(depth).map(([u, v, h, related], i) => related ? (
        <g key={i} className="cc-gather" style={vars({ '--dx': `${(u - 2) * 26}px`, '--dy': `${(v - 2) * -16 - 20}px` })}>
          <Box x={0.35 + u * 1.2} y={0.35 + v * 1.2} z={FLOOR} w={1.12} d={1.12} h={h} look="lit" />
        </g>
      ) : (
        <g key={i} className="cc-blink" style={vars({ '--d': `${(i * 0.7) % 4}s` })}>
          <Box x={0.55 + u * 1.2} y={0.55 + v * 1.2} z={FLOOR} w={0.62} d={0.62} h={h} look="dim" />
        </g>
      ))}
    </Drawing>
  );
}

/** Cross-Domain Visibility: the four layers named in the text, seen together. */
const LAYERS = ['Infrastructure', 'Network', 'Cloud', 'Application'];
function Visibility() {
  return (
    <Drawing box="-333 -226 520 440">
      {LAYERS.map((name, k) => {
        const z = k * 1.7;
        const [x, y] = at(0, 5, z + 0.2);
        const blocks: [number, number, number, Look][] = [[0.5, 0.6, 0.5, 'dim'], [3.4, 0.5, 0.4, 'lit'], [0.5, 3.5, 0.45, 'lit'], [3.5, 3.3, 0.6, k % 2 ? 'dim' : 'lit'], [2, 3.8, 0.3, 'dim']];
        return (
          <g key={name}>
            <Box x={0} y={0} z={z} w={5} d={5} h={0.2} look={k % 2 ? 'pane' : 'floor'} />
            {blocks.sort(depth).map(([u, v, h, look]) => <Box key={`${u}${v}`} x={u} y={v} z={z + 0.2} w={0.95} d={0.95} h={h} look={look} />)}
            <text x={x - 16} y={y} textAnchor="end">{name}</text>
          </g>
        );
      })}
    </Drawing>
  );
}

/** Predictive Incident Detection: what has happened, now, and two forecast columns still to come. */
function Prediction() {
  return (
    <Drawing box="-106 -31 385 251">
      <Box x={0} y={0} w={7.6} d={2.6} h={FLOOR} look="floor" />
      {[0.7, 1, 0.85, 1.3].map((h, k) => <Box key={h} x={0.45 + k * 1.15} y={0.75} z={FLOOR} w={0.85} d={1.1} h={h} look={k === 3 ? 'lit' : 'dim'} />)}
      {[2.2, 3.2].map((h, k) => <g key={h} className="cc-glow"><Box x={0.45 + (k + 4) * 1.15} y={0.75} z={FLOOR} w={0.85} d={1.1} h={h} look="forecast" /></g>)}
    </Drawing>
  );
}

/** Automated Root Cause Analysis: the failure's primary source, and the route it took. */
const NODES: [number, number, number, Look][] = [
  [1, 1, 0.7, 'dim'], [3, 1, 0.7, 'lit'], [5.2, 1, 0.7, 'lit'], [1, 3.2, 0.7, 'dim'], [3, 3.2, 1, 'lit'], [5.2, 3.2, 0.7, 'dim'], [1, 5.3, 1.5, 'incident'], [3, 5.3, 0.7, 'lit'], [5.2, 5.3, 0.7, 'dim'],
];
function RootCause() {
  return (
    <Drawing box="-256 -25 512 319">
      <Box x={0} y={0} w={7} d={7} h={FLOOR} look="floor" />
      <Route color="#ff8f78" spots={[6, 7, 4, 1, 2].map((i): Spot => [NODES[i][0] + 0.45, NODES[i][1] + 0.45, FLOOR])} />
      {[...NODES].sort(depth).map(([x, y, h, look]) => <Box key={`${x}${y}`} x={x} y={y} z={FLOOR} w={0.9} d={0.9} h={h} look={look} />)}
    </Drawing>
  );
}

/** Intelligent Alert Orchestration: a field of quiet alerts; one that matters is routed on. */
function Orchestration() {
  return (
    <Drawing box="-187 -29 478 303">
      <Box x={0} y={0} w={5} d={5} h={FLOOR} look="floor" />
      <Box x={6.6} y={1.2} w={2.6} d={2.6} h={FLOOR} look="floor" />
      <Route spots={[[4.2, 2.5, FLOOR], [7.9, 2.5, FLOOR]]} />
      {Array.from({ length: 25 }, (_, n): [number, number] => [Math.floor(n / 5), n % 5]).sort(depth).map(([u, v]) => (u === 4 && v === 2 ? (
        <Box key="on" x={3.98} y={2.1} z={FLOOR} w={0.7} d={0.7} h={0.8} look="lit" />
      ) : (
        <g key={`${u}${v}`} className="cc-blink" style={vars({ '--d': `${(u * 1.3 + v * 0.9) % 4}s` })}>
          <Box x={0.3 + u * 0.92} y={0.3 + v * 0.92} z={FLOOR} w={0.62} d={0.62} h={0.4} look={(u * 3 + v) % 4 ? 'ghost' : 'dim'} />
        </g>
      )))}
      <Box x={7.2} y={1.8} z={FLOOR} w={1.4} d={1.4} h={1.4} look="lit" />
    </Drawing>
  );
}

/** Business Impact Mapping: one technical event joined to services, revenue and customers. */
const AFFECTED: Spot[] = [[4.6, -2.6, 1.6], [4.6, 1.2, 2.2], [0.4, 5, 1.2]];
function Impact() {
  return (
    <Drawing box="-256 -39 602 265">
      <Box x={0} y={0} w={2.6} d={2.6} h={FLOOR} look="floor" />
      {AFFECTED.map(([x, y]) => <Box key={y} x={x} y={y} w={2.4} d={2.4} h={FLOOR} look="floor" />)}
      {AFFECTED.map(([x, y]) => <Route key={y} color="#ff8f78" spots={[[1.3, 1.3, FLOOR], [x + 1.2, y + 1.2, FLOOR]]} />)}
      <Box x={0.75} y={0.75} z={FLOOR} w={1.1} d={1.1} h={1.1} look="incident" />
      {AFFECTED.map(([x, y, h]) => <Box key={y} x={x + 0.65} y={y + 0.65} z={FLOOR} w={1.1} d={1.1} h={h} look="lit" />)}
    </Drawing>
  );
}

export { Correlation, Impact, Orchestration, Prediction, RootCause, Visibility };
