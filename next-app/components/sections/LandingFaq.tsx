import { MONITORING_FAQS } from '../../data/faqs';
import FaqSection from './FaqSection';

/** FAQ of the advert landing pages. */
export default function LandingFaq() {
  return <FaqSection id="FAQ" title="AI Observability FAQs" items={MONITORING_FAQS} />;
}
