import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import { Copy, LABEL, STEPS, Title, Words } from './parts';

export { default as OneDocument } from './OneDocument';
const n = (i: number) => ({ '--n': i }) as CSSProperties;

/** 2. A light travels one path: it is checked at each stop and ends with a person. */
export function ReviewPath() {
  return (
    <div className="hr2">
      <div className="hr2-top"><div><Title /></div><Words /></div>
      <h3>{LABEL}</h3>
      <ol>{STEPS.map((s, i) => <li key={s.text} style={n(i)}><span><Icon name={s.icon} />{i === 3 && <b><Icon name="check" /></b>}</span><p>{s.text}</p></li>)}</ol>
    </div>
  );
}

/** 3. Today's card, kept as it is, with the review moving through its rows. */
export function LivingCard() {
  return (
    <div className="hr3">
      <Copy />
      <div className="hr3-card">
        <h3>{LABEL}</h3>
        <ol>{STEPS.map((s, i) => <li key={s.text} style={n(i)}><b>{i + 1}</b><span>{s.text}</span><i><Icon name={i === 3 ? 'check' : s.icon} /></i></li>)}</ol>
      </div>
    </div>
  );
}
