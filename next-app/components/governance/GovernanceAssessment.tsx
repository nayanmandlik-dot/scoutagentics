'use client';

import { useEffect, useRef, useState } from 'react';
import { DIMENSION_LEVELS, DIMENSIONS, LEVELS, POINTS, QUESTIONS, type Answer } from '../../data/governance-assessment';

type Screen = 'intro' | 'quiz' | 'result';

const CHOICES: Answer[] = ['A', 'B', 'C'];
const NO_ANSWERS: (Answer | null)[] = QUESTIONS.map(() => null);
const TOPICS = [
  { icon: 'fa-solid fa-eye', title: 'Visibility', text: 'Do you know which agents are running and what they do?' },
  { icon: 'fa-solid fa-user-shield', title: 'Ownership & access', text: 'Who is accountable, and what can each agent reach?' },
  { icon: 'fa-solid fa-gauge-high', title: 'Monitoring & audit', text: 'Can you detect drift and reconstruct past behavior?' },
  { icon: 'fa-solid fa-scale-balanced', title: 'Policy & compliance', text: 'Are guardrails, data rules and regulations enforced?' },
];

const band = <T extends { min: number; max: number }>(bands: T[], score: number) => bands.find(({ min, max }) => score >= min && score <= max) ?? bands[bands.length - 1];
const points = (answers: (Answer | null)[]) => answers.reduce((total, key) => total + (key ? POINTS[key] : 0), 0);

/** AI Agent Governance Assessment: introduction, 15 questions and a scored result. */
export default function GovernanceAssessment() {
  const [screen, setScreen] = useState<Screen>('intro');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(NO_ANSWERS);
  const introTitle = useRef<HTMLHeadingElement>(null);
  const questionTitle = useRef<HTMLLegendElement>(null);
  const resultTitle = useRef<HTMLHeadingElement>(null);
  const exitDialog = useRef<HTMLDialogElement>(null);
  const continueButton = useRef<HTMLButtonElement>(null);
  const started = useRef(false);

  // Move focus to the new heading, so keyboard and screen reader users follow the change.
  useEffect(() => {
    if (!started.current) return;
    ({ intro: introTitle, quiz: questionTitle, result: resultTitle })[screen].current?.focus();
  }, [screen, index]);

  const question = QUESTIONS[index];
  const number = index + 1;
  const last = number === QUESTIONS.length;
  const percent = Math.round((number / QUESTIONS.length) * 100);
  const level = band(LEVELS, points(answers));

  const go = (next: Screen) => { started.current = true; setIndex(0); setScreen(next); };
  const reset = (next: Screen) => { setAnswers(NO_ANSWERS); go(next); };
  const next = () => { if (last) setScreen('result'); else setIndex(index + 1); };
  const closeDialog = () => exitDialog.current?.close();

  return (
    <main id="scout-governance-assessment">
      <section id="sga-intro" className="sga-intro" aria-labelledby="sga-intro-title" hidden={screen !== 'intro'}>
        <div className="sga-hero">
          <div className="sga-hero-copy">
            <p className="sga-eyebrow">AI Agent Governance Assessment</p>
            <h1 ref={introTitle} className="sga-title sga-title-xl" id="sga-intro-title" tabIndex={-1}>Is Your Organization Ready to Govern AI Agents?</h1>
            <p className="sga-lead">
              As AI agents take on more work, governing them becomes as important as building them. Answer a short set of questions about how your organization oversees its agents today, and see where you stand.
            </p>
            <ul className="sga-highlights" aria-label="Assessment highlights">
              <li><i className="fa-solid fa-list-check" aria-hidden="true"></i><span id="sga-count-label">{`${QUESTIONS.length} Questions`}</span></li>
              <li><i className="fa-solid fa-layer-group" aria-hidden="true"></i><span id="sga-levels-label">{`${LEVELS.length} Readiness Levels`}</span></li>
              <li><i className="fa-regular fa-clock" aria-hidden="true"></i><span>About 5 Minutes</span></li>
            </ul>
            <div className="sga-cta-row">
              <button type="button" className="sga-btn sga-btn-primary sga-btn-lg" id="sga-start" onClick={() => go('quiz')}>Start Assessment <i className="fa-solid fa-arrow-right" aria-hidden="true"></i></button>{' '}
              <span className="sga-cta-note">No sign-up needed. Results appear instantly.</span>
            </div>
          </div>
          <aside className="sga-levels-panel" aria-labelledby="sga-levels-title">
            <h2 className="sga-panel-title" id="sga-levels-title">Where will you land?</h2>
            <ul className="sga-levels-list" id="sga-levels-list">
              {LEVELS.map(({ key, label, summary, min, max }) => (
                <li key={key} className="sga-level-item" data-level={key}>
                  <span className="sga-level-dot" aria-hidden="true"></span>
                  <span className="sga-level-body"><strong>{label}</strong><span>{summary}</span></span>
                  <span className="sga-level-range">{min}–{max} pts</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="sga-topics">
          <h2 className="sga-topics-title">What the assessment covers</h2>
          <ul className="sga-topics-grid">
            {TOPICS.map(({ icon, title, text }) => (
              <li key={title} className="sga-topic"><i className={icon} aria-hidden="true"></i><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="sga-quiz" className="sga-card" aria-label="Assessment questions" hidden={screen !== 'quiz'}>
        <div className="sga-quiz-top">
          <button type="button" className="sga-exit" id="sga-exit" onClick={() => { exitDialog.current?.showModal(); continueButton.current?.focus(); }}><i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Exit assessment</button>
        </div>
        <div className="sga-progress-meta">
          <span id="sga-counter" aria-live="polite">{`Question ${number} of ${QUESTIONS.length}`}</span>{' '}
          <span id="sga-percent">{`${percent}% complete`}</span>
        </div>
        <div className="sga-progress-track" id="sga-progressbar" role="progressbar" aria-label="Assessment progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={`Question ${number} of ${QUESTIONS.length}, ${percent} percent complete`}>
          <div className="sga-progress-fill" id="sga-progress-fill" style={{ width: `${percent}%` }}></div>
        </div>
        <fieldset className="sga-fieldset" aria-labelledby="sga-question">
          <legend ref={questionTitle} className="sga-question" id="sga-question" tabIndex={-1}>{question.text}</legend>
          <div id="sga-options">
            {CHOICES.map((key) => (
              <label key={`${index}-${key}`} className="sga-option">
                <input type="radio" name="sga-answer" value={key} checked={answers[index] === key} onChange={() => setAnswers(answers.map((answer, i) => (i === index ? key : answer)))} />
                <span className="sga-option-body"><span className="sga-option-key" aria-hidden="true">{key}</span><span className="sga-option-text">{question.answers[key]}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="sga-nav">
          <button type="button" className="sga-btn sga-btn-secondary" id="sga-prev" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>{' '}
          <button type="button" className="sga-btn sga-btn-primary" id="sga-next" disabled={answers[index] === null} onClick={next}>{last ? 'View My Results' : 'Next'}</button>
        </div>
      </section>

      <section id="sga-result" className="sga-card sga-card-wide" aria-labelledby="sga-result-heading" hidden={screen !== 'result'}>
        <div className="sga-quiz-top">
          <button type="button" className="sga-exit" id="sga-back-overview" onClick={() => reset('intro')}><i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to overview</button>
        </div>
        <div className="sga-result-grid">
          <div className="sga-result-main">
            <h2 ref={resultTitle} className="sga-title" id="sga-result-heading" tabIndex={-1}>Your Governance Readiness</h2>
            <div className="sga-result-box" id="sga-result-box" data-level={level.key}>
              <p className="sga-result-label"><i className="fa-solid fa-circle-check" aria-hidden="true"></i> Your result</p>
              <p className="sga-result-level" id="sga-result-level" data-level={level.key}>{level.label}</p>
            </div>
            <p className="sga-result-text" id="sga-result-text">{level.text}</p>
            <div className="sga-actions">
              <a className="sga-btn sga-btn-primary" id="sga-mission-control" href="/Solutions/missioncontrol.html">Explore Scout Mission Control</a>{' '}
              <a className="sga-btn sga-btn-secondary" id="sga-demo" href="/contact-us.html">Book a Demo</a>{' '}
              <button type="button" className="sga-btn sga-btn-secondary" id="sga-retake" onClick={() => reset('quiz')}>Retake Assessment</button>
            </div>
          </div>
          <div className="sga-result-side">
            <h3 className="sga-dimensions-title" id="sga-dimensions-title">Your result by dimension</h3>
            <ul className="sga-dimensions" id="sga-dimensions" aria-labelledby="sga-dimensions-title">
              {DIMENSIONS.map(({ label, questions }) => {
                const result = band(DIMENSION_LEVELS, points(questions.map((q) => answers[q])));
                return (
                  <li key={label} className="sga-dimension" data-level={result.key}>
                    <span className="sga-dimension-name">{label}</span><span className="sga-dimension-badge">{result.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Exiting asks first, because it clears the answers given so far. */}
      <dialog ref={exitDialog} className="sga-dialog" id="sga-exit-dialog" aria-labelledby="sga-exit-title" aria-describedby="sga-exit-desc" onClick={(e) => { if (e.target === e.currentTarget) closeDialog(); }}>
        <h2 className="sga-dialog-title" id="sga-exit-title">Exit the assessment?</h2>
        <p className="sga-dialog-text" id="sga-exit-desc">{"Your answers so far will be cleared and you'll return to the overview."}</p>
        <div className="sga-dialog-actions">
          <button type="button" className="sga-btn sga-btn-secondary" id="sga-exit-yes" onClick={() => { closeDialog(); reset('intro'); }}>Yes, exit</button>{' '}
          <button ref={continueButton} type="button" className="sga-btn sga-btn-primary" id="sga-exit-no" onClick={closeDialog}>Continue assessment</button>
        </div>
      </dialog>
    </main>
  );
}
