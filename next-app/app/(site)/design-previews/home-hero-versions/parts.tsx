import type { ReactNode } from 'react';
import DemoButton from '../../../../components/ds/DemoButton';
import Icon, { type IconName } from '../../../../components/ds/Icon';
import TrialButton from '../../../../components/ds/TrialButton';
import PlayInView from '../../../../components/eis/PlayInView';
import { trust } from '../../../../data/home';

/* The words are the home page's own, unchanged. */
export const POINTS: [IconName, string][] = [['check', 'Explainable AI'], ['shield', 'Enterprise-grade security'], ['eye', 'Full auditability']];

export const Points = () => <ul className="hh-points">{POINTS.map(([icon, text]) => <li key={text}><Icon name={icon} />{text}</li>)}</ul>;

export const Copy = ({ children }: { children?: ReactNode }) => (
  <div className="hh-copy">
    <h1 className="hh-badge">Governing AI agents responsibly</h1>
    <h2>Build, Deploy &amp;<br />Command AI Agents <span>With Confidence</span></h2>
    <p className="hh-desc">
      Scout is a governed AI platform for <strong>governing AI agents responsibly</strong>, helping organizations confidently build, deploy, and command AI agents from a centralized Mission Control. Whether you&apos;re identifying your first AI use case, building intelligent agents, or transforming operational data into action, Scout provides the <strong>governance, visibility, and control</strong> to make AI work — responsibly.
    </p>
    <p className="hh-trusted">Trusted by teams adopting AI across enterprises, SaaS, and cloud-first organizations.</p>
    <div className="hh-cta">
      <DemoButton className="hh-btn hh-btn-main">Schedule a Demo<Icon name="arrow" /></DemoButton>
      <TrialButton className="hh-btn">Explore the Platform</TrialButton>
    </div>
    {children}
  </div>
);

export const Gartner = () => (
  <div className="hh-gartner">
    <div><strong>Gartner<sup>.</sup></strong><span>COOL<br />VENDOR</span><em>2026</em></div>
    <p>Scout recognized as a <strong>Cool Vendor by Gartner</strong> in &ldquo;Coolest Vendor Innovations in AI for IT Operations, 2026&rdquo; report<small>COOL VENDORS is a trademark of Gartner, Inc. and/or its affiliates.</small></p>
  </div>
);

export const Certs = () => (
  <div className="hh-certs">
    <p>TRUSTED AND CERTIFIED</p>
    <ul>
      {trust.map((t) => {
        const body = <><img src={t.image} alt="" /><span><strong>{t.title}</strong>{t.text}</span></>;
        return <li key={t.title}>{t.href ? <a href={t.href} target="_blank" rel="noopener">{body}</a> : <div>{body}</div>}</li>;
      })}
    </ul>
  </div>
);

export const Hero = ({ name, children, foot }: { name: string; children: ReactNode; foot?: ReactNode }) => (
  <section className={`hh hh-${name}`}>
    <PlayInView className="sc-wrap hh-play">
      <div className="hh-halves">{children}</div>
      {foot && <div className="hh-foot">{foot}</div>}
    </PlayInView>
  </section>
);

/* The Scout target, measured from the home page's film: radius, start and end angle (clockwise from the right), dot at the end. */
type Arc = [r: number, from: number, to: number, endDot?: boolean];
const GROUPS: Arc[][] = [
  [[143, 155, 213.5, true], [148.5, 296, 321, true], [145, 40, 132.5, true]],
  [[113, 217, 316, true], [104, 68, 113, true]],
  [[93.5, 154, 283, true], [66, 21.5, 80]],
];
const at = (r: number, deg: number) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)].map((n) => n.toFixed(2)).join(' ');
const DOT = 5;

export function Target({ id }: { id: string }) {
  return (
    <svg className="hh-target" viewBox="-182 -182 364 364" fill="none" aria-hidden="true">
      <defs><linearGradient id={id} x1="-120" y1="-150" x2="120" y2="150" gradientUnits="userSpaceOnUse"><stop className="hh-c1" /><stop className="hh-c2" offset=".5" /><stop className="hh-c3" offset="1" /></linearGradient></defs>
      <g stroke={`url(#${id})`} strokeLinecap="round">
        <circle className="hh-draw" r="128" pathLength="100" /><circle className="hh-draw" r="80" pathLength="100" />
        {GROUPS.map((arcs, g) => (
          <g key={g} className={`hh-turn hh-turn-${g}`}>
            {arcs.map(([r, from, to, endDot]) => {
              const trim = (DOT / r) * (180 / Math.PI), a = from + trim, b = endDot ? to - trim : to;
              return (
                <g key={r}>
                  <path className="hh-draw" pathLength="100" d={`M${at(r, a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${at(r, b)}`} />
                  <circle r={DOT} transform={`translate(${at(r, from)})`} />{endDot && <circle r={DOT} transform={`translate(${at(r, to)})`} />}
                </g>
              );
            })}
          </g>
        ))}
      </g>
      {/* a straight line has no height, so it takes a plain colour instead of the gradient */}
      <path className="hh-cross" d="M0 -174V-30M0 30V174M-174 0H-30M30 0H174" strokeLinecap="round" />
      <rect className="hh-core" x="-12" y="-12" width="24" height="24" rx="3" />
    </svg>
  );
}
