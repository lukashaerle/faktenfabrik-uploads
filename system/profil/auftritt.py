"""FAKTENFABRIK – Profilbild und YouTube-Banner (Richtungen „Fließband“ und „Short“), ausgearbeitet am 30.11.2026.

Aufruf:  python3 auftritt.py [Ausgabeordner]
Schreibt pb_09*.png / pb_14*.png (1080×1080), banner_09*.png / banner_14*.png (2560×1440) und Übersichten.
"""
import os
import sys
from math import cos, radians, sin

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib'))
import skia
from studio import C, P, font, lin, mix, rad, rrect, text

OUT = (sys.argv[1] if len(sys.argv) > 1 else '/home/claude/out/profil').rstrip('/') + '/'
os.makedirs(OUT, exist_ok=True)


def poly(pts):
    p = skia.Path(); p.moveTo(*pts[0])
    for q in pts[1:]:
        p.lineTo(*q)
    p.close(); return p


def stern(c, x, y, R, col, a=1.0, rot=0.0):
    p = skia.Path()
    for i in range(8):
        ang = radians(rot + i * 45 - 90); r = R if i % 2 == 0 else R * 0.30
        (p.moveTo if i == 0 else p.lineTo)(x + cos(ang) * r, y + sin(ang) * r)
    p.close(); c.drawPath(p, P(col, a))


def strahlen(c, cx, cy, R, n, col, a, rot=0.0):
    for i in range(n):
        a0, a1 = radians(rot + i * 360 / n), radians(rot + (i + 0.5) * 360 / n)
        c.drawPath(poly([(cx, cy), (cx + cos(a0) * R, cy + sin(a0) * R), (cx + cos(a1) * R, cy + sin(a1) * R)]), P(col, a))


# ---------------------------------------------------------------- Bausteine
def kiste(c, x, y, w, h, d, front, ink, mark='!', r=None, msize=0.80, schatten=True):
    """Kiste mit Tiefe (nach rechts oben), Lichtkante und Glanz. Vorderseite: (x, y, w, h)."""
    r = w * 0.13 if r is None else r
    top, side = mix(front, '#ffffff', 0.45), mix(front, '#101622', 0.30)
    if schatten:
        c.drawOval(skia.Rect.MakeLTRB(x - 8, y + h - 16, x + w + d + 26, y + h + 22), P('#000000', 0.40, blur=16))
    body = lambda i: skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x + i, y - i, w, h), r, r)
    for i in range(int(d), 0, -1):
        c.drawRRect(body(i), P(side))
    ax, ay = x + w - r * 0.29, y + r * 0.29
    c.save(); c.clipPath(poly([(ax - 4000, ay + 4000), (ax + 4000, ay - 4000), (ax - 4000, ay - 4000)]), doAntiAlias=True)
    for i in range(int(d), 0, -1):
        c.drawRRect(body(i), P(top))
    c.restore()
    c.drawRRect(body(0), lin(0, y, 0, y + h, [C(mix(front, '#ffffff', 0.10)), C(front), C(mix(front, '#101622', 0.10))], [0.0, 0.45, 1.0]))
    c.save(); c.clipRRect(body(0), doAntiAlias=True)
    c.drawRect(skia.Rect.MakeXYWH(x, y, w, max(4.0, h * 0.035)), P('#ffffff', 0.55))               # Lichtkante oben
    c.drawPath(poly([(x, y), (x + w * 0.62, y), (x, y + h * 0.50)]), P('#ffffff', 0.10))           # Glanz
    c.restore()
    if mark:
        ms = h * msize; by = y + h / 2 + ms * 0.36
        text(c, mark, x + w / 2 + ms * 0.02, by + ms * 0.025, font('black', ms), P('#000000', 0.16), 'c')
        text(c, mark, x + w / 2, by, font('black', ms), P(ink), 'c')


def band(c, x0, x1, y, hb, col, top, rolle, nabe, beine=None, beincol=None, ybot=1300):
    """Fließband von der Seite: Laufband mit heller Oberseite und Rollen, optional Standbeine."""
    if beine:
        for lx in beine:
            c.drawRect(skia.Rect.MakeXYWH(lx - hb * 0.2, y + hb * 0.6, hb * 0.4, ybot - y), P(beincol))
        c.drawRect(skia.Rect.MakeXYWH(min(beine) - hb * 0.2, y + hb * 1.9, max(beine) - min(beine) + hb * 0.4, hb * 0.28), P(beincol))
    rrect(c, x0 + 6, y + 16, x1 - x0, hb, hb / 2, P('#000000', 0.38, blur=18))
    rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x0, y, x1 - x0, hb), hb / 2, hb / 2)
    c.drawRRect(rr, P(col))
    c.save(); c.clipRRect(rr, doAntiAlias=True)
    c.drawRect(skia.Rect.MakeXYWH(x0, y, x1 - x0, hb * 0.20), P(top))
    c.restore()
    n = max(2, round((x1 - x0 - hb) / (hb * 1.35)))
    for i in range(n + 1):
        cx = x0 + hb / 2 + i * (x1 - x0 - hb) / n
        c.drawCircle(cx, y + hb * 0.60, hb * 0.26, P(rolle)); c.drawCircle(cx, y + hb * 0.60, hb * 0.10, P(nabe))


def fabrik(c, x, yb, w, h, col, a=1.0, rauch=3, fenster=None, tor=None):
    """Fabrik mit Sägezahndach und Schornstein. Grundlinie yb, Breite w, Höhe h (bis Schornsteinspitze)."""
    seg = w * 0.24
    pts = [(x, yb)]
    for i in range(3):
        pts += [(x + i * seg, yb - h * 0.72), (x + (i + 1) * seg, yb - h * 0.50)]
    cx0 = x + 3 * seg + w * 0.04
    pts += [(cx0, yb - h * 0.50), (cx0, yb - h), (cx0 + w * 0.15, yb - h), (cx0 + w * 0.15, yb - h * 0.50), (x + w, yb - h * 0.50), (x + w, yb)]
    c.drawPath(poly(pts), P(col, a))
    if fenster:
        for i in range(3):
            rrect(c, x + w * 0.09 + i * seg, yb - h * 0.36, seg * 0.52, h * 0.15, 6, P(fenster))
    if tor:
        rrect(c, x + w * 0.72, yb - h * 0.34, w * 0.36, h * 0.36, 10, P(tor))
    if rauch:
        for k, (dx, dy, r) in enumerate(((0.07, 1.10, 0.075), (0.16, 1.26, 0.10), (0.29, 1.46, 0.13))[:int(rauch)]):
            c.drawCircle(cx0 + w * dx, yb - h * dy, w * r, P(col if not fenster else '#ffffff', a * (0.9 if not fenster else 0.85)))


def handy(c, w, h, body, rim, s1, s2, mark, prog, ui, icons=True):
    """Handy mit laufendem Short, Mitte im Ursprung."""
    x, y = -w / 2, -h / 2; r = w * 0.17
    rrect(c, x + 16, y + 30, w, h, r, P('#000000', 0.42, blur=28))
    rrect(c, x + w - 5, y + h * 0.22, 15, h * 0.12, 7, P(rim)); rrect(c, x - 10, y + h * 0.18, 15, h * 0.065, 7, P(rim)); rrect(c, x - 10, y + h * 0.27, 15, h * 0.065, 7, P(rim))
    rrect(c, x, y, w, h, r, P(body))
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x + 2.5, y + 2.5, w - 5, h - 5), r - 2.5, r - 2.5), P(rim, 0.95, stroke=5))
    pad = w * 0.065; sx, sy, sw, sh = x + pad, y + pad, w - 2 * pad, h - 2 * pad; sr = r - pad * 0.8
    srr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(sx, sy, sw, sh), sr, sr)
    c.drawRRect(srr, lin(0, sy, 0, sy + sh, [C(s1), C(s2)]))
    c.save(); c.clipRRect(srr, doAntiAlias=True)
    c.drawPath(poly([(sx, sy), (sx + sw * 0.80, sy), (sx, sy + sh * 0.50)]), P('#ffffff', 0.20))
    c.restore()
    rrect(c, -w * 0.15, sy + h * 0.020, w * 0.30, h * 0.032, h * 0.016, P(body))
    ms = h * 0.60; by = ms * 0.36 - h * 0.035
    text(c, '!', -w * 0.04 + ms * 0.02, by + ms * 0.025, font('black', ms), P('#000000', 0.16), 'c')
    text(c, '!', -w * 0.04, by, font('black', ms), P(mark), 'c')
    if icons:                                                           # Herz, Kommentar, Teilen (rechte Spalte wie im Feed)
        ix = sx + sw - w * 0.135; u = w * 0.052
        hy = h * 0.06
        hp = skia.Path(); hp.moveTo(ix, hy + u * 0.9); hp.cubicTo(ix - u * 1.7, hy - u * 0.2, ix - u * 0.7, hy - u * 1.4, ix, hy - u * 0.45)
        hp.cubicTo(ix + u * 0.7, hy - u * 1.4, ix + u * 1.7, hy - u * 0.2, ix, hy + u * 0.9); hp.close()
        c.drawPath(hp, P(prog))
        ky = h * 0.165
        rrect(c, ix - u * 1.05, ky - u * 0.85, u * 2.1, u * 1.6, u * 0.55, P(ui, 0.55)); c.drawPath(poly([(ix - u * 0.5, ky + u * 0.6), (ix - u * 0.9, ky + u * 1.3), (ix + u * 0.1, ky + u * 0.7)]), P(ui, 0.55))
        ty = h * 0.265
        c.drawPath(poly([(ix + u * 1.1, ty - u * 0.2), (ix - u * 0.1, ty - u * 1.1), (ix - u * 0.1, ty - u * 0.55), (ix - u * 1.1, ty - u * 0.3), (ix - u * 1.1, ty + u * 0.9),
                         (ix - u * 0.1, ty + u * 0.25), (ix - u * 0.1, ty + u * 0.75)]), P(ui, 0.55))
    bx, bw_, by2 = sx + sw * 0.10, sw * 0.80, sy + sh - h * 0.065
    rrect(c, bx, by2, bw_, h * 0.020, h * 0.010, P(ui, 0.28)); rrect(c, bx, by2, bw_ * 0.62, h * 0.020, h * 0.010, P(prog))
    c.drawCircle(bx + bw_ * 0.62, by2 + h * 0.010, h * 0.020, P(prog))


def grund(c, w, h, bg1, bg2, cx=None, cy=None, r=None):
    c.drawRect(skia.Rect.MakeWH(w, h), P(bg2))
    c.drawRect(skia.Rect.MakeWH(w, h), rad(cx if cx is not None else w * 0.5, cy if cy is not None else h * 0.40, r or max(w, h) * 0.78, [C(bg1), C(bg2)]))


# ---------------------------------------------------------------- Farbwelten
F9 = {   # Fließband
    'a_blau':    dict(bg1='#2CC0FF', bg2='#0A63C9', belt='#0B1D2E', top='#35506b', rolle='#6f879f', nabe='#0B1D2E', bein='#0A3F86',
                      kiste='#FFFFFF', held='#FFD60A', ink='#0B1D2E', hink='#0B1D2E', glow='#FFF3A3', funke='#FFFFFF', txt='#FFFFFF', sub='#FFE680'),
    'b_graphit': dict(bg1='#39424F', bg2='#0D1015', belt='#07090C', top='#556071', rolle='#8A94A6', nabe='#07090C', bein='#1B2028',
                      kiste='#F5F2E9', held='#FFD33D', ink='#111318', hink='#111318', glow='#FFD33D', funke='#FFD33D', txt='#F5F2E9', sub='#FFD33D'),
    'c_gelb':    dict(bg1='#FFE45C', bg2='#FFAE00', belt='#15171C', top='#4a4d55', rolle='#8b8e96', nabe='#15171C', bein='#D98C00',
                      kiste='#FFFFFF', held='#FF4D4D', ink='#15171C', hink='#FFFFFF', glow='#FFFFFF', funke='#FFFFFF', txt='#15171C', sub='#7a2a00'),
}
F14 = {  # Short
    'a_gruen':   dict(bg1='#3DF0C0', bg2='#03A077', body='#0A2F3C', rim='#2c6477', s1='#FFFFFF', s2='#E9F4F1', mark='#FF3D6E', prog='#FF3D6E', ui='#0A2F3C',
                      funke='#FFFFFF', txt='#0A2F3C', sub='#FFFFFF', pill='#0A2F3C', pilltxt='#FFFFFF', zeit='#3DF0C0'),
    'b_graphit': dict(bg1='#39424F', bg2='#0D1015', body='#07090C', rim='#596477', s1='#FFE270', s2='#FFC21A', mark='#111318', prog='#FF5C4D', ui='#111318',
                      funke='#FFD33D', txt='#F5F2E9', sub='#FFD33D', pill='#1B2028', pilltxt='#F5F2E9', zeit='#FFD33D'),
    'c_rot':     dict(bg1='#FF7A5C', bg2='#F0245C', body='#1A1A2E', rim='#4a4a6a', s1='#FFFFFF', s2='#FFECEF', mark='#F0245C', prog='#F0245C', ui='#1A1A2E',
                      funke='#FFFFFF', txt='#FFFFFF', sub='#FFE3D6', pill='#1A1A2E', pilltxt='#FFFFFF', zeit='#FF9A7A'),
}


# ---------------------------------------------------------------- Profilbilder (1080×1080, wird rund beschnitten)
def pb9(key):
    f = F9[key]; N = 1080; S = skia.Surface(N, N); c = S.getCanvas()
    grund(c, N, N, f['bg1'], f['bg2'], 540, 400, 780)
    c.drawRect(skia.Rect.MakeWH(N, N), rad(540, 520, 400, [C(f['glow'], 0.42), C(f['glow'], 0.0)]))
    band(c, 62, 1018, 720, 108, f['belt'], f['top'], f['rolle'], f['nabe'], beine=(300, 780), beincol=f['bein'])
    for i in range(3):                                                  # Fahrtstriche links
        c.drawLine(52 - i * 4, 548 + i * 52, 96 - i * 4, 548 + i * 52, P('#ffffff', 0.55, stroke=14))
    kiste(c, 122, 512, 214, 214, 30, f['kiste'], f['ink'])
    kiste(c, 748, 512, 214, 214, 30, f['kiste'], f['ink'])
    kiste(c, 374, 392, 334, 334, 46, f['held'], f['hink'])
    stern(c, 316, 372, 44, f['funke']); stern(c, 800, 330, 56, '#ffffff'); stern(c, 716, 232, 26, f['funke'])
    S.makeImageSnapshot().save(OUT + 'pb_09' + key + '.png', skia.kPNG)


def zahnrad(c, x, y, r, col, a=1.0, z=10, loch=0.42, rot=0.0):
    from math import pi
    p = skia.Path(); ri = r * 0.80
    for i in range(z):
        w0 = rot + i * 2 * pi / z; dw = 2 * pi / z
        for k, (da, rr) in enumerate(((0.00, ri), (0.10, r), (0.40, r), (0.50, ri))):
            ang = w0 + da * dw
            (p.moveTo if (i == 0 and k == 0) else p.lineTo)(x + cos(ang) * rr, y + sin(ang) * rr)
    p.close(); p.addCircle(x, y, r * loch); p.setFillType(skia.PathFillType.kEvenOdd)
    c.drawPath(p, P(col, a))


def presse(c, cx, y0, w, h, kopf_y, f):
    """Stempel-Presse von oben: Gehäuse mit Warnstreifen und Lampen, Kolben, Stempelkopf."""
    body, hell = f['belt'], f['top']
    rrect(c, cx - w / 2 + 8, y0 + 14, w, h, 30, P('#000000', 0.35, blur=18))
    rr = skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(cx - w / 2, y0, w, h), 30, 30)
    c.drawRRect(rr, P(body))
    c.save(); c.clipRRect(rr, doAntiAlias=True)
    c.drawRect(skia.Rect.MakeXYWH(cx - w / 2, y0, w, 10), P(hell))
    bx, by, bw_, bh = cx - w / 2 + 22, y0 + h - 58, w - 44, 36                    # Warnstreifen
    c.save(); c.clipRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(bx, by, bw_, bh), 10, 10), doAntiAlias=True)
    c.drawRect(skia.Rect.MakeXYWH(bx, by, bw_, bh), P(f['held']))
    for i in range(-2, 14):
        c.drawPath(poly([(bx + i * 40, by + bh), (bx + i * 40 + 20, by + bh), (bx + i * 40 + 20 + bh, by), (bx + i * 40 + bh, by)]), P(body))
    c.restore(); c.restore()
    for k, (col, an) in enumerate((('#3DF0A0', 1.0), ('#FF5C5C', 0.55), (f['held'], 0.55))):   # Lampen
        lx, ly = cx - w / 2 + 52 + k * 50, y0 + 50
        if an == 1.0:
            c.drawCircle(lx, ly, 30, P(col, 0.45, blur=12))
        c.drawCircle(lx, ly, 16, P(col, an)); c.drawCircle(lx - 5, ly - 5, 5, P('#ffffff', 0.6 * an))
    gx, gy = cx + w / 2 - 62, y0 + 52                                              # Anzeige
    c.drawCircle(gx, gy, 32, P('#ffffff')); c.drawCircle(gx, gy, 32, P(hell, 1.0, stroke=5))
    c.drawLine(gx, gy, gx + 17, gy - 15, P('#FF5C5C', 1.0, stroke=6)); c.drawCircle(gx, gy, 6, P(body))
    c.drawRect(skia.Rect.MakeXYWH(cx - 36, y0 + h - 2, 72, kopf_y - (y0 + h) + 6), lin(cx - 36, 0, cx + 36, 0, [C('#8fa3b8'), C('#eef4fa'), C('#9fb2c6')], [0.0, 0.35, 1.0]))
    for yy in (0.3, 0.62):
        c.drawRect(skia.Rect.MakeXYWH(cx - 36, y0 + h + (kopf_y - y0 - h) * yy, 72, 5), P('#5d748c', 0.7))
    rrect(c, cx - 160, kopf_y, 320, 52, 14, P(body)); rrect(c, cx - 160, kopf_y, 320, 9, 5, P(hell))
    rrect(c, cx - 160, kopf_y + 40, 320, 14, 7, P(f['held']))
    for sx_ in (-112, 112):                                                        # Schlag-Striche
        c.drawLine(cx + sx_, kopf_y - 58, cx + sx_, kopf_y - 18, P('#ffffff', 0.65, stroke=11))


def pb9_plus(key):
    """Wie pb9, aber mit mehr Geschehen: Aus der Frage wird ein geprüfter Fakt (? -> Presse stempelt ! -> Haken)."""
    f = F9[key]; N = 1080; S = skia.Surface(N, N); c = S.getCanvas()
    grund(c, N, N, f['bg1'], f['bg2'], 540, 420, 780)
    zahnrad(c, 112, 318, 168, '#ffffff', 0.13, z=11, rot=0.2); zahnrad(c, 968, 318, 168, '#ffffff', 0.13, z=11, rot=0.5)
    zahnrad(c, 846, 150, 78, '#ffffff', 0.13, z=8, rot=0.1); zahnrad(c, 232, 152, 78, '#ffffff', 0.13, z=8, rot=0.4)
    c.drawRect(skia.Rect.MakeWH(N, N), rad(540, 560, 420, [C(f['glow'], 0.50), C(f['glow'], 0.0)]))
    band(c, 62, 1018, 740, 108, f['belt'], f['top'], f['rolle'], f['nabe'], beine=(300, 780), beincol=f['bein'])
    for i in range(3):                                                  # Fahrtstriche: die Frage fährt ein
        c.drawLine(44 - i * 2, 572 + i * 50, 92 - i * 2, 572 + i * 50, P('#ffffff', 0.6, stroke=14))
    presse(c, 540, 88, 400, 160, 324, f)
    for (px, py, pr_) in ((306, 404, 34), (262, 372, 22), (228, 398, 14), (792, 400, 34), (836, 368, 22), (868, 396, 14)):   # Dampf
        c.drawCircle(px, py, pr_, P('#ffffff', 0.92))
    kiste(c, 120, 538, 204, 204, 28, mix(f['kiste'], f['bg2'], 0.10), mix(f['ink'], f['bg2'], 0.25), mark='?')
    kiste(c, 760, 538, 204, 204, 28, f['kiste'], f['ink'])
    kiste(c, 385, 436, 310, 310, 42, f['held'], f['hink'])
    for ang in (200, 222, 244, -64, -42, -20):                          # Funken am Stempel
        a_ = radians(ang); ox = 385 if ang > 100 else 737; oy = 400
        c.drawLine(ox + cos(a_) * 26, oy + sin(a_) * 26, ox + cos(a_) * 70, oy + sin(a_) * 70, P(f['funke'] if ang % 4 else '#ffffff', 1.0, stroke=12))
    c.drawCircle(966, 548, 50, P('#000000', 0.28, blur=10)); c.drawCircle(962, 542, 46, P('#22C55E')); c.drawCircle(962, 542, 46, P('#ffffff', 1.0, stroke=7))   # geprüft
    hk = skia.Path(); hk.moveTo(940, 544); hk.lineTo(956, 560); hk.lineTo(986, 526); c.drawPath(hk, P('#ffffff', 1.0, stroke=13))
    stern(c, 356, 300, 30, f['funke']); stern(c, 744, 286, 34, '#ffffff')
    S.makeImageSnapshot().save(OUT + 'pb_09' + key + '_plus.png', skia.kPNG)


def pb9_handy(key, rot_mark='#FF4D4D'):
    """Die ganze Geschichte in einem Bild: Frage fährt ein -> Presse stempelt den Fakt -> er landet geprüft auf dem Handy."""
    f = F9[key]; N = 1080; S = skia.Surface(N, N); c = S.getCanvas()
    grund(c, N, N, f['bg1'], f['bg2'], 540, 420, 780)
    zahnrad(c, 96, 330, 168, '#ffffff', 0.13, z=11, rot=0.2); zahnrad(c, 800, 172, 80, '#ffffff', 0.13, z=8, rot=0.1)
    zahnrad(c, 1000, 250, 120, '#ffffff', 0.13, z=10, rot=0.5)
    c.drawRect(skia.Rect.MakeWH(N, N), rad(465, 580, 400, [C(f['glow'], 0.50), C(f['glow'], 0.0)]))
    band(c, 62, 1018, 746, 108, f['belt'], f['top'], f['rolle'], f['nabe'], beine=(300, 780), beincol=f['bein'])
    for i in range(3):                                                  # Fahrtstriche: die Frage fährt ein
        c.drawLine(36 - i * 2, 606 + i * 44, 76 - i * 2, 606 + i * 44, P('#ffffff', 0.6, stroke=13))
    presse(c, 445, 122, 360, 150, 336, f)
    for (px, py, pr_) in ((246, 424, 32), (204, 394, 21), (172, 420, 13), (650, 424, 30), (690, 396, 19)):   # Dampf
        c.drawCircle(px, py, pr_, P('#ffffff', 0.92))
    kiste(c, 96, 582, 170, 170, 24, mix(f['kiste'], f['bg2'], 0.10), mix(f['ink'], f['bg2'], 0.25), mark='?')
    kiste(c, 300, 462, 290, 290, 40, f['held'], f['hink'])
    for ang in (200, 222, 244, -64, -42, -20):                          # Funken am Stempel
        a_ = radians(ang); ox = 300 if ang > 100 else 630; oy = 424
        c.drawLine(ox + cos(a_) * 24, oy + sin(a_) * 24, ox + cos(a_) * 62, oy + sin(a_) * 62, P(f['funke'] if ang % 4 else '#ffffff', 1.0, stroke=11))
    for i in range(3):                                                  # weiter aufs Handy
        x0 = 648 + i * 26; a_ = 0.45 + i * 0.25
        ch = skia.Path(); ch.moveTo(x0, 596); ch.lineTo(x0 + 16, 618); ch.lineTo(x0, 640); c.drawPath(ch, P('#ffffff', a_, stroke=11))
    c.save(); c.translate(856, 612); c.rotate(8)
    handy(c, 226, 432, f['belt'], f['top'], '#FFFFFF', '#EAF2F8', rot_mark, rot_mark, f['ink'])
    c.restore()
    c.drawCircle(980, 410, 48, P('#000000', 0.28, blur=10)); c.drawCircle(976, 404, 44, P('#22C55E')); c.drawCircle(976, 404, 44, P('#ffffff', 1.0, stroke=7))   # geprüft
    hk = skia.Path(); hk.moveTo(955, 406); hk.lineTo(970, 421); hk.lineTo(998, 389); c.drawPath(hk, P('#ffffff', 1.0, stroke=12))
    stern(c, 250, 318, 28, f['funke']); stern(c, 690, 300, 32, '#ffffff'); stern(c, 742, 884, 22, '#ffffff')
    S.makeImageSnapshot().save(OUT + 'pb_09' + key + '_handy.png', skia.kPNG)


def pb14(key):
    f = F14[key]; N = 1080; S = skia.Surface(N, N); c = S.getCanvas()
    grund(c, N, N, f['bg1'], f['bg2'], 540, 420, 780)
    strahlen(c, 540, 545, 900, 14, '#ffffff', 0.075, rot=-12)
    c.drawRect(skia.Rect.MakeWH(N, N), rad(540, 545, 470, [C('#ffffff', 0.22), C('#ffffff', 0.0)]))
    c.save(); c.translate(540, 548); c.rotate(-9)
    handy(c, 384, 730, f['body'], f['rim'], f['s1'], f['s2'], f['mark'], f['prog'], f['ui'])
    for ang in (-72, -45, -18):                                         # „Ding!“-Striche an der Ecke
        a = radians(ang); ox, oy = 384 / 2 + 4, -730 / 2 - 4
        c.drawLine(ox + cos(a) * 30, oy + sin(a) * 30, ox + cos(a) * 74, oy + sin(a) * 74, P(f['funke'], 1.0, stroke=17))
    c.restore()
    stern(c, 196, 700, 50, f['funke']); stern(c, 258, 792, 24, '#ffffff'); stern(c, 842, 792, 32, '#ffffff')
    S.makeImageSnapshot().save(OUT + 'pb_14' + key + '.png', skia.kPNG)


# ---------------------------------------------------------------- Banner (2560×1440; Desktop zeigt y 509–931, Handy zusätzlich nur x 507–2053)
REIHEN = [('KLEINGEDRUCKT', '11:30'), ('MYTHOS ODER FAKT?', '17:30'), ('RÜDIGER', '20:00')]  # 20:00 seit 16.12.2026 Rüdiger (vorher Mach den Test)
BW, BH = 2560, 1440


def banner9(key):
    f = F9[key]; S = skia.Surface(BW, BH); c = S.getCanvas()
    grund(c, BW, BH, f['bg1'], f['bg2'], 1280, 600, 1700)
    for i, x in enumerate((-80, 560, 1250, 1900)):                      # ganz leise Fabrik-Silhouetten (nur am Fernseher sichtbar)
        fabrik(c, x, 470, 620, 300, '#ffffff', 0.045, rauch=2)
        fabrik(c, x + 240, 1440, 620, 330, '#ffffff', 0.045, rauch=2)
    text(c, 'FAKTENFABRIK', 1280, 626, font('black', 112), P(f['txt']), 'c')
    text(c, 'Täglich frisch vom Band: 3 Fakten mit Quelle', 1280, 678, font('bold', 42), P(f['sub']), 'c')
    fabrik(c, 110, 886, 290, 262, mix(f['belt'], f['bg1'], 0.10), 1.0, rauch=2, fenster=f['held'], tor=mix(f['belt'], '#000000', 0.35))
    band(c, 322, 2250, 830, 54, f['belt'], f['top'], f['rolle'], f['nabe'])
    kiste(c, 430, 834 - 84, 84, 84, 12, f['kiste'], f['ink'])
    for (name, zeit), xm, held in zip(REIHEN, (780, 1280, 1780), (False, False, True)):
        col = f['held'] if held else f['kiste']; ink = f['hink'] if held else f['ink']
        kiste(c, xm - 232, 724, 464, 110, 16, col, ink, mark=None, r=18)
        text(c, name, xm, 724 + 42, font('bold', 30), P(ink), 'c', 1.0)
        text(c, zeit, xm, 724 + 92, font('black', 46), P(ink), 'c')
    kiste(c, 2082, 834 - 84, 84, 84, 12, f['kiste'], f['ink'])
    g = F14['b_graphit'] if key == 'b_graphit' else dict(body='#0B1D2E', rim='#35506b', s1='#FFFFFF', s2='#EAF2F8', mark='#FF4D4D', prog='#FF4D4D', ui='#0B1D2E')
    c.save(); c.translate(2350, 720); c.rotate(8); handy(c, 174, 330, g['body'], g['rim'], g['s1'], g['s2'], g['mark'], g['prog'], g['ui'], icons=False); c.restore()
    stern(c, 2470, 590, 24, f['funke']); stern(c, 2232, 610, 16, '#ffffff')
    S.makeImageSnapshot().save(OUT + 'banner_09' + key + '.png', skia.kPNG)


def banner14(key):
    f = F14[key]; S = skia.Surface(BW, BH); c = S.getCanvas()
    grund(c, BW, BH, f['bg1'], f['bg2'], 1280, 600, 1700)
    strahlen(c, 1280, 720, 2200, 22, '#ffffff', 0.05, rot=-6)
    text(c, 'FAKTENFABRIK', 1280, 630, font('black', 112), P(f['txt']), 'c')
    text(c, 'Dein tägliches Aha in 30 Sekunden – mit Quelle', 1280, 684, font('bold', 42), P(f['sub']), 'c')
    for (name, zeit), xm in zip(REIHEN, (790, 1280, 1770)):
        rrect(c, xm - 228 + 6, 724 + 10, 456, 130, 24, P('#000000', 0.30, blur=12))
        rrect(c, xm - 228, 724, 456, 130, 24, P(f['pill']))
        text(c, name, xm, 724 + 48, font('bold', 30), P(f['pilltxt']), 'c', 1.0)
        text(c, zeit, xm, 724 + 104, font('black', 50), P(f['zeit']), 'c')
    for xm, rot in ((300, -9), (2260, 9)):
        c.save(); c.translate(xm, 720); c.rotate(rot); handy(c, 180, 340, f['body'], f['rim'], f['s1'], f['s2'], f['mark'], f['prog'], f['ui'], icons=False); c.restore()
    stern(c, 452, 590, 26, f['funke']); stern(c, 2100, 600, 20, '#ffffff'); stern(c, 140, 840, 20, '#ffffff'); stern(c, 2430, 850, 26, f['funke'])
    S.makeImageSnapshot().save(OUT + 'banner_14' + key + '.png', skia.kPNG)


def uebersicht():
    namen = [('pb_09a_blau', '9a Fließband blau'), ('pb_09b_graphit', '9b Fließband graphit'), ('pb_09c_gelb', '9c Fließband gelb'),
             ('pb_14a_gruen', '14a Short grün'), ('pb_14b_graphit', '14b Short graphit'), ('pb_14c_rot', '14c Short rot')]
    N = 560; S = skia.Surface(3 * (N + 30) + 30, 2 * (N + 150) + 10); c = S.getCanvas(); c.clear(C('#ffffff'))
    samp = skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kLinear)
    for i, (fn, n) in enumerate(namen):
        im = skia.Image.open(OUT + fn + '.png'); x = 30 + (i % 3) * (N + 30); y = 20 + (i // 3) * (N + 150)
        for (cx, cy, d) in ((x + N / 2, y + N / 2, N), (x + 50, y + N + 68, 100), (x + 140, y + N + 68, 48)):
            p = skia.Path(); p.addCircle(cx, cy, d / 2); c.save(); c.clipPath(p, doAntiAlias=True)
            c.drawImageRect(im, skia.Rect.MakeXYWH(cx - d / 2, cy - d / 2, d, d), samp); c.restore()
        text(c, n, x + 184, y + N + 82, font('bold', 38), P('#222222'), 'l')
    S.makeImageSnapshot().save(OUT + 'profilbilder_final.png', skia.kPNG)
    bn = ['banner_09a_blau', 'banner_09b_graphit', 'banner_14a_gruen', 'banner_14b_graphit']
    S = skia.Surface(2 * 1280 + 30, 2 * 720 + 30); c = S.getCanvas(); c.clear(C('#ffffff'))
    for i, fn in enumerate(bn):
        im = skia.Image.open(OUT + fn + '.png'); x = (i % 2) * 1310; y = (i // 2) * 750
        c.drawImageRect(im, skia.Rect.MakeXYWH(x, y, 1280, 720), samp)
    S.makeImageSnapshot().save(OUT + 'banner_final.png', skia.kPNG)
    S = skia.Surface(2 * 1280 + 30, 2 * 212 + 30); c = S.getCanvas(); c.clear(C('#ffffff'))       # so sieht es am Computer aus (Streifen 2560×423)
    for i, fn in enumerate(bn):
        im = skia.Image.open(OUT + fn + '.png'); x = (i % 2) * 1310; y = (i // 2) * 242
        c.drawImageRect(im, skia.Rect.MakeXYWH(0, 508, 2560, 424), skia.Rect.MakeXYWH(x, y, 1280, 212), samp)
    S.makeImageSnapshot().save(OUT + 'banner_final_desktop.png', skia.kPNG)


def vergleich(key='a_blau'):
    samp = skia.SamplingOptions(skia.FilterMode.kLinear, skia.MipmapMode.kLinear)
    N = 640; S = skia.Surface(2 * (N + 40) + 40, N + 190); c = S.getCanvas(); c.clear(C('#ffffff'))
    for i, (fn, n) in enumerate((('pb_09' + key + '_plus', 'bisher'), ('pb_09' + key + '_handy', 'neu: mit Handy'))):
        im = skia.Image.open(OUT + fn + '.png'); x = 40 + i * (N + 40); y = 20
        for (cx, cy, d) in ((x + N / 2, y + N / 2, N), (x + 56, y + N + 82, 112), (x + 160, y + N + 82, 56), (x + 226, y + N + 82, 36)):
            p = skia.Path(); p.addCircle(cx, cy, d / 2); c.save(); c.clipPath(p, doAntiAlias=True)
            c.drawImageRect(im, skia.Rect.MakeXYWH(cx - d / 2, cy - d / 2, d, d), samp); c.restore()
        text(c, n, x + 270, y + N + 96, font('bold', 38), P('#222222'), 'l')
    S.makeImageSnapshot().save(OUT + 'profilbild_vergleich.png', skia.kPNG)


if __name__ == '__main__':
    for k in F9:
        pb9(k); pb9_plus(k); pb9_handy(k)
    for k in F14:
        pb14(k)
    for k in ('a_blau', 'b_graphit'):
        banner9(k)
    for k in ('a_gruen', 'b_graphit'):
        banner14(k)
    uebersicht(); vergleich()
    print('fertig:', OUT)
