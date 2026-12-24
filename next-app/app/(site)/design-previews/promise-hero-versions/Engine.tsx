import './engine.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Badge, Buttons, Form, Heading, Lead, Points, PROMISES, Tick, vars } from './parts';

const AT = [[118, 104], [522, 104], [118, 376], [522, 376]];

/** 2. The Promise Engine checks four promises, one after the other. The form is one slim row below. */
export default function Engine() {
  return (
    <section className="ph p2" aria-label="Version 2: Promise engine">
      <PlayInView className="sc-wrap ph-play">
        <div className="p2-two">
          <div className="ph-rise"><Badge /><Heading /><Lead /><Buttons /><Points /></div>
          <div className="p2-scene">
            <svg viewBox="0 0 640 480" fill="none" aria-hidden="true">
              <defs>
                <radialGradient id="p2-orb" cx="0.38" cy="0.3" r="0.8"><stop stopColor="#8ff0ff" /><stop offset="0.45" stopColor="#25bfe4" /><stop offset="1" stopColor="#0a6f92" /></radialGradient>
                <radialGradient id="p2-glow"><stop offset="0.3" stopColor="#38d5f5" stopOpacity="0.5" /><stop offset="1" stopColor="#38d5f5" stopOpacity="0" /></radialGradient>
              </defs>
              <ellipse cx="320" cy="240" rx="243" ry="190" stroke="#8fc3d3" strokeOpacity="0.3" strokeWidth="1.5" /><ellipse cx="320" cy="240" rx="140" ry="126" stroke="#8fc3d3" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="3 8" />
              {AT.map(([x, y], i) => <g key={i} style={vars({ '--i': i })}><path d={`M320 240L${x} ${y}`} stroke="#38d5f5" strokeOpacity="0.4" strokeWidth="1.8" /><path className="p2-run" pathLength={100} d={`M320 240L${x} ${y}`} /></g>)}
              <circle className="p2-glow" cx="320" cy="240" r="170" fill="url(#p2-glow)" /><circle cx="320" cy="240" r="74" fill="url(#p2-orb)" />
              <path d="M320 201c10 8 22 11 33 11v25c0 22-14 37-33 45-19-8-33-23-33-45v-25c11 0 23-3 33-11z" stroke="#04202b" strokeWidth="5" strokeLinejoin="round" /><path d="M306 241l10 10 19-20" stroke="#04202b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <ul>{PROMISES.map((name, i) => <li key={name} style={vars({ '--x': `${(AT[i][0] / 640) * 100}%`, '--y': `${(AT[i][1] / 480) * 100}%`, '--i': i })}><i><Tick /></i><span>{name}</span></li>)}</ul>
          </div>
        </div>
        <div className="p2-row ph-glass"><Form /></div>
      </PlayInView>
    </section>
  );
}
