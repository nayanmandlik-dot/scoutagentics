import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import ContactModal from '@/components/modals/ContactModal';

export const metadata: Metadata = {
  title: 'AI & Observability for IT Operations Case Study | Scout',
  description: 'Discover how Scout and Broadcom NetOps unify AI and observability at Coty to boost performance, visibility, and operational efficiency.',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/IT%20Operations-Case-study.html' },
  openGraph: {
    title: 'AI & Observability for IT Operations Case Study | Scout',
    description: 'Discover how Scout and Broadcom NetOps unify AI and observability at Coty to boost performance, visibility, and operational efficiency.',
    url: 'https://www.scoutagentics.com/IT%20Operations-Case-study.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/Case-study-2-meta.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI & Observability for IT Operations Case Study | Scout',
    description: 'Discover how Scout and Broadcom NetOps unify AI and observability at Coty to boost performance, visibility, and operational efficiency.',
    images: 'https://www.scoutagentics.com/Images/case-studies/Case-study-2-meta.jpg',
  },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/IT%20Operations-Case-study.html"
      title={'Unifying AI & Observability at Coty'}
      subtitle="AI-driven unified observability powering Coty’s efficiency."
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
                  Overview
                </h2>
                <p>
                  {"This case study looks at how Coty, the global beauty company, modernized its IT operations by combining Scout, an A&I Solutions’ generative AI platform, with Broadcom's DX NetOps. Together they reduced alert noise, surfaced predictive insights, and accelerated decision-making across a global footprint. The solution runs natively on AWS using Amazon Bedrock, AWS Lambda, Amazon Timestream, Amazon S3, and Amazon DynamoDB to deliver intelligent observability."}
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/Case-study-2-meta.jpg" alt="Unifying AI and Observability at Coty" className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Problem Statement
            </h2>
            <p>
              Coty already had mature telemetry and threshold-based alerts. But global IT teams were drowning in noise, false positives, and too many disconnected tools. They could see incidents as they happened but lacked context to stop issues before they spread. The gap wasn’t visibility; it was interpretation. What do you do with all that data?
            </p>
            <h3 className="cs-subhead">
              Teams needed:
            </h3>
            <ul>
              <li>
                An AI layer to separate real signals from background noise.
              </li>
              <li>
                A way to add context to early warning signs.
              </li>
              <li>
                A scalable framework to move from reactive to proactive operations.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Solution Architecture
            </h2>
            <h3 className="cs-subhead">
              Scout embedded with Broadcom NetOps on AWS
            </h3>
            <p>
              {"Working with A&I Solutions, Coty embedded Scout as a native, multi-agent intelligence layer inside its Broadcom observability stack. This wasn’t a bolt-on. It was a deep, modular, serverless integration on AWS designed for scale and resilience."}
            </p>
            <h3 className="cs-subhead">
              Agentic AI Layer (Built on Amazon Bedrock)
            </h3>
            <ul>
              <li>
                Scout uses Claude Sonnet 3.7 and 4.0 via Amazon Bedrock for real-time natural-language understanding and decision support.
              </li>
              <li>
                Specialized agents The Predictor, The Blender, and The Drifter analyze telemetry, detect drift, and summarize anomalies using AI² scoring (the platform’s internal quality measure).
              </li>
              <li>
                The Critic validates agent responses with ISO/IEC 42001-aligned metrics to support audit readiness and even does re-enforcement training on other agents inside of Scout.
              </li>
            </ul>
            <h3 className="cs-subhead">
              Observability Stack Augmentation
            </h3>
            <ul>
              <li>
                Broadcom DX NetOps gives Coty’s teams real-time visibility into the network, sending alerts the moment something unusual happens.
              </li>
              <li>
                AppNeta adds another layer by capturing how users actually experience applications and WAN performance.
              </li>
              <li>
                DX OI pulls all of this telemetry into a single, service-focused view, so teams see the bigger picture instead of isolated signals.
              </li>
              <li>
                From there, Scout translates the technical noise into clear, plain-English stories with context that everyone can understand.
              </li>
            </ul>
            <h3 className="cs-subhead">
              AWS-Native Tooling
            </h3>
            <ul>
              <li>
                On the backend, Amazon Timestream stores detailed time-series data, which lets specialized agents like The Drifter detect long-term trends and subtle anomalies before they turn into major issues.
              </li>
              <li>
                Amazon DynamoDB holds agent scoring results, AI² history, and user preferences that drive custom alert logic.
              </li>
              <li>
                Amazon S3 captures structured incident narratives, agent evaluation logs, and summary visuals for BI and NOC review.
              </li>
              <li>
                AWS Lambda orchestrates agent triggers, anomaly processing, and scorecard pipelines in response to Broadcom DX NetOps events.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              AI-Driven “Network Weather” Dashboard
            </h2>
            <p>
              {"A&I Solutions also built a custom network weather report inside Scout. Using box and whisker plots and forecasts generated by the Drifter, the dashboard shows real-time latency and congestion across global sites. The result: faster, better-informed tactical decisions."}
            </p>
            <h2>
              Results and Outcomes
            </h2>
            <ul>
              <li>
                Monitoring Outcomes: 9% improvement in mean time-to-triage.
              </li>
              <li>
                Early warning signals: 2× increase in actionable predictive alerts.
              </li>
              <li>
                Data democratization: 100% of interested business units receive plain-language system-health summaries.
              </li>
              <li>
                Agentic intelligence: 15% of alerts are summarized or triaged by Scout agents before humans step in.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              {"TCO & Efficiency Gains"}
            </h2>
            <h3 className="cs-subhead">
              Agentic intelligence: 15% of alerts are summarized or triaged by Scout agents before humans step in.
            </h3>
            <ul>
              <li>
                Eliminated manual alert correlation for first-line responders.
              </li>
              <li>
                Consolidated global monitoring into a single, AI-augmented workflow.
              </li>
            </ul>
            <p>
              The AWS native design let Coty scale observability logic without standing up dedicated infrastructure. With Amazon Bedrock’s serverless model, MLOps burdens dropped, and Scout agents improved continuously from real-world telemetry without downtime for retraining.
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <ul>
              <li>
                Agentic AI is operational, not optional. Real-time, plain-language summaries improved cross-team collaboration.
              </li>
              <li>
                Deep, native embedding beats bolt-on AI. Tight coupling with Broadcom and AWS delivered rich context and higher-precision insights.
              </li>
              <li>
                Explainability matters. The Critic’s AI² quality scoring gave governance teams clear, auditable evidence and confidence, and it aligns with ISO/IEC 42001 readiness.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Future Enhancements
            </h2>
            <h3 className="cs-subhead-sm">
              Coty plans to:
            </h3>
            <ul>
              <li>
                Expand the metrics stored in Amazon Timestream to support more granular predictive models.
              </li>
              <li>
                Add business-impact scoring to Scout summaries so IT anomalies map directly to retail outcomes.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
