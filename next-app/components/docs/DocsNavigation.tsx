'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

type Docs = { section: string; group: number | null; show: (section: string) => void; toggle: (group: number, firstSection: string) => void };

const DocsContext = createContext<Docs | null>(null);

function useDocs() {
  const docs = useContext(DocsContext);
  if (!docs) throw new Error('Docs components must be inside <DocsProvider>');
  return docs;
}

const HEADER_SPACE = 80;

/** Remembers which documentation section and menu group are open. */
export function DocsProvider({ initial, children }: { initial: string; children: ReactNode }) {
  const [section, setSection] = useState(initial);
  const [group, setGroup] = useState<number | null>(0);

  const show = (next: string) => {
    setSection(next);
    const container = document.querySelector<HTMLElement>('.doc-container');
    if (container) window.scrollTo({ top: container.offsetTop - HEADER_SPACE, behavior: 'smooth' });
  };
  const toggle = (next: number, firstSection: string) => {
    if (next === group) return setGroup(null);
    setGroup(next);
    show(firstSection);
  };

  return <DocsContext.Provider value={{ section, group, show, toggle }}>{children}</DocsContext.Provider>;
}

type Group = { icon: string; title: string; links: { id: string; label: string }[] };

/** Sidebar menu: one group open at a time. Opening a group shows its first section. */
export function DocsMenu({ groups }: { groups: Group[] }) {
  const { section, group, show, toggle } = useDocs();
  return (
    <div className="doc-sidebar-nav">
      {groups.map(({ icon, title, links }, i) => {
        const open = i === group;
        const expanded = open ? ' expanded' : '';
        return (
          <div key={title} className={`nav-section${expanded}`}>
            <div className={`nav-section-title${expanded}`} onClick={() => toggle(i, links[0].id)}>
              <span><i className={icon}></i> {title}</span>{' '}
              <i className={`fas ${open ? 'fa-chevron-down' : 'fa-chevron-right'} chevron-icon`} aria-hidden="true"></i>
            </div>
            <ul className="nav-items">
              {links.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className={id === section ? 'active' : undefined} onClick={(e) => { e.preventDefault(); show(id); }}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/** One documentation section; only the chosen one is visible. */
export function DocsSection({ id, children }: { id: string; children: ReactNode }) {
  const { section } = useDocs();
  return <div className={id === section ? 'doc-content-section active' : 'doc-content-section'} id={id}>{children}</div>;
}

/** Link in the text to another documentation section. */
export function DocsLink({ to, children }: { to: string; children: ReactNode }) {
  const { show } = useDocs();
  return <a href={`#${to}`} onClick={() => show(to)}>{children}</a>;
}
