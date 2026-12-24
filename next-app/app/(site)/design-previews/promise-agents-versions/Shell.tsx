import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import YourCards from './YourCards';
import OneByOne from './OneByOne';
import AroundBishop from './AroundBishop';
import TeamStrip from './TeamStrip';

const VERSIONS = [
  { name: 'Your cards, moving', View: YourCards },
  { name: 'One at a time', View: OneByOne },
  { name: 'The team circle', View: AroundBishop },
  { name: 'Side-scrolling team', View: TeamStrip },
];
const BASE = '/design-previews/promise-agents-versions';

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
