import './agent-wheel.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { agents } from '../../../../data/home';
import { Demo, Lead, vars } from './parts';

/** 1. The twelve agents of the homepage pass by on a very large, slow wheel. Twice round, so the wheel is always full. */
export default function AgentWheel() {
  return (
    <section className="pv k1" aria-label="Version 1: Meet your team">
      <PlayInView className="pv-play">
        <div className="sc-wrap pv-mid"><h2>Take Control <span>of Your AI</span></h2><Lead /><Demo /></div>
        <div className="k1-stage">
          <ul>
            {[...agents, ...agents].map((a, i) => (
              <li key={i} style={vars({ '--a': `${i * 15}deg` })} aria-hidden={i >= agents.length || undefined}>
                <div><img src={`/site/agents/${a.id}.webp`} alt="" width={112} height={112} /><strong>{a.name}</strong><span>{a.role}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </PlayInView>
    </section>
  );
}
