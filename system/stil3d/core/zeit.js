// Zeitpunkte aus der Sprachaufnahme: wt('Regler') = Sekunde, in der das Wort beginnt.
// Bewegungen starten immer auf dem Wort, das sie benennt.
const norm = (s) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');

export function zeiten(DATA) {
  const W = DATA.words;
  function wt(word, nth = 0, { end = false, ab = 0 } = {}) {
    const key = norm(word); let k = 0;
    for (const w of W) {
      if (w.s < ab) continue;
      if (norm(w.t).startsWith(key)) { if (k === nth) return end ? w.e : w.s; k++; }
    }
    throw new Error('Wort „' + word + '“ nicht in der Aufnahme gefunden');
  }
  const absatz = (p) => W[DATA.paras[p - 1]].s;          // Beginn von Absatz p (1 = Hook)
  const absatzEnde = (p) => (p < DATA.paras.length ? W[DATA.paras[p] - 1].e : W[W.length - 1].e);
  return { wt, absatz, absatzEnde, DUR: DATA.dur };
}
