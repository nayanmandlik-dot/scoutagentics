import { type Attrs, type Post, postUrl, taxonomy } from '@/lib/blog';
import Icon from '../ds/Icon';
import { img } from './images';

/** `lead` is the wide card at the top of the blog home page. */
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
        <span className="b-card-foot"><span>{taxonomy().authors[post.author].name}, {post.dateText}</span><span className="sc-link">Read blog<Icon name="arrow" /></span></span>
      </span>
    </a>
  );
}
