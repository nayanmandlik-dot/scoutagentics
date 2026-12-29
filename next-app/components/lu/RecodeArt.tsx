import { Box, Drawing, FLOOR, at, type Look } from '../agent-studio/iso';

/* The four problems on the RecodeIT campaign page, drawn with Agent Studio's isometric kit. */
const VIEW = '-170 -130 340 330';
const Floor = () => <Box x={0} y={0} w={4.4} d={4.4} h={FLOOR} look="floor" />;

/** Programs lie around, some of them unknown. */
const LOOSE: [number, number, number, Look][] = [[0.3, 0.5, 1.1, 'dim'], [2.5, 0.3, 0.6, 'ghost'], [1.5, 1.6, 1.5, 'lit'], [3.2, 1.7, 0.8, 'dim'], [0.4, 2.9, 0.7, 'ghost'], [2.4, 3.1, 1, 'lit']];
export const LooseArt = () => <Drawing box={VIEW}><Floor />{LOOSE.map(([x, y, h, look]) => <Box key={`${x}${y}`} x={x} y={y} z={FLOOR} w={0.95} d={0.95} h={h} look={look} />)}</Drawing>;

/** The links between programs and data exist, but only as outlines. */
export const HiddenArt = () => (
  <Drawing box={VIEW}>
    <Floor />
    <Box x={0.4} y={0.4} z={FLOOR} w={1.2} d={1.2} h={1.5} look="lit" />
    <Box x={1.6} y={0.8} z={0.7} w={1.3} d={0.4} h={0.4} look="ghost" />
    <Box x={0.8} y={1.6} z={0.7} w={0.4} d={1.3} h={0.4} look="ghost" />
    <Box x={2.9} y={0.4} z={FLOOR} w={1.1} d={1.2} h={1} look="dim" />
    <Box x={0.4} y={2.9} z={FLOOR} w={1.2} d={1.1} h={1} look="dim" />
    <Box x={2.9} y={2.9} z={FLOOR} w={1.1} d={1.1} h={1} look="ghost" />
  </Drawing>
);

/** The logic is inside, and locked. */
export function LockedArt() {
  const [x, y] = at(3.65, 3.65, 1.5);
  return (
    <Drawing box={VIEW}>
      <Floor />
      <Box x={1.35} y={1.35} z={FLOOR} w={1.7} d={1.7} h={1.7} look="lit" />
      <Box x={0.75} y={0.75} z={FLOOR} w={2.9} d={2.9} h={2.75} look="dome" />
      <g transform={`translate(${x.toFixed(0)} ${y.toFixed(0)})`} stroke="#a6effc" strokeLinejoin="round">
        <circle r="23" fill="#071823" strokeWidth="1.8" />
        <path d="M-8-2h16v11H-8zM-4.5-2v-4a4.5 4.5 0 0 1 9 0v4" fill="none" stroke="#38d5f5" strokeWidth="2.4" />
      </g>
    </Drawing>
  );
}

/** A pile of pages: one is there, the rest only used to be. */
export const MissingArt = () => (
  <Drawing box={VIEW}>
    <Floor />
    <Box x={0.9} y={0.9} z={FLOOR} w={2.6} d={2.6} h={0.3} look="lit" />
    {[1.05, 1.7, 2.35].map((z) => <Box key={z} x={0.9} y={0.9} z={z} w={2.6} d={2.6} h={0.2} look="ghost" />)}
  </Drawing>
);
