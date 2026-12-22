import './site-footer.css';
import { allPosts, postUrl } from '@/lib/blog';
import { brandSocials, columns, copyright, logo, newsletter, tagline, type Social } from './footer-data';
import SiteNewsletterForm from './SiteNewsletterForm';

/** A social link whose icon is the existing white SVG, recoloured through a CSS mask. */
function SocialLink({ social }: { social: Social }) {
  return (
    <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Follow Scout on ${social.label}`} className="sf-social">
      <span className="sf-social-icon" aria-hidden="true" style={{ maskImage: `url("${social.icon}")`, WebkitMaskImage: `url("${social.icon}")` }} />
    </a>
  );
}

const byTitle = (title: string) => columns.find((c) => c.title === title)!;
const groups = ['Features', 'Solutions', 'Resources', 'Company', 'Legal'].map(byTitle);

/**
 * Site footer (2026 design), used on every page that has a footer. Self-contained: its styles live
 * in site-footer.css with sf- class names, so page stylesheets do not affect it.
 */
export default function SiteFooter() {
  // The three newest blog posts, newest first (it sits in front).
  const latest = [...allPosts()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <footer className="sf" aria-label="Site footer">
      <div className="sf-container">
        <div className="sf-inner">
          <section className="sf-newsletter" aria-labelledby="sf-newsletter-title">
            <div className="sf-signup">
              <h2 id="sf-newsletter-title" className="sf-newsletter-title">{newsletter.title}</h2>
              <p className="sf-newsletter-desc">{newsletter.description}</p>
              <SiteNewsletterForm />
            </div>
            <ul className="sf-issues" aria-label="Latest articles">
              {latest.map((post) => (
                <li key={post.slug}>
                  <a href={postUrl(post.slug)}>
                    <img src={post.card.img.src} alt="" width={390} height={220} loading="lazy" decoding="async" />
                    <span>{post.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <div className="sf-main">
            <div className="sf-brand">
              <a href="/" className="sf-logo-link" aria-label="Scout home">
                <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="sf-logo" loading="lazy" />
              </a>
              <p className="sf-tagline">{tagline}</p>
              <ul className="sf-socials">
                {brandSocials.map((s) => <li key={s.label}><SocialLink social={s} /></li>)}
              </ul>
            </div>
            {groups.map((column) => (
              <nav key={column.title} className="sf-column" aria-label={column.title}>
                <h3 className="sf-column-title">{column.title}</h3>
                <ul className="sf-links">
                  {column.links.map((link) => (
                    <li key={`${link.label}-${link.href}`}><a href={link.href} className="sf-link">{link.label}</a></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="sf-bottom">
            <p className="sf-copy">
              <span>{copyright[0]}</span>
              <span>{copyright[1]}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
