#!/usr/bin/env python3
"""Blender-Brücke, Teil 3: Blender-Bilder + Texte + Ton -> fertiges Video.

  python3 system/stil3d/tools/blender_fertig.py <ep_dir> <Kurzname> --bilder <ordner mit f_00000.png …>

1. rendert alle Texte (Untertitel, Blöcke, Etiketten, Stempel, Kopfzeile, Abdunklung oben/unten) aus der Episode als
   durchsichtige Ebene (ohne 3D, deshalb schnell), mit derselben Kamera wie im Bake (Etiketten zeigen auf die richtige Stelle),
2. legt sie über die Blender-Bilder -> <ep_dir>/frames/f_00000.jpg …,
3. schreibt sfx.json und ruft fertig.py --blender auf (Ton, Kontrolle, MP4, IG-Fassung, Vorschau).
"""
import argparse, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import seite, S3D
from PIL import Image

CSS = 'html,body,#root{background:transparent !important} #gl{display:none !important}'


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('name'); ap.add_argument('--bilder', required=True)
    a = ap.parse_args(); ep = os.path.abspath(a.ep); bl = os.path.abspath(a.bilder)
    auf = json.load(open(os.path.join(ep, 'blender', 'auftrag.json'))); fps = auf['fps']; N = auf['frames']
    fr = os.path.join(ep, 'frames'); os.makedirs(fr, exist_ok=True)
    with seite(ep) as pg:
        pg.add_style_tag(content=CSS); pg.evaluate('window.__ffNurText = true')
        dur = pg.evaluate('window.__ffDur'); sounds = pg.evaluate('window.__ffSounds')
        for i in range(N):
            ziel = os.path.join(fr, f'f_{i:05d}.jpg')
            if os.path.exists(ziel): continue
            pg.evaluate(f'window.__ffRenderAt({i / fps})')
            txt = os.path.join(fr, '_text.png'); pg.screenshot(path=txt, omit_background=True)
            q = os.path.join(bl, f'f_{i:05d}.jpg'); q = q if os.path.exists(q) else q[:-3] + 'png'
            grund = Image.open(q).convert('RGB')
            ober = Image.open(txt).convert('RGBA')
            grund.paste(ober, (0, 0), ober); grund.save(ziel, quality=95)
            if i % 60 == 0: print(f'Bild {i}/{N}', flush=True)
        os.remove(os.path.join(fr, '_text.png'))
    json.dump({'fps': fps, 'dur': min(dur, N / fps), 'frames': N, 'sounds': [s for s in sounds if s[0] < N / fps]}, open(os.path.join(ep, 'sfx.json'), 'w'), ensure_ascii=False)
    subprocess.check_call([sys.executable, os.path.join(S3D, 'tools', 'fertig.py'), ep, a.name, '--blender'])


if __name__ == '__main__':
    main()
