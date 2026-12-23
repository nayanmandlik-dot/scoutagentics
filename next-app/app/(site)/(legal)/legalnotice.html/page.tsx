import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import { LegalCard, LegalHero, LegalStack } from '../../../../components/sections/LegalDoc';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';

export const metadata: Metadata = {
  title: 'Scout Legal Notice & Intellectual Property Rights',
  description: 'Read the official Scout Legal Notice outlining trademarks, copyrights, patents, and intellectual property rights protected by A&I Solutions.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/legalnotice.html' },
  openGraph: {
    title: 'Scout Legal Notice & Intellectual Property Rights',
    description: 'Read the official Scout Legal Notice outlining trademarks, copyrights, patents, and intellectual property rights protected by A&I Solutions.',
  },
  twitter: {
    title: 'Scout Legal Notice & Intellectual Property Rights',
    description: 'Read the official Scout Legal Notice outlining trademarks, copyrights, patents, and intellectual property rights protected by A&I Solutions.',
  },
  other: { title: 'Scout Legal Notice & Intellectual Property Rights' },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      {" "}
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-article" id="pg-legalnotice">
        <div className="policy-bg-wrap ldoc">
          <LegalHero title={'Intellectual Property & Rights Notice'} meta="Last updated: November 2026" />
          <LegalStack>
              <LegalCard id="ownership" num={1} title="Ownership of Content">
                <p>
                  {"All content associated with Scout— including software, algorithms, scoring systems, documentation, designs, workflows, brand assets, agent personas, naming conventions, training materials, and visual depictions — is the exclusive property of A&I Solutions, Inc. unless explicitly stated otherwise."}
                </p>
                <p>
                  {"© 2025–2026 A&I Solutions, Inc. All rights reserved."}
                </p>
                <p>
                  Unauthorized reproduction, distribution, modification, or creation of derivative works is strictly prohibited.
                </p>
              </LegalCard>
              <LegalCard id="trademarks" num={2} title={"Trademarks & Service Marks"}>
                <p>
                  {"The following names, marks, and brand identities are trademarks or service marks of "}
                  <b>
                    {"A&I Solutions, Inc.:"}
                  </b>
                </p>
                <ul>
                  <li>
                    Scout™
                  </li>
                  <li>
                    AI²™ (Agentic Integrity Index)
                  </li>
                  <li>
                    RI²™ (Reliability Intelligence Index)
                  </li>
                  <li>
                    Agentic Army™
                  </li>
                  <li>
                    Promise Theory for Autonomous Agents™
                  </li>
                </ul>
                <p>
                  Additional trademarks include names, voices, behaviors, personality styles, themes, and visual depictions of enterprise-grade Scout agents.
                </p>
                <p>
                  {"Use of A&I Solutions trademarks without written authorization is prohibited and may constitute infringement and unfair competition."}
                </p>
              </LegalCard>
              <LegalCard id="agent-personas" num={3} title={"Proprietary Agent Personas & Family Series Marks"}>
                <p>
                  {"Scout’s agents — including their names, lore, design identities, graphical representations, and textual personalities — are protected under a "}
                  <strong>
                    family series trademark structure
                  </strong>
                  {" and additional IP filings."}
                </p>
                <p>
                  This applies to all past, present, and future members of the Scout agent family,whether or not individually listed publicly.
                </p>
                <p>
                  No third party may:
                </p>
                <ul>
                  <li>
                    Create derivative agents
                  </li>
                  <li>
                    Replicate the personality, naming conventions, or artistic depictions
                  </li>
                  <li>
                    Use similar agent branding that may cause confusion
                  </li>
                  <li>
                    Reskin or white-label Scout agents without written authorization
                  </li>
                </ul>
              </LegalCard>
              <LegalCard id="trade-secrets" num={4} title="Trade Secrets">
                <p>
                  The following categories are protected as trade secrets under applicable U.S. and international law:
                </p>
                <ul>
                  <li>
                    The logic, mathematics, and factors used in the AI² scoring system
                  </li>
                  <li>
                    The formulas and heuristics used in the RI² scoring model
                  </li>
                  <li>
                    Internal reasoning workflows and multi-agent decision orchestration
                  </li>
                  <li>
                    Reinforcement, resurrection, and disciplinary controls between agents
                  </li>
                  <li>
                    Configuration metadata, prompts, instructions, and agent lineage logic
                  </li>
                </ul>
                <p>
                  Reverse engineering or attempting to recreate these systems from observed output is strictly prohibited.
                </p>
              </LegalCard>
              <LegalCard id="copyright" num={5} title="Copyright">
                <p>
                  All narratives, training materials, specifications, presentations, screenshots, UI mockups, reports, documentation, and illustrations related to Scout — whether printed, digital, spoken, video, or visual — are protected under U.S. and international copyright law
                </p>
                <p>
                  No portion may be copied or reused without explicit permission.
                </p>
              </LegalCard>
              <LegalCard id="patents" num={6} title="Patents">
                <p>
                  Scout technology is protected by one or more U.S. patent filings.Current active filing:
                </p>
                <ul>
                  <li>
                    U.S. Patent Application Pending: 66890549
                  </li>
                </ul>
                <p>
                  Additional filings may exist that are not publicly disclosed.
                </p>
              </LegalCard>
              <LegalCard id="permitted-use" num={7} title="Permitted Use">
                <p>
                  You may:
                </p>
                <ul>
                  <li>
                    View and share publicly published marketing materials without modification
                  </li>
                  <li>
                    Reference Scout in reviews, academic material, and media coverage
                  </li>
                  <li>
                    {"Use screenshots only when unmodified and attributed to A&I Solutions"}
                  </li>
                </ul>
                <p>
                  You may not:
                </p>
                <ul>
                  <li>
                    Resell, redistribute, or modify Scout content
                  </li>
                  <li>
                    Use or recreate agent personas, names, appearance, or scoring systems
                  </li>
                  <li>
                    Create derivative or competing technologies based on Scout internals
                  </li>
                  <li>
                    Incorporate Scout technologies in other products without written consent
                  </li>
                </ul>
              </LegalCard>
              <LegalCard id="partner-use" num={8} title="Partner Use">
                <p>
                  Authorized partners (including AWS, SI/VAR partners, OEM distributors, and aZiliate licensors) may use approved brand and product assets only according to written agreements on file.
                </p>
                <p>
                  Any use of assets outside the scope of partnership agreements violates this policy and may result in immediate termination of all licenses and privileges.
                </p>
              </LegalCard>
              <LegalCard id="reporting-violations" num={9} title="Reporting Violations">
                <p>
                  {"Suspected misuse of Scout intellectual property can be reported to: "}
                  <a href="mailto:legal@scoutagentics.com">
                    legal@scoutagentics.com
                  </a>
                </p>
                <p>
                  {"A&I Solutions responds to all infringement reports and reserves the right to pursue civil and criminal remedies."}
                </p>
              </LegalCard>
              <LegalCard id="reservation-of-rights" num={10} title="Reservation of Rights">
                <p>
                  {"A&I Solutions reserves all intellectual property rights not expressly granted in writing. No waiver of rights may be inferred from lack of enforcement."}
                </p>
              </LegalCard>
          </LegalStack>
        </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <GtmNoScript />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.standard} />
    </>
  );
}
