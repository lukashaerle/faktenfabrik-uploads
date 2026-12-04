#!/usr/bin/env python3
"""Bildfolge einer STIL-3D-Episode rendern (fortsetzbar: vorhandene Bilder werden übersprungen).

  python3 system/stil3d/tools/render.py <ep_dir> [--fps 60] [--nur 488,512]

Schreibt <ep_dir>/frames/f_00000.jpg … und <ep_dir>/sfx.json (Töne aus der Episode).
Dauer ohne Grafikkarte: rund 2 s pro Bild (60 fps → ca. 2 min Rechenzeit pro Sekunde Video).
Lange Läufe im Hintergrund starten und mit `tail -2 <ep_dir>/render.log` beobachten.
"""
import argparse, json, os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import seite, bild


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ep'); ap.add_argument('--fps', type=int, default=60); ap.add_argument('--nur', default=None)
    a = ap.parse_args()
    ep = os.path.abspath(a.ep); fr = os.path.join(ep, 'frames'); os.makedirs(fr, exist_ok=True)
    with seite(ep) as pg:
        dur = pg.evaluate('window.__ffDur'); N = int(round(dur * a.fps))
        json.dump({'fps': a.fps, 'dur': dur, 'frames': N, 'sounds': pg.evaluate('window.__ffSounds')}, open(os.path.join(ep, 'sfx.json'), 'w'), ensure_ascii=False)
        idx = [int(x) for x in a.nur.split(',')] if a.nur else range(N)
        if a.nur:
            for i in idx:
                p = os.path.join(fr, f'f_{i:05d}.jpg')
                if os.path.exists(p): os.remove(p)
        t0 = time.time(); done = 0
        for i in idx:
            p = os.path.join(fr, f'f_{i:05d}.jpg')
            if os.path.exists(p): continue
            bild(pg, i / a.fps, p + '.part.jpg', 95); os.replace(p + '.part.jpg', p); done += 1
            if done % 30 == 0:
                el = time.time() - t0; rest = (len(idx) - i - 1) * el / done
                print(f'Bild {i + 1}/{N} · {el / done:.2f} s/Bild · noch ca. {rest / 60:.0f} min', flush=True)
        print(f'FERTIG: {done} Bilder in {time.time() - t0:.0f} s ({N} insgesamt)', flush=True)


if __name__ == '__main__':
    main()
