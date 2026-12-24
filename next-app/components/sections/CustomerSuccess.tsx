import { CUSTOMER_STORIES } from '../../data/proof-stories';
import LiveProof from './LiveProof';

/** "Customer success stories" on the solution pages. */
export default function CustomerSuccess() {
  return (
    <LiveProof
      title={<>Customer <span>success stories</span></>}
      lead="See how leading companies are using Scout to prevent outages, reduce MTTR, and deliver exceptional reliability."
      stories={CUSTOMER_STORIES}
    />
  );
}
