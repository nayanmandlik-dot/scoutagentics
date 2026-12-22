'use client';

import { useEffect, useRef, useState } from 'react';
import { CAP_DEFS, CAP_ICONS, CAP_VISUALS } from './capabilitiesArt';

const STEPS = [
  {
    n: '01',
    t: 'Understand Your Applications',
    d: 'Explore code, application structures, and database interactions to build deeper knowledge of your legacy software.',
  },
  {
    n: '02',
    t: 'Upgrade & Modernize',
    d: 'Upgrade and refactor existing COBOL code or modernize to Java, C++, and more—choosing the path that fits your business.',
  },
  {
    n: '03',
    t: 'Improve Performance',
    d: 'Analyze job logs, CPU usage, and database calls. Use reports and machine learning to identify trends, recurring issues, and performance improvement opportunities.',
  },
  {
    n: '04',
    t: 'Support Your Developers',
    d: 'Analyze and build COBOL applications in an integrated code workbench with inline debugging, code explanations, and AI-assisted recommendations.',
  },
  {
    n: '05',
    t: 'Connect & Explore Your Data',
    d: 'Build ETL pipelines for mainframe databases and data lakes. Query data and create subsets for analysis and processing.',
  },
] as const;

const STEP_MS = 4200;
const ART = CAP_VISUALS.join('');

export default function RecodeItCapabilities() {
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);
  const artRef = useRef<HTMLDivElement>(null);

  // Advance the highlighted step on its own, unless the visitor is pointing at the list.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      artRef.current?.querySelectorAll('animateMotion').forEach((a) => a.remove());
      return;
    }
    const id = window.setInterval(() => {
      if (!pausedRef.current) setActive((i) => (i + 1) % STEPS.length);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, []);

  // Show the illustration for the active step.
  useEffect(() => {
    artRef.current?.querySelectorAll(':scope > svg').forEach((s, k) => s.classList.toggle('on', k === active));
  }, [active]);

  return (
    <section className="rcp">
      <div
        className="rcp-wrap rcp-split"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
      >
        <div className="rcp-side">
          <p className="rcp-kicker">Capabilities</p>
          <h2 className="rcp-h2">
            {'Deeper insight. '}
            <em>More ways to move forward.</em>
          </h2>
          <div className="rcp-art" aria-hidden="true">
            <div className="rcp-defs-holder" dangerouslySetInnerHTML={{ __html: CAP_DEFS }} />
            <div className="rcp-art-in" ref={artRef} dangerouslySetInnerHTML={{ __html: ART }} />
          </div>
        </div>
        <ul className="rcp-rows">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className={`rcp-row${i === active ? ' on' : ''}`}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => { pausedRef.current = true; setActive(i); }}
              onBlur={() => { pausedRef.current = false; }}
            >
              <span className="rcp-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: CAP_ICONS[i] }} />
              <div>
                <h3 className="rcp-h3">
                  <span className="rcp-n">{s.n}</span>
                  {s.t}
                </h3>
                <p className="rcp-d">{s.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
