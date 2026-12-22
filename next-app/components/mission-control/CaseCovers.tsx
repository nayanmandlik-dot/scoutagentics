'use client';

import './case-covers.css';
import { useState, type ReactNode } from 'react';
import Icon from '../ds/Icon';

export type Story = { href: string; industry: string; date: string; image: string; title: string; summary: string; highlight: string; challenge: string; solution: string; result: string };

/** Mission Control's stories. `summary` is the live site's text. Every number and date comes from the case study page the story links to. */
const STORIES: Story[] = [
  {
    href: '/Fortune200Reliability.html', industry: 'Manufacturing', date: 'Dec 19, 2025', image: '/Images/case-studies/cover-fortune-200-reliability.webp',
    title: 'Fortune 200 Reliability with Scout + Broadcom NetOps',
    summary: 'Delivering executive-ready reliability at a Fortune 200 manufacturer with Scout and Broadcom NetOps — one command hub for the whole operation.',
    highlight: 'MTTR down 41%',
    challenge: 'Siloed tools sent conflicting signals, so incidents were slow to sort out.',
    solution: 'Scout works with Broadcom NetOps to give every service and plant one reliability score.',
    result: 'MTTR down 41%, P1/P2 incidents down 28%, alert fatigue down about 60%',
  },
  {
    href: '/GlobalLogisticCaseStudy.html', industry: 'Logistics', date: 'Jan 15, 2026', image: '/Images/case-studies/cover-global-logistics.webp',
    title: 'Global Logistics Incident Response Automation',
    summary: 'Scout and AppNeta gave a global logistics team real-time visibility, AI-driven monitoring, and faster MTTR to prevent delays and improve delivery reliability.',
    highlight: 'MTTR down 40–60%',
    challenge: 'Fragmented monitoring and slow manual triage delayed the response to incidents.',
    solution: 'Scout works on top of AppNeta and existing tools to find causes and send incidents to the right team.',
    result: 'MTTR down 40–60% and fewer shipping delays',
  },
  {
    href: '/MultiCloudVisibilityCaseStudy.html', industry: 'Retail', date: 'Feb 4, 2026', image: '/Images/case-studies/cover-multi-cloud-retailer.webp',
    title: 'Multi-Cloud Visibility for a Global Retailer',
    summary: 'A global retailer uses Scout to unify multi-cloud observability into a single reliability score with predictive insights, reducing noise and speeding incident resolution.',
    highlight: 'One reliability score across clouds and tools',
    challenge: 'Separate tools for cloud, apps and networks told different stories during incidents.',
    solution: 'Scout connected the tools they already had and turned the signals into one score.',
    result: 'One reliability score across clouds and tools',
  },
];

type Props = { title?: ReactNode; lead?: string; stories?: Story[] };

/**
 * Case studies, shared by Mission Control (the defaults) and the Assessment page: three picture covers.
 * The chosen one opens to show challenge, solution and result.
 */
export default function CaseCovers({
  title = <>Proof that <span>one dashboard</span> works</>,
  lead = 'See how teams get complete visibility and control over their AI workforce and IT operations using Scout.',
  stories = STORIES,
}: Props) {
  const [open, setOpen] = useState(0);
  return (
    <section className="pv" aria-labelledby="proof-title">
      <div className="container">
        <div className="pv-head">
          <h2 id="proof-title">{title}</h2>
          <p className="pv-lead">{lead}</p>
        </div>
        <div className="pv-covers" data-open={open}>
          {stories.map((story, i) => (
            <article key={story.href} className={i === open ? 'pv-cover is-open' : 'pv-cover'}>
              <img src={story.image} alt="" width={1200} height={800} loading="lazy" decoding="async" />
              <div className="pv-copy">
                <span className="pv-tag">{story.industry}</span>
                <h3><button type="button" aria-expanded={i === open} aria-controls={`story-${i}`} onClick={() => setOpen(i)}>{story.title}</button></h3>
                <p className="pv-highlight">{story.highlight}</p>
                <div className="pv-more" id={`story-${i}`}>
                  <p className="pv-summary">{story.summary}</p>
                  <dl className="pv-steps">
                    <div><dt>Challenge</dt><dd>{story.challenge}</dd></div>
                    <div><dt>Solution</dt><dd>{story.solution}</dd></div>
                    <div className="pv-result"><dt>Result</dt><dd>{story.result}</dd></div>
                  </dl>
                  <p className="pv-foot"><a href={story.href} aria-label={`Read the full story: ${story.title}`}>Read the full story<Icon name="arrow" /></a><span>{story.date}</span></p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="pv-all"><a href="/Case-Studies.html">Read more case studies<Icon name="arrow" /></a></p>
      </div>
    </section>
  );
}
