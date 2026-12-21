// TAKES: the camera shot list with real times (generated from shots.ts + the voice).
import {TIMED, beatsOf} from './render';
export const TAKES = TIMED.map((s, i) => ({n: i + 1, t0: s.t0, t1: s.t1, beats: beatsOf(s), note: s.note, anchor: s.at, cam: s.cam ?? null}));
