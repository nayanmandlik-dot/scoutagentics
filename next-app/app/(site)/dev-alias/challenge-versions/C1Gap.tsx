import Icon from '../../../../components/ds/Icon';
import { risks } from '../../../../data/home';
import { Foot, Heading, Lead, step } from './parts';

const ADOPTION = 'M0 510C420 495 760 370 1360 60', GOVERNANCE = 'C900 490 500 510 0 520';

/** Version 1. The headline as a picture: adoption climbs, governance trails, and the risks sit in the gap between them. */
export default function C1Gap() {
  return (
    <>
      <div className="c1">
        <div className="c1-copy"><Heading /><Lead /></div>
        <div className="c1-chart" aria-hidden="true">
          <svg viewBox="0 0 1360 560" preserveAspectRatio="none" fill="none">
            <defs><linearGradient id="c1-gap" x1="0" x2="1"><stop offset=".2" stopColor="#fbbf24" stopOpacity="0" /><stop offset="1" stopColor="#fbbf24" stopOpacity=".3" /></linearGradient></defs>
            <path className="c1-fill" d={`${ADOPTION}V460${GOVERNANCE}Z`} fill="url(#c1-gap)" />
            <path className="c1-line c1-gov" pathLength="100" d="M0 520C500 510 900 490 1360 460" />
            <path className="c1-line c1-ado" pathLength="100" d={ADOPTION} />
            <path className="c1-spark" pathLength="100" d={ADOPTION} />
          </svg>
          <b className="c1-name c1-name-ado">AI adoption</b><b className="c1-name c1-name-gov">AI governance</b>
        </div>
        <ul className="c1-risks">{risks.map((r, i) => <li key={r.label} style={step(i)}><Icon name={r.icon} />{r.label}</li>)}</ul>
      </div>
      <Foot />
    </>
  );
}
