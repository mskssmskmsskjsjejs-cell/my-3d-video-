// 2D canvas helpers. Logical frame = 1920 x 1080; everything is a pure function of time.
export type C = CanvasRenderingContext2D;
export const INK = '#140f1f';
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (k: number) => { k = clamp(k); return k * k * (3 - 2 * k); };
export const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const wob = (t: number, seed = 0) => Math.sin(t * 2.1 + seed) * 0.6 + Math.sin(t * 3.7 + seed * 2.3) * 0.4;

export function paint(c: C, fill?: string | CanvasGradient | null, line = 4, stroke: string = INK) {
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (line > 0) { c.lineWidth = line; c.strokeStyle = stroke; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
}
export function rect(c: C, x: number, y: number, w: number, h: number, fill?: string | CanvasGradient | null, line = 4, r = 0, stroke = INK) {
  c.beginPath();
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  if (r > 0) { c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  else c.rect(x, y, w, h);
  paint(c, fill, line, stroke);
}
export function ell(c: C, x: number, y: number, rx: number, ry: number, fill?: string | CanvasGradient | null, line = 4, rot = 0, stroke = INK) {
  c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); paint(c, fill, line, stroke);
}
export function poly(c: C, p: number[], fill?: string | CanvasGradient | null, line = 4, close = true, stroke = INK) {
  c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); if (close) c.closePath(); paint(c, fill, line, stroke);
}
export function curve(c: C, x1: number, y1: number, cx: number, cy: number, x2: number, y2: number, w = 4, stroke = INK) {
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2); c.lineWidth = w; c.strokeStyle = stroke; c.lineCap = 'round'; c.stroke();
}
export function lg(c: C, x1: number, y1: number, x2: number, y2: number, stops: string[]) {
  const g = c.createLinearGradient(x1, y1, x2, y2); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g;
}
/** soft additive glow; rgb = "255,140,40" */
export function glow(c: C, x: number, y: number, r: number, rgb: string, a = 0.6) {
  if (a <= 0 || r <= 0) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${clamp(a)})`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
export function shade(c: C, color: string, a: number) { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a); c.fillStyle = color; c.fillRect(-600, -400, 3120, 1880); c.restore(); }
export function text(c: C, s: string, x: number, y: number, size: number, color: string, font = 'Georgia, serif', align: CanvasTextAlign = 'center') {
  c.font = `${size}px ${font}`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(s, x, y);
}
export function flames(c: C, x: number, y: number, w: number, h: number, t: number, seed = 0, n = 7) {
  glow(c, x, y - h * 0.4, Math.max(w, h) * 1.3, '255,120,30', 0.35 + 0.08 * wob(t * 5, seed));
  const cols = ['#c8321e', '#f06a1c', '#ffb02e', '#ffe98a'];
  for (let layer = 0; layer < 4; layer++) {
    const k = 1 - layer * 0.21;
    for (let i = 0; i < n; i++) {
      const px = x - w / 2 + (i + 0.5) * w / n, fl = 0.65 + 0.35 * Math.abs(Math.sin(t * (6 + rnd(i + seed) * 5) + i * 1.7 + seed));
      const hh = h * k * fl * (0.6 + 0.4 * rnd(i * 3 + seed)), ww = (w / n) * 1.25 * k, sway = wob(t * 4, i + seed) * ww * 0.5;
      c.beginPath(); c.moveTo(px - ww / 2, y); c.quadraticCurveTo(px - ww * 0.7, y - hh * 0.45, px + sway, y - hh); c.quadraticCurveTo(px + ww * 0.7, y - hh * 0.4, px + ww / 2, y); c.closePath();
      c.fillStyle = cols[layer]; c.fill();
    }
  }
  for (let i = 0; i < 18; i++) { const k = (t * (0.5 + rnd(i + seed)) + rnd(i * 7 + seed)) % 1; ell(c, x + (rnd(i * 13 + seed) - 0.5) * w * 1.4 + wob(t * 2, i) * 20, y - h * 0.5 - k * h * 1.6, 3.5 * (1 - k) + 1, 3.5 * (1 - k) + 1, '#ffcf6a', 0); }
}
export function smoke(c: C, x: number, y: number, t: number, size: number, seed = 0, alpha = 0.5) {
  for (let i = 0; i < 11; i++) {
    const k = (t * 0.18 + i / 11 + rnd(seed + i) * 0.05) % 1;
    c.save(); c.globalAlpha = alpha * (1 - k);
    ell(c, x + wob(t, i + seed) * size * 0.4 + k * size * 1.6, y - k * size * 4, size * (0.35 + k), size * (0.3 + k * 0.8), '#2b2536', 0); c.restore();
  }
}
export function particles(c: C, x: number, y: number, k: number, color: string, n = 60, spread = 160) {
  if (k <= 0 || k >= 1) return;
  c.save(); c.globalAlpha = 1 - k;
  for (let i = 0; i < n; i++) ell(c, x + (rnd(i) - 0.5) * spread + (rnd(i + 9) - 0.3) * 200 * k, y + (rnd(i + 3) - 0.5) * spread * 1.6 - 240 * k * rnd(i + 5), 7 * (1 - k) + 1, 7 * (1 - k) + 1, color, 0);
  c.restore();
}
export function sparks(c: C, x: number, y: number, t: number, dir = -1, n = 40, len = 260) {
  for (let i = 0; i < n; i++) { const k = (t * (1.5 + rnd(i)) + rnd(i * 5)) % 1; const px = x + dir * k * len * (0.4 + rnd(i + 2)), py = y - Math.sin(k * Math.PI) * 90 * rnd(i + 4) + k * 30;
    curve(c, px, py, px - dir * 9, py - 2, px - dir * 20, py, 4 * (1 - k) + 1, i % 3 ? '#ffd26a' : '#fff4c8'); }
  glow(c, x, y, 110, '255,190,80', 0.5);
}
