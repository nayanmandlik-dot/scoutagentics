import type { ReactNode } from 'react';

export type Pillar = { title: string; Art: () => ReactNode; items: [string, string][] };

/** Capability cards of the campaign pages: the heading stays in view while the cards pass (agent-studio/fix-story.css). */
export default function Pillars({ id, titleId, title, lead, pillars }: { id: string; titleId: string; title: ReactNode; lead: string; pillars: Pillar[] }) {
  return (
    <section className="ags-fix ags-story" id={id} aria-labelledby={titleId}>
      <div className="container">
        <div className="ags-fix-header">
          <h2 className="ags-fix-heading" id={titleId}>{title}</h2>
          <p className="ags-fix-intro">{lead}</p>
        </div>
        <div className="ags-fix-list">
          {pillars.map(({ title: name, Art, items }) => (
            <article key={name} className="ags-fix-card mc-pillar" data-reveal="">
              <div className="ags-fix-visual aw-art"><Art /></div>
              <h3 className="ags-fix-title">{name}</h3>
              <dl>{items.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
