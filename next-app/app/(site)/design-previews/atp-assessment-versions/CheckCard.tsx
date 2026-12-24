import './check-card.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { Book, DELIVERS, ITEMS, Lead, Title, vars } from './parts';

/** 1. The page's own card. A light walks down the list and ticks off each result; the ring at the top fills with it. */
export default function CheckCard() {
  return (
    <section className="pv a1" aria-label="Version 1: Your card, moving">
      <PlayInView className="sc-wrap pv-play a1-two">
        <div><Title /><Lead /><Book /></div>
        <div className="a1-box">
          <div className="a1-top"><h3>{DELIVERS}</h3>
            <svg viewBox="0 0 44 44" fill="none" aria-hidden="true"><circle cx="22" cy="22" r="18" stroke="#8fc3d3" strokeOpacity="0.25" strokeWidth="4" />{ITEMS.map((_, i) => <circle key={i} className="a1-part" style={vars({ '--i': i })} cx="22" cy="22" r="18" stroke="#38d5f5" strokeWidth="4" strokeLinecap="round" pathLength={60} strokeDasharray="6.2 53.8" transform={`rotate(${i * 60 - 78} 22 22)`} />)}</svg>
          </div>
          <ul>
            {ITEMS.map(([a, b], i) => (
              <li key={a} style={vars({ '--i': i })}>
                <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="14" stroke="#8fc3d3" strokeOpacity="0.4" strokeWidth="1.6" /><circle className="a1-disc" cx="16" cy="16" r="15" fill="#38d5f5" /><path className="a1-tick" pathLength={10} d="M10 16.5l4.2 4.2L22.5 12" stroke="#04202b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <span>{a} {b}</span>
              </li>
            ))}
          </ul>
        </div>
      </PlayInView>
    </section>
  );
}
