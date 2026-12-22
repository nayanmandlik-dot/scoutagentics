'use client';

import { useId, useState, type FormEvent } from 'react';
import { newsletter as copy } from './footer-data';

// Same HubSpot form, validation and messages as the live site's footer newsletter.
const ENDPOINT = 'https://api.hsforms.com/submissions/v3/integration/submit/46858200/d103b47c-2af3-4df1-82b3-ede740358285';
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type Message = { text: string; type: '' | 'error' | 'success' };

export default function SiteNewsletterForm() {
  const id = useId();
  const [message, setMessage] = useState<Message>({ text: '', type: '' });
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get('email') ?? '').trim();
    if (!EMAIL_RE.test(email)) return setMessage({ text: copy.messages.invalidEmail, type: 'error' });
    if (data.get('consent') !== 'on') return setMessage({ text: copy.messages.consent, type: 'error' });

    setBusy(true);
    setMessage({ text: copy.messages.submitting, type: '' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: [{ name: 'email', value: email }], context: { pageUri: location.href, pageName: document.title } }),
      });
      if (res.ok) {
        setMessage({ text: copy.messages.success, type: 'success' });
        form.reset();
      } else {
        console.error('HubSpot submit failed:', await res.json().catch(() => null));
        setMessage({ text: copy.messages.failed, type: 'error' });
      }
    } catch (error) {
      console.error('HubSpot submit error:', error);
      setMessage({ text: copy.messages.network, type: 'error' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="sf-form" noValidate onSubmit={onSubmit}>
      <div className="sf-form-row">
        <label className="sf-input-wrap" htmlFor={`${id}-email`}>
          <span className="sf-sr-only">{copy.emailLabel}</span>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            className="sf-input"
            placeholder={copy.placeholder}
            autoComplete="email"
            required
            aria-invalid={message.type === 'error' && message.text === copy.messages.invalidEmail ? true : undefined}
            aria-describedby={`${id}-msg`}
          />
        </label>
        <button type="submit" className="sf-button" disabled={busy}>
          {copy.submit}
        </button>
      </div>
      <label className="sf-consent" htmlFor={`${id}-consent`}>
        <input id={`${id}-consent`} name="consent" type="checkbox" required />
        <span>{copy.consent}<span className="sf-required" aria-hidden="true">*</span></span>
      </label>
      <p id={`${id}-msg`} className={`sf-msg${message.type ? ` sf-msg-${message.type}` : ''}`} role="status" aria-live="polite">
        {message.text}
      </p>
    </form>
  );
}
