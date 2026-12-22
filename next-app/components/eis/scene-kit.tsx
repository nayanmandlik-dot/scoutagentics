import './scene-kit.css';
import { at, Box } from '../agent-studio/iso';

/** Shared parts for the 3D scenes. Each scene stands on a 6 by 6 floor. */
export type Spot = [number, number];
export const Floor = () => <Box x={0} y={0} z={-0.3} w={6} d={6} h={0.3} look="floor" />;

/** A line on the floor with a pulse running along it. */
export function Route({ spots, color }: { spots: Spot[]; color: string }) {
  const d = `M${spots.map(([x, y]) => at(x, y, 0.02).map((n) => n.toFixed(1)).join(' ')).join('L')}`;
  return (
    <g fill="none" stroke={color} strokeWidth={3.5} strokeLinejoin="round">
      <path d={d} strokeOpacity={0.28} />
      <path className="scene-run" pathLength={100} d={d} />
    </g>
  );
}

/** A flat shape on the front of a box. Points are [x, z]; y is the box's front edge. */
export function Front({ y, shape, fill, opacity }: { y: number; shape: [number, number][]; fill: string; opacity?: number }) {
  return <polygon points={shape.map(([x, z]) => at(x, y, z).map((n) => n.toFixed(1)).join(',')).join(' ')} fill={fill} opacity={opacity} />;
}
export const rect = (x: number, X: number, z: number, Z: number): [number, number][] => [[x, Z], [X, Z], [X, z], [x, z]];

/** A coin (or, as an outline, a removed part of the stack) standing on the floor. */
export function Coin({ x, z, h, look }: { x: number; z: number; h: number; look: 'green' | 'lit' | 'pale' | 'outline' }) {
  const [cx, bottom] = at(x, 2.5, z);
  const top = at(x, 2.5, z + h)[1];
  const [rx, ry] = [27.4, 15.8];
  const [side, face] = { green: ['#86ecaa', '#d6ffe3'], lit: ['#2cc4ea', '#a6effc'], pale: ['#c9e9f1', '#f3fcfe'], outline: ['rgba(56,213,245,.03)', 'rgba(56,213,245,.05)'] }[look];
  return (
    <g stroke={look === 'outline' ? 'rgba(139,233,251,.55)' : 'none'} strokeWidth={1.4} strokeDasharray="4 4">
      <path d={`M${(cx - rx).toFixed(1)} ${top.toFixed(1)}V${bottom.toFixed(1)}A${rx} ${ry} 0 0 0 ${(cx + rx).toFixed(1)} ${bottom.toFixed(1)}V${top.toFixed(1)}`} fill={side} />
      <ellipse cx={cx.toFixed(1)} cy={top.toFixed(1)} rx={rx} ry={ry} fill={face} />
    </g>
  );
}
