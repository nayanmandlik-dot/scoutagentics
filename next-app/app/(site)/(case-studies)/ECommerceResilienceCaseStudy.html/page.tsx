import type { Metadata } from 'next';
import CaseStudyPage from '@/components/case-study/CaseStudyPage';
import ContactModal from '@/components/modals/ContactModal';

export const metadata: Metadata = {
  title: 'E-Commerce Reliability Across AWS, Azure & GCP',
  description: 'Scout combines Broadcom DX with RI² and Reliability Advisor to deliver unified e-commerce reliability across AWS, Azure, and GCP in one dashboard.',
  keywords: 'agentic workflow, autonomous network operations, agentic workflow tool, agentic ai workplace , Reliability',
  robots: 'index, follow',
  authors: { name: 'Scout' },
  alternates: { canonical: 'https://www.scoutagentics.com/ECommerceResilienceCaseStudy.html' },
  openGraph: {
    title: 'E-Commerce Reliability Across AWS, Azure & GCP | Scout',
    description: 'By combining Broadcom DX Operational Intelligence with Scout’s Reliability Intelligence Index and Reliability Advisor, the enterprise standardized service-level reliability across hybrid environments, accelerating triage, reducing rework, and scaling consistent operations across tenants and services.',
    url: 'https://www.scoutagentics.com/ECommerceResilienceCaseStudy.html',
    siteName: 'Scout',
    type: 'website',
    images: {
      url: 'https://www.scoutagentics.com/Images/case-studies/Case-study-9-meta.jpg',
      width: 1200,
      height: 800,
      type: 'image/jpeg',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Commerce Reliability Across AWS, Azure & GCP | Scout',
    description: 'By combining Broadcom DX Operational Intelligence with Scout’s Reliability Intelligence Index and Reliability Advisor, the enterprise standardized service-level reliability across hybrid environments, accelerating triage, reducing rework, and scaling consistent operations across tenants and services.',
    images: 'https://www.scoutagentics.com/Images/case-studies/Case-study-9-meta.jpg',
  },
  other: { title: 'E-Commerce Reliability Across AWS, Azure & GCP | Scout' },
};

export default function Page() {
  return (
    <CaseStudyPage
      href="/ECommerceResilienceCaseStudy.html"
      title={'Ensuring Peak‑Season E‑Commerce Resilience with Scout across AWS, Azure & GCP'}
      subtitle="Ensuring E-Commerce Reliability During Peak Seasons on Cloud."
      metadata={metadata}
      demo="Book a Demo"
      modal={<ContactModal logo="/Images/ScoutIT-AI-Main-Logo.svg" badgeAlt="gdpr logo" />}
    >
      <section className="Dashboard-overview-section">
        <div className="container">
          <div className="dashboard-title pt-3 cs-shortdesc cs-short">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <h2>
                  Short Description
                </h2>
                <p>
                  Every holiday season, traffic surges, patience shrinks and tiny reliability gaps become expensive headlines. A global e-commerce team used Scout to get one reliability truth across AWS, Azure and GCP, simulate “what-ifs” before code froze and cut through alert noise when every minute mattered.
                </p>
              </div>
              <div className="col-lg-6">
                <img src="/Images/case-studies/Case-study-9-meta.jpg" alt={"Ensuring Peak‑Season E‑Commerce Resilience with Scout across AWS, Azure & GCP"} className="sd-img" />
              </div>
            </div>
          </div>
          <div className="dashboard-title">
            <h2>
              Problem Statement
            </h2>
            <p>
              During the Black Friday readiness exercise, the organization encountered recurring challenges, including cold starts, sporadic throttling, and cross-cloud dependencies failing in unexpected areas. Operational data was distributed across ten different monitoring tools, yet none provided a cohesive narrative that executives could easily understand or act upon. The incident war rooms were noisy and reactive; engineers spent valuable time chasing alerts while customer transactions stalled and shopping carts timed out. Senior leadership sought clear, plain-language explanations and tangible evidence that additional investment would meaningfully improve reliability. As the VP of IT Operations summarized, “We weren’t short on dashboards. We were short on clarity.”
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Architecture
            </h2>
            <p>
              Telemetry from AWS, Azure, GCP (and a few on-prem services) flowed into Scout’s normalization layer. We added service maps, customer-journey tags and deployment metadata so reliability tied back to revenue paths.
            </p>
            <span>
              <b>
                RI² (13 Buckets)
              </b>
            </span>
            <p>
              The patented Reliability Intelligence Index condensed thousands of signals into one score per journey, region and service. Engineers saw detail; execs saw a score with trend and context.
            </p>
            <span>
              <b>
                Predictor (Monte Carlo)
              </b>
            </span>
            <p>
              Before peak, we ran up to 100k simulations on capacity, routing and timeout policies. The team picked the options that lifted RI² without overspending.
            </p>
            <span>
              <b>
                Blender (Six Sigma)
              </b>
            </span>
            <p>
              Real-time variance analysis pulled patterns from noisy alarms think: “this latency spike correlates with function X cold starts in region Y after deploy Z.”
            </p>
            <span>
              <b>
                Trender (KAMA)
              </b>
            </span>
            <p>
              A 100-day baseline flagged slow drift the kind that never pages you but bites on Cyber Monday.
            </p>
            <span>
              <b>
                Agentic Workforce
              </b>
            </span>
            <p>
              Orchestrator + sub-agents summarized root cause in plain language and pushed fix suggestions into the team’s ITSM flow. No bot small talk just “do this next.”
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              {"Results & Outcomes"}
            </h2>
            <span>
              <b>
                Noise Down, Focus Up
              </b>
            </span>
            <p>
              35-60% fewer non-actionable alerts during peak windows; on-call focused on real incidents.* Faster Fixes 25-45% MTTR reduction thanks to agentic summaries and one-page RCAs.
            </p>
            <span>
              <b>
                RI² Lift
              </b>
            </span>
            <p>
              Where It Counts +8-15 points on checkout and search journeys after pre-peak tuning (capacity, timeouts and routing informed by simulations).
            </p>
            <span>
              <b>
                Smarter Spend
              </b>
            </span>
            <p>
              Monte Carlo runs let the team right-size burst capacity without over-provisioning
            </p>
            <span>
              <b>
                Executive Clarity
              </b>
            </span>
            <p>
              Weekly RI² briefings replaced dashboard tours; decisions moved faster because the story was clear.
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              {"TCO & Operational Efficiency"}
            </h2>
            <p>
              <b>
                Tool Consolidation:
              </b>
              {" Retire redundant monitors and reduce manual analysis time."}
            </p>
            <p>
              <b>
                Cloud Efficiency:
              </b>
              {" Use Predictor to buy the reliability you need not the capacity you don’t."}
            </p>
            <p>
              <b>
                People Costs:
              </b>
              {" Fewer incidents + lower MTTR = fewer war rooms and less after-hours burn."}
            </p>
            <p>
              <b>
                Data Retention:
              </b>
              {" Keep 12 months where it’s valuable; archive cold lanes to manage storage."}
            </p>
            <p>
              <b>
                Adoption Path:
              </b>
              {" Start with RI² and agentic summaries for quick wins; deepen impact by integrating CI/CD and feature flags for pre-flight risk checks."}
            </p>
          </div>
          <div className="dashboard-title">
            <h2>
              Lessons Learned
            </h2>
            <p>
              The engagement showed that a single RI² view created a shared reliability truth for both operations and executives, while Monte Carlo simulations removed costly guesswork and Six Sigma analysis highlighted the few changes that truly mattered. KAMA baselines surfaced slow performance drift before it became a problem, and agentic summaries turned noisy telemetry into clear next steps. To see how unified RI², predictive simulations, and agentic insights can strengthen your next peak season, connect with our team for a tailored reliability assessment.
            </p>
          </div>
        </div>
      </section>
    </CaseStudyPage>
  );
}
