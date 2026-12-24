import './light-run.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { DOMAINS, Head, vars } from './parts';

/** 1. The page's own pills. One light runs along them, from the first to the last. */
export default function LightRun() {
  return (
    <section className="pv d1" aria-label="Version 1: Your pills, moving">
      <PlayInView className="sc-wrap pv-play">
        <Head />
        <ul>{DOMAINS.map((name, i) => <li key={name} style={vars({ '--i': i })} data-more={i === 9 || undefined}>{i < 9 && <i />}<span>{name}</span></li>)}</ul>
      </PlayInView>
    </section>
  );
}
