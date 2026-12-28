/* Havnesjefen – reglene i spillet, uten grafikk, så de kan testes for seg (node).
   Egenprodusert for TLLfluenseren.
   En «last» er konteinere i den rekkefølgen de kommer fra skipet. nr = når de hentes (1 først).
   Et «forslag» er en liste med rader: forslag[i] = raden der konteiner i ble satt. */
export const NIVAA = {
  1: { navn: 'Nybegynner', rader: 3, hoyde: 3, antall: 6, kjol: 0, tung: 0, ser: 99 },
  2: { navn: 'Trygg', rader: 4, hoyde: 3, antall: 9, kjol: 3, tung: 0, ser: 99 },
  3: { navn: 'Ekspert', rader: 4, hoyde: 4, antall: 11, kjol: 2, tung: 3, ser: 3, melding: 6 },
};
export const STROM = [0, 1];                 // rad A og B har strømuttak (nivå 2 og 3)
export const RAD = 'ABCD';

function tilfeldig(fro) { let s = fro >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function trekk(niva, fro) {
  const N = NIVAA[niva], r = tilfeldig(fro * 7 + niva), nr = Array.from({ length: N.antall }, (_, i) => i + 1);
  for (let i = nr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [nr[i], nr[j]] = [nr[j], nr[i]]; }
  const last = nr.map((n, i) => ({ id: i, nr: n, type: '' })), pos = last.map(c => c.id).sort(() => r() - 0.5);
  pos.slice(0, N.kjol).forEach(i => { last[i].type = 'kjol'; }); pos.slice(N.kjol, N.kjol + N.tung).forEach(i => { last[i].type = 'tung'; });
  return last;
}
/* Lager en last som lar seg løse uten ekstra løft, men ikke av seg selv */
export function lagLast(niva, fro) {
  for (let k = 0; k < 400; k++) {
    const last = trekk(niva, fro + k * 1000), b = beste(niva, last, []);
    if (b && b.ekstra === 0 && kost(niva, last, paaRad(niva, last)) >= NIVAA[niva].rader - 1) return last;
  }
  throw new Error('Fant ingen last');
}
/* Slik blir det hvis man bare fyller rad for rad */
function paaRad(niva, last) { const S = tomme(niva), f = []; for (const c of last) { const r = S.findIndex((_, r) => !feil(niva, S, c, r)); if (r < 0) return f; S[r].push(c); f.push(r); } return f; }
export const tomme = niva => Array.from({ length: NIVAA[niva].rader }, () => []);
export const stable = (niva, last, forslag) => { const S = tomme(niva); forslag.forEach((r, i) => S[r].push(last[i])); return S; };

/* Hvorfor kan ikke c settes i rad r? Tom tekst = lov */
export function feil(niva, S, c, r) {
  if (S[r].length >= NIVAA[niva].hoyde) return `Rad ${RAD[r]} er full.`;
  if (c.type === 'kjol' && !STROM.includes(r)) return 'Kjølekonteineren må ha strøm. Bare rad A og B har strømuttak.';
  if (c.type === 'tung' && S[r].length && S[r].at(-1).type !== 'tung') return 'En tung konteiner kan ikke stå oppå en lettere. Tungt gods skal stå lavt.';
  return '';
}
/* Konteinere som står oppå en som skal hentes før dem. Hver av dem gir minst ett ekstra løft. */
export const blokkerer = S => S.reduce((n, s) => { let m = Infinity; for (const c of s) { if (c.nr > m) n++; m = Math.min(m, c.nr); } return n; }, 0);

/* Hentingen: konteinerne hentes i nummerrekkefølge. Det som står i veien, flyttes dit det gjør minst skade. */
export function hent(niva, S0) {
  const S = S0.map(s => [...s]), trekk = []; let ekstra = 0;
  for (const c of S.flat().sort((a, b) => a.nr - b.nr)) {
    const fra = S.findIndex(s => s.includes(c)), t = { c, fra, flytt: [] };
    while (S[fra].at(-1) !== c) {
      const x = S[fra].pop(), min = r => Math.min(99, ...S[r].map(q => q.nr));
      const ledig = S.map((_, r) => r).filter(r => r !== fra && S[r].length < NIVAA[niva].hoyde), lov = ledig.filter(r => !feil(niva, S, x, r)), valg = lov.length ? lov : ledig;
      const bra = valg.filter(r => min(r) > x.nr), til = bra.length ? bra.reduce((a, b) => min(b) < min(a) ? b : a) : valg.reduce((a, b) => min(b) > min(a) ? b : a);
      S[til].push(x); t.flytt.push({ c: x, til, h: S[til].length - 1, fraH: S[fra].length }); ekstra++;
    }
    t.h = S[fra].length - 1; S[fra].pop(); trekk.push(t);
  }
  return { trekk, ekstra };
}
export const kost = (niva, last, forslag) => hent(niva, stable(niva, last, forslag)).ekstra;

/* Beste mulige forslag når de første valgene (start) allerede er tatt */
export function beste(niva, last, start) {
  const S = stable(niva, last, start), f = [...start]; let best = null, tell = 0;
  const sok = i => {
    if (++tell > 250000 || best?.ekstra === 0) return;
    if (best && blokkerer(S) >= best.ekstra) return;
    if (i === last.length) { const e = hent(niva, S).ekstra; if (!best || e < best.ekstra) best = { ekstra: e, forslag: [...f] }; return; }
    const c = last[i], rang = r => { const m = Math.min(99, ...S[r].map(q => q.nr)); return m > c.nr ? m : 200 - m; };
    for (const r of S.map((_, r) => r).filter(r => !feil(niva, S, c, r)).sort((a, b) => rang(a) - rang(b))) { S[r].push(c); f.push(r); sok(i + 1); S[r].pop(); f.pop(); }
  };
  sok(start.length); return best;
}
/* Ekspert: etter noen konteinere kommer det melding om at én blir forsinket og hentes sist */
export function meldingFor(niva, last) {
  const n = NIVAA[niva].melding; if (!n) return null;
  const c = last.slice(0, n).reduce((a, b) => b.nr < a.nr ? b : a); return { etter: n, id: c.id };
}
export const medMelding = (niva, last) => { const m = meldingFor(niva, last); return m ? last.map(c => c.id === m.id ? { ...c, nr: last.length + 1, sen: true } : c) : last; };

/* Forslaget som en kort kode i lenka: #2-17-ABBCA */
export const kode = (niva, fro, forslag) => `${niva}-${fro}-${forslag.map(r => RAD[r]).join('')}`;
export function lesKode(tekst) {
  const m = /^#?([123])-(\d{1,4})-([A-D]{1,11})$/.exec(tekst || ''); if (!m) return null;
  const niva = +m[1], fro = +m[2], last = lagLast(niva, fro), f = [...m[3]].map(b => RAD.indexOf(b)), S = tomme(niva); if (f.length > last.length) return null;
  const n = NIVAA[niva].melding ?? 99, sein = medMelding(niva, last);
  for (let i = 0; i < f.length; i++) { const c = (i >= n ? sein : last)[i]; if (f[i] >= S.length || feil(niva, S, c, f[i])) return null; S[f[i]].push(c); }
  return { niva, fro, forslag: f };
}
