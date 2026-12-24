import type { CaseStudy } from '@/data/case-studies';
import Icon from '@/components/ds/Icon';
import '@/components/sections/cards.css';

type Props = { study: CaseStudy; newTab?: boolean; hidden?: boolean };

/** One case study card: picture, title, date and "View Case Study". The whole card is the link. */
export default function CaseStudyCard({ study, newTab, hidden }: Props) {
  return (
    <article className="hcb-card" style={hidden ? { display: 'none' } : undefined}>
      <div className="hcb-media"><img src={study.image} alt={study.imageAlt} loading="lazy" /></div>
      <h3><a href={study.href} target={newTab ? '_blank' : undefined}>{study.title}</a></h3>
      <div className="hcb-foot">
        <p className="hcb-meta"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="5.500" width="16" height="14.500" rx="3" /><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4" /></svg>{study.date}</span></p>
        <span className="hcb-more" aria-hidden="true">View Case Study<Icon name="arrow" /></span>
      </div>
    </article>
  );
}
