// SFX cues come from the shot list (one cue = one visible event). They are pre-mixed into public/03_night_mail/bed.mp3
// by source/make_bed.py, together with the quiet train / wind / fire ambience.
import {TIMED} from './render';
export const SFX = TIMED.filter((s) => s.sfx).map((s) => ({t: +s.t0.toFixed(3), s: s.sfx as string, why: s.note}));
export const AMBIENCE = TIMED.map((s) => ({t0: +s.t0.toFixed(3), t1: +s.t1.toFixed(3), a: s.amb ?? 'quiet'}));
