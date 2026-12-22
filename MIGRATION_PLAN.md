# Scout Agentics: migration to Next.js (App Router)

Branch: `migration/nextjs`. The original files are untouched; the new app is in `next-app/`.

## 1. What exists today (analysed 2026-12-14)

| Area | Finding |
|---|---|
| Marketing site | 98 live HTML pages, static, served from Amazon S3 |
| Folder vs live | **All local pages differ from live.** Live has newer menus, pages (`recodeIT.html`, `healthcare-ai-agent.html`), icons and SEO tags |
| Styling | Bootstrap 5.3 (CDN), Font Awesome, Google Fonts, about 50 hand-written CSS files |
| JavaScript | `JS/` (offcanvas, Home, Pricing), about 40 distinct inline scripts, Google Calendar booking modal |
| Forms | HubSpot only: embedded forms, plus a newsletter form posting to the HubSpot API. No server code or email sending of your own |
| Tracking | GTM, GA4, Hotjar (some pages), LinkedIn (few pages) |
| Blog | WordPress (Apache) at `/blog/`, Jannah theme, Rank Math SEO: 52 posts, 15 categories, 28 tags |
| SEO files | `sitemap.xml`, `robots.txt`, `llms.txt`, `llm-full.txt`, JSON-LD, Open Graph |

**Source of truth: the live site**, captured in `migration/live-snapshot/`.

## 2. Architecture

| Concern | Choice | Reason |
|---|---|---|
| Rendering | Static export (`output: 'export'`) | Same S3 hosting, no server to run |
| URLs | Identical, including `.html` and `%20` paths | No redirects, no SEO loss |
| CSS | Original files, same load order | Pixel fidelity; bundling would reorder the cascade |
| Links | Plain `<a>` (full page load) | Original scripts behave as today |
| Legacy scripts | Loaded in order after React hydrates | Scripts cannot collide with React |
| Forms | `HubSpotForm`, `NewsletterForm` components | Same HubSpot portal and form IDs |
| Blog content | JSON files in `next-app/content/blog/` | No WordPress needed to build or serve |

## 3. Phases

1. Backup, git baseline, migration branch
2. Snapshot the live site and the public WordPress content
3. Convert pages to React components; extract shared ones
4. Blog templates driven by the content files
5. SEO files, URL layout, 404 page
6. Compare with live: URLs, metadata, screenshots at mobile, tablet, laptop, desktop
7. Fix differences; report what is left
8. **Not done without your approval:** deploy, DNS or hosting changes, removing WordPress

## 4. Open decisions for you

- Is there a newer source repository than this folder?
- Should WordPress stay as a hidden editor for authors, or be retired?
- Who confirms HubSpot test submissions?
