"""VORLAGE Stil A · Reihe „Kleingedruckt“ – Gutschein (Frist, Beleg, Stempel, Checkliste). MASTERPROMPT.md + WORKFLOW „STIL A“.
Quellen: § 195 BGB, § 199 Abs. 1 BGB (gesetze-im-internet.de); Verbraucherzentrale „Gutscheine: Wie lange sind sie gültig?“.
Muster für jede Kleingedruckt-Folge: Beleg groß im ersten Bild + Hook · Regel als Zähler/Zeitblöcke · Beleg-Detail mit Markierung ·
Frist/Kalender · Urteil-Stempel · Checkliste „so machst du's“ · Teilen · Loop.
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib'))
import studio as S              # noqa
from studio import *            # noqa
import beweis as B              # noqa
from beweis import GRAPHIT, FLAECHE, FLAECHE_L, PAPIER, GELB, ROT, CYAN, GRUEN   # noqa

SERIE, NAME = ('kleingedruckt', 5), 'Gutschein_A'
B.setup()
T = total()

T_GILT = wt('gilt', 1)
T_DREI2 = wt('drei', 2)
T_ENDE = wt('Ende', 3)
T_MAERZ = wt('März', 4)
T_SILV4 = wt('Silvester', 4)
T_SCHLUSS = wt('Schluss', 5)
T_VIER = wt('vier', 5)
T_JAHR6 = wt('Jahr', 6)
T_UNW = wt('unwirksam', 7)
T_DREI7 = wt('drei', 7)
T_KJ, T_DAZU, T_EINL = wt('Kaufjahr', 8), wt('dazurechnen', 8), wt('einlösen', 8)
T_SCHUB = wt('Gutschein-Schublade', 9)


def gutschein(c, x, y, w, k=1.0, rot=-4, klein='gültig 1 Jahr', rotzeile=False):
    h = w * 0.62
    B.beleg(c, x, y, w, h, 'GUTSCHEIN', [('gekauft 03/2023', None), (klein, ROT if rotzeile else None)], gross='50 €', kopfcol='#C8372D', a=k, rot=rot)


# ---------------------------------------------------------------- 1 + 13: Startbild = Loop-Ziel
def start_szene(c, s, tt):
    B.grund(c, s.t, ton=None, licht=(470, 820))
    z = 1.0 + 0.05 * (eio(clamp(tt / 0.8)) if tt >= 0 else eio(clamp(-tt / 1.2)))
    c.save(); c.translate(470, 980); c.scale(z, z); c.translate(-470, -980)
    gutschein(c, 90, 680 + 10 * sin(tt * 2.2), 760, rot=-4 + 1.6 * sin(tt * 1.7))
    B.ende(c, s)
    if tt >= 0:
        B.stempel(c, 'NUR BIS 31.12.', 470, 1290, pop(s.t, T_GILT, 0.2, 'hit', 0.9), ROT, 86, -5)
        B.blitz(c, s.t, T_GILT, ROT, 0.28, 0.4)
    B.hook(c, ['DEIN GUTSCHEIN', 'VON 2023?'], k=1.0, y=430, size=110, akzent='2023')


def e01(s):
    snd(0.0, 'swipe', 0.6)
    start_szene(s.c, s, s.lt)


def e13(s):
    snd(s.t1 - 0.6, 'swipe', 0.6)
    start_szene(s.c, s, s.t - s.t1)


# ---------------------------------------------------------------- 2: die Regel als Zähler
def e02(s):
    c = s.c
    B.grund(c, s.t, ton='zeit', licht=(470, 900)); B.push(c, s, 470, 950)
    B.jahre(c, 90, 900, 760, ['JAHR 1', 'JAHR 2', 'JAHR 3'], k=pr(s.t, T_DREI2 - 0.2, 0.9), hl=-1, h=150)
    B.ende(c, s)
    B.zaehler(c, 0, 3, pr(s.t, T_DREI2 - 0.2, 0.6), 470, 690, 230, suffix=' JAHRE')
    pop(s.t, T_DREI2, 0.3, 'thud', 0.7)
    B.titel(c, 'IN DER REGEL', 470, 470, 90, k=pop(s.t, s.t0 + 0.05, 0.3, None))


# ---------------------------------------------------------------- 3: Frist startet am Jahresende
def e03(s):
    c = s.c; k = eio(pr(s.t, s.t0 + 0.3, max(0.5, T_ENDE - s.t0)))
    B.grund(c, s.t, ton='zeit', licht=(470, 900)); B.push(c, s, 470, 950)
    B.burst(c, s.t, T_ENDE + 0.1, 850, 980, GELB, r0=40, r1=110)
    rrect(c, 90, 960, 760, 40, 20, P(FLAECHE_L)); rrect(c, 90, 960, 760 * k, 40, 20, P(GELB))
    c.drawCircle(90 + 760 * k, 980, 34, P(PAPIER))
    B.label(c, 'JAN', 90, 1110, 44, PAPIER, 0.7, 'l'); B.label(c, 'DEZ', 850, 1110, 44, PAPIER, 0.7, 'r')
    B.ende(c, s)
    B.titel(c, 'START: 31.12.', 470, 760, 140, k=pop(s.t, T_ENDE, 0.3, 'ding', 0.8), col=GELB)
    B.titel(c, 'NICHT AM KAUFTAG', 470, 470, 84, k=pop(s.t, s.t0 + 0.1, 0.3, None))


# ---------------------------------------------------------------- 4: Kassenbon mit Datum
def e04(s):
    c = s.c; k = eo3(pr(s.t, s.t0, 0.4))
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 950)
    c.save(); c.translate(0, (1 - k) * 300)
    B.beleg(c, 200, 620, 540, 600, 'KASSENBON', [('Geschenkgutschein  50,00', None), ('SUMME  50,00', None), ('', None), ('14.03.2023', GRAPHIT)], rot=-3)
    c.restore()
    if s.t > T_MAERZ:
        c.drawArc(skia.Rect.MakeXYWH(260, 965, 420, 86), -100, 370 * eo3(pr(s.t, T_MAERZ, 0.5)), False, P(ROT, stroke=9))
    B.ende(c, s)
    B.titel(c, 'MÄRZ 2023', 470, 470, 130, k=pop(s.t, T_MAERZ, 0.3, 'type', 0.6))


# ---------------------------------------------------------------- 5: Kalender – Silvester eingekreist
def e05(s):
    c = s.c
    B.grund(c, s.t, ton='zeit', licht=(470, 900)); B.push(c, s, 470, 950)
    B.burst(c, s.t, T_SILV4, 470, 940, ROT, r0=340, r1=470)
    B.karte(c, 150, 620, 640, 640, PAPIER, 24)
    rrect(c, 150, 620, 640, 150, 24, P(ROT)); c.drawRect(skia.Rect.MakeXYWH(150, 700, 640, 70), P(ROT))
    B.label(c, 'DEZEMBER 2023', 470, 718, 64, PAPIER, fnt='black', track=0)
    for i in range(31):
        q, r = i % 7, i // 7
        xx, yy = 205 + q * 88, 840 + r * 84
        B.label(c, str(i + 1), xx, yy, 40, GRAPHIT if i < 30 else ROT, 1.0 if i < 30 else 1.0, fnt='bold', track=0)
    if s.t > T_SILV4 - 0.05:
        c.drawCircle(205 + 2 * 88, 840 + 4 * 84 - 14, 46 * eo3(pr(s.t, T_SILV4 - 0.05, 0.3)) + 0.01, P(ROT, stroke=8))
    B.ende(c, s)
    B.titel(c, 'AB SILVESTER', 470, 470, 120, k=pop(s.t, T_SILV4 - 0.1, 0.3, 'ding', 0.8), col=GELB)


# ---------------------------------------------------------------- 6: drei Jahre später ist Schluss
def e06(s):
    c = s.c
    B.grund(c, s.t, ton='zeit', licht=(470, 900)); B.push(c, s, 470, 950)
    B.jahre(c, 90, 760, 760, ['2024', '2025', '2026'], k=pr(s.t, s.t0 + 0.05, max(0.4, T_SCHLUSS - s.t0 - 0.2)), hl=2, h=170)
    B.ende(c, s)
    B.blitz(c, s.t, T_SCHLUSS, ROT, 0.28, 0.45)
    B.stempel(c, 'SCHLUSS 31.12.2026', 470, 1180, pop(s.t, T_SCHLUSS, 0.2, 'hit', 0.9), ROT, 70, -5)
    B.titel(c, '3 JAHRE SPÄTER', 470, 470, 110, k=pop(s.t, s.t0 + 0.05, 0.3, None))


# ---------------------------------------------------------------- 7: noch vier Wochen
def e07(s):
    c = s.c; f = pr(s.t, s.t0 + 0.1, max(0.5, T_VIER + 0.3 - s.t0))
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 950)
    B.uhr(c, 470, 900, 240, 1 - f, bogen=1 - f * 0.92, col=ROT)
    B.ende(c, s)
    B.zaehler(c, 365, 28, f, 470, 560, 150, suffix=' TAGE', col=ROT if f > 0.95 else PAPIER)
    B.titel(c, 'NOCH 4 WOCHEN', 470, 1270, 92, k=pop(s.t, T_VIER, 0.3, 'thud', 0.7), col=GELB)


# ---------------------------------------------------------------- 8: steht ein kürzeres Datum drauf?
def e08(s):
    c = s.c
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 900, 0.07, 0.8)
    gutschein(c, 110, 700, 720, rot=-2, rotzeile=s.t > T_JAHR6 - 0.1)
    B.ende(c, s)
    B.symbol(c, '?', 760, 650, 130, T_JAHR6, s.t, ROT, 'pop')
    B.titel(c, 'NUR 1 JAHR?', 470, 470, 130, k=pop(s.t, T_JAHR6 - 0.15, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 9: Urteil – oft unwirksam
def e09(s):
    c = s.c; ts = T_UNW - 0.05
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 900, 0.06, 0.5)
    B.burst(c, s.t, ts, 470, 1170, ROT, n=18, r0=160, r1=380, dicke=14)
    gutschein(c, 110, 620, 720, rot=-2, rotzeile=True)
    B.ende(c, s)
    B.blitz(c, s.t, ts, ROT, 0.3, 0.55)
    B.stempel(c, 'UNWIRKSAM', 470, 1200, pop(s.t, ts, 0.18, 'hit', 1.0), ROT, 110, -6)
    B.titel(c, 'OFT', 470, 470, 130, k=pop(s.t, s.t0 + 0.05, 0.3, None))


# ---------------------------------------------------------------- 10: dann gelten die drei Jahre (Gesetz)
def e10(s):
    c = s.c; k = eo3(pr(s.t, s.t0, 0.4))
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 950)
    c.save(); c.translate(0, (1 - k) * 260)
    B.beleg(c, 150, 640, 640, 560, '§ 195 BGB', [('regelmäßige Verjährung', None), ('beträgt drei Jahre', GRAPHIT)], rot=2)
    c.restore()
    B.ende(c, s)
    B.stempel(c, 'GILT', 600, 1240, pop(s.t, T_DREI7, 0.2, 'hit', 0.7), GRUEN, 90, -8)
    B.titel(c, '3 JAHRE ZÄHLEN', 470, 470, 110, k=pop(s.t, T_DREI7 - 0.1, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 11: so geht's – Checkliste
def e11(s):
    c = s.c
    B.grund(c, s.t, ton='geld', licht=(470, 900)); B.push(c, s, 470, 950, 0.04)
    B.checkliste(c, 90, 700, ['KAUFJAHR SUCHEN', '+ 3 JAHRE', 'BIS 31.12. EINLÖSEN'], [T_KJ - 0.1, T_DAZU - 0.1, T_EINL - 0.4], s.t)
    B.ende(c, s)
    B.titel(c, 'SO GEHT\'S', 470, 470, 130, k=pop(s.t, s.t0 + 0.05, 0.3, None))


# ---------------------------------------------------------------- 12: teilen – die Gutschein-Schublade
def e12(s):
    c = s.c
    B.grund(c, s.t, ton='du', licht=(470, 900)); B.push(c, s, 470, 950)
    rrect(c, 110, 1060, 720, 260, 26, P('#5a3d2b')); rrect(c, 110, 1060, 720, 40, 20, P('#7a5640'))
    for i, (dx, rot_, col) in enumerate(((180, -12, '#C8372D'), (380, 6, '#2f7a63'), (560, -4, '#3d6ea8'))):
        kk = pr(s.t, s.t0 + 0.15 + i * 0.25, 0.4)
        c.save(); c.translate(110 + dx + 80, 1060 - 120 * eo3(kk)); c.rotate(rot_); rrect(c, -90, -55, 180, 110, 14, P(col)); c.restore()
        snd(s.t0 + 0.15 + i * 0.25, 'pop', 0.4)
    B.obj('schublade', 110, 880, 830, 1320)
    B.handy_teilen(c, 470 + 18 * sin(s.t * 3), 720 - 12 * abs(sin(s.t * 4)), 0.7, s.t)
    B.ende(c, s)
    B.titel(c, 'SCHICK DAS', 470, 470, 120, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GELB)


FILM = [
    E(e01, groesse='halbnah', ort='Gutschein', verb='Der Gutschein liegt groß im Bild, NUR BIS 31.12. knallt drauf', text='DEIN GUTSCHEIN VON 2023?', ton='swipe · hit', bild=0.0),
    E(e02, 'Gutscheine', 2, groesse='totale', ort='Regel', verb='Zähler läuft auf 3 JAHRE, drei Blöcke ploppen auf', text='3 JAHRE', ton='thud', bild=0.85),
    E(e03, 'Und', 3, groesse='halbnah', ort='Zeitleiste', verb='Leiste läuft von JAN bis DEZ, START: 31.12.', text='START: 31.12.', ton='ding', bild=0.85),
    E(e04, 'Gekauft', 4, groesse='nah', ort='Kassenbon', verb='Bon fliegt rein, Datum wird rot eingekreist', text='MÄRZ 2023', ton='type', bild=0.8),
    E(e05, 'Dann', 4, groesse='detail', ort='Kalender', verb='Der 31. Dezember wird eingekreist', text='AB SILVESTER', ton='ding'),
    E(e06, 'Drei', 5, groesse='totale', ort='Jahre', verb='2024–2026 ploppen auf, SCHLUSS-Stempel', text='SCHLUSS 31.12.2026', ton='hit', bild=0.85),
    E(e07, 'also', 5, groesse='halbnah', ort='Uhr', verb='Tage zählen von 365 auf 28 herunter', text='NOCH 4 WOCHEN', ton='thud', bild=0.8),
    E(e08, 'Steht', 6, groesse='nah', ort='Gutschein', verb='Zeile „gültig 1 Jahr“ wird rot, Fragezeichen', text='NUR 1 JAHR?', ton='pop'),
    E(e09, 'So', 7, groesse='nah', ort='Urteil', verb='Stempel UNWIRKSAM knallt', text='OFT UNWIRKSAM', ton='hit', bild=0.85),
    E(e10, 'dann', 7, groesse='halbnah', ort='Gesetz', verb='§ 195 BGB fliegt rein, Stempel GILT', text='3 JAHRE ZÄHLEN', ton='hit', bild=0.8),
    E(e11, 'Also', 8, groesse='totale', ort='Checkliste', verb='Drei Schritte mit Haken', text='SO GEHT\'S', ton='tick × 3', bild=0.85),
    E(e12, 'Schick', 9, groesse='halbnah', ort='Schublade', verb='Gutscheine springen aus der Schublade, Teilen-Handy', text='SCHICK DAS', ton='pop × 3', bild=0.8),
    E(e13, 'Und', 10, groesse='halbnah', ort='Gutschein', verb='zurück zum Startbild (Loop)', text='DEIN GUTSCHEIN VON 2023?', ton='swipe'),
]

if __name__ == '__main__':
    main(FILM, SERIE, NAME)
