import { pageUrl } from '@/lib/wordpress';
import Icon from '../ds/Icon';

const WINDOW = 5;

export default function Pagination({ root, page, pages }: { root: string; page: number; pages: number }) {
  if (pages < 2) return null;
  const start = Math.max(1, Math.min(page - 2, pages - WINDOW + 1));
  const numbers = Array.from({ length: Math.min(WINDOW, pages) }, (_, i) => start + i);
  const end = numbers[numbers.length - 1];
  const link = (n: number) => <a href={pageUrl(root, n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined}>{n}</a>;
  return (
    <nav className="b-pages" aria-label="Pages">
      {page > 1 && <a className="b-pages-prev" href={pageUrl(root, page - 1)} aria-label="Previous page"><Icon name="arrow" /></a>}
      {start > 1 && <>{link(1)}{start > 2 && <span>…</span>}</>}
      {numbers.map((n) => <span key={n}>{link(n)}</span>)}
      {end < pages && <>{end < pages - 1 && <span>…</span>}{link(pages)}</>}
      {page < pages && <a href={pageUrl(root, page + 1)} aria-label="Next page"><Icon name="arrow" /></a>}
    </nav>
  );
}
