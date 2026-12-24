'use client';

import './versions.css';
import { useSyncExternalStore } from 'react';
import V1Split from './V1Split';
import V2Rows from './V2Rows';
import V3Shield from './V3Shield';
import V4Story from './V4Story';
import V5Console from './V5Console';

const VERSIONS = [
  { name: 'Split comparison', View: V1Split }, { name: 'Risk vs Trust', View: V2Rows }, { name: 'Transformation', View: V3Shield }, { name: 'Horizontal story', View: V4Story }, { name: 'Governance dashboard', View: V5Console },
];
const BASE = '/design-previews/why-scout-versions';
const KEY = 'why-scout-tone';
const listen = (cb: () => void) => { window.addEventListener('storage', cb); return () => window.removeEventListener('storage', cb); };

/** Review tool only: shows one version, or all five, on the site's dark or light palette. The choice is kept between pages. */
export default function Shell({ version }: { version?: number }) {
  const tone = useSyncExternalStore(listen, () => window.localStorage.getItem(KEY) ?? 'dark', () => 'dark');
  const setTone = (t: string) => { window.localStorage.setItem(KEY, t); window.dispatchEvent(new Event('storage')); };
  const shown = version ? [version] : [1, 2, 3, 4, 5];
  return (
    <div className="sc nv-page" data-tone={tone}>
      <div className="nv-bar">
        <nav aria-label="Design versions">
          {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
          <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
        </nav>
        <div role="group" aria-label="Background">{['dark', 'light'].map((t) => <button key={t} type="button" aria-pressed={tone === t} onClick={() => setTone(t)}>{t === 'dark' ? 'Dark' : 'Light'}</button>)}</div>
      </div>
      <main>
        {shown.map((n) => { const { name, View } = VERSIONS[n - 1]; return <div key={n}>{!version && <p className="nv-label">Version {n}: {name}</p>}<View /></div>; })}
      </main>
    </div>
  );
}
