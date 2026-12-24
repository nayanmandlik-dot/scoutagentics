import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import ContactModal from '@/components/modals/ContactModal';

export const metadata: Metadata = {
  title: 'Multi-Cloud Visibility for a Global Retailer | Scout',
  description: 'A global retailer uses Scout to unify multi-cloud observability into a single reliability score with predictive insights across AWS, Azure, and GCP.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/MultiCloudVisibilityCaseStudy.html' },
  openGraph: {
    title: 'Transforming Multi-Cloud Visibility for a Global Retail Enterprise',
    description: 'A global retailer uses Scout to unify multi-cloud observability into a single reliability score with predictive insights, reducing noise and speeding incident resolution.',
    url: 'https://www.scoutagentics.com/MultiCloudVisibility.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/metaimagecasestudy2.png',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transforming Multi-Cloud Visibility for a Global Retail Enterprise',
    description: 'A global retailer uses Scout to unify multi-cloud observability into a single reliability score with predictive insights, reducing noise and speeding incident resolution.',
    images: 'https://www.scoutagentics.com/Images/case-studies/metaimagecasestudy2.png',
  },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/MultiCloudVisibilityCaseStudy.html"
      title="Transforming Multi-Cloud Visibility for a Global Retail Enterprise"
      subtitle="Improving multi-cloud visibility across a global retail enterprise"
      metadata={metadata}
      demo="Book a Demo"
      modal={<ContactModal logo="/Images/ScoutIT-AI-Main-Logo.svg" badgeAlt="gdpr logo" />}
    >
      <section className="Dashboard-overview-section">
        <div className="container">
          <div className="dashboard-title pt-3 cs-shortdesc cs-long">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>
                  Short Description
                </h2>
                <p>
                  {"A big retail player with operations in North America, Europe and Asia had a nightmare on their hands. They were running their eCommerce, store fulfillment, payments and customer loyalty experiences on a hodgepodge of AWS, Azure and on-site data centres. With millions of daily transactions and all the chaos that comes with holiday sales and flash deals - the reliability of their systems wasn't just a nice-to-have. It was crucial. One wrong move and they'd be staring down the barrel of lost revenue, customer distrust and a serious dent in their brand loyalty."}
                </p>
                <p>
                  {"To get a clear view of reliability across all clouds and tools, the retailer signed up for "}
                  <a href="/" style={{"textDecoration":"none","color":"#0669ff"}}>
                    {"Scout "}
                  </a>
                  , a cloud-based service that collects scattered telemetry data. It converts that data into clear, easy-to-understand business insights. Scout tied together signals from the various observability tools they were already using and reduced noise. It also helped the teams get on the same page and provided predictive reliability planning using Monte Carlo simulation.
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/metaimagecasestudy2.png" alt="Transforming Multi-Cloud Visibility for a Global Retail Enterprise" className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Problem Statement
            </h2>
            <p>
              {"Despite the cash they had sunk into monitoring, the organization was struggling with a problem they'd dubbed “visibility without clarity.” Their key challenges were:"}
            </p>
            <ul>
              <li>
                <span className="cs-label">
                  {"Observability chaos across domains: "}
                </span>
                They were using one tool for cloud infrastructure, another for apps and yet another for networks. All of them produced different stories during incidents.
              </li>
              <li>
                <span className="cs-label">
                  {"No unified reliability score: "}
                </span>
                Teams couldn’t agree on a simple way to ask “How reliable is checkout right now across all regions and all providers?”
              </li>
              <li>
                <span className="cs-label">
                  {"Alarm fatigue and too much noisy data: "}
                </span>
                They were getting thousands of alerts a day, which meant they were missing out on early warning signs. It also meant they were making things worse with delayed reaction time.
              </li>
              <li>
                <span className="cs-label">
                  {"Slow incident resolution: "}
                </span>
                War rooms were dominated by “dashboard archaeology,” which meant people were taking longer to solve things.
              </li>
              <li>
                <span className="cs-label">
                  {"Business communication gap: "}
                </span>
                Their executives wanted big picture info in language they could understand, not at tech speak and error codes.
              </li>
              <li>
                <span className="cs-label">
                  {"Limited forward thinking: "}
                </span>
                They were debating reliability investments in a reactive way. They had no ability to work out the ROI or forecast risk before they made changes.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Architecture
            </h2>
            <span className="problem-sta-head">
              <span className="cs-label">
                {"1) Data & Telemetry Ingestion Layer"}
              </span>
            </span>
            <p>
              Scout plugged into their existing monitoring setup (no big re-haul) and pulled telemetry from:
            </p>
            <ul>
              <li>
                <span className="cs-label">
                  {"Cloud Providers: "}
                </span>
                AWS, Azure (and future-proofing it to add additional clouds as needed)
              </li>
              <li>
                <span className="cs-label">
                  {"On-site Systems: "}
                </span>
                critical infrastructure and legacy systems that support order management and inventory
              </li>
              <li>
                <span className="cs-label">
                  {"Observability Tools: "}
                </span>
                <a href="https://www.britannica.com/science/Monte-Carlo-method" style={{"textDecoration":"none","color":"#0669ff"}}>
                  Splunk
                </a>
                {", "}
                <a href="https://www.britannica.com/science/Monte-Carlo-method" style={{"textDecoration":"none","color":"#0669ff"}}>
                  Dynatrace
                </a>
                {", "}
                <a href="https://www.britannica.com/science/Monte-Carlo-method" style={{"textDecoration":"none","color":"#0669ff"}}>
                  AppNeta
                </a>
                {", "}
                <a href="https://www.britannica.com/science/Monte-Carlo-method" style={{"textDecoration":"none","color":"#0669ff"}}>
                  Broadcom DX NetOps/OI
                </a>
                {" (and similar sources)"}
              </li>
            </ul>
            <p>
              This gave them broad coverage across infrastructure, apps and networks with real-time and historical visibility that goes back up to 12 months.
            </p>
            <span className="problem-sta-head">
              <span className="cs-label">
                2) Reliability Normalization Layer (RI² Score)
              </span>
            </span>
            <p>
              {"So along comes Scout with a game-changer - a simple, 13-bucket scoring system "}
              <a href="/blog/how-the-reliability-path-index-rpi-is-redefining-it-service-reliability/" style={{"textDecoration":"none","color":"#0669ff"}}>
                ( Reliability Intelligence Index )
              </a>
              {". It takes all those thousands of different signals and condenses them into a single, easy-to-understand score per bit of the operation: checkout, search, payments. And it's not just that - you can drill down to specifics like a particular region (the EU, the US for instance) or a specific cloud provider (AWS vs Azure). You can also drill down to the way a customer was interacting with the business (on a website, through a mobile app, or while in-store). The result was that for the first time ever, teams could compare the "}
              <a href="https://sre.google/" style={{"textDecoration":"none","color":"#0669ff"}}>
                Reliability
              </a>
              {" of their different systems (cloud, on-prem, apps, network) using the same language."}
            </p>
            <span className="problem-sta-head">
              <span className="cs-label">
                {"3) Correlation & Noise Reduction (Blender + Trender)"}
              </span>
            </span>
            <ul>
              <li>
                <span className="cs-label">
                  {"Blender (six sigma analysis): "}
                </span>
                Figured out which patterns were statistically meaningful and correlated “weak signals” across alarms, metrics and events. This made less noise and highlighted what was important.
              </li>
              <li>
                <span className="cs-label">
                  {"Trender (kama baseline): "}
                </span>
                Benchmarked performance against a rolling 100 day baseline to catch drift, gradual degradation and early anomaly signals before they turned into outages.
              </li>
            </ul>
            <p>
              <span className="cs-label">
                The outcome was:
              </span>
              {" Less “alarm noise” and more “signal clarity” - and earlier detection of hidden reliability erosion before it became a major issue."}
            </p>
            <span className="problem-sta-head">
              <span className="cs-label">
                {"4) Predictive Planning & Change Impact (Predictor)"}
              </span>
            </span>
            <p>
              Scout’s predictor ran up to 100,000 Monte Carlo simulations to forecast how planned changes could impact reliability outcomes (
              <a href="/feature/RPI-index.html" style={{"textDecoration":"none","color":"#0669ff"}}>
                RI²
              </a>
              {" impact). This helped with:"}
            </p>
            <ul>
              <li>
                Proactive risk review for releases and infrastructure changes
              </li>
              <li>
                Reliability ROI conversations with actual predicted outcomes
              </li>
              <li>
                Pre/post change comparisons to validate claims of improvement
              </li>
            </ul>
            <span className="problem-sta-head">
              <span className="cs-label">
                {"5) Plain-Language Insight Layer & AI Automation"}
              </span>
            </span>
            <p>
              Scout’s agentic workforce framework continuously:
            </p>
            <ul>
              <li>
                Analyzed data from multiple sources
              </li>
              <li>
                Suggested root causes and impact
              </li>
              <li>
                Generated plain-language explanations tied to business services
              </li>
              <li>
                Escalated incidents to the right teams with context
              </li>
              <li>
                Recommended corrective and optimization actions
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Results
            </h2>
            <span className="problem-sta-head">
              <span className="cs-label">
                Reliability and MTTR Improvements
              </span>
            </span>
            <p>
              After rollout across priority services (checkout, payments, fulfillment paths), the retailer achieved some clear results:
            </p>
            <ul>
              <li>
                <span className="cs-label">
                  {"Single reliability truth across clouds and tools: "}
                </span>
                {" Executives and IT leaders used RI² as the common language for reliability health."}
              </li>
              <li>
                <span className="cs-label">
                  {"Reducing Alert Fatigue: "}
                </span>
                By putting their focus on 13 key reliability areas and tying together lots of noisy events, the teams were able to see a pretty sizable drop in pointless alarms. This also cut down on all the repetitive war-room calls that came with them.
              </li>
              <li>
                <span className="cs-label">
                  {"Getting to Incident Resolution Faster (Reducing MTTR Scores): "}
                </span>
                {" The teams didn't have to spend as much time wading through dashboard after dashboard trying to find the cause. Instead, they got to focus on what really mattered - acting on the top causes, once they were ranked and correlated."}
              </li>
              <li>
                <span className="cs-label">
                  {"Detecting Degradations Earlier: "}
                </span>
                {" KAMA trend baselines picked up on slow burn issues - latency issues, occasional route instability, and regional saturation. These were caught long before they got to the point of affecting the customer experience."}
              </li>
              <li>
                <span className="cs-label">
                  {"Predictive Change Governance: "}
                </span>
                {" With Monte Carlo forecasting in play, the teams were able to do some pretty informed risk-based release planning. They also prioritized their reliability investments in a much more smart way."}
              </li>
            </ul>
            <span className="problem-sta-head">
              <span className="cs-label">
                Business Alignment Gains
              </span>
            </span>
            <ul>
              <li>
                <span className="cs-label">
                  {"Making Reports Easier to Understand: "}
                </span>
                Stakeholders were getting clear, no-nonsense reports like “Checkout reliability in the EU went down because there was some network path degradation that was affecting the payment authorisation latency.” That beat trying to sift through dozens of conflicting tool screenshots.
              </li>
              <li>
                <span className="cs-label">
                  {"Improving Transparency Around Reliability: "}
                </span>
                Our CIO/CDO leadership could now talk to senior leadership about the reliability posture and the risks in plain business terms.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <span className="problem-sta-head">
              <span className="cs-label">
                1) Unification Beats Replacement
              </span>
            </span>
            <p>
              {"We got the fastest path to value by integrating our existing tools rather than trying to replace them. Scout ended up being the reliability 'translation layer' of choice across the board."}
            </p>
            <span className="problem-sta-head">
              <span className="cs-label">
                2) Standardising Reliability Changes Behaviour
              </span>
            </span>
            <p>
              Having a single, trusted score (RI²) made it so much easier for cross-functional teams to agree on the reliability outcome. It also stopped all the back-and-forth about whose dashboard was right.
            </p>
            <span className="problem-sta-head">
              <span className="cs-label">
                3) Reducing Noise Takes Intention
              </span>
            </span>
            <p>
              {"There's a lot of talk about \"using more AI\" to solve alert fatigue. But the truth is, you just need to cut back on the metrics to start with - fewer, more meaningful ones. These make sense when they get correlated and validated with some proper statistical analysis (we're talking "}
              <a href="https://asq.org/quality-resources/six-sigma" style={{"textDecoration":"underline","color":"#167aa8"}}>
                {"Six Sigma "}
              </a>
              {" patterns and baseline drift detection here)."}
            </p>
            <span className="problem-sta-head">
              <span className="cs-label">
                4) Prediction Makes Reliability Investment Defensible
              </span>
            </span>
            <p>
              With Monte Carlo forecasting at our disposal, our reliability conversations moved from being all about firefighting and reacting to planned, measurable improvement. This made it so much easier for leaders to justify budget because the expected reliability ROI was clear.
            </p>
            <span className="problem-sta-head">
              <span className="cs-label">
                5) Plain Language Insights Get Executive Trust
              </span>
            </span>
            <p>
              When we started mapping our observability insights to business journeys and business risk, reliability suddenly became a leadership-level KPI. It was no longer some afterthought that nobody really paid much attention to
            </p>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
