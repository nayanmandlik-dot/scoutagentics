import { ICONS } from '../agent-studio/trace-icons';
import type { Label } from '../agent-studio/FirstAgent';

/**
 * Tablet and phone artwork for the Promise Theory panel: the labels sit in rows above (inputs) and below (results) the text,
 * and lines run from them in toward the middle. Desktop uses the side Traces instead; CSS picks which one shows.
 */
type Size = {
  name: 'tab' | 'mob';
  width: number;
  height: number;
  /** Space between the panel edge and the outer row of labels. */
  edge: number;
  font: number;
  chip: number;
  gap: number;
  rowGap: number;
  icon: number;
  pad: number;
  /** Straight run out of the label before the bend. */
  run: number;
  /** How far the lines pull in toward the centre (0 = straight down, 1 = all meet). */
  pull: number;
  /** Rise per unit of sideways travel on the bend. */
  slope: number;
};

const SIZES: Record<Size['name'], Size> = {
  tab: { name: 'tab', width: 720, height: 200, edge: 28, font: 14, chip: 36, gap: 10, rowGap: 10, icon: 0.75, pad: 12, run: 22, pull: 0.58, slope: 0.6 },
  mob: { name: 'mob', width: 360, height: 180, edge: 22, font: 13, chip: 32, gap: 10, rowGap: 10, icon: 0.7, pad: 11, run: 16, pull: 0.6, slope: 0.7 },
};

/** Pill width at the given font size; Label.width is measured for the 16px desktop pill (46px before the text, ~18px after). */
const textX = (s: Size) => s.pad + 24 * s.icon + 8;
const chipWidth = (label: Label, s: Size) => Math.round(textX(s) + ((label.width - 64) * s.font) / 16 + 15);

/** Small deterministic generator, so server and client draw the same background. */
function seeded(seed: number) {
  let n = seed;
  return () => {
    n = (n * 1103515245 + 12345) % 2147483648;
    return n / 2147483648;
  };
}

/** Faint circuit lines that run in from the outer edge, each ending in a dot. */
function background(s: Size, side: 'top' | 'bottom', seed: number) {
  const rand = seeded(seed);
  const y = (d: number) => (side === 'top' ? d : s.height - d);
  const paths: string[] = [];
  const dots: [number, number][] = [];
  const step = s.name === 'tab' ? 24 : 20;
  for (let x0 = 8; x0 < s.width; x0 += step) {
    if (rand() < 0.22) continue;
    const x = x0 + Math.round(rand() * 8);
    const start = Math.round(rand() * s.height * 0.25);
    const bend = start + 12 + Math.round(rand() * s.height * 0.3);
    const jog = Math.round((rand() < 0.5 ? -1 : 1) * (8 + rand() * 18));
    const end = Math.min(bend + Math.abs(jog) + 10 + Math.round(rand() * s.height * 0.35), s.height - 6);
    paths.push(`M${x} ${y(start)}V${y(bend)}L${x + jog} ${y(bend + Math.abs(jog))}V${y(end)}`);
    dots.push([x + jog, y(end)]);
  }
  return { d: paths.join(''), dots };
}

export function PromiseStack({ labels, rows, side, size, seed }: {
  labels: Label[];
  /** Label indexes per row, top to bottom as drawn. */
  rows: number[][];
  side: 'top' | 'bottom';
  size: Size['name'];
  seed: number;
}) {
  const s = SIZES[size];
  const rowsTop = side === 'top'
    ? rows.map((_, i) => s.edge + i * (s.chip + s.rowGap))
    : rows.map((_, i) => s.height - s.edge - (rows.length - i) * s.chip - (rows.length - 1 - i) * s.rowGap);
  const chips = rows.flatMap((row, r) => {
    const widths = row.map((i) => chipWidth(labels[i], s));
    let x = (s.width - widths.reduce((a, b) => a + b, 0) - s.gap * (row.length - 1)) / 2;
    return row.map((i, k) => {
      const chip = { label: labels[i], x, y: rowsTop[r], w: widths[k], row: r };
      x += widths[k] + s.gap;
      return chip;
    });
  });

  // Lines leave the row next to the text and bend in toward the centre.
  const lineRow = side === 'top' ? rows.length - 1 : 0;
  const edgeY = side === 'top' ? rowsTop[lineRow] + s.chip : rowsTop[lineRow];
  const reach = side === 'top' ? s.height - edgeY : edgeY;
  const y = (d: number) => Math.round(side === 'top' ? edgeY + d : edgeY - d);
  const lines = chips.filter((c) => c.row === lineRow).map((c) => {
    const cx = c.x + c.w / 2;
    const tx = s.width / 2 + (cx - s.width / 2) * (1 - s.pull);
    const fall = Math.abs(cx - tx) * s.slope;
    const points: [number, number][] = [[cx, y(0)], [cx, y(s.run)], [tx, y(s.run + fall)], [tx, y(reach)]];
    if (side === 'bottom') points.reverse(); // pulses always travel from inputs, through the text, to results
    return points.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)} ${py}`).join('');
  });

  const faint = background(s, side, seed);
  return (
    <svg className={`fx-stack fx-stack-${s.name} fx-stack-${side}`} viewBox={`0 0 ${s.width} ${s.height}`} aria-hidden="true" focusable="false">
      <path className="fx-faint" d={faint.d} />
      {faint.dots.map(([cx, cy]) => <circle key={`${cx}-${cy}`} className="fx-faint" cx={cx} cy={cy} r={2.2} />)}
      {lines.map((d, i) => (
        <g key={d}>
          <path className="fx-halo" d={d} />
          <path className="fx-line" d={d} />
          <path className="fx-pulse" pathLength={1} d={d} style={{ animationDelay: `${i * -1.3}s` }} />
        </g>
      ))}
      {chips.map(({ label, x, y: top, w }) => (
        <g key={label.text} transform={`translate(${x.toFixed(1)} ${top})`}>
          <rect className="fx-label" width={w} height={s.chip} rx={s.chip / 2} />
          <path className="fx-icon" d={ICONS[label.icon]} transform={`translate(${s.pad} ${(s.chip - 24 * s.icon) / 2}) scale(${s.icon})`} />
          <text x={textX(s)} y={s.chip / 2 + s.font * 0.36}>{label.text}</text>
        </g>
      ))}
    </svg>
  );
}
