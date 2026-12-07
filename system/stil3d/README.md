# STIL 3D – Bauanleitung (Standard ab Sa 05.12.2026)

**Warum:** Lukas hat am 04.12.2026 den 3D-Test (Thermostat) gesehen: „das ist perfekt so, ich möchte jedes video in diesem stil ab jetzt“.
Maßstab sind die Erklärvideos von speedy_devv (iPhone-Tastatur): **Gegenstände sehen echt aus** – 3D-Nachbau mit Licht, Schatten,
Schärfentiefe, Material –, nicht wie Erklär-Grafik. Beispiel ansehen: `beispiele/thermostat/` (Lukas' Abnahme).

Alles Übrige bleibt wie in Stil A: Skript, Hook, Stimme (eine Aufnahme), Untertitel (1–2 Wörter, gesprochenes Wort gelb), Kopfzeile mit Logo
und Chip, Musik „Chill Wave“, Töne, Freigabe. **Nur das Bild wird anders gebaut.**

## 1. Ablauf (Befehle, alles im Episodenordner `system/ep_<datum>_<slot>/`)

1. Skript, Stimme, Wortzeiten, `tighten.py` genau wie bisher → `voice.mp3`, `words.json`, `paras.json`.
2. `python3 system/stil3d/tools/neu.py system/ep_<datum>_<slot>` → `data.json` (Wörter, Untertitel, Absätze, Länge), `index.html`, `episode.js` (Gerüst).
3. Plan schreiben (Kommentar oben in `episode.js`): pro Absatz eine Einstellung – welcher Gegenstand, was bewegt sich, auf welchem Wort.
4. `episode.js` bauen. Vorher die Beispiele in `beispiele/*/episode.js` KOMPLETT lesen. Wiederverwendbare Gegenstände aus `objekte/` nehmen;
   neue Gegenstände, die wiederkommen können, als eigene Datei in `objekte/` anlegen (mit der Episode committen).
5. Nach jeder Änderung: `sh system/stil3d/tools/bauen.sh <ep>`.
6. Ansehen: `python3 system/stil3d/tools/bilder.py <ep> --zeiten 0,2.1,5.4,9.8` → `pruef/f_*.png` in voller Größe mit dem Read-Werkzeug ANSEHEN.
   Erst wenn die vollsten Momente gut aussehen: `python3 system/stil3d/tools/bilder.py <ep> --alle 0.5 --blatt pruef` → muss `PRUEFUNG OK`
   melden (Text frei, im Bild, nicht in den Knöpfen, nicht im Untertitel-Band, keine Überlappung); `pruef.jpg` ansehen.
7. Rendern im Hintergrund (60 fps, ca. 2 s pro Bild → ein 33-s-Video braucht ca. 65–75 min):
   `nohup python3 system/stil3d/tools/render.py <ep> > <ep>/render.log 2>&1 &`
   Fortschritt: `tail -2 <ep>/render.log` (in Abständen von 5–9 min mit `sleep`; ein Befehl darf höchstens 10 min dauern).
   Fortsetzbar: bricht etwas ab, denselben Befehl neu starten – fertige Bilder bleiben.
8. `python3 system/stil3d/tools/fertig.py <ep> <Kurzname>` → prüft die Bildfolge (schwarze Einzelbilder werden neu gerendert), mischt den Ton
   (Stimme + „Chill Wave“ + Töne, ca. −15 LUFS) und schreibt `FAKTENFABRIK_<Kurzname>.mp4` (TikTok/YouTube, 1080×1920, 60 fps),
   `FAKTENFABRIK_<Kurzname>_IG.mp4` (Instagram), `thumb.png` (Startbild), `vorschau.png` (10 Bilder), `music_credit.txt`.
9. Ab hier wie gewohnt: Rechte-Check, Übergabe an vidIQ, Freigabe-Eintrag. `frames/` und `pruef/` NICHT committen.

## 2. Bildsprache – so entsteht der Eindruck „echt“

- **Ein echter Ort am Anfang.** Der Hook spielt dort, wo das Thema im Alltag passiert (Wohnzimmer mit Heizkörper, Kühlschrank, Kasse, Auto),
  Kamera nah am Gegenstand, Hook-Text oben als Block. Bild 0 ist das Vorschaubild: Gegenstand groß + Hook-Text, nie leer.
- **Dann der Gegenstand freigestellt im Studio** (`kit.studio()`: dunkle Wand mit Punkteraster, warmes Haupt-, kühles Kantenlicht).
- **Der Beweis am Gegenstand selbst:** Schnitt/Röntgenblick (`xrayMaterial`), explodierte Teile, Aufdruck in Großaufnahme, Zahl als Anzeige.
  Etiketten mit Linie benennen Teile genau dann, wenn die Stimme sie nennt (`ov.tag`). Höchstens zwei Etiketten gleichzeitig.
- **Gegenbild** (was die Leute falsch glauben) als zweiter Gegenstand, rotes Etikett + rotes Kreuz (`ov.cross`) auf dem Wort.
- **Urteil** als Stempel (`ov.stamp`, Ton `thud`) – MYTHOS rot, FAKT grün, HALB WAHR gelb.
- **Bitte** (Teilen/Kommentar): Studio im Profilbild-Blau (`studio.setTon('marke', k)`), Gegenstand + kurzer Block.
- **Loop:** Die letzte Zeile führt zurück ins Startbild – gleiche Kamera, gleicher Zustand wie bei t = 0.
- **Tempo:** etwa jede Sekunde eine sichtbare Veränderung (Etikett, Drehung, Fahrt, Zahl), alle 2–4 s eine neue Einstellung oder Kamerafahrt.
- **Kamera fährt ruhig** (`camAt` mit `smooth`/`sine`), kein Wackeln, kein Hüpfen, kein Ruck-Zoom. Wechsel zwischen Bühnen nur in einer
  Sprechpause, mit kurzem Abblenden/Aufblenden über `exposure` (0,15 s) und Ton `whoosh`.

### Formate (Experiment E1 und danach)
- **A Mitmach-Challenge:** Aufgabe sofort an den Zuschauer, stilles Testfenster (Zeitleiste als Block mit `.bar`, Gegenstand groß, z. B.
  Führerschein in der Hand-Position), Auflösung, Bitte „Schreib … in die Kommentare“.
- **B Beweis:** Behauptung → Gegenstand → Mechanismus/Beleg am Gegenstand → Zahl → Bitte. Vorbild `beispiele/thermostat/`.
- **C Alltagsentscheidung:** Lage → „Wenn …“ links / „Wenn …“ rechts (zwei Wege am Gegenstand, grün/rot) → Regel mit Quelle → Tipp → Bitte.

## 3. Qualitätsregeln (aus dem Thermostat-Test gelernt)

- Maße in Metern wie in echt (Joghurtbecher 0,07 m hoch, Münze 23 mm, Führerschein 85,6 × 54 mm). Kamera-Brennweite fov 18–24 (Tele = edel).
- Materialien aus `kit.M` (Plastik, Lack, Metall, Papier, Gummi, Karton). Rauheit ≥ 0,4 – darunter wirkt es wie Chrom-Streifen oder Spielzeug.
  Umgebungslicht `look.prepare(scene, 0.2–0.35)`. Genau EIN Schatten werfendes Licht pro Bühne.
- Runde Dinge mit `revolveX` (Profil drehen: Becher, Dosen, Gläser, Münzen, Knöpfe), Kästen/Karten/Handys mit `RoundedBoxGeometry`,
  flache Formen mit `THREE.ExtrudeGeometry`, viele gleiche Teile mit `THREE.InstancedMesh` (Münzen, Teilchen).
- Aufdrucke (Etiketten, Datum, Felder einer Karte) mit `aufdruck()` + `schrift()` als Textur auf dem Gegenstand – lesbare Wörter dort
  höchstens 1–3, alles Wichtige zusätzlich als Overlay-Text.
- **Text ist heilig:** Überschriften, Zahlen, Urteile nur als Overlay (`ov.block`, `ov.tag`, `ov.stamp`). Text im Bereich x 112–900,
  über y 1285 (dort laufen die Untertitel), nicht über die Kopfzeile. `bilder.py` prüft das.
- Kein Glas mit `transmission` (in der Software-Grafik sehr langsam) – Glas als halbdurchsichtiges Physical-Material mit Glanz.
- Ein einziger ungültiger Bildpunkt (NaN) macht über das Leuchten das ganze Bild schwarz: in eigenen Shadern `clamp`, keine Division durch 0.
  `fertig.py` findet schwarze Einzelbilder und rendert sie neu.
- Zahlen im Bild nur aus den Quellen. Was nur Darstellung ist (Temperaturverlauf, Zählerstand), als solche lassen und nicht als Messwert ausgeben.
- Keine Logos, Marken, echten Personen, Gesichter; Ausweise/Karten mit Fantasie-Daten („MUSTERMANN“ ist ok) und ohne Foto einer echten Person.

## 4. Zeitbudget (Nachtlauf)

- Bauen und Ansehen: höchstens 2 Stunden. Sieht eine Einstellung nach 2 Versuchen nicht gut aus: einfacher machen (weniger Teile, ruhigere Kamera).
- Rendern: 60 fps, ca. 2 s pro Bild. Spätestens um 05:00 starten (die Nachtläufe beginnen um 00:13, 00:43 und 01:13).
- Ist das Video bis 07:00 nicht fertig: Freigabe-Eintrag mit `"status": "fehler"` und Grund, Meldung in #fehler (siehe Lauf-Auftrag).

## 5. Bausteine

| Datei | Inhalt |
|---|---|
| `core/look.js` | Renderer, Schärfentiefe, Leuchten, Korn, Vignette; `look.shoot(scene, kamera, {exposure, t})` |
| `core/kamera.js` | `cam(ziel, richtung, abstand, fov)`, `camAt(schlüssel, t)`, Kurven `smooth`, `sine` |
| `core/overlay.js` | Untertitel (automatisch), `block`, `tag`, `ring`, `cross`, `stamp`, `ICON` |
| `core/kit.js` | Bühnen `studio()` / `wohnzimmer()`, Materialien `M`, `xrayMaterial`, `aufdruck`, `schrift`, `seg7`, `kontaktschatten`, `anker` |
| `core/zeit.js` | `wt('Wort')`, `absatz(n)` aus den Wortzeiten |
| `core/util.js` | Kurven (eo3, eio, back …), `revolveX`, `fillet`, `canvasTex`, `hexNut`, `mulberry32` |
| `objekte/thermostat.js` | Thermostatkopf + Ventil mit Innenleben (Fühler, Stift, Feder, Teller, Wasserstrom), Röntgenblick |
| `objekte/heizung.js` | Profil-Heizkörper mit Heizkostenverteiler (LCD) und Ventil |
| `objekte/gaspedal.js` | Gaspedal |
| `objekte/lebensmittel.js` | Joghurtbecher (MHD-Deckel), Hackfleisch-Schale (Verbrauchsdatum), Treteimer mit Klappdeckel, Preisschild „reduziert“ |
| `objekte/steuer.js` | Lohnsteuerbescheinigung (A4, Muster), Handy mit Steuerformular |
| `objekte/schokolade.js` | Schokoladentafel mit Fett-/Zuckerreif und Kondenstropfen, Schoko-Nikolaus in Folie, Thermometer-Streifen |
| `objekte/plaetzchen.js` | Butterplätzchen, Lebkuchen mit Guss, kleiner Keks, Backpapier |
| `objekte/muenzen.js` | Euro-Münzen als InstancedMesh (echte Durchmesser, neutrales Relief ohne echte Münzmotive), Schraubglas (stehend/liegend, mit Füllung), Holz-Münzschale, Münzstapel |
| `objekte/bank.js` | Kassentisch mit Förderband + Warentrenner + Terminal, Bankgebäude (Säulen, ohne Logo), Fantasie-Banknote „MUSTER“, Quittung mit Stempel-Abdruck, Handstempel, Münzzählmaschine mit LCD, Gesetzblatt (Amtsblatt-Seite; Texte wählbar: `gesetzblatt({ kopf, titel, nr, art, zeile })`) |
| `objekte/sparschwein.js` | Sparschwein aus Keramik (17 cm, Münzschlitz mit Anker `schlitz`, `koerper` zum Wackeln) |
| `objekte/fuehrerschein.js` | Kartenführerschein (rosa alt / neu ab 2013, Fantasie-Daten, Feld 4a markierbar, Anker `a4a`), Geldbörse, Verwarnungs-Zettel |
| `objekte/kuehlschrank.js` | Kühlschrank-Innenraum als Bühne (Glasböden, Gemüsefach, Licht innen), Fischschale und Salatbeutel (je „zu verbrauchen bis“), Milchkarton, Butter |
| `objekte/post.js` | Nebenkosten-Abrechnung A4 (Fantasie-Daten, „MUSTER“, Anker Betrag/Jahr), Briefumschlag DIN lang mit Eingangsstempel-Abdruck, Smartphone mit Überweisungs-Maske (ohne Bank-Logo), Tisch-Abreißkalender mit Umblättern, Lupe, Kugelschreiber, Notizblatt A5 mit Schreib-Fortschritt, Monatstafel JAN–DEZ, Lesezeichen |
| `beispiele/thermostat/` | Format B, 12 s, von Lukas abgenommen |

Neue Gegenstände bitte in diese Tabelle eintragen.

## 6. Edel-Paket (seit 07.12.2026, Standard für neue Episoden)

Tricks aus dem Blender-Prompt „STALL“ (Lukas, 07.12.), übertragen auf three.js. Bei jeder neuen Episode verwenden:
- `createLook({ fps: 60, grade: true, ao: true, bloom: 0.16 })` – Farblook (sanfte S-Kurve, warme Lichter/kühle Schatten), Kontaktschatten in Fugen (GTAO).
- **Warm gegen kalt:** Schlüssellicht warm (`S.lights.key.color.set(0xffc98f)`, Stärke ~8.5), Kantenlicht kühl blau (`0x7fb4ff`, ~2.6), Studiowand blau-dunkel (`studio({ wand: 0x2c3a52 })`). Szenen-Töne (`setTon`) bleiben.
- `atmosphaere(scene, { farbe: 0x18243a, dichte: 0.7 })` – leichter Dunst für Tiefe (Studio-Maßstab; in großen Räumen kleiner, z. B. 0.08).
- `bokehLichter(scene, { mitte: [x, y, wandZ + 0.09], breite, hoehe })` – Lichtpunkte vor der Hinterwand, die Schärfentiefe macht weiche Kugeln daraus. In `frame()` `bk.userData.update(t)`.
- `staub(scene, {...})` – sehr dezente Schwebeteilchen im Licht, in `frame()` `st.userData.update(t)`.
- `holz({ ton, bretter })` – Holz mit Maserung, Brett-Unterschieden und dunklen Fugen statt glattem Braun.
- `praktischesLicht(scene, pos)` – sichtbare kleine Lampe mit warmem Licht; nicht direkt neben dunkle Gegenstände stellen (färbt sie orange).
- Prüfen wie immer mit `bilder.py`; Testbild-Vergleich vorher/nachher: Schoko-Szene 07.12.

## 7. LOOK v4 + FABRIK-WELT (seit 07.12.2026 abends – PFLICHT für jede neue Faktenfabrik-Folge, geht Abschnitt 6 vor)
Lukas: „zu trüb, zu monoton, sieht nicht schön aus“ und „wir müssen uns abheben, wir brauchen Fans“. Daraus:

**Signatur: Jede Folge spielt in der FAKTENFABRIK.** `import { fabrik } from '../stil3d/objekte/fabrik.js'`
- `const F = fabrik({ pal: 'rot', maschineX: 0.32 }); look.prepare(F.scene, 0.32);` – Fließband (Oberkante y = 0, läuft entlang x) mit gelb-schwarzen Warnstreifen, Fabrikhalle mit Hängelampen (unscharf), farbige Hohlkehle als Hintergrund, Prüfmaschine (C-Presse hinter dem Band).
- Objekte stehen auf dem Band. Neue Objekte **fahren auf dem Band herein**: `F.aufsBand(obj, t, t0, xZiel)`; raus: `F.wegBand(...)`. Band-Textur/Rollen: `F.update(t, { weg })`.
- **Das Urteil stempelt immer die Prüfmaschine:** `F.stempel(t, t0, 'MYTHOS' | 'FAKT' | …)` (andere Wörter vorher mit `F.platte('VERBOTEN')` anmelden). Danach eine Einstellung von oben auf den Abdruck. Dazu der 2D-Stempel 0,1 s nach dem Aufschlag (`fontSize 78px`), aber nur bis zur Abdruck-Einstellung (sonst steht das Wort doppelt da) + Ton `thud`, 0,2 s vorher `whoosh`. Das ist unser Markenzeichen in JEDER Serie (Kleingedruckt z. B. ERLAUBT/VERBOTEN/TEUER, Test: Auflösungs-Zahl als Wort).
- Hallenfarbe je Kapitel: `F.setPal('rot', 'orange', k)` usw. (PALETTEN in kit.js: rot, orange, gold, gruen, tuerkis, blau, marke, lila, pink, nacht, schnee). Pro Video eine Grundpalette passend zum Thema, Wechsel bei jedem Kapitel – nie grau.

**Look (v5, 07.12. 19:30 – „nicht nach KI aussehen“):** `createLook({ fps: 60, grade: true, ao: true, bloom: 0.08, vivid: true, foto: true, agx: true })`, exposure ≈ 1.1, und nach dem Aufbau `veredeln(scene)` (kit.js: feine Rauheits-Schlieren + Oberflächen-Unruhe auf allen Materialien, Metall nie spiegelglatt). `foto` = Fotostudio-Spiegelungen (Softboxen), Bloom nur auf echten Spitzlichtern (kein leuchtender Text mehr), minimale Randfarbsäume wie bei einem echten Objektiv. Staub und schwebende Teile nur HINTER dem Motiv, nie groß im Vordergrund (wirkt sonst wie Bildfehler). KEIN `atmosphaere()`-Nebel und kein `studio()` mehr (machen das Bild trüb). Hauptlicht warm, Kantenlicht türkis (beides in `buehne()`/`fabrik()` enthalten).

**Bewegung – nichts steht still:**
- **Takt:** spätestens alle 2,5 s (Prüfung: 3,2 s) eine NEUE Einstellung. Episoden definieren eine Liste `E = [[start, cam(...)], …]` und setzen `window.__ffSchnitte = E.slice(1).map(e => e[0])` – `bilder.py` meldet sonst „TAKT“. Fahrt zwischen Einstellungen 0,45 s (`smooth`), Muster siehe `ep_demo_neu/episode.js`.
- Wechsel Totale ↔ Nah ↔ extremes Makro (Abstand 0,2–0,3, fov 16–18, Schärfentiefe macht den Hintergrund weich), dazu Untersicht/Gegenschuss.
- `atmen(camAt(KS, t), t)` über jede Kamera: der Abstand atmet leicht, kein eingefrorenes Bild (kein Wackeln, kein Hüpfen).
- Der Held dreht sich langsam (`drehen()`), Teile schweben (`schweben()`, `splitter()`), Staub im Licht (`staub()`), Objekte tun etwas (wachsen, brechen, fahren ein).

**Referenz-Demo:** `system/ep_demo_neu/` (Schoko-Folge in der Fabrik). Bei Unsicherheit dort abschauen.

## 8. BLENDER-BRÜCKE (Stand 07.12.2026 abends – im Test, noch nicht für Nachtläufe freigegeben)
Echtes Licht/Spiegelungen in Blender (EEVEE) auf Lukas' MacBook Air; Szene, Kamera und Texte bleiben aus unserer Episode.
1. `python3 stil3d/tools/blender_export.py <ep> --fps 30` → `<ep>/blender/szene.glb, bake.json, auftrag.json` (InstancedMesh wird zu normaler Mesh, Lichter kommen aus Blender).
2. Auftrag auf den Mac: Ordner `~/Claude/faktenfabrik_render/auftraege/<name>/` (device_commit_files, Zip ≤ 25 MB, im Mac-Linux entpacken, `szene.glb` zuletzt per mv). Optional `optionen.json`: samples (24), rt ("1"), prozent (100), licht_k (0.22), look ("AgX - Punchy"), von/bis, format (JPEG).
3. Der Render-Helfer (launchd `tv.faktenfabrik.render`, `worker.sh`) rendert automatisch; fertig = `fertig.txt`, Fehler = `fehler.txt` + `blender.log`. Messung: **2,1 s pro Bild** bei 1080×1920, 24 Samples, Raytracing → ca. 40 min pro Video (30 fps).
4. Bilder holen (device_stage_files, je 50) → `python3 stil3d/tools/blender_fertig.py <ep> <Kurz> --bilder <ordner>` (Texte als durchsichtige Ebene drüber, dann fertig.py --blender).
Bekannt offen: Warnstreifen-Textur wird in Blender noch nicht als Muster gezeigt; Texturen, die sich während des Videos ändern (Reif, Tropfen), stehen in Blender still; Staub steht still.
