import type { Seo as SeoData } from '@/lib/blog';

/** Title, meta, link and JSON-LD tags. React moves title/meta/link into <head>. */
export default function Seo({ seo }: { seo: SeoData }) {
  return (
    <>
      <title>{seo.title}</title>
      {seo.meta.map((m, i) => (
        <meta key={i} name={m.name} property={m.property} content={m.content} httpEquiv={m['http-equiv']} />
      ))}
      {seo.link.map((l, i) => (
        <link key={i} rel={l.rel} href={l.href} type={l.type} sizes={l.sizes} hrefLang={l.hreflang} />
      ))}
      {seo.jsonLd.map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
    </>
  );
}
