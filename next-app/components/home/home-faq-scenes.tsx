import { Box, Drawing } from '../agent-studio/iso';
import { Floor, Route, type Spot } from '../eis/scene-kit';

/** Scenes for homepage questions that the Event Intelligence FAQ does not have. Same kit, floor and colours. */
const CYAN = '#38d5f5';

/** Adopting AI agents: from a plan, to a first agent, to agents across the enterprise. */
export function AdoptScene() {
  return (
    <Drawing box="-216 -28 432 288">
      <Floor />
      <Route color={CYAN} spots={[[0.2, 3], [5.8, 3]]} />
      <Box x={0.4} y={2.4} w={1.2} d={1.2} h={1.1} look="ghost" />
      <Box x={2.3} y={2.4} w={1.2} d={1.2} h={0.5} look="mid" /><Box x={2.3} y={2.4} z={0.5} w={1.2} d={1.2} h={0.6} look="ghost" />
      <Box x={4.45} y={0.7} w={1.1} d={1.1} h={1.1} look="pale" />
      <g className="scene-bob"><Box x={4.3} y={2.3} w={1.4} d={1.4} h={1.9} look="lit" /></g>
      <Box x={4.45} y={4.2} w={1.1} d={1.1} h={1.1} look="pale" />
    </Drawing>
  );
}

/** Mission Control: one place in the middle, joined to every agent around it. */
export function MissionScene() {
  const agents: Spot[] = [[0.4, 0.4], [2.6, 0.4], [0.4, 2.6], [4.8, 0.4], [0.4, 4.8], [4.8, 2.6], [2.6, 4.8], [4.8, 4.8]];
  const agent = ([x, y]: Spot, n: number) => <Box key={`${x}${y}`} x={x} y={y} w={0.8} d={0.8} h={0.75} look={n % 3 === 1 ? 'pale' : 'mid'} />;
  return (
    <Drawing box="-216 -28 432 288">
      <Floor />
      {agents.map(([x, y]) => <Route key={`${x}${y}`} color={CYAN} spots={[[3, 3], [x + 0.4, y + 0.4]]} />)}
      {agents.slice(0, 5).map(agent)}
      <Box x={2} y={2} w={2} d={2} h={0.4} look="mid" />
      <g className="scene-bob"><Box x={2.35} y={2.35} z={0.55} w={1.3} d={1.3} h={1.3} look="lit" /></g>
      {agents.slice(5).map((spot, n) => agent(spot, n + 5))}
    </Drawing>
  );
}

/** AI governance: the agent works inside a clear boundary, watched from every corner. */
export function GovernanceScene() {
  const post = (x: number, y: number) => <g key={`${x}${y}`}><Box x={x} y={y} w={0.5} d={0.5} h={1.1} look="mid" /><Box x={x} y={y} z={1.1} w={0.5} d={0.5} h={0.22} look="pale" /></g>;
  return (
    <Drawing box="-216 -40 432 300">
      <Floor />
      <Route color={CYAN} spots={[[0.65, 0.65], [5.35, 0.65], [5.35, 5.35], [0.65, 5.35], [0.65, 0.65]]} />
      {post(0.4, 0.4)}{post(5.1, 0.4)}{post(0.4, 5.1)}
      <g className="scene-bob"><Box x={2.2} y={2.2} z={0.25} w={1.6} d={1.6} h={1.6} look="lit" /></g>
      <Box x={1.5} y={1.5} w={3} d={3} h={2.6} look="dome" />
      {post(5.1, 5.1)}
    </Drawing>
  );
}

/** Ready-made agents and workflows: a set to choose from, with one picked and running. */
export function ReadyMadeScene() {
  const tiles = [0, 1, 2].flatMap((a) => [0, 1, 2].map((b) => ({ a, b }))).sort((s, t) => s.a + s.b - t.a - t.b);
  return (
    <Drawing box="-216 -28 432 288">
      <Floor />
      <Route color={CYAN} spots={[[3, 3], [3, 6]]} />
      <Route color={CYAN} spots={[[3, 3], [6, 3]]} />
      {tiles.map(({ a, b }) => {
        const [x, y] = [0.5 + a * 1.8, 0.5 + b * 1.8];
        return a === 1 && b === 1
          ? <g key="picked" className="scene-bob"><Box x={x} y={y} z={0.5} w={1.4} d={1.4} h={1.3} look="lit" /><Box x={x + 0.4} y={y + 0.4} z={1.8} w={0.6} d={0.6} h={0.3} look="pale" /></g>
          : <Box key={`${a}${b}`} x={x} y={y} w={1.4} d={1.4} h={0.45} look={(a + b) % 2 ? 'mid' : 'pale'} />;
      })}
    </Drawing>
  );
}
