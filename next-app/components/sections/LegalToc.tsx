'use client';

import { useEffect, useRef, useState } from 'react';

export type TocItem = { id: string; label: string; items?: { id: string; label: string }[] };

/** "On this page": stays beside the text on wide screens and folds into a button on smaller ones. Marks the section being read. */
export default function LegalToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(items[0]?.id);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const targets = items.flatMap((i) => [i.id, ...(i.items ?? []).map((s) => s.id)])
      .map((id) => document.getElementById(id)).filter((el) => el !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atEnd ? targets.at(-1) : targets.findLast((el) => el.getBoundingClientRect().top <= line);
      setActive((current ?? targets[0])?.id);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  // A long list scrolls by itself; keep the marked entry in view without moving the page.
  useEffect(() => {
    const box = list.current;
    const link = box?.querySelector<HTMLElement>('[aria-current]');
    if (!box || !link || box.scrollHeight <= box.clientHeight) return;
    const top = link.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (top < 40 || top > box.clientHeight - 60) box.scrollTop += top - box.clientHeight / 2;
  }, [active]);

  const link = (id: string, label: string) => (
    <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
  );

  return (
    <nav className="ldoc-toc" aria-labelledby="ldoc-toc-title" data-open={open}>
      <p className="ldoc-toc-label" id="ldoc-toc-title">On this page</p>
      <button type="button" className="ldoc-toc-button" aria-expanded={open} aria-controls="ldoc-toc-items" onClick={() => setOpen(!open)}>
        On this page
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <ol className="ldoc-toc-items" id="ldoc-toc-items" ref={list}>
        {items.map((item) => (
          <li key={item.id}>
            {link(item.id, item.label)}
            {item.items && <ol>{item.items.map((sub) => <li key={sub.id}>{link(sub.id, sub.label)}</li>)}</ol>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
