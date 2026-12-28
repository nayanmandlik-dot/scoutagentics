'use client';

import { useEffect, useId, useRef } from 'react';

type Props = {
  portalId: string;
  formId: string;
  region?: string;
  target?: string;
  cssRequired?: string;
  /** Round the submit button, as on the rest of the site. The /lu/ pages that keep HubSpot's own button pass false. */
  roundButtons?: boolean;
  /** Called with the form element once HubSpot has drawn it. */
  onFormReady?: (form: HTMLFormElement) => void;
  onFormSubmitted?: () => void;
};

declare global {
  interface Window { hbspt?: { forms: { create: (options: Record<string, unknown>) => void } } }
}

/** HubSpot draws most forms in its own frame, which the site's CSS cannot reach. */
const BUTTON_CSS = '.hs-button { border-radius: 50px !important; }';

type Ready = HTMLFormElement | ArrayLike<HTMLFormElement>;

/** HubSpot passes the form itself, or a jQuery object when the page has jQuery. */
const formOf = (ready: Ready): HTMLFormElement | undefined => ('ownerDocument' in ready ? ready : ready[0]);

function roundButton(form: HTMLFormElement | undefined) {
  const doc = form?.ownerDocument;
  if (!doc || doc === document) return;
  const style = doc.createElement('style');
  style.textContent = BUTTON_CSS;
  doc.head.appendChild(style);
}

const EMBED = '//js.hsforms.net/forms/embed/v2.js';
let embed: Promise<void> | null = null;

function loadEmbed() {
  embed ??= new Promise<void>((resolve, reject) => {
    if (window.hbspt) return resolve();
    const el = document.createElement('script');
    el.src = EMBED;
    el.charset = 'utf-8';
    el.onload = () => resolve();
    el.onerror = () => reject(new Error('HubSpot embed failed to load'));
    document.body.appendChild(el);
  });
  return embed;
}

/** Embedded HubSpot form. Fields, validation, messages and submission are HubSpot's. */
export default function HubSpotForm({ target, roundButtons = true, onFormReady, onFormSubmitted, ...options }: Props) {
  const id = `hsf-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`;
  const created = useRef(false);

  useEffect(() => {
    if (created.current) return;
    created.current = true;
    const ready = (r: Ready) => {
      const form = formOf(r);
      if (roundButtons) roundButton(form);
      if (form) onFormReady?.(form);
    };
    loadEmbed()
      .then(() => window.hbspt?.forms.create({
        ...options,
        target: target ?? `#${id}`,
        onFormReady: ready,
        ...(onFormSubmitted && { onFormSubmitted }),
      }))
      .catch((error) => console.error(error));
  });

  return target ? null : <div id={id} style={{ display: 'contents' }} />;
}
