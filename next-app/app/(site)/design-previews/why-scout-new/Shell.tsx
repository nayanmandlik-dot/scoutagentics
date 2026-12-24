import './new.css';
import PlayInView from '../../../../components/eis/PlayInView';
import N1Worlds from './N1Worlds';
import N2Bridge from './N2Bridge';
import N3Answers from './N3Answers';

const VERSIONS = [{ name: 'Two worlds', View: N1Worlds }, { name: 'The bridge', View: N2Bridge }, { name: 'Two answers', View: N3Answers }];
const BASE = '/design-previews/why-scout-new';

/** Review tool only: shows one version, or all three. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="nw-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="nw-label">Version {i + 1}: {name}</p>}
            <section className="sc-sec nw" aria-label={`Version ${i + 1}: ${name}`}><PlayInView className="sc-wrap"><View /></PlayInView></section>
          </div>
        ))}
      </main>
    </div>
  );
}
