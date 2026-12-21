// Illustrated story worlds. Every set draws a full frame (with overscan) from (ctx, t, options).
import {C, INK, rect, ell, poly, curve, lg, glow, shade, flames, smoke, sparks, rnd, wob, clamp, ease} from './core';
import {person, P, Who, head} from './chars';

const mod = (a: number, n: number) => ((a % n) + n) % n;

export function sky(c: C, t: number, kind: 'night' | 'fire' | 'dawn' = 'night', hz = 700) {
  const cols = kind === 'dawn' ? ['#4a5a9a', '#d98a8a', '#ffd9a0'] : kind === 'fire' ? ['#140f30', '#3a1c3e', '#8a3428'] : ['#070a22', '#141c48', '#2e3d72'];
  c.fillStyle = lg(c, 0, -100, 0, hz, cols); c.fillRect(-600, -400, 3120, 1880);
  if (kind !== 'dawn') {
    for (let i = 0; i < 130; i++) { const r = 1.2 + rnd(i + 2) * 2.2 * (0.6 + 0.4 * Math.sin(t * 2 + i)); ell(c, -200 + rnd(i) * 2320, -120 + rnd(i + 1) * (hz - 60), r, r, '#e8ecff', 0); }
    glow(c, 1570, 170, 240, '150,170,255', 0.28); ell(c, 1570, 170, 66, 66, '#eef0ff', 0); ell(c, 1548, 154, 14, 12, '#cfd4ee', 0); ell(c, 1594, 192, 10, 9, '#cfd4ee', 0);
  } else { glow(c, 620, hz - 120, 600, '255,210,130', 0.7); ell(c, 620, hz - 100, 90, 90, '#fff0c0', 0); }
  for (let i = 0; i < 6; i++) { const x = mod(rnd(i + 40) * 2600 - t * (6 + i), 2600) - 340, y = 80 + rnd(i + 50) * 260; c.save(); c.globalAlpha = kind === 'dawn' ? 0.45 : 0.22; for (let k = 0; k < 4; k++) ell(c, x + k * 74, y + wob(k, i) * 12, 100, 28, kind === 'dawn' ? '#ffe6dc' : '#8c96c8', 0); c.restore(); }
}
export function hills(c: C, off: number, y: number, amp: number, col: string, seed: number) {
  const step = 240, o = mod(off, step), base = Math.floor(off / step);
  c.beginPath(); c.moveTo(-600, 1400);
  for (let i = -3; i < 13; i++) { const x = i * step - o, h = rnd(base + i + seed) * amp; c.lineTo(x, y - h); c.quadraticCurveTo(x + step / 2, y - h - amp * 0.3, x + step, y - rnd(base + i + 1 + seed) * amp); }
  c.lineTo(2600, 1400); c.closePath(); c.fillStyle = col; c.fill();
}
export function trees(c: C, off: number, y: number, col: string, scale: number, seed: number, gap = 170) {
  const o = mod(off, gap), base = Math.floor(off / gap);
  for (let i = -3; i < Math.ceil(2600 / gap); i++) {
    const k = rnd(base + i + seed), x = i * gap - o + rnd(base + i + seed + 7) * 60, h = (90 + k * 130) * scale;
    for (let j = 0; j < 3; j++) poly(c, [x - (44 - j * 9) * scale, y - j * h * 0.24, x, y - h * (0.55 + j * 0.24), x + (44 - j * 9) * scale, y - j * h * 0.24], col, 0);
  }
}
export function poles(c: C, off: number, y: number, h: number, col: string, gap = 620) {
  const o = mod(off, gap);
  for (let i = -1; i < 5; i++) { const x = i * gap - o; rect(c, x, y - h, 14, h, col, 0); rect(c, x - 34, y - h + 16, 82, 10, col, 0); curve(c, x + 7, y - h + 16, x + gap / 2, y - h + 76, x + gap + 7, y - h + 16, 3, col); }
}
export function signalBox(c: C, x: number, y: number, s: number, t: number, o: {burn?: number; man?: boolean; swing?: number; lamp?: boolean; face?: boolean; lower?: boolean; talk?: number; words?: boolean} = {}) {
  const burn = o.burn ?? 1;
  c.save(); c.translate(x, y); c.scale(s, s);
  if (burn > 0) { smoke(c, -40, -620, t, 80, 3, 0.55 * burn); glow(c, 0, -420, 640, '255,110,30', 0.4 * burn); }
  for (const px of [-190, -70, 60, 180]) rect(c, px, -330, 26, 330, '#4a2f26', 5);
  curve(c, -176, -320, -60, -160, 70, -20, 12, '#4a2f26'); curve(c, 190, -320, 70, -160, -60, -20, 12, '#4a2f26');
  for (let i = 0; i < 11; i++) { rect(c, 215 + i * 20, -330 + i * 30, 52, 12, '#5a3a2c', 4); }
  curve(c, 225, -400, 340, -230, 450, -30, 9, '#4a2f26');
  rect(c, -230, -350, 460, 34, '#5a3a2c', 5);
  rect(c, -210, -590, 420, 240, '#6b4232', 6);
  for (let i = 0; i < 9; i++) curve(c, -205 + i * 50, -450, -205 + i * 50, -400, -205 + i * 50, -355, 3, '#3a2218');
  for (let i = 0; i < 3; i++) rect(c, -190 + i * 130, -565, 116, 130, burn > 0 ? lg(c, 0, -565, 0, -435, ['#ffb03a', '#d8441c']) : '#12162c', 6);
  poly(c, [-260, -590, 0, -720, 260, -590], '#33222a', 6);
  if (o.man !== false) {
    c.save(); c.beginPath(); c.rect(-194, -600, 392, 168); c.clip();
    if (o.face) person(c, {who: 'yusuf', x: 0, y: -215, s: 0.62, pose: o.lower ? 'idle' : 'lamp', mood: 'determined', talk: o.talk, prop: o.lamp === false ? undefined : 'lamp'}, t * (o.swing ?? 1));
    else person(c, {who: 'yusuf', x: 0, y: -215, s: 0.62, pose: o.lower ? 'idle' : 'lamp', mood: 'determined', prop: 'lamp'}, t * (o.swing ?? 1));
    c.restore();
  }
  for (const i of [0, 2]) { curve(c, -132 + i * 130, -565, -132 + i * 130, -500, -132 + i * 130, -435, 6); }
  curve(c, -188, -500, -150, -506, -84, -498, 6);
  if (burn > 0) { flames(c, -150, -430, 130 * burn, 170 * burn, t, 1, 4); flames(c, 140, -440, 120 * burn, 210 * burn, t, 5, 4); flames(c, 0, -640, 340 * burn, 170 * burn, t, 9, 7); flames(c, -200, -330, 110, 100 * burn, t, 13, 3); }
  else smoke(c, 0, -700, t, 60, 8, 0.35);
  c.restore();
}

// ---------------------------------------------------------------- exterior
export type ExtO = {lit?: number; box?: number | null; speed?: number; dawn?: boolean; stop?: boolean; cars?: number; fireSky?: boolean; far?: number};
export function exterior(c: C, t: number, o: ExtO = {}) {
  const sp = o.stop ? 0 : o.speed ?? 1, off = t * 700 * sp;
  sky(c, t, o.dawn ? 'dawn' : o.box != null || o.fireSky ? 'fire' : 'night', 720);
  hills(c, off * 0.04, 660, 190, o.dawn ? '#6a5a8a' : '#1b2350', 3);
  hills(c, off * 0.1, 740, 150, o.dawn ? '#4f4a70' : '#131a3c', 11);
  if (o.dawn) for (let i = 0; i < 24; i++) { const x = mod(i * 110 - off * 0.14, 2640) - 360, h = 80 + rnd(i) * 220; rect(c, x, 730 - h, 76, h, '#3c3558', 3); for (let k = 0; k < 4; k++) rect(c, x + 14 + (k % 2) * 30, 750 - h + Math.floor(k / 2) * 40, 16, 20, '#ffd98a', 0); }
  trees(c, off * 0.35, 800, o.dawn ? '#33304c' : '#0c1128', 1, 5);
  if (o.box != null) signalBox(c, o.box, 800, 0.62, t, {man: true});
  c.fillStyle = lg(c, 0, 790, 0, 1100, o.dawn ? ['#5a4a50', '#2c2430'] : ['#1a1830', '#08070f']); c.fillRect(-600, 795, 3120, 700);
  rect(c, -600, 876, 3120, 8, '#8d93ad', 0); rect(c, -600, 912, 3120, 10, '#5d627c', 0);
  for (let i = -5; i < 38; i++) { const x = i * 80 - mod(off, 80); poly(c, [x, 866, x + 30, 866, x + 14, 935, x - 24, 935], '#2c2230', 0); }
  // train: engine at the right, carriage 1 behind it
  const bob = (i: number) => (sp ? Math.sin(t * 11 + i * 1.7) * 3 : 0);
  const lit = o.lit ?? 8, n = o.cars ?? 8, W = 196, gap = 10, engX = 1610;
  for (let i = 1; i <= n; i++) {
    const x = engX - i * (W + gap), y = 690 + bob(i), on = i <= Math.floor(lit), flick = !on && i - lit < 1 && i > lit && lit % 1 > 0 && Math.sin(t * 31) > 0;
    rect(c, x, y, W, 162, '#5a2433', 5, 18); rect(c, x, y - 14, W, 24, '#2b2133', 4, 10); rect(c, x + 4, y + 108, W - 8, 16, '#c99a45', 0);
    for (let k = 0; k < 4; k++) {
      const wx = x + 14 + k * 45;
      rect(c, wx, y + 28, 36, 58, on || flick ? '#ffd477' : '#0a0c1c', 4, 6);
      if ((on || flick) && rnd(i * 7 + k) > 0.35) { ell(c, wx + 18, y + 60, 9, 11, '#5a3226', 0); rect(c, wx + 6, y + 70, 24, 16, '#5a3226', 0, 8); }
      if (!on && !flick && rnd(i * 3 + k) > 0.6) { c.save(); c.globalAlpha = 0.18 + 0.08 * Math.sin(t * 2 + k + i); ell(c, wx + 18, y + 58, 10, 12, '#cfe0ff', 0); c.restore(); }
    }
    if (on) glow(c, x + W / 2, y + 60, 150, '255,200,90', 0.17);
    for (const wx of [x + 38, x + 84, x + W - 80, x + W - 34]) wheel(c, wx, 862, 24, off);
    rect(c, x + W - 2, y + 118, gap + 4, 14, INK, 0);
  }
  const ey = 690 + bob(0);
  rect(c, engX, ey - 34, 112, 196, '#2b4a5c', 5, 12); rect(c, engX + 18, ey - 6, 70, 56, '#ffd477', 5, 8);
  rect(c, engX + 112, ey + 36, 200, 126, '#22303e', 5, 40); rect(c, engX + 236, ey - 26, 42, 66, '#1a1b26', 5, 6);
  for (const k of [145, 195, 255]) rect(c, engX + k, ey + 40, 12, 118, '#c99a45', 0);
  poly(c, [engX + 290, 850, engX + 360, 884, engX + 290, 884], '#c99a45', 4);
  for (const wx of [engX + 45, engX + 130, engX + 205, engX + 270]) wheel(c, wx, 856, 32, off);
  glow(c, engX + 320, ey + 74, 110, '255,240,190', 0.9);
  if (!o.stop) { c.save(); c.globalAlpha = 0.17; poly(c, [engX + 316, ey + 62, engX + 900, ey - 10, engX + 900, ey + 200, engX + 316, ey + 90], '#fff2bd', 0); c.restore(); }
  for (let i = 0; i < 12; i++) { const k = mod(t * (sp ? 0.55 : 0.2) + i / 12, 1); c.save(); c.globalAlpha = 0.45 * (1 - k); ell(c, engX + 258 - k * (sp ? 900 : 60), ey - 40 - k * 150 + wob(t, i) * 18, 24 + k * 90, 20 + k * 64, o.dawn ? '#f4dcd4' : '#b9c0e0', 0); c.restore(); }
  trees(c, off * 1.3, 1190, '#05060e', 2.1, 31, 520);
  poles(c, off * 1.05, 1120, 560, o.dawn ? '#2a2438' : '#080912', 900);
}
export function wheel(c: C, x: number, y: number, r: number, off: number) {
  ell(c, x, y, r, r, '#14141d', 4); ell(c, x, y, r * 0.62, r * 0.62, '#4a4e62', 0); const a = off / r * 0.35;
  for (let i = 0; i < 3; i++) curve(c, x - Math.cos(a + i * 2.1) * r * 0.6, y - Math.sin(a + i * 2.1) * r * 0.6, x, y, x + Math.cos(a + i * 2.1) * r * 0.6, y + Math.sin(a + i * 2.1) * r * 0.6, 3);
}

// ---------------------------------------------------------------- carriage interior
export type CarO = {dim?: number; fire?: number | null; flick?: boolean; sway?: number; red?: boolean; dawn?: boolean; empty?: boolean};
export function windowView(c: C, x: number, y: number, w: number, h: number, t: number, o: CarO) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = lg(c, 0, y, 0, y + h, o.dawn ? ['#7a8ac8', '#ffcf9a'] : o.fire != null ? ['#2a1434', '#a5402a'] : ['#070b24', '#2a3a70']); c.fillRect(x, y, w, h);
  if (!o.dawn) for (let i = 0; i < 24; i++) ell(c, x + rnd(i + x) * w, y + rnd(i + x + 3) * h * 0.55, 2, 2, '#dfe6ff', 0);
  hills(c, t * 40 + x, y + h - 70, 90, o.dawn ? '#6a5a84' : '#141b40', 17);
  if (o.dawn) for (let i = 0; i < 30; i++) { const bx = mod(i * 92 - t * 110, 2400) - 200, bh = 60 + rnd(i) * 150; rect(c, bx, y + h - bh - 20, 60, bh, '#4a3f66', 3); rect(c, bx + 18, y + h - bh, 14, 18, '#ffe29a', 0); }
  trees(c, t * 420 + x * 1.3, y + h + 6, o.dawn ? '#383352' : '#080c20', 0.8, 23, 150);
  if (o.fire != null) { signalBox(c, o.fire, y + h + 60, 0.46, t); }
  poles(c, t * 900 + x, y + h, h + 20, '#05060d', 760);
  c.globalAlpha = 0.1; poly(c, [x + w * 0.12, y, x + w * 0.3, y, x + w * 0.05, y + h, x - w * 0.12, y + h], '#fff', 0); poly(c, [x + w * 0.4, y, x + w * 0.46, y, x + w * 0.22, y + h, x + w * 0.16, y + h], '#fff', 0);
  c.restore();
}
export function carriage(c: C, t: number, o: CarO, actors: () => void, front?: () => void) {
  const sway = Math.sin(t * 2.2) * 5 * (o.sway ?? 1);
  c.fillStyle = lg(c, 0, -200, 0, 1100, ['#5b3b52', '#7a4a52', '#4a2c3a']); c.fillRect(-600, -400, 3120, 1880);
  for (let i = -4; i < 22; i++) rect(c, i * 130, 170, 4, 520, 'rgba(30,10,30,0.25)', 0);
  rect(c, -600, -400, 3120, 560, lg(c, 0, -60, 0, 160, ['#2c2338', '#56445c']), 0); rect(c, -600, 150, 3120, 24, '#c2924a', 4);
  const wins: [number, number][] = [[110, 430], [745, 430], [1380, 430]];
  for (const [x, w] of wins) {
    rect(c, x - 22, 278, w + 44, 384, '#3a2230', 6, 34);
    windowView(c, x, 300, w, 340, t, {...o, fire: o.fire != null ? o.fire : null});
    rect(c, x, 300, w, 340, null, 9, 20, '#c2924a'); curve(c, x + 6, 384, x + w / 2, 386, x + w - 6, 384, 6, '#c2924a');
    for (const s of [0, 1]) { const bx = s ? x + w + 4 : x - 4, d = s ? -1 : 1; poly(c, [bx - d * 14, 270, bx + d * 66 + sway, 280, bx + d * 32 + sway * 2, 470, bx + d * 58 + sway * 3, 660, bx - d * 14, 660], '#8a2f3f', 5); curve(c, bx - d * 12, 476, bx + d * 14, 490, bx + d * 34 + sway * 2, 470, 10, '#d9a84e'); }
  }
  rect(c, -600, 224, 3120, 14, '#b88a46', 4);
  const bags: [number, number, number, string][] = [[40, 120, 66, '#6b4324'], [420, 90, 50, '#3f5a7a'], [1190, 140, 58, '#8a4a2a'], [1750, 100, 72, '#4f6b3f']];
  for (const [bx, bw, bh, col] of bags) { const s = sway * 0.7; rect(c, bx + s, 224 - bh, bw, bh, col, 4, 14); curve(c, bx + bw * 0.3 + s, 224 - bh, bx + bw / 2 + s, 224 - bh - 30, bx + bw * 0.7 + s, 224 - bh, 6, '#2a1a14'); rect(c, bx + bw * 0.45 + s, 224 - bh, 12, bh, '#d9a84e', 0); }
  for (let i = -1; i < 5; i++) { const x = 180 + i * 520; curve(c, x, 0, x + sway * 2, 40, x + sway * 4, 78, 5, '#1c1426'); const lx = x + sway * 4; poly(c, [lx - 46, 108, lx - 22, 74, lx + 22, 74, lx + 46, 108], '#c2924a', 5);
    const on = !(o.flick && Math.sin(t * 27 + i) * Math.sin(t * 11) > 0.2); ell(c, lx, 114, 24, 12, on ? '#fff0b8' : '#5a5060', 3); if (on) glow(c, lx, 130, 330, '255,200,110', 0.22 * (1 - (o.dim ?? 0))); }
  rect(c, -600, 690, 3120, 250, lg(c, 0, 690, 0, 940, ['#55303a', '#321c28']), 0); rect(c, -600, 678, 3120, 20, '#c2924a', 4);
  rect(c, -600, 935, 3120, 560, lg(c, 0, 935, 0, 1100, ['#3a2a30', '#1c141c']), 0);
  for (let i = -6; i < 26; i++) curve(c, 960 + (i * 100 - 960) * 1, 936, 960 + (i * 100 - 960) * 1.15, 1010, 960 + (i * 100 - 960) * 1.3, 1100, 3, '#150e16');
  // high-backed benches
  for (const x of [130, 560, 1030, 1470]) { rect(c, x, 640, 310, 230, '#2f6b5c', 6, 40); for (let k = 1; k < 4; k++) curve(c, x + k * 78, 662, x + k * 78 + 4, 750, x + k * 78, 848, 4, '#1c463c'); rect(c, x - 14, 836, 338, 46, '#3a8270', 5, 18); rect(c, x + 16, 882, 22, 66, '#20141a', 3); rect(c, x + 272, 882, 22, 66, '#20141a', 3); }
  actors();
  front?.();
  if (o.fire != null) { const k = clamp(1 - Math.abs(o.fire - 960) / 1400); glow(c, o.fire, 420, 900, '255,110,30', 0.38 * k); glow(c, o.fire * 0.8, 60, 500, '255,130,40', 0.3 * k); }
  if (o.dawn) glow(c, 960, 380, 1100, '255,190,110', 0.25);
  shade(c, '#05061a', (o.dim ?? 0) * 0.82);
}
/** small foreground table with the tea */
export function table(c: C, x: number, t: number) { const s = Math.sin(t * 2.2) * 3; rect(c, x - 110, 800, 220, 26, '#8a5a30', 5, 8); rect(c, x - 12, 826, 24, 130, '#5a3820', 4); rect(c, x - 40 + s, 750, 40, 50, '#d8d2c0', 4, 8); curve(c, x - 30 + s, 742, x - 44 + Math.sin(t * 3) * 14, 710, x - 24, 680, 4, 'rgba(255,255,255,0.4)'); }

// ---------------------------------------------------------------- looking down the train
export function through(c: C, t: number, o: {from?: number; to?: number; dark: number; torch?: number | null; fallen?: boolean; people?: boolean}) {
  const from = o.from ?? 4, to = o.to ?? 8, n = to - from + 1;
  c.fillStyle = '#05040c'; c.fillRect(-600, -400, 3120, 1880);
  const at = (d: number) => { const k = 1 / (1 + d * 0.42); return {x0: 960 - 900 * k, x1: 960 + 900 * k, y0: 540 - 470 * k, y1: 540 + 500 * k, k}; };
  for (let i = n - 1; i >= 0; i--) {
    const num = from + i, on = num < o.dark, flick = !on && num - o.dark < 1 && o.dark % 1 > 0 && Math.sin(t * 29) > 0.1, L = on || flick;
    const a = at(i), b = at(i + 1);
    poly(c, [a.x0, a.y0, a.x1, a.y0, b.x1, b.y0, b.x0, b.y0], L ? '#6a5064' : '#0c0a18', 3);
    poly(c, [a.x0, a.y1, a.x1, a.y1, b.x1, b.y1, b.x0, b.y1], L ? '#4a343c' : '#08060f', 3);
    for (const [p, q] of [[a.x0, b.x0], [a.x1, b.x1]]) {
      poly(c, [p, a.y0, q, b.y0, q, b.y1, p, a.y1], L ? '#8a5660' : '#100c1e', 3);
      for (const [u, v] of [[0.14, 0.44], [0.56, 0.86]]) { const X = (k: number) => p + (q - p) * k, T = (k: number) => a.y0 + (b.y0 - a.y0) * k, B = (k: number) => a.y1 + (b.y1 - a.y1) * k, Y = (k: number, f: number) => T(k) + (B(k) - T(k)) * f;
        poly(c, [X(u), Y(u, 0.27), X(v), Y(v, 0.27), X(v), Y(v, 0.55), X(u), Y(u, 0.55)], '#101b44', 4);
        poly(c, [X(u), Y(u, 0.66), X(v), Y(v, 0.66), X(v), Y(v, 0.82), X(u), Y(u, 0.82)], L ? '#2f6b5c' : '#0b1a1c', 4); }
    }
    if (L) { const m = at(i + 0.5); ell(c, 960, m.y0 + 24 * m.k, 46 * m.k, 14 * m.k, '#fff0b8', 3); glow(c, 960, m.y0 + 60 * m.k, 420 * m.k, '255,200,110', 0.35);
      if (o.people !== false && i < 3) for (const sgn of [-1, 1]) { const px = 960 + sgn * 540 * m.k; rect(c, px - 46 * m.k, m.y1 - 330 * m.k, 92 * m.k, 140 * m.k, ['#5b4b8a', '#b0506a', '#4f7a8a'][(i + sgn + 3) % 3], 4, 30 * m.k); ell(c, px + wob(t, i + sgn) * 6 * m.k, m.y1 - 372 * m.k, 40 * m.k, 46 * m.k, '#b98660', 4); } }
    // door frame between carriages
    const f = at(i + 1), dw = (f.x1 - f.x0) * 0.24;
    c.beginPath(); c.rect(f.x0, f.y0, f.x1 - f.x0, f.y1 - f.y0); c.rect(960 - dw, f.y0 + (f.y1 - f.y0) * 0.16, dw * 2, (f.y1 - f.y0) * 0.84);
    c.fillStyle = L ? '#4a3040' : '#0a0814'; c.fill('evenodd'); rect(c, 960 - dw, f.y0 + (f.y1 - f.y0) * 0.16, dw * 2, (f.y1 - f.y0) * 0.84, null, 7 * f.k + 2, 8, L ? '#c2924a' : '#2a2440');
  }
  if (o.torch != null) {
    const d = o.torch * (n - 0.6), m = at(d);
    if (o.fallen) { c.save(); c.globalAlpha = 0.3; poly(c, [960, m.y1 - 14, 960 - 320 * m.k, m.y1 + 40, 960 - 320 * m.k, m.y1 - 90 * m.k], '#fff2b0', 0); c.restore(); rect(c, 956, m.y1 - 26, 56 * m.k + 14, 20 * m.k + 6, '#9aa0ac', 3, 4); glow(c, 960, m.y1 - 18, 130 * m.k + 30, '255,240,180', 0.6); }
    else { person(c, {who: 'collector', x: 960 + wob(t * 3) * 10 * m.k, y: m.y1 - 10 * m.k, s: 1.25 * m.k, pose: 'torch', face: -1}, t); glow(c, 960 - 150 * m.k + wob(t * 2) * 30, m.y1 - 260 * m.k, 260 * m.k, '255,240,180', 0.55); }
  }
  for (let i = 0; i < 40; i++) { const k = mod(rnd(i) + t * 0.03 * (1 + rnd(i + 1)), 1); ell(c, rnd(i + 2) * 1920, k * 1080, 2, 2, 'rgba(220,220,255,0.35)', 0); }
}

// ---------------------------------------------------------------- engine cab
export type CabO = {ahead?: 'curve' | 'box' | 'bridge' | 'dark' | 'far'; near?: number; lever?: number; dim?: number; marks?: boolean; speed?: number; sparks?: boolean; burn?: number; lower?: boolean};
export function cab(c: C, t: number, o: CabO, actors: () => void) {
  const sp = o.speed ?? 1, shake = sp * Math.sin(t * 23) * 2.5;
  c.fillStyle = '#1b1620'; c.fillRect(-600, -400, 3120, 1880);
  c.save(); c.translate(0, shake);
  // front window
  c.save(); c.beginPath(); c.rect(560, 110, 1240, 520); c.clip();
  sky(c, t, o.ahead === 'box' || o.ahead === 'far' ? 'fire' : 'night', 420);
  hills(c, 0, 440, 120, '#151c42', 9);
  c.fillStyle = '#0b0a18'; c.fillRect(560, 420, 1240, 300);
  const bend = o.ahead === 'curve' || o.ahead === 'far' || o.ahead === 'box' ? 240 : 0, vx = 1180 + bend;
  for (const s of [-1, 1]) curve(c, 1180 + s * 330, 640, 1180 + s * 90 + bend * 0.2, 500, vx + s * 8, 420, 8, '#9aa0bc');
  for (let i = 0; i < 14; i++) { const k = mod(i / 14 + t * 0.9 * sp, 1), kk = k * k, y = 420 + kk * 230, cx = vx + (1180 - vx) * k; rect(c, cx - (20 + kk * 380), y, 2 * (20 + kk * 380), 2 + kk * 14, '#3a2c34', 0); }
  if (o.ahead === 'box' || o.ahead === 'far') { const k = o.ahead === 'far' ? 0.25 : o.near ?? 0.5; signalBox(c, lerpN(1420, 1620, k), lerpN(470, 830, k), lerpN(0.14, 0.78, k), t, {burn: o.burn ?? 1, lower: o.lower}); }
  if (o.ahead === 'bridge') { c.fillStyle = '#04040c'; c.fillRect(560, 470, 1240, 180); for (let i = 0; i < 4; i++) { rect(c, 700 + i * 120, 470 + i * 6, 60, 16, '#4a3428', 4); } for (const x of [900, 1470]) curve(c, x, 640, x + (1180 - x) * 0.3, 540, x + (1180 - x) * 0.45, 500, 10, '#9aa0bc'); curve(c, 1030, 500, 1010, 520, 1000, 590, 8, '#9aa0bc'); for (let i = 0; i < 9; i++) curve(c, 600 + i * 150, 600 + wob(t, i) * 6, 660 + i * 150, 585, 720 + i * 150, 600 + wob(t, i + 2) * 6, 4, '#2e3d72'); }
  trees(c, t * 300 * sp, 700, '#04060f', 1, 41, 330);
  c.restore();
  // frame and pillars
  rect(c, 560, 110, 1240, 520, null, 30, 26, '#4a3a34'); rect(c, 560, 110, 1240, 520, null, 6, 26); rect(c, 1168, 110, 24, 520, '#4a3a34', 4);
  if (o.marks) for (let i = 0; i < 150; i++) { const x = 620 + (i % 50) * 22, y = 34 + Math.floor(i / 50) * 24; if (i % 5 === 4) curve(c, x - 70, y + 14, x - 40, y + 8, x - 8, y + 2, 3, '#d8c8a8'); else curve(c, x, y, x + 2, y + 9, x + rnd(i) * 5, y + 18, 3, '#d8c8a8'); }
  // control desk
  poly(c, [430, 660, 1920, 660, 2100, 800, 2100, 1300, 320, 1300], lg(c, 0, 660, 0, 1080, ['#4a3830', '#1c1416']), 6);
  for (let i = 0; i < 6; i++) { const x = 1000 + i * 150, y = 740 + (i % 2) * 40; ell(c, x, y, 56, 50, '#c2924a', 5); ell(c, x, y, 44, 39, '#e8e0c4', 3); const a = -2.3 + (o.lever ?? 0) * -0.5 + 1.6 * (0.5 + 0.4 * Math.sin(t * (1 + i * 0.3) + i)); curve(c, x, y, x + Math.cos(a) * 18, y + Math.sin(a) * 16, x + Math.cos(a) * 36, y + Math.sin(a) * 32, 5, '#a8231c'); curve(c, x - 30, y - 8, x, y - 16, x + 30, y - 8, 1.5, '#8a8070'); glow(c, x, y, 80, '255,170,60', 0.16); }
  // brake lever
  const la = -0.5 + (o.lever ?? 0) * 0.9, hx = 820 + Math.sin(la) * 260, hy = 900 - Math.cos(la) * 260;
  rect(c, 750, 880, 150, 60, '#2a2228', 5, 14); curve(c, 820, 900, (820 + hx) / 2, (900 + hy) / 2, hx, hy, 34); curve(c, 820, 900, (820 + hx) / 2, (900 + hy) / 2, hx, hy, 22, '#3a3a46'); ell(c, hx, hy, 34, 34, '#14141c', 6);
  c.restore();
  actors();
  if (o.sparks) { sparks(c, 620, 610, t, 1, 70, 900); sparks(c, 1780, 590, t + 3, -1, 60, 700); }
  glow(c, 1500, 800, 600, '255,150,60', 0.1);
  shade(c, '#05040c', (o.dim ?? 0) * 0.85);
}
const lerpN = (a: number, b: number, k: number) => a + (b - a) * ease(k);

// ---------------------------------------------------------------- outside ledge
export function ledge(c: C, t: number, o: {fire?: number | null; dark?: number; x?: number; face?: boolean; mood?: P['mood']; cling?: boolean; talk?: number; sleepy?: number}) {
  sky(c, t, o.fire != null ? 'fire' : 'night', 800);
  hills(c, t * 80, 760, 200, '#121838', 5); trees(c, t * 600, 900, '#070a1a', 1.2, 3, 190); poles(c, t * 1500, 1080, 700, '#060710', 1100);
  if (o.fire != null) signalBox(c, o.fire, 1000, 0.8, t, {face: true, talk: o.talk});
  rect(c, -600, 900, 3120, 600, '#0a0810', 0);
  for (let i = 0; i < 24; i++) { const x = mod(i * 150 - t * 2600, 2900) - 400; curve(c, x, 960 + rnd(i) * 110, x + 90, 960 + rnd(i) * 110, x + 180, 960 + rnd(i) * 110, 5, '#3a3852'); }
  // the luggage van fills the left two thirds
  const bob = Math.sin(t * 13) * 4;
  c.save(); c.translate(0, bob);
  rect(c, -700, 180, 1900, 640, lg(c, 0, 180, 0, 820, ['#4a2634', '#2c1620']), 7, 30); rect(c, -700, 150, 1900, 50, '#241a2a', 6, 18);
  for (let i = -4; i < 8; i++) { rect(c, i * 160, 200, 18, 600, '#5e3242', 4); for (let k = 0; k < 8; k++) ell(c, i * 160 + 9, 230 + k * 76, 4, 4, '#c99a45', 0); }
  rect(c, -700, 330, 1900, 22, '#c99a45', 4); rect(c, -700, 790, 1920, 40, '#8d93ad', 5);
  rect(c, 1190, 240, 300, 580, '#22303e', 7, 20); rect(c, 1240, 300, 170, 160, '#ffd477', 6, 14); glow(c, 1320, 380, 260, '255,200,100', 0.4);
  wheel(c, 240, 880, 74, t * 9000); wheel(c, 440, 880, 74, t * 9000); wheel(c, 1320, 890, 70, t * 9000);
  const x = o.x ?? 660;
  person(c, {who: 'ayaan', x, y: 802, s: 0.92, pose: 'cling', mood: o.mood ?? 'determined', talk: o.talk && !o.face ? o.talk : 0, eyes: o.sleepy != null ? 1 - o.sleepy : undefined, look: 1}, t);
  c.restore();
  for (let i = 0; i < 50; i++) { const wx = mod(-t * (1800 + rnd(i) * 1400) + rnd(i + 3) * 2600, 2600) - 300, wy = rnd(i + 5) * 1080; curve(c, wx, wy, wx + 50, wy - 2, wx + 110 + rnd(i) * 80, wy, 2.5, 'rgba(200,215,255,0.35)'); }
  shade(c, '#04040e', (o.dark ?? 0) * 0.6);
}
