import { postUrl, type WpPost } from '@/lib/wordpress';
import { img } from './images';
import Views from './Views';

const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/** One article in the blog list: picture with its category on the left, details and "Read More" on the right. */
export default function PostRow({ post, eager = false }: { post: WpPost; eager?: boolean }) {
  const url = postUrl(post.slug);
  const category = post.categories[0];
  return (
    <article className="b-row" data-reveal="">
      <a className="b-row-media" href={url} tabIndex={-1} aria-hidden="true">
        {post.image && img(post.image, { sizes: '(max-width: 699px) 100vw, (max-width: 1099px) 45vw, 380px', eager })}
        {category && <span className="sc-tag b-badge">{category.name}</span>}
      </a>
      <div className="b-row-copy">
        <p className="b-row-meta">
          {post.author && <span><svg {...line}><circle cx="12" cy="8.500" r="3.800" /><path d="M4.500 20c1.300-3.800 4.200-5.500 7.500-5.500s6.200 1.700 7.500 5.500" /></svg>{post.author.name}</span>}
          <span><svg {...line}><circle cx="12" cy="12" r="8.500" /><path d="M12 7.500V12l3 2" /></svg><time dateTime={post.published}>{post.dateText}</time></span>
          <Views count={post.views} />
          <span>{post.minutes} min read</span>
        </p>
        <h2><a href={url}>{post.title}</a></h2>
        {post.excerpt && <p className="b-row-excerpt">{post.excerpt}</p>}
        <a className="b-row-more" href={url} aria-label={`Read more: ${post.title}`}>Read More »</a>
      </div>
    </article>
  );
}
