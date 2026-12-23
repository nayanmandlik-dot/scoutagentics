import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import type { Agent } from './agents';

export const tone = (a: Agent) => ({ '--c': a.color }) as CSSProperties;

export const Head = () => <header className="ha-head"><p className="sc-kicker">The Suite</p><h2>Four purpose-built <span>AI agents</span> for healthcare teams</h2></header>;

export const Flow = ({ a }: { a: Agent }) => (
  <div className="ha-flow">
    <div><h4>Inputs</h4><p>{a.inputs}</p></div>
    <Icon name="arrow" />
    <div><h4>Outputs</h4><p>{a.outputs}</p></div>
  </div>
);
export const Caps = ({ a }: { a: Agent }) => <div className="ha-caps"><h4>Capabilities</h4><ul>{a.caps.map((c) => <li key={c}><Icon name="check" />{c}</li>)}</ul></div>;
export const Guards = ({ a }: { a: Agent }) => <div className="ha-guards"><h4><Icon name="shield" />Guardrails</h4><ul>{a.guards.map((g) => <li key={g}>{g}</li>)}</ul></div>;
