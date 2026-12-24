import type { ReactNode } from 'react';
import { Box, Drawing, FLOOR as F } from '../../../../components/agent-studio/iso';
import { vars } from './parts';

const Floor = () => <Box x={0} y={0} w={6} d={4} h={F} look="floor" />;

/** One small picture per capability, in the order of CAPS. */
const SCENES: ReactNode[] = [
  // Explainable AI: a clear agent, with the layers of its reasoning in view
  <>
    <Floor />
    {[0, 1, 2].map((i) => <g key={i} className="kc-layer" style={vars({ '--i': i })}><Box x={2.2} y={1.2} z={F + 0.2 + i * 0.75} w={1.6} d={1.6} h={0.36} look={i === 1 ? 'pale' : 'lit'} /></g>)}
    <Box x={1.9} y={0.9} z={F} w={2.2} d={2.2} h={2.5} look="dome" />
  </>,
  // Human-in-the-loop controls: the agent waits at the line until the person beside it lets it through
  <>
    <Floor />
    <Box x={3.6} y={0.1} z={F} w={0.75} d={0.75} h={1.15} look="pale" /><Box x={3.73} y={0.23} z={F + 1.25} w={0.5} d={0.5} h={0.5} look="pale" />
    <Box x={2.95} y={1.8} z={F} w={0.35} d={2} h={0.05} look="amber" /><g className="kc-ok"><Box x={2.95} y={1.8} z={F} w={0.35} d={2} h={0.05} look="lit" /></g>
    <Box x={4.4} y={2.55} z={F} w={1.1} d={1.1} h={0.05} look="plan" />
    <g className="kc-wait"><Box x={0.45} y={2.6} z={F} w={1} d={1} h={1} look="lit" /></g>
  </>,
  // Policy enforcement: agents that follow the policy pass the wall, the one that doesn't is stopped
  <>
    <Floor />
    <g className="kc-stop"><Box x={0.9} y={0.3} z={F} w={0.85} d={0.85} h={0.85} look="amber" /></g>
    <Box x={3} y={0} z={F} w={0.4} d={1.45} h={1.2} look="mid" />
    <Box x={0.5} y={1.75} z={F} w={0.85} d={0.85} h={0.85} look="lit" />
    <Box x={3} y={1.45} z={F} w={0.4} d={1.4} h={0.06} look="lit" />
    <Box x={4.5} y={1.75} z={F} w={0.85} d={0.85} h={0.85} look="lit" />
    <Box x={3} y={2.85} z={F} w={0.4} d={1.15} h={1.2} look="mid" />
  </>,
  // Agent traceability: every step the agent took stays marked on the ground
  <>
    <Floor />
    {[[0.35, 0.4], [1.4, 0.4], [2.45, 0.4], [2.45, 1.45], [2.45, 2.5], [3.5, 2.5]].map(([x, y], i) => (
      <g key={i}><Box x={x} y={y} z={F} w={0.8} d={0.8} h={0.1} look="dim" /><g className="kc-step" style={vars({ '--i': i })}><Box x={x} y={y} z={F} w={0.8} d={0.8} h={0.1} look="lit" /></g></g>
    ))}
    <Box x={4.55} y={2.4} z={F} w={1} d={1} h={1} look="pale" />
  </>,
  // Enterprise-grade security: the agent inside two layers of protection
  <>
    <Floor />
    <Box x={2.35} y={1.35} z={F} w={1.3} d={1.3} h={1.2} look="lit" />
    <Box x={1.85} y={0.85} z={F} w={2.3} d={2.3} h={1.9} look="dome" />
    <g className="kc-guard"><Box x={1.35} y={0.35} z={F} w={3.3} d={3.3} h={2.4} look="ghost" /></g>
  </>,
  // Swarm intelligence: many small agents moving as one
  <>
    <Floor />
    {Array.from({ length: 15 }, (_, n) => {
      const x = n % 5, y = Math.floor(n / 5);
      return { x, y, look: (['lit', 'mid', 'pale'] as const)[(x + 2 * y) % 3] };
    }).sort((a, b) => a.x + a.y - b.x - b.y).map(({ x, y, look }) => (
      <g key={`${x}${y}`} className="kc-swarm" style={vars({ '--i': x + y })}><Box x={0.4 + x * 1.1} y={0.45 + y * 1.15} z={F + 0.35} w={0.75} d={0.75} h={0.62} look={look} /></g>
    ))}
  </>,
  // Built on Promise Theory: two agents, each making its own half of the connection
  <>
    <Box x={-0.3} y={0.8} w={2.2} d={2.4} h={0.6} look="floor" /><Box x={0.2} y={1.45} z={0.6} w={1.1} d={1.1} h={1.1} look="lit" />
    <g className="kc-vow" style={vars({ '--d': -1 })}><Box x={1.9} y={1.6} z={0.3} w={1.1} d={0.8} h={0.3} look="lit" /></g>
    <g className="kc-vow" style={vars({ '--d': 1 })}><Box x={3} y={1.6} z={0.3} w={1.1} d={0.8} h={0.3} look="pale" /></g>
    <Box x={4.1} y={0.8} w={2.2} d={2.4} h={0.6} look="floor" /><Box x={4.7} y={1.45} z={0.6} w={1.1} d={1.1} h={1.1} look="pale" />
  </>,
];
export const Scene = ({ n }: { n: number }) => <Drawing box="-152 -88 372 306">{SCENES[n]}</Drawing>;
