// INHALT DER LISTE – Folge vom 29.12.2026 (Böllern: 8 Regeln). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['ILLEGALER BÖLLER:', 'BIS 3 JAHRE HAFT'],
  titel: ['8 BÖLLER-REGELN', 'FÜR SILVESTER'],
  titelKarte: ['FALSCH GEBÖLLERT?', 'KOSTET BIS 50.000 €'],
  frage: ['BÖLLERST DU NOCH', 'ODER LÄSST DU ES?'],
  quelle: 'QUELLEN: SPRENGG · 1. SPRENGV · VZ — STAND 28.12.26',
  merk: 'SPEICHERN BIS SILVESTER',
  farben: ['#080b20', '#101638', '#1b2350', '#2a3068'],
  einstieg: { zaehlwort: 'Acht', kernwort: 'strafbar' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  zeilen: [
    { fall: 'Kaufen', wert: '29.–31.12.', art: 'geld', wort: '31.', zusatz: [['NUR AN DIESEN 3 TAGEN', 'nur']] },
    { fall: 'Raketen und Böller', wert: 'AB 18', art: 'geld', wort: '18', zusatz: [['KATEGORIE F2', 'Raketen']] },
    { fall: 'Zünden', wert: '2 TAGE', art: 'geld', wort: 'Silvester', zusatz: [['31. DEZEMBER', 'Silvester'], ['1. JANUAR', 'Neujahr']] },
    { fall: 'Neben Krankenhaus', wert: 'VERBOTEN', art: 'rot', wort: 'verboten', zusatz: [['KIRCHE', 'Kirche'], ['KINDER- + ALTERSHEIM', 'Kinderheim']] },
    { fall: 'Neben Strohdach', wert: 'VERBOTEN', art: 'rot', wort: 'verboten', zusatz: [['UND ALLEM, WAS LEICHT BRENNT', 'Zunder']] },
    { fall: 'Ohne Zulassung', wert: 'STRAFTAT', art: 'rot', wort: 'drei', geheim: ['mit Handschellen …', 'Zulassung'], zusatz: [['BIS 3 JAHRE GEFÄNGNIS', 'Jahre']] },
    { fall: 'Profi-Feuerwerk F3/F4', wert: 'VERBOTEN', art: 'rot', wort: 'verboten', zusatz: [['OHNE ERLAUBNIS', 'Erlaubnis']] },
    { fall: 'Falscher Tag, falscher Ort', wert: '<span style="padding-right:8px">50.000 €</span>', art: 'rot', wort: '50.000', zusatz: [['BUSSGELD: BIS ZU', 'bis']] },
  ],
};
