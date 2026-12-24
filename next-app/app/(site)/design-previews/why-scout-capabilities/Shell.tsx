import './capabilities.css';
import PlayInView from '../../../../components/eis/PlayInView';
import K1Foundation from './K1Foundation';
import K2Explorer from './K2Explorer';
import K3Tiles from './K3Tiles';

const VERSIONS = [{ name: 'One foundation', View: K1Foundation }, { name: 'Pick a capability', View: K2Explorer }, { name: 'Seven tiles', View: K3Tiles }];
const BASE = '/design-previews/why-scout-capabilities';

/** Review tool only: shows one version, or all three. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="kc-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="kc-label">Version {i + 1}: {name}</p>}
            <section className="sc-sec kc" aria-label={`Version ${i + 1}: ${name}`}><PlayInView className="sc-wrap"><View /></PlayInView></section>
          </div>
        ))}
      </main>
    </div>
  );
}
