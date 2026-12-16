#!/usr/bin/env python3
"""Ton für eine Rüdiger-Folge: Stimme + Chill Wave leise + Blinker-/Effekt-Töne -> mix.wav (-15 LUFS).
  python3 mix.py <ep_dir> <dauer_s> --ticks START,ENDE [--dings t1,t2,t3,t4] [--zisch t]
"""
import argparse, os, subprocess, wave
import numpy as np
ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('dur', type=float)
ap.add_argument('--ticks', default=''); ap.add_argument('--dings', default=''); ap.add_argument('--zisch', default='')
a = ap.parse_args(); SR = 44100; N = int(a.dur * SR)
HERE = os.path.dirname(os.path.abspath(__file__))
dec = lambda p: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-']), np.float32).copy()
v = dec(os.path.join(a.ep, 'vo.mp3')); voice = np.zeros(N, np.float32); voice[:min(N, len(v))] = v[:N]
m = dec(os.path.join(HERE, '..', 'assets', 'musik', 'chill_wave.mp3'))
while len(m) < N: m = np.concatenate([m, m])
m = m[:N]; m = m / np.sqrt(np.mean(m ** 2)) * 0.05; fi = int(.5 * SR); m[:fi] *= np.linspace(0, 1, fi); fo = int(1.5 * SR); m[-fo:] *= np.linspace(1, 0, fo)
fx = np.zeros(N + SR, np.float32)
def add(t0, s):
    i = int(t0 * SR); fx[i:i + len(s)] += s[:len(fx) - i]
def tick(g):
    n = int(.035 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 160) + .6 * np.random.RandomState(1).randn(n) * np.exp(-t * 300)).astype(np.float32) * g
if a.ticks:
    t0, t1 = map(float, a.ticks.split(',')); per = 1 / 1.45; t = t0
    while t < t1: add(t, tick(.3)); add(t + per / 2, tick(.21)); t += per
for t in filter(None, a.dings.split(',')):
    n = int(.4 * SR); tt = np.arange(n) / SR; add(float(t), (np.sin(2 * np.pi * 1320 * tt) * np.exp(-tt * 9) * .22).astype(np.float32))
for t in filter(None, a.zisch.split(',')):
    n = int(.5 * SR); tt = np.arange(n) / SR; add(float(t), np.random.RandomState(2).randn(n).astype(np.float32) * np.exp(-tt * 6) * .18)
venv = np.convolve(np.abs(voice), np.ones(4410) / 4410, 'same'); duck = np.convolve(np.where(venv > .01, .5, 1.), np.ones(8820) / 8820, 'same')
mx = voice + m * duck + fx[:N] * .6; mx = mx / np.max(np.abs(mx)) * .95
raw = os.path.join(a.ep, 'mix_raw.wav')
with wave.open(raw, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mx * 32767).astype(np.int16).tobytes())
subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-15:TP=-1.5:LRA=11', '-ar', '48000', os.path.join(a.ep, 'mix.wav')])
print('mix.wav fertig')
