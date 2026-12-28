'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from './track';

type Props = {
  /** Content of the section heading. */
  title: ReactNode;
  steps: { title: string; text: string }[];
  /** The stage's label for each step, e.g. "Step 1 · Upload". */
  tags: string[];
  /** The stage's SVG scenes: one <g className="rl-sc rl-scN"> per step. */
  scenes: ReactNode;
};

/** Scroll share per step: the last one stays longer so its scene can finish. */
const WEIGHTS = [1, 1, 1, 1.4];
/** Viewport heights of scrolling per weight unit. */
const RUNWAY_PER_UNIT = 0.5;
const SUM = WEIGHTS.reduce((a, w) => a + w, 0);
/** Scroll progress (0-1) at which step k begins. */
const startOf = (k: number) => WEIGHTS.slice(0, k).reduce((a, w) => a + w, 0) / SUM;

/**
 * RecodeIT "How it works". On wide screens the section pins under the header while the page scroll advances
 * the steps and the scene together, then releases once the last step is done. Narrow screens, short viewports
 * and reduced-motion visitors get a stepper that advances every 3.2s while on screen; clicking a step shows it.
 *
 * Pinning changes the section's height and classes (is-pinned, is-compact) and the wrapper's top and height
 * directly, because each layout pass measures the result of the previous change.
 */
export default function HowItWorks({ title, steps, tags, scenes }: Props) {
  const [step, setStep] = useState(0);
  const current = useRef(0);
  const section = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const clickStep = useRef<(k: number) => void>(null);

  useEffect(() => {
    const sectionEl = section.current;
    const wrapEl = wrap.current;
    const gridEl = grid.current;
    if (!sectionEl || !wrapEl || !gridEl) return;
    const still = prefersReducedMotion();
    const wide = window.matchMedia('(min-width: 992px)');
    let timer: number | undefined;
    let pinned = false;
    let pinTop = 0; // where the pinned block sits (px from the viewport top)
    let runway = 0;
    let ticking = false;
    let inView = false;
    let active = true;

    const go = (k: number) => { current.current = k; setStep(k); };
    const stop = () => { window.clearInterval(timer); timer = undefined; };
    const play = () => {
      if (pinned || still || timer !== undefined) return;
      timer = window.setInterval(() => go((current.current + 1) % steps.length), 3200);
    };

    const onScroll = () => {
      ticking = false;
      if (!pinned) return;
      const p = Math.max(0, Math.min(1, (pinTop - sectionEl.getBoundingClientRect().top) / runway));
      let idx = 0;
      for (let k = 0; k < steps.length; k++) if (p >= startOf(k)) idx = k;
      go(idx);
    };
    const requestTick = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(onScroll);
    };

    const layout = () => {
      if (!active) return;
      sectionEl.classList.remove('is-pinned', 'is-compact');
      sectionEl.style.height = '';
      wrapEl.style.top = '';
      wrapEl.style.height = '';
      pinned = false;
      if (wide.matches && !still) {
        const vh = window.innerHeight;
        const hh = parseFloat(getComputedStyle(sectionEl).getPropertyValue('--rl-header-h')) || 72;
        let natural = gridEl.offsetHeight;
        if (natural + 32 > vh - hh) { // short screens: tighten the spacing so it still fits under the header
          sectionEl.classList.add('is-compact');
          natural = gridEl.offsetHeight;
        }
        if (natural + 32 <= vh) { // pin whenever the block fits on screen at all
          pinned = true;
          const wrapH = Math.max(vh - hh, natural + 32);
          pinTop = Math.min(hh, vh - wrapH);
          runway = Math.round(vh * RUNWAY_PER_UNIT * SUM);
          sectionEl.classList.add('is-pinned');
          wrapEl.style.top = `${pinTop}px`;
          wrapEl.style.height = `${wrapH}px`;
          sectionEl.style.height = `${wrapH + runway}px`;
          stop();
          onScroll();
        }
      }
      if (!pinned) {
        sectionEl.classList.remove('is-compact');
        if (inView) play();
      }
    };

    clickStep.current = (k) => {
      if (pinned) {
        const start = window.scrollY + sectionEl.getBoundingClientRect().top - pinTop;
        window.scrollTo({ top: start + startOf(k) * runway + 2, behavior: still ? 'auto' : 'smooth' });
        return;
      }
      go(k);
      if (timer !== undefined) { stop(); play(); }
    };

    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        inView = entry.isIntersecting;
        if (inView) play();
        else stop();
      }
    }, { threshold: 0.35 });
    seen.observe(gridEl);

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', layout);
    window.addEventListener('load', layout);
    wide.addEventListener('change', layout);
    layout();
    document.fonts?.ready.then(layout);

    return () => {
      active = false;
      stop();
      seen.disconnect();
      clickStep.current = null;
      window.removeEventListener('scroll', requestTick);
      window.removeEventListener('resize', layout);
      window.removeEventListener('load', layout);
      wide.removeEventListener('change', layout);
      sectionEl.classList.remove('is-pinned', 'is-compact');
      sectionEl.style.height = '';
      wrapEl.style.top = '';
      wrapEl.style.height = '';
    };
  }, [steps.length]);

  return (
    <section ref={section} className="rl-section rl-band rl-how" id="rl-how" aria-labelledby="rl-how-title">
      <div ref={wrap} className="container lu-container rl-wrap">
        <div ref={grid} className="row align-items-center rl-how-grid" id="rl-how-grid">
          <div className="col-12">
            <div className="rl-head rl-how-head">
              <h2 className="rl-h2" id="rl-how-title">{title}</h2>
            </div>
          </div>
          <ol className="rl-steps col-lg-6 order-2 order-lg-1" id="rl-steps">
            {steps.map((s, k) => (
              <li
                key={s.title}
                className={`rl-step${k === step ? ' is-active' : ''}${k < step ? ' is-done' : ''}`}
                onClick={() => clickStep.current?.(k)}
              >
                <span className="rl-num" aria-hidden="true">{k + 1}</span>
                <h3 className="rl-h3">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="col-lg-6 order-1 order-lg-2">
            <div className="rl-stage" id="rl-stage" data-step={step + 1} aria-hidden="true">
              <div className="rl-stage-bar">
                <span className="rl-stage-tag">
                  {tags.map((t, k) => <span key={t} className={`t${k + 1}`}>{t}</span>)}
                </span>
                <span className="rl-stage-dots">{tags.map((t) => <i key={t} />)}</span>
              </div>
              <svg viewBox="0 0 480 330" focusable="false">{scenes}</svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
