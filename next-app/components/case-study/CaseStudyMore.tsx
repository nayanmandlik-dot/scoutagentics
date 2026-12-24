'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { CASE_STUDIES } from '@/data/case-studies';
import CaseStudyCard from './CaseStudyCard';

const SITE = 'https://www.scoutagentics.com';

const decode = (path: string) => { try { return decodeURIComponent(path).toLowerCase(); } catch { return path.toLowerCase(); } };

/** The three case studies listed nearest to this one, which are usually from the same series. Pages not in the list get the newest three. */
function related(path: string) {
  const at = CASE_STUDIES.findIndex((study) => decode(study.href) === decode(path));
  if (at < 0) return CASE_STUDIES.slice(-3).reverse();
  const near = CASE_STUDIES.map((study, i) => ({ study, gap: Math.abs(i - at), newer: i > at }))
    .filter(({ gap }) => gap > 0)
    .sort((a, b) => a.gap - b.gap || Number(b.newer) - Number(a.newer));
  return near.slice(0, 3).map(({ study }) => study);
}

const popup = (url: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  window.open(url, '_blank', 'noopener,noreferrer,width=600,height=500');
};

/** Share buttons and three related case studies, after the article. */
export default function CaseStudyMore() {
  const path = usePathname() ?? '/';
  const [copied, setCopied] = useState(false);
  const url = encodeURIComponent(`${SITE}${path}`);
  const shares = [
    { name: 'Facebook', className: 'cs-share-fb', href: `https://www.facebook.com/sharer/sharer.php?u=${url}`, icon: <path d="M13.500 21v-7.500h2.600l.4-3h-3V8.600c0-.9.3-1.500 1.600-1.500h1.600V4.400a21 21 0 0 0-2.300-.1c-2.300 0-3.900 1.400-3.900 4v2.200H7.900v3h2.600V21h3Z" fill="currentColor" stroke="none" /> },
    { name: 'LinkedIn', className: 'cs-share-li', href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`, icon: <path d="M6.900 8.700H4.100V20h2.800V8.700ZM5.500 4a1.600 1.600 0 1 0 0 3.300 1.600 1.600 0 0 0 0-3.300ZM20 13.500c0-3-1.600-4.900-4.200-4.900-1.400 0-2.400.8-2.800 1.500V8.700h-2.700V20H13v-5.900c0-1.500.6-2.700 2-2.700s1.900 1.100 1.900 2.700V20H20v-6.500Z" fill="currentColor" stroke="none" /> },
    { name: 'X (Twitter)', className: 'cs-share-x', href: `https://twitter.com/intent/tweet?url=${url}`, icon: <path d="M17.500 4h2.800l-6.100 7 7.200 9h-5.600l-4.400-5.600L6.300 20H3.500l6.500-7.500L3.100 4h5.700l4 5.100L17.500 4Zm-1 14.400h1.500L8.200 5.500H6.600l9.900 12.900Z" fill="currentColor" stroke="none" /> },
  ];

  const copy = async () => {
    try { await navigator.clipboard.writeText(`${SITE}${path}`); } catch { return; }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="cs-share container" aria-label="Share this case study">
        <p className="cs-share-label">Share this case study</p>
        <div className="cs-share-icons">
          <button type="button" className="cs-share-btn cs-share-copy" onClick={copy} aria-label={copied ? 'Link copied' : 'Copy link to this case study'}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{copied ? <path d="m5 12.500 4.500 4.500L19 7.500" /> : <path d="M10 14a4.500 4.500 0 0 0 6.400.4l2.600-2.600a4.500 4.500 0 0 0-6.400-6.400l-1.500 1.500M14 10a4.500 4.500 0 0 0-6.400-.4L5 12.200a4.500 4.500 0 0 0 6.400 6.400l1.500-1.500" />}</svg>
          </button>
          {shares.map((share) => (
            <a key={share.name} className={`cs-share-btn ${share.className}`} href={share.href} onClick={popup(share.href)} target="_blank" rel="noopener noreferrer" aria-label={`Share this case study on ${share.name}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{share.icon}</svg>
            </a>
          ))}
        </div>
        <span className="cs-share-status" aria-live="polite">{copied ? 'Link copied' : ''}</span>
      </div>
      <section className="cs-explore" aria-labelledby="cs-explore-title">
        <div className="container">
          <div className="cs-explore-head">
            <h2 id="cs-explore-title">Explore More</h2>
            <p>Continue with related case studies and see how other teams put Scout to work.</p>
          </div>
          <div className="hcb hcb-list">
            <div className="hcb-grid">
              {related(path).map((study) => <CaseStudyCard key={study.href} study={study} />)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
