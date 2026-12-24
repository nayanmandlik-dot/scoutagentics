import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import YourForm from './YourForm';
import Engine from './Engine';
import Between from './Between';
import Network from './Network';
import Drift from './Drift';

const VERSIONS = [
  { name: 'Your layout, alive', View: YourForm },
  { name: 'Promise engine', View: Engine },
  { name: 'Promises meet', View: Between },
  { name: 'Agent network', View: Network },
  { name: 'Drift and return', View: Drift },
];
const BASE = '/design-previews/promise-hero-versions';

/** Review tool only: shows one version, or all five below each other. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <SiteHeader />
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="ph-title">Version {i + 1}: {name}</p>}
            <View />
          </div>
        ))}
      </main>
      <nav className="ph-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
    </div>
  );
}
