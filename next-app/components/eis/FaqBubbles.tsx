/** The picture beside the FAQ: two glossy speech bubbles, a question and the answer being typed. Decoration only. */
export default function FaqBubbles() {
  return (
    <svg className="fsplit-talk" viewBox="0 0 400 300" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="ft-big" cx=".36" cy=".2" r=".95"><stop stopColor="#a6effc" /><stop offset=".38" stopColor="#38d5f5" /><stop offset=".78" stopColor="#1899bd" /><stop offset="1" stopColor="#0f7391" /></radialGradient>
        <radialGradient id="ft-small" cx=".34" cy=".18" r="1"><stop stopColor="#7fdcf0" /><stop offset=".45" stopColor="#2a9dbd" /><stop offset="1" stopColor="#0d5a73" /></radialGradient>
        <linearGradient id="ft-shine" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <radialGradient id="ft-floor"><stop stopColor="#38d5f5" stopOpacity=".42" /><stop offset="1" stopColor="#38d5f5" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse className="fsplit-floor" cx="190" cy="270" rx="180" ry="24" fill="url(#ft-floor)" />
      <g className="fsplit-reply">
        <path d="M330 220C338 236 350 247 366 254C342 257 318 250 302 238Z" fill="#0f6480" />
        <ellipse cx="284" cy="178" rx="92" ry="72" fill="url(#ft-small)" />
        <ellipse cx="278" cy="132" rx="46" ry="14" fill="url(#ft-shine)" opacity=".5" />
        <g fill="#f0fcff"><circle cx="268" cy="184" r="7.500" /><circle cx="294" cy="184" r="7.500" /><circle cx="320" cy="184" r="7.500" /></g>
      </g>
      <g className="fsplit-ask">
        <path d="M70 172C66 200 52 224 28 242C64 243 100 230 128 206Z" fill="#127a99" />
        <ellipse cx="148" cy="116" rx="132" ry="102" fill="url(#ft-big)" />
        <ellipse cx="136" cy="50" rx="68" ry="23" fill="url(#ft-shine)" />
        <path d="M120 92C120 72 133 61 150 61C168 61 181 73 181 90C181 113 152 113 152 137" stroke="#fff" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" /><circle cx="152" cy="169" r="11.500" fill="#fff" />
      </g>
    </svg>
  );
}
