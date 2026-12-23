import { type LayoutProps, postsFor, taxonomy, termUrl } from '@/lib/blog';
import { img } from './images';
import Icon from '../ds/Icon';
import TrialButton from '../ds/TrialButton';
import Pagination from './Pagination';
import PostCard from './PostCard';
import NetworkDots from '../ds/NetworkDots';

function Categories({ current }: { current?: string }) {
  const list = Object.entries(taxonomy().categories)
    .filter(([slug]) => postsFor('category', slug).length)
    .sort(([, a], [, b]) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
  return (
    <nav className="b-cats" aria-label="Categories">
      {list.map(([slug, c]) => <a key={slug} href={termUrl('category', slug)} aria-current={slug === current ? 'page' : undefined}>{c.name}</a>)}
    </nav>
  );
}

/** Blog home page, and the category, tag and author archives. */
export default function ListView({ posts, kind, term = '', page, pages }: LayoutProps) {
  const { categories, tags, authors } = taxonomy();
  const author = kind === 'author' ? authors[term] : undefined;
  const title = author?.name ?? (kind ? (kind === 'category' ? categories : tags)[term].name : 'Latest insights from scout');
  return (
    <div className="sc-wrap">
      <header className="b-head">
        {author && <span className="b-avatar">{img(author.avatar)}</span>}
        <h1>{title}</h1>
        {!kind && <p className="sc-lead">Explore expert-written blogs on IT monitoring, network security, and infrastructure optimization — helping your team stay ahead with the latest insights and strategies.</p>}
        {author?.bioHtml && <div dangerouslySetInnerHTML={{ __html: author.bioHtml }} />}
        <Categories current={kind === 'category' ? term : undefined} />
      </header>
      <div className={kind ? 'b-grid' : 'b-grid b-grid-home'}>
        {posts.map((post, i) => <PostCard key={post.slug} post={post} lead={!kind && i === 0} tag={kind === 'tag'} eager={i < 3} />)}
      </div>
      {kind && (
        <div className="b-promo b-promo-wide">
          <NetworkDots />
          <div>
            <p className="b-promo-title">Build, Deploy &amp; Command AI Agents</p>
            <p>Explore how Scout governs enterprise AI knowledge and agents from one platform.</p>
          </div>
          <TrialButton className="sc-btn sc-btn-light">Explore the Platform<Icon name="arrow" /></TrialButton>
        </div>
      )}
      <Pagination root={kind ? termUrl(kind, term) : '/blog/'} page={page} pages={pages} />
    </div>
  );
}
