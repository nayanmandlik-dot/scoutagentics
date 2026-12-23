import type { CSSProperties } from 'react';

export const n = (i: number) => ({ '--n': i }) as CSSProperties;
export const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
const art = { className: 'hw-art', viewBox: '0 0 240 130', ...base };

/** A spoken visit becomes a written note, with a mark for the reviewer. */
const Note = () => (
  <svg {...art}>
    {[8, 18, 28, 14, 24, 10].map((h, i) => <path key={i} d={`M${24 + i * 11} ${65 - h}v${2 * h}`} className="hw-voice" style={n(i)} />)}
    <path d="M94 65h22" className="hw-faint" />
    <path d="M130 12h58l24 24v82h-82z" className="hw-soft" /><path d="M188 12v24h24" />
    {[48, 40, 52, 30].map((w, i) => <path key={i} d={`M145 ${48 + i * 15}h${w}`} pathLength={1} className="hw-write" style={n(i)} />)}
    <g className="hw-tick"><circle cx="212" cy="112" r="13" /><path d="m206 112 4.500 4.500 8-9" /></g>
  </svg>
);

/** One question reaches four connected sources. */
const LINKS = ['M36 26h30q12 0 18 10l12 14', 'M36 104h30q12 0 18-10l12-14', 'M204 26h-30q-12 0-18 10l-12 14', 'M204 104h-30q-12 0-18-10l-12-14'];
const Data = () => (
  <svg {...art}>
    {LINKS.map((d, i) => <g key={d} style={n(i)}><path d={d} className="hw-faint" /><path d={d} pathLength={1} className="hw-go" /></g>)}
    {[[24, 26], [24, 104], [216, 26], [216, 104]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="12" className="hw-soft" /><circle cx={x} cy={y} r="4" className="hw-dot" /></g>)}
    <circle cx="120" cy="65" r="31" className="hw-soft hw-beat" /><circle cx="117" cy="62" r="11" /><path d="m125 70 9 9" strokeWidth="3" />
  </svg>
);

/** A photo is framed, the outline is traced and its width is measured. */
const Wound = () => (
  <svg {...art}>
    <path d="M56 32V14h20M184 32V14h-20M56 98v18h20M184 98v18h-20" />
    <path d="M94 58c4-20 28-26 46-19s24 24 12 36-30 14-44 8-17-13-14-25z" className="hw-soft hw-nostroke" />
    <path d="M94 58c4-20 28-26 46-19s24 24 12 36-30 14-44 8-17-13-14-25z" pathLength={1} className="hw-trace" />
    <g className="hw-measure"><path d="M93 101h65M93 96v10M158 96v10" /></g>
  </svg>
);

/** Loose claims are put in order. */
const Claims = () => (
  <svg {...art}>
    {[96, 76, 58, 42].map((w, i) => (
      <g key={i} className="hw-slip" style={{ '--n': i, '--x': `${[26, -14, 38, 12][i]}px`, '--r': `${[-7, 6, -5, 8][i]}deg` } as CSSProperties}>
        <rect x="46" y={10 + i * 29} width="148" height="22" rx="6" className="hw-soft" /><circle cx="60" cy={21 + i * 29} r="4" className="hw-dot" /><path d={`M74 ${21 + i * 29}h${w}`} />
      </g>
    ))}
  </svg>
);

/* The healthcare page's own words, unchanged. */
export const STARTS = [
  { tone: 'indigo', team: 'Medical groups', title: 'Draft encounter notes for review', agent: 'Start with AIScriber.', Art: Note },
  { tone: 'cyan', team: 'Care coordination and quality teams', title: 'Query connected clinical data', agent: 'Start with Aria.', Art: Data },
  { tone: 'teal', team: 'Telehealth, home health, post-acute', title: 'Standardize wound documentation', agent: 'Start with the Wound Assessment Assistant.', Art: Wound },
  { tone: 'amber', team: 'Revenue cycle and billing', title: 'Organize denied-claim review', agent: 'Start with the Denial Management Agent.', Art: Claims },
];
