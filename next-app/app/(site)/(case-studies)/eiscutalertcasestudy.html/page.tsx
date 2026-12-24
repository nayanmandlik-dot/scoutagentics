import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';

export const metadata: Metadata = {
  title: 'How Event Intelligence System Cut Alert Noise by 97% | Scout',
  description: 'Discover how the Event Intelligence System reduced alert noise by 97% with smarter event correlation and faster issue detection.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/eiscutalertcasestudy.html' },
  openGraph: {
    title: 'How Event Intelligence System Cut Alert Noise by 97%',
    description: 'Discover how the Event Intelligence System reduced alert noise by 97% with smarter event correlation and faster issue detection.',
    url: 'https://www.scoutagentics.com/eiscutalertcasestudy.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/meta-image-eis-case-study-1.png',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Event Intelligence System Cut Alert Noise by 97%',
    description: 'Discover how the Event Intelligence System reduced alert noise by 97% with smarter event correlation and faster issue detection.',
    images: 'https://www.scoutagentics.com/Images/case-studies/meta-image-eis-case-study-1.png',
  },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/eiscutalertcasestudy.html"
      title="How Event Intelligence System Cut Alert Noise by 97%"
      subtitle="Smarter alerts. Less noise."
      metadata={metadata}
    >
      <section className="Dashboard-overview-section">
        <div className="container">
          <div className="dashboard-title pt-3 cs-shortdesc cs-long">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>
                  Overview
                </h2>
                <p>
                  {"Every ops team knows the drill: a dashboard lights up with hundreds of alerts, and you're left trying to wade through the noise. For one enterprise running business-critical services, the problem had become an everyday challenge. Thousands of alerts were flooding in daily from several monitoring tools - and the signal was well and truly buried."}
                </p>
                <p>
                  {"This case study takes a look at how that organisation deployed Scout's "}
                  <a href="/feature/eis.html" style={{"textDecoration":"none","color":"#0669ff"}}>
                    {"Event Intelligence System, "}
                  </a>
                  {" a unified AI-powered observability and event management platform, to cut alert noise by 97%, speed up incident resolution and restore confidence in ops and leadership alike."}
                </p>
                <p>
                  {"The organization's tech estate spans on-premises data centres, multiple public cloud providers and a growing SaaS portfolio. Its IT operations team was composed of SREs, network engineers and infrastructure managers, who maintained availability 24/7 using several independent monitoring platforms for "}
                  <a href="/feature/application-manage1.html" style={{"textDecoration":"none","color":"#0669ff"}}>
                    {"application performance "}
                  </a>
                  {" network health and cloud resource utilisation."}
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/meta-image-eis-case-study-1.png" alt="How Event Intelligence System Cut Alert Noise by 97%" className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              The Challenge
            </h2>
            <p>
              {"The ops team were getting thousands of raw alerts per day, but most of them were non-actionable. We're talking duplicate notifications from multiple tools, false alarms from static thresholds and transient anomalies that auto-resolved in minutes. Critical incidents were getting lost in the noise and were only really spotted when customers started to complain."}
            </p>
            <p>
              The monitoring tools were all doing their own thing, with no shared context. A single root cause event could be triggering dozens of disconnected alerts, and engineers were having to manually cross-reference different tools to get a handle on what was actually happening.
            </p>
            <p>
              {"And the results weren't great:"}
            </p>
            <ul>
              <li>
                Analyst fatigue was setting in. Engineers were spending most of their shifts triaging noise rather than sorting out the real issues, which was eroding focus and morale.
              </li>
              <li>
                Slower incident detection and resolution times: Critical events were getting lost in the alert flood, so it was taking longer and longer to detect and fix them.
              </li>
              <li>
                Collapsed trust: Staff stopped relying on automated alerts and started doing manual checks, effectively bypassing the systems that were supposed to be protecting availability.
              </li>
              <li>
                Business risk: Undetected degradations were leading to customer-facing outages, SLA breaches and revenue exposure at peak times.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Solution Overview
            </h2>
            <p>
              {"The organization deployed Scout Event Intelligence System, a unified observability platform that's powered by AI and built for hybrid, multi-cloud environments. The platform's core principle is simple: fewer alerts, higher accuracy and zero alert fatigue. Here's how it integrates with existing monitoring tools and processes events through multiple layers of AI-driven analysis before any alert reaches a human operator."}
            </p>
            <p>
              <b>
                {"Core Capabilities : "}
              </b>
            </p>
            <ul>
              <li>
                <p>
                  <b>
                    Correlating Events Across the Board:
                  </b>
                  {" Correlates signals from all the monitoring tools to link related alerts to a common root cause, turning hundreds of symptoms into one actionable incident."}
                </p>
              </li>
              <li>
                <p>
                  <b>
                    Getting Rid of Duplicate Alerts:
                  </b>
                  {" Automatically consolidates duplicate alerts and suppresses transient alerts that historically auto-resolve, eliminating the noise that was overwhelming the team."}
                </p>
              </li>
              <li>
                <p>
                  <b>
                    Intelligent Anomaly Detection:
                  </b>
                  {" Learns each environment's unique baselines to detect abnormal behaviour without static thresholds, reducing false positives over time."}
                </p>
              </li>
              <li>
                <p>
                  <b>
                    Adding Context to Events:
                  </b>
                  {" Enriches events with topology, dependency mapping and historical patterns, then prioritises by business impact and service criticality."}
                </p>
              </li>
              <li>
                <p>
                  <b>
                    Root cause analysis in seconds:
                  </b>
                  {" Pinpoints issue sources across infrastructure-to-application layers in seconds, auto-suggesting resolution paths."}
                </p>
              </li>
              <li>
                <p>
                  <b>
                    Reliability Intelligence Index (RI²):
                  </b>
                  {" Scout's patented reliability score gives you a single, business-aligned health metric per service, a shared language for engineers and executives."}
                </p>
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              How it Worked
            </h2>
            <p>
              Deployment was a phased, low-disruption affair - no rip-and-replace required:
            </p>
            <p>
              <b>
                {"Phase 1 - Integration: "}
              </b>
              Scout connected to the existing monitoring tools via pre-built integrations, ingesting events into a unified pipeline. All done in minutes with zero disruption to existing workflows.
            </p>
            <p>
              <b>
                {"Phase 2 - Learning from the Past: "}
              </b>
              The AI engine analysed historical data to establish behavioural baselines, map recurring noise sources and catalogue event relationships for correlation.
            </p>
            <p>
              <b>
                {"Phase 3 - Correlating and Tuning: "}
              </b>
              AI-driven pattern recognition activated correlation policies, grouping related alerts into unified incidents and suppressing duplicates. Operator feedback continuously refined accuracy.
            </p>
            <p>
              <b>
                {"Phase 4 - Deploying RI²: "}
              </b>
              The Reliability Intelligence Index was deployed across critical services, giving each a single health score. Ops teams prioritised by business exposure; leadership gained a clear reliability dashboard. Throughout, existing monitoring tools remained fully operational. Scout functioned like an extra layer of intelligence on top of what was already in place, adding correlation, enrichment and prioritization without replacing any of the systems that were already being used.
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Results and Business Impact
            </h2>
            <div className="table-responsive pt-2">
              <table className="table table-bordered table-striped align-middle text-left shadow-sm">
                <thead className="table-light">
                  <tr>
                    <th>
                      Metric
                    </th>
                    <th>
                      Before Scout
                    </th>
                    <th>
                      After Scout
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <b>
                      Daily Alert Volume
                      </b>
                    </td>
                    <td>
                      Thousands of raw alerts
                    </td>
                    <td>
                      Focused, actionable incidents
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <b>
                      Alert Noise Level
                      </b>
                    </td>
                    <td>
                      ~85%+ non-actionable
                    </td>
                    <td>
                      97% noise reduction
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <b>
                      Root Cause Identification
                      </b>
                    </td>
                    <td>
                      Hours of manual work
                    </td>
                    <td>
                      Seconds with AI analysis
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <b>
                      Monitoring Trust
                      </b>
                    </td>
                    <td>
                      Low - manual workarounds
                    </td>
                    <td>
                      High - intelligence-driven
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <b>
                      Service Health Visibility
                      </b>
                    </td>
                    <td>
                      Fragmented dashboards
                    </td>
                    <td>
                      Unified RI² score per service
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <b>
                      Operational Mode
                      </b>
                    </td>
                    <td>
                      Reactive firefighting
                    </td>
                    <td>
                      Proactive, predictive ops
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li>
                Faster triage and resolution: Triage dropped from hours to minutes; MTTR improved substantially across all severity levels.
              </li>
              <li>
                Eliminated analyst fatigue: Engineers shifted from reactive firefighting to proactive infrastructure management, improving morale and retention.
              </li>
              <li>
                Stronger SLA performance: Predictive insights enabled the team to address issues before customer impact, improving uptime and protecting revenue.
              </li>
              <li>
                Executive-level visibility: RI² gave leadership a business-aligned reliability metric enabling data-driven decisions on infrastructure investment and risk.
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <p>
              {"This engagement proved that alert volume is not visibility without intelligent correlation and prioritization, more notifications only bury the signals that matter. "}
              <a href="/AI-feature.html" style={{"textDecoration":"none","color":"#0669ff"}}>
                {"AI-powered event intelligence "}
              </a>
              {" is no longer optional for hybrid, multi-cloud environments; the complexity of modern infrastructure simply exceeds any team’s capacity to manually triage. Unified observability, consolidating siloed tools into one intelligent platform, is what makes cross-domain root cause analysis possible."}
            </p>
            <p>
              Equally important, business-aligned reliability metrics like Scout’s Reliability Intelligence Index transformed infrastructure health from a technical concern into a strategic conversation shared by engineers and executives alike. And the organization achieved all of this without ripping and replacing its existing monitoring stack. Scout deployed as an intelligence layer on top of current tools, delivering 97% noise reduction with zero disruption.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
