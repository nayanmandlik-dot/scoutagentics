'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { CASE_STUDIES } from '../../data/case-studies';
import { useHydrated } from '../../lib/use-hydrated';
import Icon from '../ds/Icon';
import './blog-cards.css';

const PER_PAGE = 9;

const SearchContext = createContext<{ term: string; search: (term: string) => void; page: number; goTo: (page: number) => void } | null>(null);

function useSearch() {
  const value = useContext(SearchContext);
  if (!value) throw new Error('Case study components must be inside <CaseStudyLibrary>');
  return value;
}

/** Shares the search term and page between the search box in the hero and the list below it. */
export function CaseStudyLibrary({ children }: { children: ReactNode }) {
  const [term, setTerm] = useState('');
  const [page, setPage] = useState(1);
  const search = (next: string) => { setTerm(next); setPage(1); };
  return <SearchContext.Provider value={{ term, search, page, goTo: setPage }}>{children}</SearchContext.Provider>;
}

export function CaseStudySearch() {
  const { term, search } = useSearch();
  return <input type="text" id="caseStudySearch" className="form-control search-input" placeholder="Search case studies..." aria-label="Search case studies" value={term} onChange={(e) => search(e.target.value)} />;
}

/** Page numbers with gaps, e.g. 1 … 4 5 6 … 10. A gap of one shows the number itself. */
function pageList(current: number, total: number) {
  const near = Array.from({ length: total }, (_, i) => i + 1).filter((p) => p === 1 || p === total || Math.abs(p - current) <= 1);
  return near.flatMap((p, i) => {
    const gap = i ? p - near[i - 1] : 1;
    return gap === 2 ? [p - 1, p] : gap > 2 ? ['…', p] : [p];
  });
}

export function CaseStudyList() {
  const { term, page, goTo } = useSearch();
  const hydrated = useHydrated();
  const query = term.toLowerCase().trim();
  const matches = CASE_STUDIES.filter((study) => `${study.title} ${study.imageAlt}`.toLowerCase().includes(query));
  const pages = Math.ceil(matches.length / PER_PAGE);
  // Without JavaScript every case study is listed.
  const visible = new Set(hydrated ? matches.slice((page - 1) * PER_PAGE, page * PER_PAGE) : CASE_STUDIES);

  const turnTo = (e: React.MouseEvent, next: number) => {
    e.preventDefault();
    if (next < 1 || next > pages) return;
    goTo(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container my-5 common-casestudies">
      <div id="caseStudiesContainer" className="hcb hcb-list">
        <div className="hcb-grid">
          {CASE_STUDIES.map((study) => (
            <article key={study.href} className="hcb-card" style={visible.has(study) ? undefined : { display: 'none' }}>
              <div className="hcb-media"><img src={study.image} alt={study.imageAlt} loading="lazy" /></div>
              <h3><a href={study.href} target="_blank">{study.title}</a></h3>
              <div className="hcb-foot">
                <p className="hcb-meta"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="5.500" width="16" height="14.500" rx="3" /><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4" /></svg>{study.date}</span></p>
                <span className="hcb-more" aria-hidden="true">View Case Study<Icon name="arrow" /></span>
              </div>
            </article>
          ))}
        </div>
      </div>
      <nav aria-label="Case studies pagination" id="paginationContainer" style={{ display: hydrated && pages > 1 ? 'block' : 'none' }}>
        <ul className="pagination justify-content-center mt-4" id="paginationList">
          {hydrated && pages > 1 && (
            <>
              <li className={`page-item nav-arrow${page === 1 ? ' disabled' : ''}`}><a className="page-link" href="#" aria-label="Previous" onClick={(e) => turnTo(e, page - 1)}><i className="fa-solid fa-arrow-left" aria-hidden="true"></i></a></li>
              {pageList(page, pages).map((p, i) => (typeof p === 'number'
                ? <li key={p} className={`page-item${p === page ? ' active' : ''}`}><a className="page-link" href="#" onClick={(e) => turnTo(e, p)}>{p}</a></li>
                : <li key={`gap-${i}`} className="page-item ellipsis"><span className="page-link">{p}</span></li>))}
              <li className={`page-item nav-arrow${page === pages ? ' disabled' : ''}`}><a className="page-link" href="#" aria-label="Next" onClick={(e) => turnTo(e, page + 1)}><i className="fa-solid fa-arrow-right" aria-hidden="true"></i></a></li>
            </>
          )}
        </ul>
      </nav>
      <div id="noResultsMessage" className="text-center mt-5" style={{ display: matches.length ? 'none' : 'block' }}>
        <p className="text-muted">No case studies found matching your search.</p>
      </div>
    </div>
  );
}
