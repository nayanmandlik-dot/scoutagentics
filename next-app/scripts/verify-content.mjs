// Page-by-page SEO/content comparison: live snapshot vs the built site.
import fs from 'node:fs';
import path from 'node:path';
import { parse, walk, attr, localUrl, serialize } from './migrate/jsx.mjs';

const SNAP = '../migration/live-snapshot';
const report = JSON.parse(fs.readFileSync('../migration/crawl-report.json', 'utf8'));
const norm = (s) => s.replace(/\s+/g, ' ').trim();

function facts(file, url) {
  const doc = parse(fs.readFileSync(file, 'utf8'));
  const f = { title: [], meta: [], canonical: [], jsonld: [], headings: [], text: [], links: [], images: [] };
  const visit = (n, inBody) => {
    if (n.nodeName === '#text') { if (inBody) f.text.push(n.value); return; }
    const t = n.tagName;
    if (t === 'title' && !inBody) f.title.push(norm(serialize(n)));
    if (t === 'title') { if (!f.title.length) f.title.push(norm(serialize(n))); return; }
    if (t === 'meta' && (attr(n, 'name') || attr(n, 'property')) && !/viewport|generator|next-size/.test(attr(n, 'name') || ''))
      f.meta.push(`${attr(n, 'name') || attr(n, 'property')}=${attr(n, 'content')}`);
    if (t === 'link' && attr(n, 'rel') === 'canonical') f.canonical.push(attr(n, 'href'));
    if (t === 'script') { if (attr(n, 'type') === 'application/ld+json') f.jsonld.push(norm(serialize(n))); return; }
    if (t === 'style' || t === 'noscript' || t === 'template') return;
    if (/^h[1-6]$/.test(t || '')) f.headings.push(`${t}:${norm([...walk(n)].filter((c) => c.nodeName === '#text').map((c) => c.value).join(''))}`);
    if (t === 'a' && attr(n, 'href') !== undefined) f.links.push(localUrl(attr(n, 'href'), url).replace(/ /g, '%20'));
    if (t === 'img') f.images.push(`${localUrl(attr(n, 'src') || '', url).replace(/ /g, '%20')}|${attr(n, 'alt') ?? '∅'}`);
    for (const c of n.childNodes || []) visit(c, inBody || t === 'body');
  };
  visit(doc, false);
  f.text = [norm(f.text.join(' ')).replace(/ /g, '')];
  f.meta.sort(); f.jsonld.sort();
  return f;
}

const pages = Object.entries(report).filter(([p, r]) => r.status === 200 && r.type === 'text/html' && !r.final && p !== '/blog/feed/').map(([p]) => decodeURIComponent(p));
const fileFor = (root, p) => path.join(root, p.endsWith('/') ? `${p}index.html` : p);
const results = {}; const counts = {};
for (const p of pages) {
  const next = fileFor('out', p);
  if (!fs.existsSync(next)) { results[p] = { missing: true }; counts.missing = (counts.missing || 0) + 1; continue; }
  const url = new URL(p, 'https://www.scoutagentics.com').href;
  const a = facts(fileFor(SNAP, p), url); const b = facts(next, url);
  const diff = {};
  for (const key of Object.keys(a)) {
    if (JSON.stringify(a[key]) === JSON.stringify(b[key])) continue;
    const left = [...a[key]]; const right = [...b[key]];
    for (let i = left.length - 1; i >= 0; i--) { const j = right.indexOf(left[i]); if (j >= 0) { left.splice(i, 1); right.splice(j, 1); } }
    if (key === 'text') {
      let i = 0; while (i < a.text[0].length && a.text[0][i] === b.text[0][i]) i++;
      diff.text = { at: i, live: a.text[0].slice(i - 30, i + 90), next: b.text[0].slice(i - 30, i + 90), lengths: [a.text[0].length, b.text[0].length] };
    } else diff[key] = { onlyLive: left.slice(0, 6), onlyNext: right.slice(0, 6), n: [a[key].length, b[key].length] };
    counts[key] = (counts[key] || 0) + 1;
  }
  if (Object.keys(diff).length) results[p] = diff;
}
fs.writeFileSync('../migration/content-diff.json', JSON.stringify(results, null, 1));
console.log(`compared ${pages.length} pages; identical ${pages.length - Object.keys(results).length}`);
console.log('pages differing per field:', counts);
const kinds = (p) => (!p.startsWith('/blog/') ? 'site' : /\/(category|tag|author|page)\//.test(p) || p === '/blog/' ? 'blog-archive' : 'blog-post');
const seen = {};
for (const [p, d] of Object.entries(results)) {
  const k = `${kinds(p)}:${Object.keys(d).join(',')}`;
  if ((seen[k] = (seen[k] || 0) + 1) === 1) console.log('\n##', k, p, JSON.stringify(d).slice(0, 900));
}
console.log('\n', seen);
