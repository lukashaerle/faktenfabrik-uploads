#!/usr/bin/env python3
"""Standbilder + Text-Prüfung einer STIL-3D-Episode.

  python3 system/stil3d/tools/bilder.py <ep_dir> --zeiten 0,1.5,3.2        einzelne Zeitpunkte (volle Größe, zum Ansehen)
  python3 system/stil3d/tools/bilder.py <ep_dir> --alle 0.5 --blatt pruef   alle 0,5 s, Kontaktbogen pruef.jpg im Episodenordner

Prüft bei jedem Bild alle sichtbaren Texte (Untertitel, Blöcke, Etiketten, Stempel):
  - nichts ragt aus dem Bild oder in die Plattform-Knöpfe (unterhalb y 900 nur bis x 920),
  - nichts unter der Kopfzeile (y < 320) und nichts unter y 1440,
  - Blöcke/Etiketten/Stempel bleiben über dem Untertitel-Band (Unterkante ≤ 1285),
  - keine zwei Texte überlappen sich.
Ausgabe: PRUEFUNG OK oder eine Liste „t=… Problem“. Rückgabewert 1 bei Problemen (außer mit --nur-bilder).
"""
import argparse, glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gemeinsam import seite, bild, ffmpeg, S3D

BOXEN = r"""() => {
  const R = [];
  const shown = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) < 0.05) return false; } return true; };
  const box = (r) => ({ l: r.left, t: r.top, r: r.right, b: r.bottom });
  document.querySelectorAll('.cg').forEach((g) => {
    if (getComputedStyle(g).display === 'none') return;
    let L = 1e9, T = 1e9, Rr = -1e9, B = -1e9, txt = '';
    g.querySelectorAll('.w').forEach((s) => { if (!shown(s)) return; const r = s.getBoundingClientRect(); L = Math.min(L, r.left); T = Math.min(T, r.top); Rr = Math.max(Rr, r.right); B = Math.max(B, r.bottom); txt += s.textContent + ' '; });
    if (Rr > L) R.push({ kind: 'untertitel', name: txt.trim(), l: L, t: T, r: Rr, b: B });
  });
  const inked = (el) => {               // Umriss der tatsächlich gesetzten Schrift (Textknoten), nicht der 1080 px breiten Box
    let L = 1e9, T = 1e9, Rr = -1e9, B = -1e9; const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) { if (!n.textContent.trim() || !shown(n.parentElement)) continue; const rg = document.createRange(); rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) { if (r.width < 1) continue; L = Math.min(L, r.left); T = Math.min(T, r.top); Rr = Math.max(Rr, r.right); B = Math.max(B, r.bottom); } }
    return Rr > L ? { l: L, t: T, r: Rr, b: B } : null; };
  document.querySelectorAll('.blk').forEach((el) => { if (!shown(el)) return; const bx = inked(el); if (bx) R.push({ kind: 'block', name: el.textContent.trim().slice(0, 40), ...bx }); });
  document.querySelectorAll('.tag').forEach((el) => { if (shown(el)) R.push({ kind: 'etikett', name: el.textContent.trim().slice(0, 40), ...box(el.getBoundingClientRect()) }); });
  document.querySelectorAll('.stamp').forEach((el) => { if (shown(el)) R.push({ kind: 'stempel', name: el.textContent.trim().slice(0, 40), ...box(el.getBoundingClientRect()) }); });
  return R;
}"""


def pruefe(t, items):
    P = []
    for it in items:
        n = f"{it['kind']} „{it['name']}“"
        if it['l'] < 40 or it['r'] > 1040:
            P.append(f'{n} ragt seitlich aus dem Bild (x {it["l"]:.0f}–{it["r"]:.0f})')
        elif it['b'] > 900 and it['r'] > 920:
            P.append(f'{n} reicht in die Plattform-Knöpfe rechts (rechte Kante {it["r"]:.0f} > 920)')
        if it['t'] < 300:
            P.append(f'{n} liegt in der Kopfzeile (oben {it["t"]:.0f})')
        if it['b'] > 1440:
            P.append(f'{n} liegt zu tief (unten {it["b"]:.0f} > 1440)')
        if it['kind'] != 'untertitel' and it['b'] > 1285:
            P.append(f'{n} reicht ins Untertitel-Band (unten {it["b"]:.0f} > 1285)')
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            a, b = items[i], items[j]
            ox = min(a['r'], b['r']) - max(a['l'], b['l']); oy = min(a['b'], b['b']) - max(a['t'], b['t'])
            if ox > 4 and oy > 4:
                P.append(f"{a['kind']} „{a['name']}“ überlappt {b['kind']} „{b['name']}“")
    return [f't={t:.2f} {p}' for p in P]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ep'); ap.add_argument('--zeiten'); ap.add_argument('--alle', type=float)
    ap.add_argument('--blatt', default=None); ap.add_argument('--spalten', type=int, default=6); ap.add_argument('--breite', type=int, default=300)
    ap.add_argument('--nur-bilder', action='store_true'); ap.add_argument('--q', default='')
    a = ap.parse_args()
    ep = os.path.abspath(a.ep); out = os.path.join(ep, 'pruef'); os.makedirs(out, exist_ok=True)
    for f in glob.glob(os.path.join(out, 'f_*')):
        os.remove(f)
    with seite(ep, a.q) as pg:
        dur = pg.evaluate('window.__ffDur')
        # LOOK v4: Takt-Prüfung – spätestens alle 3,2 s eine neue Einstellung (window.__ffSchnitte = Startzeiten der Einstellungen)
        takt = []
        sch = pg.evaluate('window.__ffSchnitte || null')
        if sch is None:
            takt.append('TAKT: window.__ffSchnitte fehlt (Look v4: Liste der Einstellungs-Wechsel angeben)')
        else:
            pts = sorted([0.0] + [float(x) for x in sch] + [float(dur)])
            for x0, x1 in zip(pts, pts[1:]):
                if x1 - x0 > 3.2: takt.append(f'TAKT: {x0:.2f}–{x1:.2f} s ohne neue Einstellung ({x1 - x0:.1f} s > 3,2 s)')
        if a.zeiten:
            ts = [float(x) for x in a.zeiten.split(',')]
        else:
            st = a.alle or 0.5; ts = [round(i * st, 3) for i in range(int(dur / st) + 1)]
            if ts[-1] < dur - 0.05: ts.append(round(dur - 0.02, 3))
        probs = list(takt)
        for t in ts:
            p = os.path.join(out, f'f_{t:06.2f}.jpg' if (a.alle or a.blatt) else f'f_{t:06.2f}.png')
            bild(pg, t, p, 90)
            probs += pruefe(t, pg.evaluate(BOXEN))
    files = sorted(glob.glob(os.path.join(out, 'f_*')))
    if a.blatt:
        n = len(files); rows = (n + a.spalten - 1) // a.spalten
        font = os.path.join(S3D, 'assets', 'fonts', 'IBMPlexMono-SemiBold.ttf')
        lst = os.path.join(out, 'liste.txt')
        # einfacher und robust: Zeit aus dem Dateinamen einbrennen, dann kacheln
        lab = []
        for f in files:
            t = os.path.basename(f)[2:8]; g = f + '.lab.jpg'
            ffmpeg('-i', f, '-vf', f"scale={a.breite}:-1,drawbox=x=0:y=0:w=150:h=34:color=black@0.6:t=fill,drawtext=fontfile={font}:text='{float(t):.2f} s':fontsize=24:fontcolor=0xFFD33D:x=8:y=5", g)
            lab.append(g)
        with open(lst, 'w') as fh:
            for g in lab: fh.write(f"file '{g}'\n")
        ffmpeg('-f', 'concat', '-safe', '0', '-i', lst, '-vf', f'tile={a.spalten}x{rows}:padding=4:color=0x101214', '-frames:v', '1', os.path.join(ep, a.blatt + '.jpg'))
        for g in lab: os.remove(g)
        os.remove(lst)
        print('Kontaktbogen:', os.path.join(ep, a.blatt + '.jpg'), f'({n} Bilder)')
    else:
        print('Bilder:', ' '.join(files))
    if probs:
        print('PROBLEME (%d):' % len(probs)); [print('  ' + p) for p in probs]
        if not a.nur_bilder: sys.exit(1)
    else:
        print('PRUEFUNG OK')


if __name__ == '__main__':
    main()
