// writes cues.json + storyboard.md from the shot list
import {writeFileSync} from 'fs';
import {SFX, AMBIENCE} from '../sfx';
import {TAKES} from '../takes';
writeFileSync(new URL('./cues.json', import.meta.url), JSON.stringify({sfx: SFX, amb: AMBIENCE}));
const m = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
writeFileSync(new URL('./storyboard.md', import.meta.url), '# Storyboard / shot list\n\n| # | start | seconds | beats | on screen | narration starts |\n|---|---|---|---|---|---|\n' +
  TAKES.map((s) => `| ${s.n} | ${m(s.t0)} | ${(s.t1 - s.t0).toFixed(1)} | ${s.beats} | ${s.note} | ${s.anchor.replace(/\|/g, '')} |`).join('\n') + '\n');
const d = TAKES.map((s) => s.t1 - s.t0), beats = TAKES.reduce((a, s) => a + s.beats, 0);
console.log(`${TAKES.length} shots, ${beats} beats, avg beat ${(TAKES[TAKES.length - 1].t1 / beats).toFixed(2)} s, shot min ${Math.min(...d).toFixed(2)} max ${Math.max(...d).toFixed(2)}, ${SFX.length} sfx`);
