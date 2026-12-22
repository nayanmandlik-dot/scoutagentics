import { Box, Drawing, type Look } from '../agent-studio/iso';
import { Coin, Floor, Front, rect, Route, type Spot } from './scene-kit';

/** One 3D scene per industry, drawn with the Agent Studio cube kit on a 6 by 6 floor. */
/** Managed Service Providers: one provider linked to four separate clients. */
function Tenant({ x, y, heights, looks }: { x: number; y: number; heights: number[]; looks: Look[] }) {
  return (
    <>
      <Box x={x} y={y} w={2} d={2} h={0.16} look="mid" />
      {([[0.2, 0.2], [1.1, 0.25], [0.3, 1.1]] as Spot[]).map(([u, v], i) => <Box key={i} x={x + u} y={y + v} z={0.16} w={0.7} d={0.7} h={heights[i]} look={looks[i]} />)}
    </>
  );
}
export function ProvidersScene() {
  const looks: Look[] = ['lit', 'pale', 'lit'];
  return (
    <Drawing box="-216 -32 432 293">
      <Floor />
      {[1.25, 4.75].flatMap((x) => [2.2, 3.8].map((y) => <Route key={`${x}${y}`} color="#38d5f5" spots={[[3, 3], [x, 3], [x, y]]} />))}
      <Tenant x={0.25} y={0.25} heights={[0.9, 0.5, 1.3]} looks={looks} />
      <Tenant x={3.75} y={0.25} heights={[1.4, 0.8, 0.5]} looks={['pale', 'lit', 'pale']} />
      <Tenant x={0.25} y={3.75} heights={[0.5, 1.1, 0.8]} looks={looks} />
      <g className="scene-bob"><Box x={2.4} y={2.4} w={1.2} d={1.2} h={1.5} look="lit" /></g>
      <Tenant x={3.75} y={3.75} heights={[0.4, 0.7, 0.5]} looks={looks} />
    </Drawing>
  );
}

/** Retail & E-Commerce: a shop front, with parcels outside. */
export function RetailScene() {
  return (
    <Drawing box="-216 -68 432 329">
      <Floor />
      <Box x={0.8} y={0.8} w={4.4} d={3} h={2.3} look="mid" />
      <Front y={3.8} shape={rect(1.1, 3.1, 0.25, 1.45)} fill="#a6effc" opacity={0.85} />
      <Front y={3.8} shape={rect(3.5, 4.8, 0, 1.55)} fill="#08202c" />
      <Front y={3.8} shape={rect(3.65, 4.65, 0.1, 1.45)} fill="#a6effc" opacity={0.4} />
      {Array.from({ length: 8 }, (_, n) => <Box key={n} x={0.6 + n * 0.6} y={3.8} z={1.55} w={0.6} d={0.85} h={0.22} look={n % 2 ? 'pale' : 'amber'} />)}
      <Box x={1.7} y={2.9} z={2.3} w={2.6} d={0.4} h={0.75} look="amber" />
      <Front y={3.3} shape={rect(2, 4, 2.52, 2.83)} fill="#4a3203" opacity={0.75} />
      <Route color="#fbbf24" spots={[[4.15, 3.9], [4.15, 5.3], [6, 5.3]]} />
      <g className="scene-bob"><Box x={0.6} y={4.8} w={0.9} d={0.9} h={0.75} look="pale" /></g>
      <Box x={1.75} y={4.95} w={0.7} d={0.7} h={0.55} look="amber" />
      <Box x={5.4} y={1.4} w={0.45} d={0.8} h={1.1} look="pale" />
    </Drawing>
  );
}

/** Healthcare & Life Sciences: a medical cross and a heartbeat. */
export function HealthcareScene() {
  return (
    <Drawing box="-216 -83 432 344">
      <Floor />
      <Box x={0.3} y={0.4} w={1} d={1} h={0.8} look="mid" />
      <Box x={4.7} y={0.4} w={1} d={1} h={1.3} look="mid" />
      <g className="scene-bob">
        <Box x={2.35} y={2} z={0.15} w={1.3} d={1.1} h={1.3} look="pale" />
        <Box x={1.05} y={2} z={1.45} w={3.9} d={1.1} h={1.3} look="pale" />
        <Box x={2.35} y={2} z={2.75} w={1.3} d={1.1} h={1.3} look="pale" />
        <Front y={3.1} shape={rect(2.6, 3.4, 0.4, 3.8)} fill="#ff9dba" />
        <Front y={3.1} shape={rect(1.3, 4.7, 1.7, 2.5)} fill="#ff9dba" />
      </g>
      <Route color="#ffa8c1" spots={[[0, 4.7], [1.5, 4.7], [1.9, 4], [2.4, 5.6], [2.9, 4.2], [3.2, 4.7], [6, 4.7]]} />
    </Drawing>
  );
}

/** FinOps & Cost Optimization: spend coming down; the dashed outlines are the waste removed. */
export function FinOpsScene() {
  return (
    <Drawing box="-216 -61 432 322">
      <Floor />
      {[8, 6, 4, 2].map((coins, n) => (
        <g key={coins}>
          {Array.from({ length: coins }, (_, q) => <Coin key={q} x={0.95 + n * 1.37} z={q * 0.34} h={0.27} look={q % 2 ? 'pale' : 'green'} />)}
          {n > 0 && <Coin x={0.95 + n * 1.37} z={coins * 0.34} h={(8 - coins) * 0.34 - 0.07} look="outline" />}
        </g>
      ))}
      <Route color="#a8ffc4" spots={[[0.4, 4.3], [2.2, 4.3], [2.9, 4.9], [4.3, 4.9], [5, 5.5], [6, 5.5]]} />
    </Drawing>
  );
}

/** Enterprise Solutions: a campus of server towers. */
const TOWERS: [number, number, number, Look][] = [
  [0, 0, 8, 'mid'], [1, 0, 6, 'pale'], [2, 0, 4, 'mid'], [0, 1, 6, 'pale'], [1, 1, 8, 'violet'], [2, 1, 3, 'mid'], [0, 2, 3, 'mid'], [1, 2, 2, 'pale'], [2, 2, 1, 'mid'],
];
export function EnterpriseScene() {
  return (
    <Drawing box="-216 -125 432 386">
      <Floor />
      {([[3, 6], [6, 3], [0, 3]] as Spot[]).map((end) => <Route key={end.join()} color="#cea8ff" spots={[[3, 3], end]} />)}
      {TOWERS.map(([u, v, floors, look]) => Array.from({ length: floors }, (_, q) => (
        <Box key={`${u}${v}${q}`} x={0.35 + u * 2} y={0.35 + v * 2} z={q * 0.42} w={1.3} d={1.3} h={0.33} look={q % 3 ? look : 'violet'} />
      )))}
    </Drawing>
  );
}

/** Startups & Scale-ups: small, bigger, biggest. */
export function StartupsScene() {
  return (
    <Drawing box="-216 -24 432 285">
      <Floor />
      <Route color="#ffa8f1" spots={[[0, 5], [6, 5]]} />
      <Box x={0.35} y={2.9} w={0.8} d={0.8} h={0.8} look="pale" />
      <Box x={1.6} y={2.5} w={1.3} d={1.3} h={1.6} look="mid" />
      <g className="scene-bob">
        <Box x={3.35} y={1.9} w={2.1} d={2.1} h={2.9} look="pink" />
        <Front y={4} shape={[[4.6, 2.6], [3.85, 1.3], [4.35, 1.3], [4.15, 0.35], [4.95, 1.65], [4.45, 1.65], [4.7, 2.6]]} fill="#4b1041" />
      </g>
    </Drawing>
  );
}
