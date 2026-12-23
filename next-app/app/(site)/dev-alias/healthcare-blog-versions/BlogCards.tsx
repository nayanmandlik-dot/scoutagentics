import type { CSSProperties } from 'react';
import { allPosts, postUrl, taxonomy } from '@/lib/blog';
import Icon from '../../../../components/ds/Icon';
import './blog-cards.css';

/** The three articles this section shows today. Everything on the cards comes from the blog. */
const SLUGS = [
  'promise-theory-benefits-for-a-reliable-agentic-workforce',
  'how-to-combine-promise-theory-with-swarm-intelligence-agents',
  'ai-agent-governance-enterprise-framework',
];

const cards = () => {
  const [posts, { categories }] = [allPosts(), taxonomy()];
  return SLUGS.map((slug) => {
    const post = posts.find((p) => p.slug === slug);
    if (!post) throw new Error(`BlogCards: no blog post called "${slug}"`);
    return {
      slug,
      title: post.title,
      text: post.seo.meta.find((m) => m.name === 'description')?.content ?? post.card.excerpt,
      category: categories[post.primaryCategory].name,
      day: post.date.slice(0, 10),
      date: post.dateText,
      reading: `${parseInt(post.readingTime, 10)} min read`,
      // the first picture in the article is the large, uncropped version of the card picture
      image: post.contentHtml.match(/<img[^>]*?\ssrc="([^"]+)"/)?.[1] ?? post.card.img.src,
      alt: post.card.img.alt ?? '',
    };
  });
};

const line = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export default function BlogCards() {
  return (
    <section className="hb" aria-labelledby="hb-title">
      <div className="sc-wrap">
        <div className="hb-head" data-reveal="">
          <h2 id="hb-title">Latest insights on <span>governed AI workforces</span></h2>
          <p>Explore expert perspectives on coordinating, governing, and scaling AI agents in the enterprise.</p>
        </div>
        <div className="hb-grid">
          {cards().map((c, i) => (
            <div key={c.slug} className="hb-cell" data-reveal="" style={{ '--i': i } as CSSProperties}>
              <article className="hb-card">
                <div className="hb-media"><img src={c.image} alt={c.alt} width={1024} height={683} loading="lazy" decoding="async" /></div>
                <p className="hb-tag">{c.category}</p>
                <h3><a href={postUrl(c.slug)}>{c.title}</a></h3>
                <p className="hb-text">{c.text}</p>
                <div className="hb-foot">
                  <p className="hb-meta">
                    <span><svg {...line}><rect x="4" y="5.500" width="16" height="14.500" rx="3" /><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4" /></svg><time dateTime={c.day}>{c.date}</time></span>
                    <span><svg {...line}><circle cx="12" cy="12" r="8.500" /><path d="M12 7.500V12l3 2" /></svg>{c.reading}</span>
                  </p>
                  <span className="hb-more" aria-hidden="true">Read More<Icon name="arrow" /></span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
