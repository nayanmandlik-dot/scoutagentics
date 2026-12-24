import './pillars.css';
import PlayInView from '../../../../components/eis/PlayInView';
import P1Rows from './P1Rows';
import P2Expand from './P2Expand';
import P3Tour from './P3Tour';
import P4Bento from './P4Bento';
import P5Scene from './P5Scene';

const VERSIONS = [
  { name: 'Wide rows', View: P1Rows }, { name: 'Expanding panels', View: P2Expand }, { name: 'Product tour', View: P3Tour }, { name: 'Bento grid', View: P4Bento }, { name: '3D scenes', View: P5Scene },
];
const BASE = '/design-previews/pillars-versions';

/** Review tool only: shows one version, or all five. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="pv-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="pv-label">Version {i + 1}: {name}</p>}
            <section className="sc-sec pv" aria-label={`Version ${i + 1}: ${name}`}><PlayInView className="sc-wrap"><View /></PlayInView></section>
          </div>
        ))}
      </main>
    </div>
  );
}
