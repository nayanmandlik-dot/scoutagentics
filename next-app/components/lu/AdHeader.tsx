'use client';

import { useRef } from 'react';
import { BookDemoButton } from '../ds/BookDemo';
import Icon from '../ds/Icon';

const TRIAL = { type: 'button', title: 'Start your 30-Days Free Trial', 'data-bs-toggle': 'modal', 'data-bs-target': '#scrollableModal' } as const;

/** Header of the advert landing pages in the site's own bar: links within the page, the free trial and a demo. Goes inside a .sc element. */
export default function AdHeader({ links, trial = '30-Days Free Trial', demo = 'Book Scout Demo' }: { links: { href: string; label: string }[]; trial?: string; demo?: string }) {
  const sheet = useRef<HTMLDialogElement>(null);
  const close = () => sheet.current?.close();
  const logo = <img src="/Images/Scout-footer.webp" alt="Scout" width={120} height={40} />;
  return (
    <header className="sc-header adh">
      <div className="sc-bar">
        <a href="#" className="sc-logo" aria-label="Scout - back to top">{logo}</a>
        <nav className="sc-nav" aria-label="Main navigation">
          <ul>{links.map((l) => <li key={l.href}><a className="adh-link" href={l.href}>{l.label}</a></li>)}</ul>
        </nav>
        <div className="sc-bar-end">
          <button {...TRIAL} className="sc-btn sc-btn-quiet adh-trial">{trial}</button>
          <BookDemoButton type="button" className="sc-btn sc-btn-primary" title="Schedule a Demo">{demo}</BookDemoButton>
          <button type="button" className="sc-icon-btn sc-burger" aria-label="Open navigation menu" onClick={() => sheet.current?.showModal()}><Icon name="menu" /></button>
        </div>
      </div>
      <dialog ref={sheet} className="sc-sheet" aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div className="sc-sheet-in">
          <div className="sc-sheet-top">
            {logo}
            <button type="button" className="sc-icon-btn" aria-label="Close menu" onClick={close}><Icon name="close" /></button>
          </div>
          <nav aria-label="Mobile navigation">
            <ul>{links.map((l) => <li key={l.href}><a href={l.href} onClick={close}>{l.label}</a></li>)}</ul>
          </nav>
          <div className="sc-sheet-end">
            <BookDemoButton type="button" className="sc-btn sc-btn-primary" onClickCapture={close}>{demo}</BookDemoButton>
            <button {...TRIAL} className="sc-btn sc-btn-quiet" onClickCapture={close}>{trial}</button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
