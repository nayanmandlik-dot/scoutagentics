'use client';

import { useState } from 'react';
import Icon, { type IconName } from '../../../../components/ds/Icon';
import { Heading, Kicker, Lead, More, vars } from './shared';

const PAIRS: { risk: string; riskText: string; trust: string; trustText: string; proof: string; icon: IconName }[] = [
  { risk: 'Data exposure', riskText: 'Sensitive data goes where it shouldn’t, and nobody notices.', trust: 'Security', trustText: 'You decide what every agent can reach, and it stays inside those limits.', proof: 'Enterprise-grade security', icon: 'shield' },
  { risk: 'Unexplained decisions', riskText: 'An agent acts, and no one can say why.', trust: 'Transparency', trustText: 'Every action comes with its reason, in words people understand.', proof: 'Explainable AI', icon: 'bulb' },
  { risk: 'No visibility', riskText: 'Agents run where nobody is looking.', trust: 'Accountability', trustText: 'Each decision can be followed from the first request to the result.', proof: 'Agent traceability', icon: 'route' },
  { risk: 'Ignored policies', riskText: 'The rules exist, but nothing makes agents follow them.', trust: 'Compliance', trustText: 'Policies are applied before an agent acts, not after.', proof: 'Policy enforcement', icon: 'clipboard' },
  { risk: 'Uncontrolled AI', riskText: 'Agents make big changes with no one able to step in.', trust: 'Control', trustText: 'People approve what matters and can stop an agent at any time.', proof: 'Human-in-the-loop controls', icon: 'user' },
];

/** Version 2. Large type rows: each risk opens into the trust that replaces it. */
export default function V2Rows() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sc-sec nv v2">
      <div className="sc-wrap">
        <Kicker />
        <div className="nv-head"><Heading /><div><Lead /><More /></div></div>
        <ul className="v2-rows">
          {PAIRS.map((p, i) => (
            <li key={p.risk} data-open={i === open || undefined} style={vars({ '--i': i })}>
              <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)}>
                <span className="v2-risk">{p.risk}</span>
                <span className="v2-line" aria-hidden="true"><i /><Icon name="arrow" /></span>
                <span className="h-sr"> becomes </span>
                <span className="v2-trust">{p.trust}</span>
              </button>
              <div className="v2-more"><div>
                <p>{p.riskText}</p>
                <div><p>{p.trustText}</p><p className="v2-proof"><Icon name={p.icon} />{p.proof}</p></div>
              </div></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
