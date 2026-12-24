import './control.css';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';
import PlayInView from '../../../../components/eis/PlayInView';
import Art from './Art';

const VERSIONS = [{ name: 'The dial', art: 'dial' }, { name: 'Falling into place', art: 'dots' }, { name: 'One point of control', art: 'lines' }, { name: 'Scout network', art: 'scout' }] as const;
const BASE = '/design-previews/control-versions';

function Inside({ art }: { art: (typeof VERSIONS)[number]['art'] }) {
  const panel = art === 'scout';
  return (
    <>
      <Art kind={art} />
      <PlayInView className={panel ? 'tc-copy' : 'sc-wrap tc-copy'}>
        <h2>{panel ? <>Take Control <span>of Your AI</span></> : 'Take Control of Your AI'}</h2>
        <p className="sc-lead">Transform your organization with governed AI that scales responsibly.</p>
        <DemoButton className={panel ? 'sc-btn sc-btn-light' : undefined}>Schedule a Demo<Icon name="arrow" /></DemoButton>
      </PlayInView>
    </>
  );
}

/** Review tool only: shows one version, or all of them. The words and the button are the homepage's own. */
export default function Shell({ version }: { version?: number }) {
  return (
    <div className="sc">
      <nav className="tc-bar" aria-label="Design versions">
        {VERSIONS.map((v, i) => <a key={v.name} href={`${BASE}/${i + 1}`} aria-current={version === i + 1 ? 'page' : undefined}><b>{i + 1}</b><span>{v.name}</span></a>)}
        <a href={BASE} aria-current={version ? undefined : 'page'}>All</a>
      </nav>
      <main>
        {VERSIONS.map(({ name, art }, i) => (!version || version === i + 1) && (
          <div key={name}>
            {!version && <p className="tc-label">Version {i + 1}: {name}</p>}
            <section className={`tc tc-${art}`} aria-label={`Version ${i + 1}: ${name}`}>
              {art === 'scout' ? <div className="sc-wrap"><div className="tc-panel"><Inside art={art} /></div></div> : <Inside art={art} />}
            </section>
          </div>
        ))}
      </main>
    </div>
  );
}
