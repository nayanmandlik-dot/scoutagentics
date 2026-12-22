'use client';

import { useState } from 'react';
import { at, Box, Drawing } from '../../../../components/agent-studio/iso';
import Icon from '../../../../components/ds/Icon';
import { CAPS, Story, Title, vars } from './parts';

const BASE = 1.35;
const [tx, ty] = at(0.55, 6, BASE / 2);
// Two columns of three, as in the list below the drawing; drawn from back to front.
const BLOCKS = CAPS.slice(0, 6).map((c, i) => ({ ...c, i, x: 0.55 + Math.floor(i / 2) * 2.85, y: 0.5 + (i % 2) * 2.75 })).sort((a, b) => a.x + a.y - b.x - b.y);

/** Wireframe 1. Six capabilities stand on the seventh: a base with "Built on Promise Theory" written on it. */
export default function K1Foundation() {
  const [hot, setHot] = useState(-1);
  const watch = (i: number) => ({ onPointerEnter: () => setHot(i), onPointerLeave: () => setHot(-1), 'data-hot': hot === i || undefined });
  return (
    <div className="k1">
      <div className="kc-copy"><Title /><Story /></div>
      <div className="sc-card k1-panel">
        <h3>Key capabilities</h3>
        <Drawing box="-216 -122 535 432">
          <g className="k1-base" {...watch(6)}>
            <Box x={0} y={0} w={9} d={6} h={BASE} look="floor" />
            <text transform={`matrix(.866 .5 0 1 ${tx.toFixed(1)} ${ty.toFixed(1)})`} dy="9">{CAPS[6].label}</text>
          </g>
          {BLOCKS.map(({ icon, i, x, y }) => {
            const [cx, cy] = at(x + 1.15, y + 1.15, BASE + 1.1);
            return (
              <g key={icon} className="k1-block" style={vars({ '--i': i })} {...watch(i)}>
                <Box x={x} y={y} z={BASE} w={2.3} d={2.3} h={1.1} look="mid" />
                <g className="k1-on"><Box x={x} y={y} z={BASE} w={2.3} d={2.3} h={1.1} look="lit" /></g>
                <g transform={`matrix(1.9 1.1 -1.9 1.1 ${cx.toFixed(1)} ${cy.toFixed(1)}) translate(-10 -10)`}><svg width="20" height="20" viewBox="0 0 24 24"><Icon name={icon} /></svg></g>
              </g>
            );
          })}
        </Drawing>
        <ul>{CAPS.map((c, i) => <li key={c.label} {...watch(i)}><span className="sc-chip"><Icon name={c.icon} /></span>{c.label}</li>)}</ul>
      </div>
    </div>
  );
}
