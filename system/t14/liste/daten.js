// INHALT DER LISTE – pro Folge neu ausfüllen. Beispiel: Folge vom 23.12.2026 (Promille).
export default {
  chip: 'Kleingedruckt',
  // auftakt: ['NEUE DROHNE?', 'BIS 50.000 €'],            // PFLICHT seit 25.12.2026: Titel über der Auftakt-Szene (Satz 1), je höchstens 15 Zeichen; Beispiel: ../liste_drohne/
  titel: ['8 PROMILLE-REGELN', 'FÜR DIE FEIERTAGE'],        // Titel der Tafel ab Satz 2 (auf der Karte ab Bild 0): zwei Zeilen, je höchstens 19 Zeichen, zweite wird gelb
  // titelKarte: ['NEUE DROHNE:', 'BIS 50.000 € STRAFE'],  // Titel nur für die stumme Karte: zuerst die Folge, je höchstens 19 Zeichen
  frage: ['WELCHE NUMMER', 'KANNTEST DU NICHT?'],           // ersetzt den Titel bei der Schlussfrage
  quelle: 'QUELLEN: BKATV · STVG · ADAC — STAND 22.12.2026', // höchstens 52 Zeichen, immer mit Stand
  merk: 'SPEICHERN FÜR DIE FEIERTAGE',                      // nur auf der stummen Karte
  farben: ['#050814', '#0b1430', '#172a55', '#22386a'],     // Verlauf oben -> unten, immer dunkel (die Liste muss lesbar bleiben)
  einstieg: { zaehlwort: 'Acht', kernwort: 'teuer' },       // zaehlwort aus Satz 2 (Zeilen zählen durch), kernwort aus Satz 1 (stärkstes Wort, zweiter Schlag im Auftakt)
  ersterAbsatz: 3,                                          // in welchem Absatz von script.txt Zeile 1 beginnt (danach ein Absatz pro Zeile)
  quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',  // quelleAbsatz weglassen, wenn die Quelle nicht gesprochen wird
  leuchte: { wort: 'dort', absatz: 9, zeile: 3 },           // optional: eine frühere Zeile leuchtet noch einmal auf
  zeilen: [
    // fall = links (höchstens 24 Zeichen) · wert = rechts (höchstens 10 Zeichen) · art: 'geld' gelb, 'rot' verboten/Strafe, 'gruen' erlaubt, 'weiss' neutral
    // wort = gesprochenes Wort, auf das der Wert aufspringt (so, wie es in words.json steht; Zahlen als Ziffern) – bei Dopplungen ['wort', 1] für das zweite im Absatz
    // zusatz = kleine Zeile darunter, je [Text, Wort], zusammen höchstens 32 Zeichen · geheim = [Platzhalter, Wort, ab dem der Fall sichtbar wird]
    { fall: 'Probezeit / unter 21', wert: '250 €', art: 'geld', wort: '250', zusatz: [['0,0 PROMILLE', '0,0'], ['+ 1 PUNKT', 'Punkt']] },
    { fall: 'ab 0,3 ‰ + Fahrfehler', wert: 'STRAFTAT', art: 'rot', wort: 'Straftat', zusatz: [['ODER UNFALL', 'Unfall']] },
    { fall: 'ab 0,5 ‰', wert: '500 €', art: 'geld', wort: '500', zusatz: [['+ 2 PUNKTE', 'Punkte'], ['1 MONAT FAHRVERBOT', 'Monat']] },
    { fall: 'beim 2. Mal', wert: '1.000 €', art: 'geld', wort: '1.000', zusatz: [['+ 2 PUNKTE · 3 MONATE FAHRVERBOT', 'Monate']] },
    { fall: 'beim 3. Mal', wert: '1.500 €', art: 'geld', wort: '1.500', zusatz: [['+ 2 PUNKTE · 3 MONATE FAHRVERBOT', 'Monate']] },
    { fall: 'ab 1,1 ‰', wert: 'STRAFTAT', art: 'rot', wort: 'Straftat', zusatz: [['AUCH OHNE FAHRFEHLER', 'Auch']] },
    { fall: 'E-Scooter', wert: 'WIE AUTO', art: 'weiss', wort: 'dieselben', geheim: ['ohne Auto …', 'E-Scooter'], zusatz: [['AB 0,5: 500 € + 1 MONAT', '500']] },
    { fall: 'Fahrrad ab 1,6 ‰', wert: 'STRAFTAT', art: 'rot', wort: 'Straftat', geheim: ['ohne Auto …', 'Fahrrad'], zusatz: [['DAZU DROHT DIE MPU', 'MPU']] },
  ],
};
