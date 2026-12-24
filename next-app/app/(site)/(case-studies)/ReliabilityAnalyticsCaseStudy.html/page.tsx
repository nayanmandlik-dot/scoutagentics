import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import ContactModal from '@/components/modals/ContactModal';

export const metadata: Metadata = {
  title: 'Reduce Downtime 45% with Predictive Analytics | Scout',
  description: 'Scout unified infrastructure, application, and network telemetry into a predictive reliability model, reducing downtime by 45% for enterprise IT teams.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/ReliabilityAnalyticsCaseStudy.html' },
  openGraph: {
    title: 'Reducing Downtime by 45% with Predictive Reliability Analytics',
    description: 'Scout reduced downtime by 45% by unifying infrastructure, application, and network telemetry into a predictive reliability score that enabled early risk detection and faster issue resolution.',
    url: 'https://www.scoutagentics.com/ReliabilityAnalyticsCaseStudy.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/RPICaseStudyMetaImage.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reducing Downtime by 45% with Predictive Reliability Analytics',
    description: 'Scout reduced downtime by 45% by unifying infrastructure, application, and network telemetry into a predictive reliability score that enabled early risk detection and faster issue resolution.',
    images: 'https://www.scoutagentics.com/Images/case-studies/RPICaseStudyMetaImage.jpg',
  },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/ReliabilityAnalyticsCaseStudy.html"
      title="Reducing Downtime by 45% with Predictive Reliability Analytics"
      subtitle="Scout cut downtime 45% using unified telemetry and predictive reliability insights."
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
                  To reduce downtime, a large enterprise running core digital services across AWS, on-premises, and SD-WAN needed a way to measure, predict, and improve reliability. Despite having a range of monitoring tools in place, they were still struggling to discover incidents promptly and taking too long to troubleshoot. Leadership also had difficulty obtaining a clear, single view of reliability. They ended up implementing Scout, a cloud-native Event Intelligence Service that takes complex telemetry data and turns it into plain language insights focused on reliability. Using RI² Score, Predictor (Monte Carlo forecasting), Trender (KAMA baseline), Blender (Six Sigma analysis) and agentic AI automation, they were able to move from a firefighting mindset to proactive reliability operations. This shift led to a 45% reduction in downtime.
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/RPICaseStudyMetaImage.jpg" alt="Laptop showing AI-driven reliability and downtime analytics with performance charts and scoring metrics, viewed in a high-tech data center with layered digital network visualizations." className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Problem Statement
            </h2>
            <p>
              The organisation was struggling with reliability breakdowns that kept on popping up due to a lack of standardised approach across the board:
            </p>
            <div style={{"paddingLeft":"12px"}}>
              <span className="problem-sta-head">
                <b>
                  1. No single view of reliability
                </b>
              </span>
              <p>
                We had different teams using different tools and metrics to measure health and uptime, which just led to conflicting views and a jumbled mess of reports that nobody really understood.
              </p>
              <span className="problem-sta-head">
                <b>
                  2. Flood of false alarms and slow root cause analysis
                </b>
              </span>
              <p>
                With thousands of alarms and metrics flying in, teams were spending all their time trying to sift through the noise and figure out what was really going on which of course just kept making things worse.
              </p>
              <span className="problem-sta-head">
                <b>
                  3. Too reactive, not enough proactive operations
                </b>
              </span>
              <p>
                {"Most of the time, issues weren't being picked up until they'd already had an impact on users, and we just couldn't predict how changes to capacity, routing or releases would affect uptime."}
              </p>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Architecture
            </h2>
            <img src="/Images/case-studies/PredictReliability.png" alt="Predict reliability outcomes with Scout." className="img-fluid" fetchPriority="high" loading="eager" />
            <p>
              {"Here's the actual architecture pattern we used to get to a place where we could predict reliability outcomes with Scout."}
            </p>
            <ul>
              <li>
                <b>
                  {"Ingest: "}
                </b>
                We pulled in real-time and historical data from infrastructure, applications and networks, and linked it up with our existing tools (Splunk/Dynatrace/AppNeta/Broadcom etc).
              </li>
              <li>
                <b>
                  {"Normalise & Score: "}
                </b>
                We mapped all that telemetry data into 13 RI² reliability buckets and rolled it all up into a single RI² Score so everyone was on the same page.
              </li>
              <li>
                <b>
                  {"Analyze & Predict: "}
                </b>
              </li>
              <ul>
                <li>
                  <b>
                    {"Predictor: "}
                  </b>
                  We used Monte Carlo simulations to forecast how changes would affect reliability.
                </li>
                <li>
                  <b>
                    {"Trender: "}
                  </b>
                  We used KAMA trend baselines to detect early signs of degradation.
                </li>
                <li>
                  <b>
                    {"Blender: "}
                  </b>
                  We used Six Sigma correlation to isolate the real issues and cut down on noise.
                </li>
              </ul>
              <li>
                <b>
                  Act:
                </b>
                {" Agentic AI converted all that into plain language insights and recommendations, which in turn triggered proactive alerts and kicked off faster resolution."}
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Results
            </h2>
            <p>
              After putting it all together, the customer saw some pretty impressive results:
            </p>
            <ul>
              <li>
                45% less downtime across business-critical services
              </li>
              <li>
                Detection of incidents got a lot faster thanks to early degradation signals (Trender + RI² shifts)
              </li>
              <li>
                Less noise thanks to focusing on just 13 RI² buckets, rather than all the raw alarms
              </li>
              <li>
                MTTR went down thanks to plain language AI insights and guided remediation steps
              </li>
              <li>
                Change planning got smarter thanks to Monte Carlo forecasting to help evaluate reliability ROI and risk before deployment
              </li>
              <li>
                Executive alignment thanks to a single reliability score and consistent reporting across teams.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <p>
              Getting everyone on the same page with a single, standardised reliability score did wonders for eliminating conflicting interpretations from different monitoring tools. It also made reliability discussions consistent across the board. By cutting back telemetry data to a small set of reliability drivers, we were able to cut down on false alarms. This helped teams focus on the signals that really mattered - the ones tied to downtime and business impact. And with trend-based detection against a long term baseline, we were able to spot slow degradation earlier on. This helped us intervene before the issues escalated. By forecasting reliability impact with simulation, we were able to improve change planning and come up with more confident prioritisation and investment decisions. And plain language, business aligned insights improved executive visibility and cross-functional coordination - which in turn has supported ongoing, measurable reliability improvements.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
