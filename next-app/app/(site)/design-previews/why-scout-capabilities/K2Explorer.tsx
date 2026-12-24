'use client';

import { useState } from 'react';
import Icon from '../../../../components/ds/Icon';
import { CAPS, Story, Title } from './parts';
import { Scene } from './scenes';

/** Wireframe 2. Choose a capability and the picture shows it. */
export default function K2Explorer() {
  const [on, setOn] = useState(0);
  return (
    <>
      <div className="k2-head kc-copy"><div><Title /></div><div><Story /></div></div>
      <div className="sc-card k2">
        <div className="k2-list">
          <h3>Key capabilities</h3>
          <ul>{CAPS.map((c, i) => <li key={c.label}><button type="button" aria-pressed={on === i} onClick={() => setOn(i)}><Icon name={c.icon} />{c.label}</button></li>)}</ul>
        </div>
        <div className="k2-art" key={on}><Scene n={on} /></div>
      </div>
    </>
  );
}
