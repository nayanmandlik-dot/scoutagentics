import { Box, Drawing, FLOOR, at, type Look } from '../agent-studio/iso';

/* Drawings of the Mission Control campaign page. The stations use Agent Studio's isometric kit; the capability drawings use the aw- styles in public/lu/css/agentic-ai-workforce.css. */
const VIEW = '-170 -130 340 330';
const Floor = () => <Box x={0} y={0} w={4.4} d={4.4} h={FLOOR} look="floor" />;

/** Every agent in its place. */
const TEAM: Look[] = ['dim', 'lit', 'dim', 'lit', 'lit', 'dim', 'dim', 'lit', 'lit'];
export const TeamArt = () => (
  <Drawing box={VIEW}>
    <Floor />
    {TEAM.map((look, n) => <Box key={n} x={0.45 + (n % 3) * 1.25} y={0.45 + Math.floor(n / 3) * 1.25} z={FLOOR} w={1} d={1} h={n === 4 ? 1.8 : 0.95} look={look} />)}
  </Drawing>
);

/** What the agents are doing, as live columns. */
const ACTIVITY: [number, number, number, Look][] = [[0.5, 0.5, 2.3, 'dim'], [1.7, 0.5, 1.2, 'lit'], [2.9, 0.5, 1.8, 'dim'], [0.5, 1.7, 0.9, 'lit'], [0.5, 2.9, 1.5, 'dim']];
export const ActivityArt = () => (
  <Drawing box={VIEW}>
    <Floor />
    {ACTIVITY.map(([x, y, h, look]) => <Box key={`${x}${y}`} x={x} y={y} z={FLOOR} w={0.9} d={0.9} h={h} look={look} />)}
    <Box x={1.85} y={1.85} z={FLOOR} w={1.7} d={1.7} h={1.6} look="lit" />
  </Drawing>
);

/** An agent that answers. */
export function AskArt() {
  const [x, y] = at(3.4, 1.3, 2.9);
  return (
    <Drawing box={VIEW}>
      <Floor />
      <Box x={1.25} y={1.25} z={FLOOR} w={1.9} d={1.9} h={1.9} look="lit" />
      <g transform={`translate(${x.toFixed(0)} ${y.toFixed(0)})`} strokeLinejoin="round" strokeLinecap="round">
        <path d="M-34-24h68a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-42l-16 14v-14h-10a10 10 0 0 1-10-10v-26a10 10 0 0 1 10-10z" fill="#071823" stroke="#a6effc" strokeWidth="1.8" />
        <path d="M-24-9h48M-24 6h30" stroke="#38d5f5" strokeWidth="4" />
      </g>
    </Drawing>
  );
}

/** Activity, watched live. */
const PULSE = 'M22 72 H82 L100 34 L124 102 L146 52 L160 72 H258';
export const MonitorArt = () => (
  <svg viewBox="0 0 320 120" aria-hidden="true" focusable="false">
    <path className="aw-wire" d={PULSE} />
    <path className="aw-flow" d={PULSE} pathLength="1" />
    <circle className="aw-agent-halo" cx="278" cy="72" r="24" />
    <circle className="aw-tile aw-tile-active" cx="278" cy="72" r="19" />
    <path className="aw-icon" d="M267 72 C273 63 283 63 289 72 C283 81 273 81 267 72 Z" /><circle className="aw-eye" cx="278" cy="72" r="2.6" />
  </svg>
);

/** A person starts an agent, which hands back finished work. */
export const LaunchArt = () => (
  <svg viewBox="0 0 320 120" aria-hidden="true" focusable="false">
    <path className="aw-wire" d="M70 60 H128 M192 60 H244" />
    <path className="aw-flow" d="M70 60 H128" pathLength="1" /><path className="aw-flow aw-route-two" d="M192 60 H244" pathLength="1" />
    <circle className="aw-tile" cx="50" cy="60" r="20" /><circle className="aw-icon" cx="50" cy="54" r="5" /><path className="aw-icon" d="M40 71 C40 61 60 61 60 71" />
    <circle className="aw-agent-halo" cx="160" cy="60" r="36" />
    <rect className="aw-tile aw-tile-active" x="128" y="28" width="64" height="64" rx="16" />
    <rect className="aw-icon" x="143" y="51" width="34" height="25" rx="6" /><path className="aw-icon" d="M160 51 V43 M153 69 H167" /><circle className="aw-eye" cx="152" cy="60" r="2.2" /><circle className="aw-eye" cx="168" cy="60" r="2.2" />
    <g className="aw-endpoint"><rect className="aw-tile" x="244" y="40" width="54" height="40" rx="10" /><path className="aw-icon" d="M260 60 L267 67 L282 52" /></g>
  </svg>
);
