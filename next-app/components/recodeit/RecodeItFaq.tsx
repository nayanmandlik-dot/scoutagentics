'use client';

import FaqSplit from '../eis/FaqSplit';
import { ConversionScene, DependencyScene, MaskingScene, OverviewScene, PerformanceScene } from './recodeit-faq-scenes';

const FAQS = [
  { Scene: OverviewScene, question: 'What is RecodeIT?', answer: 'RecodeIT helps teams analyze legacy COBOL applications, understand dependencies, identify performance issues, and plan improvements.' },
  { Scene: DependencyScene, question: 'How does RecodeIT help teams understand legacy code?', answer: 'RecodeIT provides code analysis, dependency mapping, application insights, and AI-assisted explanations to help developers understand existing applications.' },
  { Scene: PerformanceScene, question: 'Can RecodeIT help improve mainframe application performance?', answer: 'Yes. RecodeIT helps analyze job logs, CPU usage, and database calls to identify recurring issues and performance improvement opportunities.' },
  { Scene: ConversionScene, question: 'Does RecodeIT support COBOL code refactoring and conversion?', answer: 'RecodeIT helps teams analyze existing COBOL applications and plan upgrades, refactoring, and language conversion according to their business needs.' },
  { Scene: MaskingScene, question: 'How does RecodeIT protect sensitive company data?', answer: 'RecodeIT uses file masking to remove sensitive information before AI processing. Its approach is designed to prevent raw company data from being sent to AI.' },
];

/** RecodeIT page FAQ. */
export default function RecodeItFaq() {
  return <FaqSplit items={FAQS} lead="Get answers to common questions about RecodeIT, our legacy analysis approach, and how we protect your data." />;
}
