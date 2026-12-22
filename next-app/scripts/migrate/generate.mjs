// One-time conversion: migration/live-snapshot -> Next.js source.
// Re-running overwrites app/(site), components/shared, components/blog/chrome, content/blog and public/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  parse, serialize, emit, signature, shortHash, walk, kids, attr, find, byId, byClass, allByClass, hasClass,
  textOf, localUrl, localizeTree, localCssUrls,
} from './jsx.mjs';
import { COMPONENTS, parameterise, routeGroup } from './structure.mjs';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const REPO = path.resolve(APP, '..');
const SNAP = path.join(REPO, 'migration/live-snapshot');
const ORIGIN = 'https://www.scoutagentics.com';
const report = JSON.parse(fs.readFileSync(path.join(REPO, 'migration/crawl-report.json'), 'utf8'));

const write = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, data);
};
const json = (file, data) => write(file, `${JSON.stringify(data, null, 1)}\n`);
const snapshotFile = (urlPath) => {
  let p = decodeURIComponent(urlPath).replace(/^\//, '');
  if (!p || p.endsWith('/')) p += 'index.html';
  return path.join(SNAP, p);
};
const readPage = (urlPath) => parse(fs.readFileSync(snapshotFile(urlPath), 'utf8'));
const pageUrl = (urlPath) => new URL(urlPath, ORIGIN).href;

// The home page, the healthcare agents page and public/site are now hand-written. A run would replace them.
if (!process.argv.includes('--force')) {
  console.error('Refusing to run: this overwrites hand-edited pages in app/(site) and files in public/. Back up, then use --force.');
  process.exit(1);
}

for (const dir of // Only folders the generator owns (all generated from the snapshot). Never add a folder that holds
// hand-written code.
['app/(site)', 'components/layout', 'components/sections', 'components/modals', 'components/blog/layouts', 'content/blog', 'public'])
  fs.rmSync(path.join(APP, dir), { recursive: true, force: true });

// ---------------------------------------------------------------- assets
for (const dir of ['Images', 'CSS', 'JS']) fs.cpSync(path.join(REPO, dir), path.join(APP, 'public', dir), { recursive: true });
fs.cpSync(SNAP, path.join(APP, 'public'), {
  recursive: true,
  filter: (src) => {
    const rel = path.relative(SNAP, src);
    return !rel.startsWith('_wp-api') && !rel.startsWith('blog/feed') && !/\.html$/i.test(rel);
  },
});

// ---------------------------------------------------------------- legacy scripts
const legacy = new Map();
function legacyFile(code) {
  const name = `${shortHash(code)}.js`;
  if (!legacy.has(name)) {
    legacy.set(name, true);
    write(path.join(APP, 'public/legacy', name), code);
  }
  return `/legacy/${name}`;
}

const SKIP_SCRIPT_TYPES = new Set(['application/ld+json', 'speculationrules', 'application/json']);
const HS_SIMPLE = /^hbspt\.forms\.create\(\{([\s\S]*?)\}\);?$/;

/** Decide what each <script> becomes. Returns JSX replacement, and records scripts to run. */
function handleScript(node, base, run) {
  const type = attr(node, 'type') || '';
  if (type === 'application/ld+json') return undefined; // kept in the markup
  if (SKIP_SCRIPT_TYPES.has(type)) return '';
  const src = attr(node, 'src');
  const id = attr(node, 'id');
  if (src) {
    if (/js\.hsforms\.net\/forms\/embed/.test(src) || /wp-emoji/.test(src)) {
      if (!run.some((s) => s.src === src)) run.push({ src });
      return '';
    }
    run.push({ src: localUrl(src, base), ...(type === 'module' && { type }), ...(id && { id }) });
    return '';
  }
  const code = serialize(node).trim();
  if (!code || code.includes('wp-emoji') || code.includes('wpemojiSettings')) return '';
  if (code.includes('footerNewsletterForm') && code.includes('api.hsforms.com')) return ''; // footer newsletter script (the footer is replaced by SiteFooter)
  const simple = code.replace(/\/\/[^\n]*$/gm, '').trim().match(HS_SIMPLE);
  if (simple && /^(\s*\w+\s*:\s*(['"])[^'"]*\2\s*,?)+\s*$/.test(simple[1])) {
    const props = [...simple[1].matchAll(/(\w+)\s*:\s*(['"])([^'"]*)\2/g)].map((m) => `${m[1]}=${JSON.stringify(m[3])}`);
    return `<HubSpotForm ${props.join(' ')} />`;
  }
  if (code.includes('hbspt.forms.create') && !/target\s*:/.test(code)) {
    // Keep custom options and callbacks; give HubSpot an explicit place to render.
    const slot = `hs-${shortHash(code)}`;
    run.push({ src: legacyFile(code.replace(/hbspt\.forms\.create\(\s*\{/, `hbspt.forms.create({ target: '#${slot}',`)), ...(id && { id }) });
    return `<div id="${slot}" style={{"display":"contents"}} />`;
  }
  run.push({ src: legacyFile(code), ...(type === 'module' && { type }), ...(id && { id }) });
  return '';
}

function makeReplace(base, run, extra) {
  // Pages are emitted more than once internally; only the final pass may record scripts.
  const replace = (node) => {
    const custom = extra?.(node);
    if (custom !== undefined) return custom;
    if (node.tagName === 'script') return handleScript(node, base, replace.muted ? [] : run);
    // Every site footer (all its variants) is replaced by the hand-written 2026 footer.
    if (node.tagName === 'section' && attr(node, 'id') === 'footer') return '<SiteFooter />';
    if (node.tagName === 'meta' && (attr(node, 'charset') !== undefined || attr(node, 'name') === 'viewport')) return '';
    if (node.tagName === 'base') return '';
    return undefined;
  };
  return replace;
}
const muted = (replace, fn) => {
  const before = replace.muted;
  replace.muted = true;
  try { return fn(); } finally { replace.muted = before; }
};

// ---------------------------------------------------------------- shared components
const counts = new Map(); // signature -> Set(page)
const shared = new Map(); // signature -> component name
const sharedSource = new Map();
const names = new Map();
const MIN_PAGES = 3;
const MIN_SIZE = 1500;
const parentPairs = []; // [childSignature, parentSignature] seen in pass 1
const maxParent = new Map();
const SECTIONING = new Set(['nav', 'header', 'footer', 'section', 'aside', 'div', 'ul', 'form', 'article']);

/** Extract a block only where it is reused more widely than the block around it. */
function isReusable(node, jsx, sig) {
  if (jsx.length < MIN_SIZE || !SECTIONING.has(node.tagName)) return false;
  // Menu column that a few pages happen to share; it stays part of each page's own menu.
  if (/^\s*<div className="col-md-8 px-4 mt-4">[\s\S]{0,60}<div className="sol-core-heading">/.test(jsx)) return false;
  const pages = counts.get(sig)?.size || 0;
  if (pages < MIN_PAGES) return false;
  const around = maxParent.get(sig) || 0;
  return !around || pages >= around + 5;
}

function componentName(node) {
  const words = [attr(node, 'id'), (attr(node, 'class') || '').split(/\s+/).find((c) => c.length > 4 && !/^(col|row|container|m[tbxy]?-|p[tbxy]?-|d-|g-|text-|list-)/.test(c)), node.tagName]
    .filter(Boolean)[0];
  let base = words.replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(' ').map((w) => w[0].toUpperCase() + w.slice(1)).join('') || 'Block';
  if (!/^[A-Z]/.test(base)) base = `Block${base}`;
  const n = (names.get(base) || 0) + 1;
  names.set(base, n);
  return n === 1 ? base : `${base}${n}`;
}

const FIXED = {
  HubSpotForm: 'forms/HubSpotForm',
  LegacyRuntime: 'runtime/LegacyRuntime',
  SiteFooter: 'site/SiteFooter',
};
const DIR_OF = Object.fromEntries(Object.values(COMPONENTS).map((c) => [c.name, c.dir]));
/** Swap automatic block names for their real component names (and props). */
const named = (jsx) => jsx.replace(/<([A-Z]\w*) \/>/g, (match, auto) => {
  const c = COMPONENTS[auto];
  return c ? `<${c.name}${c.props} />` : match;
});

const imports = (body, fromDir) => {
  const used = [...new Set([...body.matchAll(/<([A-Z]\w*)[\s/>]/g)].map((m) => m[1]))].sort();
  const rel = (target) => {
    const r = path.relative(fromDir, path.join(APP, 'components', target)).split(path.sep).join('/');
    return r.startsWith('.') ? r : `./${r}`;
  };
  return used.map((name) => {
    const target = FIXED[name] ?? (DIR_OF[name] && `${DIR_OF[name]}/${name}`);
    return target ? `import ${name} from '${rel(target)}';` : null;
  }).filter(Boolean).join('\n');
};

function sharedContext(replace, page, collect) {
  return {
    replace,
    shared(node, jsx) {
      if (jsx.length < MIN_SIZE) return null;
      const sig = signature(jsx);
      if (collect) {
        (counts.get(sig) || counts.set(sig, new Set()).get(sig)).add(page);
        node.sig = sig;
        for (const child of kids(node)) if (child.sig) parentPairs.push([child.sig, sig]);
        return null;
      }
      return shared.has(sig) ? `<${shared.get(sig).name} />` : null;
    },
  };
}

// Pass 1 counts repeated subtrees on their raw form; pass 2 emits children-first, so
// signatures are computed on unshared JSX in both passes.
function emitNode(node, replace, page, collect, depth = 0, parentTag = '') {
  if (collect) return emit(node, sharedContext(replace, page, true), depth, parentTag);
  const raw = new Map();
  muted(replace, () => emit(node, { replace, shared: (n, jsx) => { raw.set(n, jsx); return null; } }, depth, parentTag));
  return emit(node, {
    replace,
    shared(n) {
      const jsx = raw.get(n);
      if (!jsx) return null;
      const sig = signature(jsx);
      if (!isReusable(n, jsx, sig)) return null;
      if (!shared.has(sig)) {
        const name = componentName(n);
        shared.set(sig, { name });
        sharedSource.set(name, null);
        const body = muted(replace, () => emitInner(n, replace, raw));
        sharedSource.set(name, body);
      }
      return `<${shared.get(sig).name} />`;
    },
  }, depth, parentTag);
}

// Body of a shared component: the node itself, with nested shared blocks referenced.
function emitInner(root, replace, raw) {
  return emit(root, {
    replace,
    shared(n) {
      if (n === root) return null;
      const jsx = raw.get(n);
      if (!jsx) return null;
      const sig = signature(jsx);
      if (!isReusable(n, jsx, sig)) return null;
      if (!shared.has(sig)) {
        const name = componentName(n);
        shared.set(sig, { name });
        sharedSource.set(name, '');
        sharedSource.set(name, muted(replace, () => emitInner(n, replace, raw)));
      }
      return `<${shared.get(sig).name} />`;
    },
  }, 2);
}

// ---------------------------------------------------------------- site pages
const sitePaths = Object.entries(report)
  .filter(([p, r]) => r.status === 200 && r.type === 'text/html' && !r.final && !p.startsWith('/blog/') && p !== '/index.html')
  .map(([p]) => decodeURIComponent(p))
  .sort();

function preparePage(urlPath) {
  const doc = readPage(urlPath === '/__not-found' ? '/__404.html' : urlPath);
  const base = pageUrl(urlPath);
  const head = find(doc, (n) => n.tagName === 'head');
  const body = find(doc, (n) => n.tagName === 'body');
  localizeTree(doc, base);
  for (const n of walk(doc)) if (n.tagName === 'style') for (const c of n.childNodes) c.value = localCssUrls(c.value, base);
  return { doc, head, body, base };
}

function renderPage(urlPath, collect) {
  const { head, body, base } = preparePage(urlPath);
  const run = [];
  const replace = makeReplace(base, run);
  const parts = [...kids(head).filter((n) => n.tagName), ...kids(body)].map((n) => emitNode(n, replace, urlPath, collect, 3)).join('');
  return { parts, run };
}

const allSite = fs.existsSync(path.join(SNAP, '__404.html')) ? [...sitePaths, '/__not-found'] : sitePaths;

// ---------------------------------------------------------------- blog extraction
const api = (name) => JSON.parse(fs.readFileSync(path.join(SNAP, '_wp-api', `${name}.json`), 'utf8'));
const wpPosts = api('posts');
const blogPaths = Object.entries(report)
  .filter(([p, r]) => r.status === 200 && r.type === 'text/html' && !r.final && p.startsWith('/blog/') && p !== '/blog/feed/')
  .map(([p]) => decodeURIComponent(p))
  .sort();
const slugFromHref = (href) => (href || '').replace(/\/$/, '').split('/').pop();
const attrsOf = (node) => Object.fromEntries((node?.attrs || []).map((a) => [a.name, a.value]));

function seoOf(head, base) {
  const seo = { title: '', meta: [], link: [], jsonLd: [] };
  for (const n of walk(head)) {
    if (n.tagName === 'title') seo.title = textOf(n);
    else if (n.tagName === 'meta' && attr(n, 'charset') === undefined && attr(n, 'name') !== 'viewport' && attr(n, 'name') !== 'generator') seo.meta.push(attrsOf(n));
    else if (n.tagName === 'link' && /canonical|^next$|^prev$|icon|alternate/.test(attr(n, 'rel') || '') && !/json|oembed/i.test(attr(n, 'type') || '')) {
      const a = attrsOf(n);
      if (!/canonical|alternate|next|prev/.test(a.rel)) a.href = localUrl(a.href, base);
      seo.link.push(a);
    } else if (n.tagName === 'script' && attr(n, 'type') === 'application/ld+json') seo.jsonLd.push(serialize(n).trim());
  }
  return seo;
}

/** Head assets of a WordPress page: stylesheets and inline styles in cascade order, plus scripts. */
function headAssets(head, base, run) {
  return kids(head).map((n) => {
    if (n.tagName === 'link' && /stylesheet|preconnect/.test(attr(n, 'rel') || ''))
      return { tag: 'link', rel: attr(n, 'rel'), href: localUrl(attr(n, 'href'), base), ...(attr(n, 'media') && { media: attr(n, 'media') }) };
    if (n.tagName === 'style') return { tag: 'style', css: localCssUrls(serialize(n), base) };
    if (n.tagName === 'script') handleScript(n, base, run);
    return null;
  }).filter(Boolean);
}

const posts = new Map();
const archives = {};
const authors = {};
const categories = {};
const tags = {};
const cards = new Map();
const termOf = (list) => Object.fromEntries(list.map((t) => [t.id, t]));
const catById = termOf(api('categories'));
const tagById = termOf(api('tags'));
const decode = (s) => textOf(parse(`<body>${s}</body>`));

for (const t of api('categories')) categories[t.slug] = { id: t.id, name: decode(t.name) };
for (const t of api('tags')) tags[t.slug] = { id: t.id, name: decode(t.name) };

function readCard(li) {
  const thumb = byClass(li, 'post-thumb');
  const link = byClass(li, 'post-title');
  const slug = slugFromHref(attr(find(link, (n) => n.tagName === 'a'), 'href'));
  const excerpt = byClass(li, 'post-excerpt');
  const badge = byClass(li, 'post-cat');
  const comments = byClass(li, 'meta-comment');
  const cardViews = byClass(li, 'meta-views');
  return {
    ...(badge && { badge: { id: Number(attr(badge, 'class').match(/tie-cat-(\d+)/)?.[1]), name: textOf(badge) } }),
    ...(comments && { comments: textOf(comments) }),
    ...(cardViews && { views: textOf(cardViews), viewsClass: attr(cardViews, 'class') }),
    slug,
    className: attr(li, 'class'),
    ariaLabel: attr(thumb, 'aria-label'),
    img: attrsOf(find(thumb, (n) => n.tagName === 'img')),
    excerpt: excerpt ? textOf(excerpt) : '',
  };
}

const listExcerpts = new Map();
const tagExcerpts = new Map(); // tag archives print a longer excerpt than author and category ones
for (const urlPath of blogPaths) {
  const { head, body, base } = preparePage(urlPath);
  const key = urlPath.replace(/^\/blog\//, '').replace(/\/$/, '');
  const bodyClass = attr(body, 'class') || '';
  const isPost = hasClass(body, 'single-post');
  const main = byClass(body, 'main-content');
  const isHome = hasClass(body, 'page-id-67');

  if (!isPost) {
    archives[key] = { bodyClass, seo: seoOf(head, base) };
    for (const li of allByClass(main, 'post-item')) {
      const card = readCard(li);
      if (isHome) listExcerpts.set(card.slug, card);
      else if (!cards.has(card.slug)) cards.set(card.slug, card);
      if (key.startsWith('tag/')) tagExcerpts.set(card.slug, card.excerpt);
    }
    if (key.startsWith('author/')) {
      const slug = key.split('/')[1];
      const header = byId(main, 'author-title-section');
      const img = find(header, (n) => n.tagName === 'img');
      const bio = byClass(header, 'author-bio');
      const social = byClass(header, 'social-icons');
      authors[slug] ??= {
        name: textOf(byClass(header, 'author-name')),
        avatar: attrsOf(img),
        bioHtml: serialize(bio).trim(),
        socialHtml: serialize(social).trim(),
      };
    }
    continue;
  }

  const slug = key;
  const wp = wpPosts.find((p) => p.slug === slug);
  const article = byId(body, 'the-post');
  const header = byClass(article, 'entry-header');
  const content = byClass(article, 'entry-content');
  const views = byClass(header, 'meta-views');
  const reading = byClass(header, 'meta-reading-time');
  const toc = byId(body, 'ezw_tco-2');
  const related = byId(body, 'related-posts');
  const checkAlso = byId(body, 'check-also-box');
  const bottom = kids(article).slice(kids(article).indexOf(content) + 1)
    .filter((n) => n.tagName && attr(n, 'id') !== 'post-extra-info' && attr(n, 'id') !== 'tie-schema-json' && !hasClass(n, 'clearfix'));
  const schema = byId(article, 'tie-schema-json');
  const all = kids(article).filter((n) => n.tagName);
  const between = all.slice(all.findIndex((n) => hasClass(n, 'entry-header-outer')) + 1, all.indexOf(content));
  const subtitle = byClass(header, 'entry-sub-title');
  const featured = attrsOf(find(content, (n) => n.tagName === 'img'));
  posts.set(slug, {
    slug,
    id: wp.id,
    title: textOf(byClass(header, 'post-title')),
    date: wp.date,
    dateText: textOf(byClass(header, 'date')),
    modified: wp.modified,
    author: slugFromHref(attr(byClass(header, 'author-name'), 'href')),
    categories: wp.categories.map((id) => catById[id]?.slug).filter(Boolean),
    tags: wp.tags.map((id) => tagById[id]?.slug).filter(Boolean),
    primaryCategory: slugFromHref(attr(byClass(header, 'post-cat'), 'href')),
    views: views ? textOf(views) : '',
    viewsClass: views ? attr(views, 'class') : '',
    readingTime: reading ? textOf(reading) : '',
    bodyClass,
    featured,
    seo: seoOf(head, base),
    schema: schema ? serialize(schema) : '',
    subtitle: subtitle ? textOf(subtitle) : '',
    featuredHtml: between.map((n) => serialize({ childNodes: [n] })).join(''),
    share: { sticky: Boolean(byId(body, 'share-buttons-sticky')), mobile: Boolean(byId(body, 'share-buttons-mobile')) },
    contentHtml: serialize(content),
    bottomHtml: bottom.map((n) => serialize({ childNodes: [n] })).join(''),
    tocHtml: toc ? serialize({ childNodes: [toc] }) : '',
    relatedClass: related ? attr(related, 'class') : '',
    related: related ? allByClass(related, 'related-item').map((n) => slugFromHref(attr(byClass(n, 'post-thumb'), 'href'))) : [],
    relatedImages: related ? allByClass(related, 'related-item').map((n) => attrsOf(find(n, (x) => x.tagName === 'img'))) : [],
    checkAlsoHtml: checkAlso ? serialize({ childNodes: [checkAlso] }) : '',
  });
}

for (const post of posts.values()) {
  const card = cards.get(post.slug);
  const list = listExcerpts.get(post.slug);
  const badge = list?.badge ?? card?.badge;
  const comments = list?.comments ?? card?.comments;
  const counter = list?.views ? list : card;
  post.card = {
    ...(tagExcerpts.has(post.slug) && { tagExcerpt: tagExcerpts.get(post.slug) }),
    ...(counter?.views && { views: counter.views, viewsClass: counter.viewsClass }),
    ...(badge && { badge }),
    ...(comments && { comments }),
    className: card?.className ?? `post-item  post-${post.id} post type-post status-publish format-standard has-post-thumbnail tie-standard`,
    ariaLabel: card?.ariaLabel ?? post.title,
    img: card?.img ?? list?.img ?? post.featured,
    excerpt: card?.excerpt ?? list?.excerpt ?? '',
    listExcerpt: list?.excerpt ?? card?.excerpt ?? '',
  };
  delete post.featured;
  json(path.join(APP, 'content/blog/posts', `${post.slug}.json`), post);
}
json(path.join(APP, 'content/blog/archives.json'), archives);
json(path.join(APP, 'content/blog/taxonomy.json'), { categories, tags, authors });

// ---------------------------------------------------------------- blog chrome (one representative per layout)
const layouts = {
  home: '/blog/',
  category: '/blog/category/promise-theory/',
  tag: blogPaths.find((p) => p.startsWith('/blog/tag/')),
  author: '/blog/author/tonydavis/',
  post: '/blog/enterprise-ai-knowledge-base-best-practices/',
};

function renderLayout(kind, collect) {
  const { head, body, base } = preparePage(layouts[kind]);
  const run = [];
  const assets = headAssets(head, base, run);
  const isArchive = kind !== 'post' && kind !== 'home';
  const replace = makeReplace(base, run, (node) => {
    const id = attr(node, 'id');
    if (kind === 'home') {
      if (hasClass(node, 'mag-box') && hasClass(node, 'top-news-box')) return '<FeaturedList posts={props.posts} page={props.page} pages={props.pages} />';
      if (id === 'categories-5') return '<CategoriesWidget />';
    }
    if (isArchive) {
      if (node.tagName === 'header' && (id === 'category-title-section' || id === 'author-title-section' || id === 'tag-title-section' || hasClass(node, 'archive-title-wrapper'))) return '<ArchiveHeader kind={props.kind} term={props.term} />';
      if (hasClass(node, 'mag-box') && hasClass(node, 'wide-post-box')) return '<PostList posts={props.posts} showCategory={props.kind !== "category"} tag={props.kind === "tag"} />';
      if (hasClass(node, 'pages-nav')) return '<ArchivePagination kind={props.kind} term={props.term} page={props.page} pages={props.pages} />';
    }
    if (kind === 'post') {
      if (id === 'the-post') return '<PostArticle post={props.post!} />';
      if (id === 'related-posts') return '<RelatedPosts post={props.post!} />';
      if (id === 'check-also-box') return '<CheckAlso post={props.post!} />';
      if (id === 'share-buttons-sticky') return '<ShareButtons post={props.post!} variant="sticky" />';
      if (id === 'share-buttons-mobile') return '<ShareButtons post={props.post!} variant="mobile" />';
      if (id === 'ezw_tco-2') return '<TocWidget post={props.post!} />';
    }
    return undefined;
  });
  const parts = kids(body).map((n) => emitNode(n, replace, `blog:${kind}`, collect, 3)).join('');
  return { parts, run, assets };
}

// ---------------------------------------------------------------- pass 1: find repeated markup
for (const p of allSite) renderPage(p, true);
for (const kind of Object.keys(layouts)) renderLayout(kind, true);

for (const [child, parent] of parentPairs) {
  const pages = counts.get(parent)?.size || 0;
  if (pages >= MIN_PAGES) maxParent.set(child, Math.max(maxParent.get(child) || 0, pages));
}

// ---------------------------------------------------------------- pass 2: write files
const HEADER = '// Generated from the live site by scripts/migrate; safe to edit by hand.\n';
const pageFile = (urlPath) => {
  if (urlPath === '/__not-found') return path.join(APP, 'app/(site)/(resources)/not-found-page/page.tsx');
  return path.join(APP, 'app/(site)', routeGroup(urlPath), urlPath.replace(/^\//, ''), 'page.tsx');
};
const scriptsConst = (run) => `const scripts = ${JSON.stringify(run, null, 2)};`;

const rendered = allSite.map((urlPath) => ({ urlPath, ...renderPage(urlPath, false) }));
const blogRendered = Object.keys(layouts).map((kind) => ({ kind, ...renderLayout(kind, false) }));

const unnamed = [...sharedSource.keys()].filter((n) => !COMPONENTS[n]);
if (unnamed.length) throw new Error(`add these blocks to structure.mjs: ${unnamed.join(', ')}`);
const written = new Set();
// Canonical variants first (the first entry in structure.mjs that exists).
for (const auto of Object.keys(COMPONENTS)) {
  const { dir: folder, name } = COMPONENTS[auto];
  if (!sharedSource.has(auto) || written.has(name)) continue;
  written.add(name);
  const dir = path.join(APP, 'components', folder);
  const { jsx, signature: args } = parameterise(name, named(sharedSource.get(auto).replace(/\n$/, '')));
  write(path.join(dir, `${name}.tsx`), `${HEADER}${imports(jsx, dir)}\n\nexport default function ${name}(${args}) {\n  return (\n${jsx}\n  );\n}\n`);
}

for (const { urlPath, parts, run } of rendered) {
  const file = pageFile(urlPath);
  const all = `${named(parts)}      <LegacyRuntime scripts={scripts} />\n`;
  write(file, `${HEADER}${imports(all, path.dirname(file))}\n\n${scriptsConst(run)}\n\nexport default function Page() {\n  return (\n    <>\n${all}    </>\n  );\n}\n`);
}
write(path.join(APP, 'app/(site)/layout.tsx'), `export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
`);

const Pascal = (s) => s[0].toUpperCase() + s.slice(1);
const templateImports = {
  FeaturedList: "import FeaturedList from '../FeaturedList';",
  CategoriesWidget: "import CategoriesWidget from '../CategoriesWidget';",
  ArchiveHeader: "import ArchiveHeader from '../ArchiveHeader';",
  PostList: "import PostList from '../PostList';",
  ArchivePagination: "import ArchivePagination from '../ArchivePagination';",
  PostArticle: "import PostArticle from '../PostArticle';",
  RelatedPosts: "import RelatedPosts from '../RelatedPosts';",
  CheckAlso: "import CheckAlso from '../CheckAlso';",
  ShareButtons: "import ShareButtons from '../ShareButtons';",
  TocWidget: "import TocWidget from '../TocWidget';",
};
for (const { kind, parts, run, assets } of blogRendered) {
  const dir = path.join(APP, 'components/blog/layouts');
  const all = `${named(parts)}      <LegacyRuntime scripts={scripts} />\n`;
  const local = Object.entries(templateImports).filter(([n]) => all.includes(`<${n}`)).map(([, v]) => v);
  const name = `${Pascal(kind)}Layout`;
  write(path.join(dir, `${name}.tsx`), `${HEADER}${[imports(all, dir), ...local, "import HeadAssets from '../HeadAssets';", "import type { LayoutProps } from '@/lib/blog';"].filter(Boolean).join('\n')}

${scriptsConst(run)}

const assets = ${JSON.stringify(assets, null, 1)};

export default function ${name}(props: LayoutProps) {
  return (
    <>
      <HeadAssets assets={assets} />
${all}    </>
  );
}
`);
}

console.log(`site pages: ${rendered.length}, posts: ${posts.size}, blog archives: ${Object.keys(archives).length}, shared components: ${written.size}, legacy scripts: ${legacy.size}`);
const missing = wpPosts.filter((p) => !posts.has(p.slug)).map((p) => p.slug);
if (missing.length) console.log('posts in WordPress but not converted:', missing);

// Dev-only aliases for page folders with spaces (see next.config.mjs); removed from builds by postbuild.
for (const { urlPath } of rendered) {
  if (!urlPath.includes(' ')) continue;
  const alias = path.join(APP, 'app/(site)/dev-alias', urlPath.slice(1).replace(/ /g, '_'), 'page.tsx');
  const target = path.relative(path.dirname(alias), pageFile(urlPath)).split(path.sep).join('/').replace(/\.tsx$/, '');
  write(alias, `// Dev-only alias, see next.config.mjs.\nexport { default } from '${target}';\n`);
}
