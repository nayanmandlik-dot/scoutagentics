import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import YourCards from './YourCards';
import OneLarge from './OneLarge';
import BigTitles from './BigTitles';
import FiveCircles from './FiveCircles';

const VERSIONS = [
  { name: 'Your cards, moving', View: YourCards },
  { name: 'One large, four small', View: OneLarge },
  { name: 'Big titles', View: BigTitles },
  { name: 'Five circles', View: FiveCircles },
];
const BASE = '/design-previews/promise-benefits-versions';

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
