import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import LightRun from './LightRun';
import Fan from './Fan';
import NameWeb from './NameWeb';
import BigNames from './BigNames';

const VERSIONS = [
  { name: 'Your pills, moving', View: LightRun },
  { name: 'One source, every domain', View: Fan },
  { name: 'Connected names', View: NameWeb },
  { name: 'Large names', View: BigNames },
];
const BASE = '/design-previews/atp-domains-versions';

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
