'use client';

import { useState } from 'react';
import { at, Box, Drawing } from '../../../../components/agent-studio/iso';
import Icon from '../../../../components/ds/Icon';
import { shifts } from '../why-scout/shifts';
import { Framework, Kicker, Lead, More, vars, With, Without } from './parts';

const TOP = 1.2; // height of the ground on both sides
const plank = (i: number) => ({ x: 3.62 + i * 1.46, y: 1.1, z: TOP - 0.3, w: 1.26, d: 1.9, h: 0.3 });

/** Wireframe 2. Governance as a bridge: five planks, one per shift, carry an agent from risk to trust. */
export default function N2Bridge() {
  const [built, setBuilt] = useState(true);
  const [hot, setHot] = useState(-1);
  const [ax, ay] = at(1.7, 4, 0), [bx, by] = at(12.7, 4, 0);
  return (
    <>
      <div className="n2">
        <div className="n2-copy"><Kicker /><h2><Without />{' '}<With /></h2><Lead /><Framework /><More /></div>
        <div className="n2-art" data-built={built}>
          <Drawing box="-165 -70 690 500">
            <Box x={0} y={0} w={3.4} d={4} h={TOP} look="floor" />
            <Box x={0.4} y={0.4} z={TOP} w={0.8} d={0.8} h={0.8} look="mid" /><Box x={0.4} y={2.6} z={TOP} w={0.8} d={0.8} h={0.8} look="mid" />
            {shifts.map((s, i) => (
              <g key={s.trust}>
                <g className="n2-gap"><Box {...plank(i)} look="forecast" /></g>
                <g className="n2-plank" data-hot={hot === i || undefined} style={vars({ '--i': i })}><Box {...plank(i)} look="lit" /></g>
              </g>
            ))}
            <Box x={11} y={0} w={3.4} d={4} h={TOP} look="floor" />
            <Box x={12.9} y={0.4} z={TOP} w={1} d={1} h={1} look="lit" /><Box x={12.55} y={0.15} z={TOP} w={1.65} d={1.6} h={1.7} look="dome" />
            <g className="n2-agent"><Box x={1.9} y={1.6} z={TOP} w={0.9} d={0.9} h={0.9} look="pale" /></g>
            <text x={ax - 26} y={ay + 34}>AI agents</text><text className="n2-to" x={bx - 26} y={by + 34}>Trusted AI</text>
          </Drawing>
          <button type="button" className="sc-btn sc-btn-quiet" onClick={() => setBuilt(!built)}>{built ? 'Remove governance' : 'Add governance'}</button>
        </div>
      </div>
      <ul className="n2-planks" data-built={built}>
        {shifts.map((s, i) => (
          <li key={s.risk} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(-1)}>
            <p className="n2-from"><Icon name={s.riskIcon} />{s.risk}</p>
            <h3>{s.trust}</h3>
            <p>{s.proof}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
