"""FAKTENFABRIK – Look „STUDIO“: Objekte (Props) für die 3D-Bühne.

Jede Funktion gibt eine Liste von Flächen zurück, gebaut um den Ursprung (0, 0, 0), stehend auf y = 0.
Hinstellen:   st.add(PR.setze(PR.eimer(), x=-120, z=40))
Eigene Objekte: aus box(), prism(), frustum(), sphere() bauen (siehe studio.py) – Vorbild sind die Funktionen hier.

Aufkleber (Schrift/Zeichnung auf einer Fläche) = decal: (Ursprung, U, V, zeichenfunktion). Die Zeichenfunktion bekommt
ein Canvas, auf dem 1 Einheit = 1 Welt-Einheit ist; (0, 0) ist die linke obere Ecke der Fläche.
    oben(x0, z0, y, fn)     Oberseite: u nach rechts (+x), v nach vorn (+z)
    vorn(x0, y1, z, fn)     Vorderseite (+z): u nach rechts, v nach unten
    seite(x, y1, z1, fn)    rechte Seite (+x): u nach hinten, v nach unten
"""
from math import sin, cos, pi, radians

import numpy as np
import skia

from studio import (ACC, ACC_D, ACC_L, AMBER, GOLD, GOLD_D, GREEN, HOLZ, HOLZ_D, INK, MUTE, OBJ, OBJ_CREAM, OBJ_DARK, OBJ_GREY, OBJ_GREY_D, PETROL,
                    PETROL_D, WHITE, C, P, back, box, circle, clamp, eo3, face, font, frustum, lerp, lin, pr, prism, rad, relayer, rot, rrect, rrpoly,
                    sphere, text, tw, xf)


def oben(x0, z0, y, fn):
    return (np.array([x0, y + 0.3, z0], float), np.array([1.0, 0, 0]), np.array([0, 0, 1.0]), fn)


def vorn(x0, y1, z, fn):
    return (np.array([x0, y1, z + 0.3], float), np.array([1.0, 0, 0]), np.array([0, -1.0, 0]), fn)


def seite(x, y1, z1, fn):
    return (np.array([x + 0.3, y1, z1], float), np.array([0, 0, -1.0]), np.array([0, -1.0, 0]), fn)


def setze(F, x=0.0, z=0.0, y=0.0, ry=0.0, rx=0.0, rz=0.0, scale=1.0):
    """Objekt verschieben und drehen (Grad). ry = um die Hochachse, rx = zum Betrachter kippen."""
    R = rot(rx, ry, rz, scale) if (rx or ry or rz or scale != 1.0) else None
    return xf(F, R, (x, y, z))


# ---------------------------------------------------------------- Karte / Gutschein
KW, KD = 372, 236


def gutschein_decal(titel='GUTSCHEIN', betrag='50 €', zeile=None, durch=0.0, band=ACC):
    """Aufdruck für karte(): Geschenkband + Schleife, Titel, Betrag. zeile = kleine Zeile unten (z. B. 'GÜLTIG: 1 JAHR'), durch 0..1 streicht sie durch."""
    def fn(c):
        c.drawRect(skia.Rect.MakeWH(KW, KD), lin(0, 0, KW, KD, [C(WHITE, 0.0), C('#5C6F7A', 0.10)]))
        c.drawRect(skia.Rect.MakeXYWH(46, 0, 40, KD), P(band)); c.drawRect(skia.Rect.MakeXYWH(46, 0, 7, KD), P('#000000', 0.10))
        for sx in (-1, 1):
            c.save(); c.translate(66, 112 if not zeile else 96); c.scale(sx, 1)
            pth = skia.Path(); pth.moveTo(0, 0); pth.cubicTo(18, -34, 62, -40, 58, -6); pth.cubicTo(56, 14, 22, 10, 0, 0); pth.close()
            c.drawPath(pth, P(ACC_D)); c.restore()
        rrect(c, 52, 98 if not zeile else 82, 28, 28, 7, P('#A82E14'))
        if zeile:
            text(c, titel, 132, 62, font('black', 31), P(INK), 'l', 2.5)
            text(c, betrag, 128, 150, font('black', 92), P(INK), 'l', -2)
            f = font('mono', 25); wz = tw(zeile, f, 1.5)
            rrect(c, 124, 172, wz + 24, 44, 8, P('#EEF1F3')); text(c, zeile, 136, 203, f, P(INK), 'l', 1.5)
            if durch > 0:
                c.drawLine(118, 194, 118 + (wz + 36) * clamp(durch), 194, P(ACC, 1.0, stroke=9))
        else:
            text(c, titel, 132, 84, font('black', 35), P(INK), 'l', 2.5)
            text(c, betrag, 128, 190, font('black', 106), P(INK), 'l', -2)
    return fn


def karte(decal=None, w=KW, d=KD, th=9, col=OBJ, r=20, layer=6):
    """Flache Karte (Gutschein, Ticket, Preisschild …), liegend um den Ursprung. decal = Zeichenfunktion für die Oberseite (w × d Einheiten)."""
    dec = oben(-w / 2, -d / 2, th, decal) if decal else None
    return prism(rrpoly(w, d, r), 0, th, col, layer=layer, decal=dec)


# ---------------------------------------------------------------- Mülleimer mit Klappdeckel
BH, BR0, BR1, BRL = 236, 100, 126, 136


def eimer(d=0.0, offen=0.0, col=OBJ_GREY, col_rille=OBJ_GREY_D):
    """Mülleimer. d = wie weit er in die Plattform gefahren ist (0 … BH + 30), offen = Deckelwinkel in Grad (0 zu, 92 ganz auf)."""
    top = BH - d; F = []
    F += frustum(0, 0, BR0, BR1, -d, top, col, 56, layer=2, alt=(4, col_rille), clip=True)
    F += frustum(0, 0, BR1 + 6, BR1 + 6, top - 18, top, '#F1F3F5', 56, layer=3, clip=True)
    if top > 1:
        r = BR1 - 8
        def inner(c):
            c.drawRect(skia.Rect.MakeWH(2 * r, 2 * r), lin(0, 0, 0, 2 * r, [C('#35424A'), C('#141C20'), C('#0B1013')], [0, 0.55, 1]))
        F += prism(circle(0, 0, r, 56), top + 0.3, top + 0.4, '#10181C', layer=4, sides=False, flat=True, decal=oben(-r, -r, top + 0.2, inner))
    if offen <= 0.01:
        F += frustum(0, 0, BRL, BRL, top, top + 12, '#E3E7EB', 56, layer=5, clip=True)
        F += frustum(0, 0, BRL - 22, BRL - 40, top + 12, top + 22, '#E3E7EB', 56, layer=5, top_col='#F6F8F9', clip=True)
    else:
        def under(c):
            c.drawCircle(BRL, BRL, BRL - 15, P('#C3CAD1')); c.drawCircle(BRL, BRL, BRL - 15, P('#9AA4AD', 0.6, stroke=3)); c.drawCircle(BRL, BRL, BRL - 52, P('#D2D8DD'))
        lid = frustum(0, BRL, BRL, BRL, 0, 12, '#E3E7EB', 56, layer=5, bottom='#DCE1E5') + frustum(0, BRL, BRL - 22, BRL - 40, 12, 22, '#E3E7EB', 56, layer=5, top_col='#F6F8F9')
        for fc in lid:
            if fc['n'][1] < -0.5:
                fc['decal'] = (np.array([-BRL, -0.3, 0.0]), np.array([1.0, 0, 0]), np.array([0, 0, 1.0]), under)
        from studio import Rx
        F += xf(lid, Rx(radians(-offen)), (0, top, -BRL))
    return F


EIMER_DECKEL_Y = BH + 22        # Höhe, auf der etwas auf dem geschlossenen Deckel liegt


# ---------------------------------------------------------------- Blöcke, Balken, Zeitstrahl
def block(x0, x1, z0, z1, h, col=OBJ_CREAM, txt=None, txt_col=INK, size=66, schrift='cond', layer=2, y0=0.0):
    """Quader mit optionaler Schrift auf der Oberseite (Jahresblock, Balken, Sockel). h = Höhe (wächst mit rise())."""
    h = max(1.0, h); dec = None
    if txt:
        w, d = x1 - x0, z1 - z0
        def fn(c):
            text(c, txt, w / 2, d / 2 + size * 0.36, font(schrift, size), P(txt_col, 0.92 if txt_col == INK else 1.0), 'c', 1.5)
        dec = oben(x0, z0, y0 + h, fn)
    return box(x0, x1, z0, z1, y0, y0 + h, col, layer=layer, decal=dec)


def streifen(x0, x1, z0, z1, y, dicke=8, col=ACC, texte=(), txt_col=WHITE, size=66):
    """Farbiger Streifen, der über Blöcke wächst. texte = [(x_mitte, 'text'), …] in Welt-x."""
    def fn(c):
        for xm, s in texte:
            text(c, s, xm - x0, (z1 - z0) / 2 + size * 0.36, font('cond', size), P(txt_col), 'c', 1.5)
    return box(x0, max(x0 + 2, x1), z0, z1, y, y + dicke, col, layer=3, decal=oben(x0, z0, y + dicke, fn))


def nadel(col=WHITE, h=64, r=23):
    """Markier-Nadel: Kugel auf dünnem Stab (steht mit dem Stabfuß auf y = 0)."""
    return relayer(frustum(0, 0, 3.2, 3.2, 0, h, '#C9D0D6', 10), 7) + relayer(sphere(0, h + r * 0.7, 0, r, col, 18, 9), 7)


def fahne(h=172, k=1.0, col='#F25A3F'):
    """Zielfahne: Stab der Höhe h, Wimpel klappt mit k 0..1 aus (zeigt nach links)."""
    F = frustum(0, 0, 5.5, 5.5, 0, h, OBJ_CREAM, 14, layer=5)
    if k > 0 and h > 90:
        F.append(face([[0, h - 4, 0], [0, h - 84, 0], [-150 * k, h - 44, 0]], [0, 0, 1.0], col, 5, None, True))
    return F


# ---------------------------------------------------------------- Tischkalender, Tafel, Paket, Münzen
def kalender(tag='31', monat='DEZ', w=190, h=210, d=54, col=OBJ, k=1.0):
    """Abreißkalender-Block, steht aufrecht und zeigt nach vorn: farbiger Kopf mit Monat, große Tageszahl.
    k 0..1 = wie weit er aus der Plattform gefahren ist (mit rise()/sink())."""
    hh = max(1.0, h * clamp(k, 0, 1.3))
    def fn(c):
        c.drawRect(skia.Rect.MakeWH(w, 62), P(ACC))
        for x in (w * 0.28, w * 0.72):
            c.drawCircle(x, 20, 8, P('#7A1E0C'))
        text(c, monat, w / 2, 52, font('cond', 40), P(WHITE), 'c', 3)
        text(c, tag, w / 2, h - 34, font('black', 118), P(INK), 'c', -2)
    F = box(-w / 2, w / 2, -d / 2, d / 2, 0, hh, col, layer=2)
    for fc in F:
        if fc['n'][2] > 0.9:
            fc['decal'] = vorn(-w / 2, hh, d / 2, fn)
    return F


def tafel(fn, w=420, h=300, d=18, fuss=46, col=OBJ, rahmen=OBJ_DARK):
    """Stehende Tafel, zeigt nach vorn. fn(c) zeichnet flach auf w × h Einheiten – für Tests, Diagramme, alles Flache."""
    F = box(-w / 2 - 10, w / 2 + 10, -d / 2, d / 2, fuss - 10, fuss + h + 10, rahmen, layer=2)
    F += box(-w / 2, w / 2, d / 2, d / 2 + 2, fuss, fuss + h, col, layer=3)
    for fc in F:
        if fc['layer'] == 3 and fc['n'][2] > 0.9:
            fc['decal'] = vorn(-w / 2, fuss + h, d / 2 + 2, fn)
    for sx in (-1, 1):
        F += box(sx * w * 0.32 - 9, sx * w * 0.32 + 9, -30, 30, 0, fuss - 10, rahmen, layer=2)
    return F


def paket(w=200, d=160, h=140, col='#D9B98A', label=None):
    """Karton/Packung. label = Zeichenfunktion für die Vorderseite (w × h)."""
    F = box(-w / 2, w / 2, -d / 2, d / 2, 0, h, col, layer=2)
    for fc in F:
        if label and fc['n'][2] > 0.9:
            fc['decal'] = vorn(-w / 2, h, d / 2, label)
        if fc['n'][1] > 0.9:
            fc['decal'] = oben(-w / 2, -d / 2, h, lambda c: c.drawRect(skia.Rect.MakeXYWH(w / 2 - 12, 0, 24, d), P('#B8935E', 0.8)))
    return F


def muenzen(n=5, r=46, dicke=13, col=GOLD, rand=GOLD_D):
    """Münzstapel aus n Münzen."""
    F = []
    for i in range(n):
        def top(c, r=r):
            c.drawCircle(r, r, r - 9, P(rand, 0.55, stroke=4))
        F += frustum(0, 0, r, r, i * dicke, (i + 1) * dicke - 2, rand, 28, layer=2, top_col=col)
        F[-1]['decal'] = oben(-r, -r, (i + 1) * dicke - 2, top)
    return F


# ---------------------------------------------------------------- Kommode mit Schublade
def schublade(k=1.0, karten=3, w=330, d=210, h=170, hoch=1.0):
    """Kleine Kommode; die Schublade fährt mit k 0..1 nach vorn heraus, darin liegen Gutscheine.
    hoch 0..1 = wie weit die Kommode aus der Plattform gefahren ist (mit rise()/sink())."""
    h0 = h; h = max(1.0, h0 * clamp(hoch, 0, 1.2)); out = 168 * clamp(k) if hoch >= 0.98 else 0.0; z1 = d / 2
    def slot(c):
        rrect(c, 22, 30, w - 44, h0 - 64, 8, P('#0D1E22'))
    F = box(-w / 2, w / 2, -d / 2, d / 2, 0, h, OBJ_GREY, layer=2)
    for fc in F:
        if fc['n'][2] > 0.9:
            fc['decal'] = vorn(-w / 2, h, z1, slot)
    x0, x1, y0, y1 = -w / 2 + 24, w / 2 - 24, 36, h0 - 36
    if hoch >= 0.98:
        D = []
        if out > 2:
            D += box(x0, x1, z1, z1 + out, y0, y0 + 8, '#C7CED5', layer=3)                                 # Boden
            D += box(x0, x0 + 9, z1, z1 + out, y0, y1 - 12, '#E9EDF0', layer=3) + box(x1 - 9, x1, z1, z1 + out, y0, y1 - 12, '#E9EDF0', layer=3)
            for i in range(karten):                                                                       # Gutscheine in der Schublade
                cw, cd = 150, 95; zc = z1 + out * (0.30 + 0.22 * i) - 10
                if zc < z1 + out - 30:
                    def mini(c, cw=cw, cd=cd):
                        c.drawRect(skia.Rect.MakeXYWH(18, 0, 16, cd), P(ACC)); text(c, '€', cw * 0.62, cd * 0.72, font('black', 58), P(INK), 'c')
                    kf = prism(rrpoly(cw, cd, 9), 0, 5, WHITE, layer=4, decal=oben(-cw / 2, -cd / 2, 5, mini))
                    D += xf(kf, rot(rx=34, ry=(-14, 9, -5)[i % 3]), ((-52, 30, 64)[i % 3] * 0.9, y0 + 34 + 5 * i, zc))
        D += box(x0 - 10, x1 + 10, z1 + out, z1 + out + 14, y0 - 12, y1, '#F4F6F7', layer=5)             # Blende (zu = bündig vor dem Fach)
        D += frustum(0, z1 + out + 22, 13, 13, (y0 + y1) / 2 - 5, (y0 + y1) / 2 + 8, PETROL, 16, layer=6)
        F += D
    return F


# ---------------------------------------------------------------- Aquarium, Fisch, Hebel, Uhr (Mythos oder Fakt? #4)
WASSER, WASSER_L, GLAS, SAND, FISCH, FISCH_L = '#63B9C9', '#A9DDE6', '#E8F3F5', '#E7D8B4', '#FF8C1A', '#FFB347'


def becken(w=400, d=200, h=230, wasser=0.84):
    """Aquarium (Glaskasten mit Wasser). Dinge IM Wasser mit st.add(..., layer=3) hinzufügen – sie liegen dann hinter der Wasserfläche.
    Innenraum: x von -w/2 bis w/2, z von -d/2 bis d/2, Wasser bis y = h * wasser."""
    x0, x1, z0, z1 = -w / 2, w / 2, -d / 2, d / 2; hw = h * wasser
    F = box(x0, x1, z0, z1, 0, 12, SAND, layer=2)                                                   # Sandboden
    F.append(face([[x0, 12, z0], [x1, 12, z0], [x1, hw, z0], [x0, hw, z0]], [0, 0, 1.0], '#3E9DB0', 2, None, True, 0.55))   # Rückwand (innen)
    F.append(face([[x0, 12, z0], [x0, 12, z1], [x0, hw, z1], [x0, hw, z0]], [1.0, 0, 0], '#3590A3', 2, None, True, 0.55))   # linke Wand (innen)
    F.append(face([[x0, 0, z1], [x1, 0, z1], [x1, hw, z1], [x0, hw, z1]], [0, 0, 1.0], WASSER, 4, None, True, 0.17))        # Wasser vorn
    F.append(face([[x1, 0, z1], [x1, 0, z0], [x1, hw, z0], [x1, hw, z1]], [1.0, 0, 0], '#4FA9BA', 4, None, True, 0.22))     # Wasser rechts
    F.append(face([[x0, hw, z0], [x1, hw, z0], [x1, hw, z1], [x0, hw, z1]], [0, 1.0, 0], WASSER_L, 4, None, True, 0.30))    # Wasseroberfläche
    for (a, b) in ((x0, z1), (x1, z1), (x1, z0)):                                                   # Glaskanten
        F += box(a - 3, a + 3, b - 3, b + 3, 0, h, GLAS, layer=5)
    for (xa, xb, za, zb) in ((x0, x1, z1 - 3, z1 + 3), (x1 - 3, x1 + 3, z0, z1), (x0, x1, z0 - 3, z0 + 3), (x0 - 3, x0 + 3, z0, z1)):
        F += box(xa, xb, za, zb, h - 6, h, GLAS, layer=5)
    return F


def ellipsoid(rx, ry, rz, col, n=22, m=12, layer=3):
    F = []
    for j in range(m):
        b0, b1 = -pi / 2 + pi * j / m, -pi / 2 + pi * (j + 1) / m
        for i in range(n):
            a0, a1 = 2 * pi * i / n, 2 * pi * (i + 1) / n
            def q(a, b): return [rx * cos(b) * cos(a), ry * sin(b), rz * cos(b) * sin(a)]
            am, bm = (a0 + a1) / 2, (b0 + b1) / 2
            nn = np.array([cos(bm) * cos(am) / rx, sin(bm) / ry, cos(bm) * sin(am) / rz]); nn /= np.linalg.norm(nn)
            F.append(face([q(a0, b0), q(a1, b0), q(a1, b1), q(a0, b1)], nn, col, layer))
    return F


def fisch(wedel=0.0, col=FISCH, col2=FISCH_L, s=1.0):
    """Goldfisch um den Ursprung, schaut nach +x. wedel -1..1 = Schwanzschlag. Drehen mit setze(..., ry=180) für die andere Richtung."""
    F = ellipsoid(62, 38, 27, col)
    a = radians(26 * wedel); ca, sa = cos(a), sin(a)
    def tp(x, y):                                                                                   # Schwanzflosse dreht um die Schwanzwurzel
        dx = x + 50; return [-50 + dx * ca, y, dx * sa]
    tail = [tp(-48, 0), tp(-118, 52), tp(-98, 0), tp(-118, -52)]
    for nz in (1.0, -1.0):
        F.append(face(tail, [sa * nz * -1 if False else 0, 0, nz], col2, 3))
    fin = [[-8, 34, 0], [-44, 66, 0], [-46, 30, 0]]                                                 # Rückenflosse
    for nz in (1.0, -1.0):
        F.append(face(fin, [0, 0, nz], col2, 3))
    for sz in (1, -1):                                                                              # Brustflossen und Augen
        F.append(face([[14, -12, sz * 24], [-18, -34, sz * 40], [-10, -8, sz * 26]], [0, -0.3, sz * 0.95], col2, 3))
        F += sphere(36, 10, sz * 21, 7.5, '#16242A', 10, 6, layer=3)
    return xf(F, np.eye(3) * s) if s != 1.0 else F


def hebel(k=0.0, col=ACC):
    """Hebel-Platte an einem Arm (zeigt nach -x, der Arm kommt von +x). k 0..1 = gedrückt."""
    dx = 14 * clamp(k)
    return box(dx, dx + 10, -38, 38, -38, 38, col, layer=3) + box(dx + 10, 70, -6, 6, -6, 6, OBJ_GREY_D, layer=3)


def rohr(h0, h1, r=22, col=OBJ_GREY):
    """Futterrohr (senkrechtes Rohr von Höhe h0 bis h1)."""
    return frustum(0, 0, r, r, h0, h1, col, 20, layer=5, bottom='#16242A')


def korn(r=7, col='#8A5A2B'):
    return sphere(0, 0, 0, r, col, 10, 6, layer=3)


def wand(w=10, d=120, h=150, col='#F7F4EC'):
    """Dünne Trennwand (für ein Mini-Labyrinth im Becken)."""
    return box(-w / 2, w / 2, -d / 2, d / 2, 0, max(1.0, h), col, layer=3)


def uhr(zeiger=0.0, sektor=1.0, r=96, d=22, col=OBJ, fuss=30, winkel=30.0, krone=False):
    """Stehende Uhr, zeigt nach vorn. zeiger = Stunden 0..12, sektor 0..1 blendet die markierte Stunde (12 bis 1 Uhr) ein.
    Stoppuhr: winkel=360, krone=True, zeiger=12 * anteil, sektor=anteil (die abgelaufene Zeit füllt das Zifferblatt)."""
    cy = fuss + r
    def zf(c):
        c.drawCircle(r, r, r - 7, P(WHITE)); c.drawCircle(r, r, r - 7, P(INK, 0.9, stroke=6))
        if sektor > 0:
            pth = skia.Path(); pth.moveTo(r, r); pth.arcTo(skia.Rect.MakeLTRB(16, 16, 2 * r - 16, 2 * r - 16), -90, min(359.9, winkel * clamp(sektor)), False); pth.close()
            c.drawPath(pth, P(ACC))
        for i in range(12):
            a = radians(i * 30 - 90); r0 = r - (24 if i % 3 == 0 else 18)
            c.drawLine(r + r0 * cos(a), r + r0 * sin(a), r + (r - 13) * cos(a), r + (r - 13) * sin(a), P(INK, 0.9, stroke=5 if i % 3 == 0 else 3))
        a = radians(zeiger * 30 - 90)
        c.drawLine(r, r, r + (r - 40) * cos(a), r + (r - 40) * sin(a), P(INK, 1.0, stroke=9)); c.drawCircle(r, r, 8, P(INK))
    pts = [(r * cos(2 * pi * i / 40), cy + r * sin(2 * pi * i / 40)) for i in range(40)]
    F = [face([[x, y, d / 2] for x, y in pts], [0, 0, 1.0], col, 3, vorn(-r, cy + r, d / 2, zf), True)]
    for i in range(40):                                                                             # Rand der Scheibe
        (xa, ya), (xb, yb) = pts[i], pts[(i + 1) % 40]; am = 2 * pi * (i + 0.5) / 40
        F.append(face([[xa, ya, -d / 2], [xb, yb, -d / 2], [xb, yb, d / 2], [xa, ya, d / 2]], [cos(am), sin(am), 0], OBJ_DARK, 2))
    F += box(-34, 34, -16, 16, 0, fuss + 8, OBJ_DARK, layer=2)
    if krone:                                                                                       # Drücker der Stoppuhr
        F += box(-15, 15, -9, 9, cy + r - 4, cy + r + 20, OBJ_DARK, layer=2) + box(-22, 22, -11, 11, cy + r + 20, cy + r + 30, OBJ_GREY_D, layer=2)
    return F


def lampe(top='#2C4047', h=14.0, r=40):
    """Flache runde Anzeige-Lampe auf der Plattform. top = Farbe der Leuchtfläche (dunkel = aus), h = Höhe (leuchtend etwas höher)."""
    return frustum(0, 0, r + 7, r + 7, 0, 7, OBJ_DARK, n=36) + frustum(0, 0, r, r - 3, 7, 7 + max(2.0, h), OBJ_GREY, n=36, top_col=top)


def schalter(k=0.0, an=True, w=260, d=150, h=30):
    """Kippschalter mit Aufdruck AUS | AN. k = 0: Hebel steht auf AN (rechts), k = 1: auf AUS (links). an: Kontroll-Lampe leuchtet."""
    def fn(c):
        rrect(c, w / 2 - 62, d / 2 - 19, 124, 38, 19, P('#0E1D22'))
        f = font('mono', 25)
        text(c, 'AUS', 34, d / 2 + 9, f, P(INK, 0.9), 'c', 1.5); text(c, 'AN', w - 34, d / 2 + 9, f, P(INK, 0.9), 'c', 1.5)
    F = prism(rrpoly(w, d, 22, 5), 0, h, OBJ, decal=oben(-w / 2, -d / 2, h, fn))
    hebel_ = frustum(0, 0, 14, 11, -4, 92, OBJ_GREY_D, n=20, layer=3) + sphere(0, 110, 0, 25, ACC, n=18, m=9, layer=3)
    F += xf(hebel_, rot(rz=lerp(-30.0, 30.0, clamp(k))), (0, h, 0))
    F += frustum(w / 2 - 30, -d / 2 + 28, 13, 12, h, h + 9, OBJ_DARK, n=18, top_col='#35D07F' if an else '#3A4A50')
    return F


# ================================================================ Look STUDIO 2 „Handlung“ (Film-Modus): Requisiten
# ---------------------------------------------------------------- Gutschein als Held (sieht in jeder Einstellung gleich aus)
def gutschein(jahr=0.0, stempel=0.0, betrag='50 €', klein='Gültig: 1 Jahr ab Kaufdatum', w=KW, d=KD, layer=6):
    """Weiße Karte mit Korallen-Band und Schleife, Betrag und Kleingedrucktem. Liegt flach um den Ursprung.
    jahr 0..1 = Jahresstempel „2023“ oben rechts (fällt auf seine Größe); stempel 0..1 = Abdruck „UNWIRKSAM“ über dem Kleingedruckten."""
    def fn(c):
        c.drawRect(skia.Rect.MakeWH(w, d), lin(0, 0, w, d, [C(WHITE, 0.0), C('#5C6F7A', 0.10)]))
        c.drawRect(skia.Rect.MakeXYWH(40, 0, 38, d), P(ACC)); c.drawRect(skia.Rect.MakeXYWH(40, 0, 7, d), P('#000000', 0.10))
        for sx in (-1, 1):
            c.save(); c.translate(59, 92); c.scale(sx, 1)
            pth = skia.Path(); pth.moveTo(0, 0); pth.cubicTo(18, -34, 62, -40, 58, -6); pth.cubicTo(56, 14, 22, 10, 0, 0); pth.close()
            c.drawPath(pth, P(ACC_D)); c.restore()
        rrect(c, 45, 78, 28, 28, 7, P('#A82E14'))
        text(c, 'GUTSCHEIN', 124, 52, font('black', 24), P(INK), 'l', 2.2)
        text(c, betrag, 120, 142, font('black', 90), P(INK), 'l', -2)
        c.drawLine(124, 162, w - 30, 162, P(INK, 0.16, stroke=1.5))
        if klein:
            text(c, klein, 124, 184, font('monom', 13.5), P(INK, 0.86), 'l', 0.4)
            for yy, ww in ((198, 0.92), (208, 0.64)):
                c.drawLine(124, yy, 124 + (w - 156) * ww, yy, P(INK, 0.22, stroke=2))
        if jahr > 0:
            k = clamp(jahr); sc = lerp(1.7, 1.0, eo3(k)); a = eo3(pr(k, 0, 0.5))
            c.save(); c.translate(w - 58, 44); c.rotate(-10); c.scale(sc, sc)
            rrect(c, -44, -21, 88, 42, 7, P(ACC, a, stroke=4)); text(c, '2023', 0, 13, font('cond', 36), P(ACC, a), 'c', 1.2)
            c.restore()
        if stempel > 0:
            k = clamp(stempel); a = eo3(pr(k, 0, 0.4))
            c.save(); c.translate(226, 188); c.rotate(-7)
            rrect(c, -112, -25, 224, 50, 8, P(WHITE, 0.84 * a)); rrect(c, -112, -25, 224, 50, 8, P(ACC, a, stroke=5))
            text(c, 'UNWIRKSAM', 0, 15, font('cond', 42), P(ACC, a), 'c', 2.5)
            c.restore()
    return karte(fn, w, d, layer=layer)


# ---------------------------------------------------------------- Kommode mit zwei Schubladen
def kommode(auf=0.0, auf2=0.0, karten=0, w=520, d=280, h=340):
    """Kommode (weiß, Holzplatte, dunkle Knöpfe). auf / auf2 = 0..1: obere / untere Schublade fährt nach vorn heraus.
    karten = Zahl der Gutscheine, die aufrecht in der oberen Schublade stehen (sichtbar, sobald sie weit genug heraus ist)."""
    z1 = d / 2; F = []
    for sx in (-1, 1):
        for sz in (-1, 1):
            cx_, cz_ = sx * (w / 2 - 36), sz * (d / 2 - 36); F += box(cx_ - 14, cx_ + 14, cz_ - 14, cz_ + 14, 0, 26, HOLZ_D, layer=1)
    def front(c):
        for yy in (30, 176):
            rrect(c, 24, yy, w - 48, 124, 8, P('#0D1E22'))
    B = box(-w / 2, w / 2, -d / 2, d / 2, 26, h, OBJ, layer=2)
    for fc in B:
        if fc['n'][2] > 0.9:
            fc['decal'] = vorn(-w / 2, h, z1, front)
    F += B + prism(rrpoly(w + 28, d + 28, 14), h, h + 16, HOLZ, layer=3)
    for n, (k, y_top) in enumerate(((auf2, h - 176), (auf, h - 30))):          # erst die untere, dann die obere Schublade (liegt davor)
        out = (d - 50) * clamp(k); x0, x1, y1, y0 = -w / 2 + 28, w / 2 - 28, y_top - 4, y_top - 120; L = 3 + 2 * n
        if out > 3:
            F += box(x0, x1, z1, z1 + out, y0, y0 + 8, '#C7CED5', layer=L)
            F += box(x0, x0 + 9, z1, z1 + out, y0, y1 - 16, '#E9EDF0', layer=L) + box(x1 - 9, x1, z1, z1 + out, y0, y1 - 16, '#E9EDF0', layer=L)
            if n == 1 and karten == 0 and out > 90:                                # ein paar Umschläge liegen drin
                za = max(z1 + 12, z1 + out - 170)
                F += box(x0 + 26, x0 + 200, za, z1 + out - 36, y0 + 8, y0 + 15, '#E9D9B6', layer=L)
                F += box(x1 - 210, x1 - 40, max(z1 + 12, z1 + out - 140), z1 + out - 26, y0 + 8, y0 + 13, '#9CC9CF', layer=L)
            if n == 1:
                for i in range(karten):
                    zc = z1 + out - 40 - i * 34
                    if zc > z1 + 16:
                        F += relayer(xf(gutschein(jahr=1.0), rot(rx=76, ry=(-7, 5, -3, 6, -5, 3)[i % 6], scale=0.56),
                                        ((-78, 62, -16, 96, -104, 30)[i % 6], y0 + 76, zc)), L)
        F += box(x0 - 12, x1 + 12, z1 + out, z1 + out + 16, y0 - 10, y1 + 6, '#FBFCFC', layer=L + 1)
        F += frustum(0, z1 + out + 26, 15, 13, (y0 + y1) / 2 - 8, (y0 + y1) / 2 + 8, INK, 18, layer=L + 2)
    return F


# ---------------------------------------------------------------- Silvesterrakete, Zündschnur, Funke, Rauch
def rakete(staender=True):
    """Silvesterrakete auf einem Holzstab; Höhe ca. 350. staender=False: ohne den kleinen Ständer (bleibt beim Start am Boden: raketenstaender())."""
    F = raketenstaender() if staender else []
    F += box(-4.5, 4.5, -4.5, 4.5, 16, 200, HOLZ, layer=2)
    for y0, y1, col in ((170, 206, OBJ), (206, 232, ACC), (232, 268, OBJ), (268, 290, ACC)):
        F += frustum(0, 0, 27, 27, y0, y1, col, n=24, layer=3, top=False)
    F += frustum(0, 0, 27, 2, 290, 352, ACC, n=24, layer=3)
    for a in (30, 150, 270):
        F += xf(box(-3, 3, 24, 50, 170, 214, ACC_D, layer=3), rot(ry=a))
    return F


def raketenstaender():
    return frustum(0, 0, 40, 46, 0, 16, OBJ_DARK, n=24, layer=2)


def knaeuel(r=34):
    """Schnur-Knäuel (rollt und legt die Schnur)."""
    return sphere(0, r, 0, r, '#E3CFA0', n=18, m=9, layer=3)


def bogen(cx, cz, r, a0, a1, n=14):
    """Punkte eines Kreisbogens auf dem Boden (Grad; 0° = +x, 90° = +z) – für die Kurven einer Schnur oder Bahn."""
    return [(cx + r * cos(radians(a0 + (a1 - a0) * i / n)), cz + r * sin(radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]


def _dash(paint, an, aus):
    paint.setPathEffect(skia.DashPathEffect.Make([an, aus], 0)); return paint


class Schnur:
    """Zündschnur, die auf dem Boden liegt:  s = Schnur([(x, z), …])
    s.ort(f)                      -> (x, z) beim Anteil f (0..1) der Länge
    s.male(st, von, bis, brand)   sichtbar von Anteil `von` bis `bis`; bis `brand` ist sie abgebrannt (nur noch Asche).
    Den Funken dazu:  x, z = s.ort(brand);  st.ueber(lambda c: PR.funke(c, *st.pt(x, 8, z), t))"""

    def __init__(s, pts, schritt=6.0):
        Q = [np.array(pts[0], float)]
        for a, b in zip(pts, pts[1:]):
            a, b = np.array(a, float), np.array(b, float); n = max(1, int(np.linalg.norm(b - a) / schritt))
            for i in range(1, n + 1):
                Q.append(a + (b - a) * i / n)
        s.P = np.array(Q); s.L = np.concatenate([[0.0], np.cumsum(np.linalg.norm(np.diff(s.P, axis=0), axis=1))]); s.len = float(s.L[-1])

    def ort(s, f):
        d = clamp(f) * s.len; i = int(min(len(s.L) - 2, max(0, np.searchsorted(s.L, d, 'right') - 1)))
        u = (d - s.L[i]) / max(1e-6, s.L[i + 1] - s.L[i]); q = s.P[i] + (s.P[i + 1] - s.P[i]) * u
        return float(q[0]), float(q[1])

    def _pfad(s, f0, f1):
        d0, d1 = clamp(f0) * s.len, clamp(f1) * s.len
        pts = [s.ort(f0)] + [(float(s.P[i][0]), float(s.P[i][1])) for i in range(len(s.L)) if d0 < s.L[i] < d1] + [s.ort(f1)]
        pth = skia.Path(); pth.moveTo(*pts[0])
        for q in pts[1:]:
            pth.lineTo(*q)
        return pth

    def male(s, st, von=0.0, bis=1.0, brand=0.0, dicke=13.0):
        def fn(c):
            if brand > von:
                c.drawPath(s._pfad(von, min(brand, bis)), _dash(P('#04090B', 0.80, stroke=dicke * 0.55), 6, 8))
            if bis > max(von, brand) + 1e-4:
                pth = s._pfad(max(von, brand), bis)
                c.save(); c.translate(5, 4); c.drawPath(pth, P('#020F12', 0.30, stroke=dicke + 4, blur=5)); c.restore()
                c.drawPath(pth, P('#E3CFA0', 1.0, stroke=dicke)); c.drawPath(pth, _dash(P('#B79A62', 1.0, stroke=dicke * 0.34), 7, 12))
        st.malen(fn)


def funke(c, x, y, t, r=1.0, stark=1.0):
    """Funke mit Glühen (Bildschirm-Koordinaten; flackert mit t)."""
    c.drawCircle(x, y, 84 * r, P('#FF9A3C', 0.22 * stark, blur=32 * r)); c.drawCircle(x, y, 34 * r, P('#FFC56B', 0.60 * stark, blur=12 * r))
    k = int(t * 24)
    for j in range(9):
        h = ((k * 7919 + j * 104729) % 1000) / 1000.0; a_ = 2 * pi * (j / 9 + h * 0.11); ln = (24 + 44 * h) * r * stark
        c.drawLine(x + cos(a_) * 10 * r, y + sin(a_) * 10 * r, x + cos(a_) * ln, y + sin(a_) * ln, P('#FFE2A8' if j % 3 else ACC_L, 0.95, stroke=4.5 * r))
    c.drawCircle(x, y, 10 * r, P(WHITE))


def rauch(c, x, y, k, r=1.0, col=WHITE):
    """Rauchwölkchen (Bildschirm-Koordinaten): k 0..1 – wächst, steigt und verblasst."""
    if 0 < k < 1:
        a = (1 - k) * 0.8
        for dx, dy, rr in ((-26, 8, 30), (0, -6, 38), (28, 6, 28), (10, -30, 24)):
            c.drawCircle(x + dx * r * (0.6 + 0.7 * k), y + dy * r - 60 * k * r, rr * r * (0.5 + 0.9 * k), P(col, a))


def stern(c, x, y, k, r=120.0, n=12, col=ACC_L, col2='#FFE2A8'):
    """Feuerwerks-Stern (Bildschirm-Koordinaten): k 0..1 – Strahlen fliegen nach außen und verblassen."""
    if 0 < k < 1:
        e = eo3(k); a = 1 - k ** 2
        for j in range(n):
            w_ = 2 * pi * j / n + 0.2
            c.drawLine(x + cos(w_) * r * (0.25 + 0.45 * e), y + sin(w_) * r * (0.25 + 0.45 * e), x + cos(w_) * r * e, y + sin(w_) * r * e + 14 * k * k,
                       P(col if j % 2 else col2, a, stroke=7))


# ---------------------------------------------------------------- Kalenderblatt, Fallblatt-Anzeige, Lupe, Stempel
def blatt(tag, monat, w=190, h=150, col=OBJ):
    """Abgerissenes Kalenderblatt (dünn, steht und zeigt nach vorn) – fliegt weg, wenn der Kalender umblättert."""
    def fn(c):
        c.drawRect(skia.Rect.MakeWH(w, 40), P(ACC)); text(c, monat, w / 2, 32, font('cond', 30), P(WHITE), 'c', 3)
        text(c, tag, w / 2, h - 22, font('black', 92), P(INK), 'c', -2)
    F = box(-w / 2, w / 2, -2, 2, 0, h, col, layer=4)
    for fc in F:
        if fc['n'][2] > 0.9:
            fc['decal'] = vorn(-w / 2, h, 2, fn)
    return F


def fallblatt(zeichen='156', oben_txt='NOCH', unten_txt='WOCHEN', n=3, klapp=0.0, akzent=False, zw=128, zh=176):
    """Fallblatt-Anzeige (wie am Bahnhof), steht aufrecht und zeigt nach vorn. zeichen = Text (rechtsbündig auf n Felder),
    klapp 0..1 = Blätter mitten im Umklappen (fürs Rattern), akzent = Zeichen in Koralle (Endstand)."""
    Wd = n * (zw + 14) + 46; Hh = zh + 150; dp = 84
    def fn(c):
        text(c, oben_txt, Wd / 2, 52, font('mono', 30), P(WHITE, 0.80), 'c', 8)
        s_ = str(zeichen).rjust(n)
        for i in range(n):
            x = 30 + i * (zw + 14); y = 74
            rrect(c, x, y, zw, zh, 12, P('#081619'))
            if s_[i] != ' ':
                c.save(); c.clipRect(skia.Rect.MakeXYWH(x, y, zw, zh))
                text(c, s_[i], x + zw / 2, y + zh * 0.81, font('cond', zh * 0.98), P(ACC_L if akzent else WHITE), 'c')
                if klapp > 0:
                    c.drawRect(skia.Rect.MakeXYWH(x, y, zw, zh / 2 * clamp(klapp)), P('#081619', 0.94))
                c.restore()
            c.drawLine(x, y + zh / 2, x + zw, y + zh / 2, P('#000000', 0.85, stroke=3, butt=True))
            for xx in (x + 9, x + zw - 9):
                c.drawCircle(xx, y + zh / 2, 5, P('#2C4047'))
        text(c, unten_txt, Wd / 2, 74 + zh + 50, font('mono', 30), P(WHITE, 0.80), 'c', 8)
    F = box(-Wd / 2, Wd / 2, -dp / 2, dp / 2, 24, 24 + Hh, '#1A4B55', layer=2)
    for fc in F:
        if fc['n'][2] > 0.9:
            fc['decal'] = vorn(-Wd / 2, 24 + Hh, dp / 2, fn)
    for sx in (-1, 1):
        F += box(sx * (Wd / 2 - 60) - 34, sx * (Wd / 2 - 60) + 34, -dp / 2 - 14, dp / 2 + 14, 0, 24, OBJ_DARK, layer=2)
    return F


def lupe(c, x, y, r, inhalt=None, winkel=42.0):
    """Lupe (Bildschirm-Koordinaten), Griff nach rechts unten. inhalt(c) zeichnet das Vergrößerte (Mitte = 0, 0; auf die Linse begrenzt)."""
    gx, gy = cos(radians(winkel)), sin(radians(winkel))
    c.drawCircle(x + 16, y + 22, r + 10, P('#000000', 0.24, blur=20))
    c.drawLine(x + gx * (r + 30) + 14, y + gy * (r + 30) + 20, x + gx * (r + 200) + 14, y + gy * (r + 200) + 20, P('#000000', 0.22, stroke=44, blur=12))
    c.drawLine(x + gx * (r + 6), y + gy * (r + 6), x + gx * (r + 200), y + gy * (r + 200), P(INK, 1.0, stroke=42))
    c.drawLine(x + gx * (r + 6), y + gy * (r + 6), x + gx * (r + 44), y + gy * (r + 44), P(OBJ_GREY_D, 1.0, stroke=46, butt=True))
    c.drawCircle(x, y, r, P('#FDFDFB'))
    if inhalt:
        pth = skia.Path(); pth.addCircle(x, y, r - 4)
        c.save(); c.clipPath(pth, True); c.translate(x, y); inhalt(c); c.restore()
    c.drawCircle(x, y, r, P(INK, 1.0, stroke=20)); c.drawCircle(x, y, r - 11, P(WHITE, 0.55, stroke=3))
    c.drawArc(skia.Rect.MakeLTRB(x - r + 28, y - r + 28, x + r - 28, y + r - 28), 200, 46, False, P(WHITE, 0.80, stroke=9))


def stempelgeraet(w=250, d=74):
    """Handstempel: Korallen-Gummi unten, dunkler Sockel, Holzgriff. Steht um den Ursprung (Gummi-Unterseite = y 0)."""
    F = box(-w / 2, w / 2, -d / 2, d / 2, 0, 8, ACC, layer=7)
    F += box(-w / 2 - 6, w / 2 + 6, -d / 2 - 6, d / 2 + 6, 8, 52, OBJ_DARK, layer=7)
    F += frustum(0, 0, 21, 15, 52, 140, HOLZ_D, n=20, layer=8)
    F += sphere(0, 162, 0, 37, HOLZ, n=18, m=9, layer=8)
    return F


# ---------------------------------------------------------------- Kasse, Geschenk, Papierflieger
def kasse(lade=0.0, anzeige='50,00 €', ok=False):
    """Ladenkasse: dunkler Sockel mit Tasten, nach hinten geneigtes Display, Geldlade fährt mit lade 0..1 nach vorn heraus.
    ok=True: Display zeigt grünes Häkchen + „EINGELÖST“."""
    def tasten(c):
        for i in range(4):
            for j in range(3):
                rrect(c, 34 + i * 50, 96 + j * 36, 38, 26, 6, P(ACC if (i, j) == (3, 2) else '#41545B'))
    F = box(-130, 130, -110, 110, 0, 92, OBJ_DARK, layer=3)
    for fc in F:
        if fc['n'][1] > 0.9:
            fc['decal'] = oben(-130, -110, 92, tasten)
    def disp(c):
        rrect(c, 10, 10, 220, 92, 10, P('#06181C'))
        if ok:
            pth = skia.Path(); pth.moveTo(34, 58); pth.lineTo(52, 76); pth.lineTo(84, 38)
            c.drawPath(pth, P('#56E0A0', 1.0, stroke=11)); text(c, 'EINGELÖST', 98, 66, font('mono', 21), P('#9FE8C5'), 'l', 1.5)
        else:
            text(c, anzeige, 216, 78, font('cond', 62), P('#9FE8C5'), 'r', 1)
    D = box(-120, 120, -9, 9, 0, 112, OBJ_GREY, layer=4)
    for fc in D:
        if fc['n'][2] > 0.9:
            fc['decal'] = vorn(-120, 112, 9, disp)
    F += xf(D, rot(rx=-20), (0, 88, -70))
    out = 104 * clamp(lade)
    if out > 2:
        F += box(-116, 116, 110, 110 + out, 14, 22, '#C7CED5', layer=4)
        if out > 40:
            for i, x in enumerate((-78, -26, 26, 78)):
                F += frustum(x, 110 + out - 34, 18, 18, 22, 30 + 4 * (i % 2), GOLD, n=16, layer=5, top_col='#F3CE5A')
    F += box(-122, 122, 110 + out, 110 + out + 12, 8, 60, OBJ_CREAM, layer=6)
    F += box(-26, 26, 110 + out + 12, 110 + out + 18, 30, 40, OBJ_DARK, layer=6)
    return F


def geschenk(w=150, d=120, h=110, col=OBJ_CREAM, band=ACC):
    """Geschenk-Päckchen mit Band und Schleife."""
    F = box(-w / 2, w / 2, -d / 2, d / 2, 0, h, col, layer=3)
    F += box(-w / 2 - 1.5, w / 2 + 1.5, -15, 15, 0, h + 1.5, band, layer=4) + box(-15, 15, -d / 2 - 1.5, d / 2 + 1.5, 0, h + 2, band, layer=4)
    F += sphere(-21, h + 17, 0, 19, band, n=12, m=6, layer=5) + sphere(21, h + 17, 0, 19, band, n=12, m=6, layer=5)
    return F


def papierflieger(col=WHITE):
    """Papierflieger, Nase nach +x (mit setze(…, ry=…, rz=…) ausrichten)."""
    nose, tl, tr, kc = (95.0, 14.0, 0.0), (-75.0, 30.0, -58.0), (-75.0, 30.0, 58.0), (-75.0, 20.0, 0.0)
    def tri(a, b, c_, farbe):
        a_, b_, c2 = np.array(a), np.array(b), np.array(c_); nn = np.cross(b_ - a_, c2 - a_); nn = nn / np.linalg.norm(nn)
        return face([a, b, c_], nn if nn[1] > 0 else -nn, farbe, layer=8)
    return [tri(nose, tl, kc, col), tri(nose, kc, tr, '#DCE3E8'), face([nose, kc, (-62.0, -18.0, 0.0)], [0, 0, 1.0], '#C3CDD4', layer=8)]
