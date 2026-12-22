import type { Metadata } from 'next';
// Local review page: http://localhost:3000/dev-alias/why-scout-options
// Five candidate designs for the homepage "Why Scout" section. Nothing on the real site imports this folder,
// and scripts/postbuild.mjs removes /dev-alias from the published site.
import '../../../../components/ds/scout.css';
import '../../../../components/home/home.css';
import './options.css';
import OptionBento from './OptionBento';
import OptionMap from './OptionMap';
import OptionRiver from './OptionRiver';
import OptionSplit from './OptionSplit';
import OptionStrip from './OptionStrip';

export const metadata: Metadata = { title: 'Preview: 5 options for the Why Scout section', robots: 'noindex, nofollow' };

const OPTIONS = [
  { name: 'Signal river', kind: 'Step-by-step workflow', Design: OptionRiver },
  { name: 'Signal strip', kind: 'Horizontal process timeline', Design: OptionStrip },
  { name: 'Operations bento', kind: 'Modern bento grid', Design: OptionBento },
  { name: 'Governed workflow map', kind: 'Connected workflow diagram', Design: OptionMap },
  { name: 'Same events, two outcomes', kind: 'Interactive split screen', Design: OptionSplit },
];

export default function Page() {
  return (
    <div className="sc">
      <nav className="wo-nav" aria-label="Design options">
        {OPTIONS.map((o, i) => <a key={o.name} href={`#option-${i + 1}`}><b>{i + 1}</b><span>{o.name}</span></a>)}
      </nav>
      <main className="h-page">
        {OPTIONS.flatMap(({ name, kind, Design }, i) => [
          <div key={name} className="wo-label" id={`option-${i + 1}`}><div className="sc-wrap"><strong>Option {i + 1}: {name}</strong><span>{kind}</span></div></div>,
          <Design key={kind} />,
        ])}
      </main>
    </div>
  );
}
