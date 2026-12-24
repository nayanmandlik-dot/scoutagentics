import { AGENTS, Glyph, NOTE, Reviewer, vars } from './parts';

/** A thin line with a light that travels along it. The light is a second copy seen through a moving window. */
function Line({ box, d, color, i, way = '' }: { box: string; d: string; color: string; i: number; way?: string }) {
  const svg = (className: string) => <svg className={className} viewBox={box} preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true"><path d={d} /></svg>;
  return <div className="hv-line" style={vars({ color, '--i': i })}>{svg('')}{svg(`hv-light ${way}`)}</div>;
}

/** 1. Four drafts flow to one person, who signs them off. */
export function Flow() {
  return (
    <div className="h1f">
      <p className="hv-label">The Healthcare Suite</p>
      <ul>{AGENTS.map((a, i) => <li key={a.name} style={vars({ '--c': a.color, '--i': i })}><Glyph>{a.art}</Glyph><span><strong>{a.name}</strong>{a.does}</span></li>)}</ul>
      <div className="h1f-lines">{AGENTS.map((a, i) => <Line key={a.name} box="0 0 100 400" d={`M0 ${50 + i * 100}C58 ${50 + i * 100} 46 200 100 200`} color={a.color} i={i} />)}</div>
      <Reviewer />
      <p className="hv-note">{NOTE}</p>
    </div>
  );
}

/** 2. The person stays at the centre and the four agents work around them. */
export function Centre() {
  const spots = [[22, 9], [78, 9], [22, 71], [78, 71]];
  return (
    <div className="h2c">
      <p className="hv-label">The Healthcare Suite</p>
      <div>
        {spots.map(([x, y], i) => <Line key={i} box="0 0 100 100" d={`M${x} ${y}Q${50 + (x - 50) * 0.25} ${y} 50 42`} color={AGENTS[i].color} i={i} way={i % 2 ? 'left' : ''} />)}
        <Reviewer />
        <ul>{AGENTS.map((a, i) => <li key={a.name} style={vars({ '--c': a.color, '--i': i, left: `${spots[i][0]}%`, top: `${spots[i][1]}%` })}><Glyph>{a.art}</Glyph><strong>{a.name}</strong>{a.does}</li>)}</ul>
      </div>
      <p className="hv-note">{NOTE}</p>
    </div>
  );
}

/** 3. One heartbeat runs through all four agents and ends with the person. */
export function Heartbeat() {
  const beat = (x: number) => `H${x - 34}l9-9 9 9h6l10-44 14 70 9-26h8l8-8 8 8`;
  const wide = `M0 60${[125, 375, 625, 875].map(beat).join('')}H1125`;
  const tall = 'M20 0' + [40, 140, 240, 340].map((y) => `V${y - 20}l-4 5 4 5v3l17 5-29 8 12 5v4l4 5-4 4`).join('') + 'V450';
  return (
    <div className="h3b">
      <p className="hv-label">The Healthcare Suite</p>
      <div className="h3b-wide"><Line box="0 0 1250 100" d={wide} color="#38d5f5" i={0} /></div>
      <div className="h3b-tall"><Line box="0 0 40 450" d={tall} color="#38d5f5" i={0} way="down" /></div>
      <ul>{AGENTS.map((a, i) => <li key={a.name} style={vars({ '--c': a.color, '--i': i })}><Glyph>{a.art}</Glyph><strong>{a.name}</strong><span>{a.does}</span></li>)}</ul>
      <div className="h3b-end"><Reviewer /><p className="hv-note">{NOTE}</p></div>
    </div>
  );
}
