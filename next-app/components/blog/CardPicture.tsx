import type { WpImage } from '@/lib/wordpress';
import './card-picture.css';

/**
 * The picture on every blog card: always whole, in one shape of frame. Most pictures have that shape; beside a squarer one
 * its own edges run on (a soft mirror copy on each side). Uses the original upload: some of WordPress's smaller copies are cropped.
 */
export default function CardPicture({ image, className, eager = false }: { image?: WpImage; className: string; eager?: boolean }) {
  if (!image) return <span className={className} />;
  const loading = eager ? undefined : 'lazy';
  return (
    <span className={`${className} whole-pic`}>
      <img src={image.src} alt="" loading={loading} decoding="async" />
      <img src={image.src} alt={image.alt} loading={loading} fetchPriority={eager ? 'high' : undefined} decoding="async" />
      <img src={image.src} alt="" loading={loading} decoding="async" />
    </span>
  );
}
