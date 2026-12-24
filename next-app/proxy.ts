import { type NextRequest, NextResponse } from 'next/server';

/**
 * Two folders in app/(site) are not ordinary pages:
 *  - dev-alias/<Name>_Case-study.html: space-free copies of pages whose URLs contain spaces, served through the
 *    rewrites in next.config.mjs. These must stay reachable.
 *  - design-previews/: design options, for the dev server only. On the live site they get the 404 page.
 */
export function proxy(request: NextRequest) {
  const alias = /^\/dev-alias\/[^/]+\.html$/.test(request.nextUrl.pathname);
  if (alias || process.env.NODE_ENV !== 'production') return NextResponse.next();
  return NextResponse.rewrite(new URL('/__not-found__', request.url));
}

export const config = { matcher: ['/dev-alias', '/dev-alias/:path*', '/design-previews', '/design-previews/:path*'] };
