// The "Night Mail" film: a full-frame 2D canvas (no WebGL), the narration, the sound bed and captions.
import '@fontsource/archivo-black/400.css';
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, delayRender, continueRender} from 'remotion';
import {renderFrame} from './render';
import {WORDS, CAPS, HIGHLIGHT_WORDS, TOTAL_FRAMES} from './timeline';
import {AUDIO} from './set';

export const TOTAL = TOTAL_FRAMES;
const key = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');

const Caption: React.FC<{t: number; k: number}> = ({t, k}) => {
  let ci = -1;
  for (let i = 0; i < CAPS.length && WORDS[CAPS[i][0]][1] <= t + 0.03; i++) ci = i;
  if (ci < 0) return null;
  const [a, b] = CAPS[ci], next = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : 1e9;
  if (t > Math.min(WORDS[b][2] + 0.5, next)) return null;
  return (
    <div style={{position: 'absolute', left: 140 * k, right: 140 * k, bottom: 54 * k, textAlign: 'center', fontFamily: '"Archivo Black", Impact, sans-serif',
      fontSize: 50 * k, lineHeight: 1.2, color: '#fff', WebkitTextStroke: `${10 * k}px #0b0814`, paintOrder: 'stroke fill'}}>
      {WORDS.slice(a, b + 1).map((w, i) => <span key={i} style={{color: HIGHLIGHT_WORDS.includes(key(w[0])) ? '#ffd23a' : '#fff'}}>{w[0] + ' '}</span>)}
    </div>
  );
};

export const Video: React.FC = () => {
  const f = useCurrentFrame(), {width, height, fps} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const [handle] = useState(() => delayRender('fonts'));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const done = () => { setReady(true); continueRender(handle); };
    document.fonts.load('400 80px "Archivo Black"').then(() => document.fonts.ready).then(done, done);
  }, [handle]);
  useLayoutEffect(() => {
    const c = ref.current?.getContext('2d', {alpha: false});
    if (c) renderFrame(c, f / fps, width, height);
  }, [f, fps, width, height, ready]);
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {AUDIO.voice && <Audio src={staticFile(AUDIO.voice)} />}
      {AUDIO.bed && <Audio src={staticFile(AUDIO.bed)} />}
      <canvas ref={ref} width={width} height={height} style={{width: '100%', height: '100%'}} />
      {ready && <Caption t={f / fps} k={width / 1920} />}
    </AbsoluteFill>
  );
};
