// INHALT DER LISTE – Folge vom 27.12.2026 (Was dein Vermieter nicht darf). Erklärung der Felder: system/t14/liste/daten.js
export default {
  chip: 'Kleingedruckt',
  auftakt: ['VERMIETER HAT', 'DEN SCHLÜSSEL?'],
  titel: ['DAS DARF DEIN', 'VERMIETER NICHT'],
  frage: ['WELCHE NUMMER', 'KENNST DU?'],
  quelle: 'QUELLE: BGB · BGH · TEST.DE — STAND 26.12.2026',
  merk: 'SPEICHERN FÜR DEN NÄCHSTEN BRIEF',
  farben: ['#0b1020', '#141c38', '#1c2a50', '#22345e'],
  einstieg: { zaehlwort: 'Acht', kernwort: 'Schlüssel' },
  ersterAbsatz: 3, quelleAbsatz: 11, frageAbsatz: 12, bitteWort: 'Schreib',
  leuchte: { wort: 'Zweifamilienhaus', absatz: 11, zeile: 8 },
  zeilen: [
    { fall: 'Hohe Kaution', wert: 'MAX. 3', art: 'geld', wort: 'drei', zusatz: [['KALTMIETEN', 'Schluss']] },
    { fall: 'Kaution auf einmal', wert: '3 RATEN', art: 'gruen', wort: 'Raten', zusatz: [['MONATLICH, GLEICH GROSS', 'zahlen']] },
    { fall: 'Schlüssel behalten', wert: 'NEIN', art: 'rot', wort: 'rausrücken', zusatz: [['NUR MIT DEINEM OK', 'rausrücken']] },
    { fall: 'Einfach reinkommen', wert: 'NEIN', art: 'rot', wort: 'Unangekündigt', zusatz: [['UNANGEKÜNDIGT', 'darf'], ['NUR IM NOTFALL', 'Notfall']] },
    { fall: 'Tiere verbieten', wert: 'NEIN', art: 'rot', wort: 'Pauschal', zusatz: [['NICHT PAUSCHAL', 'geht'], ['ABER FRAGEN', 'nicht']] },
    { fall: 'Duschen verbieten', wert: 'NEIN', art: 'rot', wort: 'unwirksam', zusatz: [['NACH 22 UHR', '22'], ['MEIST UNWIRKSAM', 'Meist']] },
    { fall: 'Alte Nebenkosten', wert: '12 MONATE', art: 'geld', wort: 'zwölf', geheim: ['endet an Silvester …', 'Nebenkosten'], zusatz: [['FÜR 2025: MEIST BIS 31.12.', '2025']] },
    { fall: 'Grundlos kündigen', wert: 'NEIN', art: 'rot', wort: 'Grund', zusatz: [['GRUND NÖTIG', 'Grund'], ['Z. B. EIGENBEDARF', 'Eigenbedarf']] },
  ],
};
