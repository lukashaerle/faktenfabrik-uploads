#!/usr/bin/env python3
"""Geräusche für Drohnen-Folgen (selbst erzeugt): Effekte wind, zaehne, patsch, quietsch, rumms, schritt -> assets/sfx/ruediger
und eine Summ-Spur nach Plan -> <ep>/summen.wav   Aufruf: python3 klang_haus.py <ep_dir>  (liest <ep_dir>/summen.json)"""
import numpy as np, wave, os, sys, json
SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'assets', 'sfx', 'ruediger'); rs = np.random.RandomState(9)
def save(p, x, gipfel=.9):
    if gipfel: x = x / np.max(np.abs(x)) * gipfel
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
def lp(n, k): return np.convolve(n, np.ones(k) / k, 'same')
zeit = lambda d: np.arange(int(d * SR)) / SR
sfx = lambda n, x: save(os.path.join(OUT, n + '.wav'), x)
# Wind: gefiltertes Rauschen, Böen
t = zeit(3.0); n = lp(lp(rs.randn(len(t)), 40), 24); pf = np.sin(2 * np.pi * np.cumsum(420 + 160 * np.sin(2 * np.pi * .55 * t)) / SR) * lp(rs.randn(len(t)), 300) * 5
sfx('wind', (n / np.std(n) + .5 * pf / np.std(pf)) * (.55 + .45 * np.sin(2 * np.pi * .7 * t - 1)) * np.minimum(1, t * 3) * np.minimum(1, (3 - t) * 1.5))
# Zähneklappern
t = zeit(1.5); x = np.zeros(len(t)); a = 0.0
while a < 1.4:
    i = int(a * SR); k = np.arange(1500) / SR; x[i:i + 1500] += (np.sin(2 * np.pi * 2300 * k) + .6 * np.sin(2 * np.pi * 3700 * k) + .4 * rs.randn(1500)) * np.exp(-k * 330) * (.7 + .3 * rs.rand()); a += .058 + .02 * rs.rand() + (.09 if rs.rand() < .1 else 0)
sfx('zaehne', x)
# Aufkleber andrücken
t = zeit(.22); sfx('patsch', (lp(rs.randn(len(t)), 5) * np.exp(-t * 60) * 2 + .7 * np.sin(2 * np.pi * 170 * t) * np.exp(-t * 38)) * np.minimum(1, t * 900))
# Quietsche-Ente
def q(d, f0, f1, f2): t = zeit(d); u = t / d; f = np.where(u < .35, f0 + (f1 - f0) * u / .35, f1 + (f2 - f1) * (u - .35) / .65) * (1 + .02 * np.sin(2 * np.pi * 47 * t)); ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sign(np.sin(ph)) * .35 + np.sin(ph) + .5 * np.sin(2 * ph) + .3 * np.sin(3 * ph)) * np.sin(np.pi * u) ** .5
sfx('quietsch', np.concatenate([q(.17, 820, 1500, 1180), np.zeros(int(.05 * SR)), q(.24, 900, 1650, 980)]))
# Haus landet: tiefer Schlag, Holz, Schutt
t = zeit(2.0); x = 2.2 * np.sin(2 * np.pi * np.cumsum(62 * np.exp(-t * 3) + 34) / SR) * np.exp(-t * 4.2) + 1.6 * lp(rs.randn(len(t)), 30) * 5 * np.exp(-t * 9) + 1.1 * lp(rs.randn(len(t)), 6) * np.exp(-t * 26)
for k in range(46):
    i = int((.05 + 1.5 * rs.rand() ** 1.6) * SR); m = 2600; j = np.arange(m) / SR; f = 180 + 900 * rs.rand(); e = min(m, len(x) - i); x[i:i + e] += ((np.sin(2 * np.pi * f * j) + .8 * lp(rs.randn(m), 5)) * np.exp(-j * (50 + 60 * rs.rand())) * (.12 + .4 * rs.rand()))[:e]
sfx('rumms', x * np.minimum(1, t * 1500) * np.minimum(1, (2 - t) * 3))
t = zeit(.12); sfx('schritt', (np.sin(2 * np.pi * 120 * t) + .5 * lp(rs.randn(len(t)), 12) * 3) * np.exp(-t * 45))
# ---------- Summ-Spur
if len(sys.argv) > 1:
    EP = sys.argv[1]; cfg = json.load(open(os.path.join(EP, 'summen.json'))); N = int(cfg['dauer'] * SR); aus = np.zeros(N)
    # eine = 4 Motoren hell · viele = Schwarm wie Bienen · riese = tiefes Dröhnen mit Bienen darüber
    ART = {'eine': (4, 372, .012, 10, 0), 'viele': (26, 300, .11, 7, .25), 'riese': (34, 150, .16, 8, 1.0)}
    for z in cfg['summen']:
        n, f0, streu, harm, tief = ART[z['art']]; t = zeit(z['bis'] - z['von']); u = t / t[-1]; pk = np.interp(t + z['von'], [q[0] for q in z['hoehe']], [q[1] for q in z['hoehe']]) if 'hoehe' in z else np.ones(len(t)); x = np.zeros(len(t))
        for i in range(n):
            f = f0 * (1 + streu * (rs.rand() * 2 - 1)) * pk * (1 + .008 * np.sin(2 * np.pi * (.7 + 2 * rs.rand()) * t + 6 * rs.rand())); ph = 2 * np.pi * np.cumsum(f) / SR + 6.28 * rs.rand()
            for k in range(1, harm): x += np.sin(k * ph) / k ** (1.05 + z.get('dumpf', 0)) * (1.25 if k == 2 and not z.get('dumpf') else 1)
        x /= np.std(x) + 1e-9; r = lp(rs.randn(len(t)), 9); x += (.22 if not z.get('dumpf') else .07) * r / np.std(r)
        if tief: b = sum(np.sin(2 * np.pi * np.cumsum(f * pk) / SR + rs.rand() * 6) for f in (46, 51.5, 69, 92)) ; g = lp(lp(rs.randn(len(t)), 200), 120); x = x * (1 - .35 * tief) + tief * (.75 * b / np.std(b) + .6 * g / np.std(g))
        e = np.interp(t + z['von'], [q[0] for q in z['pegel']], [q[1] for q in z['pegel']]); a = int(z['von'] * SR); x = x / np.std(x) * e; m = min(len(x), N - a); aus[a:a + m] += x[:m]
    save(os.path.join(EP, 'summen.wav'), aus, None); print('summen.wav', round(cfg['dauer'], 2), 's')
