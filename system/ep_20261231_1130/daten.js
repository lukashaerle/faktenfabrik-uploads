// INHALT DER LISTE – Folge vom 31.12.2026 (7 Zuschläge, die steuerfrei sind). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['ZUSCHLAG HEUTE', 'STEUERFREI'],
  titel: ['7 ZUSCHLÄGE:', 'SO VIEL STEUERFREI'],
  titelKarte: ['ZUSCHLAG HEUTE:', 'BIS 125 % STEUERFREI'],
  frage: ['WER ARBEITET', 'HEUTE NACHT?'],
  quelle: 'QUELLEN: § 3B ESTG · VLH · HAUFE — STAND 30.12.26',
  merk: 'SPEICHERN FÜR DIE SCHICHT',
  farben: ['#0a0a26', '#171546', '#2a2266', '#3a2c78'],
  einstieg: { zaehlwort: 'Sieben', kernwort: '125' },
  ersterAbsatz: 3, quelleAbsatz: 10, frageAbsatz: 11, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Silvester ab 14 Uhr', wert: 'BIS 125 %', art: 'geld', wort: '125', zusatz: [['NUR STUNDEN AB 14 UHR', 'Uhr']] },
    { fall: 'Nachts 20 bis 6 Uhr', wert: 'BIS 25 %', art: 'geld', wort: '25', zusatz: [['KOMMT OBENDRAUF', 'obendrauf']] },
    { fall: 'Sonntags', wert: 'BIS 50 %', art: 'weiss', wort: '50', zusatz: [['OHNE FEIERTAG', 'nur']] },
    { fall: 'Weihnachten, 1. Mai', wert: 'BIS 150 %', art: 'geld', wort: '150', zusatz: [['AUCH 24.12. AB 14 UHR', 'Weihnachten']] },
    { fall: 'Nachts 0 bis 4 Uhr', wert: 'BIS 40 %', art: 'geld', wort: '40', zusatz: [['BEGINN VOR MITTERNACHT', 'angefangen']] },
    { fall: 'Neujahr', wert: 'BIS 125 %', art: 'geld', wort: '125', zusatz: [['GESETZLICHER FEIERTAG', 'Feiertag']] },
    { fall: 'Neujahr + Nacht', wert: 'BIS 165 %', art: 'gruen', wort: '165', geheim: ['macht den Chef blass …', 'zusammen'], zusatz: [['125 + 40 · 0 BIS 4 UHR', 'zusammen']] },
  ],
};
