'use client';

import { faqs } from '../../data/home';
import FaqSplit from '../eis/FaqSplit';
import { GetStartedScene, IntegrationsScene, IntelligenceScene, ReportingScene, SecurityScene, UnifiedScene } from '../eis/faq-scenes';
import { AdoptScene, GovernanceScene, MissionScene, ReadyMadeScene } from './home-faq-scenes';

/** One scene per question, in the order of `faqs` in data/home.ts. */
const SCENES = [UnifiedScene, IntelligenceScene, AdoptScene, ReportingScene, MissionScene, GovernanceScene, IntegrationsScene, ReadyMadeScene, GetStartedScene, SecurityScene];
const ITEMS = faqs.map((faq, i) => ({ ...faq, Scene: SCENES[i % SCENES.length] }));

/** Homepage and healthcare page FAQ: the same questions, in the Event Intelligence page's FAQ design. */
export default function HomeFaq() {
  return <FaqSplit items={ITEMS} lead="Get answers to common questions about Scout, our AI agents, and the agentic transformation platform." />;
}
