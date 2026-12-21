// Cut-out character rig: jointed arms (2-bone IK), faces with moods, blinks and lip movement, hand props.
import {C, INK, ell, rect, poly, curve, glow, wob, clamp, particles} from './core';

export type Mood = 'neutral' | 'worry' | 'fear' | 'smile' | 'sad' | 'angry' | 'sleepy' | 'shock' | 'determined';
export type Pose = 'idle' | 'talk' | 'point' | 'hold' | 'knit' | 'wave' | 'lamp' | 'reach' | 'pull' | 'cheeks' | 'whistle' | 'phone' | 'sleep' | 'shake' | 'cling' | 'open' | 'chain' | 'torch' | 'wrist' | 'cap' | 'flask' | 'read' | 'chest' | 'case' | 'flail';
export type Who = 'ayaan' | 'noor' | 'bilal' | 'hiba' | 'mother' | 'mum' | 'collector' | 'idris' | 'idrisY' | 'yusuf' | 'p1' | 'p2' | 'p3' | 'p4' | 'nurse';
type Look = {skin: string; hair: string; top: string; top2: string; legs: string; style: 'messy' | 'bun' | 'bald' | 'short' | 'pig' | 'long' | 'cap' | 'scarf' | 'white'; h: number; w: number; beard?: string; stache?: string; glasses?: boolean; old?: boolean; dress?: boolean};
export const CAST: Record<Who, Look> = {
  ayaan: {skin: '#c98e66', hair: '#1c1520', top: '#2f6f73', top2: '#e8b04a', legs: '#2b3354', style: 'messy', h: 1, w: 1},
  noor: {skin: '#c2916f', hair: '#c9c4cc', top: '#7b3f62', top2: '#d9c7a0', legs: '#4a2a48', style: 'scarf', h: 0.92, w: 1.08, glasses: true, old: true, dress: true},
  bilal: {skin: '#b97d55', hair: '#241a1c', top: '#8a6a2f', top2: '#e9e2cf', legs: '#41322a', style: 'bald', h: 0.98, w: 1.35, stache: '#241a1c'},
  hiba: {skin: '#d29a74', hair: '#2a1b1d', top: '#d9523f', top2: '#ffd9a0', legs: '#6b2f43', style: 'pig', h: 0.64, w: 0.72, dress: true},
  mother: {skin: '#c4895f', hair: '#2a1b1d', top: '#3c6b4a', top2: '#c7b27a', legs: '#2c4436', style: 'long', h: 0.96, w: 0.98, dress: true},
  mum: {skin: '#c99272', hair: '#24161a', top: '#cfe0ea', top2: '#8fb0c4', legs: '#9fb8c8', style: 'long', h: 0.95, w: 0.95},
  collector: {skin: '#b98660', hair: '#cfd0d8', top: '#2c3450', top2: '#c9a24a', legs: '#222840', style: 'cap', h: 1.08, w: 0.82, stache: '#d6d8e0'},
  idris: {skin: '#a89890', hair: '#ecebf0', top: '#8b8b93', top2: '#62626c', legs: '#55555e', style: 'white', h: 1.02, w: 0.95, stache: '#dcdbe2', beard: '#dcdbe2', old: true},
  idrisY: {skin: '#b98660', hair: '#241a1c', top: '#44517a', top2: '#c9a24a', legs: '#2a3150', style: 'cap', h: 1.02, w: 1, stache: '#241a1c'},
  yusuf: {skin: '#a87552', hair: '#2a201c', top: '#33303c', top2: '#8a3a28', legs: '#24222c', style: 'cap', h: 1.04, w: 1.05, beard: '#3a2c24', stache: '#3a2c24'},
  p1: {skin: '#b98660', hair: '#231a1c', top: '#5b4b8a', top2: '#b8a8d8', legs: '#2f2a48', style: 'short', h: 1, w: 1},
  p2: {skin: '#d29a74', hair: '#3a2420', top: '#b0506a', top2: '#f0c0c8', legs: '#5a2a3a', style: 'long', h: 0.94, w: 0.96, dress: true},
  p3: {skin: '#a87552', hair: '#777280', top: '#4f7a8a', top2: '#c8e0e4', legs: '#2c3c46', style: 'short', h: 1.02, w: 1.12, stache: '#777280'},
  p4: {skin: '#c98e66', hair: '#1c1520', top: '#c07a32', top2: '#ffe0a8', legs: '#4a321e', style: 'cap', h: 0.9, w: 0.9},
  nurse: {skin: '#c98e66', hair: '#2a1b1d', top: '#5fb0a8', top2: '#eaf6f4', legs: '#3f8a84', style: 'bun', h: 0.98, w: 0.98},
};
export type P = {
  who: Who; x: number; y: number; s?: number; face?: 1 | -1; pose?: Pose; mood?: Mood; sit?: boolean; eyes?: number; look?: number;
  talk?: number; alpha?: number; vanish?: number; tilt?: number; ghost?: boolean; sil?: string; grey?: number; prop?: 'flask' | 'lamp' | 'cap' | 'torch' | 'phone' | 'whistle' | 'watch' | 'case' | 'paper';
};

function ik(c: C, sx: number, sy: number, tx: number, ty: number, bend: number, l1 = 108, l2 = 104) {
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1;
  const m = l1 + l2 - 1; if (d > m) { tx = sx + dx / d * m; ty = sy + dy / d * m; d = m; dx = tx - sx; dy = ty - sy; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return {ex: sx + dx / d * a - dy / d * h * bend, ey: sy + dy / d * a + dx / d * h * bend, hx: tx, hy: ty};
}
function limb(c: C, pts: number[], w: number, col: string) { poly(c, pts, null, w + 9, false, INK); poly(c, pts, null, w, false, col); }

/** hand targets relative to the neck base (x forward = facing side), for left(far) and right(near) arm */
function hands(pose: Pose, t: number): [number, number, number, number] {
  const b = wob(t * 1.3, 1) * 6;
  switch (pose) {
    case 'talk': return [-70, 165 + b, 105 + wob(t * 3, 2) * 30, 85 + wob(t * 4) * 35];
    case 'point': return [-70, 175, 205, 25 + b];
    case 'hold': return [30, 130 + b, 110, 125 + b];
    case 'knit': return [35 + Math.sin(t * 9) * 12, 145 + Math.cos(t * 9) * 8, 80 - Math.sin(t * 9) * 12, 145 - Math.cos(t * 9) * 8];
    case 'wave': return [-60, -60, 90 + Math.sin(t * 7) * 45, -110];
    case 'lamp': return [-70, 165, 150 + Math.sin(t * 1.9) * 95, -20 - Math.cos(t * 3.8) * 18];
    case 'reach': return [-60, 170, 200 + b, 100 + b];
    case 'pull': return [120 - Math.abs(Math.sin(t * 2.5)) * 40, 110, 175 - Math.abs(Math.sin(t * 2.5)) * 40, 100];
    case 'cheeks': return [-20, -30, 55, -30];
    case 'whistle': return [-60, 160, 55, -8];
    case 'phone': return [-55, 160, 75, 40 + b];
    case 'sleep': return [-20, 190, 55, 195];
    case 'shake': return [170 + Math.sin(t * 18) * 20, 70, 185 + Math.sin(t * 18) * 20, 40];
    case 'cling': return [-150, -40 + b, 140, -60 - b];
    case 'open': return [-160, 70 + b, 165, 70 - b];
    case 'chain': return [-60, 170, 70, -190 + Math.abs(Math.sin(t * 4)) * 25];
    case 'torch': return [-60, 175, 165, 90 + b];
    case 'wrist': return [20, 90, 70, 25 + b];
    case 'cap': return [60, 150, 190, 70 + b];
    case 'flask': return [40, 130, 130, 100 + b];
    case 'read': return [20, 110 + b, 130, 110 + b];
    case 'chest': return [-70, 170, 10, 90 + b];
    case 'case': return [30, 170, 150, 160];
    case 'flail': return [-190, -90 + Math.sin(t * 14) * 70, 190, -90 - Math.sin(t * 14) * 70];
    default: return [-78, 182 + b, 78, 182 - b];
  }
}

export function face(c: C, L: Look, P0: P, t: number) {
  const mood = P0.mood ?? 'neutral';
  const seed = P0.who.length * 1.7;
  const blink = ((t + seed) % 3.4) < 0.13 ? 0.08 : 1;
  let open = P0.eyes ?? (mood === 'sleepy' ? 0.35 : mood === 'fear' || mood === 'shock' ? 1.25 : 1);
  open *= blink;
  const lk = (P0.look ?? 0.5) * 6 + wob(t * 0.7, seed) * 2;
  for (const [ex, sc] of [[-20, 0.95], [36, 1]] as [number, number][]) {
    if (open < 0.16) curve(c, ex - 15 * sc, -4, ex, 6, ex + 15 * sc, -4, 5);
    else {
      ell(c, ex, -6, 15 * sc, 17 * sc * Math.min(open, 1.3), '#fdfaf2', 3.5);
      ell(c, ex + lk, -5, (mood === 'fear' || mood === 'shock' ? 5 : 7) * sc, (mood === 'fear' || mood === 'shock' ? 5 : 8) * sc * Math.min(1, open + 0.15), INK, 0);
      ell(c, ex + lk - 2, -8, 2.3, 2.3, '#fff', 0);
    }
  }
  const br: Record<Mood, [number, number]> = {neutral: [0, 0], worry: [-10, 3], fear: [-14, -4], smile: [-3, -3], sad: [-11, 6], angry: [11, -2], sleepy: [-2, 7], shock: [-9, -10], determined: [8, 1]};
  const [tl, lift] = br[mood];
  curve(c, -36, -31 + lift - tl * 0.5, -20, -36 + lift, -5, -31 + lift + tl * 0.5, 7, L.hair === '#ecebf0' ? '#b9b8c2' : L.hair);
  curve(c, 21, -31 + lift + tl * 0.5, 36, -36 + lift, 53, -31 + lift - tl * 0.5, 7, L.hair === '#ecebf0' ? '#b9b8c2' : L.hair);
  curve(c, 12, 0, 24, 17, 10, 21, 4, 'rgba(40,20,20,0.6)');
  const talk = P0.talk ?? 0;
  if (talk > 0.05) { ell(c, 9, 40, 14 + talk * 3, 4 + talk * 14, '#4a1420', 4); if (talk > 0.5) ell(c, 9, 40 + talk * 9, 9, 4, '#c85a6a', 0); }
  else if (mood === 'smile') curve(c, -10, 35, 10, 53, 30, 34, 5);
  else if (mood === 'shock') ell(c, 9, 43, 11, 15, '#4a1420', 4);
  else if (mood === 'fear') ell(c, 9, 41, 18, 8 + Math.abs(wob(t * 5)) * 2, '#4a1420', 4);
  else if (mood === 'sad' || mood === 'worry') curve(c, -7, 45, 10, 32, 27, 45, 5);
  else if (mood === 'angry') curve(c, -8, 43, 10, 35, 28, 43, 6);
  else curve(c, -6, 40, 10, 43, 25, 39, 5);
  if (L.glasses) { for (const ex of [-20, 36]) ell(c, ex, -6, 23, 22, null, 4, 0, '#5a4630'); curve(c, 3, -8, 8, -13, 13, -8, 4, '#5a4630'); }
  if (L.old) { curve(c, -40, 14, -28, 22, -16, 17, 2.5, 'rgba(50,30,30,0.45)'); curve(c, 34, 17, 46, 22, 56, 14, 2.5, 'rgba(50,30,30,0.45)'); }
}

export function head(c: C, p: P, t: number) {
  const L = CAST[p.who];
  if (L.style === 'long' || L.style === 'white') poly(c, [-76, -20, -86, 100, -30, 118, 60, 100, 80, 20, 40, -70, -40, -70], L.hair, 4);
  if (L.style === 'scarf') poly(c, [-84, -30, -98, 120, -20, 135, 70, 105, 86, 0, 30, -88, -40, -88], L.top, 4);
  if (L.style === 'pig') { ell(c, -82, 18, 24, 40, L.hair, 4, 0.5); ell(c, 84, 18, 20, 36, L.hair, 4, -0.5); }
  if (L.style === 'bun') ell(c, -55, -68, 34, 30, L.hair);
  ell(c, -62, 6, 15, 20, L.skin);
  ell(c, 0, 0, 72, 78, L.skin);
  c.save(); c.globalAlpha = 0.16; ell(c, -40, 14, 26, 56, '#3a1420', 0); c.restore();
  if (L.beard) poly(c, [-52, 22, -44, 80, 8, 104, 52, 78, 64, 22, 36, 54, 9, 58, -22, 54], L.beard, 4);
  face(c, L, p, t);
  if (L.stache) { curve(c, -17, 30, -2, 20, 9, 28, 9, L.stache); curve(c, 9, 28, 20, 20, 36, 30, 9, L.stache); }
  const h = L.hair;
  if (L.style === 'messy') poly(c, [-76, 4, -90, -38, -64, -50, -74, -82, -36, -76, -26, -104, 6, -84, 36, -102, 46, -76, 82, -72, 68, -48, 80, -18, 54, -46, 30, -36, 22, -52, -4, -38, -18, -54, -34, -34, -56, -34, -60, 8], h, 4);
  else if (L.style === 'short') poly(c, [-74, 6, -76, -50, -30, -86, 34, -84, 76, -40, 72, -12, 52, -48, 0, -54, -50, -40, -58, 10], h, 4);
  else if (L.style === 'long' || L.style === 'white') poly(c, [-74, 20, -76, -48, -34, -86, 30, -86, 76, -40, 74, 8, 52, -44, 14, -52, -8, -38, -46, -40, -56, 24], h, 4);
  else if (L.style === 'bun' || L.style === 'pig') poly(c, [-74, 6, -72, -52, -28, -84, 34, -82, 74, -44, 72, -10, 44, -50, 2, -44, -40, -52, -60, 6], h, 4);
  else if (L.style === 'scarf') { curve(c, -58, -30, 0, -96, 66, -30, 20, L.hair); curve(c, -74, -10, -6, -124, 78, -20, 22, L.top); }
  else if (L.style === 'bald') { curve(c, -70, -8, -68, -40, -46, -52, 14, h); curve(c, 70, -16, 68, -40, 54, -52, 14, h); c.save(); c.globalAlpha = 0.45; ell(c, -8, -56, 22, 11, '#fff', 0, -0.3); c.restore(); }
  else if (L.style === 'cap') { poly(c, [-76, -30, -70, -82, -10, -100, 60, -90, 74, -36], L.top, 5); rect(c, -76, -44, 152, 22, L.top2, 4, 8); poly(c, [30, -24, 108, -18, 96, -34, 40, -40], INK, 3); curve(c, -70, -20, -72, 2, -60, 14, 12, h); }
}

function prop(c: C, kind: P['prop'], x: number, y: number, t: number) {
  if (kind === 'flask') { rect(c, x - 22, y - 62, 44, 80, '#3f7a52', 4, 12); rect(c, x - 14, y - 82, 28, 22, '#b9c0c4', 4, 4); curve(c, x - 12, y - 30, x, y - 24, x + 8, y - 36, 4, '#1f4a30'); }
  if (kind === 'lamp') { glow(c, x, y + 46, 190 + wob(t * 6) * 10, '255,50,30', 0.75); curve(c, x - 24, y + 20, x, y - 14, x + 24, y + 20, 6, '#2a2224'); rect(c, x - 30, y + 18, 60, 62, '#3a2a2a', 5, 10); ell(c, x, y + 48, 19, 21, '#ff4a2e', 3); ell(c, x - 6, y + 42, 6, 7, '#ffd0b0', 0); }
  if (kind === 'cap') { poly(c, [x - 46, y + 8, x - 40, y - 34, x + 10, y - 44, x + 44, y - 20, x + 46, y + 8], '#8b8b93', 5); rect(c, x - 48, y, 96, 16, '#62626c', 4, 6); }
  if (kind === 'torch') { c.save(); c.globalAlpha = 0.28; poly(c, [x + 30, y - 12, x + 520, y - 130, x + 520, y + 140, x + 30, y + 12], '#fff2b0', 0); c.restore(); rect(c, x - 30, y - 14, 66, 28, '#9aa0ac', 4, 6); }
  if (kind === 'phone') { glow(c, x, y - 30, 110, '130,190,255', 0.4); rect(c, x - 24, y - 66, 48, 86, '#1b1d2b', 4, 9); rect(c, x - 18, y - 58, 36, 66, '#9fd0ff', 0, 4); curve(c, x - 16, y - 56, x, y - 36, x + 12, y - 8, 2, '#24304a'); }
  if (kind === 'whistle') { curve(c, x - 10, y, x - 60, y + 90, x - 40, y + 10, 4, '#d8342c'); rect(c, x - 12, y - 10, 62, 20, '#c9d2da', 4, 6); ell(c, x + 14, y - 8, 5, 4, INK, 0); }
  if (kind === 'watch') { rect(c, x - 14, y - 30, 28, 60, '#3a3c46', 3, 6); ell(c, x, y, 24, 24, '#c9d2da'); ell(c, x, y, 17, 17, '#f4f1e6', 2); curve(c, x, y, x, y - 6, x, y - 12, 3); }
  if (kind === 'case') { rect(c, x - 90, y - 6, 180, 100, '#6b4324', 5, 10); rect(c, x - 30, y - 28, 60, 24, null, 6, 8); for (let i = 0; i < 4; i++) ell(c, x - 60 + i * 40, y + 44, 16, 16, '#e8e2cf', 3); }
  if (kind === 'paper') { poly(c, [x - 70, y - 60, x + 50, y - 68, x + 58, y + 44, x - 66, y + 50], '#e8d9a8', 4); for (let i = 0; i < 6; i++) curve(c, x - 52, y - 40 + i * 15, x - 8, y - 43 + i * 15, x + 38, y - 40 + i * 15, 3, '#6a5a3a'); }
}

export function person(c: C, p: P, t: number) {
  const L = CAST[p.who], s = (p.s ?? 1) * L.h, dir = p.face ?? 1, v = p.vanish ?? 0;
  if (v >= 1) return;
  c.save();
  c.globalAlpha *= (p.alpha ?? 1) * (1 - clamp(v * 1.2)) * (p.ghost ? 0.38 : 1);
  c.translate(p.x, p.y); c.scale(s * dir, s);
  const breathe = Math.sin(t * 1.8 + p.who.length) * 3, w = L.w;
  const hipY = p.sit ? 0 : -235, neckY = hipY - 185 + breathe;
  const lean = p.pose === 'sleep' ? 14 : p.pose === 'reach' || p.pose === 'pull' || p.pose === 'shake' ? 30 : 0;
  // legs
  const legC = L.legs;
  if (p.sit) { limb(c, [-22, -10, 70, 2, 74, 145], 46, legC); limb(c, [20, -4, 118, 8, 126, 150], 48, legC); ell(c, 96, 156, 40, 17, '#2a1d20'); ell(c, 150, 160, 42, 18, '#33242a'); }
  else { const st = p.pose === 'flail' ? Math.sin(t * 10) * 34 : 0; limb(c, [-30, hipY, -38 - st, -118, -40 - st, -14], 46, legC); limb(c, [30, hipY, 38 + st, -118, 42 + st, -14], 48, legC); ell(c, -26 - st, -8, 42, 18, '#2a1d20'); ell(c, 58 + st, -6, 45, 19, '#33242a'); }
  const [lx, ly, rx, ry] = hands(p.pose ?? 'idle', t);
  const sy = neckY + 34, nx = lean;
  const a1 = ik(c, nx - 56 * w, sy, nx + lx, neckY + ly, p.pose === 'idle' || !p.pose ? 1 : -1 * (lx < 0 ? -1 : 1));
  limb(c, [nx - 56 * w, sy, a1.ex, a1.ey, a1.hx, a1.hy], 36 * Math.min(1.15, w), L.top); ell(c, a1.hx, a1.hy, 21, 21, L.skin);
  // torso
  poly(c, [nx - 66 * w, neckY + 14, nx - 24, neckY - 6, nx + 28, neckY - 6, nx + 68 * w, neckY + 16, (L.dress ? 92 : 62) * w, hipY + (L.dress ? 70 : 14), -(L.dress ? 90 : 60) * w, hipY + (L.dress ? 70 : 14)], L.top, 5);
  c.save(); c.globalAlpha *= 0.2; poly(c, [nx - 62 * w, neckY + 18, nx - 26 * w, neckY + 16, -20 * w, hipY + 10, -56 * w, hipY + 10], '#1a0820', 0); c.restore();
  poly(c, [nx - 20, neckY - 4, nx + 6, neckY + 46, nx + 26, neckY - 4], L.top2, 3.5);
  curve(c, nx + 6, neckY + 46, 8, neckY + 110, 6, hipY + 8, 3);
  if (p.who === 'ayaan') { curve(c, nx - 40, neckY + 6, nx - 56, neckY + 90, nx - 36, neckY + 150, 15, '#8a3f34'); }
  if (p.who === 'hiba' && p.pose !== 'whistle' && !p.prop) { curve(c, nx - 18, neckY, nx + 6, neckY + 95, nx + 26, neckY, 4, '#d8342c'); rect(c, nx - 6, neckY + 46, 34, 13, '#dde4ea', 3, 4); }
  if (p.who === 'collector' || p.who === 'idrisY' || p.who === 'idris') for (let i = 0; i < 3; i++) ell(c, nx + 20, neckY + 66 + i * 34, 6, 6, '#d8b255', 2.5);
  // head
  rect(c, nx - 18, neckY - 30, 36, 36, L.skin, 4, 8);
  c.save(); c.translate(nx + 2, neckY - 94); c.rotate((p.tilt ?? 0) + (p.pose === 'sleep' ? 0.3 : 0) + wob(t * 0.8, p.who.length) * 0.025); head(c, p, t); c.restore();
  // near arm and prop
  const a2 = ik(c, nx + 56 * w, sy, nx + rx, neckY + ry, p.pose === 'idle' || !p.pose ? -1 : 1);
  limb(c, [nx + 56 * w, sy, a2.ex, a2.ey, a2.hx, a2.hy], 38 * Math.min(1.15, w), L.top);
  if (p.prop) prop(c, p.prop, a2.hx, a2.hy, t);
  ell(c, a2.hx, a2.hy, 22, 22, L.skin);
  if (p.pose === 'knit') { curve(c, a1.hx - 30, a1.hy - 30, a1.hx, a1.hy, a2.hx + 30, a2.hy + 14, 5, '#cfd6de'); curve(c, a2.hx + 30, a2.hy - 30, a2.hx, a2.hy, a1.hx - 30, a1.hy + 14, 5, '#cfd6de'); poly(c, [a1.hx, a1.hy + 8, a2.hx, a2.hy + 8, a2.hx - 4, a2.hy + 84, a1.hx + 8, a1.hy + 90], '#d9776a', 4); }
  if (p.pose === 'wrist' || (p.prop === 'watch')) { ell(c, a2.hx - 14, a2.hy + 14, 13, 13, '#c9d2da', 4); }
  if (p.grey) { c.save(); c.globalAlpha *= p.grey; ell(c, a2.hx, a2.hy, 23, 23, '#8d8f98', 3); limb(c, [a2.ex, a2.ey, a2.hx, a2.hy], 36, '#8d8f98'); c.restore(); }
  c.restore();
  if (v > 0) particles(c, p.x, p.y - (p.sit ? 120 : 260) * s, v, '#cfd8ff', 70, 170 * s);
}
