'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { BookButton } from './CtaButtons';
import { Use } from './icons';

type Props = {
  /** Class prefix of the page's stylesheet: mc (Mission Control, Agent Studio) or rl (RecodeIT). */
  p: 'mc' | 'rl';
  /** Where the logo leads: the top of the page. */
  brandHref: string;
  links: { href: string; label: string }[];
  /** The header's one action, which opens the booking popup. */
  cta: { label: string; event: string; attr: `data-${string}` };
};

const LOGO = '/Images/Scout-footer.webp';

/**
 * Fixed header with in-page links and the booking button, plus the mobile offcanvas menu: opened by the
 * burger, closed by its close button, the backdrop, Escape or following any link or button in it.
 * While open, page scroll is locked with the stylesheet's <p>-no-scroll class on <html>.
 */
export default function LuHeader({ p, brandHref, links, cta }: Props) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    document.documentElement.classList.toggle(`${p}-no-scroll`, open);
    if (open) panel.current?.focus();
    else if (wasOpen.current) burger.current?.focus(); // Back to the burger, not on first render
    wasOpen.current = open;
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, p]);

  // Never leave the scroll lock behind when the page goes away.
  useEffect(() => () => document.documentElement.classList.remove(`${p}-no-scroll`), [p]);

  const closeOnLink = (e: MouseEvent) => {
    if ((e.target as Element).closest(`a, .${p}-btn`)) setOpen(false);
  };

  return (
    <>
      <header className={`${p}-header`}>
        <div className={`container lu-container ${p}-wrap`}>
          <div className={`${p}-header-bar`}>
            <a className={`${p}-brand`} href={brandHref} aria-label="Scout - back to top">
              <img className={`${p}-logo`} src={LOGO} alt="Scout" width={378} height={125} />
            </a>
            <nav className={`${p}-nav`} aria-label="Main navigation">
              {links.map((l) => <a key={l.href} className={`${p}-nav-link`} href={l.href}>{l.label}</a>)}
            </nav>
            <BookButton className={`${p}-btn ${p}-btn-sm`} event={cta.event} attr={cta.attr} where="header">
              {cta.label} <Use id={`${p}-i-arrow`} />
            </BookButton>
            <button
              type="button"
              ref={burger}
              className={`${p}-burger`}
              id={`${p}-burger`}
              aria-label="Open navigation menu"
              aria-controls={`${p}-offcanvas`}
              aria-expanded={open}
              onClick={() => setOpen(true)}
            />
          </div>
        </div>
      </header>

      <div className={`${p}-offcanvas-backdrop`} id={`${p}-offcanvas-backdrop`} hidden={!open} onClick={() => setOpen(false)} />
      <aside
        ref={panel}
        className={`${p}-offcanvas${open ? ' is-open' : ''}`}
        id={`${p}-offcanvas`}
        tabIndex={-1}
        aria-label="Navigation menu"
        aria-hidden={!open}
        onClick={closeOnLink}
      >
        <div className={`${p}-offcanvas-head`}>
          <a href={brandHref} aria-label="Scout - back to top">
            <img className={`${p}-logo`} src={LOGO} alt="Scout" width={378} height={125} />
          </a>
          <button type="button" className={`${p}-offcanvas-close`} id={`${p}-offcanvas-close`} aria-label="Close navigation menu" onClick={() => setOpen(false)} />
        </div>
        <nav className={`${p}-offcanvas-body d-flex flex-column`} aria-label="Mobile navigation">
          {links.map((l) => <a key={l.href} className={`${p}-offcanvas-link`} href={l.href}>{l.label}</a>)}
          <BookButton className={`${p}-btn ${p}-btn-block`} event={cta.event} attr={cta.attr} where="offcanvas">
            {cta.label} <Use id={`${p}-i-arrow`} />
          </BookButton>
        </nav>
      </aside>
    </>
  );
}
