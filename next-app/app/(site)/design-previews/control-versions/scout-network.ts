import type { Scene } from './drawings';

type P = { x: number; y: number };
type Branch = { pts: P[]; from: number; depth: number };
type End = P & { path: P[]; away: number; shown: boolean; open: boolean };
type Hub = P & { r: number; branches: Branch[]; ends: End[] };

const TAU = Math.PI * 2, STEP = 7, GROW = 300, SCAN = 8, SPREAD = 130; // px, px a second, seconds, px a second
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => { const k = clamp(v); return k * k * (3 - 2 * k); };
const pick = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }; // same picture every visit
const rgba = (c: string, a: number) => `rgba(${c},${a})`;
const LINE = '96,205,240', LIGHT = '214,246,255', AMBER = '251,191,36';

/** [x, y] as a share of the panel, then size. */
const WIDE = [[0.075, 0.25, 1], [0.2, 0.76, 0.72], [0.825, 0.26, 0.76], [0.93, 0.76, 1]];
const TALL = [[0.17, 0.12, 0.85], [0.85, 0.17, 0.6], [0.14, 0.84, 0.6], [0.82, 0.88, 0.85]];

function build(w: number, h: number): Hub[] {
  const tall = w < 700, unit = tall ? 0.62 : Math.min(1.1, Math.max(0.72, w / 1360));
  let seed = 3;
  const rnd = () => pick(seed++);
  return (tall ? TALL : WIDE).map(([fx, fy, size]) => {
    const hub: Hub = { x: fx * w, y: fy * h, r: 25 * size * unit, branches: [], ends: [] };
    /** A straight route that starts at `angle`, bends softly to `to`, then forks: one way on, one way turning by 45 degrees. */
    const walk = (start: P, angle: number, to: number, length: number, depth: number, before: P[]) => {
      const pts = [start];
      let { x, y } = start;
      for (let d = STEP; d <= length; d += STEP) {
        const a = angle + (to - angle) * ease(d / (34 * unit));
        x += Math.cos(a) * STEP; y += Math.sin(a) * STEP;
        pts.push({ x, y });
      }
      const path = [...before, ...pts];
      hub.branches.push({ pts, from: before.length * STEP, depth });
      if (depth === 0) {
        const inside = x > 24 && x < w - 24 && y > 24 && y < h - 24, clear = tall ? Math.abs(y / h - 0.5) > 0.27 : Math.abs(x / w - 0.5) > 0.27;
        hub.ends.push({ x, y, path, away: Math.hypot(x - hub.x, y - hub.y), shown: inside && clear, open: hub.ends.length % 2 === 0 });
        return;
      }
      const way = rnd() > 0.5 ? 1 : -1;
      walk({ x, y }, to, to, length * (0.5 + rnd() * 0.5), depth - 1, path);
      walk({ x, y }, to, to + way * TAU / 8, length * (0.6 + rnd() * 0.5), depth - 1, path);
    };
    for (let i = 0; i < 8; i++) { // the four cross lines of the mark carry on outwards, with four more between them
      const a = i * TAU / 8, r = hub.r * (i % 2 ? 1.2 : 1.36);
      walk({ x: hub.x + Math.cos(a) * r, y: hub.y + Math.sin(a) * r }, a, a, (i % 2 ? 46 + rnd() * 34 : 66 + rnd() * 50) * size * unit, 2, []);
    }
    return hub;
  });
}

/** The Scout mark: rings, cross lines, a square centre, and arcs that end in dots. */
function mark(ctx: CanvasRenderingContext2D, { x, y, r }: Hub, t: number, n: number, glow: number) {
  const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 4.6);
  halo.addColorStop(0, rgba('72,206,248', 0.5 * glow)); halo.addColorStop(0.35, rgba('56,190,240', 0.16 * glow)); halo.addColorStop(1, rgba('56,190,240', 0));
  ctx.fillStyle = halo;
  ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
  ctx.fillStyle = rgba('8,44,66', 0.88);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = ctx.fillStyle = rgba(LIGHT, 0.95);
  ctx.lineWidth = Math.max(1, r * 0.055);
  for (const k of [1, 0.62]) { ctx.beginPath(); ctx.arc(x, y, r * k, 0, TAU); ctx.stroke(); }
  ctx.beginPath();
  for (let i = 0; i < 4; i++) { const c = Math.cos(i * TAU / 4), s = Math.sin(i * TAU / 4); ctx.moveTo(x + c * r * 0.3, y + s * r * 0.3); ctx.lineTo(x + c * r * 1.3, y + s * r * 1.3); }
  ctx.stroke();
  const q = r * 0.17;
  ctx.fillRect(x - q / 2, y - q / 2, q, q);
  for (const [k, a, len, way] of [[1.17, 2.7, 0.95, 1], [1.17, 0.5, 1.1, 1], [0.81, 3.5, 1.5, -1], [0.81, 0.9, 0.8, -1]]) {
    const from = a + t * 0.22 * way + n;
    ctx.beginPath(); ctx.arc(x, y, r * k, from, from + len); ctx.stroke();
    for (const e of [from, from + len]) { ctx.beginPath(); ctx.arc(x + Math.cos(e) * r * k, y + Math.sin(e) * r * k, r * 0.07, 0, TAU); ctx.fill(); }
  }
}

/** 4. Scout targets watching a network of agents: signals come in, and each scan finds an issue and puts it right. */
export function scout() {
  let hubs: Hub[] = [], size = '';
  return ({ ctx, w, h, t }: Scene) => {
    if (size !== `${w}x${h}`) { size = `${w}x${h}`; hubs = build(w, h); }
    ctx.lineCap = ctx.lineJoin = 'round';
    hubs.forEach((hub, n) => {
      const grown = Math.max(0, t - 0.2 - n * 0.18) * GROW, since = t - 3 - n * 1.9;
      const tau = ((since % SCAN) + SCAN) % SCAN, turn = Math.floor(since / SCAN), ring = tau * SPREAD, reach = 330 * hub.r / 25;

      for (let depth = 2; depth >= 0; depth--) { // one path for each thickness keeps this light
        ctx.beginPath();
        for (const b of hub.branches) {
          const seen = Math.min(b.pts.length, Math.floor((grown - b.from) / STEP));
          if (b.depth !== depth || seen < 2) continue;
          ctx.moveTo(b.pts[0].x, b.pts[0].y);
          for (let i = 1; i < seen; i++) ctx.lineTo(b.pts[i].x, b.pts[i].y);
        }
        ctx.strokeStyle = rgba(LINE, 0.05 + depth * 0.045); ctx.lineWidth = 4 + depth * 2; ctx.stroke();
        ctx.strokeStyle = rgba(LINE, 0.36 + depth * 0.2); ctx.lineWidth = 0.8 + depth * 0.4; ctx.stroke();
      }

      if (since > 0 && ring < reach) { // the scan
        ctx.strokeStyle = rgba(LINE, 0.34 * (1 - ring / reach) * ease(tau * 2)); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(hub.x, hub.y, hub.r * 1.3 + ring, 0, TAU); ctx.stroke();
      }

      for (const e of hub.ends) { // the agents
        const on = clamp((grown - e.path.length * STEP) / 60), passed = since > 0 ? Math.exp(-(((ring + hub.r * 1.3 - e.away) / 26) ** 2)) : 0;
        if (!on) continue;
        const color = rgba(passed > 0.4 ? LIGHT : LINE, (0.72 + passed * 0.28) * on);
        ctx.beginPath(); ctx.arc(e.x, e.y, ((e.open ? 2.9 : 2.2) + passed * 1.3) * on, 0, TAU);
        ctx.fillStyle = e.open ? '#0a3a56' : color; ctx.fill(); // open and filled dots, as in the mark
        if (e.open) { ctx.strokeStyle = color; ctx.lineWidth = 1.2; ctx.stroke(); }
      }

      const shown = hub.ends.filter((e) => e.shown);
      if (shown.length && since > -2) { // the issue: amber, then found, locked on and put right
        const issue = (k: number) => shown[Math.floor(pick(k * 7.3 + n * 31) * shown.length)];
        const e = issue(turn), after = tau - (e.away - hub.r * 1.3) / SPREAD;
        if (since > 0 && after < 3) {
          const lock = ease(after / 0.55), fixed = ease((after - 0.7) / 0.5), out = 1 - ease((after - 2.1) / 0.8), color = fixed > 0.5 ? '120,232,255' : AMBER;
          ctx.fillStyle = rgba(color, out); ctx.beginPath(); ctx.arc(e.x, e.y, 3.6, 0, TAU); ctx.fill();
          ctx.fillStyle = rgba(color, 0.16 * out); ctx.beginPath(); ctx.arc(e.x, e.y, 10, 0, TAU); ctx.fill();
          if (after > 0) {
            const r = 27 - lock * 14;
            ctx.strokeStyle = rgba(color, lock * out); ctx.lineWidth = 1.5; ctx.beginPath();
            for (let i = 0; i < 4; i++) {
              const a = i * TAU / 4 + (1 - lock) * 0.8;
              ctx.moveTo(e.x + Math.cos(a + 0.35) * r, e.y + Math.sin(a + 0.35) * r); ctx.arc(e.x, e.y, r, a + 0.35, a + TAU / 4 - 0.35);
              ctx.moveTo(e.x + Math.cos(a) * (r - 3), e.y + Math.sin(a) * (r - 3)); ctx.lineTo(e.x + Math.cos(a) * (r + 4), e.y + Math.sin(a) * (r + 4));
            }
            ctx.stroke();
          }
        }
        const next = issue(turn + 1), rise = ease((tau - (SCAN - 1.6)) / 1.2); // the next one appears before its scan starts
        if (rise > 0) { ctx.fillStyle = rgba(AMBER, rise); ctx.beginPath(); ctx.arc(next.x, next.y, 3.6 * rise, 0, TAU); ctx.fill(); ctx.fillStyle = rgba(AMBER, 0.16 * rise); ctx.beginPath(); ctx.arc(next.x, next.y, 10, 0, TAU); ctx.fill(); }
      }

      for (let s = 0; s < 4 && t > 2.4; s++) { // signals on their way in
        const clock = (t - 2.4) / 3.6 + s / 4 + n * 0.13, { path } = hub.ends[Math.floor(pick(Math.floor(clock) * 3.1 + s * 17 + n * 5) * hub.ends.length)];
        const p = clock % 1, head = Math.floor((1 - p) * (path.length - 1)), tail = Math.min(path.length - 1, head + 5), a = Math.sin(p * Math.PI);
        ctx.strokeStyle = rgba(LIGHT, 0.75 * a); ctx.lineWidth = 1.8; ctx.beginPath();
        for (let i = tail; i >= head; i--) ctx.lineTo(path[i].x, path[i].y);
        ctx.stroke();
      }
    });
    hubs.forEach((hub, n) => mark(ctx, hub, t, n, ease((t - n * 0.18) / 0.8) * (0.86 + 0.14 * Math.sin(t * 1.3 + n * 2))));
  };
}
