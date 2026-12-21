// GATE for the 2D film: runs every frame's drawing code against a strict recording context (no pixels are produced),
// and checks audio files, shot order and that the heads of a shot's characters are inside the picture.
import {existsSync} from 'fs';
import {renderFrame, TIMED, shotIndex, beatsOf} from './render';
import {TOTAL_FRAMES, DURATION} from './timeline';
import {AUDIO} from './set';

let m = [1, 0, 0, 1, 0, 0]; const stack: number[][] = []; const problems = new Set<string>(); let heads: number[][] = []; let cur = '';
const bad = (s: string) => problems.add(`${s} @ ${cur}`);
const mul = (a: number[], b: number[]) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
const colour = /^(#[0-9a-f]{3}|#[0-9a-f]{6}|rgba?\([\d.,\s-]+\))$/i;
const grad = {addColorStop: (o: number, c: string) => { if (!(o >= 0 && o <= 1) || !colour.test(c)) bad(`colour stop ${o} ${c}`); }};
const api: any = {
  save: () => stack.push([...m]), restore: () => { if (!stack.length) bad('restore without save'); else m = stack.pop()!; },
  translate: (x: number, y: number) => { m = mul(m, [1, 0, 0, 1, x, y]); }, scale: (x: number, y: number) => { m = mul(m, [x, 0, 0, y, 0, 0]); },
  rotate: (a: number) => { m = mul(m, [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]); }, setTransform: (...a: number[]) => { m = a; },
  createLinearGradient: () => grad, createRadialGradient: (_a: number, _b: number, r0: number, _c: number, _d: number, r1: number) => { if (r0 < 0 || r1 < 0) bad('negative gradient radius'); return grad; },
  ellipse: (x: number, y: number, rx: number, ry: number) => { if (rx < 0 || ry < 0) bad('negative ellipse radius'); if (rx === 72 && ry === 78) heads.push([m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]); },
  arc: (_x: number, _y: number, r: number) => { if (r < 0) bad('negative arc radius'); }, arcTo: (_a: number, _b: number, _c: number, _d: number, r: number) => { if (r < 0) bad('negative corner radius'); },
};
for (const n of ['beginPath', 'closePath', 'moveTo', 'lineTo', 'quadraticCurveTo', 'bezierCurveTo', 'rect', 'fill', 'stroke', 'fillRect', 'fillText', 'clip', 'drawImage']) api[n] = () => {};
const ctx: any = new Proxy({} as any, {
  get: (o, k: string) => k in api ? (...a: any[]) => { if (a.some((v) => typeof v === 'number' && !Number.isFinite(v))) bad(`non-finite argument to ${k}`); return api[k](...a); } : o[k],
  set: (o, k: string, v) => { if ((k === 'fillStyle' || k === 'strokeStyle') && typeof v === 'string' && !colour.test(v)) bad(`bad colour ${v}`); if (typeof v === 'number' && !Number.isFinite(v)) bad(`non-finite ${k}`); o[k] = v; return true; },
});

for (const f of [AUDIO.voice, AUDIO.bed]) if (!f || !existsSync(new URL(`../../../public/${f}`, import.meta.url))) problems.add(`missing audio ${f}`);
TIMED.forEach((s) => { if (!(s.t1 > s.t0 + 0.3)) problems.add(`shot too short: ${s.note} ${(s.t1 - s.t0).toFixed(2)} s`); });
if (TOTAL_FRAMES !== Math.ceil(DURATION * 30)) problems.add('frame count does not match the voice');
const offscreen = new Map<string, number>();
const step = Number(process.env.STEP || 1);
for (let f = 0; f < TOTAL_FRAMES; f += step) {
  const i = shotIndex(f / 30); cur = `shot ${i + 1} "${TIMED[i].note}"`; heads = []; m = [1, 0, 0, 1, 0, 0];
  try { renderFrame(ctx, f / 30, 1920, 1080); } catch (e: any) { bad(`exception ${e.message}`); }
  if (stack.length) { bad('save without restore'); stack.length = 0; }
  if (heads.length && !heads.some(([x, y]) => x > 40 && x < 1880 && y > 40 && y < 960)) offscreen.set(cur, (offscreen.get(cur) ?? 0) + 1);
}
const total = TIMED.reduce((a, s) => a + beatsOf(s), 0);
console.log(`checked ${Math.ceil(TOTAL_FRAMES / step)} of ${TOTAL_FRAMES} frames · ${TIMED.length} shots · ${total} beats`);
if (offscreen.size) console.log('FRAMING warnings (no head inside the safe area on some frames):\n' + [...offscreen].map(([k, v]) => `  ${k}: ${v} frames`).join('\n'));
if (problems.size) { console.error('FAIL\n' + [...problems].slice(0, 30).join('\n')); process.exit(1); }
console.log('FILM GATE PASSED');
