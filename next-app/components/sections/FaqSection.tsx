'use client';

import { FAQS, type Faq, type SceneName } from '../../data/faqs';
import FaqSplit from '../eis/FaqSplit';
import { GetStartedScene, IntegrationsScene, IntelligenceScene, ReportingScene, SavingsScene, SecurityScene, UnifiedScene } from '../eis/faq-scenes';
import { AdoptScene, GovernanceScene, MissionScene, ReadyMadeScene } from '../home/home-faq-scenes';
import { DependencyScene, PerformanceScene } from '../recodeit/recodeit-faq-scenes';

const SCENES: Record<SceneName, typeof UnifiedScene> = {
  unified: UnifiedScene, intelligence: IntelligenceScene, getStarted: GetStartedScene, integrations: IntegrationsScene, savings: SavingsScene, security: SecurityScene, reporting: ReportingScene,
  adopt: AdoptScene, mission: MissionScene, governance: GovernanceScene, readyMade: ReadyMadeScene, performance: PerformanceScene, dependency: DependencyScene,
};
/** Pictures for questions that do not name one, in order: they suit the seven usual product questions. */
const USUAL: SceneName[] = ['unified', 'intelligence', 'getStarted', 'integrations', 'savings', 'security', 'reporting'];

type Props = { items?: Faq[]; title?: string; description?: string; id?: string };

/** FAQ of the product, solution and landing pages, in the homepage's design. */
export default function FaqSection({ items = FAQS, title, description, id }: Props) {
  return <FaqSplit id={id} title={title} lead={description} items={items.map((faq, i) => ({ ...faq, Scene: SCENES[faq.scene ?? USUAL[i % USUAL.length]] }))} />;
}
