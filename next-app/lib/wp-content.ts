// Prepares a post's WordPress HTML for the site's dark article layout.
import { plain } from './wordpress';

/** Inline colours and fonts written for the old white theme; the stylesheet sets these instead. */
const DROP = new Set(['color', 'font-color', 'background', 'background-color', 'accent-color', 'font-family']);

function restyle(css: string) {
  return css.split(';').map((d) => d.trim()).filter(Boolean).flatMap((decl) => {
    const i = decl.indexOf(':');
    if (i < 0) return [];
    const prop = decl.slice(0, i).trim().toLowerCase();
    let value = decl.slice(i + 1).trim();
    if (DROP.has(prop)) return [];
    // Keep borders, in the theme's colours: a left rule is an accent, any other a hairline.
    if (/^border(-(top|right|bottom|left))?(-color)?$/.test(prop)) {
      value = value.replace(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi, prop.startsWith('border-left') ? 'var(--sc-teal)' : 'var(--sc-edge)');
    }
    return [`${prop}: ${value}`];
  }).join('; ');
}

/** WordPress extras the layout provides itself, and markup that only suited the old theme. */
export function cleanContent(html: string) {
  return html
    // The contents list moves to the sidebar (see headings below).
    .replace(/<div id="ez-toc-container"[\s\S]*?<\/nav>\s*<\/div>/, '')
    // Third-party script files belong to the old theme. Inline scripts (such as a checklist's score) still run.
    .replace(/<script\b[^>]*\bsrc=[^>]*>\s*<\/script>/gi, '')
    .replace(/ onclick="Calendly[^"]*"/g, ' data-booking=""')
    .replace(/<div style="height:\d+px" aria-hidden="true" class="wp-block-spacer"><\/div>/g, '')
    .replace(/<p[^>]*>(\s|&nbsp;)*<\/p>/g, '')
    // The page title is the only h1.
    .replace(/<h1(\s[^>]*)?>/g, '<h2$1>').replace(/<\/h1>/g, '</h2>')
    // Tags typed into the post link nowhere (href="#"): show them as hashtags instead of dead links.
    .replace(/<a href="#" rel="tag">([\s\S]*?)<\/a>/g, '<span class="b-hashtag">$1</span>')
    .replace(/<span class="tie-icon-tags"[^>]*><\/span>\s*/g, '')
    .replace(/<table/g, '<div class="b-table"><table').replace(/<\/table>/g, '</table></div>')
    .replace(/ style="([^"]*)"/g, (_, css: string) => {
      const kept = restyle(css);
      return kept ? ` style="${kept}"` : '';
    });
}

export type Heading = { level: number; id: string; label: string };

/** The article's sections, from the anchors the contents plugin adds to each heading. */
export function headings(html: string): Heading[] {
  return [...html.matchAll(/<h([2-4])[^>]*>\s*<span class="ez-toc-section" id="([^"]+)"[^>]*><\/span>([\s\S]*?)<\/h\1>/g)]
    .map(([, level, id, inner]) => ({ level: Number(level), id, label: plain(inner) }))
    .filter((h) => h.label);
}

/** Whether the post already ends with its own tag list or author card, so the page does not add a second one. */
export const hasOwnTags = (html: string) => html.includes('post-bottom-tags');
export const hasOwnAuthorCard = (html: string) => html.includes('class="profile-card"');
