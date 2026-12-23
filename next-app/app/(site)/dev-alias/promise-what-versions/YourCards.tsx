import './your-cards.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { COMMITMENTS, POINTS, Statement, Title, vars } from './parts';

/** 1. The page's own layout and cards. The white picture is redrawn in Scout's colours: a promise travels from Agent A to Agent B. */
export default function YourCards() {
  return (
    <section className="pv w1" aria-label="Version 1: Your cards, moving">
      <PlayInView className="sc-wrap pv-play">
        <div className="w1-head"><Title /></div>
        <div className="w1-two">
          <div>
            <Statement />
            <svg className="w1-pair" viewBox="0 0 640 300" role="img" aria-label="Agent A makes a promise to Agent B">
              <path d="M194 126H446" stroke="#8fd7e6" strokeOpacity="0.7" strokeWidth="2.5" strokeDasharray="3 10" strokeLinecap="round" />
              <circle className="w1-wave" cx="534" cy="126" r="88" fill="none" stroke="#8ff0ff" strokeWidth="3" />
              <circle className="pv-agent" cx="106" cy="126" r="88" /><circle className="pv-agent" cx="534" cy="126" r="88" />
              <text x="106" y="135" fontSize="26">Agent A</text><text x="534" y="135" fontSize="26">Agent B</text><text className="pv-soft" x="320" y="88" fontSize="20">Promise</text>
              <g className="w1-seal"><circle cx="320" cy="126" r="21" fill="#38d5f5" /><path d="M311 126.5l6.5 6.5L330 120" fill="none" stroke="#04202b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
              <text className="pv-soft" x="320" y="276" fontSize="21">{COMMITMENTS}</text>
            </svg>
          </div>
          <ul>{POINTS.map((p, i) => <li key={p.title} className="pv-point" style={vars({ '--i': i })}><span className="pv-ico">{p.icon}</span><div><h4>{p.title}</h4><p>{p.text}</p></div></li>)}</ul>
        </div>
      </PlayInView>
    </section>
  );
}
