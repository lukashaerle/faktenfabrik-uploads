"""VORLAGE Stil A · Reihe „Mach den Test“ – Stroop-Test (Mitmachen, Countdown, Auflösung). MASTERPROMPT.md + WORKFLOW „STIL A“.
Quellen: J. R. Stroop (1935), Studies of interference in serial verbal reactions (psychclassics.yorku.ca/Stroop);
C. M. MacLeod (1991), Psychological Bulletin 109(2), doi 10.1037/0033-2909.109.2.163.
Muster für jede Test-Folge: Test-Material groß im ersten Bild + Hook · Anleitung in einem Bild · Testrunde mit Zeitleiste (in der
Sprechpause aus recut.json) · Reaktion · zweite Runde schneller · Beleg · Erklärung als Bild · Vergleich · Kommentar-Bitte · Loop.
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib'))
import studio as S              # noqa
from studio import *            # noqa
import beweis as B              # noqa
from beweis import GRAPHIT, FLAECHE, FLAECHE_L, PAPIER, GELB, ROT, CYAN, GRUEN, BLAU   # noqa

SERIE, NAME = ('test', 4), 'Stroop_A'
B.setup()
T = total()

T_LOS = wt('Los!', 2)
T_GEST = wt('Gestolpert?', 3)
T_JETZT, T_SCHNELL = wt('Jetzt', 3), wt('schnell.', 3)
T_DAS4 = wt('Das', 4)
T_1935 = wt('1935.', 4)
T_AUTO = wt('automatisch', 5)
T_FUNKT = wt('funkt', 6)
T_LEICHT = wt('leicht.', 7)
T_SCHREIB = wt('Schreib', 8)

RUNDE = [('ROT', BLAU), ('BLAU', GELB), ('GELB', GRUEN), ('GRÜN', ROT)]
RUNDE2 = [('GELB', ROT), ('ROT', GRUEN), ('GRÜN', BLAU), ('BLAU', GELB), ('ROT', GELB), ('GRÜN', ROT)]


def vier_karten(c, t, k=1.0):
    for i, (w_, f_) in enumerate(RUNDE):
        q, r = i % 2, i // 2
        B.testwort(c, w_, f_, 265 + q * 410, 760 + r * 250 + 6 * sin(t * 2 + i), 110, k=clamp(k * 4 - i * 0.6))


# ---------------------------------------------------------------- 1 + 11: Startbild = Loop-Ziel
def start_szene(c, s, tt):
    B.grund(c, s.t, ton='du', licht=(470, 900))
    z = 1.0 + 0.05 * (eio(clamp(tt / 0.8)) if tt >= 0 else eio(clamp(-tt / 1.2)))
    c.save(); c.translate(470, 900); c.scale(z, z); c.translate(-470, -900)
    vier_karten(c, tt + 3)
    B.ende(c, s)                # ende() nimmt das save() oben zurück – KEIN eigenes restore() (sonst 4K-Startbild verkleinert)
    B.hook(c, ['WETTEN, DU', 'SCHAFFST ES NICHT?'], k=1.0, y=430, size=100, akzent='NICHT')


def e01(s):
    snd(0.0, 'swipe', 0.6)
    start_szene(s.c, s, s.lt)


def e11(s):
    snd(s.t1 - 0.6, 'swipe', 0.6)
    start_szene(s.c, s, s.t - s.t1)


# ---------------------------------------------------------------- 2: Anleitung – Farbe sagen, nicht das Wort
def e02(s):
    c = s.c
    B.grund(c, s.t, ton='du', licht=(470, 900)); B.push(c, s, 470, 950)
    B.testwort(c, 'ROT', BLAU, 470, 820, 170, k=pop(s.t, s.t0 + 0.05, 0.3, 'pop', 0.5))
    k2 = pr(s.t, wt('Farbe', 2) - 0.1, 0.4)
    if k2 > 0:
        c.drawLine(470, 900, 470, 900 + 120 * eo3(k2), P(PAPIER, k2, stroke=10))
        rrect(c, 330, 1040, 280, 120, 24, P(BLAU, k2))
        B.label(c, 'BLAU ✓', 470, 1120, 64, PAPIER, k2, fnt='black', track=0)
    B.ende(c, s)
    B.titel(c, 'SAG DIE FARBE', 470, 470, 120, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 3: Testrunde (läuft in der Sprechpause)
def runde(c, s, liste, t0, t1, titel):
    n = len(liste); d = (t1 - t0) / n
    i = min(n - 1, max(0, int((s.t - t0) / d)))
    for j in range(n):
        snd(t0 + j * d, 'tick', 0.8)
    B.grund(c, s.t, ton='du', licht=(470, 900)); B.push(c, s, 470, 900, 0.03, 0.4)
    B.leiste(c, 120, 1180, 700, pr(s.t, t0, t1 - t0), GELB if titel == 'LOS!' else ROT)
    B.label(c, '%d / %d' % (i + 1, n), 470, 1270, 48, PAPIER, 0.8)
    w_, f_ = liste[i]
    B.testwort(c, w_, f_, 470, 920, 220, k=clamp((s.t - (t0 + i * d)) / 0.12))
    B.ende(c, s)
    B.titel(c, titel, 470, 470, 140, k=1.0, col=GELB if titel == 'LOS!' else ROT)


def e03(s):
    runde(s.c, s, RUNDE, T_LOS + 0.45, T_GEST - 0.15, 'LOS!')


# ---------------------------------------------------------------- 4: gestolpert?
def e04(s):
    c = s.c
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 950)
    for i, (w_, f_) in enumerate(RUNDE):
        B.testwort(c, w_, f_, 265 + (i % 2) * 410, 820 + (i // 2) * 250, 90, k=1.0)
    for i in range(3):
        B.symbol(c, '?', 260 + i * 210, 1250, 110, s.t0 + 0.2 + i * 0.25, s.t, GELB if i != 1 else CYAN)
    B.ende(c, s)
    B.titel(c, 'GESTOLPERT?', 470, 470, 140, k=pop(s.t, s.t0, 0.3, 'thud', 0.7))


# ---------------------------------------------------------------- 5: doppelt so schnell
def e05(s):
    runde(s.c, s, RUNDE2, T_SCHNELL + 0.4, T_DAS4 - 0.15, '2× SCHNELLER')


# ---------------------------------------------------------------- 6: Beleg – Stroop 1935
def e06(s):
    c = s.c; k = eo3(pr(s.t, s.t0, 0.4))
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 950)
    c.save(); c.translate(0, (1 - k) * 260)
    B.beleg(c, 150, 640, 640, 560, 'STUDIE', [('J. R. Stroop', None), ('J. Exp. Psychology', None)], gross='1935', rot=-2)
    c.restore()
    B.ende(c, s)
    B.stempel(c, 'BELEGT', 620, 1250, pop(s.t, T_1935, 0.2, 'hit', 0.7), CYAN, 86, -8)
    B.titel(c, 'STROOP-EFFEKT', 470, 470, 120, k=pop(s.t, s.t0 + 0.1, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 7: dein Gehirn liest automatisch
def e07(s):
    c = s.c
    B.grund(c, s.t, ton='beleg', licht=(470, 900)); B.push(c, s, 470, 950)
    kl = eio(pr(s.t, s.t0 + 0.2, 0.5)); kf = eio(pr(s.t, s.t0 + 0.2, 2.6)); snd(s.t0 + 0.2, 'whoosh', 0.6)
    B.label(c, 'LESEN', 110, 840, 54, PAPIER, 0.9, 'l', fnt='black', track=0)
    rrect(c, 110, 870, 720, 70, 35, P(FLAECHE_L)); rrect(c, 110, 870, max(70, 720 * kl), 70, 35, P(GELB))
    B.label(c, 'FARBE ERKENNEN', 110, 1050, 54, PAPIER, 0.9, 'l', fnt='black', track=0)
    rrect(c, 110, 1080, 720, 70, 35, P(FLAECHE_L)); rrect(c, 110, 1080, max(70, 720 * kf), 70, 35, P(CYAN))
    B.burst(c, s.t, s.t0 + 0.7, 790, 905, GELB, r0=40, r1=120)
    B.ende(c, s)
    B.titel(c, 'AUTOMATISCH', 470, 470, 130, k=pop(s.t, T_AUTO - 0.1, 0.3, None), col=GELB)


# ---------------------------------------------------------------- 8: das Wort funkt dazwischen
def e08(s):
    c = s.c; tc = T_FUNKT
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 950, 0.06, 0.5)
    k = eio(pr(s.t, s.t0, max(0.3, tc - s.t0)))
    B.burst(c, s.t, tc, 470, 960, ROT, n=16, r0=80, r1=300)
    B.testwort(c, 'WORT', PAPIER, lerp(220, 320, k), 960, 86, k=clamp(k * 3), karte_bg=False)
    B.testwort(c, 'FARBE', CYAN, lerp(720, 620, k), 960, 86, k=clamp(k * 3), karte_bg=False)
    B.ende(c, s)
    B.blitz(c, s.t, tc, ROT, 0.25, 0.4)
    B.titel(c, 'KONFLIKT', 470, 470, 140, k=pop(s.t, tc, 0.3, 'hit', 0.8), col=ROT)


# ---------------------------------------------------------------- 9a: zum Vergleich – erst die schwere Karte
def e09a(s):
    c = s.c
    B.grund(c, s.t, ton='urteil', licht=(470, 900)); B.push(c, s, 470, 950)
    B.testwort(c, 'ROT', BLAU, 470, 900, 200, k=pop(s.t, s.t0 + 0.05, 0.3, 'pop', 0.5))
    B.ende(c, s)
    B.stempel(c, 'SCHWER', 470, 1210, pop(s.t, s.t0 + 0.4, 0.2, 'hit', 0.6), ROT, 90, -6)
    B.titel(c, 'ZUM VERGLEICH', 470, 470, 110, k=pop(s.t, s.t0 + 0.05, 0.3, None))


# ---------------------------------------------------------------- 9: Vergleich – passend ist leicht
def e09(s):
    c = s.c
    B.grund(c, s.t, ton='geld', licht=(470, 900)); B.push(c, s, 470, 950)
    for i, (w_, f_) in enumerate((('ROT', ROT), ('BLAU', BLAU), ('GELB', GELB), ('GRÜN', GRUEN))):
        B.testwort(c, w_, f_, 265 + (i % 2) * 410, 800 + (i // 2) * 250, 100, k=clamp((s.t - s.t0 - 0.1) * 3 - i * 0.5))
        snd(s.t0 + 0.1 + i / 6, 'pop', 0.4)
    B.ende(c, s)
    B.titel(c, 'PASST ZUSAMMEN', 470, 470, 110, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GRUEN)


# ---------------------------------------------------------------- 9c: leicht!
def e09c(s):
    c = s.c
    B.grund(c, s.t, ton='geld', licht=(470, 900)); B.push(c, s, 470, 950)
    B.burst(c, s.t, T_LEICHT - 0.1, 470, 900, GRUEN, r0=200, r1=380)
    k = eo3(pr(s.t, s.t0, 0.3))
    c.drawCircle(470, 900, 190 * k + 1, P(GRUEN))
    hk = skia.Path(); hk.moveTo(380, 905); hk.lineTo(450, 975); hk.lineTo(580, 830); c.drawPath(hk, P(PAPIER, k, stroke=34))
    B.obj('haken', 280, 710, 660, 1090)
    B.ende(c, s)
    B.stempel(c, 'LEICHT', 470, 1250, pop(s.t, T_LEICHT - 0.1, 0.2, 'hit', 0.7), GRUEN, 90, -6)


# ---------------------------------------------------------------- 10: Kommentar-Bitte
def e10(s):
    c = s.c
    B.grund(c, s.t, ton='marke', licht=(470, 900)); B.push(c, s, 470, 950)
    B.karte(c, 90, 840, 760, 150, FLAECHE, 75)
    msg = 'Ich bin 3× gestolpert …'
    n = int(clamp((s.t - s.t0 - 0.2) / 1.2) * len(msg))
    if n:
        B.label(c, msg[:n], 150, 935, 52, PAPIER, 1.0, 'l', fnt='bold', track=0)
    for i in range(0, n, 3):
        snd(s.t0 + 0.2 + i / len(msg) * 1.2, 'type', 0.3)
    for i in range(5):
        t_h = s.t0 + 0.6 + i * 0.3
        if s.t >= t_h:
            kh = pr(s.t, t_h, 1.0)
            B.herz(c, 700 + (i % 3) * 50, 1250 - kh * 200, 26 * back(clamp(kh * 4), 1.6), ROT, 1 - kh)
            snd(t_h, 'pop', 0.3)
    B.ende(c, s)
    B.titel(c, 'WIE OFT?', 470, 470, 140, k=pop(s.t, s.t0 + 0.05, 0.3, None), col=GELB)


FILM = [
    E(e01, groesse='halbnah', ort='Testkarten', verb='Vier Testkarten schweben, Hook groß darüber', text='WETTEN, DU SCHAFFST ES NICHT?', ton='swipe', bild=0.0),
    E(e02, 'Sag', 2, groesse='nah', ort='Anleitung', verb='ROT in Blau, Pfeil zur richtigen Antwort BLAU', text='SAG DIE FARBE', ton='pop', bild=0.85),
    E(e03, 'Los!', 2, groesse='nah', ort='Testrunde', verb='Vier Wörter nacheinander, Zeitleiste läuft', text='LOS!', ton='tick × 4', bild=0.6),
    E(e04, 'Gestolpert?', 3, groesse='totale', ort='Reaktion', verb='Fragezeichen ploppen auf', text='GESTOLPERT?', ton='thud · pop', bild=0.5),
    E(e05, 'schnell.', 3, groesse='nah', ort='Testrunde 2', verb='Sechs Wörter doppelt so schnell, rote Leiste', text='2× SCHNELLER', ton='tick × 6', bild=0.6),
    E(e06, 'Das', 4, groesse='halbnah', ort='Beleg', verb='Studie fliegt rein, Stempel BELEGT', text='STROOP-EFFEKT', ton='hit', bild=0.8),
    E(e07, 'Dein', 5, groesse='totale', ort='Gehirn', verb='Lesen-Balken schießt voll, Farbe-Balken zieht langsam nach', text='AUTOMATISCH', ton='–', bild=0.8),
    E(e08, 'Das', 6, groesse='nah', ort='Konflikt', verb='WORT und FARBE prallen aufeinander', text='KONFLIKT', ton='hit', bild=0.85),
    E(e09a, 'Zum', 7, groesse='nah', ort='Vergleich', verb='ROT in Blau, Stempel SCHWER', text='ZUM VERGLEICH', ton='pop · hit'),
    E(e09, 'Passen', 7, groesse='halbnah', ort='Vergleich', verb='Passende Karten, Stempel LEICHT', text='PASST ZUSAMMEN', ton='hit', bild=0.85),
    E(e09c, 'ist', 7, groesse='nah', ort='Haken', verb='Grüner Haken wächst, Stempel LEICHT', text='LEICHT', ton='hit'),
    E(e10, 'Schreib', 8, groesse='halbnah', ort='Kommentar', verb='Kommentar tippt sich, Herzen steigen', text='WIE OFT?', ton='type · pop', bild=0.7),
    E(e11, 'Und', 9, groesse='halbnah', ort='Testkarten', verb='zurück zum Startbild (Loop)', text='WETTEN, DU SCHAFFST ES NICHT?', ton='swipe'),
]

if __name__ == '__main__':
    main(FILM, SERIE, NAME)
