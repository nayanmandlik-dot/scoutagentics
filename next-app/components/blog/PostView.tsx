import '../ds/network-dots.css';
import { relatedPosts, SITE, postUrl, termUrl, type WpPost } from '@/lib/wordpress';
import { cleanContent, hasOwnAuthorCard, hasOwnTags, headings } from '@/lib/wp-content';
import Icon from '../ds/Icon';
import ArticleBehaviour from './ArticleBehaviour';
import CountView from './CountView';
import { img } from './images';
import PostCard from './PostCard';
import PromoBanner from './PromoBanner';
import Views from './Views';

const SHARE = [
  { name: 'Facebook', icon: 'Facebook', url: 'https://www.facebook.com/sharer.php?u={link}' },
  { name: 'X', icon: 'X', url: 'https://twitter.com/intent/tweet?text={title}&url={link}' },
  { name: 'LinkedIn', icon: 'LinkedIn', url: 'https://www.linkedin.com/shareArticle?mini=true&url={link}&title={title}' },
];

export default async function PostView({ post }: { post: WpPost }) {
  const category = post.categories[0];
  const { author } = post;
  const toc = headings(post.content);
  const related = await relatedPosts(post).catch(() => []);
  const link = encodeURIComponent(`${SITE}${postUrl(post.slug)}`);
  return (
    <>
      <div className="sc-wrap b-post">
        <article className="b-article">
          <header className="b-post-head">
            {category && <a className="sc-tag b-badge" href={termUrl('category', category.slug)}>{category.name}</a>}
            <h1>{post.title}</h1>
            <div className="b-meta">
              {author && !hasOwnAuthorCard(post.content) && (
                <a href={termUrl('author', author.slug)}>
                  {author.avatar && <span className="b-avatar"><img src={author.avatar} alt="" width={40} height={40} /></span>}
                  {author.name}
                </a>
              )}
              <time dateTime={post.published}>{post.dateText}</time>
              <Views count={post.views} />
              <span>{post.minutes} min read</span>
            </div>
          </header>
          <div className="b-body">
            {post.image && !post.hideImage && <figure className="b-featured">{img(post.image, { sizes: '(max-width: 991px) 100vw, 1000px', eager: true })}</figure>}
            <div className="b-prose" dangerouslySetInnerHTML={{ __html: cleanContent(post.content) }} />
            {post.tags.length > 0 && !hasOwnTags(post.content) && (
              <div className="b-tags" aria-label="Tags">
                {post.tags.map((t) => <a key={t.id} href={termUrl('tag', t.slug)}>{t.name}</a>)}
              </div>
            )}
            <div className="b-share">
              <span>Share</span>
              {SHARE.map((s) => (
                <a key={s.name} href={s.url.replace('{link}', link).replace('{title}', encodeURIComponent(post.title))} rel="external noopener nofollow" target="_blank" aria-label={`Share on ${s.name}`}>
                  <i aria-hidden="true" style={{ maskImage: `url("/Images/social-media/${s.icon}.svg")`, WebkitMaskImage: `url("/Images/social-media/${s.icon}.svg")` }} />
                </a>
              ))}
            </div>
            {author && !hasOwnAuthorCard(post.content) && (
              <div className="b-author">
                {author.avatar && <span className="b-avatar"><img src={author.avatar} alt="" width={72} height={72} loading="lazy" /></span>}
                <div>
                  <p className="b-author-label">Written by</p>
                  <a className="b-author-name" href={termUrl('author', author.slug)}>{author.name}</a>
                  {author.description && <p>{author.description}</p>}
                </div>
              </div>
            )}
          </div>
        </article>
        <aside className="b-side">
          {toc.length > 0 && (
            <details className="b-toc" open>
              <summary>Table of Contents<Icon name="chevron" /></summary>
              <ol>{toc.map((t) => <li key={t.id} data-level={t.level}><a href={`#${t.id}`}>{t.label}</a></li>)}</ol>
            </details>
          )}
          <PromoBanner />
        </aside>
      </div>
      {related.length > 0 && (
        <section className="b-related" aria-labelledby="related-title">
          <div className="sc-wrap">
            <h2 id="related-title">Related Articles</h2>
            <div className="b-grid b-grid-4">{related.map((p) => <PostCard key={p.id} post={p} compact />)}</div>
          </div>
        </section>
      )}
      <ArticleBehaviour />
      <CountView id={post.id} />
    </>
  );
}
