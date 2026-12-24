import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import type { Post } from '@/lib/blog';
import './card-picture.css';

/** Pictures in posts end in their size, e.g. "-390x220.jpg". */
const SIZE = /-\d+x\d+(?=\.\w+$)/;

/** The whole version of the card picture (the small ones are cropped): the article's first picture when it is the same one, else the original upload, else its 1024px copy. */
function picture(post: Post) {
  const small = post.card.img.src;
  const full = small.replace(SIZE, '');
  const first = post.contentHtml.match(/<img[^>]*?\ssrc="([^"]+)"/)?.[1].replace(/^https?:\/\/[^/]+(?=\/blog\/)/, '');
  const large = first && SIZE.test(first) && first.replace(SIZE, '') === full ? first : full;
  if (existsSync(`public${large}`)) return large;
  const { dir, name, ext } = path.posix.parse(full);
  const copy = readdirSync(`public${dir}`).find((f) => f.startsWith(`${name}-1024x`) && f.endsWith(ext));
  return copy ? `${dir}/${copy}` : small;
}

/** The picture on every blog card: always whole, in one shape of frame. Most pictures have that shape; beside a squarer one its own edges run on (a soft mirror copy on each side). */
export default function CardPicture({ post, className, eager = false }: { post: Post; className: string; eager?: boolean }) {
  const src = picture(post);
  const loading = eager ? undefined : 'lazy';
  return (
    <span className={`${className} whole-pic`}>
      <img src={src} alt="" loading={loading} decoding="async" />
      <img src={src} alt={post.card.img.alt ?? ''} loading={loading} decoding="async" />
      <img src={src} alt="" loading={loading} decoding="async" />
    </span>
  );
}
