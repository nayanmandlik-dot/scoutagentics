import './start.css';
import { KeptCards, OnePath, SideList } from './Versions';

const VERSIONS = [{ name: 'Your cards, moving', View: KeptCards }, { name: 'One path', View: OnePath }, { name: 'Side list', View: SideList }];
const BASE = '/design-previews/healthcare-start-versions';

/** Review tool only: shows one version, or all three. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="hw-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && <div key={name}>{!version && <p className="hw-title">Version {i + 1}: {name}</p>}<View /></div>)}
      </main>
    </div>
  );
}
