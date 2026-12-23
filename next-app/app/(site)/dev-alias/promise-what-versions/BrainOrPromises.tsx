import './brain-or-promises.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { COMMITMENTS, POINTS, Statement, Title, vars } from './parts';

/** Six agents round a centre at (280, 160). Agent 1 is the one that stops in the right-hand picture. */
const AGENTS = [[280, 34], [452, 88], [452, 232], [280, 286], [108, 232], [108, 88]];
const PROMISES = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 2], [2, 4], [4, 0]];
const line = ([x, y]: number[], [u, v]: number[]) => `M${x} ${y}L${u} ${v}`;

/** 3. The two ways side by side: when the central brain stops, everything stops; when one agent stops, the others keep their promises. */
export default function BrainOrPromises() {
  return (
    <section className="pv w3" aria-label="Version 3: Central brain or promises">
      <PlayInView className="sc-wrap pv-play">
        <div className="w3-top"><div><Title /></div><div><Statement /></div></div>
        <div className="w3-both">
          <figure className="w3-old">
            <svg viewBox="60 0 440 320" fill="none" aria-hidden="true">
              {AGENTS.map((a, i) => <g key={i} style={vars({ '--i': i })}><path className="w3-link" d={line([280, 160], a)} /><path className="w3-run" pathLength={100} d={line([280, 160], a)} /><circle className="w3-dot" cx={a[0]} cy={a[1]} r="23" /></g>)}
              <circle className="w3-brain" cx="280" cy="160" r="58" /><text x="280" y="155" fontSize="18">Central</text><text x="280" y="178" fontSize="18">brain</text>
            </svg>
            <figcaption><b>Traditional command-and-control</b><span>&quot;Single point of failure&quot; risk</span></figcaption>
          </figure>
          <figure className="w3-new">
            <svg viewBox="60 0 440 320" fill="none" aria-hidden="true">
              {PROMISES.map(([a, b], i) => <g key={i} data-off={a === 1 || b === 1 || undefined} style={vars({ '--i': i })}><path className="w3-link" d={line(AGENTS[a], AGENTS[b])} /><path className="w3-run" pathLength={100} d={line(AGENTS[a], AGENTS[b])} /></g>)}
              {AGENTS.map((a, i) => <g key={i} data-off={i === 1 || undefined}><circle className="w3-dot" cx={a[0]} cy={a[1]} r="23" /><path className="w3-ok" d={`M${a[0] - 8} ${a[1] + 1}l6 6 11-12`} /></g>)}
            </svg>
            <figcaption><b>Promise Theory</b><span>{COMMITMENTS}</span></figcaption>
          </figure>
        </div>
        <ul>{POINTS.map((p) => <li key={p.title} className="pv-point"><span className="pv-ico">{p.icon}</span><div><h4>{p.title}</h4><p>{p.text}</p></div></li>)}</ul>
      </PlayInView>
    </section>
  );
}
