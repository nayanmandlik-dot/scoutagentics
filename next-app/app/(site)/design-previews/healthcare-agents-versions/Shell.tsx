import './agents.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { OneAtATime, OpenRows, StayingPicture } from './Versions';

const VERSIONS = [{ name: 'One at a time', View: OneAtATime }, { name: 'Picture that stays', View: StayingPicture }, { name: 'Open rows', View: OpenRows }];
const BASE = '/design-previews/healthcare-agents-versions';

/** Review tool only: shows one version, or all three. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="ha-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="ha-title">Version {i + 1}: {name}</p>}
            <section className="sc-sec ha" aria-label={`Version ${i + 1}: ${name}`}><PlayInView className="sc-wrap"><View /></PlayInView></section>
          </div>
        ))}
      </main>
    </div>
  );
}
