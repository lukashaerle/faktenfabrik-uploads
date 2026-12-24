# Nachgerechnet – Bauanleitung (neu am 24.12.2026)

Auslöser: Lukas, 24.12.2026, 16:08: „die videos sind so trocken da wird jeder weiterswipen“. Erste Folge: **„Dein Haus fliegt“**, Ordner `system/ruediger/ep_2026-12-25_haus/`, Slot 25.12.2026, 11:30.

**Idee in einem Satz:** Ein Wunsch wird mit echten Zahlen durchgerechnet und dabei von Satz zu Satz absurder, bis am Ende Rüdiger profitiert.

## 1. Warum dieses Format (abgelesen am 24.12.2026, 16:10–16:30 Uhr, direkt auf den Profilseiten)

| Kanal | Machart | Videos | mittlere Aufrufe (Median) | Spitze |
|---|---|---|---|---|
| malkurzgesagt (Instagram, 44.600 Follower) | 3D-Satire, kolossales Ding in deutscher Wohnstraße | 42 | 424.500 | 2,6 Mio. |
| „Meine Güte“ (YouTube, 2.440 Abos) | absurde Geschichte | 12 | 33.900 | 596.000 |
| „Meine Güte“ (derselbe Kanal) | Fakten erklärt | 10 | 4.300 | – |
| „Was wäre wenn?“ (YouTube, 7.770 Abos) | Gedankenspiel | 54 lesbare von 91 | 35.600 | 403.000 |
| causafilms3d (Instagram) | schönere 3D-Grafik, aber Regeln erklärt | 13 | 12.500 | 63.000 |
| „wasdannpassiert“ (YouTube, 141 Abos) | Infografik erklärt | 16 | 1.300 | – |
| „wasdannpassiert“ (derselbe Kanal) | 3D, Du-Sicht, laufender Zähler | 2 | – | 205.600 und 56.100 |
| Faktenfabrik (YouTube) | bisher | alle | 1.066 | – |

**Grenzen:** Das sind Kanäle, die man findet, weil sie gut laufen. Viele Nachmacher liegen auch mit 3D-Satire nur bei 1.000 bis 5.000, und malkurzgesagt kommt auf YouTube meist nur auf 1.400 bis 13.000. Das Format erhöht die Chance, es garantiert nichts.

3D allein reicht nicht: causafilms3d erklärt dieselben Regeln in besserer Grafik und liegt bei einem Bruchteil von malkurzgesagt.

Gemeinsam haben die Treffer: unmögliches Bild an einem normalen Ort in Bild 0 · „Aber … also …“ statt Aufzählung · jede Stufe größer · mitlaufende Zahl · Wendung am Schluss · alle 1 bis 2 Sekunden ein neues Bild.

## 2. Skript (rund 145 Wörter, 58 s Aufnahme, 55–57 s Video)

1. **Ergebnis zuerst:** „Dein Haus fliegt. An zwei Komma acht Millionen Drohnen. Angefangen hat es mit einer.“ Aussage, nie Frage. Titel im Bild ist die Frage („WIE VIELE DROHNEN BRAUCHT DEIN HAUS?“).
2. **Kleinste Einheit mit Beleg:** eine echte, belegte Zahl, sofort anfassbar („181 Gramm. Eine Tafel Schokolade. Eine zweite schafft sie nicht.“).
3. **Kette:** Also du (442) → aber kalt → also das Auto (8.300) → aber Klo → also das Haus (500 Tonnen, mit Keller).
4. **Eine echte Regel bremst** („Aber auf jede Drohne muss deine Nummer. Ist Vorschrift. Du klebst bis Juni.“).
5. **Folge für alle anderen** (Stadt wird mittags dunkel), **Scheiß Rüdiger ruft jemanden**, zweite echte Regel („Erlaubt sind 120 Meter. Du hängst auf 119.“).
6. **Es geht schief** (Akku), **Pointe:** Rüdiger gewinnt, wo man es nicht erwartet („Verlangt jetzt Miete.“). Danach eine kurze Frage im Bild, rund 2 s.

Sätze mit 2 bis 8 Wörtern. Jede Zahl mit Quelle, Beispielwerte in der Beschreibung als solche nennen. Rechnung vor der Aufnahme per Skript nachrechnen (`texte_bauen.py`). Ein Gedankenspiel als solches kennzeichnen und dazuschreiben, was in echt verboten ist. Keine Marken, keine Verletzten, nichts zum Nachmachen.

Stimme: Christian Plasa (`nsFsExJHz4xV1sOX6Kdn`, `eleven_v4`), genau eine Aufnahme (rund 550 Credits), Abspielen mit Faktor 1,06.

## 3. Bild

- Welt, Figuren, Straße wie Rüdiger (`city.js`, `figuren.js`), dazu `welt.js` im Folgenordner: Haus mit offenem Keller, Drohnen (einzeln, Schwarm, geschlossene Decke), Seile, Wohnzimmer, Zollstock, Leiter.
- „Du“ = `macheDu({ bart, kalt, not })`: Bademantel, Hausschuhe, Kaffeetasse. Bleibt die Hauptfigur der Reihe.
- `FIG.person` kann seit 24.12. zusätzlich `mund`, `braue`, `lang`, `glatt`, `schal` (siehe Kommentar in `figuren.js`).
- **Bildaufteilung:** Kopfzeile y 205, Zähler y 252–374, Handlung y 400–1170, Untertitel höchstens zwei Zeilen bis y 1330. `KB(kamera, punkt, fov, y, x)` legt einen Punkt genau an eine Bildstelle; damit sitzt kein Gesicht hinter der Schrift.
- 36 bis 40 Einstellungen, 0,8 bis 2,3 s, jede stellt ihre Szene selbst hin (`reset()` räumt vorher auf). In jeder passiert etwas, das man ohne Ton versteht.
- **Kleine Gags am Rand** (kosten kaum Zeit, bringen Kommentare): „BESETZT“ am Klofenster, Krähe mit Schal kommt zweimal vor, das Loch wird zum Teich mit Ente.
- Himmel als Kuppel in Nebelfarbe, sonst steht am Horizont eine Kante.

## 4. Ablauf und Zeiten

```
python3 ton_bauen.py            # Schnitte, Effekte, Musik, Summen aus words.json
python3 ../klang_haus.py .      # eigene Geräusche und Summ-Spur
python3 ../mix2.py .            # Mischung, −14 LUFS
K=0.5 EP=ep_… node schnitte.mjs x 0.5     # schnelle Standbilder in halber Größe
EP=ep_… PORT=… node segmente.mjs alle      # zwei Läufe nebeneinander
```
Rendern rund 25 Minuten bei 56 s. Die Zentrale baut diese Folgen am Tag und legt sie als `fertig` in den Slot; der Nachtlauf baut sie nicht selbst.

## 5. Auswerten

`format_test: "nachgerechnet"` in Slot und Log. Verglichen wird wie in T10 (Aufrufe nach 72 Stunden je Plattform), dazu auf TikTok: noch da nach 3 s und am Ende. Erst nach mindestens fünf Folgen urteilen.
