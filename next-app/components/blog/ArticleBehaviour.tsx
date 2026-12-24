'use client';

import '../ds/network-dots.css';
import { useEffect } from 'react';
import { openBooking } from '../ds/booking';
import { networkDots } from '../ds/network-dots';

/** Makes the stored article HTML interactive: FAQ items, booking buttons, and the contents list (jumping and highlighting). */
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
    // The hook banners inside the article get the same moving dots as the ones on the pages.
    const stopDots = [...article.querySelectorAll<HTMLElement>('.network-section')].map((banner) => {
      const canvas = document.createElement('canvas');
      canvas.className = 'net-dots';
      canvas.setAttribute('aria-hidden', 'true');
      banner.prepend(canvas);
      const stop = networkDots(canvas);
      return () => { stop(); canvas.remove(); };
    });
    article.addEventListener('click', onClick);
    article.addEventListener('keydown', onKey);

    // Contents list: a click scrolls to that section and marks it current; scrolling marks the section being read.
    // OFFSET keeps headings clear of the fixed navbar (CSS gives the same gap to plain #links: scroll-padding-top
    // on html plus scroll-margin-top on the heading anchors).
    const OFFSET = 120;
    const list = document.querySelector<HTMLElement>('.b-toc ol');
    const links = new Map([...document.querySelectorAll<HTMLAnchorElement>('.b-toc a')].map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const marks = [...links.keys()].map((id) => document.getElementById(id)).filter((el) => el !== null);
    const heading = (el: HTMLElement) => el.closest<HTMLElement>('h1, h2, h3, h4, h5, h6') ?? el;
    // After a click the clicked section stays current until the reader scrolls on their own, so the last short
    // sections, which cannot reach the top of the window, still show as current when chosen.
    let chosen: string | null = null;

    const setCurrent = (id: string | undefined) => {
      links.forEach((a, key) => a.toggleAttribute('data-current', key === id));
      const a = id ? links.get(id) : undefined;
      if (!a || !list) return;
      // Keep the current entry visible inside the contents list without scrolling the page.
      const box = list.getBoundingClientRect(), row = a.getBoundingClientRect();
      if (row.top < box.top) list.scrollTop -= box.top - row.top + 8;
      else if (row.bottom > box.bottom) list.scrollTop += row.bottom - box.bottom + 8;
    };
    const spy = () => {
      if (chosen) return;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = marks[0];
      for (const m of marks) {
        const top = heading(m).getBoundingClientRect().top;
        if (top <= OFFSET + 12 || (atEnd && top < window.innerHeight * 0.5)) current = m;
      }
      setCurrent(current?.id);
    };
    const onTocClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('.b-toc a[href^="#"]');
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = decodeURIComponent(a.hash.slice(1));
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      chosen = id;
      setCurrent(id);
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: heading(target).getBoundingClientRect().top + window.scrollY - OFFSET, behavior: smooth ? 'smooth' : 'auto' });
      history.replaceState(history.state, '', `#${encodeURIComponent(id)}`);
    };
    // The reader taking over the scroll hands the highlight back to the scroll position.
    const release = () => { chosen = null; };
    const onKeyRelease = (e: KeyboardEvent) => { if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) release(); };
    // A press anywhere outside the contents list, the browser's scrollbar included.
    const onPointerRelease = (e: PointerEvent) => { if (!(e.target as Element | null)?.closest?.('.b-toc')) release(); };

    spy();
    window.addEventListener('scroll', spy, { passive: true });
    document.addEventListener('click', onTocClick);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchstart', release, { passive: true });
    window.addEventListener('keydown', onKeyRelease);
    window.addEventListener('pointerdown', onPointerRelease);
    return () => {
      stopDots.forEach((stop) => stop());
      article.removeEventListener('click', onClick);
      article.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', spy);
      document.removeEventListener('click', onTocClick);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('keydown', onKeyRelease);
      window.removeEventListener('pointerdown', onPointerRelease);
    };
  }, []);
  return null;
}
