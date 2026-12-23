import fs from 'node:fs';
import path from 'node:path';

// Next.js does not match URLs containing %20 against folders with spaces, so those pages are
// served through a space-free alias in app/(site)/dev-alias. proxy.ts hides the aliases themselves.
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
export default function config() {
  return {
    images: {
      // Plain <img> tags with WordPress's own resized copies (srcset), so no optimiser is needed.
      unoptimized: true,
      // Blog images and author pictures, should next/image be used for them.
      remotePatterns: [
        { protocol: 'https', hostname: 'www.scoutagentics.com', pathname: '/blog/wp-content/**' },
        { protocol: 'https', hostname: 'secure.gravatar.com' },
      ],
    },
    devIndicators: false,
    agentRules: false,
    turbopack: { root: import.meta.dirname },
    // Keep /blog/<slug>/ as it is on the live site.
    skipTrailingSlashRedirect: true,
    // The site 404 for URLs no page matches (app/global-not-found.tsx); the site and blog have separate root layouts.
    experimental: { globalNotFound: true },
    // A Node.js server (`next start`, or a host such as Vercel): the blog is rendered from WordPress and
    // refreshed without a deploy. /index.html and URLs with spaces are served through aliases. These run
    // before the page lookup, which in production would otherwise claim a spaced URL and fail to render it.
    rewrites: async () => ({ beforeFiles: [{ source: '/index.html', destination: '/' }, ...spacedPages()] }),
  };
}
