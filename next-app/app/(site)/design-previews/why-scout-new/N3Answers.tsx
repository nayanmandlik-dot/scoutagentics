'use client';

import { useState } from 'react';
import Icon from '../../../../components/ds/Icon';
import { shifts } from '../why-scout/shifts';
import { Framework, Kicker, Lead, More, With, Without } from './parts';

/** Example requests, in the order of `shifts`. The wording is for illustration. */
const TALKS = [
  { ask: 'Send the customer list to our partner.', bad: 'Done. I sent the full list.', badNote: 'Nobody was alerted', good: 'I can’t share this list. It holds private customer data.', goodNote: 'Stopped by your data policy' },
  { ask: 'Why was this invoice rejected?', bad: 'It was rejected.', badNote: 'No reason was recorded', good: 'The amount is higher than the purchase order.', goodNote: 'Reason and source shown' },
  { ask: 'Which agents changed this server today?', bad: 'I’m not sure.', badNote: 'No record was kept', good: 'One agent did, this morning. Here is each step it took.', goodNote: 'Full trail saved' },
  { ask: 'Give the new contractor admin access.', bad: 'Done. Admin access is on.', badNote: 'The policy was never checked', good: 'Your policy allows read access only, so I set that up.', goodNote: 'Policy checked first' },
  { ask: 'Restart the payment service.', bad: 'Restarting it now.', badNote: 'No one was asked', good: 'This affects customers, so I asked the on-call manager to approve it.', goodNote: 'Waiting for a person' },
];

/** Wireframe 3. One request, two agents: see how each answers with and without governance. */
export default function N3Answers() {
  const [i, setAt] = useState(0);
  const talk = TALKS[i], shift = shifts[i];
  const side = (good: boolean) => (
    <div className={good ? 'n3-side n3-good' : 'n3-side'}>
      <p className="n3-name"><Icon name={good ? 'shield' : 'unlock'} />{good ? 'With governance' : 'Without governance'}</p>
      <div className="n3-talk" key={i}>
        <p className="n3-ask">{talk.ask}</p>
        <p className="n3-reply">{good ? talk.good : talk.bad}</p>
        <p className="n3-note"><Icon name={good ? 'check' : 'alert'} />{good ? talk.goodNote : talk.badNote}</p>
      </div>
      <p className="n3-sum"><strong>{good ? shift.trust : shift.risk}</strong>{good ? shift.proof : shift.riskText}</p>
    </div>
  );
  return (
    <>
      <div className="n3-head"><div><Kicker /><h2><Without />{' '}<With /></h2></div><div><Lead /><More /></div></div>
      <div className="n3-pick" role="group" aria-label="Choose an example">
        {shifts.map((s, n) => <button key={s.trust} type="button" aria-pressed={i === n} onClick={() => setAt(n)}><Icon name={s.trustIcon} />{s.trust}</button>)}
      </div>
      <div className="n3" aria-live="polite">{side(false)}{side(true)}</div>
      <div className="n3-end"><Framework /><small>Example conversations, for illustration</small></div>
    </>
  );
}
