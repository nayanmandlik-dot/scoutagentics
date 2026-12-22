// Screenshot comparison, live snapshot vs built site, at four widths.
// Usage: node scripts/verify-visual.mjs [substring-filter] [--widths=390,1366]
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const SNAP = path.resolve('../migration/live-snapshot');
const OUT = path.resolve(process.env.VISUAL_NEXT_ROOT ?? 'out');
const SHOTS = path.resolve('../migration/screenshots');
const args = process.argv.slice(2);
const filter = args.find((a) => !a.startsWith('--')) ?? '';
const widths = (args.find((a) => a.startsWith('--widths='))?.slice(9) ?? '390,768,1366,1920').split(',').map(Number);
const report = JSON.parse(fs.readFileSync('../migration/crawl-report.json', 'utf8'));
const pages = Object.entries(report).filter(([p, r]) => r.status === 200 && r.type === 'text/html' && !r.final && p !== '/blog/feed/' && p !== '/index.html')
  .map(([p]) => decodeURIComponent(p))
  .filter((p) => !filter || (filter.startsWith('@') ? fs.readFileSync(filter.slice(1), 'utf8').split('\n').includes(p) : p.includes(filter)))
  .sort();

// Never send test traffic to analytics, ads or third-party forms.
const BLOCK = /googletagmanager|google-analytics|hotjar|licdn|linkedin\.com\/collect|doubleclick|hsforms|hubspot|hs-scripts|youtube|calendar\.(app\.)?google/;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp4': 'video/mp4' };
const cdn = new Map(); // cache CDN responses so both sides get identical bytes

async function handle(route, root) {
  const url = new URL(route.request().url());
  if (BLOCK.test(url.href)) return route.abort();
  if (/(^|\.)scoutagentics\.com$/.test(url.hostname) || url.hostname === 'site.test') {
    let p = decodeURIComponent(url.pathname);
    if (url.hostname === 'blog.scoutagentics.com') p = `/blog${p}`;
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(root, p);
    if (fs.existsSync(file) && fs.statSync(file).isFile())
      return route.fulfill({ path: file, contentType: TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream' });
    return route.fulfill({ status: 404, body: '' });
  }
  if (!cdn.has(url.href)) cdn.set(url.href, route.fetch().then(async (r) => ({ status: r.status(), headers: r.headers(), body: await r.body() })).catch(() => null));
  const hit = await cdn.get(url.href);
  return hit ? route.fulfill(hit) : route.abort();
}

const STILL = '*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important;caret-color:transparent!important}';

async function shoot(browser, root, pathname, width) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await context.route('**/*', (route) => handle(route, root).catch(() => {}));
  // Autoplay (carousels, sliders, rotating text) runs on setInterval relative to page load, which
  // differs between the builds. Disabling it on both sides keeps every carousel on its first slide.
  await context.addInitScript(() => { window.setInterval = () => 0; });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.clock.install({ time: new Date('2026-12-14T12:00:00Z') });
  await page.goto(`http://site.test${encodeURI(pathname)}`, { waitUntil: 'load', timeout: 60000 });
  await page.clock.runFor(2000);
  await page.addStyleTag({ content: STILL });
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; });
    await Promise.race([
      Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))),
      new Promise((r) => { const c = new MessageChannel(); let n = 0; c.port1.onmessage = () => (++n > 3000 ? r() : c.port2.postMessage(0)); c.port2.postMessage(0); }),
    ]);
    await document.fonts.ready;
  });
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page.clock.runFor(1500);
  // Autoplaying carousels advance relative to page load, which differs between the two builds.
  await page.evaluate(() => document.querySelectorAll('.carousel').forEach((c) => {
    c.querySelectorAll('.carousel-item').forEach((item, i) => {
      item.classList.remove('carousel-item-start', 'carousel-item-end', 'carousel-item-next', 'carousel-item-prev');
      item.classList.toggle('active', i === 0);
    });
    c.querySelectorAll('[data-bs-slide-to]').forEach((dot, i) => {
      dot.classList.toggle('active', i === 0);
      if (i === 0) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
    });
  }));
  const png = PNG.sync.read(await page.screenshot({ fullPage: true, timeout: 60000 }));
  await context.close();
  return { png, errors };
}

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const jobs = pages.flatMap((p) => widths.map((w) => ({ p, w })));
const results = [];
fs.mkdirSync(SHOTS, { recursive: true });
let done = 0;
async function worker() {
  for (let job; (job = jobs.shift());) {
    const { p, w } = job;
    try {
      const live = await shoot(browser, SNAP, p, w);
      const next = await shoot(browser, OUT, p, w);
      const width = Math.min(live.png.width, next.png.width);
      const height = Math.min(live.png.height, next.png.height);
      const crop = (png) => { const c = new PNG({ width, height }); PNG.bitblt(png, c, 0, 0, width, height, 0, 0); return c; };
      const diff = new PNG({ width, height });
      const changed = pixelmatch(crop(live.png).data, crop(next.png).data, diff.data, width, height, { threshold: 0.1 });
      const result = { page: p, width: w, percent: +(100 * changed / (width * height)).toFixed(3), heightLive: live.png.height, heightNext: next.png.height, newErrors: next.errors.filter((e) => !live.errors.includes(e)).slice(0, 3) };
      results.push(result);
      if (result.percent > 0.1 || result.heightLive !== result.heightNext) {
        const name = `${p.replace(/[^a-z0-9]+/gi, '_')}_${w}`;
        for (const [suffix, png] of [['live', live.png], ['next', next.png], ['diff', diff]]) fs.writeFileSync(`${SHOTS}/${name}.${suffix}.png`, PNG.sync.write(png));
      }
    } catch (error) {
      results.push({ page: p, width: w, error: error.message.split('\n')[0] });
    }
    if (++done % 50 === 0) { console.log(`${done} compared`); fs.writeFileSync('../migration/visual-diff.json', JSON.stringify(results, null, 1)); }
  }
}
await Promise.all(Array.from({ length: 5 }, worker));
await browser.close();
results.sort((a, b) => (b.percent ?? 100) - (a.percent ?? 100));
fs.writeFileSync(filter ? '../migration/visual-diff-filtered.json' : '../migration/visual-diff.json', JSON.stringify(results, null, 1));
const bad = results.filter((r) => r.error || r.percent > 0.1 || r.heightLive !== r.heightNext);
console.log(`compared ${results.length}; matching ${results.length - bad.length}; differing ${bad.length}; pages with new console errors ${results.filter((r) => r.newErrors?.length).length}`);
for (const r of bad.slice(0, 25)) console.log(JSON.stringify(r).slice(0, 300));
