'use client';

import { useState, type FormEvent } from 'react';

const ENDPOINT = 'https://api.hsforms.com/submissions/v3/integration/submit/46858200/e0e3d811-7d5b-471a-a841-94695e88184f';
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type Message = { text: string; type?: 'error' | 'success' };

/** Demo request form on the Promise Theory page. Sends straight to HubSpot. */
export default function DemoRequestForm() {
  const [message, setMessage] = useState<Message>({ text: '' });
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    if (!value('firstname')) return setMessage({ text: 'Please enter your full name.', type: 'error' });
    if (!EMAIL.test(value('email'))) return setMessage({ text: 'Please enter a valid work email.', type: 'error' });

    const fields = ['firstname', 'email', 'company', 'jobtitle'].map((name) => ({ name, value: value(name) })).filter((field) => field.value);
    setSending(true);
    setMessage({ text: 'Submitting…' });
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields, context: { pageUri: location.href, pageName: document.title } }),
      });
      if (res.ok) {
        setMessage({ text: 'Thanks! We’ll be in touch shortly.', type: 'success' });
        form.reset();
      } else {
        console.error('HubSpot submit failed:', await res.json().catch(() => null));
        setMessage({ text: 'Something went wrong. Please try again.', type: 'error' });
      }
    } catch (error) {
      console.error('HubSpot submit error:', error);
      setMessage({ text: 'Network error. Please try again.', type: 'error' });
    } finally {
      setSending(false);
    }
  }

  return (
    <form id="demoForm" className="demo-form" noValidate onSubmit={submit}>
      <div className="demo-field"><input type="text" id="demoName" name="firstname" className="demo-input" placeholder="Full Name*" required aria-label="Full Name" /></div>
      <div className="demo-field"><input type="email" id="demoEmail" name="email" className="demo-input" placeholder="Work Email*" required aria-label="Work Email" /></div>
      <div className="demo-field"><input type="text" id="demoCompany" name="company" className="demo-input" placeholder="Company Name" aria-label="Company Name" /></div>
      <div className="demo-field"><input type="text" id="demoRole" name="jobtitle" className="demo-input" placeholder="Job Role" aria-label="Job Role" /></div>
      <button type="submit" className="demo-submit" disabled={sending}>Submit <i className="fas fa-arrow-right ms-2" aria-hidden="true"></i></button>
      <p className={message.type ? `demo-form-msg is-${message.type}` : 'demo-form-msg'} id="demoFormMsg" role="status" aria-live="polite">{message.text}</p>
    </form>
  );
}
