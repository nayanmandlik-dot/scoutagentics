# Scout Agentics website (Next.js)

The www.scoutagentics.com marketing site and blog, rebuilt with React and Next.js (App Router).
Design, content, URLs and behaviour match the live site.

## Run it

Needs Node.js 20 or newer. From the repository root (`ScoutIT-Marketing/`):

```bash
npm run install:app   # first time only
npm run dev           # http://localhost:3000
```

Or from this folder (`next-app/`): `npm install`, then `npm run dev`.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with live reload, http://localhost:3000 |
| `npm run build` | Static site in `out/`, ready to upload to S3 |
| `npm run preview` | Serves `out/` at http://127.0.0.1:4321, behaving like production |
| `npm run typecheck` | TypeScript check |
| `npm run blog:import` | Copies new posts from WordPress into `content/blog/` |

Pages keep their live URLs, for example http://localhost:3000/contact-us.html and http://localhost:3000/blog/.
Forms and tracking in a local copy still reach the real HubSpot and analytics accounts.

## Folder structure

```
next-app/
├── app/
│   ├── (site)/                    Marketing pages. A folder per URL; (groups) do not appear in URLs
│   │   ├── layout.tsx             <html> and <body>
│   │   ├── page.tsx               /
│   │   ├── (product)/             /AI-feature.html, /Pricing-Page.html, /assessment.html, ...
│   │   ├── (case-studies)/        Case study pages, e.g. /eisroicasestudy.html
│   │   ├── (company)/             /contact-us.html, /executiveleadership.html, ...
│   │   ├── (legal)/               /Privacy-policy.html, /Term-condition.html, /legalnotice.html
│   │   ├── legal/                 /legal/subprocessors.html
│   │   ├── (resources)/           /Documentation.html, /Help-guide.html, /Case-Studies.html, 404 page
│   │   ├── feature/               /feature/*.html
│   │   ├── Solutions/             /Solutions/*.html
│   │   ├── lu/                    /lu/*.html landing pages
│   │   └── dev-alias/             Dev-only aliases for URLs with spaces (removed from builds)
│   └── (blog)/blog/[[...path]]/   Every /blog/ URL: home, posts, categories, tags, authors, pages
├── components/
│   ├── ds/                        Design system: SiteHeader, buttons, BookDemo, booking popup, icons
│   ├── site/                      SiteFooter and its newsletter form
│   ├── layout/                    LandingNavbar, for the lu/ pages
│   ├── sections/                  Page sections used by several pages: CaseStudyHero, FaqSection, ProductFeature, ...
│   ├── interactive/               Small behaviours: BackToTop, FeatureTabs, VideoModal, ImageAccordion, ...
│   ├── governance/, docs/         AI governance assessment, documentation menu
│   ├── home/, eis/, agent-studio/, mission-control/, ...   Sections belonging to one page
│   ├── forms/, modals/            HubSpotForm, DemoRequestForm, ContactModal, TrialModal
│   ├── blog/, seo/                Blog pages and their SEO tags
│   └── runtime/                   SiteScripts (loads third-party scripts), GtmNoScript
├── data/                          Content kept apart from layout: case studies, FAQs, assessment, menus
├── content/blog/                  Blog posts (one JSON each), categories, tags, authors, SEO tags
├── lib/                           Blog data access, third-party script lists, shared hooks
├── public/                        Stylesheets, images, fonts, robots.txt, sitemap.xml, llms.txt
│   └── scripts/                   Start-up snippets for Google, Hotjar and LinkedIn
└── scripts/                       Build, preview, blog import and the missing-file check
```

## Editing

- **Header, menus, footer:** `components/ds/SiteHeader.tsx`, `data/navigation.ts` and `components/site/SiteFooter.tsx`. The `lu/` pages use `LandingNavbar` and `LandingFooter`.
- **Title, description, social tags:** the `metadata` export at the top of each `page.tsx`. Icons and the font are in `app/(site)/layout.tsx`.
- **New case study:** copy an existing page in `(case-studies)` and add it to `data/case-studies.ts`.
- **Demo buttons:** `BookDemoLink` and `BookDemoButton` in `components/ds/BookDemo.tsx`.
- **Third-party scripts:** `lib/site-scripts.ts`.
- **One page:** its `page.tsx`, for example `app/(site)/(company)/contact-us.html/page.tsx`.
- **Styles:** the original stylesheets in `public/CSS/`, loaded by each page in the original order.
- **Blog post:** `content/blog/posts/<slug>.json`. Copy an existing post as a template for a new one.

Markup follows the original HTML (same classes and structure), which is what keeps the design identical.
Pages are rendered to static HTML and React hydrates them. Behaviour is written in React; `SiteScripts` then loads the
third-party libraries a page needs (Bootstrap, analytics, and slick on the AI page).

## Checks

```bash
npm run typecheck
npm run lint
npm run build && node scripts/verify-assets.mjs   # every file the pages and stylesheets refer to exists
```

## Deploying

Not done. This project changes nothing on the live site, hosting or WordPress.

## Design

Every page uses the Scout design system.

- `components/ds/`: shared pieces (header, buttons, icons, dialogs, accordion, scroll reveals). `scout.css` holds the colours and type.
- `components/home/`, `data/home.ts`, `data/navigation.ts`: home page and header menus.
- `components/blog/`: blog lists and articles. Posts stay in `content/blog`.
- All other pages keep their original markup and load `public/site/css/pages.css` (the theme) after recoloured copies of the old stylesheets. Edit both by hand.
- Content is at most 1440px wide everywhere: `--sc-width` and `--sc-gutter` in `components/ds/scout.css`.
- Font: Manrope for headings (600/700) and text (400), set by `--sc-display` and `--sc-text` in `scout.css`. The Agent Builder screen keeps Red Hat Text to match its reference picture.
- Buttons: one size everywhere (44px high, 10px 16px padding, 14 to 16px text, full width on phones), set by `--sc-btn-h`, `--sc-btn-pad` and `--sc-btn-font` in `scout.css`.
- Case study summary (`.cs-shortdesc`): text and picture share one height. Add `cs-long` when the text is much longer than the picture, `cs-short` when it is much shorter.
- FAQ design (Event Intelligence page and homepage): `components/eis/FaqSplit.tsx`. Homepage questions are in `data/home.ts`, their pictures in `components/home/HomeFaq.tsx`.
- Agent Studio "The build problem" section: `components/agent-studio/BuildProblem.tsx` (text and numbers at the top of the file), drawings in `iso.tsx`.
- Agent Studio "The fix" section: layout in `components/agent-studio/fix-story.css`. Its animated visuals are the live site's originals; do not change `.ags-fix-visual` or `.agsv-*`.
- Agent Studio "The full lifecycle" section: `components/agent-studio/Lifecycle.tsx` (text at the top of the file).
- Agent Studio "Design & Build" section: `components/agent-studio/ConnectedCanvas.tsx` (steps and features at the top of the file).
- Agent Studio "Latest insights" section: choose the articles in the `SLUGS` list in `components/agent-studio/Insights.tsx`. Titles, dates, authors and pictures come from the blog data.
- Agent Studio "Proof that governed agents work" section: `components/agent-studio/Proof.tsx`.
- Agent Studio closing section ("Build your first agent today"): `components/agent-studio/FirstAgent.tsx`.
- Footer newsletter: the three article covers are always the newest blog posts (`components/site/SiteFooter.tsx`).
- Agent Studio "Governed by default" section: `components/agent-studio/ControlCheck.tsx` (controls and numbers at the top of the file).
- Alternating section backgrounds: rules and shades (`--sc-shade-dark`, `--sc-shade-light`) are at the end of `scout.css` and apply to every page.

### Mission Control hero animation

`components/mission-control/AgentSignals.tsx` adds a quiet moving light behind the existing hero picture. The picture itself is unchanged. Speed and strength are set in `agent-signals.css` (24s round, opacities in the keyframes). It is off for visitors who ask for reduced motion.

### Sections shared by Agent Studio and Mission Control

`ControlCheck`, `Insights` and `FirstAgent` in `components/agent-studio/` take their words as props. Agent Studio uses the defaults; Mission Control passes its own in `components/mission-control/MissionControlSections.tsx`. A design change there reaches both pages. `mission-control.css` matches the size, spacing and card style of the sections that keep their own layout.

### Mission Control "Click an agent. Ask away."

`components/mission-control/AgentChat.tsx` redraws the product's Agent Chat screen (the old picture was `public/Images/agentchat.webp`, still in place). Words are at the top of the file, drawings in `agent-chat-art.tsx`.

### Mission Control case studies

`components/mission-control/CaseCovers.tsx`: three expanding covers. Titles, results and links are in `STORIES` at the top of the file; pictures are `public/Images/case-studies/cover-*.webp`.
