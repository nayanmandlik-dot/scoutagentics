import { faqs } from '../../data/home';
import FaqSplit from '../eis/FaqSplit';

/** Homepage and healthcare page FAQ: the same questions, in the Event Intelligence page's FAQ design. */
export default function HomeFaq() {
  return <FaqSplit items={faqs} lead="Get answers to common questions about Scout, our AI agents, and the agentic transformation platform." />;
}
