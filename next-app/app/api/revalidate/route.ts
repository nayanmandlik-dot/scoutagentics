import { timingSafeEqual } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { WP_TAG } from '@/lib/wordpress';

/**
 * Called by WordPress (wordpress/scout-revalidate.php) when a post, category, tag or author changes.
 * Expires every cached WordPress response, so the next visit to any blog page fetches fresh content.
 *
 *   POST /api/revalidate   header  x-revalidate-secret: <REVALIDATE_SECRET>
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return Response.json({ revalidated: false, message: 'REVALIDATE_SECRET is not set' }, { status: 500 });

  const given = request.headers.get('x-revalidate-secret') ?? new URL(request.url).searchParams.get('secret') ?? '';
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return Response.json({ revalidated: false, message: 'Invalid secret' }, { status: 401 });

  // expire: 0 drops the cached data now, rather than serving it once more while it refreshes.
  revalidateTag(WP_TAG, { expire: 0 });
  revalidatePath('/blog', 'layout');
  return Response.json({ revalidated: true, now: Date.now() });
}
