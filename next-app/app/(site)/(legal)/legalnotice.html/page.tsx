import { CompanyAddress, Facts, LegalPage, LegalSection, Mail, Phone, Review, legalMetadata } from '../../../../components/sections/LegalDoc';

const PATH = '/legalnotice.html';

export const metadata = legalMetadata({
  path: PATH,
  title: 'Legal Notice | Scout Agentics',
  description: 'Scout legal notice: who owns and operates this website, company details, trademarks, copyright and patents, external links, liability and contact information.',
});

const TOC = [
  { id: 'website-owner', label: 'Website owner and operator' },
  { id: 'company-information', label: 'Company information' },
  {
    id: 'intellectual-property',
    label: 'Intellectual property',
    items: [
      { id: 'ownership', label: '1. Ownership of content' },
      { id: 'trademarks', label: '2. Trademarks' },
      { id: 'agent-personas', label: '3. Agent personas' },
      { id: 'trade-secrets', label: '4. Trade secrets' },
      { id: 'copyright', label: '5. Copyright' },
      { id: 'patents', label: '6. Patents' },
      { id: 'permitted-use', label: '7. Permitted use' },
      { id: 'partner-use', label: '8. Partner use' },
      { id: 'reporting-violations', label: '9. Reporting violations' },
      { id: 'reservation-of-rights', label: '10. Reservation of rights' },
    ],
  },
  { id: 'external-links', label: 'External links' },
  { id: 'liability', label: 'Liability' },
  { id: 'contact', label: 'Contact' },
];

export default function Page() {
  return (
    <LegalPage
      id="pg-legalnotice"
      path={PATH}
      title="Legal Notice"
      lead="Who owns and operates this website, how Scout’s intellectual property is protected, and how to reach us."
      meta="Last updated: November 2026"
      toc={TOC}
    >
      <LegalSection id="website-owner" title="Website Owner and Operator">
        <p>This website, www.scoutagentics.com, and the Scout platform are operated by A&I Solutions, Inc.</p>
      </LegalSection>

      <LegalSection id="company-information" title="Company Information">
        <Facts
          rows={[
            ['Company', 'A&I Solutions, Inc.'],
            ['Product', 'Scout'],
            ['Address', <CompanyAddress key="a" />],
            ['Phone', <Phone key="p" />],
            ['State of incorporation', <Review key="s" inline>For review: to be supplied</Review>],
            ['Registration number', <Review key="r" inline>For review: to be supplied, if it should be shown</Review>],
          ]}
        />
      </LegalSection>

      <LegalSection id="intellectual-property" title={'Intellectual Property & Rights Notice'}>
        <h3 id="ownership">1. Ownership of Content</h3>
        <p>All content associated with Scout — including software, algorithms, scoring systems, documentation, designs, workflows, brand assets, agent personas, naming conventions, training materials, and visual depictions — is the exclusive property of A&I Solutions, Inc. unless explicitly stated otherwise.</p>
        <p>© 2025–2026 A&I Solutions, Inc. All rights reserved.</p>
        <p>Unauthorized reproduction, distribution, modification, or creation of derivative works is strictly prohibited.</p>

        <h3 id="trademarks">2. Trademarks & Service Marks</h3>
        <p>The following names, marks, and brand identities are trademarks or service marks of <b>A&I Solutions, Inc.:</b></p>
        <ul>
          <li>Scout™</li>
          <li>AI²™ (Agentic Integrity Index)</li>
          <li>RI²™ (Reliability Intelligence Index)</li>
          <li>Agentic Army™</li>
          <li>Promise Theory for Autonomous Agents™</li>
        </ul>
        <p>Additional trademarks include names, voices, behaviors, personality styles, themes, and visual depictions of enterprise-grade Scout agents.</p>
        <p>Use of A&I Solutions trademarks without written authorization is prohibited and may constitute infringement and unfair competition.</p>

        <h3 id="agent-personas">3. Proprietary Agent Personas & Family Series Marks</h3>
        <p>Scout’s agents — including their names, lore, design identities, graphical representations, and textual personalities — are protected under a <strong>family series trademark structure</strong> and additional IP filings.</p>
        <p>This applies to all past, present, and future members of the Scout agent family, whether or not individually listed publicly.</p>
        <p>No third party may:</p>
        <ul>
          <li>Create derivative agents</li>
          <li>Replicate the personality, naming conventions, or artistic depictions</li>
          <li>Use similar agent branding that may cause confusion</li>
          <li>Reskin or white-label Scout agents without written authorization</li>
        </ul>

        <h3 id="trade-secrets">4. Trade Secrets</h3>
        <p>The following categories are protected as trade secrets under applicable U.S. and international law:</p>
        <ul>
          <li>The logic, mathematics, and factors used in the AI² scoring system</li>
          <li>The formulas and heuristics used in the RI² scoring model</li>
          <li>Internal reasoning workflows and multi-agent decision orchestration</li>
          <li>Reinforcement, resurrection, and disciplinary controls between agents</li>
          <li>Configuration metadata, prompts, instructions, and agent lineage logic</li>
        </ul>
        <p>Reverse engineering or attempting to recreate these systems from observed output is strictly prohibited.</p>

        <h3 id="copyright">5. Copyright</h3>
        <p>All narratives, training materials, specifications, presentations, screenshots, UI mockups, reports, documentation, and illustrations related to Scout — whether printed, digital, spoken, video, or visual — are protected under U.S. and international copyright law</p>
        <p>No portion may be copied or reused without explicit permission.</p>

        <h3 id="patents">6. Patents</h3>
        <p>Scout technology is protected by one or more U.S. patent filings. Current active filing:</p>
        <ul>
          <li>U.S. Patent Application Pending: 66890549</li>
        </ul>
        <p>Additional filings may exist that are not publicly disclosed.</p>

        <h3 id="permitted-use">7. Permitted Use</h3>
        <p>You may:</p>
        <ul>
          <li>View and share publicly published marketing materials without modification</li>
          <li>Reference Scout in reviews, academic material, and media coverage</li>
          <li>Use screenshots only when unmodified and attributed to A&I Solutions</li>
        </ul>
        <p>You may not:</p>
        <ul>
          <li>Resell, redistribute, or modify Scout content</li>
          <li>Use or recreate agent personas, names, appearance, or scoring systems</li>
          <li>Create derivative or competing technologies based on Scout internals</li>
          <li>Incorporate Scout technologies in other products without written consent</li>
        </ul>

        <h3 id="partner-use">8. Partner Use</h3>
        <p>Authorized partners (including AWS, SI/VAR partners, OEM distributors, and affiliate licensors) may use approved brand and product assets only according to written agreements on file.</p>
        <p>Any use of assets outside the scope of partnership agreements violates this policy and may result in immediate termination of all licenses and privileges.</p>

        <h3 id="reporting-violations">9. Reporting Violations</h3>
        <p>Suspected misuse of Scout intellectual property can be reported to: <Mail to="legal@scoutagentics.com" /></p>
        <p>A&I Solutions responds to all infringement reports and reserves the right to pursue civil and criminal remedies.</p>

        <h3 id="reservation-of-rights">10. Reservation of Rights</h3>
        <p>A&I Solutions reserves all intellectual property rights not expressly granted in writing. No waiver of rights may be inferred from lack of enforcement.</p>
      </LegalSection>

      {/* The wording of the next two sections is quoted from the Privacy Policy and the Terms of Service: change it there first. */}
      <LegalSection id="external-links" title="External Links Disclaimer">
        <p>A&I Solutions, Inc’s website or mobile application may, from time to time, contain links to and from the websites of our partner networks, advertisers and affiliates. If you follow a link to any of these websites, please note that these websites have their own privacy policies and that we do not accept any responsibility or liability for these policies. Please check these policies before you submit any personal data to these websites.</p>
        <p>Source: <a href="/Privacy-policy.html#linked-sites">Privacy Policy, section 10</a>.</p>
      </LegalSection>

      <LegalSection id="liability" title="Liability Disclaimer">
        <p>Warranties and liability for the A&I Products, including Scout, are set out in <a href="/Term-condition.html#disclaimer">Section 8 of the Terms of Service</a>. On third-party content, it says:</p>
        <p className="ldoc-caps">A&I MAKES NO REPRESENTATIONS OR WARRANTIES WITH RESPECT TO ANY THIRD-PARTY SITES, SERVICES OR CONTENT WHICH ARE MADE AVAILABLE THROUGH THE A&I PRODUCTS (“THIRD-PARTY CONTENT”). A&I DISCLAIMS ALL LIABILITY WITH RESPECT TO ANY THIRD-PARTY CONTENT.</p>
        <Review>there is no disclaimer for the information on this website itself, as opposed to the products. Legal counsel to supply one, if it is wanted.</Review>
      </LegalSection>

      <LegalSection id="contact" title="Contact Information">
        <Facts
          rows={[
            ['Intellectual property', <Mail key="l" to="legal@scoutagentics.com" />],
            ['Privacy', <Mail key="p" />],
            ['Sales', <Mail key="s" to="sales@anisolutions.com" />],
            ['Phone', <Phone key="t" />],
          ]}
        />
        <p>You can also use the form on our <a href="/contact-us.html">Contact page</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}
