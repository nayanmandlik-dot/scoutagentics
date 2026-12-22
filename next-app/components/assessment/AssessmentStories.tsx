import CaseCovers, { type Story } from '../mission-control/CaseCovers';

/** Every figure, date and claim comes from the case study page the story links to. */
const stories: Story[] = [
  {
    href: '/ReliabilityAnalyticsCaseStudy.html', industry: 'Enterprise IT', date: 'Jan 22, 2026', image: '/Images/case-studies/cover-predictive-analytics.webp',
    title: 'Reduce Downtime 45% with Predictive Analytics',
    summary: 'Scout reduced downtime by 45% by unifying infrastructure, application, and network telemetry into a predictive reliability score.',
    highlight: '45% less downtime',
    challenge: 'Teams used different tools and metrics, and most issues surfaced only after users felt them.',
    solution: 'Scout turned infrastructure, app and network data into one RI² score and forecast the effect of changes.',
    result: '45% less downtime across business-critical services',
  },
  {
    href: '/itreliabilityreporting.html', industry: 'Financial services', date: 'Feb 26, 2026', image: '/Images/case-studies/cover-financial-reporting.webp',
    title: 'IT Reliability Reporting for Financial Firms',
    summary: 'A large financial institution unified fragmented uptime reporting into a single, business-readable RI² score for IT and executives alike.',
    highlight: 'One clear RI² score per service',
    challenge: 'Each team reported its own KPIs, so monthly reports were manual, late and often argued over.',
    solution: 'Scout was layered on the existing monitoring to give every critical service one RI² score.',
    result: 'Standardized reports that both IT and business leaders understand',
  },
  {
    href: '/strengtheningbusinesscasestudy.html', industry: 'Enterprise IT', date: 'Mar 24, 2026', image: '/Images/case-studies/cover-business-continuity.webp',
    title: 'Business Continuity with Reliability Intelligence Index',
    summary: "A large-scale enterprise leveraged Scout's RI² and predictive reliability forecasting for a smooth cloud migration while maintaining business continuity.",
    highlight: 'Faster root cause analysis, less alert fatigue',
    challenge: 'Dozens of critical services ran on AWS and on-site systems, watched by tools that did not work together.',
    solution: 'Scout brought the data together in one RI² score and predicted the impact of fixes before release.',
    result: 'Faster root cause analysis, less alert fatigue and earlier warning of problems',
  },
];

export default function AssessmentStories() {
  return (
    <CaseCovers
      title={<>Proof that <span>reliability scoring</span> works</>}
      lead="See how teams use Scout's Reliability Intelligence Index (RI²) to unify metrics and prove business impact."
      stories={stories}
    />
  );
}
