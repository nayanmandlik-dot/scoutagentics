'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useHydrated } from '@/lib/use-hydrated';

/** The article body, without the title block, the share buttons or the related case studies. */
const article = () => document.querySelector<HTMLElement>('.Dashboard-overview-section');

/** Some browsers stop speaking partway through one long utterance, so the text is read a few sentences at a time. */
function chunks(text: string, size = 220) {
  const sentences = text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*\s*/g) ?? [];
  return sentences.reduce<string[]>((out, sentence) => {
    const last = out.length - 1;
    if (last >= 0 && out[last].length + sentence.length <= size) out[last] += sentence;
    else out.push(sentence);
    return out;
  }, []).map((part) => part.trim()).filter(Boolean);
}

type Status = 'idle' | 'reading' | 'paused';

/** Read Case Study, as on axonadhd.com. While reading, it turns into pause/resume and stop. */
export default function CaseStudyActions({ title, children }: { title: string; children?: ReactNode }) {
  const hydrated = useHydrated();
  const [status, setStatus] = useState<Status>('idle');
  const canSpeak = hydrated && 'speechSynthesis' in window;

  useEffect(() => () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }, []);

  const read = () => {
    const speech = window.speechSynthesis;
    speech.cancel();
    const parts = chunks(`${title}. ${article()?.innerText ?? ''}`);
    parts.forEach((part, i) => {
      const utterance = new SpeechSynthesisUtterance(part);
      if (i === parts.length - 1) utterance.onend = () => setStatus('idle');
      utterance.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') setStatus('idle'); };
      speech.speak(utterance);
    });
    setStatus('reading');
  };
  const pause = () => { window.speechSynthesis.pause(); setStatus('paused'); };
  const resume = () => { window.speechSynthesis.resume(); setStatus('reading'); };
  const stop = () => { window.speechSynthesis.cancel(); setStatus('idle'); };

  return (
    <div className="cs-actions">
      {children}
      {canSpeak && status === 'idle' && (
        <button type="button" className="cs-btn" onClick={read}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.500L12 18.500v-13L7.500 9.500H4ZM15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11" /></svg>
          Read Case Study
        </button>
      )}
      {canSpeak && status !== 'idle' && (
        <div className="cs-player" role="group" aria-label="Reading the case study aloud">
          {status === 'reading'
            ? <button type="button" className="cs-btn cs-btn-icon" onClick={pause} aria-label="Pause reading"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg></button>
            : <button type="button" className="cs-btn cs-btn-icon" onClick={resume} aria-label="Resume reading"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l10-6.500-10-6.500Z" /></svg></button>}
          <button type="button" className="cs-btn cs-btn-icon cs-btn-stop" onClick={stop} aria-label="Stop reading"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.500" y="6.500" width="11" height="11" rx="2" /></svg></button>
          <span className="cs-player-status" aria-live="polite">{status === 'paused' ? 'Paused' : 'Reading…'}</span>
        </div>
      )}
    </div>
  );
}
