import { testimonials } from './quotes';
import { Face, Person, Title, vars } from './parts';

/** Wireframe 3. All six quotes in the open; the one being read stays bright and the others step back. */
export default function C3Open() {
  return (
    <div className="c3">
      <Title />
      <ul>{testimonials.map((t, i) => <li key={t.name} style={vars({ '--i': i })}><figure><figcaption><Face {...t} /><Person {...t} /></figcaption><blockquote>“{t.quote}”</blockquote></figure></li>)}</ul>
    </div>
  );
}
