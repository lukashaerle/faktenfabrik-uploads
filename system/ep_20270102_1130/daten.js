// INHALT DER LISTE – Folge vom 02.01.2027 (Neu für Autofahrer 2027). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['DIESER SCHEIN', 'MUSS WEG'],
  titel: ['NEU FÜR AUTOFAHRER', '2027: 8 REGELN'],
  titelKarte: ['SCHEIN VON 2003?', 'MUSS JETZT WEG'],
  frage: ['WELCHES JAHR', 'STEHT AUF DEINEM?'],
  quelle: 'ADAC · BUNDESREGIERUNG — STAND 01.01.2027',
  merk: 'SPEICHERN FÜR 2027',
  farben: ['#120a24', '#24123f', '#3a1d58', '#4a2a6a'],
  einstieg: { zaehlwort: 'Acht', kernwort: '2004' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Schein von 2002–2004', wert: '19. JAN.', art: 'geld', wort: '19', zusatz: [['UMTAUSCH', 'umtauschen'], ['VOR 1953 GEB.: 2033', 'Januar']] },
    { fall: 'Frist verpasst', wert: '10 €', art: 'rot', wort: '10', zusatz: [['VERWARNUNGSGELD', 'Verwarnungsgeld']] },
    { fall: 'Führerschein im Handy', wert: 'GILT', art: 'gruen', wort: 'gilt', zusatz: [['NUR IN DEUTSCHLAND', 'nur'], ['MIT AUSWEIS', 'Deutschland']] },
    { fall: 'E-Scooter', wert: 'JE 25 €', art: 'rot', wort: '25', zusatz: [['ZU ZWEIT', 'Oma'], ['GEHWEG', 'Gehweg'], ['AB 1. MÄRZ', 'März']] },
    { fall: 'Stoppschild überfahren', wert: '80 €', art: 'rot', wort: '80', zusatz: [['ÖSTERREICH', 'Österreich']] },
    { fall: 'Im Halteverbot', wert: '60 €', art: 'rot', wort: '60', zusatz: [['ÖSTERREICH', 'Halteverbot']] },
    { fall: 'Vignette', wert: 'DIGITAL', art: 'weiss', wort: 'digital', zusatz: [['ÖSTERREICH', 'Vignette'], ['KLEBEN IST VORBEI', 'Vorbei']] },
    { fall: 'Auto bar: höchstens', wert: '10.000 €', art: 'geld', wort: '10.000', geheim: ['dein Geldkoffer …', 'kaufst'], zusatz: [['BEIM HÄNDLER', 'Händler'], ['AB 10. JULI', 'Juli']] },
  ],
};
