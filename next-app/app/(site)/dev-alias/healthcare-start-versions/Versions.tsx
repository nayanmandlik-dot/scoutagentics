import PlayInView from '../../../../components/eis/PlayInView';
import { base, n, STARTS } from './scenes';

const Head = () => (
  <div className="hw-head">
    <p className="sc-kicker">Get started</p>
    <h2>Start with the workflow <span>that matters most</span></h2>
  </div>
);
const Pilot = () => (
  <div className="hw-pilot">
    <svg viewBox="0 0 24 24" {...base}><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3M7.500 15h9" /></svg>
    <p><strong>Pilot guidance:</strong> Evaluate the chosen agent with representative, de-identified inputs and agreed review criteria before expanding use.</p>
  </div>
);
const Items = () => STARTS.map(({ tone, team, title, agent, Art }, i) => (
  <article key={tone} className={`hw-item hw-${tone}`} style={n(i)}>
    <Art />
    <div className="hw-text"><p className="hw-team">{team}</p><h3>{title}</h3></div>
    <p className="hw-agent">{agent}</p>
  </article>
));

/** 1. Today's four cards and pilot note, with a moving picture in each card and lines joining them to the note. */
export const KeptCards = () => (
  <section className="hw hw1"><PlayInView className="sc-wrap"><Head /><div className="hw-grid"><Items /></div><Pilot /></PlayInView></section>
);

/** 2. No boxes: one line leaves the heading and opens into four starting points. */
const WAYS = [170, 510, 850, 1190].map((x) => (x < 680 ? `M680 0v22q0 22-22 22H${x + 22}q-22 0-22 22v26` : `M680 0v22q0 22 22 22H${x - 22}q22 0 22 22v26`));
export const OnePath = () => (
  <section className="hw hw2"><PlayInView className="sc-wrap"><Head />
    <svg className="hw-ways" viewBox="0 0 1360 92" {...base}>{WAYS.map((d, i) => <g key={d} style={n(i)}><path d={d} className="hw-faint" /><path d={d} pathLength={1} className="hw-go" /></g>)}</svg>
    <div className="hw-grid"><Items /></div><Pilot /></PlayInView></section>
);

/** 3. Heading and pilot note on the left, four open rows on the right. */
export const SideList = () => (
  <section className="hw hw3"><PlayInView className="sc-wrap"><div className="hw-side"><Head /><Pilot /></div><div className="hw-rows"><Items /></div></PlayInView></section>
);
