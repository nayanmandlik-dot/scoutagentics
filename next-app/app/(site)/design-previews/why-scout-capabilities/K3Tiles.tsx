import { CAPS, Story, Title } from './parts';
import { Scene } from './scenes';

/** Wireframe 3. Seven picture tiles wrap around the text; the last, wider one is what the rest is built on. */
export default function K3Tiles() {
  return (
    <div className="k3">
      <div className="kc-copy"><Title /><Story /></div>
      <h3 className="k3-name">Key capabilities</h3>
      <ul>{CAPS.map((c, i) => <li key={c.label} className="sc-card"><Scene n={i} /><p>{c.label}</p></li>)}</ul>
    </div>
  );
}
