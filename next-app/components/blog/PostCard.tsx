import { type Attrs, type Post, postUrl, taxonomy } from '@/lib/blog';
import Icon from '../ds/Icon';
import { img } from './images';

const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/** The three-card design of the other pages (sections/BlogCards) in the blog's light colours. `lead` is the wide card at the top of the blog home page. */
export default function PostCard({ post, lead = false, tag = false, eager = false, image }: { post: Post; lead?: boolean; tag?: boolean; eager?: boolean; image?: Attrs }) {
  const category = post.card.badge ?? taxonomy().categories[post.primaryCategory];
  const excerpt = (tag && post.card.tagExcerpt) || post.card.excerpt || post.card.listExcerpt;
  const sizes = lead ? '(max-width: 899px) 100vw, 806px' : '(max-width: 699px) 100vw, (max-width: 899px) 50vw, 464px';
  return (
    <a href={postUrl(post.slug)} className={`sc-card b-card${lead ? ' b-card-lead' : ''}`} data-reveal="">
      <span className="b-media">{img({ ...(image ?? post.card.img), sizes, ...(eager ? {} : { loading: 'lazy' }) })}</span>
      <span className="b-card-copy">
        {category && <span className="sc-tag">{category.name}</span>}
        <h2>{post.title}</h2>
        {!image && excerpt && <p>{excerpt}</p>}
        <span className="b-card-foot">
          <span className="b-card-meta">
            <span>{taxonomy().authors[post.author].name}</span>
            <span><svg {...line}><rect x="4" y="5.500" width="16" height="14.500" rx="3" /><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4" /></svg>{post.dateText}</span>
            <span><svg {...line}><circle cx="12" cy="12" r="8.500" /><path d="M12 7.500V12l3 2" /></svg>{parseInt(post.readingTime, 10)} min read</span>
          </span>
          <span className="b-card-more">Read More<Icon name="arrow" /></span>
        </span>
      </span>
    </a>
  );
}
