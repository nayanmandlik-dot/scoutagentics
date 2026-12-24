import './proof.css';
import CaseRows from './CaseRows';
import LiveProof from './LiveProof';
import { BigPicture, StoryPath, ResultsFirst } from './Versions';

const VERSIONS = [{ name: 'Big picture', View: BigPicture }, { name: 'Story path', View: StoryPath }, { name: 'Results first', View: ResultsFirst }, { name: 'Live proof', View: LiveProof }, { name: 'Case Study 1, 2, 3', View: CaseRows }];
const BASE = '/design-previews/healthcare-proof-versions';

/** Review tool only: shows one version, or all of them. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="hp-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && <div key={name}>{!version && <p className="hp-title">Version {i + 1}: {name}</p>}<View /></div>)}
      </main>
    </div>
  );
}
