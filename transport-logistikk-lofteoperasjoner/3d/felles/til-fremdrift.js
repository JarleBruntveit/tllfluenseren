/* Kobler en 3D-øvelse til fremdriften i et kapittel (felles/fremdrift.js må være lastet).
   Aktiviteten ligger i kapitlets data.js med type 'spill3d' og samme id. Alt lagres bare i elevens nettleser. */
const NAVN = { kap1: 'kapittel 1', kap6: 'kapittel 6' };
const FAG = '/transport-logistikk-lofteoperasjoner/';
const TLL = window.TLL;

/* Lagre resultatet (0–100) og vis at det er med. Det beste resultatet teller. */
export function lagreResultat(kap, akt, pct, boks) {
  if (!TLL) return;
  TLL.registrerResultat(kap, TLL.lesLager(kap), akt, pct);
  boks.replaceChildren(); boks.hidden = false;
  if (TLL.lesLager(kap).best[akt] == null) { boks.textContent = 'Resultatet kunne ikke lagres i denne nettleseren.'; return; }
  const a = document.createElement('a'); a.href = `${FAG}${kap}/#/rapport`; a.textContent = 'Lever fremdriften';
  boks.append(`Resultatet er lagret i fremdriften din i ${NAVN[kap]}. `, a);
}
/* Skrivesvaret følger elevens lagringsvalg i kapitlet og blir med når eleven leverer fremdriften. */
export function lagreTekst(kap, akt, tekst, tillegg = '') {
  if (!TLL || !TLL.lesLager(kap).saveText) return false;
  const k = TLL.tekstNokkel(kap, akt); if (!tekst.trim()) { TLL.ls.del(k); return true; }
  return TLL.ls.set(k, tekst.trim() + (tillegg ? '\n\n' + tillegg : ''));
}
