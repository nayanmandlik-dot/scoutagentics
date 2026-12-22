import { risks } from '../../../../data/home';
import { Foot, Heading, Lead, RiskPicture } from './parts';

/** Version 3. One grid: the message opens it, five picture tiles show the risks, the promise closes it in teal. */
export default function C3Grid() {
  return (
    <div className="c3">
      <div className="c3-head"><Heading /><Lead /></div>
      <ul>{risks.map((r, i) => <li key={r.label} className="sc-card"><RiskPicture of={i} /><h3>{r.label}</h3></li>)}</ul>
      <div className="c3-end"><Foot /></div>
    </div>
  );
}
