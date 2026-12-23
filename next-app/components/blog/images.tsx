import type { WpImage } from '@/lib/wordpress';

/** A WordPress image with its resized copies, so the browser picks the smallest one that fits. */
export function img(image: WpImage, { sizes, eager = false }: { sizes?: string; eager?: boolean } = {}) {
  return (
    <img
      src={image.src} srcSet={image.srcset} sizes={image.srcset ? sizes : undefined} alt={image.alt}
      width={image.width} height={image.height}
      loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async"
    />
  );
}
