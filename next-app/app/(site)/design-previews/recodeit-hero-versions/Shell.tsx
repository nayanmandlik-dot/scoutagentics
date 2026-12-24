import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import CodeLens from './CodeLens';
import ChoosePath from './ChoosePath';
import LivingMap from './LivingMap';
import FileJourney from './FileJourney';
import AskCode from './AskCode';

const VERSIONS = [
  { name: 'Code lens', View: CodeLens },
  { name: 'Choose your path', View: ChoosePath },
  { name: 'Living map', View: LivingMap },
  { name: "One file's journey", View: FileJourney },
  { name: 'Ask your code', View: AskCode },
];
const BASE = '/design-previews/recodeit-hero-versions';

/** Review tool only: shows one version, or all five below each other. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600&display=swap" />
      <SiteHeader />
      <main>
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="rv-title">Version {i + 1}: {name}</p>}
            <View />
          </div>
        ))}
      </main>
      <nav className="rv-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
    </div>
  );
}
