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
| `npm run build` | Production build (needs to reach WordPress to prebuild the blog; builds without it if it cannot) |
| `npm run start` | Serves the production build at http://localhost:3000 |
| `npm run typecheck` | TypeScript check |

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
│   │   ├── (case-studies)/        All 48 case study pages, e.g. /eisroicasestudy.html (each is its article inside CaseStudyPage)
│   │   ├── (company)/             /contact-us.html, /executiveleadership.html, ...
│   │   ├── (legal)/               /Privacy-policy.html, /Term-condition.html, /legalnotice.html
│   │   ├── legal/                 /legal/subprocessors.html
│   │   ├── (resources)/           /Documentation.html, /Help-guide.html, /Case-Studies.html, 404 page
│   │   ├── feature/               /feature/*.html
│   │   ├── Solutions/             /Solutions/*.html
│   │   ├── lu/                    /lu/*.html landing pages
│   │   ├── dev-alias/             Aliases for the case study URLs with spaces (see next.config.mjs)
│   │   └── design-previews/       Design options for review on the dev server (hidden in production by proxy.ts)
│   ├── (blog)/blog/[[...path]]/   Every /blog/ URL: home, posts, categories, tags, authors, pages (live from WordPress)
│   ├── (blog)/blog/feed/, post-sitemap.xml/, sitemap_index.xml/   RSS and sitemaps, live from WordPress
│   ├── api/revalidate/            Called by WordPress when content changes
│   └── global-not-found.tsx       404 page for URLs no page matches
├── components/
│   ├── ds/                        Design system: SiteHeader, buttons, BookDemo, booking popup, icons
│   ├── site/                      SiteFooter and its newsletter form
│   ├── layout/                    LandingNavbar, for the lu/ pages
│   ├── sections/                  Page sections used by several pages: BlogCards, FaqSection, ProductFeature, ...
│   ├── case-study/                Case study pages: CaseStudyPage (everything around the article), hero, share, related cards, library
│   ├── interactive/               Small behaviours: BackToTop, FeatureTabs, VideoModal, ImageAccordion, ...
│   ├── governance/, docs/         AI governance assessment, documentation menu
│   ├── home/, eis/, agent-studio/, mission-control/, ...   Sections belonging to one page
│   ├── forms/, modals/            HubSpotForm, DemoRequestForm, ContactModal, TrialModal
│   ├── blog/                      Blog pages
│   └── runtime/                   SiteScripts (loads third-party scripts), GtmNoScript
├── data/                          Content kept apart from layout: case studies, proof stories, FAQs, assessment, menus
├── lib/                           WordPress client (wordpress.ts, blog-routes.ts, wp-content.ts), script lists
├── wordpress/                     WordPress plugin that tells the site when content changes
└── public/                        Stylesheets, images, fonts, robots.txt, sitemap.xml, llms.txt
    └── scripts/                   Start-up snippets for Google, Hotjar and LinkedIn
```

## Editing

- **Header, menus, footer:** `components/ds/SiteHeader.tsx`, `data/navigation.ts` and `components/site/SiteFooter.tsx`. The `lu/` pages use `LandingNavbar` and `LandingFooter`.
- **Title, description, social tags:** the `metadata` export at the top of each `page.tsx`. Icons and the font are in `app/(site)/layout.tsx`.
- **New case study:** add it to `data/case-studies.ts` (title, picture, date; `listed: false` keeps it off /Case-Studies.html), then copy a page in `(case-studies)` and change its `metadata`, `href`, `title`, `subtitle` and article. `CaseStudyPage` adds the breadcrumb, date, JSON-LD, share buttons, related case studies, footer and scripts. Values that differ from the live site are listed under `differs` in the data file.
- **Demo buttons:** `BookDemoLink` and `BookDemoButton` in `components/ds/BookDemo.tsx`.
- **Third-party scripts:** `lib/site-scripts.ts`.
- **One page:** its `page.tsx`, for example `app/(site)/(company)/contact-us.html/page.tsx`.
- **Styles:** the original stylesheets in `public/CSS/`, loaded by each page in the original order.
- **Blog posts:** write and publish them in WordPress. The blog pages read the WordPress REST API (`lib/wordpress.ts`) and update without a deploy; see Deploying.

Markup follows the original HTML (same classes and structure), which is what keeps the design identical.
Pages are rendered to static HTML and React hydrates them. Behaviour is written in React; `SiteScripts` then loads the
third-party libraries a page needs (Bootstrap, analytics, and slick on the AI page).

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying

Not done yet. The site now needs a Node.js host (for example Vercel, with Root Directory `next-app`); the blog is rendered from WordPress and kept fresh by incremental static regeneration.

1. **Environment:** set `REVALIDATE_SECRET` to a long random value (see `.env.example`). `WP_API_BASE` is optional.
2. **WordPress:** copy `wordpress/scout-revalidate.php` to `wp-content/mu-plugins/` and add `SCOUT_REVALIDATE_URL` and `SCOUT_REVALIDATE_SECRET` to `wp-config.php` (instructions at the top of the file). Publishing, updating, unpublishing or deleting a post then refreshes the blog within seconds; without it, pages refresh within 5 minutes. The same plugin adds each post's view count to the WordPress API and lets the site add one per reader (`/api/views`, using the same secret); until it is installed, the view counts are hidden.
3. **CloudFront:** send `/blog/wp-json/*`, `/blog/wp-content/*`, `/blog/wp-admin/*`, `/blog/wp-includes/*`, `/blog/wp-login.php` and `/blog/xmlrpc.php` to WordPress and everything else to the Next.js host. Do not cache `/blog/wp-json/*` (it is not cached today), or new posts appear only when that cache expires.
4. **Optional, SEO:** in Rank Math, General Settings > Others, switch on Headless CMS Support. Posts then use Rank Math's own titles and descriptions instead of ones built from the post.

## Design

Every page uses the Scout design system.

- `components/ds/`: shared pieces (header, buttons, icons, dialogs, accordion, scroll reveals). `scout.css` holds the colours and type.
- `components/home/`, `data/home.ts`, `data/navigation.ts`: home page and header menus.
- `components/blog/`: blog lists and articles. Posts come live from WordPress.
- All other pages keep their original markup and load `public/site/css/pages.css` (the theme) after recoloured copies of the old stylesheets. Edit both by hand.
- Content is at most 1440px wide everywhere: `--sc-width` and `--sc-gutter` in `components/ds/scout.css`.
- Font: Manrope for headings (600/700) and text (400), set by `--sc-display` and `--sc-text` in `scout.css`. The Agent Builder screen keeps Red Hat Text to match its reference picture.
- Text: one scale everywhere, `--t-title`, `--t-head`, `--t-sub`, `--t-card` and `--t-small` in `scout.css`, the same as on thinkitive.com. The rules at the end of `scout.css` win over sizes in section files. The homepage hero, buttons, small labels and text inside product pictures are left out.
- Space above and below sections: one value everywhere, `--sc-space` in `scout.css`, the same as on thinkitive.com (50px on phones, 84px at 1440, 100px from 1920). The rules at the end of `scout.css` win over paddings in section files, so a new section needs none of its own. The first section keeps its own top space for the floating header; thin strips and breadcrumb rows are left out.
- Homepage on tablets and phones: side margins (32px, 20px from 599px down) and the smallest text sizes are the first rules in `components/home/home.css`. The Promise Theory drawing is one picture on tablets and two halves on phones (`components/agent-studio/first-agent.css`).
- Buttons: one size everywhere (44px high, 10px 16px padding, 14 to 16px text, full width on phones), set by `--sc-btn-h`, `--sc-btn-pad` and `--sc-btn-font` in `scout.css`, with 50px corners from `--sc-btn-round`.
- Case study summary (`.cs-shortdesc`): text and picture share one height. Add `cs-long` when the text is much longer than the picture, `cs-short` when it is much shorter.
- Healthcare page, four agents: names in `AGENTS` in the page file, cards below them in the same order, switching in `components/healthcare/AgentTabs.tsx`.
- Healthcare page, governance card: `components/healthcare/ReviewSteps.tsx` (steps at the top of the file).
- Healthcare page, "Start with the workflow": texts and pictures in `components/healthcare/StartPaths.tsx`.
- Healthcare page, pictures around the assess card and in the AWS and privacy cards: `components/healthcare/AssessArt.tsx`.
- Healthcare page, first section picture: `components/healthcare/DraftFlow.tsx` (agent names at the top of the file).
- **Case study sections (every page):** use `components/sections/LiveProof.tsx`; the design is in `ProofDeck.tsx` and `live-proof.css` next to it. One story is in front and the next one fades off the right edge; "View all" shows the three side by side. Pictures are always shown whole: give a story `ratio` (width / height) in the data when its picture is not 3 / 2. Case studies show no result figures (user's choice, the results stay in the data); customer quotes and the advert pages do. Longer headings are set smaller so that they also take two lines. All stories and their results are in `data/proof-stories.ts`; each page picks three by name. Results must come from the case study page the story links to.
- **Blog sections (every page):** design in `components/sections/BlogCards.tsx`. Each page lists three article `slugs`; titles, texts, dates and pictures come live from WordPress, like the blog. A post that is taken down is replaced by the newest one. Card styles are in `components/sections/cards.css`, shared with the case study cards. Pictures on the blog cards (these and the related articles) come from `components/blog/CardPicture.tsx`: one 1200 x 630 frame, picture always whole (the original upload, since some of WordPress's smaller copies are cropped). New blog pictures in that shape fill it exactly.
- **FAQ sections (every page):** design in `components/eis/FaqSplit.tsx`. Pages use `components/sections/FaqSection.tsx` with questions from `data/faqs.ts` or their own list; Homepage and healthcare questions are in `data/home.ts`. The speech bubbles on the left are drawn in `components/eis/FaqBubbles.tsx`; the earlier 3D pictures (`faq-scenes.tsx`, `home-faq-scenes.tsx`, `recodeit-faq-scenes.tsx` and the `scene` names) are no longer shown.
- These three sections are dark on light pages too (`components/ds/scout.css`, "shared FAQ, blog and case study sections"). The blog list, related articles, article FAQs (`components/blog/blog.css`) and the case study library use the same style.
- Agent Studio "The build problem" section: `components/agent-studio/BuildProblem.tsx` (text and numbers at the top of the file), drawings in `iso.tsx`.
- Agent Studio "The fix" section: layout in `components/agent-studio/fix-story.css`. Its animated visuals are the live site's originals; do not change `.ags-fix-visual` or `.agsv-*`.
- Agent Studio "The full lifecycle" section: `components/agent-studio/Lifecycle.tsx` (text at the top of the file).
- Agent Studio "Design & Build" section: `components/agent-studio/ConnectedCanvas.tsx` (steps and features at the top of the file).
- **Hook banners (calls to action, every page):** design in `components/sections/HookBanner.tsx` and `hook-banner.css`; each page passes its own title, text and buttons. `SuccessCta.tsx` (solution pages) and `TrialBanner.tsx` (`/lu/` pages) are ready-made versions. Colours are in `components/ds/network-dots.css`, the drifting dots in `network-dots.ts`. Banners inside blog articles (`.network-section` in the article) and the blog's own banner (`components/blog/PromoBanner.tsx`) get the same look from `components/blog/blog.css`. The dots stand still for visitors who ask for reduced motion.
- Footer newsletter: text on the left, sign-up on the right; the words are in `components/site/footer-data.ts`, the look in `components/site/site-footer.css`.
- Agent Studio "Governed by default" section: `components/agent-studio/ControlCheck.tsx` (controls and numbers at the top of the file).
- Alternating section backgrounds: rules and shades (`--sc-shade-dark`, `--sc-shade-light`) are at the end of `scout.css` and apply to every page.

### Agentic Transformation Platform hero

`components/atp/TransformationHero.tsx` is the first section of `Solutions/atp.html`: words on the left, a drawn scene on the right (SVG, with the globe and the dotted waves on canvas in `HeroCanvases.tsx`). The "Trusted and certified" strip is passed in by the page. Everything stops off screen, and visitors who ask for reduced motion get a still picture.

The next section's product screen is `components/atp/ServiceCatalog.tsx`: HTML and CSS drawn from the ATP workspace. Only The Director's portrait (`public/Images/atp-director.webp`) is a picture; replace that file to use a sharper one.

"From digital to agentic" is `components/atp/RisingLine.tsx`: the four moves are at the top of the file; below 1100px wide the climbing line becomes an upright one.

"The Agentic Readiness Assessment" is `components/atp/ReadinessCard.tsx`: the six ticked lines are at the top of the file.

"Coordinated AI agents across every domain" is `components/atp/DomainFan.tsx`: the list of domains is at the top of the file, and the lines follow it. If you add or remove a domain, also change the 520px height in `domain-fan.css` (52px for each name).

The closing section ("Ready to explore your agentic future?") is the shared hook banner; its words are in the page file.

### Promise Theory page

"What is Promise Theory?" is `components/promise-theory/WhatIsPromise.tsx`: the three cards are at the top of the file, and the Agent A to Agent B picture is drawn in code.

"How Scout Uses Promise Theory" is `components/promise-theory/PromiseEngine.tsx`: features, promises, steps and the three readings (latency, confidence, trace ID) are at the top of the file.

"Why It Matters for Enterprise IT" is `components/promise-theory/WhyItMatters.tsx`: the four reasons and their small moving pictures are in that file.

"AI² Model + ISO Alignment" is `components/promise-theory/IsoAlignment.tsx`: the three cards and the lines of the log window are at the top of the file (`group` links a log line to a card).

"Benefits for Enterprise" is `components/promise-theory/EnterpriseBenefits.tsx`: the five benefits and their small moving pictures are in that file.

"Meet Our Agents" is `components/promise-theory/MeetAgents.tsx`: the eight agents are at the top of the file, their pictures are in `AgentPictures.tsx`. It moves to the next agent every 6 seconds until a visitor picks a name.

### RI² page (feature/RPI-index.html)

The first section is `components/rpi/ScoreHero.tsx`: the score, the three points and the three readings are at the top of the file. `Count.tsx` makes the number count up once.

"What is RI²?" is `components/rpi/WhatIsRi2.tsx`: the three points and their small moving pictures are in that file.

"Calculate your RI² Impact" is `components/sections/RpiCalculator.tsx`: factors, the four figures and the length of the count-up (`COUNT_MS`) are at the top of the file. The score and the figures count up from 0 once, when they come into view; the four figures are fixed and do not follow the sliders.

### Mission Control hero animation

`components/mission-control/WorkforceHero.tsx` is the first section: words and buttons styled like the homepage hero, next to the homepage's circle of agents (names and roles come from `agents` in `data/home.ts`, so a change there shows on both pages). A light runs from the Director to one agent every two seconds; speed and strength are in the keyframes of `workforce-hero.css`. It is off for visitors who ask for reduced motion.

### Sections shared by Agent Studio and Mission Control

`ControlCheck` in `components/agent-studio/` takes its words as props. Agent Studio uses the defaults; Mission Control passes its own in `components/mission-control/MissionControlSections.tsx`. A design change there reaches both pages. `mission-control.css` matches the size, spacing and card style of the sections that keep their own layout.

### Mission Control "Click an agent. Ask away."

`components/mission-control/AgentChat.tsx` redraws the product's Agent Chat screen (the old picture was `public/Images/agentchat.webp`, still in place). Words are at the top of the file, drawings in `agent-chat-art.tsx`.
