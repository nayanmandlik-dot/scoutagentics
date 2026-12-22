'use client';

import './first-agent.css';
import type { ReactNode } from 'react';
import { openBooking } from '../ds/booking';
import Icon from '../ds/Icon';

const WIDTH = 470;
const ICONS = {
  person: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.5-6 8-6s8 2 8 6',
  text: 'M5 7h14M5 12h14M5 17h9',
  cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  shield: 'M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6zM9 12l2 2 4-4',
  route: 'M6 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM18 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8.5 18.5H15a3.25 3.25 0 0 0 0-6.5H9a3.25 3.25 0 0 1 0-6.5h6.5',
  play: 'M8 5l11 7-11 7z',
  chart: 'M4 20h16M7 16v-5M12 16V6M17 16v-8',
  pulse: 'M3 12h4l3-7 4 14 3-7h4',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  plus: 'M12 5v14M5 12h14',
  nodes: 'M12 9.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM5 3.500a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.600zM19 3.500a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.600zM5 17a1.8 1.8 0 1 0 0 3.600A1.8 1.8 0 0 0 5 17zM19 17a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.600zM6.5 6.500l3.5 3.500M17.5 6.500L14 10M6.5 17.500L10 14M17.5 17.500L14 14',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.500a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 11.900v.2',
  sort: 'M4 6.500h16M4 12h11M4 17.500h6',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
};
export type Label = { icon: keyof typeof ICONS; text: string; width: number };

/** Agent Studio: what people enter flows in on the left; what governs the agent leads to production on the right. */
const IDEA: Label[] = [
  { icon: 'person', text: 'Name', width: 106 },
  { icon: 'text', text: 'Describe', width: 143 },
  { icon: 'cube', text: 'Model and tone', width: 197 },
  { icon: 'plug', text: 'Tools', width: 116 },
];
const PRODUCTION: Label[] = [
  { icon: 'shield', text: 'Guardrails', width: 161 },
  { icon: 'route', text: 'Traceability', width: 179 },
  { icon: 'person', text: 'Owner', width: 116 },
  { icon: 'play', text: 'Production', width: 161 },
];
const ROWS = [84, 214, 346, 476];

/** Faint circuit lines behind the labels. */
const BACKGROUND = {
  left: { lines: 'M0 18H100L192 110H196M0 39H154L238 123H307M40 60H127L166 99H168M0 81H295L349 135H351M40 102H229L291 164H340M40 123H99L154 178H287M0 144H253L301 192H388M0 165H174L214 205H419M0 186H96L129 219H268M0 207H155L181 233H219M40 228H204L222 246H243M0 249H276L287 260H418M0 270H204L208 274H335M0 291H217L221 287H386M0 312H353L364 301H406M0 333H326L345 314H382M40 354H339L365 328H383M0 375H202L233 344H235M0 396H248L289 355H395M40 417H377L406 388H408M40 438H169L224 383H358M0 459H277L340 396H412M40 480H133L186 427H188M0 501H97L174 424H204M0 522H241L287 476H289M0 543H159L251 451H417', ends: [[196, 110], [307, 123], [168, 99], [351, 135], [340, 164], [287, 178], [388, 192], [419, 205], [268, 219], [219, 233], [243, 246], [418, 260], [335, 274], [386, 287], [406, 301], [382, 314], [383, 328], [235, 344], [395, 355], [408, 388], [358, 383], [412, 396], [188, 427], [204, 424], [289, 476], [417, 451]] },
  right: { lines: 'M430 18H289L197 110H190M430 39H366L282 123H49M470 60H370L296 134H294M470 81H283L213 151H194M430 102H377L315 164H193M470 123H334L279 178H177M470 144H283L241 186H239M470 165H316L276 205H93M470 186H325L292 219H213M470 207H343L317 233H235M470 228H276L258 246H44M430 249H282L271 260H220M470 270H338L334 274H108M470 291H338L334 287H287M430 312H359L348 301H319M470 333H257L238 314H164M470 354H139L113 328H74M470 375H375L342 342H189M470 396H376L335 355H114M470 417H284L236 369H133M470 438H357L302 383H89M430 459H350L287 396H220M470 480H249L179 410H144M430 501H262L194 433H192M430 522H305L220 437H132M470 543H293L216 466H214', ends: [[190, 110], [49, 123], [294, 134], [194, 151], [193, 164], [177, 178], [239, 186], [93, 205], [213, 219], [235, 233], [44, 246], [220, 260], [108, 274], [287, 287], [319, 301], [164, 314], [74, 328], [189, 342], [114, 355], [133, 369], [89, 383], [220, 396], [144, 410], [192, 433], [132, 437], [214, 466]] },
};

export function Traces({ side, labels }: { side: 'left' | 'right'; labels: Label[] }) {
  const right = side === 'right';
  const x = (value: number) => (right ? WIDTH - value : value);
  const { lines, ends } = BACKGROUND[side];
  return (
    <svg className={`fx-art fx-${side}`} viewBox={`0 0 ${WIDTH} 560`} aria-hidden="true" focusable="false">
      <path className="fx-faint" d={lines} />
      {ends.map(([cx, cy]) => <circle key={`${cx}-${cy}`} className="fx-faint" cx={cx} cy={cy} r={2.6} />)}
      {labels.map(({ icon, text, width }, i) => {
        const y = ROWS[i];
        const start = 62 + (i % 2) * 30;
        const target = 280 + (y - 280) * 0.12;
        const drop = Math.abs(y - target);
        const bend = Math.min(start + width + 14, 430 - drop);
        const d = `M${x(start + width)} ${y}H${x(bend).toFixed(0)}L${x(bend + drop).toFixed(0)} ${target.toFixed(0)}H${x(WIDTH + 20)}`;
        return (
          <g key={text}>
            <path className="fx-halo" d={d} />
            <path className="fx-line" d={d} />
            <path className="fx-pulse" pathLength={1} d={d} style={{ animationDelay: `${i * -1.3}s` }} />
            <g transform={`translate(${right ? x(start) - width : start} ${y - 22})`}>
              <rect className="fx-label" width={width} height={44} rx={22} />
              <path className="fx-icon" d={ICONS[icon]} transform="translate(15 11) scale(.92)" />
              <text x={46} y={28}>{text}</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

type Props = {
  title?: ReactNode; lead?: ReactNode; action?: string; points?: string[]; left?: Label[]; right?: Label[];
  /** Mid-page version: only the heading and one button, on a lower panel. */
  short?: boolean;
};

/** Closing section with lines running in from both sides. Shared by Agent Studio (the defaults), Mission Control and Event Intelligence. */
export default function FirstAgent({
  title = <>Build your first<br />{' agent '}<span>today.</span></>,
  lead = <>Go from idea to a governed, production-ready <span>agent — fast.</span></>,
  action = 'See Agent Studio in Action',
  points = ['Built by anyone', 'Governed by default', 'Production-ready'],
  left = IDEA,
  right = PRODUCTION,
  short = false,
}: Props) {
  return (
    <section className={short ? 'fx fx-short' : 'fx'} aria-labelledby="first-agent-title">
      <div className="container">
        <div className="fx-board">
          <Traces side="left" labels={left} />
          <Traces side="right" labels={right} />
          <div className="fx-middle">
            <h2 id="first-agent-title">{title}</h2>
            {!short && <p className="fx-lead">{lead}</p>}
            <div className="fx-actions">
              <button type="button" className="fx-main" title="Book a 30-min Call" onClick={openBooking}>{action}<Icon name="arrow" /></button>
              {!short && (
                <a href="/contact-us.html" className="fx-expert" title="Talk to an Expert">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 5h16v11H9l-5 4z" /></svg>Talk to an Expert
                </a>
              )}
            </div>
            {!short && points.length > 0 && <ul className="fx-points">{points.map((point) => <li key={point}>{point}</li>)}</ul>}
          </div>
        </div>
      </div>
    </section>
  );
}
