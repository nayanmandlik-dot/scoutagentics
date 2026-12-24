import type { ListPage } from '@/lib/blog-routes';
import { termUrl, type WpTerm } from '@/lib/wordpress';
import Pagination from './Pagination';
import PostRow from './PostRow';
import PromoBanner from './PromoBanner';

/** The sidebar's category list. `current` is the open category's slug, '' on tag and author pages, undefined on the blog home. */
function Categories({ list, current }: { list: WpTerm[]; current?: string }) {
  if (!list.length) return null;
  return (
    <nav className="b-catlist" aria-labelledby="b-catlist-title">
      <p id="b-catlist-title" className="b-side-title">Categories</p>
      <ul>
        <li><a href="/blog/" aria-current={current === undefined ? 'page' : undefined}>All articles</a></li>
        {list.map((c) => <li key={c.slug}><a href={termUrl('category', c.slug)} aria-current={c.slug === current ? 'page' : undefined}>{c.name}</a></li>)}
      </ul>
    </nav>
  );
}

const EYEBROW = { category: 'Category', tag: 'Topic', author: 'Author' } as const;

/** Blog home page, and the category, tag and author archives: a list of articles with a sidebar. */
export default function ListView({ kind, term, author, posts, page, pages, categories }: ListPage & { categories: WpTerm[] }) {
  const slug = term?.slug ?? author?.slug ?? '';
  const title = author?.name ?? term?.name;
  const intro = term?.description || author?.description;
  return (
    <div className="sc-wrap">
      {kind ? (
        <header className="b-head">
          {author?.avatar && <span className="b-avatar"><img src={author.avatar} alt="" width={96} height={96} /></span>}
          <p className="b-eyebrow">{EYEBROW[kind]}</p>
          <h1>{title}</h1>
          {intro && <p className="sc-lead">{intro}</p>}
        </header>
      ) : (
        // The blog home has no visible heading; this one is for screen readers and search engines.
        <h1 className="b-sr">Latest insights from Scout</h1>
      )}
      <div className={kind ? 'b-listing' : 'b-listing b-listing-home'}>
        <div className="b-list-col">
          <div className="b-list">
            {posts.map((post, i) => <PostRow key={post.id} post={post} eager={i < 2} />)}
          </div>
          <Pagination root={kind ? termUrl(kind, slug) : '/blog/'} page={page} pages={pages} />
          <PromoBanner wide className="b-promo-bottom" />
        </div>
        <aside className="b-list-side">
          <Categories list={categories} current={kind === 'category' ? slug : kind ? '' : undefined} />
          <PromoBanner className="b-list-promo" />
        </aside>
      </div>
    </div>
  );
}
