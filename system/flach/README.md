# STIL FLACH (Standard ab Nachtlauf 08.12.2026)

Flache, gezeichnete 2D-Welt als SVG in derselben Seite wie STIL 3D (index.html aus stil3d/vorlage, Kopfzeile, Untertitel, Blöcke,
Etiketten, Stempel aus stil3d/core/overlay.js). Vorbild: `system/ep_flach_bremsweg/episode.js` – komplett lesen.

## Bausteine (flach.js)
- `buehne2d()` – legt `<svg id="fl">` unter die Text-Ebene, blendet die 3D-Abdunklung aus. `#gl` bleibt (die Werkzeuge lesen davon ein Pixel).
- `S(tag, attrs, parent, text)` – SVG-Element. `KAM2D` + `anker2d(x, y)` – Etiketten (`ov.tag`) an Bildschirmpunkten; Anker pro Bild setzen (`A.x = …`).
- `auto()` (Seitenansicht, `set({x, weg, nick, bremse, sichtbar})`), `berge()`, `huegel()`, `tannen()`, `schnee()`, `schildchen()`, `geist()`, `flut()` (Farbflut-Übergang).
- Kamera: Welt-Gruppe mit `translate/scale` (siehe `kamera()`/`mix()` im Vorbild); ferne Ebenen mit Parallaxe (`spurBild()`).

## Regeln
- frame(t) hängt nur von t ab. Zufall nur mit `mulberry32(seed)`.
- Jede Bewegung startet auf dem Wort (`wt('…')`). Pro Absatz eine sichtbare Handlung; spätestens alle 2,5 s neue Einstellung, `window.__ffSchnitte` setzen.
- Text nur im HTML-Overlay; im SVG höchstens Ziffern auf Schildern.
- Töne über `ctx.sounds` ([t, art, gain]).
- Ablauf: `neu.py` → `episode.js` → `bauen.sh` → `bilder.py --alle 0.5 --blatt pruef` (PRUEFUNG OK) → `render.py --fps 60` → `fertig.py`.

## Fertige Gegenstände (objekte.js, seit 17.12.2026)
`import { … } from '../flach/objekte.js'` – `mensch` (Wintermantel, Arme/Kopf/Gang steuerbar), `haus`, `reihe` (Tannen), `schneewolke`, `funken`, `fabrik(svg)` (Abspann, `update(t - tJ)`),
`wolke` (mit Eiszapfen), `kristall` (wächst mit `wachs(k)`), `flocken` (Schneefall mit Menge), `thermometer` (`stand(Grad)`), `tropfen`, `glas`, `radar`, `station` (Antarktis), `kaktus`, `antarktis` (Polkarte),
dazu Hilfen `mod`, `puls`, `zeig`, `tf`, `op`, `verlauf`. Vorbild: `system/ep_20261217_1730/episode.js`. Achtung: `op()` ersetzt die Deckkraft aus dem Element.
`mensch` kann seit 18.12.2026 auch Figuren im Haus: `hut: 'haar'` (ohne Mütze, `haar`-Farbe), `schal: false`, `hand: '#e8b48c'`. Vorbild: `system/ep_20261218_1130/episode.js` (dort auch Stromzähler, Glühbirne, Gasflamme, Sanduhr, Abreißkalender, Feuerwerk, Lupe).

## Küche (kueche.js, seit 18.12.2026)
`import { … } from '../flach/kueche.js'` – `topf` (kocht, mit/ohne Deckel), `schnitt` (aufgeschnittener Topf/Pfanne mit genau 20 Tropfen, 1 Tropfen = 5 %), `feuer` (Flammen mit Funken), `pfanne`,
`wecker` (Küchenuhr, `min(m)`), `gas`, `kolben` (Erlenmeyer), `flasche`, `dampf`, `alk` (Tropfen, auf Wunsch mit Augen), `kochmuetze(mensch)`. Vorbild: `system/ep_20261218_1730/episode.js` (auch Waage, Lupe, Labor, Kaltstart).

## Advent, Feuer, Versicherung (advent.js, seit 19.12.2026)
`import { … } from '../flach/advent.js'` – `kranz` (Adventskranz mit vier Kerzen, einzeln an/aus, Wind, `docht(i)`), `flamme`, `schein` (Fantasie-Geldschein), `tuer` (`auf(k)`, `innen` für Figuren dahinter, auf Wunsch mit Herz),
`hammer` (Richterhammer), `tresor` (`zu(k)`, `rad(Grad)`), `messuhr` (grün–gelb–rot, `zeiger(-1..1)`), `schere` (`auf(Grad)`), `klorolle`. Vorbild: `system/ep_20261219_1130/episode.js` (auch Haus im Schnitt, brennender Geldstapel mit Zähler, Vertrag mit Lupe).
Brennender Gegenstand: ein `feuer` hinter und ein niedriges davor, dann bleibt er erkennbar.

## Handy, Akku, Werkstatt, EU (handy.js, seit 19.12.2026)
`import { … } from '../flach/handy.js'` – `handyRueck` (Rückseite `.deckel`, `.schr` vier Schrauben, `.akku` innen), `handyVorn` (`.schirm`), `akku` (auf Wunsch mit Gesicht, `stand(k, kapazität)`, `blick`), `schrauber` (Schraubendreher, `dreh(a)`),
`kalenderblatt` (Abreißkalender), `zeitung`, `sternenkreis`, `geraet` (Laptop, Controller, Box mit herausspringendem Akku), `regelbuch` (§), `behoerde` (Gebäude mit Fahne), `tastenhandy`, `werkzeugwand`. Vorbild: `system/ep_20261219_1730/episode.js` (auch Wasserbecken mit Spritzern, Tür im Handy, Sofa).

## Auto, Geld, Versicherung (kfz.js, seit 20.12.2026)
`import { … } from '../flach/kfz.js'` – `wagen` (großes Auto mit Schneehaube, Einfedern `sink`, Fahrer, Steigung `dreh`), `schirm` (Schutz, `auf(k)`), `scheibe` (liegende Münze, gelb/rot),
`preisgeist` (roter Pfeil mit Augen, der sich versteckt), `stoppuhr` (`zeiger(Grad, voll)`, `knopf(k)`), `autobrief`, `kuvert`, `rabattschild` (−%). Vorbild: `system/ep_20261220_1130/episode.js` (auch Preisberg mit Straße, zuknallende Tür, Monatskalender im Sturm, Figur hängt waagerecht am Auto).

## Rentiere, Wärmebild (rentier.js, seit 20.12.2026)
`import { … } from '../flach/rentier.js'` – `renKopf` (Kopf von vorn, Blick, Lider, `schnee(k)` Schneehaube auf der Nase, `fell(k)` Haare wachsen), `renTier` (ganzes Tier von der Seite, trabt und galoppiert, `.N` = Nasenspitze),
Farbsätze `NATUR` und `WARM` (Wärmebild mit glühender Nase), `haarnadel` (Äderchen mit fließenden Blutkörperchen), `laufband`, `waermekamera`. Vorbild: `system/ep_20261220_1730/episode.js` (auch Sturzflug durchs Mikroskop, Sucher-Fenster mit zweitem Farbsatz, Eiskristalle schmelzen).

## Paket, Zustellung, Firmenregeln (paket.js, seit 21.12.2026)
`import { … } from '../flach/paket.js'` – `paket` (Karton mit Klebeband und Etikett), `transporter` (Lieferwagen ohne Logo, `set(x, y, s, weg)`, `.schild` mit Ziffer/„?“), `regelzettel` (Hausregel-Blatt mit farbigem Kopf und Kreis-Ziffer),
`kette` (Glieder zwischen zwei Punkten, `set(x1, y1, x2, y2, riss)`), `gesetzbuch` (§-Buch ohne Handy). Vorbild: `system/ep_20261221_1130/episode.js` (auch Scheine-Fächer in der Hand, Handy mit Trinkgeld-Knöpfen und Regler, Chef gibt Ok).

## Wetter, Tauwetter, Statistik (wetter.js, seit 21.12.2026)
`import { … } from '../flach/wetter.js'` – `regen` (schräge Regenstriche, `update(t, menge)`), `kachel` (Jahres-Kachel Tropfen/Schneeflocke, `set(x, y, s, weiss)` dreht beim Umschlagen), `schneemann` (`set(x, y, s, schmelz, moehre)`), `lineal` (gelb, Ziffern 1–3), `haken`, `pfeil` (rot nach unten), `warmPfeil`, `dachSchnee` (Schneehaube für `haus()`, rutscht ab). Vorbild: `system/ep_20261221_1730/episode.js` (auch Kalenderblätter mit wachsender Schneehaube, Balkenvergleich mit Etiketten, Küste→Alpen-Schwenk, Jahreszähler mit Stempel).

## Büro, Feiertage, Urlaub (buero.js, seit 22.12.2026)
`import { … } from '../flach/buero.js'` – `schreibtisch` (Laptop mit Tipp-Zeilen, Tasse mit Dampf, `update(t, tipp)`), `baum` (Weihnachtsbaum mit blinkenden Lichtern), `fenster` (`.innen` für Schneefall), `aktentasche`, `wanduhr` (`zeit(h, m)`, `feld(a, b, k)` farbiges Tortenstück), `lupe`, `koffer` (Urlaub). Vorbild: `system/ep_20261222_1130/episode.js` (auch Kalenderblätter 24/31 und 25/26/1 mit Haken und Feuerwerk, Jahres-Kacheln).

## Winter, Dämmung, Versuch (winter.js, seit 22.12.2026)
`import { … } from '../flach/winter.js'` – `jacke` (Daunenjacke als Kind von `schneemann().g` aus wetter.js, `set(schmelz, dreh)` staucht mit; `buegel: true` = leere Jacke am Kleiderbügel), `eierbecher`, `eiswuerfel`, `eierwaermer` (Strickhaube mit Bommel),
`waermeTeilchen` (warme Luftteilchen: `update(t, { ziel, ab, menge })` fliegen ins Ziel bzw. prallen ab, `update(t, { wand })` prallen an einer Linie ab). Vorbild: `system/ep_20261222_1730/episode.js` (auch Wärmebild Körper/Jacke, Makro in die Fasern, Wärmepfeile prallen ab, Zeitraffer).

## Menschen von vorn mit Mimik, Streit-Szenen, Möbel (streit.js, seit 25.12.2026)
`import { … } from '../flach/streit.js'` – `figur(p, { stil: 'bob'|'locken'|'dutt'|'kurz'|'gel'|'glatze', kleid, muster, brille, bart, krawatte, robe, ohrringe, haube … })` mit `set({ x, y, s, dreh, blick, braue, mund, auf, lid, aL, aR, lehn, kopf, gang, beine, boden })` (Handziele `aL`/`aR` in Figur-Koordinaten, Arme beugen sich selbst; `beine: false` im Bett, `boden: false` in der Luft), `rede(t)` für Sprechmund.
Gegenstände: `ohrring`, `schmuckkarte`, `greifhand` (große Hand), `herz` (zerbricht), `gaestebett`, `schrank` (`auf(k)`, `innen`), `lampenschirm`, `karton`, `kleidung`, `blatt`, `hund`, `zimmer`, `strahlen`; Effekte `fliegen` (Papiere, Kleider), `konfetti`; Hilfen `key` (Kamera-Schlüsselbilder mit harten Schnitten), `absatzWort` (`pw(3, 'ab')` = Wortzeit in Absatz 3).
Vorbilder: `system/ep_20261225_1730/episode.js` (Tauziehen, Flur, Gericht, Pulli dehnt sich) und `system/ep_20261226_1730/episode.js` (Schrank platzt, Stehlampe, Kalender, Hund). Aufbau: je Bühne eine Gruppe, `PLAN` sagt, wann welche Bühne dran ist, `KC` ist die Kamera.

## Ampel, Autos mit Fahrer, Tuba, Käsebrot (ampel.js, seit 27.12.2026)
`import { … } from '../flach/ampel.js'` – `ampel` (`licht(rot, gelb, gruen)`, mit Grünpfeil-Schild oder `pfeilLicht: true` = leuchtender Pfeil), `pfeilschild`, `vornauto` (Auto von vorn, Fahrer hinter der Scheibe über `person`/`f`, `hup` lässt es mitwackeln, `blau: true` = Polizei), `seitenauto` (Seite, Fahrer im Fenster, Bremslicht),
`obenauto` (Draufsicht), `wellen` (Schallwellen), `tuba`, `kaesebrot` (`biss(k)`), `becher`, `moebelwagen`, `strasse` (Häuserzeile mit Fahrbahn), `muetze` (Polizeimütze auf `figur`). Vorbild: `system/ep_20261227_1730/episode.js` (auch Cockpit mit Außenspiegel, Stau aus zwölf Autos, Tacho in der Draufsicht, Blitzerfoto).
Neue Töne in `fertig.py` (selbst erzeugt, in `SOUNDS` verwendbar): `hupe`, `hupelang`, `hupe2`, `hupe3`, `tuba`, `tatue`, `klick`.

## Supermarkt, Kasse, Ananas (kasse.js, seit 28.12.2026)
`import { … } from '../flach/kasse.js'` – `ananas` (Gesicht, Krone wippt, auf Wunsch Sonnenbrille), `preisschild` (Ziffern frei, `arme: true` = winkt), `anzeige` (Kundenanzeige, `zahl('2,99', rot)`), `band` (Kassenband, `lauf(px)`), `laser`, `ware`, `regal`, `laden` (Kulisse), `pizza` (`weich(k)` taut auf), `zelt` (`auf`), `tuete` (Gesicht), `kassenbon` (`laenge(h)`, `marke(k)`), `muenze`, `liegestuhl`. `band()` liegt bei y = 0: mit `b.g` verschieben. Vorbild: `system/ep_20261228_1730/episode.js` (auch Schlange aus 14 Leuten, Regal schleppen, Hammer aufs Schild, Geldregen).
Neue Töne in `fertig.py`: `piep` (Scanner), `kasse` (Kassenklingeln).

## Parklücke, Campingstuhl, Sofa, Fahrrad von vorn (parken.js, seit 29.12.2026)
`import { … } from '../flach/parken.js'` – `campingstuhl` (`auf(k)` klappt), `sofa`, `stehlampe` (`licht(k)`), `briefkasten` (`fahne(k)`), `parkschild`, `sitzbeine` (angewinkelte Beine zu `figur(…, beine: false)`, siehe `sitz()` im Vorbild), `kappe` (Post) und `helm` (Fahrrad) auf `figur().kopf`,
`fahrradVorn` (von vorn mit Licht, Fahrer in `.hinten`), `treppchen` (1/2), `krone`, `stopphand` (Handfläche zur Kamera), `handtasche`, `vonOben` (Mensch aus der Vogelsicht), `spinnennetz`, `qualm` (Reifenqualm, Staub). Vorbild: `system/ep_20261229_1730/episode.js` (auch Blick durch die Scheibe mit Motorhaube, Fahrt an neun hupenden Autos vorbei, Verbrecherfoto, Draufsicht auf die Lücke, Licht in der Nacht).

## Tankstelle, Zug, Zahn, Tabletten, Sparschwein (tanken.js, seit 30.12.2026)
`import { … } from '../flach/tanken.js'` – `gesicht` (Augen, Brauen, Mund für jeden Gegenstand), `zapf` (Zapfsäule mit Gesicht, Anzeige `zahl`, `kaputt`, Schlauch bis zur `duese: [x, y, Grad]`), `anhaenger` (Rabatt-Schild mit Ziffer, bekommt Flügel), `kanister` (Füllstand), `schnecke` (trägt einen Topfdeckel), `zug` (Türen gehen auf), `zahn` (läuft weg), `schachtel` (Tabletten, wächst mit `hoch`), `sparschwein` (`dick` bläst es auf). Kurzhelfer `TR`, `R`, `P`, `C`, `n1`. Vorbild: `system/ep_20261230_1130/kulisse.js` (sieben Orte, am Ende spult die Kamera zurück).

## Obstabteilung, Traube, Waage, Grill, Gefängnis (traube.js, seit 30.12.2026)
`import { … } from '../flach/traube.js'` – `frucht` (Traube oder `art: 'erdbeere'` mit Gesicht und Armen, Handziele `aL`/`aR`, `sauer` färbt grün), `rispe` (22 Trauben, `rest(n)`), `waage` (Personenwaage, `zeiger(Grad)`), `melone` (`biss(0..4)`), `joghurt`, `loeffel`, `grill` (`.glut` für `feuer` aus kueche.js, `.w` = Würste),
`alarm` (rote Rundumleuchte), `gitter` (Gefängnis), `probierstand` (`.hinten` für Figuren), `kiste`, `obstladen` (Kulisse mit Markise, Farben frei). Vorbild: `system/ep_20261230_1730/episode.js` (auch Oma landet mit Umhang, Tauziehen um die Traube, Zelle mit wachsendem Bart, schlafender Polizist, Handgelenk-Griff im Auftakt).

## Nachtschicht, Stechuhr, Berliner, Sekt, Feuerwerk (nacht.js, seit 31.12.2026)
`import { … } from '../flach/nacht.js'` – `stechuhr` (Gesicht, Zifferblatt `h`/`m`, `hebel`, Lämpchen `licht`, `muetze`; der Mund ist der Kartenschlitz), `berliner` (Krapfen mit Gesicht, `sq`, `rot`), `sektglas` (Füllstand, Perlen, Schaum), `feuerwerk` (`update(t, t0, x, y, R)`, t0 = Explosion), `stempelkarte` (`zahl`, `stempel(k)`), `ofen`, `maibaum`, `sektflasche` (`korken` fliegt). Vorbild: `system/ep_20261231_1130/kulisse.js` (Figuren laufen auf dem Bildschirm mit, während die Kulisse wandert: `weg()`; Geldhaufen wächst um eine Figur; Puderzucker färbt eine Figur weiß). Kein rotes Kreuz auf Kitteln zeichnen, das Zeichen ist geschützt (dort: Herz).

## Silvesterparty, Musikbox, Wohnungstür mit Loch, Bademantel, Mietshaus (party.js, seit 31.12.2026)
`import { … } from '../flach/party.js'` – `box` (Musikbox mit Gesicht, `bass` lässt die Boxen pumpen, `muetze`), `regler` (großer Drehknopf, `winkel(-135..135)`), `wohnungstuer` (von innen, `loch(k)` bricht auf, `.hinten` = Figuren im Loch, `risse`, `beule`, `bretter`), `faust` (von vorn), `splitter` (für `fliegen`),
`nachbar`/`nachbarin` (fertige Figuren im Bademantel; `nachbar().hut('nacht'|'party')`), `bademantel`, `partyhut`, `nachtmuetze`, `lockenwickler` (alle auf `figur().kopf`), `toepfchen`, `kelle`, `besen`, `mond` (Gesicht, Nachtmütze/Partyhut, Sonnenbrille), `mietshaus` (sechs Fenster mit Figuren, `licht(i, k, farbe)`, `kopf(i, {…})`), `girlande`, `partylicht`, `gummi` (Gummiband), `urkunde` (zerreißt mit `riss`). Vorbild: `system/ep_20261231_1730/episode.js` (auch Wohnungen im Schnitt mit wackelnder Wand, Boxenturm, hüpfendes Haus, Bußgeld-Zettel rollt aus).

## Brückentage, Kalender-Dieb, Osterhase, Strand (bruecke.js, seit 01.01.2027)
`import { … } from '../flach/bruecke.js'` – `dieb` (Figur mit Ringelshirt, Maske, Mütze und Jahreszahl auf der Brust; `dreh` immer 0), `sack` (Beute), `tagblatt` (rotes Kalenderblatt mit Ziffer), `osterhase` (`set(x, y, s, spiegel, t)`), `osterei`, `palme`, `papierflieger`, `raketenkoffer` (Schub 0..1), `eisamstiel` (schmilzt mit `k`). Vorbild: `system/ep_20270101_1130/kulisse.js` (auch: Kalender als Boden mit echten Daten, Arbeitstage sind Löcher über Wasser, Bretter fallen auf das gesprochene Wort hinein; Büro schiebt sich von rechts herein; Papierberg auf dem Schreibtisch).

## Silvesterrakete, Auto mit Gesicht, Wetterfrosch, Kleeblatt (rakete.js, seit 01.01.2027)
`import { … } from '../flach/rakete.js'` – `flitzer` (Auto von vorn, Augen = Scheinwerfer, Mund = Kühler; `brand`, `blasen` = Blasen im Lack, `steck: { w, stab }` = Rakete steckt in der Haube, `sq` drückt es platt, `boden: false` in der Luft; Einschlag bei `LOCH`), `rakete` (Teile `.stab`, `.nase`, `.koerper`, auf Wunsch Ziffer), `schweif` (Funken hinter der Düse), `zeigehand`, `wetterfrosch` (`quak` bläst die Kehle auf, Handziele `aL`/`aR`), `froschglas` (`.hinten`, abgeschnitten am Glas), `windsack` (`haeng` 0..1), `windwolke` (pustet), `kleeblatt` (`ab: [4 Werte]` lässt Blätter fallen), `rechnung`, `haeuschen`, `zaun`, `siedlung` (Straße bei Nacht, Farben frei), `erde`. Vorbild: `system/ep_20270101_1730/episode.js` (auch Raketen-Rucksack an `figur().hinten`, Start mit nach unten gedrehtem `feuer`, Mondflug, Schirme mit Gesicht als Versicherung (`schutz`), Handyfoto mit Ausschnitt, Autoturm).

## Führerschein, Schredder, E-Scooter, Schilder, Abschleppwagen, Geldkoffer (schredder.js, seit 02.01.2027)
`import { … } from '../flach/schredder.js'` – `schredder` (Aktenvernichter mit Gesicht, Schlitz oben bei `SCHLITZ`, `an` rattert, `fuell` füllt den Korb, Handziele `aL`/`aR`), `fuehrerschein` (Fantasie-Karte ohne Wappen, `jahr('2003')`, `neu: true` = grüne neue Karte), `streifen` (für `fliegen`), `roller` (E-Scooter von der Seite, Fahrer in `.hinten`), `stoppschild`, `halteverbot` (beide `mast: false` = nur Scheibe), `vignette` (`ab(k)` rollt die Ecke auf), `strafzettel` (Betrag), `abschlepper` (Blinklicht), `geldkoffer` (`auf` 0..1), `schranke` (`zu(k)`), `schluessel`. Vorbild: `system/ep_20270102_1130/kulisse.js` (jede Szene ist eine eigene Gruppe mit eigenen Figuren in `szene(t0, bau, bild)`, der Wechsel schiebt von selbst; Schlange vor dem Amt mit Kamerafahrt, Fahrt durch die Alpen mit Bremsweg). Ton: `tuba` neben `whoosh` löst oft den Rausch-Check in `fertig.py` aus, dann `thud`/`hupe2` nehmen.

## Einkaufstasche mit Gesicht, Hinweisschild, Spürhund, Detektiv, Röntgengerät, Milch (tasche.js, seit 02.01.2027)
`import { … } from '../flach/tasche.js'` – `tasche` (Reißverschluss = Mund: `auf` 0..1, `laune`, `zitter`, Henkel-Griffpunkte `hL`/`hR`, `.innen` liegt im offenen Mund), `schild` (an Ketten, `auge(blick, arg, lid)`), `spuerhund` (`schlaf` legt ihn hin, `blase` schnarcht), `roentgen` (`.bild` = Bildschirm, `.auf` = Band) mit `roentgenbild` (streckt die Zunge raus), `detektiv` (Hut und Trenchcoat auf `figur`), `augenlupe` (Riesenauge, `auge: false` = leer), `milch` (Gesicht, Arme, `weint`), `einkaufszettel` (`marke(k)` zieht den roten Kreis), `schloss`, `kaese`, `apfel` (für `fliegen`), `schiebetuer` (`zu(k)`, `.hinten`), `popcorn`. Vorbild: `system/ep_20270102_1730/episode.js` (auch zwei große Hände zerren an der Tasche, Arme um einen Gegenstand mit `umarmung`, Publikum aus Kunden und Waren, Schild größer als die Erde, Tasche in der Tasche in der Tasche).

## Strafzettel mit Gesicht, Parkuhr, Garage, Ladesäule, Löschwagen, Bäckerei (knolle.js, seit 03.01.2027)
`import { … } from '../flach/knolle.js'` – `knolle` (Strafzettel mit Gesicht, Armen und Beinen, `z` = Zahl auf dem Bauch, `gang`, `sy`/`sx` staucht), `parkuhr` (`.a` schläft grau, `.b` rot mit Zahl), `automat` (Parkscheinautomat), `garagenhaus` (`auf(k)`, `.hinten` im Tor), `ladesaeule` (`alarm`), `rollischild` (`.kopf` schüttelt sich), `loeschwagen` (`.fig` = Fahrer, `blau`), `loeschhelm` und `baeckermuetze` (auf `figur()`), `feuerwehrtor` (`.schild`), `baeckerei` (`.innen` = Licht im Schaufenster), `broetchen`, `toast`, `rollator`, `denkblase` (`.innen`). Vorbild: `system/ep_20270103_1130/kulisse.js` (eine einzige lange Straße: Auto und Kamera fahren auf Schlüsselbildern `KA`/`KC` von Platz zu Platz, der Strafzettel läuft nach und wächst mit der Summe, am Ende spult die Kamera zurück).

## Fußgängerampel, Ampelmännchen, Ente, Straße in die Tiefe, Schuh, Fernglas, Leiter (ente.js, seit 03.01.2027)
`import { … } from '../flach/ente.js'` – `fussampel` (Ursprung = Mastfuß, `h` = Höhe der Gehäusemitte, `licht(rot, gruen)`, `leer(true)` = das rote Männchen ist ausgestiegen), `maennchen` (Leuchtfigur mit Gesicht, Armen und Beinen, Handziele `aL`/`aR`, `gang`; eigene Form, kein Ost- oder Westmännchen), `ente` (Seite, `sp: -1` dreht sie um, `auf` Schnabel, `fl` Flügel, `muetze: true` = Polizei, `ring` dunkel + dunkle Farben = Schattenriss), `gasse` (Blick längs der Straße: Häuser, Gehwege, Ampelfurt, Sonne; Farben frei, Bordsteine bei x 210/870, Horizont y 810), `schuh` (großer Turnschuh mit Hosenbein, Du-Sicht), `fernglas` (Riesenaugen, `blick`), `leiter`, `steppenlaeufer`, `note`. Vorbild: `system/ep_20270103_1730/episode.js` (auch Kinderchor aus 20 Figuren, Zeigefinger von allen Seiten, Männchen wächst über die Stadt, Zeitraffer mit Sonne und Mond, Auto kracht in die Ampel). Mit `h: 520` bleibt das rote Licht unter der Überschrift sichtbar; stehende Figuren höchstens `s: .97`, sonst verschwindet der Kopf hinter dem Titel.
