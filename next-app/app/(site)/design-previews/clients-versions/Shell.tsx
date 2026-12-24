import './clients.css';
import PlayInView from '../../../../components/eis/PlayInView';
import C1Voice from './C1Voice';
import C2Row from './C2Row';
import C3Open from './C3Open';

const VERSIONS = [{ name: 'One voice', View: C1Voice }, { name: 'Gliding row', View: C2Row }, { name: 'Open grid', View: C3Open }];
const BASE = '/design-previews/clients-versions';

/** Review tool only: shows one version, or all three. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="cv-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="cv-label">Version {i + 1}: {name}</p>}
            <section className="sc-sec cv" aria-label={`Version ${i + 1}: ${name}`}><PlayInView className="sc-wrap"><View /></PlayInView></section>
          </div>
        ))}
      </main>
    </div>
  );
}
