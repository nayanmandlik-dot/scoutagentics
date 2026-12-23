'use client';

import './agents-in-sight.css';
import { useEffect, useRef, useState } from 'react';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon from '../../../../components/ds/Icon';
import TrialButton from '../../../../components/ds/TrialButton';
import { agents } from '../../../../data/home';
import { Lead, vars } from './parts';

/** Place and size of each agent, measured from the middle of the rings: beside the words [x, y, size], and above them on small screens. */
const SPOTS: Record<string, [number[], number[]]> = {
  holden: [[-388, 156, 76], [-108, -29, 52]],
  sitterson: [[-578, 162, 66], [-234, -124, 50]],
  hadley: [[-497, 52, 88], [-137, -132, 50]],
  jules: [[-600, -20, 62], [-156, -214, 50]],
  phoebe: [[-578, -160, 74], [-49, -183, 52]],
  truman: [[-390, -150, 80], [-56, -97, 56]],
  marty: [[388, -156, 76], [56, -97, 56]],
  ronald: [[578, -162, 66], [49, -183, 52]],
  harbinger: [[497, -52, 88], [156, -214, 50]],
  curt: [[600, 20, 62], [137, -132, 50]],
  dana: [[578, 160, 74], [234, -124, 50]],
  wendy: [[390, 150, 80], [108, -29, 52]],
};
const TEAM = Object.entries(SPOTS).map(([id, [wide, small]]) => {
  const agent = agents.find((a) => a.id === id);
  return { id, name: agent?.name ?? '', role: agent?.role ?? '', at: vars({ '--wx': wide[0], '--wy': wide[1], '--ws': wide[2], '--sx': small[0], '--sy': small[1], '--sz': small[2] }) };
});
const HOLD = 2.8; // seconds the target rests on one agent

/** The open rings of Scout's logo: an arc with a dot at each end. Angles in degrees, rounded so server and browser agree. */
const Arc = ({ r, from, to }: { r: number; from: number; to: number }) => {
  const spot = (a: number) => [r * Math.cos((a * Math.PI) / 180), r * Math.sin((a * Math.PI) / 180)].map((n) => n.toFixed(1));
  const [a, b] = [spot(from), spot(to)];
  return <><path d={`M${a}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${b}`} /><circle className="k6-dot" cx={a[0]} cy={a[1]} r="3.5" /><circle className="k6-dot" cx={b[0]} cy={b[1]} r="3.5" /></>;
};

/** 6. Scout's own mark, very large, around the words. Its agents stand on the rings and the target goes from one to the next; point at an agent to call it there. */
export default function AgentsInSight() {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const wait = setTimeout(() => {
      const all = [...(box.current?.querySelectorAll<HTMLElement>('.k6-team li') ?? [])];
      let next = on;
      do next = (next + 1) % TEAM.length; while (next !== on && !all[next]?.offsetWidth); // phones show eight of the twelve
      setOn(next);
    }, HOLD * 1000);
    return () => clearTimeout(wait);
  }, [seen, held, on]);
  return (
    <section className="pv k6" aria-label="Version 6: Every agent in sight">
      <div className="sc-wrap">
        <div className="k6-panel" ref={box} data-seen={seen || undefined}>
          <div className="k6-say">
            <h2>Take Control <span>of Your AI</span></h2>
            <Lead />
            <div className="k6-do"><DemoButton>Schedule a Demo<Icon name="arrow" /></DemoButton><TrialButton className="sc-btn sc-btn-quiet">Explore the Platform</TrialButton></div>
            <ul><li><Icon name="check" />Explainable AI</li><li><Icon name="shield" />Enterprise-grade security</li><li><Icon name="eye" />Full auditability</li></ul>
          </div>
          <div className="k6-stage">
            <div className="k6-mid">
              <div className="k6-rings" aria-hidden="true">
                <svg className="k6-wide" viewBox="-700 -700 1400 1400"><circle r="418" /><circle r="500" /><circle r="600" /></svg>
                <svg className="k6-wide k6-turn" viewBox="-700 -700 1400 1400"><Arc r={450} from={-24} to={14} /><Arc r={450} from={158} to={204} /><Arc r={660} from={-13} to={9} /><Arc r={660} from={170} to={192} /></svg>
                <svg className="k6-wide k6-turn k6-back" viewBox="-700 -700 1400 1400"><Arc r={550} from={2} to={27} /><Arc r={550} from={178} to={206} /></svg>
                <svg className="k6-small" viewBox="-700 -700 1400 1400"><circle r="112" /><circle r="190" /><circle r="264" /></svg>
                <svg className="k6-small k6-turn" viewBox="-700 -700 1400 1400"><Arc r={151} from={-120} to={-70} /><Arc r={227} from={-160} to={-118} /></svg>
              </div>
              <svg className="k6-target" viewBox="-60 -60 120 120" style={TEAM[on].at} aria-hidden="true"><circle r="41" /><path d="M0-59V-37M0 59V37M-59 0H-37M59 0H37" /><g><Arc r={50} from={12} to={72} /><Arc r={50} from={192} to={262} /></g></svg>
              <ul className="k6-team" aria-label="Scout's AI agents" onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
                {TEAM.map(({ id, name, role, at }, i) => {
                  const call = () => { setHeld(true); setOn(i); };
                  return (
                    <li key={id} style={at} data-on={i === on || undefined}>
                      <button type="button" aria-pressed={i === on} onPointerEnter={(e) => e.pointerType === 'mouse' && call()} onFocus={call} onClick={call}>
                        <img src={`/site/agents/${id}.webp`} alt="" width={112} height={112} /><i><Icon name="check" /></i><span><b>{name}</b>{role}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
