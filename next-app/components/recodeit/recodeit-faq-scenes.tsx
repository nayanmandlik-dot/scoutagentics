import { Box, Drawing, type Look } from '../agent-studio/iso';
import { Floor, Route, type Spot } from '../eis/scene-kit';

/**
 * One 3D scene per RecodeIT FAQ question, drawn with the same cube kit as the
 * Event Intelligence FAQ. Parts are drawn back to front (smaller x + y first).
 */
const CYAN = '#38d5f5';
const Cube = ({ x, y, z = 0, h, look, size = 0.8 }: { x: number; y: number; z?: number; h: number; look: Look; size?: number }) => (
  <Box x={x} y={y} z={z} w={size} d={size} h={h} look={look} />
);

/** What is RecodeIT: legacy source files go in, analysis comes out as documents. */
export function OverviewScene() {
  return (
    <Drawing box="-216 -40 432 300">
      <Floor />
      <Route color={CYAN} spots={[[1.1, 1.0], [3, 1.0], [3, 2.4]]} />
      <Route color={CYAN} spots={[[3, 3.6], [3, 5], [4.6, 5]]} />
      {[0, 1, 2, 3, 4].map((q) => <Box key={q} x={0.3} y={0.4} z={q * 0.28} w={1.5} d={1.2} h={0.2} look={q % 2 ? 'dim' : 'mid'} />)}
      <g className="scene-bob">
        <Box x={2.2} y={2.2} w={1.6} d={1.6} h={1.1} look="lit" />
        <Box x={2.65} y={2.65} z={1.1} w={0.7} d={0.7} h={0.3} look="pale" />
      </g>
      {[0, 1, 2].map((q) => <Box key={q} x={4.3 + q * 0.12} y={4.2 + q * 0.12} z={q * 0.22} w={1.3} d={1.1} h={0.14} look={q === 2 ? 'pale' : 'mid'} />)}
    </Drawing>
  );
}

/** Understanding legacy code: programs, copybooks and tables mapped around one program. */
export function DependencyScene() {
  const routes: Spot[][] = [
    [[3, 3], [3, 0.9], [1, 0.9]],
    [[3, 3], [5.2, 3], [5.2, 1]],
    [[3, 3], [0.9, 3], [0.9, 5.1]],
    [[3, 3], [3, 5.2], [5, 5.2]],
  ];
  return (
    <Drawing box="-216 -32 432 292">
      <Floor />
      {routes.map((spots) => <Route key={spots[2].join()} color={CYAN} spots={spots} />)}
      <Cube x={0.5} y={0.5} h={0.7} look="mid" />
      <Cube x={4.8} y={0.5} h={1.1} look="dim" />
      <g className="scene-bob">
        <Cube x={2.35} y={2.35} h={1.3} look="lit" size={1.3} />
      </g>
      <Cube x={0.5} y={4.7} h={0.9} look="pale" />
      <Cube x={4.6} y={4.8} h={0.6} look="mid" size={0.9} />
    </Drawing>
  );
}

/** Performance: job runs as bars; the amber ones are the recurring issues, the outline is the improvement. */
export function PerformanceScene() {
  const bars: [number, Look][] = [[1.5, 'mid'], [2.5, 'amber'], [1.2, 'lit'], [2.2, 'amber'], [1.0, 'lit']];
  return (
    <Drawing box="-216 -62 432 322">
      <Floor />
      <Route color={CYAN} spots={[[0.3, 4.7], [5.7, 4.7]]} />
      <Box x={0.5} y={1.7} w={5} d={2.2} h={0.12} look="dim" />
      {bars.map(([h, look], k) => <Box key={k} x={0.8 + k * 0.92} y={2.3} z={0.12} w={0.6} d={1.0} h={h} look={look} />)}
      <Box x={1.72} y={2.3} z={1.32} w={0.6} d={1.0} h={1.3} look="forecast" />
    </Drawing>
  );
}

/** Refactoring and conversion: one legacy block, upgraded in place or converted to a new language. */
export function ConversionScene() {
  return (
    <Drawing box="-216 -36 432 296">
      <Floor />
      <Route color={CYAN} spots={[[1.2, 1.3], [3, 1.3], [3, 2.4]]} />
      <Route color={CYAN} spots={[[3.6, 3], [5, 3], [5, 1.4]]} />
      <Route color={CYAN} spots={[[3, 3.6], [3, 5], [1.4, 5]]} />
      <Box x={0.4} y={0.5} w={1.4} d={1.4} h={1.5} look="dim" />
      <Box x={0.4} y={0.5} z={1.5} w={1.4} d={1.4} h={0.12} look="amber" />
      <Box x={4.4} y={0.5} w={1.2} d={1.2} h={1.0} look="lit" />
      <g className="scene-bob">
        <Box x={2.4} y={2.4} w={1.2} d={1.2} h={0.9} look="plan" />
        <Box x={2.7} y={2.7} z={0.9} w={0.6} d={0.6} h={0.3} look="lit" />
      </g>
      <Box x={0.6} y={4.4} w={1.2} d={1.2} h={1.0} look="pale" />
    </Drawing>
  );
}

/** Protecting data: sensitive records pass a masking gate before anything reaches AI. */
export function MaskingScene() {
  return (
    <Drawing box="-216 -78 432 338">
      <Floor />
      <Route color={CYAN} spots={[[0, 3], [6, 3]]} />
      {[1.0, 2.6, 4.2].map((y) => <Cube key={y} x={0.6} y={y} h={0.7} look="amber" size={0.7} />)}
      <Box x={2.8} y={0.6} w={0.3} d={4.8} h={2.0} look="glass" />
      <g className="scene-bob">
        <Box x={2.65} y={2.55} z={2.15} w={0.6} d={0.9} h={0.55} look="pale" />
        <Box x={2.8} y={2.7} z={2.7} w={0.3} d={0.15} h={0.45} look="pale" />
        <Box x={2.8} y={3.15} z={2.7} w={0.3} d={0.15} h={0.45} look="pale" />
        <Box x={2.8} y={2.7} z={3.15} w={0.3} d={0.6} h={0.13} look="pale" />
      </g>
      {[1.0, 2.6, 4.2].map((y) => <Cube key={y} x={4.6} y={y} h={0.7} look="lit" size={0.7} />)}
    </Drawing>
  );
}
