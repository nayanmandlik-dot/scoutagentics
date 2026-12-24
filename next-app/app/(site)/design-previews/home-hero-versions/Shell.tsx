import './hero.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import { DotWaves, FineLines, LabelledRings, LightPanel, Refined } from './Versions';

const VERSIONS = [
  { name: 'Your hero, refined', View: Refined },
  { name: 'Fine lines', View: FineLines },
  { name: 'Light panel', View: LightPanel },
  { name: 'Rings with labels', View: LabelledRings },
  { name: 'Dot waves', View: DotWaves },
];
const BASE = '/design-previews/home-hero-versions';

/** Review tool only: shows one version, or all of them below each other. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <SiteHeader />
      <main className="hh-main">
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="hh-title-bar">Version {i + 1}: {name}</p>}
            <View />
          </div>
        ))}
      </main>
      <nav className="hh-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
    </div>
  );
}
