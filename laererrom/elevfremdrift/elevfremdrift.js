/* Elevfremdrift – Lærerrommet på TLLfluenseren.
   Leser elevenes fremdriftsrapporter (PDF, JSON eller tekstkode) lokalt i nettleseren og viser klasseoversikt
   for alle fag som bruker den felles motoren. Lager prøvelenker per fag. Ingenting lagres eller sendes. */
(function(){
'use strict';
const TLL = window.TLL, M = TLL.motor, esc = M.esc;
const $ = s => document.querySelector(s);

/* Fag med kapitler i den felles motoren. Nytt fag: legg til en linje (mappen må ha felles/kapitler.js og prove/). */
const FAG = [
  { mappe: '/transport-logistikk-lofteoperasjoner/', overskrift: 'Transport, logistikk og løfteoperasjoner (TLL)', kort: 'TLL' },
  { mappe: '/bransjelaere/', overskrift: 'Bransjelære', kort: 'BL' },
  { mappe: '/bransjeteknikk/', overskrift: 'Bransjeteknikk – ADR farlig gods', kort: 'ADR' }
];

const elever = new Map();
let valgtKap = null;

/* Hver kapitler.js skriver TLL.FAG/TLL.KAPITLER. De lastes én og én, og listene samles med full sti. */
const lastListe = f => new Promise(res => {
  const s = document.createElement('script');
  s.src = f.mappe + 'felles/kapitler.js';
  s.onload = () => { f.kapitler = (TLL.KAPITLER || []).map(k => Object.assign({}, k, { sti: f.mappe + k.sti, fagKort: f.kort })); res(); };
  s.onerror = () => { f.kapitler = []; res(); };
  document.head.appendChild(s);
});
const kapNavn = k => `${k.kortnavn || 'Kap ' + k.nr} · ${k.tittel}`;
const finnKap = id => TLL.KAPITLER.find(k => k.id === id);

(async () => {
  for (const f of FAG) await lastListe(f);
  TLL.KAPITLER = FAG.flatMap(f => f.kapitler);
  TLL.FAG = { id: 'laererrom', navn: 'Lærerrommet' };
  valgtKap = TLL.KAPITLER[0] && TLL.KAPITLER[0].id;
  $('#kapsel').innerHTML = FAG.filter(f => f.kapitler.length).map(f => `<optgroup label="${esc(f.overskrift)}">${f.kapitler.map(k => `<option value="${esc(k.id)}">${esc(kapNavn(k))}</option>`).join('')}</optgroup>`).join('');
  $('#kapsel').onchange = () => { valgtKap = $('#kapsel').value; $('#detail').innerHTML = ''; TLL.lastKapitler('', [valgtKap]).then(tegn); };
  tegnProvelenker();
  await TLL.lastKapitler('', TLL.KAPITLER.map(k => k.id));
  tegn();
})();

/* ---------- innlesing ---------- */
function oppdaterElev(old, incoming, endret){
  const latest = !old || old.data.laget <= incoming.laget ? incoming : old.data;
  const kapitler = Object.assign({}, old && old.data.kapitler);
  const datoer = Object.assign({}, old && old.datoer);
  const endredeKapitler = Object.assign({}, old && old.endredeKapitler);
  for (const [id, data] of Object.entries(incoming.kapitler)){
    if (!datoer[id] || datoer[id] <= incoming.laget){ kapitler[id] = data; datoer[id] = incoming.laget; endredeKapitler[id] = endret; }
  }
  /* Prøver med id (pid) slås sammen på id, så samme prøve levert to ganger bare vises én gang */
  const prover = new Map([...((old && old.data.prover) || []), ...(incoming.prover || [])].map(p => [p.pid || JSON.stringify(p), p]));
  const exit = new Map([...((old && old.data.exit) || []), ...(incoming.exit || [])].map(e => [e.kap + '|' + JSON.stringify(e.sp), e]));
  return { data: Object.assign({}, latest, { kapitler, prover: [...prover.values()], exit: [...exit.values()] }), datoer, endredeKapitler, n: ((old && old.n) || 0) + 1 };
}
function leggTil(liste){
  let ok = 0, feil = 0, endret = 0;
  const nyeKap = new Set();
  liste.forEach(r => {
    if (r.feil){ feil++; return; }
    const d = r.data;
    if (typeof d.navn !== 'string' || typeof d.klasse !== 'string' || typeof d.laget !== 'string'
        || !d.kapitler || (d.prover != null && !Array.isArray(d.prover))){ feil++; return; }
    const key = JSON.stringify([d.navn.trim().toLocaleLowerCase('nb'), d.klasse.trim().toLocaleLowerCase('nb')]);
    elever.set(key, oppdaterElev(elever.get(key), d, r.endret));
    Object.keys(d.kapitler).forEach(id => nyeKap.add(id));
    ok++; if (r.endret) endret++;
  });
  $('#readmsg').innerHTML = `<div class="fb ${feil ? 'bad' : ''}" style="margin-top:12px">${ok} rapport${ok === 1 ? '' : 'er'} lest inn${feil ? `, ${feil} kunne ikke leses` : ''}.${endret ? ` <span class="warn-badge">${endret} rapport${endret === 1 ? '' : 'er'} ser ut til å være endret etter at de ble laget.</span>` : ''} For hver elev vises den nyeste rapporten per kapittel.</div>`;
  /* Vis automatisk et kapittel rapportene faktisk inneholder, hvis det valgte ikke har data */
  const harData = id => [...elever.values()].some(e => e.data.kapitler[id]);
  if (!harData(valgtKap)){ const forste = TLL.KAPITLER.find(k => nyeKap.has(k.id)); if (forste){ valgtKap = forste.id; $('#kapsel').value = valgtKap; } }
  tegn();
}
function lesFiler(files){
  Promise.all([...files].map(f => f.text().then(t => TLL.lesRapporter(t)).catch(() => [{ feil: 'fil' }])))
    .then(res => leggTil(res.flat()));
}
const drop = $('#drop');
['dragenter', 'dragover'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.add('on'); }));
['dragleave', 'drop'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.remove('on'); }));
drop.addEventListener('drop', ev => lesFiler(ev.dataTransfer.files));
$('#files').onchange = e => { lesFiler(e.target.files); e.target.value = ''; };
$('#readcodes').onclick = () => { leggTil(TLL.lesRapporter($('#codes').value)); $('#codes').value = ''; };
$('#clear').onclick = () => { elever.clear(); $('#detail').innerHTML = ''; $('#readmsg').innerHTML = ''; tegn(); };

/* ---------- beregning ---------- */
const kl = p => p == null ? 'c0' : p >= 80 ? 'c3' : p >= 50 ? 'c2' : 'c1';
function temaStat(kapData, t){
  const res = (kapData && kapData.resultater) || {};
  const acts = t.aktiviteter.filter(a => a.type !== 'voks' && a.type !== 'flash');
  const gjort = acts.filter(a => res[a.id]);
  const snitt = gjort.length ? Math.round(gjort.reduce((s, a) => s + res[a.id].best, 0) / gjort.length) : null;
  return { gjort: gjort.length, total: acts.length, snitt };
}
const proverFor = (d, kapId) => (d.prover || []).filter(p => (p.kap || []).includes(kapId));
const sortert = () => [...elever.values()].sort((a, b) => (a.data.klasse + a.data.navn).localeCompare(b.data.klasse + b.data.navn, 'nb'));

/* ---------- tegning ---------- */
function tegn(){
  $('#overview').hidden = elever.size === 0;
  const K = TLL.kapitler[valgtKap];
  if (!elever.size) return;
  if (!K){ $('#tab').innerHTML = '<tbody><tr><td>Laster kapitlet …</td></tr></tbody>'; return; }
  const list = sortert();
  const rows = list.map((e, i) => {
    const d = e.data, kd = d.kapitler[valgtKap];
    const st = K.temaer.map(t => temaStat(kd, t));
    const tot = st.reduce((s, x) => ({ g: s.g + x.gjort, n: s.n + x.total }), { g: 0, n: 0 });
    const vekt = st.filter(x => x.snitt != null).reduce((s, x) => ({ sum: s.sum + x.snitt * x.gjort, n: s.n + x.gjort }), { sum: 0, n: 0 });
    const snitt = vekt.n ? Math.round(vekt.sum / vekt.n) : null;
    const pr = proverFor(d, valgtKap), best = pr.length ? Math.max(...pr.map(p => p.pct)) : null;
    const tekster = kd ? Object.keys(kd.tekster || {}).length : 0;
    return `<tr class="click" data-i="${i}" tabindex="0" aria-label="Detaljer for ${esc(d.navn)}">
      <td><b>${esc(d.navn)}</b>${e.endredeKapitler[valgtKap] ? ' <span class="warn-badge" title="Rapporten er endret etter at den ble laget">⚠</span>' : ''}</td><td>${esc(d.klasse)}</td><td>${esc((e.datoer[valgtKap] || '').slice(0, 10) || '–')}</td>
      ${st.map(x => `<td><span class="cell ${kl(x.snitt)}" title="${x.gjort} av ${x.total} gjort">${x.gjort}/${x.total}${x.snitt != null ? ' · ' + x.snitt + '%' : ''}</span></td>`).join('')}
      <td><span class="cell ${kl(snitt)}">${tot.g}/${tot.n}${snitt != null ? ' · ' + snitt + '%' : ''}</span></td>
      <td>${best != null ? `<span class="cell ${kl(best)}">${best}%</span> <span class="muted small">(${pr.length})</span>` : '–'}</td>
      <td>${tekster || '–'}</td></tr>`;
  });
  $('#tab').innerHTML = `<thead><tr><th>Elev</th><th>Klasse</th><th>Levert</th>${K.temaer.map(t => `<th title="${esc(t.tittel)}">${esc(t.lok)}</th>`).join('')}<th>Totalt</th><th>Prøver</th><th>Tekster</th></tr></thead><tbody>${rows.join('')}</tbody>
    <tfoot><tr><td colspan="${K.temaer.length + 6}" class="small muted" style="white-space:normal">${K.temaer.map(t => `${esc(t.lok)} = ${esc(t.tittel)}`).join(' · ')}</td></tr></tfoot>`;
  $('#tab').querySelectorAll('tr.click').forEach(tr => {
    const vis = () => detalj(list[+tr.dataset.i]);
    tr.onclick = vis;
    tr.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); vis(); } };
  });
}
function detalj(e){
  const K = TLL.kapitler[valgtKap], d = e.data, kd = d.kapitler[valgtKap] || { resultater: {}, tekster: {} };
  const res = kd.resultater || {}, tek = kd.tekster || {};
  const paabegynt = new Set(Array.isArray(kd.paabegynt) ? kd.paabegynt : []);
  const dato = s => s ? new Date(s).toLocaleDateString('nb-NO', { day: '2-digit', month: '2-digit' }) : '';
  const pr = proverFor(d, valgtKap);
  $('#detail').innerHTML = `<div class="panel" style="margin-top:16px">
    <div class="row"><h3 style="font-size:24px">${esc(d.navn)} <span class="muted" style="font-size:16px">${esc(d.klasse)} · ${esc(kapNavn(finnKap(valgtKap)))} · levert ${esc((e.datoer[valgtKap] || '').slice(0, 10) || '–')}${e.n > 1 ? ` · ${e.n} rapporter lest inn` : ''}</span></h3><span class="spacer"></span><button class="btn ghost" id="lukk" type="button">Lukk</button></div>
    ${e.endredeKapitler[valgtKap] ? '<div class="fb bad" style="margin:8px 0">Kontrollsummen stemmer ikke. Rapporten kan være redigert etter at den ble laget.</div>' : ''}
    ${pr.length ? `<h4 style="margin:12px 0 4px">Prøver</h4><ul class="small">${pr.map(p => `<li>${dato(p.dato)} · ${esc(p.navn || 'Prøve')} · ${M.NIVA[p.niva || 0]} · <b>${esc(p.riktige)}/${esc(p.antall)} (${esc(p.pct)} %)</b>
      ${Array.isArray(p.svar) && p.svar.length ? `<details><summary>Se svarene</summary><ol>${p.svar.map(([q, v, r, ok]) => `<li>${esc(q)}<br><span style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${ok ? '✓' : '✗'} ${esc(v)}</span>${ok ? '' : ` <span class="muted">(riktig: ${esc(r)})</span>`}</li>`).join('')}</ol></details>` : ''}</li>`).join('')}</ul>` : ''}
    ${(d.exit || []).filter(x => x.kap === valgtKap).map(x => `<h4 style="margin:12px 0 4px">Exit ticket <span class="muted small">${dato(x.dato)}</span></h4>${x.sp.map(([q, v], i) => `<div class="small" style="margin-top:6px"><b>${i + 1}. ${esc(q)}</b></div><div class="textview">${esc(v || '(ikke svart)')}</div>`).join('')}`).join('')}
    ${K.temaer.map(t => {
      const s = temaStat(kd, t);
      return `<h4 style="margin:16px 0 6px">${esc(t.lok)} · ${esc(t.tittel)} <span class="cell ${kl(s.snitt)}" style="font-size:12px">${s.gjort}/${s.total}${s.snitt != null ? ' · ' + s.snitt + '%' : ''}</span></h4>
      <div class="ltab-wrap"><table class="ltab"><thead><tr><th>Fase</th><th>Aktivitet</th><th>Nivå</th><th>Status / beste</th><th>Siste</th><th>Forsøk</th><th>Sist gjort</th></tr></thead><tbody>
      ${t.aktiviteter.map(a => { const r = res[a.id];
        return `<tr><td>${M.faseNavn(M.faseAv(a))}</td><td>${esc(a.tittel)} <span class="muted small">(${M.TYPE[a.type] || a.type})</span></td><td>${a.nivaa ? M.NIVA_KORT[a.nivaa] : 'Alle'}</td>
        <td>${r ? `<span class="cell ${kl(r.best)}">${esc(r.best)}%</span>` : (paabegynt.has(a.id) ? '<span class="cell c2">Påbegynt</span>' : '<span class="muted">Ikke påbegynt</span>')}</td><td>${r ? esc(r.sist) + '%' : ''}</td><td>${r ? esc(r.n) : ''}</td><td>${r ? dato(r.siste) : ''}</td></tr>`; }).join('')}
      </tbody></table></div>
      ${t.aktiviteter.filter(a => tek[a.id]).map(a => `<div class="small" style="margin-top:8px"><b>${esc(a.tittel)}</b>${a.q ? ` – <span class="muted">${esc(a.q)}</span>` : ''}</div><div class="textview">${esc(tek[a.id])}</div>`).join('')}`;
    }).join('')}
  </div>`;
  $('#lukk').onclick = () => { $('#detail').innerHTML = ''; };
  $('#detail').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}

/* ---------- regneark (CSV for Excel) ---------- */
$('#csv').onclick = () => {
  const K = TLL.kapitler[valgtKap]; if (!K) return;
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const head = ['Elev', 'Klasse', 'Levert'].concat(K.temaer.map(t => `${t.lok} ${t.tittel} – gjort`), K.temaer.map(t => `${t.lok} – snitt %`), ['Beste prøve %', 'Antall prøver', 'Rapport endret']);
  const lines = [head.map(q).join(';')];
  sortert().forEach(e => {
    const d = e.data, kd = d.kapitler[valgtKap], st = K.temaer.map(t => temaStat(kd, t)), pr = proverFor(d, valgtKap);
    lines.push([d.navn, d.klasse, (e.datoer[valgtKap] || '').slice(0, 10)].concat(st.map(x => `${x.gjort}/${x.total}`), st.map(x => x.snitt == null ? '' : x.snitt),
      [pr.length ? Math.max(...pr.map(p => p.pct)) : '', pr.length, e.endredeKapitler[valgtKap] ? 'JA' : '']).map(q).join(';'));
  });
  const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `elevfremdrift-${valgtKap}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
};

/* ---------- prøvelenker, én blokk per fag ---------- */
function tegnProvelenker(){
  const fag = FAG.filter(f => f.kapitler.length);
  $('#fagnav').innerHTML = fag.map((f, i) => `<a href="#pf-${i}">${esc(f.overskrift)}</a>`).join('');
  $('#provefag').innerHTML = fag.map((f, i) => `<section class="ef-fag" id="pf-${i}" aria-labelledby="pf-${i}-h">
    <h3 id="pf-${i}-h">${esc(f.overskrift)}</h3>
    <div class="row" style="margin-bottom:8px"><button type="button" class="btn ghost" data-alle="${i}">Velg alle</button><button type="button" class="btn ghost" data-ingen="${i}">Fjern alle</button></div>
    <div class="opt-grid">${f.kapitler.map(k => `<label><input type="checkbox" name="pk-${i}" value="${esc(k.id)}" checked><span>${esc(kapNavn(k))}</span></label>`).join('')}</div>
    <div class="row" style="margin-top:10px">
      <label>Navn på prøven <input type="text" id="pnavn-${i}" class="sel" placeholder="F.eks. Prøve kap 1–3"></label>
      <label>Nivå <select class="sel" id="pniva-${i}"><option value="0">Alle nivåer</option><option value="1">Nybegynner</option><option value="2">Trygg</option><option value="3">Ekspert</option></select></label>
      <label>Antall <select class="sel" id="pant-${i}"><option>10</option><option selected>15</option><option>20</option><option>30</option><option>40</option></select></label>
      <button class="btn yellow" type="button" data-lag="${i}">Lag lenke</button>
    </div>
    <div id="plink-${i}" aria-live="polite"></div>
  </section>`).join('');
  $('#provefag').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const i = b.dataset.alle || b.dataset.ingen || b.dataset.lag;
    if (i == null) return;
    const bokser = [...document.querySelectorAll(`input[name="pk-${i}"]`)];
    if (b.dataset.alle != null){ bokser.forEach(x => { x.checked = true; }); return; }
    if (b.dataset.ingen != null){ bokser.forEach(x => { x.checked = false; }); return; }
    const ut = $('#plink-' + i);
    const kap = bokser.filter(x => x.checked).map(x => x.value);
    if (!kap.length){ ut.innerHTML = '<div class="fb bad">Velg minst ett kapittel.</div>'; return; }
    const p = new URLSearchParams({ kap: kap.join(','), niva: $('#pniva-' + i).value, antall: $('#pant-' + i).value, seed: String(1000 + Math.floor(Math.random() * 899000)) });
    const navn = $('#pnavn-' + i).value.trim(); if (navn) p.set('navn', navn);
    const url = location.origin + fag[i].mappe + 'prove/?' + p.toString().replace(/%2C/g, ',');
    ut.innerHTML = `<div class="fb ef-lenke"><label class="small" for="purl-${i}">Lenke til elevene (lim inn i Teams):</label>
      <input class="sel" id="purl-${i}" readonly value="${esc(url)}">
      <div class="row" style="margin-top:8px"><button type="button" class="btn yellow" id="pkopi-${i}">Kopier lenken</button><a href="${esc(url)}" target="_blank" rel="noopener">Prøv lenken selv →</a></div></div>`;
    $('#pkopi-' + i).onclick = ev => {
      $('#purl-' + i).select();
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).catch(() => document.execCommand('copy'))
        .finally(() => { ev.target.textContent = 'Kopiert ✓'; });
    };
  });
}
})();
