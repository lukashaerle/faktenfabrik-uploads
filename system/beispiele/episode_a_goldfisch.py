"""TEST-VIDEO · Stil A „Beweis-Karte in Bewegung“ (MASTERPROMPT.md, 30.11.2026) – Mythos oder Fakt?: Goldfisch.
Vorhandene Aufnahme (keine neuen Credits). Quellen: Gee, Stephenson & Wright 1994 (J Exp Anal Behav 62(1):1–13, PMC1334363);
Culum Brown, Macquarie University (Fischkognition, u. a. Brown 2015, Animal Cognition 18:1–17).
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib'))
import studio as S              # noqa
from studio import *            # noqa
import beweis as B              # noqa
from beweis import GRAPHIT, FLAECHE, FLAECHE_L, PAPIER, GELB, ROT, CYAN   # noqa

SERIE, NAME = ('mythos', 3), 'Goldfisch_A'
B.setup()
T = total()

T_ALLES = wt('alles', 1)
T_GLAUBST = wt('glaubst', 2)
T_GROSSER = wt('großer', 3)
T_FUTTER = wt('Futter', 4)
T_STUNDE = wt('Stunde', 5)
T_GENAU, T_ZEIT = wt('genau', 6), wt('Zeit', 6)
T_MONATE = wt('Monate', 7)
T_BROWN = wt('Brown', 8)
T_JAHRE = wt('Jahre', 8)
T_KOMM = wt('Kommentare', 9)
T_DU, T_GF9 = wt('du', 9), wt('Goldfisch', 9)


# ---------------------------------------------------------------- 1 + 14: Countdown 3-2-1-0, die Erinnerung platzt (Bild 0 = Loop-Ziel)
T_DANN, T_GF1 = wt('dann', 1), wt('Goldfisch', 1)


def start_szene(c, s, tt):
    """tt = Sekunden relativ zu Bild 0 (in der letzten Einstellung negativ: dort steht 0, dann springt alles zurück auf 3)."""
    t = s.t
    if tt >= 0:
        n = 3 - sum(1 for x in (T_DANN, T_GF1, T_ALLES) if t >= x - 0.04)
        bk, pl = 1.0, (pr(t, T_ALLES - 0.04, 0.35) if n == 0 else 0.0)
    else:
        n = 0 if tt < -0.6 else 3
        bk, pl = (eo3(pr(tt, -0.6, 0.6)), 0.0) if n == 3 else (1.0, 1.0)
    B.grund(c, t, licht=(470, 760))
    z = 1.0 + 0.05 * (eio(clamp(tt / 0.8)) if tt >= 0 else eio(clamp(-tt / 1.2)))
    c.save(); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960)
    c.drawCircle(470, 840, 260, P(B.FLAECHE, 0.9))
    c.drawArc(skia.Rect.MakeLTRB(230, 600, 710, 1080), -90, 360 * n / 3, False, P(ROT if n == 0 else GELB, stroke=26))
    wechsel = [x - 0.04 for x in (0.0, T_DANN, T_GF1, T_ALLES)]
    tw = max([x for x in wechsel if t >= x] or [0.0]) if tt >= 0 else s.t1 - 0.6
    sl = 1.0 + 0.35 * (1 - eo3(pr(t, tw, 0.22)))
    c.save(); c.translate(470, 840); c.scale(sl, sl); c.translate(-470, -840)
    c.restore()
    if tt >= 0:
        for x in wechsel[1:]:
            B.burst(c, t, x, 470, 840, ROT if x == wechsel[-1] else GELB, r0=270, r1=420, dicke=12)
    c.save(); c.translate(470, 840); c.scale(sl, sl); c.translate(-470, -840)
    text(c, str(n), 470, 980, font('black', 380), P(ROT if n == 0 else GELB), 'c')
    S._reg('zahl', 'Countdown', 360, 700, 580, 990)
    c.restore()
    hop = -60 * sin(pi * pr(t, T_ALLES - 0.04, 0.4)) if tt >= 0 else 0.0
    B.fisch(c, 380 + 18 * sin(tt * 1.3), 1230 + 8 * sin(tt * 1.9) + hop, 0.95, tt, rot=-4 + hop * 0.2)
    B.schreck(c, t, 460, 1140 + hop, pr(t, T_ALLES - 0.04, 0.15) if tt >= 0 and n == 0 else 0.0)

    def inhalt(c_):
        for i, (dx, dy) in enumerate(((-50, -10), (0, -30), (50, -5))):
            c_.drawCircle(dx, dy, 18, P(GELB if i != 1 else CYAN))
        c_.drawRect(skia.Rect.MakeXYWH(-60, 30, 120, 14), P(GRAPHIT, 0.5))
    B.gedanke(c, 760, 1060, 105, inhalt, k=bk, platzen=pl)
    B.blasen(c, tt + 5, 7, vorn=True, a=0.35)
    B.ende(c, s)
    B.blitz(c, t, T_ALLES - 0.04, ROT, 0.3, 0.5) if tt >= 0 else None
    B.hook(c, ['DEIN GOLDFISCH', 'VERGISST ALLES?'], k=1.0, y=430, size=104, akzent='ALLES')


def e01(s):
    for x in (0.0, T_DANN - 0.04, T_GF1 - 0.04):
        snd(x, 'tick', 0.9)
    snd(T_ALLES - 0.04, 'hit', 0.9)
    start_szene(s.c, s, s.lt)


def e15(s):
    snd(s.t1 - 0.6, 'swipe', 0.7)
    start_szene(s.c, s, s.t - s.t1)


# ---------------------------------------------------------------- 3: Mythos oder Fakt? – die Nadel pendelt
def e03(s):
    c = s.c
    B.grund(c, s.t, ton='urteil', licht=(540, 900), raster=False); B.push(c, s, 540, 900, 0.05, 0.8)
    a_in = eo3(pr(s.t, s.t0, 0.35))
    c.save(); c.translate(540, 920); sc_ = lerp(0.8, 1.0, back(a_in, 1.4)); c.scale(sc_, sc_); c.translate(-540, -920)
    B.karte(c, 70, 640, 390, 560, '#2a1a1c', a=a_in)
    B.karte(c, 490, 640, 390, 560, '#16282a', a=a_in)
    B.label(c, 'MYTHOS', 265, 960, 78, ROT, a_in, fnt='black', track=0)
    B.label(c, 'FAKT', 685, 960, 78, CYAN, a_in, fnt='black', track=0)
    c.restore()
    ang = sin((s.t - s.t0) * 4.2) * 38 * (1 - 0.2 * s.k)
    c.save(); c.translate(475, 1250); c.rotate(ang)
    c.drawLine(0, 0, 0, -300, P(PAPIER, stroke=10)); c.drawCircle(0, 0, 26, P(PAPIER)); c.restore()
    look = 1 if sin((s.t - s.t0) * 4.2) > 0 else -1
    B.fisch(c, 475, 1180 + 10 * sin(s.t * 3), 0.55, s.t, blick=look)
    for i, x in enumerate((s.t0 + 0.5, s.t0 + 1.1, s.t0 + 1.7)):
        B.symbol(c, '?', 380 + i * 160, 1210, 100, x, s.t, GELB if i != 1 else CYAN)
    snd(s.t0 + 0.02, 'whoosh', 0.6)
    B.ende(c, s)
    B.titel(c, 'WAS GLAUBST DU?', 470, 520, 110, k=pop(s.t, T_GLAUBST - 0.25, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 4: Stempel MYTHOS – die Karte zerbricht
def e04(s):
    c = s.c; ts = s.t0 + 0.12
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 900, 0.06, 0.5)
    B.burst(c, s.t, ts, 470, 1010, ROT, n=18, r0=200, r1=480, dicke=14)
    B.karte(c, 90, 690, 760, 440, FLAECHE)                            # Karte bleibt ganz, der Stempel landet UNTER dem Schriftzug
    B.label(c, '3 SEKUNDEN', 470, 860, 110, PAPIER, fnt='black', track=0)
    B.ende(c, s)
    B.blitz(c, s.t, ts, ROT, 0.3, 0.55)
    B.stempel(c, 'MYTHOS', 470, 1060, pop(s.t, ts, 0.18, 'hit', 1.0), ROT, 120, -6)
    B.titel(c, 'EIN GROSSER', 470, 560, 110, k=pop(s.t, T_GROSSER - 0.3, 0.3, None), col=PAPIER)


# ---------------------------------------------------------------- 5 + 6: der Versuch – Hebel ins Becken, Drücken gibt Futter
def becken_szene(c, s, hebel_y, druck=0.0, fx=330, fy=1080, futter_k=None, blick=1):
    B.grund(c, s.t, ton='wasser', raster=False, licht=(540, 700))
    B.push(c, s, 540, 1000, 0.05, 0.8)
    B.becken(c, 60, 560, 830, 900, t=s.t)
    B.blasen(c, s.t, 8, vorn=False, x0=100, x1=850, y0=660, y1=1380, a=0.5)
    B.hebel(c, 620, hebel_y, 1.1, druck)
    if futter_k is not None:
        B.futter(c, 620, 1120, 8, futter_k, s.t)
    B.fisch(c, fx, fy, 0.85, s.t, blick=blick)
    B.blasen(c, s.t, 5, vorn=True, x0=80, x1=860, y0=600, y1=1500, a=0.4)
    B.ende(c, s)


def e05(s):
    hy = lerp(500, 1060, eo3(pr(s.t, s.t0 + 0.15, 0.7)))
    snd(s.t0 + 0.15, 'swipe', 0.7); snd(s.t0 + 0.85, 'thud', 0.5)
    becken_szene(s.c, s, hy, fx=lerp(-200, 300, eo3(pr(s.t, s.t0, 0.6))) + 80 * sin(s.t * 1.6), fy=1200 - 60 * sin(s.t * 2.1), blick=1 if cos(s.t * 1.6) > 0 else -1)
    B.burst(s.c, s.t, s.t0 + 0.85, 620, 1040, CYAN, r0=50, r1=180)
    B.symbol(s.c, '?', 300, 1060, 100, s.t0 + 1.2, s.t, CYAN, 'pop')
    B.titel(s.c, 'DER VERSUCH', 470, 470, 110, k=pop(s.t, s.t0 + 0.2, 0.3, None))


def e06(s):
    k = eio(pr(s.t, s.t0, 0.45)); tp = s.t0 + 0.45
    dr = 1.0 if 0 <= s.t - tp < 0.35 else 0.0
    snd(tp, 'tick', 1.0); snd(tp + 0.1, 'pop', 0.5)
    becken_szene(s.c, s, 1060, dr, fx=lerp(300, 450, k), fy=lerp(1200, 1150, k), futter_k=pr(s.t, tp, 0.9) if s.t >= tp else None)
    B.blitz(s.c, s.t, tp, GELB, 0.22, 0.35)
    B.burst(s.c, s.t, tp, 620, 1040, GELB, r0=60, r1=220)
    B.symbol(s.c, '!', 560, 1010, 120, tp - 0.1, s.t, GELB, None)
    B.einflug(s.c, 'HEBEL = FUTTER', 470, 470, 100, k=pop(s.t, T_FUTTER - 0.25, 0.35, None), von=1, col=GELB)


# ---------------------------------------------------------------- 7: der Tageskreis schließt sich bis auf eine Stunde
def e07(s):
    c = s.c
    B.grund(c, s.t, ton='zeit', licht=(540, 900)); B.push(c, s, 540, 960, 0.05, 0.9)
    f = eio(pr(s.t, s.t0 + 0.2, max(0.4, T_STUNDE - s.t0)))
    for i in range(int(f * 22)):
        snd(s.t0 + 0.2 + i * (T_STUNDE - s.t0) / 22, 'tick', 0.25) if i % 4 == 0 else None
    B.tageskreis(c, 470, 1010, 370, fenster=f)
    ang = radians(-90 + 360 * (s.t - s.t0) / 1.6)
    B.fisch(c, 470 + cos(ang) * 405, 1010 + sin(ang) * 405, 0.34, s.t, rot=(ang * 57.3 + 90))
    if f > 0.97:
        B.burst(c, s.t, T_STUNDE - 0.05, 470, 1380, GELB, r0=30, r1=160)
    B.teilchen(c, s.t, 16)
    B.ende(c, s)
    B.zaehler(c, 24, 1, f, 400, 520, 150, suffix=' STD.' if f < 0.97 else ' STUNDE')
    pop(s.t, T_STUNDE - 0.05, 0.3, 'thud', 0.6)


# ---------------------------------------------------------------- 8: genau zur richtigen Zeit – Zeiger trifft das Fenster, der Fisch drückt
def e08(s):
    c = s.c
    B.grund(c, s.t, ton='zeit', licht=(540, 900)); B.push(c, s, 540, 960, 0.05, 0.8)
    z = lerp(11.0, 13.3, eio(pr(s.t, s.t0, T_GENAU + 0.2 - s.t0)))
    B.tageskreis(c, 330, 820, 230, fenster=1.0, zeiger=z)
    treffer = s.t >= T_GENAU + 0.2
    B.karte(c, 610, 640, 400, 360, FLAECHE)
    B.hebel(c, 810, 920, 0.7, 1.0 if treffer and s.t < T_GENAU + 0.5 else 0.0)
    B.fisch(c, lerp(400, 770, eo3(pr(s.t, T_GENAU - 0.1, 0.3))), 1010, 0.42, s.t, rot=-10 if treffer else 0)
    B.burst(c, s.t, T_GENAU + 0.2, 810, 960, GELB, r0=40, r1=200)
    if treffer:
        k = eo3(pr(s.t, T_GENAU + 0.2, 0.3))
        p = skia.Path(); p.moveTo(660, 1130); p.lineTo(740, 1210); p.lineTo(900, 1040)
        c.drawPath(p, P(GELB, k, stroke=34))
    snd(T_GENAU + 0.2, 'ding', 0.9)
    B.ende(c, s)
    B.blitz(c, s.t, T_GENAU + 0.2, GELB, 0.25, 0.3)
    B.titel(c, 'PÜNKTLICH', 470, 560, 130, k=pop(s.t, T_ZEIT - 0.15, 0.3, None), col=PAPIER)


# ---------------------------------------------------------------- 9 + 10: Labyrinth – Wochen und Monate später
def e09(s):
    c = s.c
    B.grund(c, s.t, ton='wasser', licht=(540, 900)); B.push(c, s, 470, 1000, 0.05, 0.8)
    fx, fy = B.labyrinth(c, 66, 560, 92, eio(pr(s.t, s.t0 + 0.1, s.d - 0.1)), s.t)
    B.fisch(c, fx, fy, 0.3, s.t)
    for j, x in enumerate((0.25, 0.5, 0.75)):
        snd(s.t0 + 0.1 + x * (s.d - 0.1), 'tick', 0.4)
    B.burst(c, s.t, s.t1 - 0.35, 66 + 7.5 * 92, 560 + 7.5 * 92, CYAN, r0=30, r1=150)
    snd(s.t0 + 0.1, 'swipe', 0.5)
    B.ende(c, s)
    B.titel(c, 'LABYRINTH', 470, 470, 110, k=pop(s.t, s.t0 + 0.1, 0.3, None))


def e10(s):
    c = s.c; n = 4 + int(eio(pr(s.t, s.t0 + 0.1, T_MONATE + 0.2 - s.t0)) * 8)
    B.grund(c, s.t, ton='zeit', licht=(540, 900)); B.push(c, s, 470, 1000, 0.05, 0.8)
    for i in range(12):                                               # Wochen-Kacheln füllen sich, dann werden es Monate
        q, r = i % 4, i // 4
        an = i < n
        pk = 1.0 + 0.18 * (1 - eo3(pr(s.t, s.t0 + 0.1 + (i - 3) * (T_MONATE + 0.2 - s.t0 - 0.1) / 8, 0.2))) if i >= 4 and an else 1.0
        c.save(); c.translate(180 + q * 190, 780 + r * 190); c.scale(pk, pk); c.translate(-(180 + q * 190), -(780 + r * 190))
        rrect(c, 100 + q * 190, 700 + r * 190, 160, 160, 18, P(GELB if an else FLAECHE))
        c.restore()
        B.label(c, ('W%d' % (i + 1)) if i < 4 else ('M%d' % (i - 2)), 180 + q * 190, 800 + r * 190, 54, GRAPHIT if an else PAPIER, 1.0 if an else 0.4, fnt='black', track=0)
    B.fisch(c, 770 + 20 * sin(s.t * 2), 1290, 0.35, s.t)
    snd(s.t0 + 0.12, 'tick', 0.5); snd(T_MONATE, 'thud', 0.6)
    B.ende(c, s)
    B.einflug(c, 'MONATE SPÄTER', 470, 560, 120, pop(s.t, T_MONATE - 0.1, 0.35, None), von=-1, col=GELB)


# ---------------------------------------------------------------- 11 + 12: der Fischforscher – Jahre
def e11(s):
    c = s.c; k = eo3(pr(s.t, s.t0, 0.4))
    B.grund(c, s.t, ton='beleg', licht=(540, 900)); B.push(c, s, 470, 1000, 0.05, 0.8)
    c.save(); c.translate(0, (1 - k) * 300)
    B.karte(c, 120, 660, 700, 640, PAPIER, 22)
    B.label(c, 'STUDIE', 470, 760, 40, '#5a5a60', track=6)
    for i in range(6):
        c.drawRect(skia.Rect.MakeXYWH(190, 830 + i * 56, 560 - (i % 3) * 90, 18), P('#c9c4b8'))
    c.drawRect(skia.Rect.MakeXYWH(190, 830 + 2 * 56 - 8, 520 * eio(pr(s.t, T_BROWN - 0.2, 0.5)), 34), P(GELB, 0.6))
    c.restore()
    B.fisch(c, 760, 1260, 0.38, s.t, rot=-8)
    snd(s.t0 + 0.02, 'swipe', 0.6); snd(T_BROWN - 0.2, 'type', 0.5)
    B.ende(c, s)
    B.stempel(c, 'BELEGT', 610, 1180, pop(s.t, T_BROWN + 0.1, 0.2, 'hit', 0.7), CYAN, 80, -10)
    B.titel(c, 'FISCHFORSCHER', 470, 560, 110, k=pop(s.t, s.t0 + 0.1, 0.3, None))


def e12(s):
    c = s.c
    B.grund(c, s.t, ton='beleg', licht=(540, 900)); B.push(c, s, 470, 1000, 0.05, 0.8)
    B.label(c, '3 SEK.', 120, 840, 44, PAPIER, 0.7, 'l')
    rrect(c, 120, 870, 14, 70, 7, P(ROT))
    B.label(c, 'GEDÄCHTNIS', 120, 1215, 44, PAPIER, 0.7, 'l')
    L = 700 * eio(pr(s.t, s.t0 + 0.1, max(0.5, T_JAHRE + 0.1 - s.t0)))
    rrect(c, 120, 1040, max(20, L), 110, 18, P(GELB))
    if L > 600:
        c.drawPath(B._poly([(120 + L, 1030), (120 + L + 50, 1075), (120 + L, 1120)]), P(GELB))
    snd(s.t0 + 0.1, 'whoosh', 0.6)
    B.fisch(c, 120 + L - 40, 990, 0.4, s.t, rot=-6)
    for i in range(6):
        yy = 1050 + i * 16
        c.drawLine(120 + L - 260 - i * 40, yy, 120 + L - 120 - i * 40, yy, P(PAPIER, 0.4 * (1 - pr(s.t, T_JAHRE, 0.5)), stroke=4))
    B.burst(c, s.t, T_JAHRE - 0.1, 470, 560, GELB, r0=110, r1=210)
    B.ende(c, s)
    B.blitz(c, s.t, T_JAHRE - 0.1, GELB, 0.28, 0.35)
    B.stempel(c, 'JAHRE', 470, 560, pop(s.t, T_JAHRE - 0.1, 0.2, 'hit', 0.9), GELB, 130, -6)


# ---------------------------------------------------------------- 13 + 14: Mitmachen in den Kommentaren
def e13(s):
    c = s.c
    B.grund(c, s.t, ton='marke', licht=(540, 900)); B.push(c, s, 470, 1000, 0.05, 0.8)
    B.karte(c, 90, 840, 760, 150, FLAECHE, 75)
    msg = 'Wer vergisst mehr …'
    n = int(clamp((s.t - s.t0 - 0.2) / 1.0) * len(msg))
    if n:
        B.label(c, msg[:n], 150, 935, 52, PAPIER, 1.0, 'l', fnt='bold', track=0)
    if int(s.t * 2.5) % 2 == 0:
        c.drawRect(skia.Rect.MakeXYWH(150 + font('bold', 52).measureText(msg[:n]) + 6, 885, 5, 64), P(GELB))
    for i in range(0, n, 3):
        snd(s.t0 + 0.2 + i / len(msg), 'type', 0.3)
    B.ende(c, s)
    for i in range(5):
        t_h = s.t0 + 0.5 + i * 0.32
        if s.t >= t_h:
            kh = pr(s.t, t_h, 1.0)
            B.herz(c, 700 + (i % 3) * 50, 1130 - kh * 260, 26 * back(clamp(kh * 4), 1.6), ROT, 1 - kh)
            snd(t_h, 'pop', 0.3)
    B.titel(c, 'KOMMENTIER', 470, 560, 130, k=pop(s.t, T_KOMM - 0.2, 0.3, None), col=GELB)


def e14(s):
    c = s.c; tilt = eio(pr(s.t, T_GF9 - 0.1, 0.6)) * -9 + 7 * sin(pi * pr(s.t, T_DU - 0.05, 0.5)) + 3 * sin((s.t - T_GF9) * 12) * (1 - pr(s.t, T_GF9, 0.8)) * (s.t > T_GF9)
    B.grund(c, s.t, ton='du', licht=(540, 900)); B.push(c, s, 470, 1000, 0.05, 0.8)
    c.save(); c.translate(470, 1050); c.rotate(tilt)
    c.drawRect(skia.Rect.MakeXYWH(-380, -10, 760, 20), P(PAPIER, 0.85))
    B.karte(c, -400, -250, 300, 240, FLAECHE)
    text(c, 'DU', -250, -100, font('black', 110), P(PAPIER), 'c')
    B.karte(c, 100, -250, 300, 240, FLAECHE)
    B.fisch(c, 250, -130, 0.55, s.t)
    c.restore()
    c.drawPath(B._poly([(470, 1050), (420, 1260), (520, 1260)]), P(FLAECHE_L))
    snd(T_DU - 0.05, 'pop', 0.5); snd(T_GF9, 'thud', 0.6)
    B.ende(c, s)
    B.titel(c, 'DU ODER ER?', 470, 560, 140, k=pop(s.t, T_DU - 0.2, 0.3, None))


# ---------------------------------------------------------------- DREHBUCH
FILM = [
    E(e01, groesse='halbnah', ort='Countdown', verb='Der Countdown springt 3-2-1-0, die Gedankenblase des Fischs platzt', text='GOLDFISCH-GEDÄCHTNIS? · 3', ton='tick × 3 · hit', bild=0.0),
    E(e03, 'Mythos', 2, groesse='halbnah', ort='Urteil', verb='Zwei Karten schieben sich rein, die Nadel pendelt zwischen MYTHOS und FAKT', text='WAS GLAUBST DU?', ton='whoosh · tick', bild=0.8),
    E(e04, 'Mythos.', 3, groesse='nah', ort='Urteil', verb='Der Stempel MYTHOS knallt unter die Karte 3 SEKUNDEN, der Schriftzug bleibt frei lesbar', text='MYTHOS · EIN GROSSER', ton='hit', bild=0.75),
    E(e05, 'Forscher', 4, groesse='totale', ort='Becken', verb='Der Hebel fährt von oben ins Becken und rastet ein', text='DER VERSUCH', ton='swipe · thud', bild=0.8),
    E(e06, 'Drücken', 4, groesse='halbnah', ort='Becken', verb='Der Fisch stößt den Hebel, Futter rieselt', text='HEBEL = FUTTER', ton='tick · pop'),
    E(e07, 'Dann', 5, groesse='nah', ort='Tageskreis', verb='Der Tageskreis schließt sich bis auf ein gelbes Fenster', text='1 STUNDE AM TAG', ton='tick × 6 · thud', bild=0.9),
    E(e08, 'Die', 6, groesse='halbnah', ort='Tageskreis + Becken', verb='Der Zeiger läuft ins Fenster, der Fisch drückt, Haken', text='PÜNKTLICH', ton='ding', bild=0.85),
    E(e09, 'Labyrinthe', 7, groesse='drauf', ort='Labyrinth', verb='Der Fisch zieht eine gelbe Spur durchs Labyrinth zum Ziel', text='LABYRINTH', ton='swipe', bild=0.9),
    E(e10, 'Wochen', 7, groesse='halbnah', ort='Kalender', verb='Wochen-Kacheln leuchten auf, es werden Monate', text='MONATE SPÄTER', ton='tick · thud'),
    E(e11, 'Laut', 8, groesse='nah', ort='Studie', verb='Die Studienkarte fliegt rein, eine Zeile wird gelb markiert', text='FISCHFORSCHER', ton='swipe · type'),
    E(e12, 'reicht', 8, groesse='totale', ort='Vergleich', verb='Der Balken GEDÄCHTNIS schießt weit über die 3 Sekunden hinaus', text='ÜBER JAHRE', ton='whoosh · thud', bild=0.9),
    E(e13, 'Schreib', 9, groesse='halbnah', ort='Kommentar', verb='Ein Kommentar tippt sich selbst', text='KOMMENTIER', ton='type'),
    E(e14, 'Wer', 9, groesse='nah', ort='Waage', verb='Die Waage DU gegen Fisch kippt', text='DU ODER ER?', ton='pop · thud', bild=0.85),
    E(e15, 'Und', 10, groesse='totale', ort='Countdown', verb='Die 0 springt zurück auf 3, die Gedankenblase wächst nach (läuft in Bild 0)', text='GOLDFISCH-GEDÄCHTNIS?', ton='swipe', bild=0.5),
]

if __name__ == '__main__':
    main(FILM, SERIE, NAME)
