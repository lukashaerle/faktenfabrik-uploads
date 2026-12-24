# -*- coding: utf-8 -*-
"""Prüft die ersten drei Sekunden eines fertigen Videos (WORKFLOW T13): python3 system/t14/anfang.py <video.mp4> ["<erster Satz>"]
Misst, wie viel sich in der Bildmitte (y 480–1250, ohne Titel und Untertitel) alle 0,5 s ändert, und prüft den ersten Satz.
Eigene Werte: Texttafel „Geschenk kaputt?“ 1 %, „Promille-Regeln“ 3 %, „Radfahrer“ 5 %, Rüdiger 34–45 %. Unter 8 % steht das Bild praktisch still.
Bewegung allein macht keinen guten Anfang (die Radfahrer liefen trotzdem gut), ein Standbild verschenkt aber die Sekunden, in denen die meisten gehen."""
import os, re, subprocess, sys
import numpy as np
f = sys.argv[1]; W, H = 270, 480
roh = subprocess.run(['ffmpeg', '-v', 'error', '-t', '3.1', '-i', f, '-vf', f'fps=10,scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
B = np.frombuffer(roh, np.uint8).reshape(-1, H, W)[:, 120:313, 15:255].astype(np.int16)
z = [i for i in range(0, 31, 5) if i < len(B)]
w = [float((np.abs(B[b] - B[a]) > 22).mean() * 100) for a, b in zip(z, z[1:])]
print('Bildmitte, geändert je halbe Sekunde:', ' '.join(f'{x:.0f} %' for x in w), f'· Mittel {np.mean(w):.0f} %, schwächste Strecke {min(w):.0f} %')
fehler = []
if np.mean(w) < 8: fehler.append('In den ersten drei Sekunden steht das Bild fast still: Auftakt nach README Abschnitt 0 bauen')
if w and w[0] + w[1] < 8: fehler.append('In der ersten Sekunde passiert nichts')
if len(sys.argv) > 2:
    s = re.sub(r'^\s*(?:\[[a-z ]+\]\s*)*(?:prüfungsfrage\.\s*)?', '', sys.argv[2], flags=re.I)
    if re.match(r'^[^.!?…]*\?', s): fehler.append('Der erste Satz ist eine Frage')
print('ANFANG OK' if not fehler else 'ANFANG NACHBESSERN:\n  ' + '\n  '.join(fehler)); sys.exit(1 if fehler else 0)
