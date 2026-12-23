import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import { BookDemoButton } from '../../../../components/ds/BookDemo';
import SiteHeader from '../../../../components/ds/SiteHeader';
import BackToTop from '../../../../components/interactive/BackToTop';
import ContactModal from '../../../../components/modals/ContactModal';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import { LegalCard, LegalHero, LegalStack } from '../../../../components/sections/LegalDoc';

const title = 'Scout Sub-processors';
const description = 'View the third-party sub-processors Scout uses and the services they provide.';

export const metadata: Metadata = {
  title,
  description,
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/legal/subprocessors.html' },
  openGraph: { title, description },
  twitter: { title, description },
  other: { title },
};

const providers = [
  { name: 'AWS', activity: 'Cloud hosting and infrastructure', country: 'USA', label: 'See AWS sub-processors here (opens in a new tab)', href: 'https://aws.amazon.com/compliance/sub-processors/' },
  { name: 'SendGrid (Twilio)', activity: 'Delivery of notifications and transactional emails', country: 'USA', label: 'See Twilio sub-processors here (opens in a new tab)', href: 'https://www.twilio.com/en-us/legal/sub-processors' },
  { name: 'Stripe', activity: 'Payment processing', country: 'USA', label: 'See Stripe sub-processors here (opens in a new tab)', href: 'https://stripe.com/legal/service-providers' },
];

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc"><SiteHeader /></div>
      <main className="pg pg-article" id="pg-subprocessors" aria-labelledby="subprocessors-title">
        <div className="policy-bg-wrap ldoc">
          <LegalHero title="Does the Scout platform use sub-processors?" titleId="subprocessors-title" />
          <LegalStack>
            <LegalCard label="About sub-processors">
              <p>Scout, operated by A&amp;I Solutions, Inc., uses third-party providers to host and operate its platform, deliver service emails, and process customer payments. When a provider handles personal data on Scout’s behalf to perform one of these services, it acts as a sub-processor.</p>
              <p>Which providers are involved depends on how you use Scout. For example, email delivery supports account notifications, while payment processing applies when you make a payment. The list below explains each provider’s role and links to its own sub-processor information.</p>
            </LegalCard>
            <LegalCard id="provider-list" title="Third-party Sub-processors">
              <div className="ldoc-tiles">
                {providers.map((p) => (
                  <div key={p.name}>
                    <h3>{p.name}</h3>
                    <ul>
                      <li><strong>Processing activity:</strong> {p.activity}</li>
                      <li><strong>Country:</strong> {p.country}</li>
                      <li><strong>More info:</strong> See <a href={p.href} target="_blank" rel="noopener" aria-label={p.label}>here</a></li>
                    </ul>
                  </div>
                ))}
              </div>
            </LegalCard>
            <LegalCard id="subprocessors-privacy" title="Privacy and processing locations">
              <p>Scout’s <a href="/Privacy-policy.html">Privacy Policy</a> explains what personal information we collect and when we share it with service providers. It also describes the contractual safeguards A&amp;I Solutions uses for certain international transfers.</p>
              <p>The information a provider handles depends on its role. SendGrid uses the recipient’s email address and message content to deliver emails. Stripe may receive billing and payment details to complete a purchase.</p>
              <p>For details about processing locations for the Scout services you use, email <a href="mailto:privacy@anisolutions.com">privacy@anisolutions.com</a>.</p>
            </LegalCard>
            <LegalCard id="subprocessors-contact" title="Questions about this list">
              <p>The providers Scout uses may change as its services evolve. For questions about a provider or changes to this list, contact Scout’s privacy team.</p>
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
