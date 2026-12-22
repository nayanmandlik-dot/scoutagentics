import { at, Box, Drawing, FLOOR, type Look } from '../../../../components/agent-studio/iso';
import Icon from '../../../../components/ds/Icon';
import { shifts } from '../why-scout/shifts';
import { Framework, Kicker, Lead, More, vars, With, Without } from './parts';

/** Broken ground: x, y, z of each piece, then its cubes: x, y, size, look, tilt in degrees. */
const PIECES: { at: [number, number, number]; cubes: [number, number, number, Look, number][] }[] = [
  { at: [0, 0, 0.3], cubes: [[0.5, 0.5, 1.1, 'dim', -7], [1.9, 1.5, 0.8, 'amber', 12]] },
  { at: [4, -0.5, 0.9], cubes: [[0.9, 0.7, 1.3, 'amber', 9]] },
  { at: [-0.5, 4, -0.2], cubes: [[0.6, 0.8, 0.9, 'amber', -14], [1.9, 0.5, 0.8, 'dim', 6]] },
  { at: [4.2, 4, 0], cubes: [[0.4, 0.5, 0.9, 'dim', 10], [1.6, 1.4, 1.2, 'incident', -11]] },
];
const Broken = () => (
  <Drawing box="-270 -110 540 430">
    {PIECES.map(({ at: [x, y, z], cubes }, i) => (
      <g key={i} className="n1-drift" style={vars({ '--i': i })}>
        <Box x={x} y={y} z={z} w={3.1} d={3.1} h={FLOOR} look="floor" />
        {cubes.map(([u, v, s, look, tilt]) => {
          const [cx, cy] = at(x + u + s / 2, y + v + s / 2, z + FLOOR + s / 2);
          return <g key={`${u}${v}`} transform={`rotate(${tilt} ${cx.toFixed(1)} ${cy.toFixed(1)})`}><Box x={x + u} y={y + v} z={z + FLOOR} w={s} d={s} h={s} look={look} /></g>;
        })}
      </g>
    ))}
  </Drawing>
);

const SPOTS = [0.9, 3, 5.1];
const Orderly = () => {
  const [bx, by] = at(6.7, 6.7, 1.5);
  return (
    <Drawing box="-270 -110 540 430">
      <Box x={0} y={0} w={7} d={7} h={FLOOR} look="floor" />
      {SPOTS.map((n) => <Box key={`x${n}`} x={0.9} y={n + 0.42} z={FLOOR} w={5.2} d={0.16} h={0.05} look="lit" />)}
      {SPOTS.map((n) => <Box key={`y${n}`} x={n + 0.42} y={0.9} z={FLOOR} w={0.16} d={5.2} h={0.05} look="lit" />)}
      {SPOTS.flatMap((x, i) => SPOTS.map((y, j) => ({ x, y, main: i === 1 && j === 1 }))).sort((a, b) => a.x + a.y - b.x - b.y).map(({ x, y, main }) => (
        <g key={`${x}${y}`} className={main ? 'n1-main' : undefined}><Box x={x} y={y} z={FLOOR} w={1} d={1} h={main ? 1.7 : 1} look={main ? 'lit' : 'mid'} /></g>
      ))}
      <Box x={0.3} y={0.3} z={FLOOR} w={6.4} d={6.4} h={2.5} look="dome" />
      <g transform={`translate(${bx.toFixed(0)} ${by.toFixed(0)})`}><circle r="21" fill="#071823" stroke="#a6effc" strokeWidth="1.8" /><path d="M-9 0l6 7 12-14" fill="none" stroke="#38d5f5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
    </Drawing>
  );
};

/** Wireframe 1. The two sentences as two places: broken ground with loose agents, and one connected, protected platform. */
export default function N1Worlds() {
  return (
    <>
      <div className="n1-top"><Kicker /><Lead /></div>
      <div className="n1">
        <div className="n1-art"><Broken /></div>
        <div className="n1-art"><Orderly /></div>
        <h2><Without />{' '}<With /></h2>
        <ul className="n1-list n1-bad">{shifts.map((s) => <li key={s.risk}><Icon name={s.riskIcon} />{s.risk}</li>)}</ul>
        <ul className="n1-list">{shifts.map((s) => <li key={s.trust}><Icon name="check" />{s.trust}</li>)}</ul>
      </div>
      <div className="n1-end"><Framework /><More /></div>
    </>
  );
}
