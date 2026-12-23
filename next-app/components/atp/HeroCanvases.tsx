'use client';

import { useRef } from 'react';
import { useLiveCanvas, type Draw } from './useLiveCanvas';

/* The points on the globe and the lines between neighbours: always the same pattern. */
const N = 150;
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const DOTS = Array.from({ length: N }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / N + (rnd() - 0.5) * 0.05, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996 + (rnd() - 0.5) * 0.35;
  return [Math.cos(a) * r, y, Math.sin(a) * r] as const;
});
const LINKS = DOTS.flatMap((p, i) => DOTS.slice(i + 1).flatMap((q, j) => (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.42 ? [[i, i + 1 + j] as const] : [])));

/** A slowly turning glass globe with a network on it. It fills 90% of its canvas; the rest is glow. */
const globe: Draw = (g, w, h, t) => {
  const cx = w / 2, cy = h / 2, R = w * 0.45, turn = t * 0.12, s = Math.sin(turn), c = Math.cos(turn), st = Math.sin(0.32), ct = Math.cos(0.32);
  const disc = (fill: CanvasGradient, r = R) => { g.fillStyle = fill; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); };
  const shade = (x: number, y: number, r0: number, r1: number, stops: [number, string][]) => { const f = g.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, k]) => f.addColorStop(o, k)); return f; };
  disc(shade(cx, cy, R * 0.96, w / 2, [[0, 'rgba(56,213,245,.55)'], [1, 'rgba(56,213,245,0)']]), w / 2);
  disc(shade(cx, cy, 0, R, [[0, '#0a49c9'], [0.45, '#06309a'], [0.78, '#0650b4'], [0.93, '#12a3dc'], [1, '#7deafd']]));
  const P = DOTS.map(([x, y, z]) => { const X = x * c + z * s, Z = z * c - x * s; return [cx + X * R, cy + (y * ct - Z * st) * R, y * st + Z * ct] as const; });
  // lines, from the far side to the near side
  for (const [from, to, look, width] of [[-2, 0, 'rgba(110,205,250,.13)', 0.8], [0, 0.55, 'rgba(130,232,253,.4)', 0.9], [0.55, 2, 'rgba(170,242,255,.62)', 1.1]] as const) {
    g.strokeStyle = look; g.lineWidth = width; g.beginPath();
    for (const [i, j] of LINKS) { const z = (P[i][2] + P[j][2]) / 2; if (z >= from && z < to) { g.moveTo(P[i][0], P[i][1]); g.lineTo(P[j][0], P[j][1]); } }
    g.stroke();
  }
  P.forEach(([x, y, z], i) => {
    if (z < 0) return;
    const hub = i % 6 === 0;
    if (hub) {
      const r = R * 0.125 * (0.8 + 0.35 * Math.sin(t * 1.3 + i)) * Math.min(1, z * 2.4);
      if (r > 0.5) { g.fillStyle = shade(x, y, 0, r, [[0, 'rgba(235,253,255,1)'], [0.22, 'rgba(125,234,253,.75)'], [1, 'rgba(56,213,245,0)']]); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    }
    g.fillStyle = `rgba(215,249,255,${(0.35 + z * 0.65).toFixed(2)})`; g.beginPath(); g.arc(x, y, R * (hub ? 0.017 : 0.011), 0, 7); g.fill();
  });
  // glass: light from the top left, a bright pool where it meets the stand
  disc(shade(cx - R * 0.42, cy - R * 0.62, 0, R * 0.95, [[0, 'rgba(225,250,255,.5)'], [0.35, 'rgba(150,230,255,.16)'], [1, 'rgba(150,230,255,0)']]));
  disc(shade(cx, cy + R * 1.05, 0, R * 0.8, [[0, 'rgba(90,232,255,.6)'], [1, 'rgba(56,213,245,0)']]));
  g.strokeStyle = 'rgba(190,246,255,.75)'; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, R - 0.7, 0, 7); g.stroke();
};

/** Two soft waves of dots along the bottom of the section. */
const waves: Draw = (g, w, h, t) => {
  const step = w < 700 ? 6 : 7, rows = 18;
  for (let j = 0; j < rows; j++) {
    const near = j / (rows - 1), size = 0.9 + near * 0.8;
    for (const [side, look] of [[0, '64,170,255'], [1, '66,226,232']] as const) {
      // each half fades out towards the middle, in five steps
      for (let k = 0; k < 5; k++) {
        g.fillStyle = `rgba(${look},${((0.78 - k * 0.15) * (0.35 + 0.65 * Math.sin(Math.PI * (0.15 + near * 0.75)))).toFixed(3)})`;
        for (let x = k * w * 0.11 + (j % 3) * 2.3; x < (k + 1) * w * 0.11; x += step) {
          const X = side ? w - x : x, a = X * 0.0052 + side * 2.1;
          const y = h * 0.42 + near * h * 0.5 + Math.sin(a + t * 0.32 + near * 1.5) * h * 0.24 * (1 - near * 0.35) + Math.sin(a * 2.3 - t * 0.22 + near * 2.4) * h * 0.07;
          g.fillRect(X, y, size, size);
        }
      }
    }
  }
};

export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useLiveCanvas(ref, globe, 40);
  return <canvas ref={ref} className="tf-globe" />;
}

export function Waves() {
  const ref = useRef<HTMLCanvasElement>(null);
  useLiveCanvas(ref, waves, 30);
  return <canvas ref={ref} className="tf-waves" aria-hidden="true" />;
}
