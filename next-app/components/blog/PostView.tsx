import '../ds/network-dots.css';
import { allPosts, type Post, postUrl, taxonomy, termUrl } from '@/lib/blog';
import Icon from '../ds/Icon';
import TrialButton from '../ds/TrialButton';
import RawHtml from '../RawHtml';
import ArticleBehaviour from './ArticleBehaviour';
import { img } from './images';
import PostCard from './PostCard';

const SHARE = [
  { name: 'Facebook', icon: 'Facebook', url: 'https://www.facebook.com/sharer.php?u={link}' },
  { name: 'X', icon: 'X', url: 'https://twitter.com/intent/tweet?text={title}&url={link}' },
  { name: 'LinkedIn', icon: 'LinkedIn', url: 'https://www.linkedin.com/shareArticle?mini=true&url={link}&title={title}' },
];

/** The stored contents list, reduced to its links. */
const contents = (html: string) => [...html.matchAll(/ez-toc-heading-level-(\d)[^>]*><a class="ez-toc-link[^"]*" href="(#[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
  .map(([, level, href, label]) => ({ level: Number(level), href, label }));

/** WordPress extras the new layout provides itself, or that relied on the old theme's scripts. */
const clean = (html: string) => html
  .replace(/<div id="ez-toc-container"[\s\S]*?<\/nav><\/div>/, '')
  .replace(/ onclick="Calendly[^"]*"/g, ' data-booking=""')
  .replace(/<div style="height:\d+px" aria-hidden="true" class="wp-block-spacer"><\/div>/g, '')
  .replace(/<p class="wp-block-paragraph"><\/p>/g, '')
  .replace(/<h1(\s[^>]*)?>/g, '<h2$1>').replace(/<\/h1>/g, '</h2>')
  .replace(/<table/g, '<div class="b-table"><table').replace(/<\/table>/g, '</table></div>');

export default function PostView({ post }: { post: Post }) {
  const { categories, authors } = taxonomy();
  const category = categories[post.primaryCategory];
  const author = authors[post.author];
  const toc = contents(post.contentHtml);
  const posts = allPosts();
  const chosen = post.related.map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is Post => Boolean(p));
  // New posts have no captured list: use the latest posts in the same category.
  const related = chosen.length ? chosen : posts.filter((p) => p.slug !== post.slug && p.categories.includes(post.primaryCategory)).slice(0, 4);
  const link = encodeURIComponent(`https://www.scoutagentics.com${postUrl(post.slug)}`);
  return (
    <>
      <div className="sc-wrap b-post">
        <article className="b-article">
          <header className="b-post-head">
            {category && <a className="sc-tag" href={termUrl('category', post.primaryCategory)}>{category.name}</a>}
            <h1>{post.title}</h1>
            {post.subtitle && <p className="sc-lead">{post.subtitle}</p>}
            <div className="b-meta">
              <a href={termUrl('author', post.author)}><span className="b-avatar">{img(author.avatar)}</span>{author.name}</a>
              <span>{post.dateText}</span>
              {post.readingTime && <span>{post.readingTime}</span>}
              {post.views && <span><Icon name="eye" />{post.views}<span className="b-sr"> views</span></span>}
            </div>
          </header>
          <RawHtml html={post.featuredHtml} />
          <div className="b-prose" dangerouslySetInnerHTML={{ __html: clean(post.contentHtml) }} />
          {post.schema && <script id="tie-schema-json" type="application/ld+json" dangerouslySetInnerHTML={{ __html: post.schema }} />}
          <RawHtml html={post.bottomHtml} />
          <div className="b-share">
            <span>Share</span>
            {SHARE.map((s) => (
              <a key={s.name} href={s.url.replace('{link}', link).replace('{title}', encodeURIComponent(post.title))} rel="external noopener nofollow" target="_blank" aria-label={`Share on ${s.name}`}>
                <i aria-hidden="true" style={{ maskImage: `url("/Images/social-media/${s.icon}.svg")`, WebkitMaskImage: `url("/Images/social-media/${s.icon}.svg")` }} />
              </a>
            ))}
          </div>
        </article>
        <aside className="b-side">
          {toc.length > 0 && (
            <details className="b-toc" open>
              <summary>Table of Contents<Icon name="chevron" /></summary>
              <ol>{toc.map((t, i) => <li key={`${t.href}-${i}`} data-level={t.level}><a href={t.href} dangerouslySetInnerHTML={{ __html: t.label }} /></li>)}</ol>
            </details>
          )}
          <div className="b-promo">
            <p className="b-promo-title">Build, Deploy &amp; Command AI Agents</p>
            <p>Explore how Scout governs enterprise AI knowledge and agents from one platform.</p>
            <TrialButton className="sc-btn sc-btn-light">Explore the Platform<Icon name="arrow" /></TrialButton>
          </div>
        </aside>
      </div>
      {related.length > 0 && (
        <section className="b-related" aria-labelledby="related-title">
          <div className="sc-wrap">
            <h2 id="related-title">Related Articles</h2>
            <div className="b-grid b-grid-4">{related.map((p, i) => <PostCard key={p.slug} post={p} image={(chosen.length && post.relatedImages?.[i]) || p.card.img} />)}</div>
          </div>
        </section>
      )}
      <ArticleBehaviour />
    </>
  );
}
