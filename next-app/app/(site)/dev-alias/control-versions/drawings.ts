/** What a drawing knows: its size, seconds since it was first seen, and the pointer (px, null when away). */
export type Scene = { ctx: CanvasRenderingContext2D; w: number; h: number; t: number; at: { x: number; y: number } | null };

const TAU = Math.PI * 2;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => { const k = clamp(v); return k * k * (3 - 2 * k); };
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join()})`;
const CYAN = [56, 213, 245], PALE = [139, 233, 251], AMBER = [251, 191, 36], GREY = [120, 146, 160];

/** 1. A wide dial over the words. It turns up by itself, then follows the pointer. */
export function dial() {
  let value = 0;
  return ({ ctx, w, h, t, at }: Scene) => {
    const r = Math.min(w * (w < 700 ? 0.46 : 0.42), 560), cx = w / 2, cy = r + (w < 700 ? 40 : 64), n = w < 700 ? 73 : 145;
    const goal = at && at.y < h ? clamp(Math.atan2(at.x - cx, Math.max(cy - at.y, 1)) / Math.PI + 0.5) : 0.72 + Math.sin(t * 0.45) * 0.1;
    value += (goal * ease(t / 2.6) - value) * 0.05;
    ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const p = i / (n - 1), a = Math.PI * (1 + p), near = Math.exp(-(((p - value) * 17) ** 2)), on = clamp((value - p) * 40 + 0.5);
      const inner = r - 14 - near * r * 0.055, outer = r + near * r * 0.03;
      ctx.globalAlpha = (0.2 + on * 0.55 + near * 0.25) * ease(Math.min(p, 1 - p) * 9 + 0.12);
      ctx.strokeStyle = mix(GREY, near > 0.5 ? PALE : CYAN, Math.max(on, near));
      ctx.lineWidth = 1.6 + near * 1.2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
      ctx.stroke();
    }
  };
}

/** 2. Loose dots drift, then fall into one ordered shape. The pointer unsettles them; they always return. */
export function dots() {
  const N = 560, push = new Float32Array(N * 2);
  return ({ ctx, w, h, t, at }: Scene) => {
    const R = Math.min(w, h) * 0.43;
    for (let i = 0; i < N; i++) {
      const k = Math.sqrt((i + 0.5) / N), a = i * 2.39996 + t * 0.03, order = ease((t - 0.5 - k * 1.3) / 2.6), loose = 1 - order;
      const homeX = w / 2 + Math.cos(a) * R * k, homeY = h / 2 + Math.sin(a) * R * k;
      const x = homeX + Math.sin(i * 12.9 + t * 0.5) * R * 0.42 * loose, y = homeY + Math.cos(i * 7.3 + t * 0.4) * R * 0.42 * loose;
      let px = 0, py = 0;
      if (at) {
        const dx = homeX - at.x, dy = homeY - at.y, d = Math.hypot(dx, dy) || 1, f = Math.exp(-((d / (R * 0.3)) ** 2)) * R * 0.17;
        px = dx / d * f; py = dy / d * f;
      }
      push[i * 2] += (px - push[i * 2]) * 0.07; push[i * 2 + 1] += (py - push[i * 2 + 1]) * 0.07;
      const wave = 0.5 + 0.5 * Math.sin(k * 9 - t * 1.1);
      ctx.globalAlpha = 0.35 + 0.6 * wave * order + 0.4 * loose;
      ctx.fillStyle = mix(i % 5 ? GREY : AMBER, wave > 0.7 ? PALE : CYAN, order);
      ctx.beginPath();
      ctx.arc(x + push[i * 2], y + push[i * 2 + 1], (1.3 + 1.5 * wave * order + 0.7 * loose) * (R > 170 ? 1 : 0.8), 0, TAU);
      ctx.fill();
    }
  };
}

/** 3. Lines from every side come together at the button. */
export function lines() {
  return ({ ctx, w, h, t }: Scene) => {
    const n = w < 700 ? 13 : 19, half = w / 2, grow = ease(t / 2.4), y0 = h / 2;
    const yAt = (u: number, p: number, i: number) => { // p: 0 at the screen edge, 1 at the button
      const far = 1 - ease(p * 1.08);
      return y0 + (u * h * 0.94 + Math.sin(p * 5 + i * 0.9 + t * 0.45) * h * 0.035) * far;
    };
    for (const side of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1) - 0.5, X = (p: number) => half + side * (half - (half - 88) * p); // stops just under the button's edge
        const trace = (from: number, to: number) => {
          ctx.beginPath();
          for (let s = 0; s <= 48; s++) { const p = from + (to - from) * s / 48; ctx.lineTo(X(p), yAt(u, p, i + side)); }
          ctx.stroke();
        };
        const fade = ctx.createLinearGradient(X(0), 0, X(1), 0);
        fade.addColorStop(0, 'rgba(56,213,245,0)'); fade.addColorStop(0.3, 'rgba(56,213,245,0.3)'); fade.addColorStop(1, 'rgba(56,213,245,0.6)');
        ctx.globalAlpha = 1; ctx.strokeStyle = fade; ctx.lineWidth = 1.2;
        trace(0, grow);
        if (i % 2) continue;
        const go = (t * 0.13 + ((i * 7 + (side > 0 ? 3 : 0)) % n) / n) % 1; // a light on its way to the button
        ctx.globalAlpha = clamp((grow - go) * 8) * Math.sin(go * Math.PI) * 0.95; ctx.strokeStyle = '#a9f1fd'; ctx.lineWidth = 1.8;
        trace(go * 0.95, Math.min(1, go * 0.95 + 0.05));
      }
    }
  };
}
