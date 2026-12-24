import type { CSSProperties } from 'react';
import Icon from '../../../../components/ds/Icon';
import { Certs, Copy, Gartner, Hero, POINTS, Points, Target } from './parts';

/** 1. The same film in lighter, softer colours, centred in its half; both halves carry on in the strip below. */
export const Refined = () => (
  <Hero name="refined" foot={<><Gartner /><Certs /></>}>
    <Copy><Points /></Copy>
    <div className="hh-art">
      <i className="hh-glow" />
      <video autoPlay muted loop playsInline preload="auto" aria-hidden="true"><source src="/Images/Home-Hero.webm" type="video/webm" /></video>
    </div>
  </Hero>
);

/** 2. The target redrawn with thin, pale lines that draw themselves and then turn slowly. */
export const FineLines = () => (
  <Hero name="fine" foot={<Certs />}>
    <Copy><Points /><Gartner /></Copy>
    <div className="hh-art"><i className="hh-glow" /><Target id="hh-fine" /></div>
  </Hero>
);

/** 3. The right half is a bright glass panel with a white target; the Gartner note is its base. */
export const LightPanel = () => (
  <Hero name="light" foot={<Certs />}>
    <Copy><Points /></Copy>
    <div className="hh-pane"><div className="hh-art"><i className="hh-disc" /><i className="hh-disc" /><i className="hh-disc" /><Target id="hh-light" /></div><Gartner /></div>
  </Hero>
);

/** 4. Three soft rings, one for each of the three points; a light goes from ring to ring. */
const SPOTS = [{ r: 72, a: 236 }, { r: 116, a: 32 }, { r: 160, a: 116 }];
export const LabelledRings = () => (
  <Hero name="rings" foot={<Certs />}>
    <Copy><Gartner /></Copy>
    <div className="hh-art">
      <i className="hh-glow" />
      <svg viewBox="-182 -182 364 364" fill="none" aria-hidden="true">
        {[...SPOTS].reverse().map(({ r }, i) => <g key={r} style={{ '--i': 2 - i } as CSSProperties}><circle className="hh-ring" r={r} /><circle className="hh-ring-lit" r={r} /></g>)}
        <path className="hh-cross" d="M0 -40V-22M0 22V40M-40 0H-22M22 0H40" strokeLinecap="round" /><circle className="hh-cross" r="30" />
        <rect className="hh-core" x="-9" y="-9" width="18" height="18" rx="3" />
      </svg>
      <ul>
        {POINTS.map(([icon, text], i) => {
          const { r, a } = SPOTS[i], rad = (a * Math.PI) / 180;
          return <li key={text} style={{ '--i': i, left: `${(50 + (r / 3.64) * Math.cos(rad)).toFixed(2)}%`, top: `${(50 + (r / 3.64) * Math.sin(rad)).toFixed(2)}%` } as CSSProperties}><Icon name={icon} />{text}</li>;
        })}
      </ul>
    </div>
  </Hero>
);

/** 5. The target made of soft dots, with a slow wave going outwards from the centre. */
const DOT_RINGS = Array.from({ length: 13 }, (_, i) => 34 + i * 11.4);
export const DotWaves = () => (
  <Hero name="dots">
    <Copy><Points /><Certs /></Copy>
    <div className="hh-side">
      <div className="hh-art">
        <i className="hh-glow" />
        <svg viewBox="-182 -182 364 364" fill="none" aria-hidden="true">
          {DOT_RINGS.map((r, i) => {
            const gap = (2 * Math.PI * r) / Math.round((2 * Math.PI * r) / 11);
            return <g key={r} className={`hh-turn hh-turn-${i % 2}`}><circle className="hh-dots" r={r.toFixed(1)} strokeDasharray={`0 ${gap.toFixed(4)}`} strokeLinecap="round" style={{ '--i': i, strokeWidth: (1.7 + i * 0.17).toFixed(2) } as CSSProperties} /></g>;
          })}
          <path className="hh-cross" d="M0 -174V-26M0 26V174M-174 0H-26M26 0H174" strokeLinecap="round" />
          <rect className="hh-core" x="-11" y="-11" width="22" height="22" rx="3" />
        </svg>
      </div>
      <Gartner />
    </div>
  </Hero>
);
