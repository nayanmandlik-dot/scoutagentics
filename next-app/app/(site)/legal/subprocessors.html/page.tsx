import type { ReactNode } from 'react';
import { LegalPage, LegalSection, Mail, Review, legalMetadata } from '../../../../components/sections/LegalDoc';

const PATH = '/legal/subprocessors.html';

export const metadata = legalMetadata({
  path: PATH,
  title: 'Subprocessors | Scout Agentics',
  description: 'See the third-party subprocessors Scout uses, with the purpose, service category, location and data handled for each provider, and links to their own lists.',
});

type Provider = { name: ReactNode; key: string; own?: string; purpose: string; category: string; country: ReactNode; data: ReactNode };

const PROVIDERS: Provider[] = [
  {
    key: 'AWS',
    name: 'AWS',
    own: 'https://aws.amazon.com/compliance/sub-processors/',
    purpose: 'Cloud hosting and infrastructure',
    category: 'Hosting',
    country: 'USA',
    data: <>Google user data, if you connect a Google account. <Review inline>For review: other platform data to be listed</Review></>,
  },
  {
    key: 'Twilio',
    name: 'SendGrid (Twilio)',
    own: 'https://www.twilio.com/en-us/legal/sub-processors',
    purpose: 'Delivery of notifications and transactional emails',
    category: 'Email delivery',
    country: 'USA',
    data: 'The recipient’s email address and message content',
  },
  {
    key: 'Stripe',
    name: 'Stripe',
    own: 'https://stripe.com/legal/service-providers',
    purpose: 'Payment processing',
    category: 'Payments',
    country: 'USA',
    data: 'Billing and payment details',
  },
  {
    // The Privacy Policy ("Who we share it with") says this provider exists but does not name it.
    key: 'AI model provider',
    name: <Review inline>For review: name of the AI model provider</Review>,
    purpose: 'Large language model that services your request',
    category: 'AI model',
    country: <Review inline>For review: to be supplied</Review>,
    data: 'Google user data, if you connect a Google account',
  },
];

const TOC = [
  { id: 'about', label: 'About subprocessors' },
  { id: 'provider-list', label: 'Provider list' },
  { id: 'subprocessors-privacy', label: 'Privacy and locations' },
  { id: 'subprocessors-contact', label: 'Questions' },
];

const COLUMNS = ['Provider', 'Purpose', 'Category', 'Location', 'Data handled'];

export default function Page() {
  return (
    <LegalPage
      id="pg-subprocessors"
      path={PATH}
      title="Subprocessors"
      lead="The third-party providers that help run Scout, what each one does, and the data it handles."
      toc={TOC}
    >
      <LegalSection id="about" title="Does the Scout platform use sub-processors?">
        <p>Scout, operated by A&I Solutions, Inc., uses third-party providers to host and operate its platform, deliver service emails, and process customer payments. When a provider handles personal data on Scout’s behalf to perform one of these services, it acts as a sub-processor.</p>
        <p>Which providers are involved depends on how you use Scout. For example, email delivery supports account notifications, while payment processing applies when you make a payment. The list below explains each provider’s role and links to its own sub-processor information.</p>
      </LegalSection>

      <LegalSection id="provider-list" title="Third-party Sub-processors">
        {/* On narrow screens the rows are shown as blocks, which drops a table's meaning for screen readers: the roles keep it. */}
        <table className="ldoc-table" role="table" aria-labelledby="provider-list-title">
          <thead role="rowgroup">
            <tr role="row">{COLUMNS.map((name) => <th key={name} scope="col" role="columnheader">{name}</th>)}</tr>
          </thead>
          <tbody role="rowgroup">
            {PROVIDERS.map((p) => (
              <tr key={p.key} role="row">
                <th scope="row" role="rowheader">
                  {p.name}
                  {p.own && <a className="ldoc-own" href={p.own} target="_blank" rel="noopener noreferrer" aria-label={`${p.key} sub-processors (opens in a new tab)`}>Its sub-processors</a>}
                </th>
                <td role="cell" data-label="Purpose">{p.purpose}</td>
                <td role="cell" data-label="Category">{p.category}</td>
                <td role="cell" data-label="Location">{p.country}</td>
                <td role="cell" data-label="Data handled">{p.data}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </LegalSection>

      <LegalSection id="subprocessors-privacy" title="Privacy and processing locations">
        <p>Scout’s <a href="/Privacy-policy.html">Privacy Policy</a> explains what personal information we collect and when we <a href="/Privacy-policy.html#who-we-share-with">share it with service providers</a>. It also describes the contractual safeguards A&I Solutions uses for certain <a href="/Privacy-policy.html#international-transfers">international transfers</a>.</p>
        <p>The information a provider handles depends on its role. SendGrid uses the recipient’s email address and message content to deliver emails. Stripe may receive billing and payment details to complete a purchase.</p>
        <p>For details about processing locations for the Scout services you use, email <Mail />.</p>
      </LegalSection>

      <LegalSection id="subprocessors-contact" title="Questions about this list">
        <p>The providers Scout uses may change as its services evolve. For questions about a provider or changes to this list, contact Scout’s privacy team at <Mail />.</p>
      </LegalSection>
    </LegalPage>
  );
}
