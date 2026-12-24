import './weighted-ring.css';
import PlayInView from '../../../../components/eis/PlayInView';
import Count from './Count';
import { Copy, FACTORS, Readings, vars } from './parts';

const PARTS = FACTORS.map((f, i) => ({ ...f, from: FACTORS.slice(0, i).reduce((sum, x) => sum + x.share, 0) }));

/** 3. One large ring built from the four factors in their real weight; the score stands in the middle. */
export default function WeightedRing() {
  return (
    <section className="pv h3" aria-label="Version 3: The weighted ring">
      <PlayInView className="sc-wrap pv-two pv-play">
        <div><Copy /><Readings /></div>
        <div className="h3-round">
          <svg viewBox="0 0 400 400" aria-hidden="true">
            {PARTS.map(({ name, share, from }, i) => <circle key={name} className="h3-part" style={vars({ '--i': i, '--len': share - 3.4 })} cx="200" cy="200" r="186" pathLength={100} strokeDashoffset={-(from + 1.7)} transform="rotate(-90 200 200)" />)}
            <circle className="h3-in" cx="200" cy="200" r="150" />
          </svg>
          <div><b className="pv-num"><Count to={97} /></b><span>Your team&apos;s RI² score</span></div>
          <ul>{PARTS.map(({ name, share }, i) => <li key={name} style={vars({ '--i': i })}><b>{name}</b>{share}% weight</li>)}</ul>
        </div>
      </PlayInView>
    </section>
  );
}
