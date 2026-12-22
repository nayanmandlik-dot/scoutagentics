import type { Attrs } from '@/lib/blog';

/** An <img> from the attributes stored with the post. WordPress class names and hints are dropped. */
export function img(attrs: Attrs) {
  const { src, srcset, sizes, alt, width, height, loading } = attrs;
  return <img src={src} srcSet={srcset} sizes={sizes?.replace(/^auto,\s*/, '')} alt={alt ?? ''} width={width} height={height} loading={loading === 'lazy' ? 'lazy' : undefined} decoding="async" />;
}
