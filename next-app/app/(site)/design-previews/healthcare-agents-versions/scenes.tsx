import type { CSSProperties, ReactNode } from 'react';

const n = (i: number) => ({ '--n': i }) as CSSProperties;

/** Scout's rings behind every picture, so the four read as one family. */
function Frame({ children }: { children: ReactNode }) {
  return (
    <svg className="as" viewBox="0 0 480 400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="240" cy="200" r="176" className="as-disc" />
      <g className="as-turn">
        <path d="M240 12a188 188 0 0 1 163 94M77 294A188 188 0 0 1 55 167M346 355a188 188 0 0 1-139 30" />
        {[[240, 12], [403, 106], [77, 294], [55, 167], [346, 355], [207, 385]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="4.5" className={i % 2 ? 'as-open' : 'as-dot'} />)}
      </g>
      {children}
    </svg>
  );
}

/** A voice becomes a note in four parts. Bar heights are whole numbers so that server and browser agree. */
export const Scribe = () => (
  <Frame>
    {Array.from({ length: 25 }, (_, i) => { const h = Math.round(8 + 26 * Math.abs(Math.sin(i * 1.35) * Math.sin((i + 1) / 26 * Math.PI))); return <path key={i} d={`M${132 + i * 9} ${118 - h}v${h * 2}`} className="as-voice" style={n(i)} />; })}
    {['S', 'O', 'A', 'P'].map((letter, i) => (
      <g key={letter} className="as-note" style={n(i)}>
        <text x="136" y={204 + i * 36} className="as-text">{letter}</text>
        <path d={`M166 ${198 + i * 36}h${[176, 132, 158, 104][i]}`} pathLength={1} />
      </g>
    ))}
  </Frame>
);

/** A plain question becomes a trend, with missing records shown as a gap. */
export const Ask = () => (
  <Frame>
    <rect x="124" y="92" width="232" height="46" rx="23" className="as-soft" /><circle cx="150" cy="113" r="7" /><path d="m155 118 6 6" />
    <path d="M174 115h112" pathLength={1} className="as-ask" />
    <path d="M124 304h232M124 262h232M124 220h232" className="as-faint" />
    <path d="M132 284 176 262 220 268" pathLength={1} className="as-trend" style={n(0)} />
    <path d="m220 268 44-34" strokeDasharray="2 8" className="as-gap" />
    <path d="m264 234 44-18 40-30" pathLength={1} className="as-trend" style={n(1)} />
    {[[132, 284], [176, 262], [220, 268], [264, 234], [308, 216], [348, 186]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="5" className={`as-pop ${i === 2 || i === 3 ? 'as-open' : 'as-dot'}`} style={n(i)} />)}
  </Frame>
);

/** A wound outline is scanned and described, with approximate size. */
export const Wound = () => (
  <Frame>
    <path d="M166 188c4-46 50-66 92-60s72 34 66 76-42 66-88 62-74-36-70-78z" className="as-soft" />
    <path d="M190 190c4-30 34-44 64-40s50 24 46 52-30 44-62 40-52-24-48-52z" />
    <path d="M216 194c2-16 18-24 34-22s26 14 24 28-16 24-32 22-28-14-26-28z" className="as-core" />
    <g className="as-size"><path d="M164 306h162M164 299v14M326 299v14" pathLength={1} /><path d="M356 126v142M349 126h14M349 268h14" pathLength={1} /></g>
    <path d="M140 200h208" className="as-scan" />
  </Frame>
);

/** Claims are put in order, and the uncertain one goes to a person. */
export const Claims = () => (
  <Frame>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} className={i ? 'as-claim' : 'as-claim as-first'}>
        <circle cx="136" cy={126 + i * 38} r="5" className={i ? 'as-open' : 'as-dot'} />
        <path d={`M156 ${126 + i * 38}h${[118, 100, 82, 66, 48][i]}`} strokeWidth={i ? 2 : 4} />
      </g>
    ))}
    <path d="M288 126c40 0 50 14 50 44" pathLength={1} className="as-send" />
    <g className="as-who"><circle cx="338" cy="210" r="34" className="as-soft" /><circle cx="338" cy="203" r="8" /><path d="M323 226c2-9 8-12 15-12s13 3 15 12" /></g>
  </Frame>
);

export const SCENES = [Scribe, Ask, Wound, Claims];
