# Strahlenrechner („strahl“)

Eigener Renderer für die 3D-Folgen, geschrieben am 24.12.2026 (Lukas, 23:04: „ist das wirklich schon alles was du mit opus 5.6 schaffst?“). Er rechnet das Licht Strahl für Strahl: weiche Schatten, Licht, das von Wänden und Stoffen zurückfällt, Haut, durch die Licht wandert, einzelne Haare und Fasern, Tiefenschärfe. Keine Fremdsoftware, keine Kosten, keine Installation.

## So arbeitet er

1. Chrome (three.js) baut die Szene wie immer und zeichnet je Bild nur Rohdaten: Farbe, Oberflächenrichtung, Tiefe, Materialart, dazu die durchsichtige Schicht und die Schrift.
2. `strahl.js` schickt Rohdaten und Geometrie an `strahl.mjs`, das reicht alles an das C-Programm `strahl` weiter.
3. `strahl` (aus `strahl.c`) rechnet Licht, glättet, mischt Farbe, Unschärfe und Schrift und gibt das fertige Bild 1080 × 1920 zurück.

## Befehle (aus `system/ruediger`)

```
cd strahl && gcc -O3 -march=native -ffast-math -o strahl strahl.c -lm -lpthread && cd ..
EP=ep_2026-12-25_haus PORT=8901 node strahl/strahl.mjs bild 0.6 2,6,8        # Standbilder nach <EP>/strahl/
EP=ep_2026-12-25_haus PORT=8901 node strahl/strahl.mjs segmente 0,1,2        # fertige Stücke nach <EP>/segs/
nohup sh strahl/lauf.sh ep_2026-12-25_haus 38 > /tmp/lauf.log 2>&1 &         # ganzes Video, startet Chrome alle drei Einstellungen frisch
```

- `V=1` zeigt die Zeiten je Schritt, `ST='{"fuell":.8}'` überschreibt Einstellungen für den Lauf, `K` ist die Übergröße der Rohbilder (Standard 1.5).
- Vorhandene Stücke in `segs/` werden übersprungen. Zum Neurechnen das einzelne `sNN.mp4` wegräumen. Bricht ein Lauf ab, bleibt ein leerer Ordner `sNN.lock` stehen; den vor dem Neustart entfernen.
- **Zeit auf 2 Kernen: rund 3 bis 6 Sekunden je Bild, für 57 Sekunden Video gut zwei Stunden.** Ein Lauf braucht etwa 5 GB Speicher: immer nur einen starten und daneben kein zweites Chrome.
- Erst Standbilder aller Einstellungen ansehen, dann einmal rechnen.

## Anbindung an eine Folge

`scene.js` stellt `window.strahlBild(t, nr, neu, mehr)` bereit, Muster: `ep_2026-12-25_haus/scene.js` (Suchwort „Strahlenrechner“). Wichtig:

- `ARTEN` ordnet Materialien zu: 1 Haut, 2 Haar (Fasern), 3 Frottee, 4 Tuch, 5 Haaransatz unter den Fasern, 6 Fell und Plüsch (Fasern).
- Himmelskuppel, Schwarmdecke und Ferndrohnen bleiben außen vor (`userData.ohneStrahl`), sonst liegt alles im Schatten.
- Je Einstellung lässt sich Licht nachregeln, viertes Feld: `{ st: { fuell: 1 } }`.
- `FIG.FEIN.haare = 1` vor dem Bau der Figuren schaltet echte Haare ein. Ohne diese Zeile liefern `figuren.js` und damit die täglichen Rüdiger-Folgen exakt dasselbe Bild wie vorher.
- `FIG.fell(netz, { dichte, L, r, wirr, lage, ok })` lässt Fell, Plüsch oder Gras auf einer fertigen Fläche wachsen.

| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| `fuell` | .52 | Aufhelllicht aus der Kamera, nur auf Figuren |
| `kante` | .9 | Lichtkante von hinten, trennt Figur und Hintergrund |
| `belichtung` | 1.2 | Gesamthelligkeit |
| `unschaerfe` | nach Abstand | Tiefenschärfe |
| `sonnenradius` | .035 | Weichheit der Schatten |
| `sg`, `ss` | 2, 2 | Strahlen für Streulicht und Sonne |
| `gl` | 5 | Glättungsstufen |
| `schein` | .09 | Leuchten heller Stellen |
| `satt` | 1.04 | Farbsättigung |

## Bekannte Grenzen

- Durchsichtige Dinge (Scheiben, Fäden, Schnee, Rauch) werden normal darübergelegt und werfen keine Schatten.
- Keine Bewegungsunschärfe außer beim Wischer am Schnitt.
- Fasern haben mindestens einen Bildpunkt Breite, darum wirkt Fell in der Ferne etwas dichter.
