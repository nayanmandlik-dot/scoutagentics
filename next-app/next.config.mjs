import fs from 'node:fs';
import path from 'node:path';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

// The dev server does not match URLs containing %20 against folders with spaces,
// so serve those pages through a space-free alias. Static builds need none of this.
function spacedPages() {
  const found = [];
  const walk = (dir, rel) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      const next = /^\(.*\)$/.test(e.name) ? rel : `${rel}/${e.name}`;
      if (e.name.includes(' ') && fs.existsSync(path.join(dir, e.name, 'page.tsx'))) found.push(next);
      walk(path.join(dir, e.name), next);
    }
  };
  const root = path.join(import.meta.dirname, 'app/(site)');
  if (!fs.existsSync(root)) {
    // Start anyway, but say so: without this folder every page except the blog is missing.
    console.warn(`[next.config] ${root} is missing. The website pages will return 404 until it is restored.`);
    return [];
  }
  walk(root, '');
  return found.map((url) => ({ source: encodeURI(url), destination: `/dev-alias${url.replace(/ /g, '_')}` }));
}

/** @returns {import('next').NextConfig} */
export default function config(phase) {
  const dev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    images: { unoptimized: true },
    devIndicators: false,
    agentRules: false,
    turbopack: { root: import.meta.dirname },
    // Keep /blog/<slug>/ as it is on the live site.
    skipTrailingSlashRedirect: true,
    // `npm run build` writes a static site. The dev server only adds the /index.html alias.
    ...(dev
      ? { rewrites: async () => [{ source: '/index.html', destination: '/' }, ...spacedPages()] }
      : { output: 'export' }),
  };
}
