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

## 3. Bild (Maßstab ist die vierte Fassung vom 25.12.2026 nachts)

Lukas zur ersten Fassung (24.12., 19:36): „das sieht schon ganz gut aus aber noch nicht perfekt“. Zur zweiten Fassung (21:00): „aber die figuren sind noch nicht so schlecht“, gelesen als: Die Figuren reichen noch nicht. Zur dritten Fassung (23:04): „ist das wirklich schon alles was du mit opus 5.6 schaffst?“. Darum gilt für jede neue Folge der Stand der vierten Fassung:

- **Gerendert wird mit dem eigenen Strahlenrechner** (`system/ruediger/strahl/`, Anleitung dort in der README): weiche Schatten, zurückfallendes Licht, echte Haare, Fell, Plüsch, Teppich und Gras aus einzelnen Fasern, Tiefenschärfe. Der alte Weg über `segmente.mjs` ist nur noch die Rückfallebene.
- **Schatten sind jetzt ehrlich.** Wer schwebt, fällt auf. Vor dem Rechnen bei jeder stehenden Figur den Bodenkontakt vergrößert ansehen (Gehweg y rund .36, Straße y rund .1).
- **Figuren federn und atmen** über `lebe()` in `scene.js`: Einfedern nach dem Schnitt, Gewichtsverlagerung, Bart und Gürtel schwingen nach, im Flug flattert der Bademantel. Läuft automatisch für alle Figuren in `LEUTE`.

- **`welt2.js` im Folgenordner ist die Grundlage** (für eine neue Folge mitkopieren): `stadt()` gibt der Stadt Fassaden mit Fenstern, Fachwerk, Ziegeldächer, Schornsteine und Licht bei Nacht, `land()` Felder und Wälder bis zum Horizont, `haus()` Putz, Ecksteine, Vorhänge, Schnee oder Blumen, `wohnzimmer()`, `strassenschnee()`, `schneemann()`, `karton()`, `katze()`. `schwarm()` in drei Arten (nah, Bild für Tausende, liegend), `wolke()` ordnet einen Schwarm als Ballon, `decke()` als riesige Wolke.
- **Farben:** `NeutralToneMapping`, Belichtung 1,2, Sonne tief von vorn links. Nachts (`licht('dunkel')`) gehen Fenster und Laternen an.
- **`mensch.js` im Folgenordner baut alle Figuren** (für eine neue Folge mitkopieren): `du({ haut, haar, iris, mantel, name })` (Hauptfigur im Bademantel mit Hasen-Hausschuhen), `beamter({ typ, schnauzer, brille, bauch, tex })`, `badegast()`, `hase()`, `schnauzer()`. Echte Augen mit Iris und Lidern, Strähnen, Ellbogen, Hände mit Fingern, Stoff mit Falten.
- **Figuren spielen, statt nur dazustehen.** Jede Einstellung setzt nach `reset()` drei Dinge: `gesicht({ mund, lid, weit, hoch, schraeg })` (`mund` darf mischen, z. B. `{ staun: .6, not: .4 }`), Blick mit `blick(x, y)` oder `blickZu(Weltpunkt)`, Hände mit `griff(i, 'locker' | 'greifen' | 'zeigen' | 'offen')` und `fuehre(i, [x, y, z])` oder `fuehreWelt(i, Punkt)`. Wer etwas hält, berührt es auch (Tasse, Lenkrad, Drohne). Kein starres Gesicht länger als eine Einstellung.
- **Gesicht zur Kamera drehen.** Im Profil oder mit Blick steil nach oben geht der Witz verloren (Mann auf der Liege, Oma Erna). `kopf.rotation.y` so setzen, dass beide Augen zu sehen sind, Blick nach oben höchstens .1, wenn die Kamera tief steht.
- **Rüdiger und Erna** bekommen dieselbe weiche Haut (`Object.assign(FIG.M.haut, …)` am Anfang von `scene.js`) und `FIG.FEIN.weste = 3` für scharfe Westenstreifen. Ohne diese Zeilen bleibt alles wie in den täglichen Rüdiger-Folgen.
- **Nichts ist leer:** Wo unten nur Boden wäre, steht etwas, das mitspielt (Katze, Schneemann verliert den Kopf, Kartons, Aufkleberbogen, Kühlbox).
- **Die Katze ist Dauergast der Reihe:** orange mit blauem Halsband, in jeder Folge mehrmals versteckt, am Schluss ein Auftritt. In der Beschreibung wird gefragt, wie oft man sie gesehen hat.
- Haus, Straße und Grundfiguren wie Rüdiger (`city.js`, `figuren.js`), dazu `welt.js` im Folgenordner: Rohbau, einzelne Drohne, Seile, Zollstock, Leiter.
- „Du“ = `macheDu({ bart, kalt })` in `scene.js` (baut auf `mensch.js` auf): Bademantel, Hausschuhe, Kaffeetasse, wachsender Bart oder Frost. Bleibt die Hauptfigur der Reihe.
- Fußgänger im Hintergrund dürfen weiter `FIG.person` sein; wer einen Satz lang im Bild ist, kommt aus `mensch.js`.
- **Untertitel Wort für Wort:** Jedes Wort erscheint erst, wenn es gesprochen wird (`c.t` aus `words.json`), der Platz steht von Anfang an fest. So verrät der Text keine Pointe. Nur das allererste Bild zeigt den ganzen Satz, weil es das Titelbild ist.
- **Bildaufteilung:** Kopfzeile y 205, Zähler y 252–374, Handlung y 400–1170, Untertitel höchstens zwei Zeilen bis y 1330. `KB(kamera, punkt, fov, y, x)` legt einen Punkt genau an eine Bildstelle; damit sitzt kein Gesicht hinter der Schrift.
- 36 bis 40 Einstellungen, 0,8 bis 2,3 s, jede stellt ihre Szene selbst hin (`reset()` räumt vorher auf). In jeder passiert etwas, das man ohne Ton versteht.
- **Kleine Gags am Rand** (kosten kaum Zeit, bringen Kommentare): „BESETZT“ am Klofenster, Krähe mit Schal kommt zweimal vor, das Loch wird zum Teich mit Ente.
- Himmel als Kuppel in Nebelfarbe, sonst steht am Horizont eine Kante.
- **Fäden kräftig** (`seile()` in `welt.js`, weiß, Deckkraft .95): Im ersten Bild muss man sehen, dass das Haus an den Drohnen hängt. Mit K=1.5 werden Linien dünner.

**Ton:** Die Stimme liegt vorn. Summen nur an Höhepunkten und dumpf (`dumpf: .75` in `summen.json`), Effekte nur für Dinge, die man im Bild sieht (128 statt 273), Musik wechselt nur, wenn die Geschichte wechselt, nach dem großen Knall kurz Ruhe. `stimme_af` in `ton.json` macht die Stimme klarer.

## 4. Ablauf und Zeiten

```
python3 ton_bauen.py            # Schnitte, Effekte, Musik, Summen aus words.json
python3 ../klang_haus.py .      # eigene Geräusche und Summ-Spur
python3 ../mix2.py .            # Mischung, −14 LUFS
K=0.5 EP=ep_… node schnitte.mjs x 0.5     # schnelle Standbilder in halber Größe
EP=ep_… PORT=… node segmente.mjs alle      # zwei Läufe nebeneinander, K=1.5 für ruhigere Kanten an Haaren und Schwarm
```
**Seit der vierten Fassung statt `segmente.mjs`:** `node strahl/strahl.mjs segmente …` aus `system/ruediger`, immer nur drei Einstellungen je Aufruf und nur ein Lauf gleichzeitig (Muster: Schleife über Gruppen; vorhandene Stücke werden übersprungen). Gut zwei Stunden für 56 s. Danach Stücke wie bisher zusammensetzen.

Alter Weg: Rendern rund 60 Minuten bei 56 s. Höchstens drei Läufe nebeneinander und dabei keine Standbilder zeichnen: Beim vierten Chrome reichen die 8 GB Speicher nicht, und ein Lauf wird beendet. Die Zentrale baut diese Folgen am Tag und legt sie als `fertig` in den Slot; der Nachtlauf baut sie nicht selbst.

## 5. Auswerten

`format_test: "nachgerechnet"` in Slot und Log. Verglichen wird wie in T10 (Aufrufe nach 72 Stunden je Plattform), dazu auf TikTok: noch da nach 3 s und am Ende. Erst nach mindestens fünf Folgen urteilen.
