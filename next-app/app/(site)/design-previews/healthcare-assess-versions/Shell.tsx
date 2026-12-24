import './assess.css';
import { KeptCards, OpenSpace, WideCards } from './Versions';

const VERSIONS = [{ name: 'Your cards, moving', View: KeptCards }, { name: 'Open space', View: OpenSpace }, { name: 'Wide cards', View: WideCards }];
const BASE = '/design-previews/healthcare-assess-versions';

/** Review tool only: shows one version, or all three. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="hs-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && <div key={name}>{!version && <p className="hs-title">Version {i + 1}: {name}</p>}<View /></div>)}
      </main>
    </div>
  );
}
