import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';

export const metadata: Metadata = {
  title: 'Cloud Migration Reliability with Scout | Case Study',
  description: 'Discover how a large enterprise used Scout to turn cloud migration reliability into a business advantage with predictive AI monitoring insights.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace , Cloud Migration Reliability',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/cloudmigrationcasestudy.html' },
  openGraph: {
    title: 'Getting Cloud Migration Right with Scout: Turning Reliability into a Business Advantage',
    description: "A large-scale enterprise used Scout's RI² score plus predictive reliability forecasting to smooth out their cloud migration ",
    url: 'https://www.scoutagentics.com/cloudmigrationcasestudy.html',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/meta-image-rpi-case-study-8.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Getting Cloud Migration Right with Scout: Turning Reliability into a Business Advantage',
    description: "A large-scale enterprise used Scout's RI² score plus predictive reliability forecasting to smooth out their cloud migration ",
    images: 'https://www.scoutagentics.com/Images/case-studies/meta-image-rpi-case-study-8.jpg',
  },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/cloudmigrationcasestudy.html"
      title="Turn Cloud Migration into a Business Advantage with Scout"
      subtitle="Cloud Migration with Scout"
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
                  {"Cloud migration is supposed to bring a company agility, but in reality, it often throws up new problems - latency spikes, service failures, endless noisy alerts and the \"it works in dev\" mystery."}
                </p>
                <p>
                  {"This financial services firm with a global footprint was migrating a critical customer portal and several backend services from on premises to AWS and a hybrid setup. The issue wasn't lack of monitoring - they had plenty. The problem was that every tool was telling a completely different story."}
                </p>
                <p>
                  <b>
                    What they encountered during their migration:
                  </b>
                </p>
                <ul>
                  <li>
                    Different reliability metrics from every tool across app, infrastructure and network layers
                  </li>
                  <li>
                    Alert fatigue from all the overlapping tools (Splunk + Dynatrace + network monitoring)
                  </li>
                  <li>
                    Slow root cause analysis during cutovers and release windows
                  </li>
                </ul>
                <p>
                  Business leaders were asking: “Are we actually more reliable now?” - and demanding more than just a pretty dashboard to prove it.
                </p>
                <p>
                  They needed something that would give them reliable, measurable and predictable IT service performance - especially when they were changing things.
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/meta-image-rpi-case-study-8.jpg" alt="Turn Cloud Migration into a Business Advantage with Scout" className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Solution Overview
            </h2>
            <p>
              They deployed Scout, a cloud-native Reliability monitoring platform designed to turn telemetry into plain-language, business-relevant answers.
            </p>
            <p>
              <b>
                What Scout Delivered
              </b>
            </p>
            <ul>
              <li>
                RI² score: A single, standardised reliability KPI that brings together thousands of metrics from across their hybrid cloud setup
              </li>
              <li>
                {"Predictive forecasting: Reliability forecasting and 'what if' simulation to estimate the reliability impact of the changes they were about to make"}
              </li>
              <li>
                Blender: Statistical pattern detection to chop through the noise and find the underlying problems
              </li>
              <li>
                Trender: Early warning when their system started to drift - before it became a customer-impacting incident
              </li>
              <li>
                Agentic AI reliability analytics: Triage support, reliability drivers and plain-English insights that cut down on manual digging
              </li>
            </ul>
          </div>
          <div className="dashboard-title">
            <h2>
              Architecture
            </h2>
            <p>
              Scout was deployed as an intelligence layer across the company’s existing observability stack, sitting above AWS, on-prem systems, and the network paths connecting them. It continuously ingested telemetry logs, metrics, traces, and alarms from tools like Splunk, Dynatrace, AppNeta, and DX NetOps/OI. Those signals were then normalized into the Reliability Intelligence Index (RI²). Instead of forcing teams to reconcile competing dashboards, Scout translated cross-domain telemetry into one RI² score. It also explained what was driving movement in that score using its 13 reliability buckets.
            </p>
            <p>
              During migration waves, Trender (KAMA) compared current behavior against a rolling 100-day baseline to surface early drift. Blender (Six Sigma analysis) correlated patterns across noisy alerts to isolate true reliability drivers. Predictor (Monte Carlo forecasting) ran high-volume simulations to estimate the reliability impact of upcoming changes, helping IT Ops and Network Ops plan cutovers with clearer risk visibility and fewer surprises.
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Results
            </h2>
            <p>
              With Scout, the migration program shifted from firefighting to measurable reliability improvement, giving the teams a reliable way to track IT service reliability across hybrid paths and making reliability status something that could be easily explained to executives in plain language.
            </p>
            <p>
              Alerts fell because they were focusing on the reliability metrics that influence the RI² score, not just raw event volume, allowing for faster triage and consistent root cause analysis (RCA) during release windows.
            </p>
            <p>
              Most importantly, they were able to run reliability forecasting ahead of their major cutovers and quantify the reliability impact analysis of the changes they were making. They could then check afterwards whether those changes had actually had the desired outcome, supporting a culture of continuous improvement (reliability) rather than just trying to stabilise things temporarily.
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <p>
              One of the biggest challenges with cloud migrations is that every tool has a different idea of what reliability looks like. The breakthrough was using the RI² score as a single, shared reliability KPI - something that all teams could agree on. With reliability forecasting they were able to predict the impact of the changes they were making before they shipped. This case study shows how a standardised reliability score turned migration risk into a business conversation. Thinking about implementing a standard way to measure and improve the reliability of your IT service during a migration project?
            </p>
            <p>
              Want a standardized way to measure and improve IT service reliability during migration?
            </p>
            <p>
              {"Book a demo with "}
              <a href="/" style={{"textDecoration":"none","color":"#0669ff"}}>
                {" Scout"}
              </a>
              {" Learn the scoring model :"}
              <a href="/feature/RPI-index.html" style={{"textDecoration":"none","color":"#0669ff"}}>
                {" Scout RI²"}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
