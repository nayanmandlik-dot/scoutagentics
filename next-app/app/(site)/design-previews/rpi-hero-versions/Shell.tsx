import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import YourCard from './YourCard';
import FourSignals from './FourSignals';
import WeightedRing from './WeightedRing';
import CentredDial from './CentredDial';

const VERSIONS = [
  { name: 'Your score card, alive', View: YourCard },
  { name: 'Four signals, one score', View: FourSignals },
  { name: 'The weighted ring', View: WeightedRing },
  { name: 'Centred dial', View: CentredDial },
];
const BASE = '/design-previews/rpi-hero-versions';

/** Review tool only: shows one version, or all four below each other. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <SiteHeader />
      <main className={version ? undefined : 'pv-main'}>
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
