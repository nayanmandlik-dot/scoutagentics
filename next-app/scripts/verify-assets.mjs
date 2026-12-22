// Every local file referenced by the built HTML and CSS must exist in out/.
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve('out');
const files = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]));
const all = files(OUT);
const missing = new Map();
const check = (ref, from) => {
  ref = ref.trim().replace(/&amp;/g, '&');
  if (!ref || /^(data:|#|mailto:|tel:|javascript:|https?:|\/\/|\{)/i.test(ref)) return;
  let p = ref.split(/[?#]/)[0];
  try { p = decodeURIComponent(p); } catch { /* keep */ }
  const target = p.startsWith('/') ? path.join(OUT, p) : path.resolve(path.dirname(from), p);
  const ok = fs.existsSync(target) && (fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html')));
  if (!ok) missing.set(p, (missing.get(p) ?? new Set()).add(path.relative(OUT, from)));
};
for (const f of all) {
  if (f.endsWith('.html')) {
    const h = fs.readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    for (const [, v] of h.matchAll(/\s(?:src|href|poster|data-src)="([^"]*)"/gi)) check(v, f);
    for (const [, v] of h.matchAll(/\ssrcset="([^"]*)"/gi)) v.split(',').forEach((s) => check(s.trim().split(/\s+/)[0], f));
    for (const [, v] of h.matchAll(/url\((?:&quot;|["'])?([^"')&\\]+)/g)) check(v, f);
    for (const [, v] of h.matchAll(/"src":\s*"([^"]+)"/g)) check(v, f);
  } else if (f.endsWith('.css') || f.endsWith('.CSS')) {
    const css = fs.readFileSync(f, 'utf8');
    for (const [, a, b, c] of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|((?:\\.|[^'")\\])+))\s*\)/g)) check((a ?? b ?? c).replace(/\\(.)/g, '$1'), f);
  }
}
const rows = [...missing].map(([p, from]) => ({ path: p, pages: from.size, example: [...from][0] }));
console.log(`missing references: ${rows.length}`);
for (const r of rows.sort((a, b) => b.pages - a.pages).slice(0, 40)) console.log(r.path, `x${r.pages}`, r.example);
if (rows.length) process.exitCode = 1;
