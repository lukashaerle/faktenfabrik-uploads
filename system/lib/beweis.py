"""FAKTENFABRIK – Stil A „Beweis-Karte in Bewegung“ (MASTERPROMPT.md, 30.11.2026).

Graphit #111318, zweite Fläche #1B2028, Text #F5F2E9, Signalgelb #FFD33D, Warnung #FF5C4D, Messakzent #71D6D1.
Höchstens zwei Akzentfarben gleichzeitig. Weiche Schatten, Lichtkante oben links, feines Filmkorn.
Pro Einstellung eine Hauptbewegung: Push-in 4–8 % über 0,5–1,0 s, danach ruhig. Kein Wackeln.

    import beweis as B; B.setup()
    def e01(s):
        c = s.c; B.grund(c, s.t); B.push(c, s, 540, 900)
        ...  Gegenstände ...
        B.ende(c, s)            # Push zurücknehmen, Korn, Kopfschleier
        B.titel(c, '3 SEKUNDEN?', 540, 520, 150, k=...)
"""
from math import sin, cos, pi, radians, hypot

import numpy as np
import skia

import studio as S
from studio import C, P, lin, rad, mix, font, text, rrect, clamp, lerp, pr, eo3, eio, back, W, H, FPS, snd

GRAPHIT, FLAECHE, PAPIER, GELB, ROT, CYAN = '#111318', '#1B2028', '#F5F2E9', '#FFD33D', '#FF5C4D', '#71D6D1'
FLAECHE_L = '#262C36'
_BG = [GRAPHIT]


def setup():
    S._GRUND[0] = 'dunkel'; S._GRUNDFARBE[0] = GRAPHIT
    S.CAP_STIL[0] = 'graphit'; S.CAP_X[0] = 440
    S.CHIP[0], S.CHIP[1] = GELB, GRAPHIT
    S.LOGO[0] = True


# ---------------------------------------------------------------- Grund, Korn, Kamera
# Szenen-Töne: jede Art von Szene hat ihren eigenen Grundton (Wiedererkennung + Abwechslung), Licht in derselben Farbfamilie
TOENE = {
    None:      (GRAPHIT, '#3a4250'),
    'urteil':  ('#1d1214', '#5a2a2c'),      # Mythos/Fakt, Stempel, Warnung
    'wasser':  ('#0c1a1f', '#1f5560'),      # Becken, Natur, Körper
    'zeit':    ('#17150c', '#5a4a1c'),      # Uhr, Kalender, Fristen
    'beleg':   ('#101521', '#2c3d64'),      # Studie, Gesetz, Quelle
    'geld':    ('#0e1812', '#24543a'),      # Preise, Kosten, Sparen
    'du':      ('#1a1222', '#4a2f66'),      # Mitmachen, Kommentare
    'marke':   ('#0A2F5C', '#1E8FE0'),      # Profilbild-Blau: Teilen, Fließband, Abschluss vor dem Loop
}


def grund(c, t, licht=(300, 520), raster=True, dx=0.0, dy=0.0, warm=False, ton=None):
    bg, li = TOENE.get(ton, TOENE[None])
    if warm and ton is None:
        li = '#4a3a2a'
    _BG[0] = bg
    c.drawRect(skia.Rect.MakeLTRB(-400, -400, W + 400, H + 400), P(bg))
    c.drawRect(skia.Rect.MakeLTRB(-400, -400, W + 400, H + 400),
               rad(licht[0], licht[1], 1300, [C(li, 0.6), C(bg, 0.0)]))
    if raster:                                                       # feines Punktraster (Hintergrundebene, bewegt sich langsamer = Tiefe)
        p = P(PAPIER, 0.06)
        ox, oy = (dx * 0.4) % 60, (dy * 0.4) % 60
        for yy in range(-60, H + 120, 60):
            for xx in range(-60, W + 120, 60):
                c.drawCircle(xx + ox, yy + oy, 2.0, p)


_KORN = []


def korn(c, t, a=0.07):
    if not _KORN:
        rng = np.random.default_rng(7)
        for _ in range(6):
            v = rng.integers(0, 256, (480, 270), dtype=np.uint8)
            arr = np.dstack([v, v, v, np.full_like(v, 255)])
            _KORN.append(skia.Image.fromarray(arr, colorType=skia.kRGBA_8888_ColorType))
    img = _KORN[int(t * FPS) % len(_KORN)]
    p = skia.Paint(); p.setAlphaf(a); p.setBlendMode(skia.BlendMode.kOverlay)
    c.drawImageRect(img, skia.Rect.MakeWH(W, H), skia.SamplingOptions(skia.FilterMode.kNearest), p)


def push(c, s, cx=540, cy=900, amt=0.06, dur=0.8, drift=0.045):
    """Gezielter Push-in: amt (4–8 %) über dur Sekunden ab Schnitt, danach nur noch ein Hauch Drift. Mit ende() zurücknehmen."""
    z = 1.0 + amt * eio(pr(s.t, s.t0, dur)) + drift * s.k
    c.save(); c.translate(cx, cy); c.scale(z, z); c.translate(-cx, -cy)
    return z


def ende(c, s, korn_a=0.07):
    c.restore()
    c.drawRect(skia.Rect.MakeWH(W, H), rad(W / 2, H * 0.48, H * 0.8, [C('#000000', 0.0), C('#000000', 0.0), C('#05060a', 0.55)], [0, 0.55, 1]))
    korn(c, s.t, korn_a)
    c.drawRect(skia.Rect.MakeWH(W, 350), lin(0, 150, 0, 350, [C(_BG[0], 0.92), C(_BG[0], 0.0)]))
    S._GRUNDFARBE[0] = _BG[0]


# ---------------------------------------------------------------- Karten und Text
def karte(c, x, y, w, h, col=FLAECHE, r=26, kante=True, schatten=0.5, a=1.0):
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x + 10, y + 24, w, h), r, r), P('#000000', schatten * a, blur=28))
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), r, r), P(col, a))
    if kante:
        p = skia.Paint(AntiAlias=True, Style=skia.Paint.kStroke_Style, StrokeWidth=2.5)
        p.setShader(skia.GradientShader.MakeLinear([skia.Point(x, y), skia.Point(x + w * 0.7, y + h * 0.7)],
                                                   [C('#ffffff', 0.32 * a), C('#ffffff', 0.0)]))
        c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x + 1, y + 1, w - 2, h - 2), r, r), p)


def titel(c, s, x, y, size, k=1.0, col=PAPIER, align='c', fnt='black', box=None, boxcol=None, rot=0.0, maxw=820):
    """Headline: kräftige Grotesk, eng. k = Einblendung 0..1 (schiebt sich 30 px hoch und blendet ein)."""
    if k <= 0:
        return
    f = font(fnt, size); w = f.measureText(s)
    if w > maxw:
        size = size * maxw / w; f = font(fnt, size); w = f.measureText(s)
    a = eo3(clamp(k * 1.5)); dy = (1 - eo3(clamp(k))) * 30
    x0 = x - w / 2 if align == 'c' else (x - w if align == 'r' else x)
    c.save(); c.translate(x0, y + dy); c.rotate(rot)
    if box:
        rrect(c, -size * 0.2, -size * 0.86, w + size * 0.4, size * 1.08, size * 0.1, P(box, a))
    c.drawString(s, 0, 0, f, P(col if not boxcol else boxcol, a))
    c.restore()
    S._reg('zahl', s, x0, y - size * 0.8, x0 + w, y + size * 0.2)


def stempel(c, s, x, y, k, col=ROT, size=120, rot=-8):
    if k <= 0:
        return
    kk = eo3(clamp(k)); sc = lerp(1.7, 1.0, kk)
    f = font('black', size); w = f.measureText(s)
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc)
    rrect(c, -w / 2 - 30, -size * 0.92, w + 60, size * 1.18, 14, P(col, kk, stroke=9))
    c.drawString(s, -w / 2, 0, f, P(col, kk))
    c.restore()
    S._reg('stempel', s, x - w / 2 - 30, y - size, x + w / 2 + 30, y + size * 0.3)


def mono(c, s, x, y, size, col=PAPIER, a=1.0, align='c', track=2.0):
    text(c, s, x, y, font('mono', size), P(col, a), align, track)


# ---------------------------------------------------------------- Gegenstände (abstrahiert, ohne Marken)
def fisch(c, x, y, s, t, rot=0.0, col=GELB, schwimm=1.0, blick=1, auge=True):
    """Goldfisch-Symbol: Körper als Tropfen, Schwanz schlägt, Lichtkante oben. Länge ≈ 300·s, schaut nach rechts (blick=-1 links)."""
    obj('fisch', x - 180 * s, y - 100 * s, x + 180 * s, y + 100 * s)
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * blick, s)
    sw = sin(t * 9) * 14 * schwimm
    tail = skia.Path(); tail.moveTo(-90, 0); tail.cubicTo(-130, -20 + sw * 0.3, -165, -70 + sw, -175, -62 + sw)
    tail.cubicTo(-160, -20 + sw, -160, 20 + sw, -175, 62 + sw); tail.cubicTo(-165, 70 + sw, -130, 20 + sw * 0.3, -90, 0); tail.close()
    c.drawPath(tail, P(mix(col, '#ff8a3d', 0.45)))
    body = skia.Path(); body.moveTo(130, 0); body.cubicTo(110, -78, -40, -92, -100, -20); body.cubicTo(-110, 0, -110, 0, -100, 20)
    body.cubicTo(-40, 92, 110, 78, 130, 0); body.close()
    c.drawPath(body, P('#000000', 0.35, blur=18))
    c.drawPath(body, P(col))
    c.save(); c.clipPath(body, doAntiAlias=True)
    c.drawRect(skia.Rect.MakeLTRB(-200, 10, 200, 200), P('#ff8a3d', 0.45))
    c.drawOval(skia.Rect.MakeLTRB(-60, -80, 120, -20), P('#ffffff', 0.25))
    c.restore()
    fin = skia.Path(); fin.moveTo(-10, -62); fin.cubicTo(10, -110 + sw * 0.4, 50, -96, 60, -64); fin.close()
    c.drawPath(fin, P(mix(col, '#ff8a3d', 0.3)))
    c.drawArc(skia.Rect.MakeLTRB(40, -40, 100, 40), 110, 140, False, P(mix(col, '#c25a10', 0.5), stroke=4))
    if auge:
        c.drawCircle(88, -14, 13, P(PAPIER)); c.drawCircle(92, -14, 7, P(GRAPHIT)); c.drawCircle(95, -17, 2.5, P('#ffffff'))
    c.restore()


def uhr(c, x, y, r, frac, col=GELB, ring=FLAECHE, ziffer=None, bogen=None, a=1.0):
    """Stoppuhr: frac = Anteil des Zeigers (0..1 = eine Runde). bogen = gefüllter Anteil in Signalfarbe."""
    obj('uhr', x - r, y - r * 1.3, x + r, y + r)
    c.drawCircle(x + 8, y + 22, r, P('#000000', 0.5 * a, blur=26))
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x - r * 0.18, y - r - r * 0.26, r * 0.36, r * 0.2), 8, 8), P(FLAECHE_L, a))
    c.drawCircle(x, y, r, P(ring, a))
    c.drawCircle(x, y, r * 0.86, P('#0d0f13', a))
    for i in range(60):
        ang = radians(i * 6); l = 0.12 if i % 5 == 0 else 0.05
        c.drawLine(x + sin(ang) * r * 0.82, y - cos(ang) * r * 0.82, x + sin(ang) * r * (0.82 - l), y - cos(ang) * r * (0.82 - l),
                   P(PAPIER, (0.8 if i % 5 == 0 else 0.35) * a, stroke=4 if i % 5 == 0 else 2))
    if bogen:
        c.drawArc(skia.Rect.MakeLTRB(x - r * 0.66, y - r * 0.66, x + r * 0.66, y + r * 0.66), -90, 360 * bogen, True, P(col, 0.85 * a))
    if ziffer:
        text(c, ziffer, x, y + r * 0.22, font('black', r * 0.62), P(PAPIER, a), 'c')
    ang = radians(frac * 360)
    c.drawLine(x, y, x + sin(ang) * r * 0.78, y - cos(ang) * r * 0.78, P(ROT, a, stroke=7))
    c.drawCircle(x, y, 11, P(ROT, a))


def becken(c, x, y, w, h, wasser=0.82, t=0.0):
    """Aquarium als Schnittzeichnung: Glas mit Messakzent, Wasser mit Licht von oben."""
    obj('becken', x, y, x + w, y + h)
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x + 10, y + 30, w, h), 30, 30), P('#000000', 0.5, blur=30))
    wy = y + h * (1 - wasser)
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), 30, 30), doAntiAlias=True)
    c.drawRect(skia.Rect.MakeXYWH(x, y, w, h), P('#141922'))
    wave = skia.Path(); wave.moveTo(x, wy)
    for i in range(0, 41):
        xx = x + w * i / 40; wave.lineTo(xx, wy + sin(i * 0.7 + t * 2.4) * 6)
    wave.lineTo(x + w, y + h); wave.lineTo(x, y + h); wave.close()
    p = skia.Paint(AntiAlias=True); p.setShader(skia.GradientShader.MakeLinear([skia.Point(0, wy), skia.Point(0, y + h)], [C('#1d4a55'), C('#0c1c24')]))
    c.drawPath(wave, p)
    for i in range(5):                                                # Lichtstrahlen
        bx = x + w * (0.15 + i * 0.18) + sin(t * 0.7 + i) * 12
        c.drawPath(_poly([(bx, wy), (bx + 40, wy), (bx - 60, y + h), (bx - 130, y + h)]), P(CYAN, 0.05))
    c.drawRect(skia.Rect.MakeXYWH(x, y + h - 60, w, 60), P('#2a2e2a'))
    for i in range(14):
        c.drawCircle(x + 30 + i * (w - 60) / 13, y + h - 52 + (i * 37) % 17, 16 + (i * 13) % 9, P('#3a3f38'))
    c.restore()
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, w, h), 30, 30), P(CYAN, 0.55, stroke=5))
    c.drawLine(x + 30, y + 40, x + 30, y + h - 80, P('#ffffff', 0.12, stroke=8))


def _poly(pts):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    p.close(); return p


def hebel(c, x, y, s, druck=0.0, col=GELB):
    """Hebel von oben ins Becken: Stange mit Drucktaste unten; druck 0..1 senkt die Taste."""
    obj('hebel', x - 46 * s, y - 400 * s, x + 46 * s, y + 20 * s)
    c.save(); c.translate(x, y); c.scale(s, s)
    c.drawRect(skia.Rect.MakeXYWH(-14, -400, 28, 340 + 30 * druck), P(FLAECHE_L))
    c.drawRect(skia.Rect.MakeXYWH(-14, -400, 8, 340 + 30 * druck), P('#ffffff', 0.12))
    rrect(c, -46, -70 + 30 * druck, 92, 56, 14, P(col))
    rrect(c, -46, -70 + 30 * druck, 92, 18, 9, P('#ffffff', 0.3))
    c.restore()


def futter(c, x, y, n, k, t, col='#c9853a'):
    for i in range(n):
        yy = y + (i * 41) % 60 + k * 260 + sin(t * 3 + i) * 6
        c.drawCircle(x + (i - n / 2) * 18 + sin(i * 2.1) * 10, yy, 9, P(col, clamp(1.4 - k)))


def tageskreis(c, x, y, r, fenster=1.0, zeiger=None, start=13.0, stunden=1.0):
    """24-h-Kreis; fenster 0..1 schließt alles außer dem gelben Zeitfenster (start, Länge stunden)."""
    obj('tageskreis', x - r, y - r, x + r, y + r)
    c.drawCircle(x + 8, y + 22, r, P('#000000', 0.5, blur=26))
    c.drawCircle(x, y, r, P(FLAECHE))
    rr = skia.Rect.MakeLTRB(x - r * 0.84, y - r * 0.84, x + r * 0.84, y + r * 0.84)
    a0 = start / 24 * 360 - 90; aw = stunden / 24 * 360
    rest = (360 - aw) * fenster
    c.drawArc(rr, a0 + aw, rest, False, P('#3a404c', stroke=r * 0.2, butt=True))
    c.drawArc(rr, a0, aw, False, P(GELB, stroke=r * 0.2, butt=True))
    for i in range(24):
        ang = radians(i * 15)
        c.drawLine(x + sin(ang) * r * 0.6, y - cos(ang) * r * 0.6, x + sin(ang) * r * 0.66, y - cos(ang) * r * 0.66, P(PAPIER, 0.4, stroke=3))
    for hh, lab in ((0, '0'), (6, '6'), (12, '12'), (18, '18')):
        ang = radians(hh * 15)
        text(c, lab, x + sin(ang) * r * 0.48, y - cos(ang) * r * 0.48 + 14, font('mono', 34), P(PAPIER, 0.6), 'c')
    if zeiger is not None:
        ang = radians(zeiger / 24 * 360)
        c.drawLine(x, y, x + sin(ang) * r * 0.8, y - cos(ang) * r * 0.8, P(PAPIER, stroke=8)); c.drawCircle(x, y, 14, P(PAPIER))


LAB = ["#########", "#S..#...#", "#.#.#.#.#", "#.#...#.#", "#.#####.#", "#...#...#", "###.#.###", "#.....#Z#", "#########"]
LAB_WEG = [(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (2, 5), (3, 5), (3, 6), (3, 7), (4, 7), (5, 7), (5, 6), (5, 5), (6, 5), (7, 5), (7, 6), (7, 7)]


def labyrinth(c, x, y, zelle, k, t):
    """Labyrinth von oben; k 0..1 zeichnet den Weg des Fischs bis zum Ziel."""
    n = len(LAB); w = n * zelle
    obj('labyrinth', x - 30, y - 30, x + w + 30, y + w + 30)
    karte(c, x - 30, y - 30, w + 60, w + 60, FLAECHE, 30)
    for r, row in enumerate(LAB):
        for q, ch in enumerate(row):
            if ch == '#':
                rrect(c, x + q * zelle + 3, y + r * zelle + 3, zelle - 6, zelle - 6, 8, P('#3a404c'))
    zx, zy = x + 7.5 * zelle, y + 7.5 * zelle
    c.drawCircle(zx, zy, zelle * 0.34, P(CYAN, 0.35 + 0.25 * sin(t * 6)))
    m = len(LAB_WEG) - 1; f = k * m; i = int(f)
    pts = [(x + (q + 0.5) * zelle, y + (r + 0.5) * zelle) for (q, r) in LAB_WEG]
    pth = skia.Path(); pth.moveTo(*pts[0])
    for j in range(1, min(i + 1, m) + 1):
        pth.lineTo(*pts[j])
    if i < m:
        fx = lerp(pts[i][0], pts[i + 1][0], f - i); fy = lerp(pts[i][1], pts[i + 1][1], f - i); pth.lineTo(fx, fy)
    else:
        fx, fy = pts[-1]
    c.drawPath(pth, P(GELB, 0.85, stroke=zelle * 0.18))
    return fx, fy


def sprechblase(c, x, y, w, h, s, size=58, col=PAPIER, txt=GRAPHIT, k=1.0):
    if k <= 0:
        return
    a = eo3(clamp(k * 1.4)); sc = lerp(0.85, 1.0, back(clamp(k), 1.5))
    c.save(); c.translate(x + w / 2, y + h); c.scale(sc, sc); c.translate(-(x + w / 2), -(y + h))
    karte(c, x, y, w, h, col, 34, kante=False, a=a)
    c.drawPath(_poly([(x + 80, y + h - 2), (x + 150, y + h - 2), (x + 70, y + h + 60)]), P(col, a))
    text(c, s, x + w / 2, y + h / 2 + size * 0.36, font('black', size), P(txt, a), 'c')
    c.restore()
    S._reg('blase', s, x, y, x + w, y + h)


# ---------------------------------------------------------------- Knall-Momente, Tiefe, Zähler (Verbesserung 30.11.2026)
def blitz(c, t, t0, col=ROT, dur=0.28, a=0.55):
    """Ganzes Bild kurz in Signalfarbe (Knall-Moment) – kein Wackeln, nur Farbe."""
    if t0 <= t < t0 + dur:
        k = 1 - (t - t0) / dur
        c.drawRect(skia.Rect.MakeWH(W, H), P(col, a * k * k))


def blasen(c, t, n=10, seed=3, vorn=True, x0=60, x1=900, y0=500, y1=1500, a=0.5):
    """Luftblasen; vorn = groß, unscharf, schneller (Vordergrund-Ebene)."""
    import random
    rnd = random.Random(seed)
    sp, rmin, rmax, bl = (120, 14, 30, 4) if vorn else (60, 5, 11, 0)
    for i in range(n):
        x = rnd.uniform(x0, x1); ph = rnd.uniform(0, 1); r = rnd.uniform(rmin, rmax)
        y = y1 - ((t * sp / (y1 - y0) + ph) % 1.0) * (y1 - y0)
        x += sin(t * 2 + i) * 12
        c.drawCircle(x, y, r, P(PAPIER, a * 0.6, stroke=3, blur=bl or None))
        c.drawCircle(x - r * 0.35, y - r * 0.35, r * 0.25, P('#ffffff', a * 0.7, blur=bl or None))


def teilchen(c, t, n=26, seed=5, a=0.35):
    """Schwebende unscharfe Lichtpunkte im Vordergrund (Tiefe auch außerhalb von Wasser)."""
    import random
    rnd = random.Random(seed)
    for i in range(n):
        x = (rnd.uniform(0, W) + t * rnd.uniform(-18, 18)) % W; y = (rnd.uniform(0, H) - t * rnd.uniform(8, 30)) % H
        r = rnd.uniform(3, 12)
        c.drawCircle(x, y, r, P(PAPIER if i % 4 else GELB, a * rnd.uniform(0.3, 1.0), blur=r * 0.8))


def zaehler(c, v0, v1, k, x, y, size, fmt='%d', col=GELB, suffix='', align='c', maxw=800):
    """Zahl, die von v0 nach v1 läuft (k 0..1), mit kleinem Einrast-Federn am Ende."""
    v = v0 + (v1 - v0) * eio(clamp(k))
    s = (fmt % v) + suffix
    sc = 1.0 + 0.08 * sin(pi * clamp((k - 0.92) / 0.08)) if k > 0.92 else 1.0
    f = font('black', size); w = f.measureText(s)
    wmax = f.measureText((fmt % max(abs(v0), abs(v1))) + suffix)
    if wmax > maxw:
        f = font('black', size * maxw / wmax); w = f.measureText(s)
    x0 = x - w / 2 if align == 'c' else x
    c.save(); c.translate(x0 + w / 2, y); c.scale(sc, sc)
    c.drawString(s, -w / 2 + 5, 8, f, P('#000000', 0.5, blur=14)); c.drawString(s, -w / 2, 0, f, P(col))
    c.restore()
    S._reg('zahl', s, x0, y - size * 0.8, x0 + w, y + size * 0.2)


def einflug(c, s_, x, y, size, k, von=-1, col=PAPIER):
    """Wort fliegt von der Seite ein (von=-1 links, 1 rechts) und rastet ein."""
    if k <= 0:
        return
    xx = x + von * (1 - eo3(clamp(k * 1.3))) * 30
    titel(c, s_, xx, y, size, k=k, col=col, maxw=760)


def gedanke(c, x, y, r, inhalt, k=1.0, platzen=0.0):
    """Gedankenblase mit Inhalt; platzen 0..1 lässt sie zerplatzen (Inhalt weg)."""
    if k <= 0 or platzen >= 1:
        return
    obj('gedanke', x - r * 1.5, y - r * 1.4, x + r * 1.5, y + r * 1.4)
    sc = lerp(0.6, 1.0, back(clamp(k), 1.5)) * (1 + 0.25 * platzen); a = 1 - platzen
    c.save(); c.translate(x, y); c.scale(sc, sc)
    for (dx, dy, rr) in ((-r * 0.9, r * 1.15, r * 0.12), (-r * 0.6, r * 0.9, r * 0.18)):
        c.drawCircle(dx, dy, rr, P(PAPIER, 0.9 * a))
    c.drawCircle(0, 0, r, P(PAPIER, 0.95 * a))
    for (dx, dy, rr) in ((-r * 0.7, -r * 0.35, r * 0.5), (r * 0.65, -r * 0.4, r * 0.55), (r * 0.1, -r * 0.75, r * 0.5), (r * 0.75, r * 0.3, r * 0.45), (-r * 0.75, r * 0.3, r * 0.45)):
        c.drawCircle(dx, dy, rr, P(PAPIER, 0.95 * a))
    if platzen < 0.3:
        inhalt(c)
    c.restore()


def burst(c, t, t0, x, y, col=GELB, n=14, r0=40, r1=230, dur=0.45, dicke=10, sound=None, gain=0.6):
    """Einschlag-Strahlen + Funken, die von (x, y) wegfliegen (Treffer, Stempel, Zahl rastet ein)."""
    if sound:
        snd(t0, sound, gain)
    if not (t0 <= t < t0 + dur):
        return
    k = (t - t0) / dur; e = eo3(k); a = 1 - k
    obj('einschlag', x - r1 * 1.15, y - r1 * 1.15, x + r1 * 1.15, y + r1 * 1.15, 'effekt')
    for i in range(n):
        ang = radians(i * 360 / n + 9)
        ra, rb = lerp(r0, r1, e * 0.7), lerp(r0, r1, e)
        c.drawLine(x + cos(ang) * ra, y + sin(ang) * ra, x + cos(ang) * rb, y + sin(ang) * rb, P(col, a, stroke=dicke * (1 - k * 0.6)))
        c.drawCircle(x + cos(ang + 0.2) * rb * 1.15, y + sin(ang + 0.2) * rb * 1.15, dicke * 0.5 * a, P(PAPIER, a))


def schreck(c, t, x, y, k, col=PAPIER):
    """Schrecklinien über einem Kopf/Fisch (k 0..1 Einblendung)."""
    if k <= 0:
        return
    a = clamp(k * 2); w = 1 + 0.08 * sin(t * 30)
    for i, ang in enumerate((-50, -20, 10, 40)):
        r0, r1 = 40 * w, 90 * w
        c.drawLine(x + sin(radians(ang)) * r0, y - cos(radians(ang)) * r0, x + sin(radians(ang)) * r1, y - cos(radians(ang)) * r1, P(col, a, stroke=8))


def symbol(c, ch, x, y, size, t0, t, col=GELB, sound='pop'):
    """Ein Zeichen (? ! ♥ ✓) ploppt auf, schwebt hoch und verblasst (1,2 s)."""
    if t < t0:
        return
    if sound:
        snd(t0, sound, 0.35)
    k = (t - t0) / 1.2
    if k >= 1:
        return
    sc = back(clamp(k * 4), 1.8); a = 1 - clamp((k - 0.6) / 0.4)
    obj('symbol ' + ch, x - size * 0.4, y - k * 90 - size * 0.5, x + size * 0.4, y - k * 90 + size * 0.5)
    c.save(); c.translate(x, y - k * 90); c.scale(sc, sc)
    text(c, ch, 0, size * 0.36, font('black', size), P(col, a), 'c')
    c.restore()


def herz(c, x, y, r, col=ROT, a=1.0):
    obj('herz', x - r * 1.6, y - r * 1.4, x + r * 1.6, y + r)
    p = skia.Path(); p.moveTo(x, y + r * 0.9)
    p.cubicTo(x - r * 1.6, y - r * 0.2, x - r * 0.7, y - r * 1.4, x, y - r * 0.5)
    p.cubicTo(x + r * 0.7, y - r * 1.4, x + r * 1.6, y - r * 0.2, x, y + r * 0.9); p.close()
    c.drawPath(p, P(col, a))


def hook(c, zeilen, k=1.0, y=470, size=118, akzent=None):
    """Startbild-Aussage über die ganze Breite (max. 2 Zeilen, max. 6 Wörter). akzent = Wort, das gelb wird."""
    for i, z in enumerate(zeilen):
        kk = clamp(k * 1.4 - i * 0.25)
        if kk <= 0:
            continue
        f = font('black', size); w = f.measureText(z)
        sz = size * min(1.0, 830 / w) if w > 830 else size
        titel(c, z, 470, y + i * sz * 1.02, sz, k=kk, col=GELB if akzent and akzent in z else PAPIER, maxw=830)


# ---------------------------------------------------------------- Textschutz: Objekte und Beschriftungen anmelden (check prüft: nichts liegt ÜBER einem Text)
def obj(name, l, t, r, b, art='objekt'):
    S._reg(art, name, l, t, r, b)


def label(c, s, x, y, size, col=PAPIER, a=1.0, align='c', fnt='mono', track=2.0, maxw=None):
    """Beschriftung im Bild (auf Karten, Kacheln, Achsen) – wird angemeldet, damit nichts darüber gezeichnet wird. maxw: schrumpft, bis es passt."""
    f = font(fnt, size); w = f.measureText(s) + track * max(0, len(s) - 1)
    if maxw and w > maxw:
        size = size * maxw / w; track = track * maxw / w; f = font(fnt, size); w = f.measureText(s) + track * max(0, len(s) - 1)
    text(c, s, x, y, f, P(col, a), align, track)
    x0 = x - w / 2 if align == 'c' else (x - w if align == 'r' else x)
    S._reg('label', s, x0, y - size * 0.78, x0 + w, y + size * 0.2)


# ---------------------------------------------------------------- Bausteine für alle Reihen (30.11.2026): Belege, Zeit, Geld, Tests
BLAU, GRUEN = '#4D8DFF', '#3DDC84'


def beleg(c, x, y, w, h, kopf, zeilen=(), col=PAPIER, ink=GRAPHIT, a=1.0, rot=0.0, kopfcol=None, gross=None):
    """Papier-Beleg (Gutschein, Rechnung, Vertrag, Etikett): Kopfzeile + Textzeilen (alle als Beschriftung angemeldet).
    zeilen: Liste von (text, farbe|None); gross: großer Wert mittig (z. B. '50 €')."""
    obj('beleg', x, y, x + w, y + h)
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot); c.translate(-(x + w / 2), -(y + h / 2))
    karte(c, x, y, w, h, col, 22, a=a)
    if kopfcol:
        rrect(c, x, y, w, h * 0.22, 22, P(kopfcol, a)); c.drawRect(skia.Rect.MakeXYWH(x, y + h * 0.12, w, h * 0.10), P(kopfcol, a))
    label(c, kopf, x + w / 2, y + h * 0.16, h * 0.10, PAPIER if kopfcol else ink, a, fnt='black', track=1, maxw=w * 0.86)
    yy = y + h * 0.34
    if gross:
        label(c, gross, x + w / 2, y + h * 0.56, h * 0.26, kopfcol or ink, a, fnt='black', track=0, maxw=w * 0.86); yy = y + h * 0.74
    for s_, f_ in zeilen:
        label(c, s_, x + w / 2, yy, h * 0.075, f_ or mix(ink, PAPIER, 0.25), a, fnt='mono', track=1, maxw=w * 0.86); yy += h * 0.11
    c.restore()


def jahre(c, x, y, w, labels, k=1.0, hl=None, col=FLAECHE, hlcol=GELB, h=120):
    """Reihe von Jahres-/Zeitblöcken (z. B. 2024 · 2025 · 2026), die nacheinander aufploppen (k 0..1). hl = Index, der gelb wird."""
    n = len(labels); gap = 18; bw = (w - gap * (n - 1)) / n
    for i, s_ in enumerate(labels):
        ki = clamp(k * n - i)
        if ki <= 0:
            continue
        sc = lerp(0.6, 1.0, back(ki, 1.6))
        bx = x + i * (bw + gap)
        c.save(); c.translate(bx + bw / 2, y + h / 2); c.scale(sc, sc); c.translate(-(bx + bw / 2), -(y + h / 2))
        on = hl is not None and (i == hl or (hl == -1))
        rrect(c, bx, y, bw, h, 18, P(hlcol if on else col))
        label(c, s_, bx + bw / 2, y + h * 0.66, h * 0.42, GRAPHIT if on else PAPIER, fnt='black', track=0)
        c.restore()


def checkliste(c, x, y, punkte, zeiten, t, w=760, zh=120):
    """Schritt-Liste: jeder Punkt schiebt sich zu seiner Zeit herein, der Haken kommt 0,25 s später (mit Ton)."""
    for i, (s_, t0) in enumerate(zip(punkte, zeiten)):
        if t < t0 - 0.05:
            continue
        k = eo3(clamp((t - t0 + 0.05) / 0.3)); yy = y + i * (zh + 22)
        c.save(); c.translate((1 - k) * 60, 0)
        karte(c, x, yy, w, zh, FLAECHE, 22, a=k)
        c.drawCircle(x + 64, yy + zh / 2, 36, P(GELB if t > t0 + 0.25 else '#3a404c', k))
        if t > t0 + 0.25:
            hk = skia.Path(); hk.moveTo(x + 46, yy + zh / 2); hk.lineTo(x + 60, yy + zh / 2 + 14); hk.lineTo(x + 84, yy + zh / 2 - 14)
            c.drawPath(hk, P(GRAPHIT, k, stroke=9))
        label(c, s_, x + 130, yy + zh * 0.62, zh * 0.36, PAPIER, k, 'l', fnt='black', track=0)
        c.restore()
        snd(t0 + 0.25, 'tick', 0.7)


def testwort(c, wort, farbe, x, y, size, k=1.0, karte_bg=True):
    """Test-Karte für Wahrnehmungs-/Lesetests: Wort in einer (anderen) Farbe, groß und gut lesbar."""
    if k <= 0:
        return
    f = font('black', size); w = f.measureText(wort)
    sc = lerp(0.85, 1.0, back(clamp(k), 1.6)); a = eo3(clamp(k * 1.5))
    c.save(); c.translate(x, y); c.scale(sc, sc)
    if karte_bg:
        karte(c, -w / 2 - size * 0.35, -size * 0.95, w + size * 0.7, size * 1.3, '#262C36', 26, a=a)   # dunkle Karte: alle Testfarben gut lesbar
    c.drawString(wort, -w / 2, 0, f, P(farbe, a))
    c.restore()
    S._reg('label', wort, x - w / 2, y - size * 0.8, x + w / 2, y + size * 0.2)


def leiste(c, x, y, w, k, col=GELB, h=22):
    """Fortschritts-/Zeitleiste (Countdown eines Tests)."""
    rrect(c, x, y, w, h, h / 2, P(FLAECHE_L)); rrect(c, x, y, max(h, w * clamp(k)), h, h / 2, P(col))
    obj('leiste', x, y, x + w, y + h)


def handy_teilen(c, x, y, s, t, k=1.0):
    """Handy mit Teilen-Pfeil, der zu einer zweiten Person fliegt (Teil-Auslöser)."""
    c.save(); c.translate(x, y); c.scale(s, s)
    rrect(c, -110, -200, 220, 400, 34, P(GRAPHIT)); rrect(c, -96, -184, 192, 368, 24, P(PAPIER))
    p = skia.Path(); p.moveTo(-40, 40); p.lineTo(40, -20); p.lineTo(40, -50); p.lineTo(90, 0); p.lineTo(40, 50); p.lineTo(40, 20); p.close()
    c.drawPath(p, P(GELB))
    c.restore()
    obj('handy', x - 110 * s, y - 200 * s, x + 110 * s, y + 200 * s)


# ---------------------------------------------------------------- Marke (wie Profilbild und Banner): Fließband „aus ? wird !“
def fliessband(c, t, y=1080, k=1.0, x0=40, x1=900, fakt=None, handy=True):
    """Fließband aus dem Profilbild: Kiste „?“ fährt ein, gelbe Kiste „!“ in der Mitte, rechts das Handy mit rotem „!“.
    fakt = kurzer Text auf der gelben Kiste statt „!“ (max. 6 Zeichen). k 0..1 = Einfahren."""
    obj('fliessband', x0, y - 330, x1, y + 120)
    hb = 70
    rrect(c, x0 + 6, y + 12, x1 - x0, hb, hb / 2, P('#000000', 0.35, blur=14))
    rrect(c, x0, y, x1 - x0, hb, hb / 2, P('#0B1D2E')); c.drawRect(skia.Rect.MakeXYWH(x0 + hb / 2, y, x1 - x0 - hb, 12), P('#35506b'))
    n = int((x1 - x0 - hb) / 90); off = (t * 120) % ((x1 - x0 - hb) / n)
    for i in range(n + 1):
        cx = x0 + hb / 2 + i * (x1 - x0 - hb) / n
        c.drawCircle(cx, y + hb * 0.6, hb * 0.26, P('#6f879f')); c.drawCircle(cx + 6 * sin(t * 8 + i), y + hb * 0.6, hb * 0.08, P('#0B1D2E'))
    sh = 160 * eo3(clamp(k))
    def box(x, w, col, ink, ch):
        rrect(c, x + 8, y - w + 10, w, w, w * 0.13, P('#000000', 0.3, blur=10))
        rrect(c, x, y - w, w, w, w * 0.13, P(col)); c.drawRect(skia.Rect.MakeXYWH(x + w * 0.1, y - w, w * 0.8, w * 0.05), P('#ffffff', 0.45))
        fs = w * (0.7 if len(ch) == 1 else min(0.36, 1.6 / max(1, len(ch))))
        text(c, ch, x + w / 2, y - w / 2 + fs * 0.36, font('black', fs), P(ink), 'c')
    box(x0 + 30 - (160 - sh), 150, '#E9EEF5', '#0B1D2E', '?')
    box(x0 + 260, 230, GELB, GRAPHIT, fakt or '!')
    if handy:
        c.save(); c.translate(x1 - 120, y - 150); c.rotate(8)
        rrect(c, -85, -160, 170, 320, 28, P('#0B1D2E')); rrect(c, -73, -148, 146, 296, 20, P(PAPIER))
        text(c, '!', 0, 60, font('black', 200), P(ROT), 'c')
        c.restore()
