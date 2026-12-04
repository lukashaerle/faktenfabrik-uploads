"""E1-T5-C · Format C „Alltagsentscheidung“ · Tannenbaum im Auto: Fahne ja oder nein? (Experiment E1, Fr 04.12.2026 20:00).
Stil A, Vorlage beispiele/episode_a_gutschein.py. Quellen: § 22 Abs. 4 StVO (gesetze-im-internet.de) – bis 1,50 m nach hinten,
bis 100 km Strecke bis 3 m; mehr als 1 m über die Rückstrahler hinaus: hellrote Fahne mind. 30 × 30 cm, wenn nötig rote Leuchte
und roter Rückstrahler; 25 € laut ADAC Nordrhein (05.12.2025) und ADAC Nordbayern (09.12.2021).
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib'))
import studio as S              # noqa
from studio import *            # noqa
import beweis as B              # noqa
from beweis import GRAPHIT, FLAECHE, FLAECHE_L, PAPIER, GELB, ROT, CYAN, GRUEN   # noqa

SERIE, NAME = ('wenn–dann', None), 'Tannenbaum_E1'
B.setup()
T = total()

T_ZAHLST = wt('zahlst', 1)
T_LAGE, T_SPITZE = wt('Lage', 2), wt('Spitze', 2)
T_HOECHST, T_KEINE = wt('höchstens', 3), wt('keine', 3)
T_MEHR4, T_FAHNE4 = wt('mehr', 4), wt('hellrote', 4)
T_DREISSIG, T_ZENTI = wt('dreißig', 5), wt('Zentimeter', 5)
T_FUENFUNDZ = wt('fünfundzwanzig', 6)
T_DUNKEL, T_LEUCHTE, T_RUECK = wt('dunkel', 7), wt('Leuchte', 7), wt('Rückstrahler', 7)
T_EINEINHALB, T_GEHEN, T_HUNDERT = wt('eineinhalb', 8), wt('gehen', 8), wt('hundert', 8)
T_SPEICHER = wt('Speicher', 9)

XR, PXM = 560, 220          # Heck (Rückstrahler) bei x = 560, 1 Meter = 220 px


# ---------------------------------------------------------------- eigene Gegenstände
def auto(c, y, a=1.0, dunkel=0.0, licht=0.0, name='Auto'):
    """Kombi von der Seite, Front links, Heck (mit Rückstrahler) bei XR. y = Unterkante der Räder."""
    body = '#4d6a8f' if dunkel < 0.5 else '#2c3d52'
    rrect(c, 70, y - 230, XR - 70, 150, 34, P(body, a))
    p = skia.Path(); p.moveTo(170, y - 230); p.lineTo(250, y - 330); p.lineTo(XR - 40, y - 330); p.lineTo(XR - 10, y - 230); p.close()
    c.drawPath(p, P(body, a))
    for x0, x1 in ((265, 380), (395, XR - 50)):
        q = skia.Path(); q.moveTo(x0 - (10 if x0 == 265 else 0), y - 240); q.lineTo(x0 + (20 if x0 == 265 else 0), y - 312); q.lineTo(x1, y - 312); q.lineTo(x1 + (20 if x1 > 400 else 0), y - 240); q.close()
        c.drawPath(q, P('#9fc3e6' if dunkel < 0.5 else '#3b4f66', a))
    for wx in (180, XR - 110):
        c.drawCircle(wx, y - 60, 60, P('#1b1d22', a)); c.drawCircle(wx, y - 60, 28, P('#9a9ea6', a))
    rrect(c, XR - 22, y - 200, 18, 44, 6, P('#ff5a4a' if licht else '#c0392b', a))     # Rückstrahler / Rücklicht am Heck
    if licht:
        c.drawCircle(XR - 13, y - 178, 60, P('#ff3b30', 0.25 * licht * a))
    B.obj(name, 70, y - 330, XR, y)


def baum(c, y, ueber, a=1.0, fahne=0.0, leuchte=0.0, t=0.0, strahler=0.0):
    """Liegender Tannenbaum auf dem Heck; ueber = Überstand hinter dem Heck in Metern."""
    tip = XR + ueber * PXM
    base = 330
    c.drawRect(skia.Rect.MakeLTRB(base - 40, y - 268, base + 10, y - 252), P('#6b4a2b', a))
    n = 5
    for i in range(n):
        x0 = base + (tip - base) * i / n; x1 = base + (tip - base) * (i + 1.25) / n
        hh = 90 * (1 - i / (n + 0.6))
        c.drawPath(B._poly([(x0, y - 260 - hh), (x0, y - 260 + hh), (min(x1, tip), y - 260)]), P('#2f8f4e' if i % 2 == 0 else '#277a42', a))
    if fahne > 0:
        k = eo3(clamp(fahne)); fx = tip - 8
        c.drawLine(fx, y - 262, fx, y - 262 + 40 * k, P('#555555', a, stroke=4))
        c.save(); c.translate(fx, y - 222); c.rotate(4 * sin(t * 7))
        c.drawRect(skia.Rect.MakeXYWH(-36 * k, 0, 72 * k, 66 * k), P('#ff3b30', a))
        c.restore()
    if leuchte > 0:
        c.drawCircle(tip - 8, y - 140, 16, P('#ff3b30', a)); c.drawCircle(tip - 8, y - 140, 60, P('#ff3b30', 0.3 * leuchte * a))
    if strahler > 0:
        kk = eo3(clamp(strahler)); rrect(c, tip - 22, y - 108, 28, 28 * kk + 0.1, 6, P('#d62f22', a)); c.drawCircle(tip - 8, y - 94, 34, P('#ff6b5e', 0.25 * kk * a))
    B.obj('Baum', base - 40, y - 360, tip + 40, y - 120)


def massband(c, y, bis, col=GELB, a=1.0, ziel=None):
    """Maßband ab dem Heck; bis = gemessene Länge in Metern. Beschriftungen unter dem Band."""
    rrect(c, XR, y, max(4, bis * PXM), 26, 6, P(col, a))
    for m in range(0, 4):
        x = XR + m * 0.5 * PXM
        if m * 0.5 <= bis + 0.01:
            c.drawLine(x, y, x, y + 26, P(GRAPHIT, a, stroke=4))
    B.obj('Maßband', XR, y, XR + max(4, bis * PXM), y + 26)


def boden(c, y):
    c.drawRect(skia.Rect.MakeXYWH(40, y, 900, 6), P(PAPIER, 0.18))


# ---------------------------------------------------------------- 1 + 11: Startbild = Loop-Ziel
def start_szene(c, s, tt):
    t = s.t
    B.grund(c, s.t, ton=None, licht=(470, 900))
    ue = 1.25
    m = eo3(pr(t, 0.0, 0.7)) if tt >= 0 else 1.0 - eio(clamp(-tt / 1.0))
    z = 1.0 + 0.06 * (eio(clamp(tt / 0.8)) if tt >= 0 else eio(clamp(-tt / 1.2)))
    c.save(); c.translate(470, 1100); c.scale(z, z); c.translate(-470, -1100)
    boden(c, 1180)
    auto(c, 1180)
    baum(c, 1180, ue, t=t)
    # (die Zoom-Ebene schließt B.ende)
    massband(c, 1210, ue * m, col=ROT if ue * m > 1.0 else GELB)
    B.label(c, ('%.2f M' % (ue * m)).replace('.', ','), XR + 140, 1290, 50, ROT if ue * m > 1.0 else PAPIER, fnt='black', track=0)
    B.ende(c, s)
    if tt >= 0:
        B.burst(c, t, T_ZAHLST, 800, 880, ROT, r0=60, r1=200)
        B.blitz(c, t, T_ZAHLST, ROT, 0.25, 0.35)
    B.hook(c, ['MEHR ALS', '1 METER?'], k=1.0, y=440, size=120, akzent='1 METER')


def e01(s):
    snd(0.05, 'swipe', 0.6); snd(T_ZAHLST, 'hit', 0.8)
    start_szene(s.c, s, s.lt)


def e11(s):
    snd(s.t1 - 0.6, 'swipe', 0.6)
    start_szene(s.c, s, s.t - s.t1)


# ---------------------------------------------------------------- 2: die Lage – Baum im Kofferraum
def e02(s):
    c = s.c; k = eo3(pr(s.t, s.t0, 0.5))
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 950)
    boden(c, 1180)
    auto(c, 1180)
    baum(c, 1180, 0.9 * eo3(pr(s.t, T_SPITZE - 0.2, 0.7)))
    snd(T_SPITZE - 0.2, 'whoosh', 0.6)
    B.ende(c, s)
    B.titel(c, 'DIE LAGE', 470, 500, 130, k=pop(s.t, T_LAGE - 0.1, 0.3, None), col=GELB)
    B.titel(c, 'SPITZE HINTEN RAUS', 470, 640, 72, k=pop(s.t, T_SPITZE, 0.3, None))


# ---------------------------------------------------------------- 3: bis 1 Meter – keine Fahne
def e03(s):
    c = s.c
    B.grund(c, s.t, ton='geld', licht=(470, 900)); B.push(c, s, 470, 950)
    ue = 1.0 * eio(pr(s.t, s.t0 + 0.1, max(0.5, T_KEINE - s.t0 - 0.2)))
    boden(c, 1180); auto(c, 1180); baum(c, 1180, max(0.15, ue)); massband(c, 1210, ue, col=GRUEN)
    B.label(c, ('%.2f M' % ue).replace('.', ','), XR + 110, 1290, 50, GRUEN, fnt='black', track=0)
    if s.t > T_KEINE:
        kk = eo3(pr(s.t, T_KEINE, 0.3))
        p = skia.Path(); p.moveTo(700, 760); p.lineTo(770, 830); p.lineTo(900, 680)
        c.drawPath(p, P(GRUEN, kk, stroke=30))
    snd(T_KEINE, 'ding', 0.8)
    B.ende(c, s)
    B.titel(c, 'BIS 1 M', 470, 480, 130, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GRUEN)
    B.titel(c, 'KEINE FAHNE', 330, 640, 84, k=pop(s.t, T_KEINE, 0.3, None))


# ---------------------------------------------------------------- 4: mehr als 1 Meter – hellrote Fahne
def e04(s):
    c = s.c
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 950)
    ue = lerp(1.0, 1.4, eio(pr(s.t, s.t0 + 0.1, max(0.5, T_MEHR4 + 0.8 - s.t0))))
    boden(c, 1180); auto(c, 1180); baum(c, 1180, ue, fahne=pr(s.t, T_FAHNE4, 0.35), t=s.t); massband(c, 1210, ue, col=ROT)
    B.label(c, ('%.2f M' % ue).replace('.', ','), XR + 160, 1290, 50, ROT, fnt='black', track=0)
    B.burst(c, s.t, T_FAHNE4 + 0.1, 860, 960, ROT, r0=50, r1=170)
    snd(T_FAHNE4 + 0.1, 'pop', 0.8)
    B.ende(c, s)
    B.titel(c, 'ÜBER 1 M', 470, 480, 130, k=pop(s.t, T_MEHR4 - 0.1, 0.3, None), col=ROT)
    B.titel(c, 'FAHNE DRAN', 470, 630, 90, k=pop(s.t, T_FAHNE4, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 5: 30 × 30 cm
def e05(s):
    c = s.c
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 950)
    k = eo3(pr(s.t, s.t0, 0.4)); sw = 380 * k
    c.drawLine(300, 760, 300, 1260, P('#777777', stroke=10))
    c.save(); c.translate(300, 770); c.rotate(2 * sin(s.t * 5))
    c.drawRect(skia.Rect.MakeXYWH(0, 0, sw, sw), P('#ff3b30'))
    c.restore()
    B.obj('Fahne', 290, 760, 690, 1260)
    ka = eo3(pr(s.t, T_DREISSIG - 0.1, 0.3)); kb = eo3(pr(s.t, wt('dreißig', 5, 1) - 0.1, 0.3))
    if ka > 0:
        c.drawLine(300, 1180, 300 + 380 * ka, 1180, P(GELB, stroke=8))
    if kb > 0:
        c.drawLine(255, 770, 255, 770 + 380 * kb, P(GELB, stroke=8))
    B.label(c, '30 CM', 490, 1240, 50, GELB, ka, fnt='black', track=0)
    B.label(c, '30 CM', 235, 980, 50, GELB, kb, 'r', fnt='black', track=0)
    snd(T_DREISSIG, 'tick', 0.7); snd(wt('dreißig', 5, 1), 'tick', 0.7)
    B.ende(c, s)
    B.titel(c, 'MINDESTENS', 470, 480, 110, k=pop(s.t, s.t0 + 0.05, 0.3, None))
    B.titel(c, '30 × 30 CM', 470, 620, 100, k=pop(s.t, T_ZENTI, 0.3, 'thud', 0.6), col=GELB)


# ---------------------------------------------------------------- 6: ohne Fahne 25 Euro
def e06(s):
    c = s.c; ts = T_FUENFUNDZ
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 900, 0.06, 0.5)
    B.burst(c, s.t, ts, 470, 1060, ROT, n=18, r0=160, r1=380, dicke=14)
    B.beleg(c, 200, 700, 540, 520, 'VERWARNUNG', [('Ladung über 1 m', None), ('ohne Kennzeichnung', ROT)], rot=-3, gross=None)
    B.ende(c, s)
    B.blitz(c, s.t, ts, ROT, 0.3, 0.55)
    B.stempel(c, '25 €', 470, 1190, pop(s.t, ts, 0.18, 'hit', 1.0), ROT, 120, -6)
    B.titel(c, 'OHNE FAHNE', 470, 520, 120, k=pop(s.t, s.t0 + 0.05, 0.3, None))


# ---------------------------------------------------------------- 7: im Dunkeln – rote Leuchte und Rückstrahler
def e07(s):
    c = s.c
    B.grund(c, s.t, ton='wasser', licht=(470, 900)); B.push(c, s, 470, 950)
    d = eio(pr(s.t, T_DUNKEL - 0.1, 0.5))
    c.drawRect(skia.Rect.MakeXYWH(0, 0, 1080, 1920), P('#05070c', 0.55 * d))
    boden(c, 1180); auto(c, 1180, dunkel=d); baum(c, 1180, 1.3, fahne=1.0, leuchte=pr(s.t, T_LEUCHTE, 0.3), t=s.t, strahler=pr(s.t, T_RUECK, 0.3))
    snd(T_LEUCHTE, 'ding', 0.6); snd(T_RUECK, 'pop', 0.6)
    B.ende(c, s)
    B.titel(c, 'IM DUNKELN', 470, 480, 120, k=pop(s.t, T_DUNKEL - 0.1, 0.3, None), col=GELB)
    B.titel(c, '+ ROTE LEUCHTE', 470, 620, 80, k=pop(s.t, T_LEUCHTE - 0.1, 0.3, None), col=ROT)
    B.titel(c, '+ RÜCKSTRAHLER', 470, 730, 80, k=pop(s.t, T_RUECK - 0.1, 0.3, None), col=ROT)


# ---------------------------------------------------------------- 8: höchstens 1,50 m
def e08(s):
    c = s.c
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 950)
    ue = lerp(1.0, 1.5, eio(pr(s.t, s.t0 + 0.1, max(0.5, T_EINEINHALB + 0.4 - s.t0))))
    boden(c, 1180); auto(c, 1180); baum(c, 1180, ue, fahne=1.0, t=s.t); massband(c, 1210, ue, col=ROT)
    B.label(c, ('%.2f M' % ue).replace('.', ','), XR + 165, 1290, 50, ROT, fnt='black', track=0)
    snd(T_EINEINHALB, 'thud', 0.7)
    B.ende(c, s)
    B.zaehler(c, 100, 150, pr(s.t, s.t0 + 0.1, max(0.5, T_EINEINHALB + 0.4 - s.t0)), 470, 560, 150, suffix=' CM', col=GELB)


# ---------------------------------------------------------------- 9: nur auf Strecken bis 100 km
def e09(s):
    c = s.c
    B.grund(c, s.t, ton='zeit', licht=(470, 900)); B.push(c, s, 470, 950)
    f = eio(pr(s.t, s.t0 + 0.1, max(0.5, T_HUNDERT + 0.4 - s.t0)))
    B.burst(c, s.t, T_HUNDERT + 0.3, 740, 1015, GELB, r0=40, r1=80)
    B.leiste(c, 160, 1000, 580, f, col=GELB, h=30)
    c.drawCircle(160, 1015, 26, P(PAPIER)); c.drawCircle(740, 1015, 26, P(GELB if f > 0.97 else FLAECHE_L))
    B.label(c, 'START', 200, 1120, 44, PAPIER, 0.8, fnt='black', track=0)
    B.label(c, '100 KM', 680, 1120, 44, GELB, 0.8 + 0.2 * (f > 0.97), fnt='black', track=0)
    for i in range(5):
        snd(s.t0 + 0.1 + i * 0.35, 'tick', 0.3)
    B.ende(c, s)
    B.titel(c, 'MEHR ALS 1,50 M?', 470, 500, 96, k=pop(s.t, s.t0 + 0.05, 0.3, None))
    B.titel(c, 'NUR BIS 100 KM', 470, 760, 110, k=pop(s.t, T_HUNDERT, 0.3, 'ding', 0.8), col=GELB)
    B.label(c, 'dann bis 3 m', 470, 1250, 50, PAPIER, eo3(pr(s.t, T_HUNDERT + 0.2, 0.3)), fnt='bold', track=0)


# ---------------------------------------------------------------- 10: speichern – Merkliste (Marke)
def e10(s):
    c = s.c
    B.grund(c, s.t, ton='marke', licht=(470, 900)); B.push(c, s, 470, 950, 0.04)
    t0 = s.t0
    B.checkliste(c, 90, 680, ['BIS 1 M: OK', 'ÜBER 1 M: FAHNE', 'ÜBER 1,5 M: MAX. 100 KM'], [t0 + 0.1, t0 + 0.6, t0 + 1.1], s.t)
    B.ende(c, s)
    B.titel(c, 'SPEICHER DIR DAS', 470, 480, 100, k=pop(s.t, T_SPEICHER - 0.05, 0.3, 'pop', 0.6), col=GELB)


FILM = [
    E(e01, groesse='halbnah', ort='Auto mit Baum', verb='Das Maßband fährt hinter dem Heck aus, 1,25 M wird rot', text='MEHR ALS 1 METER?', ton='swipe · hit', bild=0.0),
    E(e02, 'Die', 2, groesse='totale', ort='Kofferraum', verb='Die Baumspitze schiebt sich hinten raus', text='DIE LAGE', ton='whoosh', bild=0.85),
    E(e03, 'Wenn', 3, groesse='halbnah', ort='Maßband grün', verb='Maßband bis 1 m grün, Haken', text='BIS 1 M · KEINE FAHNE', ton='ding', bild=0.9),
    E(e04, 'Wenn', 4, groesse='nah', ort='Maßband rot', verb='Überstand wächst über 1 m, die Fahne klappt auf', text='ÜBER 1 M · FAHNE DRAN', ton='pop', bild=0.9),
    E(e05, 'Mindestens', 5, groesse='detail', ort='Fahne', verb='Die Fahne wächst, Maßpfeile 30 × 30', text='30 × 30 CM', ton='tick · thud', bild=0.9),
    E(e06, 'Ohne', 6, groesse='nah', ort='Verwarnung', verb='Verwarnungszettel, Stempel 25 € knallt', text='OHNE FAHNE · 25 €', ton='hit', bild=0.85),
    E(e07, 'Wenn', 7, groesse='totale', ort='Nacht', verb='Es wird dunkel, rote Leuchte und Rückstrahler gehen an', text='IM DUNKELN', ton='ding · pop', bild=0.9),
    E(e08, 'Und', 8, groesse='halbnah', ort='Maßband 1,50', verb='Überstand wächst bis 1,50 m', text='150 CM', ton='thud', bild=0.9),
    E(e09, 'gehen', 8, groesse='totale', ort='Strecke', verb='Streckenleiste läuft bis 100 KM', text='NUR BIS 100 KM', ton='tick · ding', bild=0.9),
    E(e10, 'Speicher', 9, groesse='halbnah', ort='Merkliste (Marke)', verb='Drei Regeln mit Haken', text='SPEICHER DIR DAS', ton='pop · tick', bild=0.9),
    E(e11, 'Denn', 10, groesse='halbnah', ort='Auto mit Baum', verb='zurück zum Startbild (Loop)', text='MEHR ALS 1 METER?', ton='swipe'),
]

if __name__ == '__main__':
    main(FILM, SERIE, NAME)
