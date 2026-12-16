/* Leser «Karakterer»-eksporten fra Teams (Excel .xlsx eller CSV) direkte i nettleseren.
   Ingenting sendes noe sted. Brukes av kompetansemålsregnskapet (Bemanning) og bemanningstavla.
   Resultat: { oppgaver: [{ key, tittel, frist, lenke }], elever: [{ navn, fornavn }], rader: [{ navn, key, status, levert }] } */
(() => {
  'use strict';

  /* ---------- Minimal zip-leser (bare det xlsx trenger) ---------- */
  async function inflate(bytes) {
    if (!('DecompressionStream' in window)) throw new Error('Nettleseren kan ikke lese Excel-filer. Bruk en oppdatert Edge eller Chrome, eller lagre filen som CSV.');
    const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  async function unzip(buf) {
    const u = new Uint8Array(buf), dv = new DataView(buf), filer = {};
    let eocd = -1;
    for (let i = u.length - 22; i >= Math.max(0, u.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error('Filen er ikke en Excel-fil (.xlsx).');
    const n = dv.getUint16(eocd + 10, true); let p = dv.getUint32(eocd + 16, true);
    const dec = new TextDecoder();
    for (let i = 0; i < n; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const metode = dv.getUint16(p + 10, true), kSize = dv.getUint32(p + 20, true);
      const nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lok = dv.getUint32(p + 42, true);
      const navn = dec.decode(u.subarray(p + 46, p + 46 + nl));
      filer[navn] = { metode, kSize, lok };
      p += 46 + nl + el + cl;
    }
    return {
      navn: Object.keys(filer),
      async tekst(navn) {
        const f = filer[navn]; if (!f) return null;
        const start = f.lok + 30 + dv.getUint16(f.lok + 26, true) + dv.getUint16(f.lok + 28, true);
        const data = u.subarray(start, start + f.kSize);
        return dec.decode(f.metode === 0 ? data : await inflate(data));
      }
    };
  }
  const xml = t => new DOMParser().parseFromString(t, 'application/xml');
  const alle = (node, navn) => [...node.getElementsByTagNameNS('*', navn)];
  const kolNr = ref => { const m = /^([A-Z]+)/.exec(ref); let n = 0; for (const c of m[1]) n = n * 26 + c.charCodeAt(0) - 64; return n - 1; };

  async function lesXlsx(buf) {
    const z = await unzip(buf);
    const delte = [];
    const ss = await z.tekst('xl/sharedStrings.xml');
    if (ss) alle(xml(ss), 'si').forEach(si => delte.push(alle(si, 't').map(t => t.textContent).join('')));
    const arkNavn = z.navn.filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)))[0];
    if (!arkNavn) throw new Error('Fant ingen regneark i filen.');
    const ark = xml(await z.tekst(arkNavn));
    // Lenker til oppgavene i Teams
    const lenker = {};
    const rels = await z.tekst(arkNavn.replace('worksheets/', 'worksheets/_rels/') + '.rels');
    if (rels) {
      const mål = {}; alle(xml(rels), 'Relationship').forEach(r => { mål[r.getAttribute('Id')] = r.getAttribute('Target'); });
      alle(ark, 'hyperlink').forEach(h => { const id = h.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || h.getAttribute('r:id'); if (id && mål[id]) lenker[h.getAttribute('ref')] = mål[id]; });
    }
    const rader = [];
    alle(ark, 'row').forEach(r => {
      const rad = [];
      alle(r, 'c').forEach(c => {
        const ref = c.getAttribute('r'), t = c.getAttribute('t'), i = kolNr(ref);
        let v = '';
        if (t === 'inlineStr') v = alle(c, 't').map(x => x.textContent).join('');
        else { const ve = alle(c, 'v')[0]; v = ve ? ve.textContent : ''; if (t === 's') v = delte[+v] ?? ''; else if (t !== 'str' && t !== 'b' && v !== '' && !isNaN(v)) v = +v; }
        rad[i] = { v, lenke: lenker[ref] || '' };
      });
      rader.push(rad);
    });
    return rader;
  }

  /* ---------- CSV ---------- */
  function lesCsv(tekst) {
    tekst = tekst.replace(/^﻿/, '');
    const forste = tekst.split(/\r?\n/)[0], sep = (forste.match(/;/g) || []).length > (forste.match(/,/g) || []).length ? ';' : (forste.includes('\t') ? '\t' : ',');
    const rader = []; let rad = [], felt = '', q = false;
    for (let i = 0; i < tekst.length; i++) {
      const c = tekst[i];
      if (q) { if (c === '"') { if (tekst[i + 1] === '"') { felt += '"'; i++; } else q = false; } else felt += c; }
      else if (c === '"') q = true;
      else if (c === sep) { rad.push(felt); felt = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && tekst[i + 1] === '\n') i++; rad.push(felt); rader.push(rad); rad = []; felt = ''; }
      else felt += c;
    }
    if (felt || rad.length) { rad.push(felt); rader.push(rad); }
    return rader.map(r => r.map(v => ({ v, lenke: '' })));
  }

  /* ---------- Tolking ---------- */
  const norm = s => String(s ?? '').normalize('NFC').toLocaleLowerCase('nb').replace(/\s+/g, ' ').trim();
  const HODER = {
    navn: ['full name', 'fullt navn', 'navn'], fornavn: ['first name', 'fornavn'], oppgave: ['assignments', 'assignment', 'oppgaver', 'oppgave'],
    frist: ['due date', 'forfallsdato', 'frist', 'innleveringsfrist'], status: ['status']
  };
  function tilDato(v) {
    if (v === '' || v == null) return '';
    if (typeof v === 'number') { const d = new Date(Date.UTC(1899, 11, 30) + Math.round(v * 86400000)); return d.toISOString().slice(0, 10); }
    const s = String(v).trim();
    let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s); if (m) return `${m[1]}-${m[2]}-${m[3]}`;
    m = /^(\d{1,2})[./](\d{1,2})[./](\d{2,4})/.exec(s); if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
    const d = new Date(s); return isNaN(d) ? '' : d.toISOString().slice(0, 10);
  }
  /* Teams-statuser på engelsk og norsk. «Viewed»/«Vist» = åpnet, men ikke levert. */
  function tolkStatus(s) {
    const n = norm(s);
    if (!n) return { status: 'ukjent', levert: false };
    if (/not turned in|ikke levert|ikke innlevert|missing|mangler|^assigned|^tildelt/.test(n)) return { status: 'ikke levert', levert: false };
    if (/viewed|vist|sett|åpnet/.test(n)) return { status: 'åpnet', levert: false };
    if (/late|sent|for sent/.test(n)) return { status: 'levert sent', levert: true };
    if (/turned in|returned|graded|levert|returnert|vurdert|innlevert|handed in/.test(n)) return { status: 'levert', levert: true };
    return { status: n, levert: false };
  }
  function tolk(rader) {
    let hi = -1, kol = {};
    for (let i = 0; i < Math.min(rader.length, 15); i++) {
      const r = rader[i] || []; const k = {};
      r.forEach((c, j) => { if (!c) return; const n = norm(c.v); for (const [felt, alt] of Object.entries(HODER)) if (k[felt] == null && alt.includes(n)) k[felt] = j; });
      if (k.navn != null && k.oppgave != null && k.status != null) { hi = i; kol = k; break; }
    }
    if (hi < 0) throw new Error('Fant ikke kolonnene «Full Name», «Assignments» og «Status». Er dette karakter-eksporten fra Teams?');
    const oppg = new Map(), elever = new Map(), ut = [];
    for (const r of rader.slice(hi + 1)) {
      if (!r) continue;
      const navn = String((r[kol.navn] || {}).v || '').trim(), tittel = String((r[kol.oppgave] || {}).v || '').trim();
      if (!navn || !tittel) continue;
      const frist = kol.frist != null ? tilDato((r[kol.frist] || {}).v) : '';
      const key = tittel.normalize('NFC').replace(/\s+/g, ' ') + '|' + frist;
      if (!oppg.has(key)) oppg.set(key, { key, tittel, frist, lenke: (r[kol.oppgave] || {}).lenke || '' });
      if (!elever.has(navn)) elever.set(navn, { navn, fornavn: kol.fornavn != null ? String((r[kol.fornavn] || {}).v || '').trim() : navn.split(' ')[0] });
      const st = tolkStatus((r[kol.status] || {}).v);
      ut.push({ navn, key, ...st });
    }
    if (!ut.length) throw new Error('Filen inneholder ingen oppgaverader.');
    return { oppgaver: [...oppg.values()], elever: [...elever.values()], rader: ut };
  }

  async function les(fil) {
    const navn = (fil.name || '').toLowerCase();
    const rader = /\.(csv|txt|tsv)$/.test(navn) ? lesCsv(await fil.text()) : await lesXlsx(await fil.arrayBuffer());
    return tolk(rader);
  }
  window.TeamsEksport = { les, tolkStatus, tilDato };
})();
