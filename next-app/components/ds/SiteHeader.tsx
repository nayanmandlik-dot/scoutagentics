'use client';

import { useEffect, useRef, useState } from 'react';
import { menus, PORTAL_URL, type Menu, type MenuAction } from '../../data/navigation';
import { openBooking } from './booking';
import Icon from './Icon';

function Action({ action, onPick }: { action: MenuAction; onPick: () => void }) {
  const body = <>{action.label}<Icon name="arrow" /></>;
  return 'demo' in action
    ? <button type="button" className="sc-link" onClick={() => { onPick(); openBooking(); }}>{body}</button>
    : <a className="sc-link" href={action.href} onClick={onPick}>{body}</a>;
}

function Panel({ menu, onPick }: { menu: Menu; onPick: () => void }) {
  return (
    <div className="sc-mega-in">
      <div className="sc-mega-side">
        <p className="sc-mega-title">{menu.title}</p>
        <p>{menu.intro}</p>
        {menu.badge && <p className="sc-mega-badge">{menu.badge}</p>}
        {menu.notes && <dl className="sc-mega-notes">{menu.notes.map((n) => <div key={n.label}><dt>{n.label}</dt><dd>{n.text}</dd></div>)}</dl>}
        {menu.stats && <dl className="sc-mega-stats">{menu.stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>}
        <div className="sc-mega-actions">{menu.actions.map((a) => <Action key={a.label} action={a} onPick={onPick} />)}</div>
      </div>
      <div className="sc-mega-main">
        <p className="sc-mega-heading">{menu.heading}</p>
        <ul>
          {menu.items.map((item) => (
            <li key={item.label}>
              <a href={item.href}>
                <span className="sc-chip"><Icon name={item.icon} /></span>
                <span><strong>{item.label}</strong>{item.tag && <em>{item.tag}</em>}<span>{item.text}</span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const timer = useRef(0);
  const close = () => setOpen(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      header.current?.querySelector<HTMLElement>('.sc-nav [aria-expanded="true"]')?.focus();
      setOpen(null);
    };
    const onDown = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [open]);

  // Mouse only: a short delay so crossing the bar, or the gap to the panel, does not flicker.
  const hover = (label: string | null) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(label), label ? 90 : 220);
  };
  const closeSheet = () => sheet.current?.close();

  return (
    <header ref={header} className="sc-header" data-scrolled={scrolled} data-open={open !== null} onPointerLeave={hover(null)} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <div className="sc-bar">
        <a href="/" className="sc-logo" aria-label="Scout - Go to homepage"><img src="/Images/Scout-footer.webp" alt="Scout" width={120} height={40} /></a>
        <nav className="sc-nav" aria-label="Main navigation">
          <ul>
            {menus.map((menu) => (
              <li key={menu.label}>
                <button type="button" aria-expanded={open === menu.label} aria-controls={`menu-${menu.label}`} onPointerEnter={hover(menu.label)}
                  onClick={() => { window.clearTimeout(timer.current); setOpen(open === menu.label ? null : menu.label); }}>
                  {menu.label}<Icon name="chevron" />
                </button>
                <div id={`menu-${menu.label}`} className="sc-mega" data-open={open === menu.label} onPointerEnter={hover(menu.label)}><Panel menu={menu} onPick={close} /></div>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sc-bar-end">
          <a href={PORTAL_URL} className="sc-btn sc-btn-text" target="_blank" rel="noopener" title="Access your Scout Portal account">Login</a>
          <button type="button" className="sc-btn sc-btn-primary sc-btn-sm" title="Book a 30-min Call" onClick={openBooking}>Book a Demo</button>
          <button type="button" className="sc-icon-btn sc-burger" aria-label="Open navigation menu" onClick={() => sheet.current?.showModal()}><Icon name="menu" /></button>
        </div>
      </div>

      <dialog ref={sheet} className="sc-sheet" aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) closeSheet(); }}>
        <div className="sc-sheet-in">
          <div className="sc-sheet-top">
            <a href="/" aria-label="Scout - Go to homepage"><img src="/Images/Scout-footer.webp" alt="Scout" width={120} height={40} /></a>
            <button type="button" className="sc-icon-btn" aria-label="Close menu" onClick={closeSheet}><Icon name="close" /></button>
          </div>
          <nav aria-label="Mobile navigation">
            {menus.map((menu) => (
              <details key={menu.label} name="mobile-menu">
                <summary>{menu.label}<Icon name="chevron" /></summary>
                <ul>
                  {menu.items.map((item) => <li key={item.label}><a href={item.href}><span className="sc-chip"><Icon name={item.icon} /></span>{item.label}</a></li>)}
                  {menu.actions.map((a) => <li key={a.label}><Action action={a} onPick={closeSheet} /></li>)}
                </ul>
              </details>
            ))}
          </nav>
          <div className="sc-sheet-end">
            <button type="button" className="sc-btn sc-btn-primary" onClick={() => { closeSheet(); openBooking(); }}>Book a Demo</button>
            <a href={PORTAL_URL} className="sc-btn sc-btn-quiet" target="_blank" rel="noopener">Login</a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
