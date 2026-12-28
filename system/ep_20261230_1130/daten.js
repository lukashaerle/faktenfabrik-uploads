// INHALT DER LISTE – Folge vom 30.12.2026 (8 Beträge zum 1. Januar 2027). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['TANKRABATT WEG:', '17 CENT JE LITER'],
  titel: ['8 BETRÄGE', 'AB 1. JANUAR 2027'],
  titelKarte: ['TANKRABATT WEG:', '17 CENT JE LITER'],
  frage: ['WELCHE NUMMER', 'TRIFFT DICH?'],
  quelle: 'QUELLEN: BUNDESREG. · AOK · ADAC — STAND 28.12.26',
  merk: 'SPEICHERN FÜR 2027',
  farben: ['#080b20', '#0f1b3e', '#173058', '#1f4470'],
  einstieg: { zaehlwort: 'Acht', kernwort: '17' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Tankrabatt endet', wert: '~17 CENT', art: 'rot', wort: 'endet', zusatz: [['JE LITER', 'Rabatt'], ['DECKEL AB 6.1.', 'sechsten']] },
    { fall: 'Deutschlandticket', wert: '66,80 €', art: 'geld', wort: '66', zusatz: [['BISHER 63 €', 'kostet']] },
    { fall: 'Krankenhaus', wert: '15 €/TAG', art: 'geld', wort: '15', zusatz: [['BISHER 10 €', 'statt'], ['MAX. 28 TAGE', '10']] },
    { fall: 'Medikamente', wert: 'BIS 15 €', art: 'geld', wort: '15', zusatz: [['AB 7,50 €', 'Zuzahlung'], ['BISHER 5–10 €', 'statt']] },
    { fall: 'Zahnersatz', wert: '50 %', art: 'rot', wort: '50', zusatz: [['REGELVERSORGUNG', 'Kasse'], ['BISHER 60 %', '60']] },
    { fall: 'Minijob', wert: '633 €', art: 'gruen', wort: '633', zusatz: [['BISHER 603 €', 'Euro'], ['IM MONAT', 'Monat']] },
    { fall: 'Mindestlohn', wert: '14,60 €', art: 'gruen', wort: '14', zusatz: [['BISHER 13,90 €', 'Euro']] },
    { fall: 'Kindergeld', wert: '259 €', art: 'weiss', wort: '259', geheim: ['tut nur so …', 'Kindergeld'], zusatz: [['BLEIBT VORERST GLEICH', 'erst']] },
  ],
};
