import './hero.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Copy } from './parts';
import { Centre, Flow, Heartbeat } from './Versions';

const VERSIONS = [{ name: 'Drafts to sign-off', key: 'flow', View: Flow }, { name: 'Person at the centre', key: 'centre', View: Centre }, { name: 'Heartbeat', key: 'beat', View: Heartbeat }];
const BASE = '/design-previews/healthcare-hero-versions';

/** Review tool only: shows one version, or all three. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="hv-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, key, View }, i) => (!version || version === i + 1) && (
          <div key={key}>
            {!version && <p className="hv-title">Version {i + 1}: {name}</p>}
            <section className="hv" aria-label={`Version ${i + 1}: ${name}`}><PlayInView className={`sc-wrap hv-grid hv-${key}`}><Copy /><View /></PlayInView></section>
          </div>
        ))}
      </main>
    </div>
  );
}
