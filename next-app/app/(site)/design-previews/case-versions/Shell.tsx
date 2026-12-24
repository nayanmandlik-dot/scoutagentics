import './shared.css';
import SiteHeader from '../../../../components/ds/SiteHeader';
import OpenStory from './OpenStory';
import ResultsBoard from './ResultsBoard';
import StoryDeck from './StoryDeck';
import SideSlider from './SideSlider';

const VERSIONS = [
  { name: 'Open a story', View: OpenStory },
  { name: 'Results board', View: ResultsBoard },
  { name: 'Story deck', View: StoryDeck },
  { name: 'Side slider', View: SideSlider },
];
const BASE = '/design-previews/case-versions';

/** Review tool only: shows one version, or all of them below each other. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <SiteHeader />
      <main className="cv-main">
        {VERSIONS.map(({ name, View }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="cv-title">Version {i + 1}: {name}</p>}
            <View />
          </div>
        ))}
      </main>
      <nav className="cv-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
    </div>
  );
}
