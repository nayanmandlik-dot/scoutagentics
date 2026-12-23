import { postUrl, type WpPost } from '@/lib/wordpress';
import Icon from '../ds/Icon';
import { img } from './images';

const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/**
 * An article card: image, category, title, excerpt, author, date, reading time and "Read More".
 * Used for related articles; `compact` drops the excerpt.
 */
export default function PostCard({ post, compact = false, eager = false }: { post: WpPost; compact?: boolean; eager?: boolean }) {
  const category = post.categories[0];
  const sizes = compact ? '(max-width: 699px) 100vw, (max-width: 1099px) 50vw, 350px' : '(max-width: 699px) 100vw, (max-width: 899px) 50vw, 464px';
  return (
    <a href={postUrl(post.slug)} className="sc-card b-card" data-reveal="">
      <span className="b-media">{post.image && img(post.image, { sizes, eager })}</span>
      <span className="b-card-copy">
        {category && <span className="sc-tag b-badge">{category.name}</span>}
        <h2>{post.title}</h2>
        {!compact && post.excerpt && <p>{post.excerpt}</p>}
        <span className="b-card-foot">
          <span className="b-card-meta">
            {post.author && <span>{post.author.name}</span>}
            <span><svg {...line}><rect x="4" y="5.500" width="16" height="14.500" rx="3" /><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4" /></svg><time dateTime={post.published}>{post.dateText}</time></span>
            <span><svg {...line}><circle cx="12" cy="12" r="8.500" /><path d="M12 7.500V12l3 2" /></svg>{post.minutes} min read</span>
          </span>
          <span className="b-card-more">Read More<Icon name="arrow" /></span>
        </span>
      </span>
    </a>
  );
}
