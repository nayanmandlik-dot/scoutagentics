import type { CSSProperties, ReactNode } from 'react';
import Icon from '../ds/Icon';
import PlayInView from '../eis/PlayInView';
import './draft-flow.css';

const AGENTS: { name: string; does: string; color: string; art: ReactNode }[] = [
  { name: 'AIScriber', does: 'Clinical documentation', color: '#a9b4ff', art: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></> },
  { name: 'Aria', does: 'Clinical data questions', color: '#38d5f5', art: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></> },
  { name: 'Wound Assessment Assistant', does: 'Structured wound documentation', color: '#5ee6cf', art: <><path d="M3 8h4l2-3h6l2 3h4v11H3z" /><circle cx="12" cy="13" r="3.4" /></> },
  { name: 'Denial Management Agent', does: 'Denied-claim review', color: '#fbbf24', art: <path d="M6 20v-6M12 20V5M18 20v-9" /> },
];
const own = (color: string, i: number) => ({ color, '--n': i }) as CSSProperties;

/** Healthcare page, first section: four agents send their drafts to one person, who signs them off. */
export default function DraftFlow() {
  return (
    <PlayInView className="hcf">
      <p className="hcf-label">The Healthcare Suite</p>
      <ul>
        {AGENTS.map((agent, i) => (
          <li key={agent.name}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={own(agent.color, i)} aria-hidden="true">{agent.art}</svg>
            <span><strong>{agent.name}</strong> {agent.does}</span>
          </li>
        ))}
      </ul>
      <div className="hcf-lines" aria-hidden="true">
        {AGENTS.map(({ name, color }, i) => {
          const y = 50 + i * 100, line = <path d={`M0 ${y}C58 ${y} 46 200 100 200`} />;
          // The light is a second copy of the line, seen through a moving window.
          return <div key={name} style={own(color, i)}>{['', 'hcf-light'].map((c) => <svg key={c} className={c} viewBox="0 0 100 400" preserveAspectRatio="none" fill="none" stroke="currentColor">{line}</svg>)}</div>;
        })}
      </div>
      <div className="hcf-person" aria-hidden="true">
        <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="80" cy="80" r="54" className="hcf-disc" />
          <g className="hcf-turn">
            <path d="M80 12a68 68 0 0 1 59 34M21 114A68 68 0 0 1 14 64M118 136a68 68 0 0 1-50 11" />
            <g fill="currentColor" stroke="none">{[[80, 12], [139, 46], [21, 114], [14, 64], [118, 136], [68, 147]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" />)}</g>
          </g>
          <circle cx="80" cy="68" r="13" strokeWidth="2.6" /><path d="M56 107c2-15 12-22 24-22s22 7 24 22" strokeWidth="2.6" />
        </svg>
        <b><Icon name="check" /></b>
      </div>
      <p className="hcf-note">Every output is reviewed by a qualified professional</p>
    </PlayInView>
  );
}
