/* Fremdrift og elevrapport for TLLfluenseren.
   Alt lagres bare i elevens nettleser (localStorage). Ingenting sendes noe sted.
   Eleven kan laste ned en rapport (fil eller tekstkode) og levere den i Teams.
   Læreren åpner rapportene på lærersiden, som også bare jobber lokalt i nettleseren. */
(function(){
'use strict';
const TLL = window.TLL = window.TLL || {};
TLL.kapitler = TLL.kapitler || {};            // kapitteldata registrert av data.js
TLL.registrer = k => { TLL.kapitler[k.id] = k; };

const PREFIX = 'tll-';
const PROVER = 'tll-prover';
const ls = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k, v); return true; } catch(e){ return false; } },
  del(k){ try { localStorage.removeItem(k); } catch(e){} },
  keys(){ const out = []; try { for (let i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch(e){} return out; }
};
TLL.ls = ls;

/* ---------- lagring per kapittel ---------- */
/* saveText: lagre det eleven skriver. Standard er «Min egen PC» (alle elever har egen PC, avtalt med Jarle 22.11.2026).
   pcValg: 2 = lagret etter at standarden ble endret. Eldre lagring hadde saveText:false som standard, så den flyttes over til egen PC. */
const tom = () => ({ lvl: 0, best: {}, log: {}, saveText: true, pcValg: 2 });
TLL.lesLager = id => {
  let s = tom();
  try { const r = JSON.parse(ls.get(PREFIX + id)); if (r) { s = Object.assign(s, r); if (r.pcValg !== 2) { s.saveText = true; s.pcValg = 2; } } } catch(e){}
  s.best = s.best || {}; s.log = s.log || {};
  return s;
};
TLL.skrivLager = (id, s) => ls.set(PREFIX + id, JSON.stringify(s));
TLL.registrerResultat = (id, store, actId, pct) => {
  pct = Math.max(0, Math.min(100, Math.round(pct)));
  const now = new Date().toISOString();
  const l = store.log[actId] || { n: 0, forste: now };
  l.n++; l.siste = now; l.sist = pct;
  store.log[actId] = l;
  if (!(store.best[actId] >= pct)) store.best[actId] = pct;
  TLL.skrivLager(id, store);
};
TLL.tekstNokkel = (id, actId) => PREFIX + id + '-txt-' + actId;
TLL.tekstNokler = id => ls.keys().filter(k => k && k.indexOf(PREFIX + id + '-txt-') === 0);

/* ---------- prøver ---------- */
TLL.lesProver = () => { try { return JSON.parse(ls.get(PROVER)) || []; } catch(e){ return []; } };
/* Hver prøve får en id (pid), så den kan leveres alene. svar: [[spørsmål, elevens svar, riktig svar, 1/0], …] (fra 12.2026). */
TLL.lagreProve = r => {
  if (!r.pid) r.pid = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const all = TLL.lesProver(); all.push(r);
  /* Svarene tar plass: behold dem bare for de 20 nyeste prøvene */
  const kort = all.slice(-50).map((p, i, a) => i < a.length - 20 && p.svar ? Object.assign({}, p, { svar: undefined }) : p);
  ls.set(PROVER, JSON.stringify(kort));
  return r;
};

/* ---------- exit ticket ---------- */
/* Svarene lagres som en tekst på kapitlet (samme regler som skriveoppgaver), så «Slett alt i kapitlet» også fjerner dem. */
TLL.EXIT = 'exit-ticket';
TLL.lesExit = id => { try { return JSON.parse(ls.get(TLL.tekstNokkel(id, TLL.EXIT))) || null; } catch(e){ return null; } };
TLL.lagreExit = (id, e) => ls.set(TLL.tekstNokkel(id, TLL.EXIT), JSON.stringify(e));

/* ---------- rapport ---------- */
function fnv(str){ let h = 0x811c9dc5; for (let i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
/* i/o/e finnes bare i nyere rapporter. Er de undefined, faller de ut av JSON, så eldre rapporter får samme sjekksum. */
const kropp = r => JSON.stringify({ t: r.type, v: r.versjon, f: r.fag, n: r.navn, k: r.klasse, d: r.laget, kap: r.kapitler, p: r.prover, i: r.innlevering, o: r.omfang, e: r.exit });
TLL.sjekksum = r => fnv('tllfluenseren|' + kropp(r));

/* minne: { kapId: { actId: tekst } } for tekster som bare ligger i minnet (delt PC)
   innlevering: 'fremdrift' (standard), 'prove' eller 'exit'. Alle tre bruker samme format og samme PDF-mal.
   alle: true tar med alle kapitler. Ellers gjelder fremdriften bare kapittelId (én rapport per kapittel, avtalt 10.12.2026).
   prove: prøven som leveres (innlevering 'prove'). exit: { sp: [[spørsmål, svar]], dato } (innlevering 'exit'). */
TLL.lagRapport = ({ navn, klasse, kapittelId, medTekst, minne, alle, innlevering, prove, exit }) => {
  innlevering = innlevering || 'fremdrift';
  const bareEtt = kapittelId && !alle;
  const kapIds = new Set(bareEtt ? [kapittelId] : Object.keys(TLL.kapitler));
  if (kapittelId) kapIds.add(kapittelId);
  if (!bareEtt){
    (TLL.KAPITLER || []).forEach(k => kapIds.add(k.id));
    ls.keys().forEach(k => { const m = /^tll-(kap\d+)$/.exec(k || ''); if (m) kapIds.add(m[1]); });
  }
  if (innlevering !== 'fremdrift') kapIds.clear();
  const kapitler = {};
  kapIds.forEach(id => {
    const s = TLL.lesLager(id);
    const res = {};
    Object.keys(s.best).forEach(a => {
      const l = s.log[a] || {};
      res[a] = { best: s.best[a], sist: l.sist != null ? l.sist : s.best[a], n: l.n || 1, forste: l.forste || null, siste: l.siste || null };
    });
    const tekster = {}, paabegynt = new Set();
    const lesTekst = (a, tekst) => {
      if (!tekst?.trim()) return;
      if (!Object.hasOwn(res, a)) paabegynt.add(a);
      if (medTekst) tekster[a] = tekst.slice(0, 5000);
    };
    TLL.tekstNokler(id).forEach(k => { const a = k.split('-txt-')[1]; if (a !== TLL.EXIT) lesTekst(a, ls.get(k)); });
    Object.entries(minne?.[id] || {}).forEach(([a, tekst]) => lesTekst(a, tekst));
    if (id === kapittelId || Object.keys(res).length || Object.keys(tekster).length || paabegynt.size) {
      kapitler[id] = { niva: s.lvl || 0, resultater: res, tekster };
      if (paabegynt.size) kapitler[id].paabegynt = [...paabegynt];
    }
  });
  const medKap = p => !bareEtt || (p.kap || []).includes(kapittelId);
  const prover = innlevering === 'prove' ? (prove ? [prove] : [])
    : innlevering === 'exit' ? [] : TLL.lesProver().filter(medKap);
  /* Exit ticket: med i sin egen innlevering, og i fremdriften for kapitlet hvis eleven har svart */
  let exitListe = [];
  if (innlevering === 'exit' && exit) exitListe = [Object.assign({ kap: kapittelId }, exit)];
  else if (innlevering === 'fremdrift' && medTekst) [...kapIds].forEach(id => {
    const e = TLL.lesExit(id) || (minne?.[id]?.[TLL.EXIT] && JSON.parse(minne[id][TLL.EXIT]));
    if (e && e.sp && e.sp.some(x => x[1] && x[1].trim())) exitListe.push(Object.assign({ kap: id }, e));
  });
  const r = {
    type: 'tllfluenseren-fremdrift', versjon: 2, fag: (TLL.FAG && TLL.FAG.id) || 'tll',
    innlevering, omfang: bareEtt ? kapittelId : 'alle',
    navn: String(navn || '').trim().slice(0, 60), klasse: String(klasse || '').trim().slice(0, 20),
    laget: new Date().toISOString(), kapitler, prover
  };
  if (exitListe.length) r.exit = exitListe.map(e => ({ kap: e.kap, dato: e.dato || r.laget, sp: e.sp.map(([q, s]) => [String(q), String(s || '').slice(0, 2000)]) }));
  r.kontroll = TLL.sjekksum(r);
  return r;
};
const TYPE_FIL = { fremdrift: 'fremdrift', prove: 'prove', exit: 'exitticket' };
const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/æ/g,'ae').replace(/ø/g,'o').replace(/å/g,'a').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'elev';
/* kap2-fremdrift-ola-n-2026-12-10.pdf · kap2-prove-… · kap2-exitticket-… · alle-kapitler-fremdrift-… (eldre: fremdrift-…) */
TLL.filnavn = r => {
  const kap = r.innlevering === 'prove' ? ((r.prover[0] || {}).kap || []).join('-') : r.innlevering === 'exit' ? ((r.exit || [])[0] || {}).kap : r.omfang;
  const forst = !kap || kap === 'alle' ? 'alle-kapitler' : kap;
  return `${forst}-${TYPE_FIL[r.innlevering] || 'fremdrift'}-${slug(r.navn)}-${r.laget.slice(0,10)}.pdf`;
};
TLL.lastNed = async r => {
  const { lagRapportPdf } = await import('/transport-logistikk-lofteoperasjoner/felles/rapport-pdf.js?v=innlevering-1');
  const blob = await lagRapportPdf(r, TLL);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = TLL.filnavn(r);
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
};
const b64e = s => btoa(unescape(encodeURIComponent(s)));
const b64d = s => decodeURIComponent(escape(atob(s)));
TLL.rapportKode = r => 'TLLRAPPORT:' + b64e(JSON.stringify(r));

/* PDF-er fra TLL har rapportkoden i dokumentets Keywords-felt. */
TLL.lesRapporter = tekst => {
  const ut = [];
  const legg = (obj, kilde) => {
    if (!obj || obj.type !== 'tllfluenseren-fremdrift' || typeof obj.kapitler !== 'object') { ut.push({ feil: 'Ikke en fremdriftsrapport', kilde }); return; }
    ut.push({ data: obj, endret: TLL.sjekksum(obj) !== obj.kontroll, kilde });
  };
  const t = String(tekst || '').trim();
  if (!t) return ut;
  if (t[0] === '{'){ try { legg(JSON.parse(t), 'fil'); } catch(e){ ut.push({ feil: 'Kunne ikke lese filen', kilde: 'fil' }); } return ut; }
  const pdf = t.startsWith('%PDF-');
  const koder = pdf
    ? Array.from(t.matchAll(/\/Keywords\s*\((TLLRAPPORT:[A-Za-z0-9+/=]+)\)/g), match => match[1])
    : t.match(/TLLRAPPORT:[A-Za-z0-9+/=]+/g) || [];
  if (!koder.length) ut.push({ feil: 'Fant ingen rapportkode', kilde: 'tekst' });
  const kilde = pdf ? 'fil' : 'kode';
  koder.forEach(k => { try { legg(JSON.parse(b64d(k.slice(11))), kilde); } catch(e){ ut.push({ feil: 'Ødelagt rapportkode', kilde }); } });
  return ut;
};

/* Laster datafilene til kapitlene i lista (brukes av prøve- og lærersiden). */
TLL.lastKapitler = (rot, ider) => Promise.all((ider || TLL.KAPITLER.map(k => k.id)).map(id => new Promise(res => {
  if (TLL.kapitler[id]) return res();
  const k = TLL.KAPITLER.find(x => x.id === id); if (!k) return res();
  const s = document.createElement('script'); s.src = rot + k.sti + 'data.js';
  s.onload = res; s.onerror = res; document.head.appendChild(s);
})));
})();
