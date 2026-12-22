import { at, Box, Drawing, type Look } from '../agent-studio/iso';
import { Coin, Floor, Front, Route, type Spot } from './scene-kit';

/** One 3D scene per question in the FAQ, drawn with the Agent Studio cube kit. */
const CYAN = '#38d5f5';
const Cube = ({ x, y, h, look, size = 0.8 }: { x: number; y: number; h: number; look: Look; size?: number }) => <Box x={x} y={y} w={size} d={size} h={h} look={look} />;

/** Different from other platforms: separate tools feed one stack. */
export function UnifiedScene() {
  const routes: Spot[][] = [[[0.7, 0.7], [3, 0.7], [3, 3]], [[5.3, 0.8], [5.3, 3], [3, 3]], [[0.8, 5.2], [0.8, 3], [3, 3]], [[5.2, 5.2], [3, 5.2], [3, 3]]];
  return (
    <Drawing box="-216 -28 432 288">
      <Floor />
      {routes.map((spots) => <Route key={spots[0].join()} color={CYAN} spots={spots} />)}
      <Cube x={0.3} y={0.3} h={0.6} look="mid" />
      <Cube x={4.9} y={0.4} h={0.9} look="mid" />
      <Cube x={0.4} y={4.8} h={0.5} look="mid" />
      {Array.from({ length: 5 }, (_, q) => <Box key={q} x={1.6} y={1.6} z={q * 0.62} w={2.8} d={2.8} h={0.5} look={q % 2 ? 'pale' : 'lit'} />)}
      <Cube x={4.9} y={4.9} h={0.6} look="mid" size={0.7} />
    </Drawing>
  );
}

/** Scout intelligence: a processor. */
export function IntelligenceScene() {
  const pins = [0, 1, 2, 3, 4].map((k) => 1.35 + k * 0.7);
  return (
    <Drawing box="-216 -28 432 288">
      <Floor />
      {([[0, 3], [3, 0], [6, 3], [3, 6]] as Spot[]).map((end) => <Route key={end.join()} color={CYAN} spots={[[3, 3], end]} />)}
      {pins.map((p) => <g key={p}><Box x={p} y={0.75} w={0.32} d={0.6} h={0.25} look="pale" /><Box x={0.75} y={p} w={0.6} d={0.32} h={0.25} look="pale" /></g>)}
      <Box x={1.2} y={1.2} w={3.6} d={3.6} h={0.6} look="mid" />
      {pins.map((p) => <g key={p}><Box x={4.8} y={p} w={0.6} d={0.32} h={0.25} look="pale" /><Box x={p} y={4.8} w={0.32} d={0.6} h={0.25} look="pale" /></g>)}
      <g className="scene-bob">
        <Box x={1.95} y={1.95} z={0.75} w={2.1} d={2.1} h={0.8} look="lit" />
        <Box x={2.5} y={2.5} z={1.55} w={1} d={1} h={0.35} look="pale" />
      </g>
    </Drawing>
  );
}

/** Getting started: steps up to a flag. */
export function GetStartedScene() {
  const steps: [number, Look][] = [[0.5, 'mid'], [1.1, 'pale'], [1.8, 'mid'], [2.6, 'lit']];
  return (
    <Drawing box="-216 -44 432 304">
      <Floor />
      {steps.map(([h, look], k) => <Box key={h} x={0.5 + k * 1.25} y={1.9} w={1.25} d={2.2} h={h} look={look} />)}
      <Box x={4.8} y={2.9} z={2.6} w={0.12} d={0.12} h={1.9} look="pale" />
      <Front y={3} shape={[[4.92, 4.5], [4.92, 3.6], [6.3, 3.95], [6.3, 4.1]]} fill={CYAN} />
      <Route color={CYAN} spots={[[0, 5], [6, 5]]} />
    </Drawing>
  );
}

/** Keeping existing tools: four of them connected to Scout. */
export function IntegrationsScene() {
  return (
    <Drawing box="-216 -28 432 288">
      <Floor />
      {([[1, 3], [5, 3], [3, 1], [3, 5]] as Spot[]).map((end) => <Route key={end.join()} color={CYAN} spots={[[3, 3], end]} />)}
      <Cube x={2.5} y={0.3} h={0.9} look="pale" size={1} />
      <Cube x={0.3} y={2.5} h={0.9} look="mid" size={1} />
      <g className="scene-bob"><Cube x={2} y={2} h={1.9} look="lit" size={2} /></g>
      <Cube x={4.7} y={2.5} h={0.9} look="mid" size={1} />
      <Cube x={2.5} y={4.7} h={0.9} look="pale" size={1} />
    </Drawing>
  );
}

/** Savings: costs coming down; the dashed outlines are what is saved. */
export function SavingsScene() {
  return (
    <Drawing box="-216 -48 432 308">
      <Floor />
      {[7, 5, 3, 2].map((coins, n) => (
        <g key={coins}>
          {Array.from({ length: coins }, (_, q) => <Coin key={q} x={0.95 + n * 1.37} z={q * 0.34} h={0.27} look={q % 2 ? 'pale' : 'lit'} />)}
          {n > 0 && <Coin x={0.95 + n * 1.37} z={coins * 0.34} h={(7 - coins) * 0.34 - 0.07} look="outline" />}
        </g>
      ))}
      <Route color={CYAN} spots={[[0.4, 4.3], [2.2, 4.3], [2.9, 4.9], [4.3, 4.9], [5, 5.5], [6, 5.5]]} />
    </Drawing>
  );
}

/** Data security: a padlock. */
export function SecurityScene() {
  return (
    <Drawing box="-216 -92 432 352">
      <Floor />
      <Route color={CYAN} spots={[[0, 5], [3, 5], [3, 4]]} />
      <Route color={CYAN} spots={[[3, 5], [6, 5]]} />
      <Box x={1.2} y={1.9} w={3.6} d={1.8} h={2.2} look="lit" />
      <Front y={3.7} shape={[[2.75, 1.65], [3.25, 1.65], [3.25, 1.1], [3.1, 1], [3.2, 0.5], [2.8, 0.5], [2.9, 1], [2.75, 1.1]]} fill="#04303f" />
      <Box x={1.6} y={2.5} z={2.2} w={0.5} d={0.5} h={1.5} look="pale" />
      <Box x={3.9} y={2.5} z={2.2} w={0.5} d={0.5} h={1.5} look="pale" />
      <Box x={1.6} y={2.5} z={3.7} w={2.8} d={0.5} h={0.45} look="pale" />
    </Drawing>
  );
}

/** Compliance and SLA reporting: a report with its chart. */
export function ReportingScene() {
  const line = (k: number) => {
    const [end, y] = [k % 2 ? 3.8 : 4.9, 4 + k * 0.36];
    return [at(1.5, y, 0.67), at(end, y, 0.67), at(end, y + 0.13, 0.67), at(1.5, y + 0.13, 0.67)].map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
  };
  return (
    <Drawing box="-216 -28 432 288">
      <Floor />
      <Box x={0.7} y={0.6} w={4.2} d={4.6} h={0.18} look="mid" />
      <Box x={0.9} y={0.8} z={0.24} w={4.2} d={4.6} h={0.18} look="mid" />
      <Box x={1.1} y={1} z={0.48} w={4.2} d={4.6} h={0.18} look="pale" />
      {[0, 1, 2, 3].map((k) => <polygon key={k} points={line(k)} fill="#7fb2c2" />)}
      {[0.7, 1.2, 1.7, 2.5].map((h, k) => <Box key={h} x={1.5 + k * 0.92} y={2.2} z={0.66} w={0.6} d={0.8} h={h} look={k === 1 ? 'mid' : 'lit'} />)}
    </Drawing>
  );
}
