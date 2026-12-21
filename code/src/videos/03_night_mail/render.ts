// Pure frame renderer: time -> shot -> camera -> picture. No state between frames.
import {C, clamp, ease, lerp} from './draw/core';
import {WORDS, DURATION} from './timeline';
import {SHOTS, Shot, Cam} from './shots';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const TOK = WORDS.map((w) => norm(w[0]));
export type Timed = Shot & {t0: number; t1: number};
export const TIMED: Timed[] = (() => {
  let from = 0;
  const starts = SHOTS.map((s) => {
    const q = s.at.split(/\s+/).map(norm).filter(Boolean);
    for (let i = from; i <= TOK.length - q.length; i++) {
      if (q.every((w, k) => TOK[i + k] === w)) { from = i + q.length; return Math.max(0, WORDS[i][1] - 0.1); }
    }
    throw new Error(`shot anchor not found in order: "${s.at}"`);
  });
  starts[0] = 0;
  return SHOTS.map((s, i) => ({...s, t0: starts[i], t1: i + 1 < starts.length ? starts[i + 1] : DURATION}));
})();

/** quoted speech in the narration -> mouth movement */
const QUOTED: boolean[] = (() => { let open = false; return WORDS.map((w) => { let q = open; for (const ch of w[0]) if (ch === '"') { open = !open; q = true; } return q; }); })();
const wordAt = (t: number) => { let a = 0, b = WORDS.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (WORDS[m][1] <= t) a = m; else b = m - 1; } return a; };
export function talkAt(t: number, needQuote = true) {
  const i = wordAt(t), w = WORDS[i];
  if (t > w[2] || (needQuote && !QUOTED[i])) return 0;
  return 0.25 + 0.75 * Math.abs(Math.sin(t * 17 + i));
}

export function shotIndex(t: number) { let a = 0, b = TIMED.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (TIMED[m].t0 <= t) a = m; else b = m - 1; } return a; }

/** long shots are cut into beats of ~2 s: each beat re-frames (punch in / shift), so the picture keeps changing */
export const BEAT = 1.9;
const CALM = /title|headline|handwriting|forty years old|the rule|message|nine words|ticket|no signal|mouthing|phone|promises|teases|answers|laughs/;
export const beatsOf = (s: Timed) => Math.max(1, Math.round((s.t1 - s.t0) / BEAT));
function camera(s: Timed, u: number): [number, number, number] {
  const c: Cam = s.cam ?? [960, 540, 1.02, 960, 530, 1.14];
  const [x0, y0, z0] = c, x1 = c[3] ?? x0, y1 = c[4] ?? y0, z1 = c[5] ?? z0 * 1.07;
  const n = beatsOf(s), k = Math.min(n - 1, Math.floor(u * n));
  let x = lerp(x0, x1, ease(u)), y = lerp(y0, y1, ease(u)), z = lerp(z0, z1, u);
  const calm = CALM.test(s.note);
  if (calm) { if (k % 2 === 1) z *= 1.06; }
  else if (k % 2 === 1) { z *= 1.22; x += k % 4 === 1 ? 90 / z0 : -90 / z0; y += 20 / z0; }
  else if (k > 0) { z *= 1.08; x += k % 4 === 2 ? -110 / z0 : 110 / z0; }
  // keep the view inside the drawn world
  const hw = 960 / z, hh = 540 / z;
  return [clamp(x, hw - 120, 2040 - hw), clamp(y, hh - 60, 1140 - hh), z];
}

export function renderFrame(c: C, t: number, width: number, height: number) {
  const s = TIMED[shotIndex(t)], dur = s.t1 - s.t0, u = clamp((t - s.t0) / Math.max(0.001, dur));
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#000'; c.fillRect(0, 0, width, height);
  c.setTransform(width / 1920, 0, 0, height / 1080, 0, 0);
  c.save();
  const [x, y, z] = camera(s, u);
  const sk = (s.shake ?? 0) * (s.shake && s.shake > 4 ? Math.max(0.25, 1 - (t - s.t0) / 1.6) : 1);
  c.translate(960 + Math.sin(t * 47) * sk, 540 + Math.cos(t * 39) * sk * 0.7); c.scale(z, z); c.translate(-x, -y);
  s.draw({c, t, u, dur, talk: talkAt(t, s.sp !== undefined), sp: s.sp});
  c.restore();
  // vignette, flash, fades
  const v = c.createRadialGradient(960, 520, 520, 960, 540, 1180); v.addColorStop(0, 'rgba(0,0,8,0)'); v.addColorStop(1, 'rgba(0,0,8,0.6)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080);
  if (s.flash && t - s.t0 < 0.3) { c.globalAlpha = 0.8 * (1 - (t - s.t0) / 0.3); c.fillStyle = '#fff4e0'; c.fillRect(0, 0, 1920, 1080); c.globalAlpha = 1; }
  if (t < 0.25) { c.globalAlpha = 1 - t / 0.25; c.fillStyle = '#000'; c.fillRect(0, 0, 1920, 1080); c.globalAlpha = 1; }
}
