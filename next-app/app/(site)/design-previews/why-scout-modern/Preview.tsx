'use client';

import { useState } from 'react';
import GovernedStack from './GovernedStack';

/** Review tool only: shows the section on the site's light or dark palette. */
export default function Preview() {
  const [tone, setTone] = useState('light');
  return (
    <div className="sc" data-tone={tone}>
      <div className="gs-bar">
        <span>Wireframe preview: Why Scout section</span>
        <div role="group" aria-label="Background">
          {['light', 'dark'].map((t) => <button key={t} type="button" aria-pressed={tone === t} onClick={() => setTone(t)}>{t === 'light' ? 'Light' : 'Dark'}</button>)}
        </div>
      </div>
      <main><GovernedStack /></main>
    </div>
  );
}
