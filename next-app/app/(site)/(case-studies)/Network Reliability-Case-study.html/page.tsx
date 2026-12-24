import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import ContactModal from '@/components/modals/ContactModal';

export const metadata: Metadata = {
  title: 'Scaling Intelligent Observability | Scout & Broadcom',
  description: 'Discover how Scout and Broadcom NetOps scale intelligent observability, empowering enterprises with smarter monitoring, automation, and performance insights.',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/Network%20Reliability-Case-study.html' },
  openGraph: {
    title: 'Scaling Intelligent Observability | Scout & Broadcom',
    description: 'Discover how Scout and Broadcom NetOps scale intelligent observability, empowering enterprises with smarter monitoring, automation, and performance insights.',
    url: 'https://www.scoutagentics.com/Network%20Reliability-Case-study.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/Case-study-1-meta.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scaling Intelligent Observability | Scout & Broadcom',
    description: 'Discover how Scout and Broadcom NetOps scale intelligent observability, empowering enterprises with smarter monitoring, automation, and performance insights.',
    images: 'https://www.scoutagentics.com/Images/case-studies/Case-study-1-meta.jpg',
  },
  other: { title: 'Scaling Intelligent Observability | Scout & Broadcom' },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/Network%20Reliability-Case-study.html"
      title="Intelligent Observability at Scale"
      subtitle="Real-time, scalable observability"
      metadata={metadata}
      demo="Book a Demo"
      modal={<ContactModal logo="/Images/Scout.webp" badgeAlt="gdpr logo" />}
    >
      <section className="Dashboard-overview-section">
        <div className="container">
          <div className="dashboard-title pt-3 cs-shortdesc">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>
                  Short Description
                </h2>
                <p>
                  {"A global managed service provider (MSP) is using Scout A&I Solutions’ generative AI platform to sharpen internal IT operations and deliver smarter service to a large client base. By layering Scout across Broadcom NetOps and AppNeta, the company gains rich, contextual insights at scale. The payoff: more intelligent monitoring, smoother operations, and a solid foundation to bring AI-powered observability to every customer."}
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/Case-study-1-meta.jpg" alt="Intelligent Observability at Scale" className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Problem Statement
            </h2>
            <p>
              As a Broadcom NetOps customer supporting over 100 clients, the company needed to go beyond basic fault detection and achieve true situational awareness across its entire environment. While NetOps delivered excellent and detailed insight into device-level events, the customer wanted more contextualized intelligence across all events, uncover patterns, recommend optimizations, and highlight emerging business risks. The company also wanted a way to leverage an agentic workforce model to gain a competitive edge, one that could synthesize vast volumes of telemetry across disparate monitoring domains and inform their decisions with insight, not just information.
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Proposed Solution and Architecture
            </h2>
            <p>
              {"The company partnered with A&I Solutions to embed Scout as an intelligent AI layer across its Broadcom observability stack. With a five-year commitment to the platform, the company is using Scout in two key ways:"}
            </p>
            <ul>
              <li>
                <b>
                  Internally:
                </b>
                {" to deliver clearer visibility, faster decisions, and more efficient operations across the service landscape."}
              </li>
              <li>
                <b>
                  Externally:
                </b>
                {" with plans to offer Scout as a value-added service, extending AI observability to hundreds of managed environments."}
              </li>
            </ul>
            <p>
              Scout integrates seamlessly with the company’s Broadcom tools. Key components include:
            </p>
            <ul>
              <li>
                <b>
                  DX NetOps delivers
                </b>
                {" deep fault and performance visibility across client networks."}
              </li>
              <li>
                <b>
                  AppNeta:
                </b>
                {" expands monitoring into hybrid WAN environments."}
              </li>
              <li>
                <b>
                  Scout unifies
                </b>
                {" and interprets telemetry through generative AI, providing natural-language insights, surfacing patterns, and enabling contextual decision-making across diverse client infrastructures."}
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Outcomes and Success Highlights
            </h2>
            <p>
              Although adoption is still early, the company has already seen meaningful wins with Scout’s AI-native model.
            </p>
            <ul>
              <li>
                The CTO tested Scout’s Agentic architecture by asking real operational questions and was impressed by the quality and depth of the insights.
              </li>
              <li>
                Those results accelerated the rollout of Scout and AppNeta to more sites and led to additional monitoring points.
              </li>
              <li>
                Cross-domain analysis and clear context are setting the stage for smarter service delivery and proactive issue resolution at scale.
              </li>
            </ul>
            <p>
              As the company continues to deploy Scout, it’s building an AI-driven MSP operating model, helping teams think and act faster with unified insight across customers, tools, and technologies.
            </p>
          </div>
          <div>
            <img src="/Images/case-studies/Case-Study-1.jpeg" alt="Case study featured image" className="img-fluid" />
          </div>
          <div className="dashboard-title">
            <h2>
              TCO Considerations
            </h2>
            <p>
              A formal TCO analysis is forthcoming, but the company already expects significant operational value from:
            </p>
            <ul>
              <li>
                <b>
                  Consolidated analysis
                </b>
                {" across all monitored domains, reducing tool fragmentation and manual correlation."}
              </li>
              <li>
                <b>
                  Enhanced decision support
                </b>
                {" that speeds incident detection and enables proactive management."}
              </li>
              <li>
                <b>
                  Scalable insight delivery
                </b>
                {" that strengthens both internal operations and client-facing services."}
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <ul>
              <li>
                Early experimentation with Scout’s Agentic model delivered clear value and helped fast-track the rollout.
              </li>
              <li>
                Global context and AI-driven analysis are key differentiators compared to traditional monitoring tools.
              </li>
              <li>
                The company is well-positioned to extend Scout to its customers, creating a new value stream that blends service delivery with intelligent observability.
              </li>
            </ul>
            <p>
              With Scout, the company isn’t just monitoring networks; it’s reimagining how AI can elevate MSP performance, insight, and scale.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
