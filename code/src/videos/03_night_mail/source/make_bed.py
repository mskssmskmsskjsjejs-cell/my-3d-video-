"""Synthesises the quiet ambience + SFX bed (public/03_night_mail/bed.mp3) from cues.json. The voice is not touched."""
import json, os, subprocess, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 44100
Q = json.load(open(f'{H}/cues.json')); N = int(Q['amb'][-1]['t1'] * SR) + SR
rng = np.random.default_rng(7)
def lp(x, fc):  # one-pole-like low pass through the FFT
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X / np.sqrt(1 + (f / fc) ** 4), len(x))
def T(d): return np.arange(int(d * SR)) / SR
def noise(d, fc=4000): x = lp(rng.standard_normal(int(d * SR)), fc); return x / (np.abs(x).max() + 1e-9)
def tone(f, d): return np.sin(2 * np.pi * f * T(d))
def env(d, a=0.01, k=4): t = T(d); return np.minimum(1, t / a) * np.exp(-k * t / d) * np.minimum(1, (d - t) / 0.02)
def add(o, at, x, g):
    i = int(at * SR); n = min(len(x), len(o) - i)
    if n > 0: o[i:i + n] += g * x[:n]
def loop(seg): return np.tile(seg, N // len(seg) + 1)[:N]
# ambience layers (8 s loops)
rumble = noise(8, 140); clack = np.zeros(8 * SR)
for k in range(10):
    for off in (0, 0.14): add(clack, k * 0.8 + off, noise(0.07, 1500) * env(0.07, 0.002, 6), 0.7)
wind = noise(8, 900) * (0.7 + 0.3 * np.sin(2 * np.pi * T(8) / 4))
crackle = noise(8, 300) * 0.25
for p in rng.uniform(0, 7.9, 260): add(crackle, p, noise(0.012, 6000) * env(0.012, 0.001, 5), float(rng.uniform(0.2, 0.9)))
hum = tone(55, 8) * 0.5 + tone(82.5, 8) * 0.25
layers = {'rumble': loop(rumble), 'clack': loop(clack), 'wind': loop(wind), 'fire': loop(crackle), 'hum': loop(hum)}
mix = {'car': {'rumble': .030, 'clack': .022}, 'ext': {'rumble': .040, 'clack': .034, 'wind': .016}, 'fire': {'fire': .060, 'rumble': .026},
       'wind': {'wind': .060, 'clack': .030}, 'cab': {'rumble': .045, 'clack': .022, 'hum': .020}, 'quiet': {'hum': .016}}
out = np.zeros(N)
for name, sig in layers.items():
    g = np.zeros(N)
    for s in Q['amb']: g[int(s['t0'] * SR):int(s['t1'] * SR)] = mix[s['a']].get(name, 0)
    k = int(0.5 * SR); c = np.concatenate([[0], np.cumsum(np.pad(g, (k // 2, k - k // 2), mode='edge'))]); g = (c[k:] - c[:-k])[:N] / k
    out += sig * g
def whistle(d, f=(1900, 2380)): return sum(tone(x, d) for x in f) / 2 * env(d, 0.03, 1.5) * (1 + 0.3 * tone(28, d))
def chirp(a, b, d): t = T(d); return np.sin(2 * np.pi * (a * t + (b - a) * t * t / (2 * d)))
def clicks(times, fc=5000, d=0.02):
    o = np.zeros(int((max(times) + d + 0.05) * SR))
    for t0 in times: add(o, t0, noise(d, fc) * env(d, 0.001, 5), 1)
    return o
def seq(items):
    o = np.zeros(int(max(t + len(x) / SR for t, x in items) * SR) + 1)
    for t0, x in items: add(o, t0, x, 1)
    return o
def make(s):
    if s == 'thud': return (chirp(95, 34, 0.9) + 0.5 * noise(0.9, 180)) * env(0.9, 0.005, 5), .30
    if s in ('whoosh', 'windblast'): d = 1.2; return noise(d, 1800) * np.sin(np.pi * T(d) / d) ** 2, .24
    if s == 'vanish': d = 1.4; return (chirp(500, 1500, d) * 0.5 + chirp(747, 2240, d) * 0.3) * env(d, 0.3, 3), .20
    if s == 'needles': return clicks([0, .11, .24, .35, .5, .61], 7000), .20
    if s == 'tick': return clicks([0, .5, 1.0], 3500), .24
    if s == 'click': return clicks([0, .09], 6000), .28
    if s == 'horn': return (tone(311, 1.8) + tone(370, 1.8) + tone(466, 1.8)) / 3 * env(1.8, 0.12, 2), .22
    if s == 'whistle': return whistle(0.8), .20
    if s == 'bigwhistle': return whistle(1.8), .28
    if s == 'alarm': return seq([(i * 0.14, tone(2900, 0.09) * env(0.09, 0.003, 1)) for i in range(9)]), .22
    if s == 'ding': return (tone(1320, 0.9) + 0.5 * tone(1980, 0.9)) / 1.5 * env(0.9, 0.003, 5), .24
    if s == 'error': return seq([(0, tone(440, .18) * env(.18)), (.2, tone(330, .3) * env(.3))]), .20
    if s == 'fireburst': return noise(1.6, 500) * env(1.6, 0.15, 3), .30
    if s in ('chain', 'clatter'): return seq([(float(t), (tone(float(f), .09) + noise(.09, 5000)) / 2 * env(.09, .001, 5)) for t, f in zip(np.sort(rng.uniform(0, .7, 12)), rng.uniform(900, 2600, 12))]), .26
    if s == 'crash': return (noise(2.0, 700) + 0.6 * chirp(120, 30, 2.0)) / 1.6 * env(2.0, 0.01, 4), .30
    if s == 'drone': d = 3.0; return (tone(58, d) + tone(61.5, d) + 0.4 * tone(116, d)) / 2.4 * np.sin(np.pi * T(d) / d), .24
    if s == 'riser': d = 1.6; return (chirp(120, 900, d) * 0.5 + noise(d, 2500) * 0.5) * (T(d) / d) ** 2, .28
    if s in ('screech', 'brake'): d = 2.4 if s == 'brake' else 1.3; return (chirp(2600, 1900, d) * 0.4 + chirp(3100, 2300, d) * 0.25 + noise(d, 5000) * 0.35) * env(d, 0.05, 2.5), .22
    if s == 'creak': d = 1.1; return chirp(180, 320, d) * np.sign(tone(23, d)) * env(d, 0.1, 2) , .20
    if s == 'scratch': return seq([(i * .2, noise(.13, 6000) * env(.13, .02, 3)) for i in range(5)]), .20
    if s == 'paper': return seq([(i * .09, noise(.08, 7000) * env(.08, .01, 3)) for i in range(5)]), .22
    if s == 'roll': d = 1.5; return noise(d, 260) * (0.6 + 0.4 * tone(7, d)) * env(d, 0.1, 2), .28
    if s == 'wind': return clicks([i * .07 for i in range(14)], 4000), .22
    if s == 'buzz': d = .9; return np.sign(tone(100, d)) * 0.4 * (rng.random(len(T(d)) // 2205 + 1).repeat(2205)[:len(T(d))] > 0.4), .20
    if s == 'steps': return seq([(i * .42, noise(.1, 350) * env(.1, .002, 5)) for i in range(6)]), .28
    if s == 'crowd': return noise(1.8, 800) * (0.5 + 0.5 * np.abs(tone(3.1, 1.8))) * env(1.8, 0.3, 1.5), .20
    if s == 'door': return (chirp(140, 60, .4) + noise(.4, 400)) / 2 * env(.4, .003, 6), .28
    if s == 'steam': d = 2.0; return noise(d, 6000) * env(d, 0.2, 3), .20
    if s == 'birds': return seq([(i * .33, chirp(2600 + 300 * (i % 3), 3600, .12) * env(.12, .02, 2)) for i in range(7)]), .20
    raise KeyError(s)
for c in Q['sfx']:
    x, g = make(c['s']); add(out, c['t'], x, g * 0.8)
out = np.clip(out, -0.9, 0.9)[:int(Q['amb'][-1]['t1'] * SR)]
print('bed peak %.3f rms %.4f' % (np.abs(out).max(), np.sqrt((out ** 2).mean())))
dst = f'{H}/../../../../public/03_night_mail/bed.mp3'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '56k', dst], input=out.astype(np.float32).tobytes(), check=True)
