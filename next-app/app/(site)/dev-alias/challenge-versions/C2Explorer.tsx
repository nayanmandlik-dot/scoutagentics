'use client';

import { useState } from 'react';
import Icon from '../../../../components/ds/Icon';
import { risks } from '../../../../data/home';
import { Foot, Heading, Lead, RiskPicture } from './parts';

/** Version 2. Choose a risk on the left and see what it looks like on the right. */
export default function C2Explorer() {
  const [at, setAt] = useState(0);
  return (
    <>
      <div className="cv-head"><div><Heading /></div><Lead /></div>
      <div className="sc-card c2">
        <ul>
          {risks.map((r, i) => (
            <li key={r.label}>
              <button type="button" aria-pressed={at === i} onClick={() => setAt(i)} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setAt(i); }}>
                <span><Icon name={r.icon} /></span>{r.label}<Icon name="arrow" />
              </button>
            </li>
          ))}
        </ul>
        <div className="c2-stage"><div key={at}><RiskPicture of={at} /></div></div>
      </div>
      <Foot />
    </>
  );
}
