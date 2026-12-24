import Icon from '../../../../components/ds/Icon';
import { BuilderArt, Copy, EIS, FlowArt, STAGE_STEPS, STUDIO, vars } from './parts';

const ALERTS = Array.from({ length: 40 }, (_, i) => i);
const KEPT = new Set([5, 11, 18, 24, 31, 38]); // 6 of 40: 85% fewer

/** Version 4. A mosaic: each product has one large tile and two small proof tiles. */
export default function P4Bento() {
  return (
    <div className="p4">
      <article className="sc-card p4-big p4-studio"><Copy of={STUDIO} /><div className="p4-crop"><BuilderArt /></div></article>
      <div className="sc-card p4-tile pv-art p4-life">
        <h4>The full lifecycle</h4>
        <ol>{STAGE_STEPS.map((s, i) => <li key={s.title} style={vars({ '--i': i })}><span><Icon name={s.icon} /></span>{s.title}</li>)}</ol>
      </div>
      <div className="sc-card p4-tile p4-gov">
        <h4>Governed by default</h4>
        <ul>{['Explainable AI', 'Human-in-the-loop controls', 'Policy enforcement'].map((c) => <li key={c}><span><Icon name="check" /></span>{c}</li>)}</ul>
      </div>
      <div className="sc-card p4-tile pv-art p4-noise">
        <h4><b>85%</b> Reduction in Alert Noise</h4>
        <div aria-hidden="true">{ALERTS.map((i) => <i key={i} data-kept={KEPT.has(i) || undefined} style={vars({ '--w': `${(i * 7) % 11 * 0.08}s` })} />)}</div>
      </div>
      <div className="sc-card p4-tile pv-art p4-early">
        <h4><b>15-30 min</b> Incidents forecast before they occur</h4>
        <svg viewBox="0 0 400 110" fill="none" aria-hidden="true"><path className="p4-base" d="M0 96H400" /><path className="p4-past" d="M0 78C40 70 60 84 100 76S170 80 210 68" /><path className="p4-next" pathLength="100" d="M210 68C260 56 290 44 372 16" /><circle className="p4-now" cx="210" cy="68" r="6" /><circle className="p4-hit" cx="372" cy="16" r="8" /></svg>
      </div>
      <article className="sc-card p4-big p4-eis"><Copy of={EIS} /><div className="p4-flow"><FlowArt /></div></article>
    </div>
  );
}
