import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import YourCards from './YourCards';
import OnePromise from './OnePromise';
import BrainOrPromises from './BrainOrPromises';
import ThreeProofs from './ThreeProofs';

const VERSIONS = [
  { name: 'Your cards, moving', View: YourCards },
  { name: 'One promise, three stops', View: OnePromise },
  { name: 'Central brain or promises', View: BrainOrPromises },
  { name: 'One picture, three ideas', View: ThreeProofs },
];
const BASE = '/design-previews/promise-what-versions';

/** Review tool only: shows one version, or all four below each other. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <SiteHeader />
      <main className="pv-main">
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="pv-title">Version {i + 1}: {name}</p>}
            <View />
          </div>
        ))}
      </main>
      <nav className="pv-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
    </div>
  );
}
