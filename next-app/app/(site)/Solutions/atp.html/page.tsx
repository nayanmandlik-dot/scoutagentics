import type { Metadata } from 'next';
import '../../../../components/ds/scout.css';
import { RevealOnScroll } from '../../../../components/ds/Motion';
import SiteHeader from '../../../../components/ds/SiteHeader';
import ContactModal from '../../../../components/modals/ContactModal';
import SiteFooter from '../../../../components/site/SiteFooter';
import { SCRIPTS } from '../../../../lib/site-scripts';
import BackToTop from '../../../../components/interactive/BackToTop';
import GtmNoScript from '../../../../components/runtime/GtmNoScript';
import SiteScripts from '../../../../components/runtime/SiteScripts';
import { BookDemoButton } from '../../../../components/ds/BookDemo';
import DomainFan from '../../../../components/atp/DomainFan';
import ReadinessCard from '../../../../components/atp/ReadinessCard';
import RisingLine from '../../../../components/atp/RisingLine';
import ServiceCatalog from '../../../../components/atp/ServiceCatalog';
import TransformationHero from '../../../../components/atp/TransformationHero';
import BlogCards from '../../../../components/sections/BlogCards';
import LiveProof from '../../../../components/sections/LiveProof';
import { CASES } from '../../../../data/proof-stories';
import HookBanner from '../../../../components/sections/HookBanner';
import Icon from '../../../../components/ds/Icon';

export const metadata: Metadata = {
  title: 'Agentic Transformation Platform (ATP) | Scout',
  description: "Scout's Agentic Transformation Platform helps you discover where AI creates the greatest impact and govern trusted AI agents with confidence.",
  keywords: 'agentic transformation platform, ai transformation, ai opportunity assessment, governed ai agents',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Solutions/atp.html' },
  openGraph: {
    title: 'Agentic Transformation Platform (ATP) | Scout',
    description: "Scout's Agentic Transformation Platform helps you discover where AI creates the greatest impact and govern trusted AI agents with confidence.",
    url: 'https://www.scoutagentics.com/Solutions/atp.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
      secureUrl: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
      width: 1200,
      height: 630,
      type: 'image/png',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agentic Transformation Platform (ATP) | Scout',
    description: "Scout's Agentic Transformation Platform helps you discover where AI creates the greatest impact and govern trusted AI agents with confidence.",
    images: 'https://www.scoutagentics.com/Images/dashboard_skeleton_scouts.png',
  },
  other: { title: 'Agentic Transformation Platform (ATP) | Scout' },
};

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href="/Images/Social/threesectioncommonbg.svg" />
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/site/css/case-study-header.css" />
      <link rel="stylesheet" href="/site/css/case-study-footer.css" />
      <link rel="stylesheet" href="/site/css/media1.css" />
      <link rel="stylesheet" href="/site/css/atp.css" />
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Organization\",\n  \"name\": \"Scout\",\n  \"url\": \"https://www.scoutagentics.com/\",\n  \"logo\": \"https://www.scoutagentics.com/Images/Scout.webp\",\n  \"contactPoint\": {\n    \"@type\": \"ContactPoint\",\n    \"telephone\": \"770-614-8246 ext.1\",\n    \"contactType\": \"customer support\",\n    \"areaServed\": \"US\",\n    \"availableLanguage\": [\"English\"]\n  },\n  \"sameAs\": [\n    \"https://www.facebook.com/people/Scoutitai/61563679722770/\",\n    \"https://x.com/ScoutITAi_ANI\",\n    \"https://www.youtube.com/@ScoutAgentics\",\n    \"https://www.linkedin.com/company/99357118\"\n  ]\n}\n" }} />
      <link rel="stylesheet" href="/site/css/pages.css" />
      <div className="sc">
        <SiteHeader />
      </div>
      <main className="pg pg-page" id="pg-atp">
      <div className="atp-page-bg">
        <TransformationHero>
          <div className="atp-trust-badges">
            <p className="atp-trust-label">
              TRUSTED AND CERTIFIED
            </p>
            <div className="atp-trust-container">
              <div className="atp-trust-card">
                <img src="/Images/nav-icons/aws-qualify.svg" alt="AWS Qualified Software Partner" className="atp-trust-logo" />
                <div className="atp-trust-text">
                  <span className="atp-trust-title">
                    AWS Qualified Software
                  </span>
                  {" "}
                  <span className="atp-trust-sub">
                    Verified Partner
                  </span>
                </div>
              </div>
              <div className="atp-trust-card">
                <a href="http://trust.anisolutions.com" className="atp-trust-link" target="_blank">
                  {" "}
                  <img src="/Images/nav-icons/hippacompliant.svg" alt="HIPAA Compliant" className="atp-trust-logo" />
                  <div className="atp-trust-text">
                    <span className="atp-trust-title">
                    HIPAA Compliant
                    </span>
                    {" "}
                    <span className="atp-trust-sub">
                    Healthcare Ready
                    </span>
                  </div>
                </a>
              </div>
              <div className="atp-trust-card">
                <a href="http://trust.anisolutions.com" className="atp-trust-link" target="_blank">
                  {" "}
                  <img src="/Images/nav-icons/soc2type2.svg" alt="SOC 2 Type II Certified" className="atp-trust-logo" />
                  <div className="atp-trust-text">
                    <span className="atp-trust-title">
                    SOC 2 Type II
                    </span>
                    {" "}
                    <span className="atp-trust-sub">
                    Certified
                    </span>
                  </div>
                </a>
              </div>
              <div className="atp-trust-card">
                <img src="/Images/nav-icons/trustpilotnew.svg" alt="Trustpilot rating" className="atp-trust-logo" />
                <div className="atp-trust-text">
                  <span className="atp-trust-title">
                    Trustpilot
                  </span>
                  {" "}
                  <span className="atp-trust-sub">
                    4.6 / 5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </TransformationHero>
        <section className="atp-discovery">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 col-md-12 atp-discovery-copy">
                <span className="atp-discovery-eyebrow">
                  Start with Discovery · ATP
                </span>
                <h2 className="atp-discovery-heading">
                  {"Most organizations don't need more AI."}
                </h2>
                <p className="atp-discovery-subheading">
                  {"They need to know where "}
                  <span className="atp-discovery-accent">
                    AI will create value.
                  </span>
                </p>
                <p className="atp-discovery-text">
                  {"Scout's Agentic Transformation Platform is your path from digital to AI transformation. AI agents analyze your organization, discover the shadow agents already in use, assess your highest-value agentic opportunities, and prioritize them by business impact and ROI."}
                </p>
                <p className="atp-discovery-callout">
                  This takes AI from hype to an actionable roadmap.
                </p>
                <a href="#agentic-domains" className="atp-discovery-link">
                  {"See ATP "}
                  <i className="fas fa-arrow-right" aria-hidden="true"></i>
                </a>
              </div>
              <div className="col-lg-6 col-md-12 atp-discovery-visual">
                <ServiceCatalog />
              </div>
            </div>
          </div>
        </section>
        <RisingLine />
        <ReadinessCard />
        <DomainFan />
        <BlogCards
          title={<>Latest insights on <span>agentic transformation</span></>}
          lead="Explore expert perspectives on governing AI agents, proving business impact, and building trust into your AI transformation."
          slugs={['promise-theory-for-achieving-iso-42001-compliance-in-agents', 'ai-agent-governance-enterprise-framework', 'bridging-the-gap-between-it-metrics-and-business-outcomes']}
          ratio="16 / 9"
        />
        <LiveProof
          title={<>Proof that <span>agentic transformation</span> works</>}
          lead="See how teams go from idea to governed, production-ready AI with Scout."
          stories={[CASES.atScale, CASES.coty, CASES.publicSafety]}
        />
        <HookBanner
          title="Ready to explore your agentic future?"
          lead="Book a free Agentic Readiness Assessment and get a prioritized, data-driven roadmap to governed AI."
        >
          <BookDemoButton type="button" className="hkb-main" title="Book a Free Assessment">Book a Free Assessment<Icon name="arrow" /></BookDemoButton>
          <a href="/contact-us.html" className="hkb-more" title="Talk to an Expert">Talk to an Expert</a>
        </HookBanner>
      </div>
      </main>
      <SiteFooter />
      <div className="sticky-contact-button">
        <BookDemoButton className="sticky-button">
          Book a Demo
        </BookDemoButton>
      </div>
      <BackToTop />
      <ContactModal logo="/Images/Scout.webp" badgeAlt="Capterra Shortlist 2024 badge" />
      <GtmNoScript />
      <RevealOnScroll auto />
      <SiteScripts scripts={SCRIPTS.hotjar} />
    </>
  );
}
