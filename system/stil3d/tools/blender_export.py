#!/usr/bin/env python3
"""Blender-Brücke, Teil 1: Episode -> Blender-Auftrag.

  python3 system/stil3d/tools/blender_export.py <ep_dir> [--fps 30] [--bis 12]

Schreibt <ep_dir>/blender/szene.glb (Geometrie, Materialien, Texturen) und <ep_dir>/blender/bake.json
(pro Bild Kamera + Lage/Sichtbarkeit aller Objekte, nur Änderungen) und <ep_dir>/blender/auftrag.json.
Gerendert wird auf Lukas' Mac mit system/stil3d/blender/render_auftrag.py (EEVEE), die Texte kommen danach
mit blender_text.py als durchsichtige Ebene drüber.
"""
import argparse, base64, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import seite


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--fps', type=int, default=30); ap.add_argument('--bis', type=float, default=None)
    a = ap.parse_args(); ep = os.path.abspath(a.ep); out = os.path.join(ep, 'blender'); os.makedirs(out, exist_ok=True)
    with seite(ep) as pg:
        dur = pg.evaluate('window.__ffDur'); end = min(dur, a.bis) if a.bis else dur; N = int(round(end * a.fps))
        pg.evaluate('window.__ffNurText = true; window.__ffRenderAt(0)')
        glb = base64.b64decode(pg.evaluate('window.__ffGLB()'))
        open(os.path.join(out, 'szene.glb'), 'wb').write(glb)
        letzte = {}; spuren = {}; kamera = []
        for i in range(N):
            b = pg.evaluate(f'window.__ffBake({i / a.fps})')
            k = b['kamera']; kamera.append([round(x, 6) for x in k['m']] + [round(k['fov'], 4), round(k['fokus'], 5)])
            for n, e in b['objekte'].items():
                sig = (tuple(e['m']), e['v'], tuple(e.get('pal', [])))
                if letzte.get(n) != sig:
                    letzte[n] = sig; spuren.setdefault(n, []).append([i, e['m'], e['v']] + ([e['pal']] if 'pal' in e else []))
            if i % 60 == 0: print(f'Bild {i}/{N}', flush=True)
        json.dump({'fps': a.fps, 'frames': N, 'kamera': kamera, 'objekte': spuren}, open(os.path.join(out, 'bake.json'), 'w'), separators=(',', ':'))
        json.dump({'episode': os.path.basename(ep), 'fps': a.fps, 'frames': N, 'breite': 1080, 'hoehe': 1920}, open(os.path.join(out, 'auftrag.json'), 'w'), indent=1)
    print('GLB', len(glb) // 1024, 'KB · bake', os.path.getsize(os.path.join(out, 'bake.json')) // 1024, 'KB ·', N, 'Bilder')


if __name__ == '__main__':
    main()
