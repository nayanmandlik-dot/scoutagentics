'use client';

import { useEffect } from 'react';
import { openBooking } from '../ds/booking';

/** Makes the stored article HTML interactive: FAQ items, booking buttons and the contents list. */
export default function ArticleBehaviour() {
  useEffect(() => {
    const article = document.querySelector<HTMLElement>('.b-article');
    if (!article) return;
    const items = [...article.querySelectorAll<HTMLElement>('.accordion-item')];
    const set = (item: HTMLElement, open: boolean) => {
      item.dataset.open = String(open);
      item.querySelector('.accordion-header')?.setAttribute('aria-expanded', String(open));
    };
    items.forEach((item, i) => {
      const head = item.querySelector<HTMLElement>('.accordion-header');
      item.querySelector<HTMLElement>('.accordion-content')?.style.removeProperty('display');
      head?.setAttribute('role', 'button');
      head?.setAttribute('tabindex', '0');
      set(item, i === 0);
    });
    const toggle = (head: Element) => {
      const item = head.closest<HTMLElement>('.accordion-item')!;
      const open = item.dataset.open !== 'true';
      items.forEach((other) => set(other, other === item && open));
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const head = target.closest('.accordion-header');
      if (head) toggle(head);
      const booking = target.closest('[data-booking]');
      if (booking) { e.preventDefault(); openBooking(); }
    };
    const onKey = (e: KeyboardEvent) => {
      const head = (e.target as Element).closest('.accordion-header');
      if (head && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(head); }
    };
    article.addEventListener('click', onClick);
    article.addEventListener('keydown', onKey);

    // Highlight the section being read.
    const links = new Map([...document.querySelectorAll<HTMLAnchorElement>('.b-toc a')].map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const marks = [...links.keys()].map((id) => document.getElementById(id)).filter((el) => el !== null);
    const spy = () => {
      let current = marks[0];
      for (const m of marks) if (m.getBoundingClientRect().top < 160) current = m;
      links.forEach((a, id) => a.toggleAttribute('data-current', id === current?.id));
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    return () => { article.removeEventListener('click', onClick); article.removeEventListener('keydown', onKey); window.removeEventListener('scroll', spy); };
  }, []);
  return null;
}
