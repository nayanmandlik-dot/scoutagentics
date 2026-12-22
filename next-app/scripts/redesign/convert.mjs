// Moves the migrated pages in app/(site) to the Scout design system. Copy, links, forms and scripts stay as they are.
//   node scripts/redesign/convert.mjs css    rebuild public/site/css from public/CSS
//   node scripts/redesign/convert.mjs pages  convert pages that still use the old header (safe to repeat)
import fs from 'node:fs';
import path from 'node:path';
import { withoutOldHeader } from './stylesheets.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const OUT = path.join(ROOT, 'public/site/css');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const FONTS = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&display=swap';

if (process.argv[2] === 'css') {
  const base = path.join(ROOT, 'public/CSS');
  for (const file of walk(base).filter((f) => /\.css$/i.test(f))) {
    const to = path.join(OUT, path.relative(base, file).replace(/\.CSS$/, '.css'));
    fs.mkdirSync(path.dirname(to), { recursive: true });
    // Relative urls keep pointing at the original folder.
    const css = fs.readFileSync(file, 'utf8').replace(/url\((['"]?)(\.\.?\/[^)'"]+)\1\)/g, (_, q, u) => `url("${path.posix.join('/CSS', path.relative(base, path.dirname(file)), u)}")`);
    fs.writeFileSync(to, withoutOldHeader(css));
  }
}

/** Removes the element starting at `open` (matching nested tags of the same name). */
function cut(src, open) {
  const start = src.search(open);
  if (start < 0) return src;
  const tag = /^<(\w+)/.exec(src.slice(start))[1];
  const re = new RegExp(`<${tag}\\b[^>]*?(/)?>|</${tag}>`, 'g');
  re.lastIndex = start;
  let depth = 0;
  for (let m; (m = re.exec(src));) {
    if (m[0].startsWith('</')) depth -= 1; else if (!m[1]) depth += 1;
    if (!depth) return src.slice(0, start) + src.slice(re.lastIndex);
  }
  throw new Error(`unbalanced ${tag}`);
}

const ARTICLE = /(Privacy-policy|Term-condition|legalnotice|alert-policy|app-overview|dashboard-overview|monitoring-points)\.html/;


function convert(file) {
  let s = fs.readFileSync(file, 'utf8');
  if (s.includes('className="pg ')) return false;
  if (!/<(Navbar|LandingNavbar) \/>|<nav className="navbar/.test(s)) return false;
  const name = path.basename(path.dirname(file)).replace('.html', '');
  const landing = /<LandingNavbar/.test(s) || name === 'network-observability-platform';
  const article = s.includes('case-study-theme.css') || ARTICLE.test(file);
  const kind = landing ? 'landing' : article ? 'article' : 'page';

  // stylesheets
  s = s.replace(/href=\{"https:\/\/fonts\.googleapis[^}]*\}|href="https:\/\/fonts\.googleapis\.com\/css2[^"]*"/g, `href="${FONTS}"`);
  if (article) {
    s = s.replace(/ *<link rel="stylesheet" href="\/CSS\/[^"]*" \/>\n/g, '').replace(/ *<style dangerouslySetInnerHTML=\{\{ __html: "(?:[^"\\]|\\.)*" \}\} \/>\n/g, '');
  } else {
    s = s.replace(/href="\/CSS\/([^"?]+)\.css(\?[^"]*)?"/gi, 'href="/site/css/$1.css"')
      .replace(/(<style dangerouslySetInnerHTML=\{\{ __html: )("(?:[^"\\]|\\.)*")/g, (_, a, b) => a + JSON.stringify(withoutOldHeader(JSON.parse(b))));
  }

  // header
  const header = '<link rel="stylesheet" href="/site/css/pages.css" />\n      <div className="sc">\n        <SiteHeader />\n      </div>';
  if (!landing) {
    s = s.includes('<Navbar />') ? s.replace('<Navbar />', '@@') : s.replace(/<nav className="navbar/, '@@$&');
    s = cut(s, /<nav className="navbar/).replace(/ *<MobileMenu \/>\n/, '');
    s = cut(s, /<div className="offcanvas /);
  } else {
    s = s.replace(/<LandingNavbar \/>|<nav className="navbar/, (m) => `@@${m}`);
    const i = s.indexOf('@@');
    const after = s.includes('<LandingNavbar />') ? i + '@@<LandingNavbar />'.length : s.indexOf('</nav>', i) + 6;
    s = `${s.slice(0, after)}##${s.slice(after)}`;
  }
  const wrap = s.includes('<main') ? 'div' : 'main';
  const start = `\n      <${wrap} className="pg pg-${kind}" id="pg-${name.replace(/[^\w-]+/g, '-')}">`;
  s = landing ? s.replace('@@', '<link rel="stylesheet" href="/site/css/pages.css" />\n      ').replace('##', start) : s.replace('@@', header + start);
  const end = [/ *<SiteFooter \/>/, / *<div className="sticky-contact-button/].map((r) => s.search(r)).filter((n) => n > 0)[0];
  if (!end) throw new Error('no end');
  s = `${s.slice(0, end)}      </${wrap}>\n${s.slice(end)}`;
  s = s.replace('<LegacyRuntime', '<RevealOnScroll auto />\n      <LegacyRuntime');

  // imports
  s = s.replace(/import (Navbar|MobileMenu) from .*\n/g, '');
  const up = path.relative(path.dirname(file), ROOT);
  s = s.replace(/^import /m, `import '${up}/components/ds/scout.css';\nimport { RevealOnScroll } from '${up}/components/ds/Motion';\n${landing ? '' : `import SiteHeader from '${up}/components/ds/SiteHeader';\n`}import `);
  fs.writeFileSync(file, s);
  return true;
}

if (process.argv[2] === 'pages') {
  let n = 0;
  for (const file of walk(path.join(ROOT, 'app/(site)')).filter((f) => f.endsWith('page.tsx') && !f.includes('dev-alias'))) {
    try { n += convert(file); } catch (e) { console.log(path.relative(ROOT, file), e.message); }
  }
  console.log('converted', n);
}
