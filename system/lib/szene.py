"""FAKTENFABRIK – Look „FILM 2D“ (Masterprompt vom 30.11.2026): flache Illustration, echte Räume, eigene Menschen pro Video.

Baukasten:
  Figur(...)                      eine Person (Alter, Statur, Haut, Haare, Kleidung) – im Ausfüllbogen einmal festgelegt
  figur(c, F, x, y, h, t, ...)    zeichnet sie stehend: Füße bei (x, y), Höhe h in Pixeln (Welt), Arme, Blick, Mimik, Gegenstand in der Hand
  kamera(c, s, von, bis)          ruhige Kamerafahrt in der Einstellung: (cx, cy, zoom) am Anfang -> am Ende
  welt(c, s, von, bis, raum, vorn, unschaerfe)   Raum (unscharf bei nahen Einstellungen) + Figuren scharf davor
  Räume: flur(c, t, ...), laden(c, t, ...)
  Gegenstände: gutschein(c, ...), kassenbon(...), kalender(...), handy(...), hand_gross(...)

Alle Weltkoordinaten: 1080×1920 bei Zoom 1 (der Raum reicht seitlich über das Bild hinaus).
Licht kommt immer von links oben: Schattentöne liegen rechts.
"""
from math import sin, cos, pi, radians, atan2, hypot

import skia

from studio import C, P, lin, rad, mix, font, text, rrect, clamp, lerp, pr, eo3, eio, back, W, H

# ---------------------------------------------------------------- Farben (warm, satt, nicht pastell)
SCHATTEN = '#1a1420'


def dunkler(h, k=0.22):
    return mix(h, '#2a1c2e', k)


def heller(h, k=0.18):
    return mix(h, '#fff4e0', k)


def path(pts, close=True):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        if len(q) == 2:
            p.lineTo(*q)
        elif len(q) == 4:
            p.quadTo(*q)
        else:
            p.cubicTo(*q)
    if close:
        p.close()
    return p


def fill(c, pth, col, a=1.0):
    c.drawPath(pth, P(col, a))


def schattiert(c, pth, col, kante, k=0.22, a=1.0):
    """Fläche mit Grundton und Schattenseite rechts von x = kante."""
    c.drawPath(pth, P(col, a))
    c.save(); c.clipPath(pth, doAntiAlias=True)
    c.drawRect(skia.Rect.MakeLTRB(kante, -1e5, 1e5, 1e5), P(dunkler(col, k), a))
    c.restore()


def ellipse(c, x, y, rx, ry, col, a=1.0):
    c.drawOval(skia.Rect.MakeLTRB(x - rx, y - ry, x + rx, y + ry), P(col, a))


# ---------------------------------------------------------------- Figur
class Figur:
    """frisur: dutt | kurz | bob | lang | zopf | glatze | locken.  bart: None | voll | stoppel.  statur: 0.85 schmal … 1.25 kräftig."""

    def __init__(s, name, haut='#f0c4a2', haare='#5a3826', frisur='kurz', oben='#d99a2b', unten='#3b5677', schuhe='#2b2b33',
                 bart=None, brille=False, statur=1.0, frau=False, alter=30, kragen=None, muster=None, schuerze=None):
        s.name, s.haut, s.haare, s.frisur, s.oben, s.unten, s.schuhe = name, haut, haare, frisur, oben, unten, schuhe
        s.bart, s.brille, s.statur, s.frau, s.alter, s.kragen, s.muster, s.schuerze = bart, brille, statur, frau, alter, kragen, muster, schuerze


MIMIK = {   # Brauen (innen hoch, außen hoch, Höhe), Mund, Augen offen
    'neutral':   ((0.0, 0.0, 0.0), 'linie', 1.0),
    'froh':      ((0.2, 0.4, 0.5), 'laecheln', 0.9),
    'lachen':    ((0.4, 0.5, 0.9), 'lachen', 0.75),
    'schreck':   ((1.2, 0.9, 2.2), 'oh', 1.35),
    'staunen':   ((0.9, 0.6, 1.6), 'oh', 1.2),
    'sorge':     ((1.1, -0.4, 0.8), 'zu', 1.0),
    'skeptisch': ((-0.6, 0.6, 0.4), 'schief', 0.85),
    'denken':    ((0.5, -0.2, 0.6), 'linie', 0.9),
    'entschlossen': ((-0.7, 0.2, 0.0), 'linie', 0.95),
    'stolz':     ((0.1, 0.5, 0.6), 'grinsen', 0.85),
}


def _arm(sh, a1, a2, l1, l2, dreh):
    e = (sh[0] + l1 * dreh * sin(radians(a1)), sh[1] + l1 * cos(radians(a1)))
    w = (e[0] + l2 * dreh * sin(radians(a1 + a2)), e[1] + l2 * cos(radians(a1 + a2)))
    return e, w


def _glied(c, a, b, w0, w1, col):
    """Arm-/Beinsegment als sich verjüngende Form mit runden Enden."""
    dx, dy = b[0] - a[0], b[1] - a[1]; L = hypot(dx, dy) or 1.0; nx, ny = -dy / L, dx / L
    c.drawPath(path([(a[0] + nx * w0 / 2, a[1] + ny * w0 / 2), (b[0] + nx * w1 / 2, b[1] + ny * w1 / 2),
                     (b[0] - nx * w1 / 2, b[1] - ny * w1 / 2), (a[0] - nx * w0 / 2, a[1] - ny * w0 / 2)]), P(col))
    c.drawCircle(a[0], a[1], w0 / 2, P(col)); c.drawCircle(b[0], b[1], w1 / 2, P(col))


def _hand(c, w, e, col, gross=1.0):
    dx, dy = w[0] - e[0], w[1] - e[1]; L = hypot(dx, dy) or 1.0; ux, uy = dx / L, dy / L
    cx, cy = w[0] + ux * 2.5, w[1] + uy * 2.5
    c.drawOval(skia.Rect.MakeLTRB(cx - 5.2 * gross, cy - 5.8 * gross, cx + 5.2 * gross, cy + 5.8 * gross), P(col))
    c.drawCircle(cx - uy * 4.6, cy + ux * 4.6 - 1, 2.4 * gross, P(col))


def figur(c, F, x, y, h, t, dreh=1, arm_v=(8, 12), arm_h=(-6, 10), blick=(0.0, 0.0), mimik='neutral', mund=None,
          halten=None, halten_h=None, lehnen=0.0, atmen=True, schritt=0.0, kopf=0.0, blinzeln=True, sprechen=False, schatten=True):
    """Füße bei (x, y), Gesamthöhe h. dreh = 1 schaut nach rechts, -1 nach links (3/4-Ansicht).
    arm_v / arm_h = (Oberarm, Unterarm) in Grad: 0 = hängt, 90 = waagrecht nach vorn, 160 = hoch.
    halten(c) zeichnet etwas in der vorderen Hand (Ursprung = Handmitte, Einheit = Figur-Einheit), halten_h für die hintere.
    blick = (-1..1, -1..1) Pupillen. lehnen in Grad (Oberkörper). schritt = Phase für leichtes Gehen (0 = stehen)."""
    u = h / 170.0
    c.save(); c.translate(x, y); c.scale(u, u)
    if schatten:
        c.drawOval(skia.Rect.MakeLTRB(-30, -5, 30, 5), P(SCHATTEN, 0.30, blur=4))
    st = F.statur
    br = 1.0 if not F.frau else 0.92
    at = sin(t * 2.1) * 0.8 if atmen else 0.0
    # Beine
    sw = sin(schritt * 2 * pi) * 9 if schritt else 0.0
    hip_y = -80
    for side, off in ((-1, -sw), (1, sw)):
        bx = side * 8.5 * st
        leg = path([(bx - 9 * st, hip_y), (bx + 9 * st, hip_y), (bx + 6.2 + off * 0.3, -6), (bx - 6.2 + off * 0.3, -6)])
        schattiert(c, leg, F.unten if side < 0 else dunkler(F.unten, 0.08), bx + 2, 0.18)
        c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeLTRB(bx - 7 + off * 0.3 + dreh * 1.5, -9, bx + 8 + off * 0.3 + dreh * 4.5, 0), 4, 4), P(F.schuhe))
    c.save(); c.translate(0, hip_y); c.rotate(lehnen * dreh); c.translate(0, -hip_y + at * 0.3)
    # Haare hinten (lang)
    hy = -159 - at * 0.2
    if F.frisur in ('lang',):
        fill(c, path([(-15, hy - 6), (15, hy - 6), (18, hy + 44), (-18, hy + 44)]), dunkler(F.haare, 0.12))
    # hinterer Arm
    shh = (-dreh * 15 * st * br, -134)
    eh, wh = _arm(shh, arm_h[0], arm_h[1], 29, 27, dreh)
    _glied(c, shh, eh, 12.5 * st, 10.5 * st, dunkler(F.oben, 0.3)); _glied(c, eh, wh, 10.5 * st, 8.5 * st, dunkler(F.oben, 0.3))
    if halten_h:
        c.save(); c.translate(*wh); halten_h(c); c.restore()
    _hand(c, wh, eh, dunkler(F.haut, 0.25))
    # Rumpf
    sw_ = 22 * st * br; ww = (18 if F.frau else 19.5) * st
    torso = path([(-ww, hip_y + 2), (-sw_ - 1, -124), (-sw_ - 1, -138, -sw_ + 11, -139.5), (sw_ - 11, -139.5), (sw_ + 1, -138, sw_ + 1, -124), (ww, hip_y + 2)])
    schattiert(c, torso, F.oben, 5 * st if dreh > 0 else -6 * st, 0.2)
    if F.muster == 'streifen':
        c.save(); c.clipPath(torso, doAntiAlias=True)
        for yy in range(-136, -78, 9):
            c.drawRect(skia.Rect.MakeLTRB(-40, yy, 40, yy + 3.5), P(heller(F.oben, 0.35), 0.8))
        c.restore()
    if F.schuerze:
        fill(c, path([(-ww * 0.82, hip_y + 4), (-12 * st, -122), (12 * st, -122), (ww * 0.82, hip_y + 4)]), F.schuerze)
        c.drawLine(-12 * st, -122, -8, -137, P(F.schuerze, stroke=2.4)); c.drawLine(12 * st, -122, 8, -137, P(F.schuerze, stroke=2.4))
    # Gürtel/Hosenbund
    c.drawRect(skia.Rect.MakeLTRB(-ww, hip_y - 1, ww, hip_y + 3), P(dunkler(F.unten, 0.25)))
    # Hals + Kragen
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeLTRB(-5, -146, 5, -136), 3, 3), P(dunkler(F.haut, 0.12)))
    if F.kragen:
        fill(c, path([(-9, -139), (0, -132), (9, -139), (6, -141), (0, -137), (-6, -141)]), F.kragen)
    else:
        c.drawArc(skia.Rect.MakeLTRB(-8, -143, 8, -133), 10, 160, False, P(dunkler(F.oben, 0.35), stroke=1.6))
    # Kopf
    c.save(); c.translate(0, hy); c.rotate(kopf * dreh)
    _kopf(c, F, t, dreh, blick, mimik, mund, blinzeln, sprechen)
    c.restore()
    # vorderer Arm
    shv = (dreh * 15 * st * br, -134)
    ev, wv = _arm(shv, arm_v[0], arm_v[1], 29, 27, dreh)
    _glied(c, shv, ev, 13 * st, 11 * st, F.oben); _glied(c, ev, wv, 11 * st, 9 * st, F.oben)
    c.drawCircle(ev[0], ev[1], 3.0, P(dunkler(F.oben, 0.15), 0.5))
    if halten:
        c.save(); c.translate(*wv); halten(c); c.restore()
    _hand(c, wv, ev, F.haut)
    c.restore()
    c.restore()


def _kopf(c, F, t, dreh, blick, mimik, mund, blinzeln, sprechen):
    d = dreh
    fx = d * 3.2                                                     # Gesicht leicht zur Blickrichtung gedreht
    # Haare hinten
    hcol, hd = F.haare, dunkler(F.haare, 0.18)
    if F.frisur == 'bob':
        fill(c, path([(-16, -6), (-15, -16, -4, -19), (8, -19), (17, -16, 17, -4), (17, 12), (-17, 12)]), hd)
    if F.frisur == 'locken':
        for (ax, ay, r) in ((-13, -8, 9), (13, -8, 9), (-10, -17, 9), (10, -17, 9), (0, -21, 10), (-15, 2, 8), (15, 2, 8)):
            ellipse(c, ax, ay, r, r, hd)
    # Ohr
    ellipse(c, -d * 12.5, 1, 3.4, 5, dunkler(F.haut, 0.1))
    # Gesicht
    face = skia.Path(); face.addRRect(skia.RRect.MakeRectXY(skia.Rect.MakeLTRB(-12.5 + fx * 0.25, -16, 12.5 + fx * 0.25, 17), 12, 13))
    schattiert(c, face, F.haut, 6 + fx * 0.3 if d > 0 else -7 + fx * 0.3, 0.13)
    # Wangen
    ellipse(c, fx - 6.5, 6, 3.2, 2.0, '#e8826e', 0.22); ellipse(c, fx + 6.5, 6, 3.2, 2.0, '#e8826e', 0.18)
    br, mtyp, auf = MIMIK.get(mimik, MIMIK['neutral'])
    if mund:
        mtyp = mund
    # Augen
    bl = 1.0
    if blinzeln:
        ph = (t + (hash(F.name) % 97) / 31.0) % 3.9
        bl = 0.12 if ph < 0.11 else 1.0
    ey = -1.0
    for side in (-1, 1):
        ex = fx + side * 5.3
        if auf > 1.1:
            ellipse(c, ex, ey, 2.4, 2.5 * min(1.0, bl * 1.1), '#ffffff')
        ellipse(c, ex + blick[0] * 0.7, ey + blick[1] * 0.6, 1.6 if auf > 1.1 else 1.75, 2.2 * auf * bl if auf <= 1.1 else 1.7 * bl, '#231a20')
    # Brauen
    ih, ah, hh = br
    for side in (-1, 1):
        ex = fx + side * 5.3; by = -6.5 - hh * 1.1
        x_in, x_out = ex - side * 2.6, ex + side * 3.2
        c.drawLine(x_in, by - ih * 1.1, x_out, by - ah * 1.1, P(dunkler(F.haare, 0.1), stroke=1.7))
    # Nase
    c.drawArc(skia.Rect.MakeLTRB(fx + d * 0.6 - 1.6, 1.2, fx + d * 0.6 + 2.2, 5.6), 20, 140, False, P(dunkler(F.haut, 0.28), stroke=1.3))
    # Mund
    mx, my = fx + d * 0.4, 10.0
    sp = (0.5 + 0.5 * sin(t * 23)) if sprechen else 0.0
    mcol = '#7a3238'
    if mtyp == 'linie':
        c.drawLine(mx - 3, my, mx + 3, my, P(mcol, stroke=1.5))
    elif mtyp == 'laecheln':
        c.drawArc(skia.Rect.MakeLTRB(mx - 4.2, my - 3.2, mx + 4.2, my + 2.2), 15, 150, False, P(mcol, stroke=1.6))
    elif mtyp == 'grinsen':
        c.drawArc(skia.Rect.MakeLTRB(mx - 4.6, my - 3.8, mx + 4.6, my + 2.4), 5, 170, False, P(mcol, stroke=1.7))
        c.drawLine(mx + 4.2, my - 1.4, mx + 5.4, my - 2.6, P(mcol, stroke=1.4))
    elif mtyp == 'lachen':
        p = path([(mx - 4.8, my - 1.6), (mx + 4.8, my - 1.6), (mx + 4.4, my + 4.8, mx, my + 5), (mx - 4.4, my + 4.8, mx - 4.8, my - 1.6)])
        fill(c, p, '#5a1f28'); c.drawRect(skia.Rect.MakeLTRB(mx - 4, my - 1.6, mx + 4, my + 0.4), P('#ffffff'))
    elif mtyp == 'oh':
        ellipse(c, mx, my + 0.8, 2.1 + sp * 0.4, 2.8 + sp, '#5a1f28')
    elif mtyp == 'zu':
        c.drawArc(skia.Rect.MakeLTRB(mx - 3.8, my - 0.2, mx + 3.8, my + 4.8), 200, 140, False, P(mcol, stroke=1.6))
    elif mtyp == 'schief':
        c.drawLine(mx - 3.4, my + 0.6, mx + 3.4, my - 1.2, P(mcol, stroke=1.6))
    # Bart
    if F.bart == 'voll':
        b = path([(-12.5 + fx * 0.25, 2), (-11, 14, -2, 19.5), (fx * 0.25, 20), (2, 19.5), (11, 14, 12.5 + fx * 0.25, 2),
                  (9, 6), (mx + 5, my + 3.4, mx, my + 3.6), (mx - 5, my + 3.4, -9, 6)])
        fill(c, b, F.haare); c.drawLine(mx - 4, my - 2.6, mx + 4, my - 2.6, P(F.haare, stroke=2.4))
    elif F.bart == 'stoppel':
        fill(c, path([(-12 + fx * 0.25, 4), (-10, 15, 0, 17.5), (10, 15, 12 + fx * 0.25, 4), (8, 8), (0, 13), (-8, 8)]), F.haare, 0.25)
    # Brille
    if F.brille:
        for side in (-1, 1):
            c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(fx + side * 5.3 - 4, -4.5, 8, 6.4), 2.4, 2.4), P('#2a2226', stroke=1.2))
        c.drawLine(fx - 1.3, -1.8, fx + 1.3, -1.8, P('#2a2226', stroke=1.1))
    # Haare vorn
    if F.frisur in ('kurz', 'dutt', 'zopf', 'lang', 'bob'):
        cap = path([(-13.6, 0), (-15, -14, -5, -19.5), (2, -20), (14, -19, 14.2, -4), (13.6, 1), (11, -8, fx + 2, -11.5), (fx - 4, -13, -9, -9), (-11.5, -6, -13.6, 0)])
        schattiert(c, cap, hcol, 5, 0.18)
    if F.frisur == 'kurz' and F.alter > 45:
        fill(c, path([(-13.5, -2), (-14, -12, -8, -15), (-11, -8), (-11.6, -1)]), heller(F.haare, 0.15), 0.8)
    if F.frisur == 'dutt':
        ellipse(c, -d * 3, -22.5, 7.2, 6.4, hcol); ellipse(c, -d * 1.5, -24, 3, 2, heller(hcol, 0.2), 0.6)
    if F.frisur == 'zopf':
        fill(c, path([(-d * 10, -6), (-d * 18, 4, -d * 16, 26), (-d * 11, 24), (-d * 13, 6, -d * 7, -6)]), hcol)
    if F.frisur == 'bob':
        fill(c, path([(-13.6, -4), (-16.5, 4, -15, 12), (-10.5, 12), (-12, 4, -12, -4)]), hcol)
        fill(c, path([(13.6, -4), (16.5, 4, 15, 12), (10.5, 12), (12, 4, 12, -4)]), hd)
    if F.frisur == 'lang':
        fill(c, path([(-13.6, -4), (-17, 10, -16, 34), (-11, 34), (-12, 10, -12, -4)]), hcol)
        fill(c, path([(13.6, -4), (17, 10, 16, 34), (11, 34), (12, 10, 12, -4)]), hd)
    if F.frisur == 'locken':
        for (ax, ay, r) in ((-9, -15, 7), (-2, -18, 7.5), (6, -17, 7), (12, -11, 6), (-13, -9, 6)):
            ellipse(c, ax, ay, r, r, hcol)
    if F.frisur == 'glatze':
        fill(c, path([(-13, 2), (-14, -6, -11, -8), (-10.5, 2)]), F.haare, 0.9); fill(c, path([(13, 2), (14, -6, 11, -8), (10.5, 2)]), F.haare, 0.9)


# ---------------------------------------------------------------- Kamera
def kamera(c, s, von, bis, ease=True):
    """Ruhige Fahrt: (cx, cy, zoom) am Anfang der Einstellung -> am Ende. Gibt den aktuellen Zoom zurück."""
    k = s.k if not ease else (0.15 * s.k + 0.85 * (s.k * s.k * (3 - 2 * s.k)))
    cx, cy, z = (lerp(von[i], bis[i], k) for i in range(3))
    c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy)
    return z


def welt(c, s, von, bis, raum, vorn=None, unschaerfe=0.0, licht=None):
    """raum(c) = Hintergrund (wird bei unschaerfe > 0 weichgezeichnet), vorn(c) = Figuren/Gegenstände (scharf)."""
    c.save()
    z = kamera(c, s, von, bis)
    if unschaerfe > 0:
        sig = unschaerfe * z
        pnt = skia.Paint(); pnt.setImageFilter(skia.ImageFilters.Blur(sig, sig))
        c.saveLayer(None, pnt); raum(c); c.restore()
    else:
        raum(c)
    if vorn:
        vorn(c)
    c.restore()
    if licht:
        licht(c)
    return z


def vignette(c, a=0.42):
    c.drawRect(skia.Rect.MakeWH(W, H), rad(W / 2, H * 0.52, H * 0.78, [C('#000000', 0.0), C('#000000', 0.0), C('#0b0710', a)], [0.0, 0.55, 1.0]))


def kopfschleier(c, col='#120c16', a=0.78):
    c.drawRect(skia.Rect.MakeWH(W, 360), lin(0, 120, 0, 360, [C(col, a), C(col, 0.0)]))


# ---------------------------------------------------------------- Räume
def flur(c, t, lampe=1.0, schublade=0.0, kalender_blatt='DEZ', abend=True, freund=False):
    """Flur am Abend: dunkelblaue Wand, Holzboden, Kommode mit Schublade (0..1 offen), Wandlampe, Kalender, Bild, Pflanze.
    Kommode steht bei x 540 (Breite 560), Oberkante y 1150. Boden ab y 1330."""
    wall, wall_d = ('#29455a', '#1d3343') if abend else ('#5d8aa0', '#4a7286')
    c.drawRect(skia.Rect.MakeLTRB(-900, -600, 2000, 1330), P(wall))
    # Lichtkegel der Lampe
    c.drawRect(skia.Rect.MakeLTRB(-900, -600, 2000, 1330), rad(300, 560, 900 * (0.6 + 0.4 * lampe), [C('#ffc979', 0.55 * lampe), C('#ffc979', 0.16 * lampe), C('#ffc979', 0.0)], [0, 0.45, 1]))
    # Sockelleiste + Boden
    c.drawRect(skia.Rect.MakeLTRB(-900, 1300, 2000, 1336), P('#e9dfcc'))
    c.drawRect(skia.Rect.MakeLTRB(-900, 1336, 2000, 2600), P('#7a4a2c'))
    for i in range(-12, 30):
        x0 = i * 120
        c.drawLine(x0, 1336, x0 + (x0 - 540) * 1.6, 2600, P('#6a3f25', stroke=3))
    c.drawRect(skia.Rect.MakeLTRB(-900, 1336, 2000, 2600), lin(0, 1336, 0, 1700, [C('#000000', 0.25), C('#000000', 0.0)]))
    c.drawRect(skia.Rect.MakeLTRB(-900, 1336, 2000, 2600), rad(330, 1500, 700, [C('#ffc979', 0.22 * lampe), C('#ffc979', 0.0)]))
    # Bild an der Wand
    rrect(c, 640, 380, 300, 230, 6, P('#d9c6a3')); rrect(c, 656, 396, 268, 198, 3, P('#2f6b5c'))
    c.drawPath(path([(656, 594), (740, 470), (800, 540), (860, 450), (924, 594)]), P('#e4a54a'))
    ellipse(c, 870, 440, 18, 18, '#f6e2b0')
    # Kalender
    kalender(c, 1010, 520, 0.95, kalender_blatt)
    # Wandlampe
    c.drawRect(skia.Rect.MakeXYWH(282, 470, 36, 14), P('#c79a4a'))
    c.drawPath(path([(250, 560), (350, 560), (330, 480), (270, 480)]), P('#f3d9a0'))
    c.drawOval(skia.Rect.MakeLTRB(240, 520, 360, 640), P('#ffe2a6', 0.5 * lampe, blur=30))
    # Pflanze
    c.drawPath(path([(-60, 1330), (60, 1330), (45, 1190), (-45, 1190)]), P('#b8603c'))
    for a, l in ((-40, 260), (-15, 330), (10, 300), (35, 250), (-60, 200), (55, 210)):
        x1, y1 = l * sin(radians(a)), 1190 - l * cos(radians(a))
        c.drawPath(path([(0, 1190), (x1 * 0.5 - 30, (1190 + y1) / 2, x1, y1), (x1 * 0.5 + 30, (1190 + y1) / 2, 0, 1190)]), P('#3f7d4f' if a % 20 else '#326b42'))
    # Kommode
    kommode(c, 540, 1150, schublade)


def kommode(c, cx, top, auf=0.0, inhalt=None):
    w, h = 560, 190
    x0 = cx - w / 2
    c.drawOval(skia.Rect.MakeLTRB(x0 - 10, top + h - 6, x0 + w + 10, top + h + 26), P(SCHATTEN, 0.35, blur=10))
    rrect(c, x0 - 14, top - 18, w + 28, 22, 6, P('#b77b4a'))
    c.drawRect(skia.Rect.MakeXYWH(x0, top, w, h), P('#a86d3f'))
    c.drawRect(skia.Rect.MakeXYWH(x0 + w * 0.72, top, w * 0.28, h), P('#94603a'))
    for i in range(2):
        yy = top + 14 + i * 88
        rrect(c, x0 + 16, yy, w - 32, 76, 4, P('#b8804e'))
        rrect(c, cx - 40, yy + 32, 80, 12, 6, P('#e3c48a'))
    # Beine
    c.drawRect(skia.Rect.MakeXYWH(x0 + 20, top + h, 18, 36), P('#6e4528')); c.drawRect(skia.Rect.MakeXYWH(x0 + w - 38, top + h, 18, 36), P('#6e4528'))
    if auf > 0:                                       # obere Schublade kommt nach vorn (unten heraus)
        d = 120 * auf
        yy = top + 14
        c.drawRect(skia.Rect.MakeLTRB(x0 + 16, yy + 76, x0 + w - 16, yy + 76 + d * 0.55), P('#7d5130'))     # Seitenwände sichtbar (Draufsicht)
        c.drawRect(skia.Rect.MakeLTRB(x0 + 30, yy + 76, x0 + w - 30, yy + 76 + d * 0.5), P('#3a2618'))
        if inhalt:
            c.save(); c.clipRect(skia.Rect.MakeLTRB(x0 + 30, yy + 76, x0 + w - 30, yy + 76 + d * 0.5)); inhalt(c, cx, yy + 76); c.restore()
        rrect(c, x0 + 8, yy + d * 0.55, w - 16, 80, 4, P('#c48b57'))
        rrect(c, cx - 40, yy + d * 0.55 + 34, 80, 12, 6, P('#e3c48a'))


def kalender(c, x, y, s, blatt='DEZ', jahr='2026', rot_tag=None):
    c.save(); c.translate(x, y); c.scale(s, s)
    c.drawRect(skia.Rect.MakeXYWH(-95, 6, 190, 240), P(SCHATTEN, 0.3, blur=8))
    c.drawRect(skia.Rect.MakeXYWH(-95, 0, 190, 240), P('#f6f1e6'))
    c.drawRect(skia.Rect.MakeXYWH(-95, 0, 190, 64), P('#d8452f'))
    text(c, blatt, 0, 50, font('cond', 50), P('#ffffff'), 'c', 3)
    text(c, jahr, 0, 92, font('mono', 20), P('#6b6560'), 'c', 3)
    for r in range(4):
        for k in range(6):
            n = r * 6 + k
            col = '#d8452f' if rot_tag is not None and n == rot_tag else '#9a948c'
            c.drawRect(skia.Rect.MakeXYWH(-80 + k * 27, 110 + r * 30, 20, 20), P(col, 0.85 if col != '#9a948c' else 0.35))
    c.drawCircle(0, -6, 7, P('#5b5048'))
    c.restore()


def laden(c, t, licht=1.0):
    """Kleiner Laden: warme Wand, Regale mit Waren (ohne Marken), Tresen mit Kasse. Tresen-Oberkante y 1180, x 140–1240."""
    c.drawRect(skia.Rect.MakeLTRB(-900, -600, 2200, 1400), P('#e9c98f'))
    c.drawRect(skia.Rect.MakeLTRB(-900, -600, 2200, 1400), rad(700, 300, 1100, [C('#fff1cf', 0.6 * licht), C('#fff1cf', 0.0)]))
    # Deckenleuchten
    for lx in (220, 760, 1300):
        c.drawRect(skia.Rect.MakeXYWH(lx - 70, -600, 6, 820), P('#4a3a2a', 0.0))
        c.drawPath(path([(lx - 70, 200), (lx + 70, 200), (lx + 40, 150), (lx - 40, 150)]), P('#2f4f45'))
        c.drawOval(skia.Rect.MakeLTRB(lx - 90, 170, lx + 90, 260), P('#fff3c9', 0.8 * licht, blur=26))
        c.drawLine(lx, -600, lx, 150, P('#2f4f45', stroke=4))
    # Regale
    cols = ['#d8452f', '#2f7a63', '#e8a93a', '#3d6ea8', '#b04a6a', '#f2e3c4', '#5c8f3d']
    for sx in (-120, 560):
        c.drawRect(skia.Rect.MakeXYWH(sx, 320, 620, 800), P('#2f5a4c'))
        for r in range(4):
            yy = 340 + r * 195
            c.drawRect(skia.Rect.MakeXYWH(sx + 10, yy + 168, 600, 14), P('#244639'))
            x = sx + 22; i = r * 3 + (sx > 0) * 5
            while x < sx + 590:
                bw = 46 + (i * 37) % 40; bh = 90 + (i * 53) % 70
                col = cols[i % len(cols)]
                if (i % 5) == 2:
                    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, yy + 168 - bh, bw * 0.8, bh), bw * 0.3, bw * 0.3), P(col))
                else:
                    c.drawRect(skia.Rect.MakeXYWH(x, yy + 168 - bh, bw, bh), P(col))
                    c.drawRect(skia.Rect.MakeXYWH(x + bw * 0.15, yy + 168 - bh * 0.7, bw * 0.7, bh * 0.25), P('#ffffff', 0.55))
                x += bw + 8; i += 1
    c.drawRect(skia.Rect.MakeLTRB(-900, 1330, 2200, 2600), P('#5b4a3e'))
    for i in range(0, 30):
        c.drawLine(-900, 1330 + i * 70, 2200, 1330 + i * 70, P('#4d3e33', stroke=2))


def tresen(c, t, kasse_auf=0.0, anzeige='', piep=0.0):
    """Tresen im Vordergrund (vor dem Kassierer zeichnen)."""
    c.drawRect(skia.Rect.MakeLTRB(-900, 1180, 2200, 1222), P('#cfa36a'))
    c.drawRect(skia.Rect.MakeLTRB(-900, 1222, 2200, 2600), P('#8b5a36'))
    for i in range(-6, 16):
        c.drawLine(i * 160, 1222, i * 160, 2600, P('#7a4d2d', stroke=4))
    # Kasse
    kx, ky = 760, 1180
    c.drawRect(skia.Rect.MakeXYWH(kx - 150, ky - 60 + kasse_auf * 0, 300, 60), P('#2e3438'))
    if kasse_auf > 0:
        c.drawRect(skia.Rect.MakeXYWH(kx - 140, ky - 12, 280, 40 * kasse_auf), P('#1d2124'))
        for i in range(5):
            c.drawRect(skia.Rect.MakeXYWH(kx - 130 + i * 54, ky - 8, 46, 30 * kasse_auf), P('#3c8a5e' if i < 3 else '#c9b26a'))
    c.drawPath(path([(kx - 120, ky - 60), (kx + 120, ky - 60), (kx + 100, ky - 200), (kx - 100, ky - 200)]), P('#3a4247'))
    rrect(c, kx - 86, ky - 186, 172, 70, 6, P('#1a2a22'))
    if anzeige:
        text(c, anzeige, kx, ky - 136, font('mono', 34), P('#7cf0a8'), 'c', 2)
    if piep > 0:
        c.drawCircle(kx + 110, ky - 220, 14, P('#ff5a4a', piep))


# ---------------------------------------------------------------- Gegenstände
def gutschein(c, x, y, s=1.0, rot=0.0, jahr='03/2023', klein='gültig 1 Jahr', stempel=0.0, rotzeile=0.0, glanz=0.0):
    """Geschenkgutschein (Breite 360·s, Höhe 220·s), Mitte bei (x, y)."""
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-176, -100, 360, 220), 14, 14), P(SCHATTEN, 0.35, blur=10))
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-180, -110, 360, 220), 14, 14), P('#f8efdc'))
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-180, -110, 120, 220), 14, 14), P('#c8372d'))
    c.drawRect(skia.Rect.MakeXYWH(-80, -110, 20, 220), P('#c8372d'))
    c.drawRect(skia.Rect.MakeXYWH(-128, -110, 14, 220), P('#f2c14e'))
    c.drawRect(skia.Rect.MakeXYWH(-180, -8, 120, 14), P('#f2c14e'))
    text(c, 'GUTSCHEIN', 60, -50, font('cond', 50), P('#2a1c1c'), 'c', 3)
    text(c, '50 €', 60, 16, font('black', 64), P('#c8372d'), 'c')
    text(c, 'gekauft ' + jahr, 60, 54, font('mono', 18), P('#5a4a40'), 'c', 0.5)
    if rotzeile > 0:
        c.drawRect(skia.Rect.MakeXYWH(-30, 64, 180, 26), P('#ff5a4a', 0.28 * rotzeile))
    text(c, klein, 60, 84, font('mono', 18), P(mix('#5a4a40', '#d0302a', rotzeile)), 'c', 0.5)
    if glanz > 0:
        c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-180, -110, 360, 220), 14, 14), doAntiAlias=True)
        gx = lerp(-300, 300, glanz)
        c.drawPath(path([(gx - 40, -120), (gx + 20, -120), (gx - 40, 130), (gx - 100, 130)]), P('#ffffff', 0.35))
        c.restore()
    if stempel > 0:
        k = eo3(stempel); sc = lerp(1.8, 1.0, k)
        c.save(); c.translate(56, 70); c.rotate(-10); c.scale(sc, sc)
        rrect(c, -118, -30, 236, 60, 8, P('#d0302a', k, stroke=6))
        text(c, 'UNWIRKSAM', 0, 18, font('cond', 50), P('#d0302a', k), 'c', 3)
        c.restore()
    c.restore()


def hand_gross(c, x, y, s, rot, haut, aermel, daumen=True, hinten=False):
    """Große Hand von unten ins Bild (für Detail-Einstellungen): Handfläche bei (x, y), Arm nach unten rot Grad gekippt."""
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.drawRect(skia.Rect.MakeLTRB(-62, 70, 62, 900), P(aermel))
    c.drawRect(skia.Rect.MakeLTRB(26, 70, 62, 900), P(dunkler(aermel, 0.2)))
    c.drawRect(skia.Rect.MakeLTRB(-48, 30, 48, 90), P(dunkler(haut, 0.06)))
    if not hinten:
        palm = path([(-52, 40), (-58, -10, -40, -40), (40, -40), (58, -10, 52, 40)])
        fill(c, palm, haut)
        for i in range(4):
            fx = -36 + i * 24
            c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(fx - 10, -86 + abs(i - 1.5) * 8, 21, 70), 10, 10), P(haut if i < 3 else dunkler(haut, 0.06)))
        if daumen:
            c.drawPath(path([(-50, 20), (-92, -6, -96, -40), (-80, -52), (-64, -44, -40, -10)]), P(dunkler(haut, 0.05)))
    else:
        fill(c, path([(-52, 40), (-56, 0, -40, -10), (40, -10), (56, 0, 52, 40)]), haut)
    c.restore()


def daumen_vorn(c, x, y, s, rot, haut):
    """Daumen, der von vorn über einen gehaltenen Gegenstand greift."""
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-16, -60, 34, 84), 17, 17), P(haut))
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(-10, -56, 20, 22), 8, 8), P(heller(haut, 0.25), 0.8))
    c.restore()


def kassenbon(c, x, y, s=1.0, rot=0.0, kreis=0.0, zeilen=None):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    w, h = 300, 520
    c.drawRect(skia.Rect.MakeXYWH(-w / 2 + 6, -h / 2 + 10, w, h), P(SCHATTEN, 0.3, blur=10))
    p = skia.Path(); p.moveTo(-w / 2, -h / 2)
    for i in range(16):
        p.lineTo(-w / 2 + (i + 0.5) * w / 16, -h / 2 + 8); p.lineTo(-w / 2 + (i + 1) * w / 16, -h / 2)
    p.lineTo(w / 2, h / 2); p.lineTo(-w / 2, h / 2); p.close()
    c.drawPath(p, P('#fbf8f1'))
    text(c, 'KASSENBON', 0, -h / 2 + 64, font('mono', 26), P('#3a3532'), 'c', 3)
    zeilen = zeilen or [('Geschenkgutschein', '50,00'), ('', ''), ('SUMME', '50,00')]
    yy = -h / 2 + 130
    for a_, b_ in zeilen:
        text(c, a_, -w / 2 + 24, yy, font('monom', 20), P('#4a4542'), 'l'); text(c, b_, w / 2 - 24, yy, font('monom', 20), P('#4a4542'), 'r'); yy += 40
    text(c, '14.03.2023', 0, h / 2 - 120, font('mono', 40), P('#2a2522'), 'c', 1)
    if kreis > 0:
        r = skia.Rect.MakeXYWH(-130, h / 2 - 172, 260, 76)
        c.drawArc(r, -100, 370 * eo3(kreis), False, P('#d0302a', stroke=7))
    c.restore()


def handy(c, x, y, s=1.0, rot=0.0, inhalt=None):
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s)
    rrect(c, -62, -120, 124, 240, 18, P('#1c1f24'))
    rrect(c, -55, -110, 110, 220, 12, P('#e9eef2'))
    if inhalt:
        c.save(); c.clipRect(skia.Rect.MakeXYWH(-55, -110, 110, 220)); inhalt(c); c.restore()
    c.restore()


# ---------------------------------------------------------------- Text über dem Bild
def zahl(c, s, x, y, size, k=1.0, col='#ffffff', box=None, rot=0.0, align='c'):
    """Große Zahl/Aussage über dem Bild: schwarze Kondensschrift mit Schatten, optional auf farbigem Balken. k = Einblendung 0..1."""
    if k <= 0:
        return
    f = font('cond', size); w = f.measureText(s); a = eo3(clamp(k * 1.6)); sc = lerp(0.9, 1.0, back(clamp(k), 1.4))
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc)
    x0 = -w / 2 if align == 'c' else 0
    if box:
        rrect(c, x0 - size * 0.18, -size * 0.80, w + size * 0.36, size * 0.98, size * 0.08, P(box, a))
    else:
        c.drawString(s, x0 + 4, 6, f, P('#000000', 0.45 * a, blur=10))
    c.drawString(s, x0, 0, f, P(col, a))
    c.restore()
    import studio as _S
    _S._reg('zahl', s, x - w / 2 * sc, y - size * 0.8, x + w / 2 * sc, y + size * 0.2)
