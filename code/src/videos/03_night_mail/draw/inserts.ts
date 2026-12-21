// Close-up inserts, other locations (hospital, waiting room, river bridge) and title card.
import {C, INK, rect, ell, poly, curve, lg, glow, text, flames, smoke, rnd, wob, ease, clamp} from './core';
import {person, face, head, CAST, P, Who} from './chars';
import {sky, hills, trees, wheel, signalBox} from './sets';

const HAND = '#c98e66';
function backdrop(c: C, t: number, a: string, b: string, rgb = '255,190,110') {
  c.fillStyle = lg(c, 0, 0, 0, 1080, [a, b]); c.fillRect(-600, -400, 3120, 1880);
  glow(c, 960 + wob(t * 0.6) * 60, 460, 900, rgb, 0.22);
  for (let i = 0; i < 46; i++) { const k = (rnd(i) + t * 0.025 * (0.4 + rnd(i + 1))) % 1; ell(c, rnd(i + 2) * 1920 + wob(t, i) * 16, 1080 - k * 1080, 2 + rnd(i + 4) * 3, 2 + rnd(i + 4) * 3, `rgba(${rgb},0.4)`, 0); }
}
function fist(c: C, x: number, y: number, s: number, col = HAND, dir = 1) {
  c.save(); c.translate(x, y); c.scale(s * dir, s);
  rect(c, -430, -48, 400, 130, '#2f6f73', 7, 50); rect(c, -80, -70, 190, 160, col, 7, 60);
  for (let i = 0; i < 4; i++) rect(c, 50, -74 + i * 40, 92, 38, col, 6, 19);
  rect(c, -20, -100, 110, 46, col, 6, 23); c.restore();
}
export type InsO = {k: string; text?: string; prog?: number; mood?: P['mood']; who?: Who; talk?: number; open?: number; n?: number; p?: number};
export function insert(c: C, t: number, u: number, o: InsO) {
  const k = o.k;
  if (k === 'face') {   // big expressive close-up of anyone
    const who = o.who ?? 'ayaan', L = CAST[who];
    backdrop(c, t, '#1a1640', '#4a2444', o.mood === 'fear' || o.mood === 'shock' ? '255,120,60' : '130,150,255');
    c.save(); c.globalAlpha = 0.5; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + t * 0.05; curve(c, 960 + Math.cos(a) * 620, 540 + Math.sin(a) * 420, 960 + Math.cos(a) * 900, 540 + Math.sin(a) * 600, 960 + Math.cos(a) * 1300, 540 + Math.sin(a) * 900, o.mood === 'fear' || o.mood === 'shock' ? 16 : 5, 'rgba(190,190,255,0.25)'); } c.restore();
    person(c, {who, x: 960 + wob(t * 0.5) * 8, y: 540 + (235 + 185 + 94) * 3.5 * L.h + 10, s: 3.5, pose: 'idle', mood: o.mood ?? 'neutral', talk: o.talk, eyes: o.open, prop: o.text === 'whistle' ? 'whistle' : undefined}, t);
    if (o.mood === 'fear') for (let i = 0; i < 3; i++) { const d = (t * 0.5 + i / 3) % 1; ell(c, 660 + i * 290, 330 + d * 260, 13, 22, `rgba(170,220,255,${clamp(0.9 - d).toFixed(3)})`, 3); }
    return;
  }
  if (k === 'eyes') {
    const L = CAST[o.who ?? 'ayaan'], open = clamp(o.open ?? 1, 0, 1.2) * (((t % 2.9) < 0.12 && (o.open ?? 1) > 0.5) ? 0.1 : 1);
    c.fillStyle = L.skin; c.fillRect(-600, -400, 3120, 1880);
    c.save(); c.globalAlpha = 0.35; c.fillStyle = lg(c, 0, 0, 1920, 0, ['#2a1040', L.skin, '#ff8a40']); c.fillRect(-600, -400, 3120, 1880); c.restore();
    for (const x of [530, 1390]) {
      if (open < 0.12) curve(c, x - 300, 540, x, 700, x + 300, 540, 26);
      else { c.save(); c.beginPath(); c.moveTo(x - 320, 540); c.quadraticCurveTo(x, 540 - 310 * open, x + 320, 540); c.quadraticCurveTo(x, 540 + 250 * open, x - 320, 540); c.closePath(); c.fillStyle = '#fbf6ee'; c.fill(); c.clip();
        const lx = x + wob(t * 1.4) * 40, warm = o.mood === 'fear';
        ell(c, lx, 540, 130, 130, o.who === 'idris' ? '#7a8294' : '#5a3420', 10); ell(c, lx, 540, warm ? 44 : 66, warm ? 44 : 66, INK, 0); ell(c, lx - 44, 496, 28, 28, '#fff', 0);
        if (o.text === 'fire') flames(c, lx + 34, 590, 70, 90, t, 2, 3);
        if (o.who === 'idris' || o.mood === 'sleepy') for (let i = 0; i < 9; i++) curve(c, x - 300 + i * 74, 500 + rnd(i) * 80, x - 270 + i * 70, 540, x - 240 + i * 74, 520 + rnd(i + 4) * 90, 4, 'rgba(190,40,40,0.55)');
        c.restore(); c.beginPath(); c.moveTo(x - 320, 540); c.quadraticCurveTo(x, 540 - 310 * open, x + 320, 540); c.quadraticCurveTo(x, 540 + 250 * open, x - 320, 540); c.lineWidth = 22; c.strokeStyle = INK; c.stroke(); }
      curve(c, x - 300, 290 - (o.mood === 'fear' ? 30 : 0), x, 180, x + 300, 270, 56, o.who === 'idris' ? '#e4e3ea' : '#1c1520');
    }
    return;
  }
  if (k === 'phone') {
    backdrop(c, t, '#0c1030', '#241a3a', '110,170,255'); const y = wob(t) * 8;
    rect(c, 700, 90 + y, 520, 940, '#191b28', 10, 70); rect(c, 726, 140 + y, 468, 840, '#dfeaff', 0, 36); glow(c, 960, 540, 620, '130,180,255', 0.18);
    text(c, '11:50', 960, 270 + y, o.text === 'msg' ? 70 : 150, '#1c2340', 'Arial, sans-serif');
    if (o.text === 'msg') { rect(c, 760, 380 + y, 400, 250 * ease(u * 3), '#ffffff', 5, 34); if (u > 0.15) { text(c, 'Mum', 800, 418 + y, 34, '#7a4a62', 'Arial, sans-serif', 'left'); text(c, 'I am scared.', 800, 476 + y, 44, '#1c2340', 'Arial, sans-serif', 'left'); text(c, 'I cannot wait', 800, 536 + y, 44, '#1c2340', 'Arial, sans-serif', 'left'); text(c, 'to see you.', 800, 592 + y, 44, '#1c2340', 'Arial, sans-serif', 'left'); } }
    else { for (let i = 0; i < 4; i++) rect(c, 858 + i * 54, 470 + y - i * 26, 34, 40 + i * 26, '#c4cbe0', 4, 6); curve(c, 846, 380 + y, 960, 470 + y, 1076, 540 + y, 16, '#d8342c'); text(c, 'No service', 960, 640 + y, 48, '#d8342c', 'Arial, sans-serif'); }
    curve(c, 1100, 140 + y, 1030, 260 + y, 1194, 330 + y, 3, '#8090b0');
    fist(c, 640, 860 + y, 1.3); return;
  }
  if (k === 'watch') {
    const ring = o.text === 'ring', sh = ring ? Math.sin(t * 60) * 12 : 0;
    backdrop(c, t, '#181430', '#3a2438', ring ? '255,90,60' : '255,200,120');
    rect(c, -200, 390, 2320, 310, HAND, 8, 140); rect(c, -300, 370, 700, 350, '#2f6f73', 8, 80);
    c.save(); c.translate(1060 + sh, 540); rect(c, -150, -330, 300, 660, '#3a3c46', 8, 60); ell(c, 0, 0, 290, 290, '#aab4bf', 10); ell(c, 0, 0, 236, 236, '#f4f1e6', 6);
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; curve(c, Math.cos(a) * 190, Math.sin(a) * 190, Math.cos(a) * 202, Math.sin(a) * 202, Math.cos(a) * 218, Math.sin(a) * 218, i % 3 ? 7 : 16); }
    const hm = o.text === 'off' ? 2.2 : -2.09; curve(c, 0, 0, Math.cos(-1.66) * 70, Math.sin(-1.66) * 70, Math.cos(-1.66) * 130, Math.sin(-1.66) * 130, 20); curve(c, 0, 0, Math.cos(hm) * 100, Math.sin(hm) * 100, Math.cos(hm) * 188, Math.sin(hm) * 188, 13);
    const sa = t * 6.283 / 6; curve(c, 0, 0, Math.cos(sa) * 100, Math.sin(sa) * 100, Math.cos(sa) * 200, Math.sin(sa) * 200, 6, '#c8321e'); ell(c, 0, 0, 16, 16, INK, 0); rect(c, 286, -34, 46, 68, '#aab4bf', 7, 10); c.restore();
    if (ring) for (let i = 0; i < 4; i++) { const d = (t * 2 + i / 4) % 1; ell(c, 1060, 540, 320 + d * 420, 320 + d * 420, null, 14 * (1 - d) + 1, 0, `rgba(255,120,80,${clamp(1 - d).toFixed(3)})`); }
    return;
  }
  if (k === 'whistle') {
    backdrop(c, t, '#1c1438', '#4a2436'); const y = Math.sin(t * 2) * 14, blow = o.text === 'blow';
    curve(c, 640, 540 + y, 500 + Math.sin(t * 2.4) * 60, -40, 1100, -60, 18, '#d8342c');
    fist(c, 600, 640 + y, 1.3);
    rect(c, 720, 500 + y, 640, 170, lg(c, 0, 500, 0, 670, ['#eef3f7', '#8c98a8']), 9, 56); rect(c, 1270, 520 + y, 130, 130, '#aab4bf', 8, 20); ell(c, 930, 510 + y, 70, 26, '#2a2c38', 7); rect(c, 1080, 500 + y, 26, 170, '#d8a94a', 5);
    if (blow) for (let i = 0; i < 6; i++) { const d = (t * 2.5 + i / 6) % 1; curve(c, 930 - 90 - d * 300, 450 - d * 260, 930, 330 - d * 420, 930 + 90 + d * 300, 450 - d * 260, 14 * (1 - d) + 2, `rgba(255,240,190,${clamp(1 - d).toFixed(3)})`); }
    return;
  }
  if (k === 'needles') {
    backdrop(c, t, '#2a1a34', '#1c1430', '190,170,255'); const stop = o.text === 'fall' ? clamp((u - 0.45) * 2.2) : 0, speed = o.text === 'slow' ? 9 * (1 - u * 0.85) : 9;
    rect(c, -200, 760, 2320, 500, '#2f6b5c', 8, 60);
    c.save(); c.translate(960, 500 + stop * stop * 560); c.rotate(stop * 0.7);
    poly(c, [-250, 20, 240, 0, 270, 300, -230, 330], '#d9776a', 8); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) curve(c, -215 + i * 52, 46 + j * 44, -200 + i * 52, 68 + j * 44, -185 + i * 52, 46 + j * 44, 6, '#8a3a3a');
    const a = Math.sin(t * speed) * 0.16 * (1 - stop);
    for (const s of [-1, 1]) { c.save(); c.rotate(s * (0.42 + a * s)); curve(c, s * -420, 30, 0, 30, s * 330, 30, 30); curve(c, s * -420, 30, 0, 30, s * 330, 30, 18, '#d8dee6'); ell(c, s * -420, 30, 30, 30, '#c2924a', 7); c.restore(); }
    c.restore(); const by = 840 + Math.sin(t * 3) * 6; ell(c, 1540, by, 120, 110, '#d9776a', 8); for (let i = 0; i < 5; i++) curve(c, 1430, by - 40 + i * 24, 1540, by - 110 + i * 40, 1650, by - 30 + i * 20, 5, '#8a3a3a'); curve(c, 1430, by, 1250, 940, 1100, 700 + stop * 400, 6, '#d9776a');
    return;
  }
  if (k === 'flask') {
    backdrop(c, t, '#241834', '#4a2a30'); rect(c, -300, 820, 2500, 400, '#8a5a30', 8);
    const roll = o.text === 'roll' ? Math.sin(t * 1.7) * 200 : 0, lift = o.text === 'lift' ? ease(u * 1.6) * 260 : 0;
    if (o.text === 'lift' || o.text === 'paper') { poly(c, [830, 800, 1150, 782, 1180, 850, 850, 872], '#e8d9a8', 7); curve(c, 880, 824, 1000, 816, 1130, 810, 5, '#8a744a'); if (lift > 100) glow(c, 1000, 820, 220, '255,230,150', 0.5); }
    c.save(); c.translate(960 + roll, 700 - lift); c.rotate(o.text === 'roll' ? 1.5708 : -lift / 900);
    rect(c, -110, -230, 220, 360, lg(c, -110, 0, 110, 0, ['#2f6240', '#5a9a6a', '#2a5638']), 9, 50); rect(c, -66, -300, 132, 76, '#c2cad0', 8, 14); curve(c, -60, -90, 0, -50, 50, -120, 12, '#1f4a30'); c.restore();
    if (o.text === 'lift') fist(c, 790 + roll, 690 - lift, 1.2); return;
  }
  if (k === 'clipping') {
    backdrop(c, t, '#1c1428', '#3a2430', '255,210,140'); const z = 1 + u * 0.06;
    c.save(); c.translate(960, 540); c.scale(z, z); c.rotate(-0.025 + wob(t * 0.4) * 0.006);
    poly(c, [-640, -470, 600, -490, 650, 470, -620, 490], '#e6d6a6', 8); curve(c, -620, 10, 0, -6, 630, 6, 3, 'rgba(120,90,40,0.4)'); curve(c, 0, -480, -6, 0, 6, 480, 3, 'rgba(120,90,40,0.4)');
    text(c, 'THE DAILY REPORT', 0, -410, 46, '#4a3a22'); curve(c, -560, -370, 0, -376, 560, -370, 6, '#4a3a22');
    text(c, 'NIGHT MAIL FALLS', 0, -300, 92, '#2a1c10'); text(c, 'INTO THE RIVER', 0, -200, 92, '#2a1c10');
    text(c, 'Train ran past danger signal at Karsan Junction', 0, -112, 38, '#4a3a22');
    rect(c, -540, -60, 420, 300, '#a89a74', 6); signalBox(c, -330, 232, 0.36, 0.4, {burn: 1});
    for (let i = 0; i < 11; i++) curve(c, -60, -50 + i * 30, 230, -54 + i * 30, i % 4 === 3 ? 300 : 530, -50 + i * 30, 8, '#7a6a48');
    if (o.text !== 'head') { const w = ease(clamp(u * 1.3)); c.save(); c.beginPath(); c.rect(-600, 270, 1200 * w, 200); c.clip(); text(c, 'My father stayed at his post. I will ride', 0, 330, 46, '#1f3f9a', 'italic Georgia, serif'); text(c, 'until I learn why the train did not.', 0, 395, 46, '#1f3f9a', 'italic Georgia, serif'); c.restore(); }
    c.restore(); return;
  }
  if (k === 'brake') {
    backdrop(c, t, '#181018', '#3a2420', '255,150,70'); const p = o.p ?? 0, sh = o.text === 'strain' ? Math.sin(t * 38) * 7 : 0;
    const a = -0.45 + p * 0.95; rect(c, 700, 880, 520, 240, '#2a2228', 9, 40);
    c.save(); c.translate(960 + sh, 940); c.rotate(a); rect(c, -44, -640, 88, 660, lg(c, -44, 0, 44, 0, ['#20202a', '#63667a', '#181820']), 9, 30); ell(c, 0, -660, 90, 90, '#14141c', 10);
    const hc = o.who === 'idris' ? '#a89890' : HAND;
    if (o.text !== 'alone') { fist(c, -70, -520, 1.15, hc); }
    if (o.open) { c.save(); c.globalAlpha = o.open; fist(c, -70, -520, 1.16, '#8d8f98'); c.restore(); }
    c.restore();
    if (o.text === 'cold') { for (let i = 0; i < 3; i++) ell(c, 930, 520, 130 + i * 34 + Math.sin(t * 4 + i) * 8, 56 + i * 10, null, 9 - i * 2, -0.4, `rgba(150,200,255,${clamp(ease(u * 2) * (0.8 - i * 0.2)).toFixed(3)})`); glow(c, 900, 520, 320, '120,180,255', 0.4 * u); }
    if (o.text === 'move') for (let i = 0; i < 50; i++) { const d = (t * 1.6 + rnd(i)) % 1; curve(c, 960 + (rnd(i + 1) - 0.5) * 1600 * d, 900 - d * 500 * rnd(i + 2), 960 + (rnd(i + 1) - 0.5) * 1640 * d, 896 - d * 505 * rnd(i + 2), 960 + (rnd(i + 1) - 0.5) * 1700 * d, 890 - d * 510 * rnd(i + 2), 6, '#ffd26a'); }
    return;
  }
  if (k === 'marks') {
    backdrop(c, t, '#2a1c1c', '#3a2a28', '255,170,90'); const shown = Math.floor(260 * clamp(0.35 + u * 0.8));
    for (let i = 0; i < shown; i++) { const x = 150 + (i % 40) * 42, y = 80 + Math.floor(i / 40) * 62; if (i % 5 === 4) curve(c, x - 134, y + 40, x - 70, y + 22, x - 8, y + 6, 6, '#d8c8a8'); else curve(c, x, y, x + rnd(i) * 8 - 4, y + 24, x + rnd(i + 1) * 10 - 5, y + 48, 6, '#d8c8a8'); }
    if (o.text === 'words') { rect(c, 260, 560, 1400, 380, 'rgba(20,10,12,0.85)', 6, 30); const w = ease(u * 1.5); c.save(); c.beginPath(); c.rect(260, 560, 1400 * w, 400); c.clip(); text(c, 'THE HAND THAT STOPS THE TRAIN', 960, 690, 72, '#f0e0bc'); text(c, 'KEEPS THE TRAIN', 960, 810, 96, '#ff9a5a'); c.restore(); }
    return;
  }
  if (k === 'chain') {
    backdrop(c, t, '#241830', '#4a2a34'); const br = clamp((u - 0.45) * 3), sw = Math.sin(t * 5) * 20 * br;
    rect(c, -200, 90, 2320, 80, '#b88a46', 8); rect(c, 700, 80, 520, 100, '#a8231c', 8, 14); text(c, 'EMERGENCY', 960, 132, 56, '#fff', 'Arial, sans-serif');
    for (let i = 0; i < 9; i++) { const y = 190 + i * 62 + (i > 3 ? br * br * 300 : 0); ell(c, 960 + (i > 3 ? sw + br * 60 : 0), y, i % 2 ? 16 : 34, 46, null, 22, br * (i > 3 ? 0.3 : 0), INK); ell(c, 960 + (i > 3 ? sw + br * 60 : 0), y, i % 2 ? 16 : 34, 46, null, 12, br * (i > 3 ? 0.3 : 0), '#9a6a48'); }
    fist(c, 880 + br * 40, 660 + br * br * 320, 1.3);
    if (br > 0) for (let i = 0; i < 40; i++) ell(c, 960 + (rnd(i) - 0.5) * 340 * br, 420 + rnd(i + 2) * 420 * br, 6, 6, '#b0663a', 0);
    return;
  }
  if (k === 'lamp') {
    backdrop(c, t, '#1a1028', '#4a1c20', '255,60,40'); const sw = o.text === 'still' ? 0 : o.text === 'down' ? 0 : Math.sin(t * 1.9) * 0.55, dn = o.text === 'down' ? ease(u * 1.4) * 260 : 0;
    c.save(); c.translate(960, -60 + dn); c.rotate(sw); fist(c, -40, 300, 1.2, '#a87552'); rect(c, -12, 320, 24, 190, '#2a2224', 6); rect(c, -170, 500, 340, 360, '#3a2a2a', 10, 50); const out = o.text === 'down' ? clamp((u - 0.6) * 3) : 0; ell(c, 0, 680, 112, 126, out > 0.8 ? '#5a2a24' : '#ff4a2e', 8); ell(c, -36, 640, 32, 40, '#ffd0b0', 0); rect(c, -190, 860, 380, 52, '#2a2224', 8, 16); glow(c, 0, 690, 700 * (1 - out * 0.8), '255,60,30', 0.6 * (1 - out)); c.restore(); return;
  }
  if (k === 'cap') {
    backdrop(c, t, '#141420', '#34303c', '200,200,230'); const y = wob(t) * 14 - ease(u) * 30; fist(c, 760, 760 + y, 1.6, '#a89890');
    c.save(); c.translate(1080, 560 + y); c.rotate(-0.08 + wob(t * 0.7) * 0.04); poly(c, [-300, 90, -260, -180, 20, -260, 270, -150, 300, 90], '#8b8b93', 10); rect(c, -316, 50, 636, 90, '#62626c', 9, 30); poly(c, [-200, 140, 200, 140, 260, 230, -80, 250], '#1c1c26', 9); ell(c, 0, 92, 44, 38, '#d8a94a', 7); c.restore(); return;
  }
  if (k === 'ticket') {
    backdrop(c, t, '#201638', '#3a2a48'); const y = wob(t) * 10; fist(c, 560, 720 + y, 1.5);
    c.save(); c.translate(1080, 540 + y); c.rotate(-0.07); rect(c, -460, -230, 920, 460, '#efe2b8', 9, 30); for (let i = 0; i < 9; i++) ell(c, 250, -190 + i * 48, 8, 8, '#201638', 0);
    text(c, 'NIGHT MAIL', -110, -130, 90, '#5a2433'); text(c, o.text ?? 'CARRIAGE 3 OF 8', -110, 10, 58, '#2a1c10'); text(c, 'ADMIT ONE PASSENGER', -110, 110, 40, '#7a6a48'); c.restore(); return;
  }
  if (k === 'clock') {
    backdrop(c, t, '#10122c', '#2a2048', '150,170,255'); const cyc = o.text === 'stuck';
    ell(c, 960, 500, 390, 390, '#c2924a', 12); ell(c, 960, 500, 340, 340, '#f4f1e6', 8);
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 - 1.5708; text(c, String(i === 0 ? 12 : i), 960 + Math.cos(a) * 275, 500 + Math.sin(a) * 275, 60, INK); }
    const mm = (cyc ? 50 + Math.max(0, Math.sin(t * 8)) * 0.35 : 43 + 7 * ease(u * 2)) / 60 * 6.283 - 1.5708, hh = (11.83 / 12) * 6.283 - 1.5708;
    curve(c, 960, 500, 960 + Math.cos(hh) * 80, 500 + Math.sin(hh) * 80, 960 + Math.cos(hh) * 165, 500 + Math.sin(hh) * 165, 24); curve(c, 960, 500, 960 + Math.cos(mm) * 130, 500 + Math.sin(mm) * 130, 960 + Math.cos(mm) * 270, 500 + Math.sin(mm) * 270, 14); ell(c, 960, 500, 22, 22, '#a8231c', 6);
    text(c, '11:50', 960, 990, 90, '#e8ecff', 'Arial, sans-serif'); return;
  }
  if (k === 'note') {   // memory / promise card: two people on phones, split screen
    c.fillStyle = lg(c, 0, 0, 0, 1080, ['#1a1a46', '#4a2a50']); c.fillRect(-600, -400, 3120, 1880); trees(c, t * 300, 900, '#0b0d24', 1.2, 3); 
    person(c, {who: 'ayaan', x: 470, y: 1330, s: 1.8, pose: 'phone', mood: o.mood ?? 'smile', talk: o.n === 1 ? o.talk : 0, prop: 'phone'}, t);
    c.save(); c.beginPath(); c.moveTo(1040, -100); c.lineTo(2500, -100); c.lineTo(2500, 1200); c.lineTo(880, 1200); c.closePath(); c.clip();
    c.fillStyle = lg(c, 0, 0, 0, 1080, ['#bcd4dc', '#7f9cae']); c.fillRect(800, -200, 1800, 1500); rect(c, 1600, 120, 260, 300, '#152048', 8, 10); ell(c, 1760, 200, 40, 40, '#eef0ff', 0);
    rect(c, 1080, 760, 800, 120, '#e8eef2', 7, 30);
    person(c, {who: 'mum', x: 1440, y: 1280, s: 1.75, face: -1, pose: 'phone', mood: 'smile', talk: o.n === 2 ? o.talk : 0, prop: 'phone'}, t);
    c.restore(); curve(c, 1040, -40, 960, 540, 880, 1120, 22, '#f0e0bc'); return;
  }
  if (k === 'title') {
    sky(c, t, 'fire', 800); hills(c, t * 30, 760, 180, '#161c44', 3); signalBox(c, 1500, 960, 0.85, t, {man: true}); hills(c, t * 60, 960, 60, '#0a0c1e', 9);
    const a = ease(u * 3); c.save(); c.globalAlpha = a; text(c, 'THE TRAIN THAT', 660, 320, 104, '#fff0d0', '"Archivo Black", Impact, sans-serif'); text(c, 'WOULD NOT', 660, 450, 104, '#fff0d0', '"Archivo Black", Impact, sans-serif'); text(c, 'LET US OFF', 660, 600, 140, '#ff6a3a', '"Archivo Black", Impact, sans-serif'); c.restore(); return;
  }
}
export function hospital(c: C, t: number, o: {mum?: boolean; ayaan?: boolean; nurse?: boolean; wait?: boolean; mood?: P['mood']; mumMood?: P['mood']; hold?: boolean; sleep?: number; talk?: number; speaker?: string}) {
  c.fillStyle = lg(c, 0, 0, 0, 900, o.wait ? ['#c9d6d0', '#9fb2b4'] : ['#d4e4e8', '#a8c2cc']); c.fillRect(-600, -400, 3120, 1880);
  rect(c, 1260, 130, 460, 420, '#8fbce8', 9, 10); c.save(); c.beginPath(); c.rect(1260, 130, 460, 420); c.clip(); sky(c, t, 'dawn', 560); hills(c, 0, 560, 90, '#6a5a8a', 4); c.restore(); rect(c, 1260, 130, 460, 420, null, 14, 10, '#eef4f4'); curve(c, 1490, 130, 1490, 340, 1490, 550, 10, '#eef4f4');
  rect(c, -600, 900, 3120, 600, '#6f8a90', 0); rect(c, -600, 886, 3120, 22, '#e8f0f0', 4);
  ell(c, 260, 200, 90, 90, '#fff', 8); const a = t * 0.6; curve(c, 260, 200, 290, 190, 318, 180, 9); curve(c, 260, 200, 260 + Math.cos(a) * 30, 200 + Math.sin(a) * 30, 260 + Math.cos(a) * 68, 200 + Math.sin(a) * 68, 5);
  if (o.wait) {
    for (const x of [420, 760, 1100]) { rect(c, x, 560, 280, 250, '#3f7a84', 7, 34); rect(c, x - 6, 790, 292, 40, '#4a909a', 6, 14); rect(c, x + 20, 830, 18, 90, '#33444a', 4); rect(c, x + 240, 830, 18, 90, '#33444a', 4); }
    rect(c, 1540, 620, 90, 280, '#4f8a5a', 6, 30); ell(c, 1585, 570, 90, 110, '#4f8a5a', 6);
    person(c, {who: 'ayaan', x: 900, y: 800, s: 1.05, sit: true, pose: o.sleep ? 'sleep' : 'wrist', mood: o.mood ?? 'neutral', eyes: o.sleep != null ? 1 - o.sleep : undefined, prop: 'watch', talk: o.talk}, t);
    return;
  }
  // bed
  rect(c, 330, 560, 60, 360, '#e8f0f0', 7, 20); rect(c, 370, 720, 800, 110, '#f4f8fa', 7, 30);
  rect(c, 1140, 660, 50, 260, '#e8f0f0', 7, 18); rect(c, 410, 640, 200, 100, '#fff', 6, 46);
  curve(c, 240, 340, 240, 640, 240, 920, 12, '#8a9aa0'); rect(c, 196, 330, 90, 130, 'rgba(180,220,255,0.8)', 6, 24); curve(c, 240, 460, 330, 600, 560, 700, 4, '#8a9aa0');
  if (o.mum !== false) { person(c, {who: 'mum', x: 590, y: 760, s: 0.95, sit: true, pose: o.hold ? 'reach' : 'idle', mood: o.mumMood ?? 'smile', talk: o.speaker === 'mum' ? o.talk : 0}, t); rect(c, 620, 730, 540, 120, '#8fb8d0', 7, 46); for (let i = 0; i < 4; i++) curve(c, 700 + i * 110, 740, 720 + i * 110, 790, 700 + i * 110, 840, 4, '#6a94ae'); }
  if (o.ayaan) person(c, {who: 'ayaan', x: o.hold ? 990 : 1340, y: 930, s: 1.05, face: -1, pose: o.hold ? 'reach' : 'idle', mood: o.mood ?? 'smile', talk: o.speaker === 'ayaan' ? o.talk : 0}, t);
  if (o.nurse) person(c, {who: 'nurse', x: 1640 - ease(clamp(t % 8 / 3)) * 120, y: 930, s: 1.02, face: -1, pose: 'open', mood: 'smile'}, t);
  if (o.hold) glow(c, 820, 720, 260, '255,210,140', 0.35);
}
export function bridge(c: C, t: number, u: number, o: {fall?: boolean; edge?: boolean}) {
  sky(c, t, o.edge ? 'fire' : 'night', 700); hills(c, 0, 640, 220, '#151c42', 21);
  c.fillStyle = lg(c, 0, 760, 0, 1080, ['#1c2a5a', '#070a1c']); c.fillRect(-600, 780, 3120, 700);
  for (let i = 0; i < 30; i++) { const x = ((i * 190 + t * (60 + rnd(i) * 60)) % 2500) - 300, y = 810 + rnd(i + 2) * 250; curve(c, x, y, x + 60, y - 14, x + 130, y, 5, '#3a5090'); }
  for (let x = -120; x < 1100; x += 210) { rect(c, x, 560, 60, 330, '#3a2a30', 6); curve(c, x + 30, 580, x + 140, 700, x + 240, 580, 10, '#3a2a30'); }
  rect(c, -600, 540, 1750, 36, '#5a4038', 6); for (let x = 1600; x < 2300; x += 210) { rect(c, x, 600, 60, 300, '#3a2a30', 6); } rect(c, 1620, 540, 800, 36, '#5a4038', 6);
  for (let i = 0; i < 4; i++) poly(c, [1150 + i * 34, 540 + i * 40, 1210 + i * 40, 552 + i * 52, 1160 + i * 30, 566 + i * 46], '#5a4038', 4);
  const car = (x: number, y: number, r: number, eng: boolean) => { c.save(); c.translate(x, y); c.rotate(r); rect(c, -130, -150, 260, 140, eng ? '#22303e' : '#5a2433', 6, 20); for (let k = 0; k < 4; k++) rect(c, -112 + k * 60, -126, 42, 52, '#ffd477', 4, 6); wheel(c, -80, 0, 24, t * 900); wheel(c, 80, 0, 24, t * 900); c.restore(); };
  if (o.fall) { const k = ease(clamp(u * 1.1)); const pos = (d: number) => { const x = 700 + k * 760 - d * 280; const over = Math.max(0, x - 1100); return [x, 540 + over * over * 0.0035, Math.min(1.3, over * 0.003)]; }; for (let i = 0; i < 4; i++) { const [x, y, r] = pos(i); car(x, y, r, i === 0); } if (k > 0.55) for (let i = 0; i < 50; i++) { const d = (t + rnd(i)) % 1; ell(c, 1400 + (rnd(i + 1) - 0.5) * 500, 900 - Math.sin(d * 3.14) * 260 * rnd(i + 3), 9 * (1 - d) + 2, 9 * (1 - d) + 2, '#cfe0ff', 0); } }
  if (o.edge) { for (let i = 3; i >= 1; i--) car(900 - i * 278, 540, 0, false); car(1000, 540, 0, true); glow(c, 1150, 470, 160, '255,240,190', 0.8); c.save(); c.globalAlpha = 0.2; poly(c, [1134, 450, 1800, 340, 1800, 640, 1134, 490], '#fff2bd', 0); c.restore(); smoke(c, 1020, 370, t, 46, 4, 0.5); }
}
