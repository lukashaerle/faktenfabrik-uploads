#!/usr/bin/env python3
"""Ton für eine Rüdiger-Folge (ab v4b): Stimme (beschleunigt) + Musikabschnitte + Soundeffekte -> <ep>/mix.wav (-14 LUFS).
  python3 mix2.py <ep_dir>          liest <ep_dir>/ton.json und <ep_dir>/vo.mp3
Alle Zeiten in ton.json sind Sekunden im FERTIGEN Video (nach der Beschleunigung).
ton.json:
{ "dauer": 43.3, "speed": 1.06,
  "musik": [ {"datei": "Sneaky_Snitch.mp3", "ab": 5.0, "von": 0, "bis": 14.7, "pegel": 0.055, "fi": 0.02, "fo": 0.25}, ... ],
  "sfx":   [ {"name": "reveal", "t": 2.6, "g": 0.55}, {"name": "click", "t": 10.2, "g": 0.8, "rate": 1.0}, ... ],
  "spuren": [ {"datei": "summen.wav", "g": 1.0, "unter_stimme": 0.6} ],
  "sfx_unter_stimme": 0.5,   "stimme_af": "highpass=f=75,…" (optional: ffmpeg-Filter nur für die Stimme),
  "blinker": {"von": 10.3, "bis": 20.9, "takt": 1.45, "mehr_ab": 13.4, "chaos_ab": 14.5} }
Musik liegt in system/assets/musik/ruediger, Effekte in system/assets/sfx/ruediger (Namen ohne .wav).
"""
import json, os, subprocess, sys, wave
import numpy as np
EP = sys.argv[1]; HERE = os.path.dirname(os.path.abspath(__file__)); ASSETS = os.path.join(HERE, '..', 'assets')
cfg = json.load(open(os.path.join(EP, 'ton.json')))
SR = 48000; DUR = cfg['dauer']; SPEED = cfg.get('speed', 1.0); N = int(DUR * SR)
dec = lambda p, af=None: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p] + (['-af', af] if af else []) + ['-ar', str(SR), '-ac', '1', '-f', 'f32le', '-']), np.float32).copy()
voice = np.zeros(N, np.float32); v = dec(os.path.join(EP, 'vo.mp3'), ','.join(([f'atempo={SPEED}'] if SPEED != 1 else []) + ([cfg['stimme_af']] if cfg.get('stimme_af') else [])) or None); voice[:min(N, len(v))] = v[:N]
voice *= 0.13 / np.sqrt(np.mean(voice[np.abs(voice) > 1e-4] ** 2))
music = np.zeros(N, np.float32)
for m in cfg.get('musik', []):
    x = dec(os.path.join(ASSETS, 'musik', 'ruediger', m['datei'])); a = int(m.get('ab', 0) * SR); n = int((min(m['bis'], DUR) - m['von']) * SR); x = x[a:a + n].copy()
    x /= np.sqrt(np.mean(x ** 2)) + 1e-9
    k = int(m.get('fi', 0.05) * SR); x[:k] *= np.linspace(0, 1, k); k = int(m.get('fo', 0.3) * SR); x[-k:] *= np.linspace(1, 0, k)
    i = int(m['von'] * SR); music[i:i + len(x)] += x[:N - i] * m.get('pegel', 0.055)
venv = np.convolve(np.abs(voice), np.ones(2400) / 2400, 'same')
music *= np.convolve(np.where(venv > 0.012, 0.55, 1.0), np.ones(9600) / 9600, 'same').astype(np.float32)
fx = np.zeros(N + SR * 6, np.float32); cache = {}
def sfx(name, t, g, rate=1.0, d=None):
    if name not in cache:
        x = dec(os.path.join(ASSETS, 'sfx', 'ruediger', name + '.wav')); cache[name] = x / (np.max(np.abs(x)) + 1e-9)
    x = cache[name]
    if rate != 1.0: x = np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x).astype(np.float32)
    if d and len(x) > int(d * SR):  # lange Effekte kürzen, weich ausgeblendet
        x = x[:int(d * SR)].copy(); k = min(len(x), int(.18 * SR)); x[-k:] *= np.linspace(1, 0, k)
    i = int(max(0, t) * SR); fx[i:i + len(x)] += x * g
b = cfg.get('blinker')
if b:  # Warnblinker-Ticken: erst ein Auto, dann mehr, dann Chaos (dichter, verstimmt)
    per = 1 / b.get('takt', 1.45); t = b['von']; k = 0
    while t < b['bis']:
        sfx('click', t, 0.22); sfx('click', t + per / 2, 0.15, 1.25)
        if b.get('mehr_ab') is not None and t > b['mehr_ab']: sfx('click', t + 0.17, 0.14, 0.85)
        if b.get('chaos_ab') is not None and t > b['chaos_ab']:
            rs = np.random.RandomState(k)
            for j in range(int(2 + (t - b['chaos_ab']) * 1.5)): sfx('click', t + rs.rand() * per, 0.07, 0.8 + rs.rand() * 0.6)
        t += per; k += 1
for e in cfg.get('sfx', []): sfx(e['name'], e['t'], e.get('g', 0.35), e.get('rate', 1.0), e.get('d'))
if cfg.get('sfx_unter_stimme', 1.0) != 1.0: fx[:N] *= np.convolve(np.where(venv > 0.012, cfg['sfx_unter_stimme'], 1.0), np.ones(4800) / 4800, 'same').astype(np.float32)  # Effekte leiser, solange gesprochen wird
for sp in cfg.get('spuren', []):  # fertige Tonspuren aus dem Folgenordner (z. B. Drohnen-Summen), unter der Stimme leiser
    x = dec(os.path.join(EP, sp['datei']))[:N]; x = np.pad(x, (0, N - len(x))); fx[:N] += x * sp.get('g', 1.0) / 0.7 * np.convolve(np.where(venv > 0.012, sp.get('unter_stimme', 0.6), 1.0), np.ones(7200) / 7200, 'same').astype(np.float32)
mx = voice + music + fx[:N] * 0.7; mx /= max(1.0, np.max(np.abs(mx)) / 0.97)
raw = os.path.join(EP, 'mix_raw.wav')
with wave.open(raw, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mx, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', os.path.join(EP, 'mix.wav')])
os.remove(raw); print('mix.wav fertig')
