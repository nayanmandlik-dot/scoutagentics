import './five-circles.css';
import PlayInView from '../../../../components/eis/PlayInView';
import { BENEFITS, Title, vars } from './parts';

/** 4. Five round windows on one soft line; a light travels along it. No boxes. */
export default function FiveCircles() {
  return (
    <section className="pv k4" aria-label="Version 4: Five circles">
      <PlayInView className="sc-wrap pv-play">
        <div className="pv-mid"><Title /></div>
        <ul>{BENEFITS.map(({ title, text, Picture }, i) => <li key={title} style={vars({ '--i': i })}><div className="k4-pic"><Picture /></div><div><h3>{title}</h3><p className="pv-say">{text}</p></div></li>)}</ul>
      </PlayInView>
    </section>
  );
}
