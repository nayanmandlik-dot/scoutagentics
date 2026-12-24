import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import AgentWheel from './AgentWheel';
import SwitchOn from './SwitchOn';
import LitWords from './LitWords';
import FiveDoors from './FiveDoors';
import Lens from './Lens';
import AgentsInSight from './AgentsInSight';
import CompactBanner from './CompactBanner';

const VERSIONS = [
  { name: 'Meet your team', View: AgentWheel },
  { name: 'Flip the switch', View: SwitchOn },
  { name: 'Words in light', View: LitWords },
  { name: 'Five doors', View: FiveDoors },
  { name: 'The Scout lens', View: Lens },
  { name: 'Every agent in sight', View: AgentsInSight },
  { name: 'Compact banner', View: CompactBanner },
];
const BASE = '/design-previews/hook-versions';

/** Review tool only: shows one version, or all seven below each other. */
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
