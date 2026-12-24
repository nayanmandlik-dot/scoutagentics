import './big-names.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { DOMAINS, Head, vars } from './parts';

/** 4. Only words: the names in large type, with a soft light that moves from one to the next. */
export default function BigNames() {
  return (
    <section className="pv d4" aria-label="Version 4: Large names">
      <PlayInView className="sc-wrap pv-play">
        <Head />
        <ul>{DOMAINS.map((name, i) => <li key={name} style={vars({ '--i': i })}><span>{name}</span></li>)}</ul>
      </PlayInView>
    </section>
  );
}
