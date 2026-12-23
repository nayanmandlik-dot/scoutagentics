/**
 * Background of the hook banners: small dots joined by thin lines, a few of them carrying the target of Scout's logo.
 * Every dot floats around its own fixed place, so they stay evenly spread. The mouse draws lines to the dots near it.
 * Draws on the canvas for as long as it is on screen; returns a function that stops it.
 */
const REACH = 150; // two dots closer than this are joined by a line

type Dot = { hx: number; hy: number; x: number; y: number; far: number; phase: number; pace: number; r: number };

export function networkDots(canvas: HTMLCanvasElement) {
  const box = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  if (!box || !ctx) return () => {};
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dots: Dot[] = [];
  let w = 0, h = 0, frame = 0, last = 0, time = 0;
  let mouse: { x: number; y: number } | null = null;

  const line = (ax: number, ay: number, bx: number, by: number, reach: number, light: number) => {
    const gap = Math.hypot(ax - bx, ay - by);
    if (gap > reach) return;
    ctx.strokeStyle = `rgba(92, 214, 242, ${light * (1 - gap / reach)})`;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  };
  const target = ({ x, y }: Dot, turn: number) => {
    ctx.strokeStyle = 'rgba(139, 233, 251, .7)';
    for (const from of [turn, turn + Math.PI]) { ctx.beginPath(); ctx.arc(x, y, 15, from, from + 1.9); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(x, y, 9, 0, 6.29);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { ctx.moveTo(x + dx * 6, y + dy * 6); ctx.lineTo(x + dx * 21, y + dy * 21); }
    ctx.stroke();
  };
  const show = () => {
    for (const d of dots) { d.x = d.hx + d.far * Math.sin(time * d.pace + d.phase); d.y = d.hy + d.far * Math.sin(time * d.pace * 0.77 + d.phase * 2.3); }
    ctx.clearRect(0, 0, w, h); ctx.lineWidth = 1.2;
    dots.forEach((a, i) => {
      for (let j = i + 1; j < dots.length; j++) line(a.x, a.y, dots[j].x, dots[j].y, REACH, 0.5);
      if (mouse) line(a.x, a.y, mouse.x, mouse.y, 190, 0.95);
    });
    dots.forEach((d, i) => {
      ctx.fillStyle = 'rgba(150, 236, 252, .85)'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.29); ctx.fill();
      if (i % 11 === 0) target(d, time * 0.5 + i);
    });
  };
  const spread = (count: number) => {
    dots = [];
    while (dots.length < count) {
      const marked = dots.length % 11 === 0;
      const edge = marked ? 36 : 12;
      // the emptiest of a few random places
      const places = Array.from({ length: 12 }, () => ({ hx: edge + Math.random() * (w - 2 * edge), hy: edge + Math.random() * (h - 2 * edge) }));
      const room = (p: { hx: number; hy: number }) => Math.min(1e4, ...dots.map((d) => Math.hypot(d.hx - p.hx, d.hy - p.hy)));
      const place = places.reduce((a, b) => (room(b) > room(a) ? b : a));
      dots.push({ ...place, x: 0, y: 0, far: marked ? 9 : 16 + Math.random() * 10, phase: Math.random() * 6.29, pace: 0.28 + Math.random() * 0.24, r: 1.2 + Math.random() * 1.6 });
    }
  };
  const size = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const [ow, oh] = [w, h];
    w = box.clientWidth; h = box.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(74, Math.max(22, (w * h) / 6200)));
    if (ow && dots.length === count) dots.forEach((d) => { d.hx *= w / ow; d.hy *= h / oh; });
    else spread(count);
    show();
  };
  const tick = (now: number) => {
    time += Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    show(); frame = requestAnimationFrame(tick);
  };
  const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; const b = box.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top }; };
  const leave = () => { mouse = null; };
  const fit = new ResizeObserver(size);
  fit.observe(box);
  const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting && !still) { last = performance.now(); frame = requestAnimationFrame(tick); } });
  seen.observe(box);
  if (!still) { box.addEventListener('pointermove', move); box.addEventListener('pointerleave', leave); }
  return () => { cancelAnimationFrame(frame); fit.disconnect(); seen.disconnect(); box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave); };
}
