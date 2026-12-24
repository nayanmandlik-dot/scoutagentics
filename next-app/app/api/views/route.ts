import { WP_ROOT } from '@/lib/wordpress';

/** Search engines, link previews and test browsers are not readers. */
const ROBOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|monitor/i;

/**
 * Adds one read to a post's view counter in WordPress (the Scout plugin's scout/v1/views route). The
 * shared secret stays on the server, so only this site can change the counter. Answers 204 either way
 * when there is nothing for the reader to act on.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || ROBOT.test(request.headers.get('user-agent') ?? '')) return new Response(null, { status: 204 });

  const { id } = (await request.json().catch(() => ({}))) as { id?: unknown };
  if (typeof id !== 'number' || !Number.isInteger(id) || id <= 0) return Response.json({ error: 'A post id is required' }, { status: 400 });

  const res = await fetch(`${WP_ROOT}/scout/v1/views/${id}`, {
    method: 'POST',
    headers: { 'x-scout-secret': secret, 'User-Agent': 'scout-site' },
    cache: 'no-store',
  }).catch(() => null);
  return new Response(null, { status: res?.ok ? 204 : 502 });
}
