import './challenge.css';
import PlayInView from '../../../../components/eis/PlayInView';
import C1Gap from './C1Gap';
import C2Explorer from './C2Explorer';
import C3Grid from './C3Grid';

const VERSIONS = [{ name: 'The widening gap', View: C1Gap }, { name: 'Risk explorer', View: C2Explorer }, { name: 'Picture grid', View: C3Grid }];
const BASE = '/design-previews/challenge-versions';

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
