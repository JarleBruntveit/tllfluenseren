/* Samtaler – fane i kompetansemålsregnskapet.
   1) Oppstartsamtale (trekantsamtale): fast avkrysningsliste per elev (informasjon som deles ut og gjennomgås),
      med eget notat per punkt. Kan vises som klasseliste (elever i kolonner) og skrives ut.
   2) Samtalelogg: alle samtaler gjennom året per elev, med avtaler og oppfølging.
   Alt ligger i det krypterte registeret. Ingenting publiseres. */
(() => {
  'use strict';
  const K = window.KMR; if (!K) return;
  const { $, esc, uid, idag, naa, datoTxt, endret, modal } = K;
  const S = () => K.S;
  const skolear = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return m >= 8 ? `${y}/${y + 1}` : `${y - 1}/${y}`; };

  const GRUPPER = [['del', 'Informasjon som skal deles ut'], ['gjen', 'Informasjon som skal gjennomgås']];
  const STANDARD = {
    del: ['Reglement signert', 'Kart utdelt', 'Timeplan utdelt', 'Mobilregler utdelt', 'Foreldremøte signert', 'B-kjøring signert', 'Skriv fra rektor orden/oppførsel', 'Blå folder', 'Hjemmelekse'],
    gjen: ['Kjøreskole', 'Mat og drikke', 'Mobilbruk – ny opplæringslov', 'Informasjon om programområdet', 'Teams-informasjon + varslinger', 'Fraværsgrense', 'Kontaktinfo til foreldre', 'Hybelbeboer', 'Tidligere skole', 'Ekstrajobb', 'Fritidsinteresser', 'Yrkesvalg', 'Hvordan lærer de best', 'Kjenner du noen andre i klassen', 'Ta med 3 hengelåser til skap', 'Arbeidsklær og vernesko', 'Kostnad med kompetansebevis', 'Oppmøte i morgen?', 'Spesielle hensyn vi må ta', 'Kontaktinfo kontaktlærer', 'Bilde', 'QR-kode', 'Hente bøker i biblioteket']
  };
  const TYPER = ['Oppstartsamtale / trekantsamtale', 'Elevsamtale', 'Utviklingssamtale', 'Foreldresamtale', 'Fraværsoppfølging', 'Oppfølging av avtale', 'Samtale om yrkesvalg / læreplass', 'Uformell samtale', 'Annet'];
  const DELTAKERE = ['Elev', 'Foresatte', 'Kontaktlærer', 'Faglærer', 'Rådgiver', 'Helsesykepleier', 'Ledelse', 'OT / PPT', 'Annen'];
  const PERSONVERN = 'Skriv kort og saklig. Ikke skriv diagnoser, helseopplysninger eller andre sensitive opplysninger her – skriv heller hvor det er dokumentert (f.eks. «se elevmappe»).';

  let V = 'oversikt', melding = '', filterElev = '', oppElev = null;

  /* ---------- Data ---------- */
  function D() {
    const d = S().data;
    d.samtaler = Object.assign({ punkter: null, oppstart: {}, logg: [] }, d.samtaler);
    if (!d.samtaler.punkter) d.samtaler.punkter = GRUPPER.flatMap(([g]) => STANDARD[g].map(t => ({ id: uid(), gruppe: g, tekst: t })));
    return d.samtaler;
  }
  const aktive = () => S().data.elever.filter(e => e.aktiv);
  const elevNavn = id => (S().data.elever.find(e => e.id === id) || {}).navn || '(slettet elev)';
  const kortNavn = () => (window.KMR_BEMANNING && window.KMR_BEMANNING.fornavnMap) ? window.KMR_BEMANNING.fornavnMap() : Object.fromEntries(S().data.elever.map(e => [e.id, e.navn]));
  function oppstart(elevId, lag) {
    const O = D().oppstart;
    if (!O[elevId] && lag) O[elevId] = { dato: '', deltakere: ['Elev', 'Foresatte', 'Kontaktlærer'], punkter: {}, oppsummering: '', endret: null };
    return O[elevId];
  }
  function oppTall(elevId) {
    const o = oppstart(elevId), P = D().punkter;
    const ok = o ? P.filter(p => o.punkter[p.id] && o.punkter[p.id].ok).length : 0;
    return { ok, totalt: P.length, dato: o ? o.dato : '' };
  }
  const iAar = x => skolear(x.dato) === S().aar;
  const aapneAvtaler = elevId => D().logg.filter(s => (!elevId || s.elev === elevId) && s.avtaler && !s.fulgtOpp);
  const fristKl = f => f && f < idag() ? 'status bad' : 'status warn';

  /* ---------- Ramme ---------- */
  const DELER = [['oversikt', 'Oversikt'], ['logg', 'Samtalelogg'], ['oppstart', 'Oppstartsamtale per elev'], ['liste', 'Avkrysningsliste (klasse)'], ['punkter', 'Tilpass punktene']];
  function tegn() {
    D();
    $('#view').innerHTML = `<h2>Samtaler</h2>
      <p class="muted">Dokumenter oppstartsamtalen (trekantsamtalen) og alle samtaler du har med eleven gjennom året – med avtaler og oppfølging. Samtalene påvirker ikke den faglige vurderingen.</p>
      <nav class="tabs subTabs" aria-label="Deler av samtaler">${DELER.map(([k, t]) => `<button type="button" data-sam="${k}" ${V === k ? 'aria-current="page"' : ''}>${t}</button>`).join('')}</nav>
      ${melding ? `<p class="status ok" role="status">${esc(melding)}</p>` : ''}
      <div id="samView"></div>`;
    melding = '';
    ({ oversikt: tegnOversikt, logg: tegnLogg, oppstart: tegnOppstart, liste: tegnListe, punkter: tegnPunkter })[V]();
  }

  /* ---------- Oversikt ---------- */
  function tegnOversikt() {
    const el = aktive(), W = $('#samView');
    if (!el.length) { W.innerHTML = `<p class="status warn">Ingen aktive elever. <button type="button" class="linkBtn" data-fane="elever">Legg til elever →</button></p>`; return; }
    const avt = aapneAvtaler().filter(s => S().data.elever.some(e => e.id === s.elev && e.aktiv)).sort((a, b) => (a.frist || '9999').localeCompare(b.frist || '9999'));
    W.innerHTML = `<div class="actions noprint"><button type="button" class="btn" data-nysamtale="">+ Ny samtale</button></div>
      <h3 class="mt">Elevene ${S().aar}</h3>
      <div class="tblWrap"><table class="ovTbl"><thead><tr><th>Elev</th><th>Oppstartsamtale</th><th>Samtaler i år</th><th>Siste samtale</th><th>Åpne avtaler</th><th class="noprint"></th></tr></thead><tbody>
      ${el.map(e => {
        const t = oppTall(e.id), l = D().logg.filter(s => s.elev === e.id && iAar(s)).sort((a, b) => b.dato.localeCompare(a.dato)), a = aapneAvtaler(e.id);
        const ferdig = t.ok === t.totalt && t.totalt;
        return `<tr><th scope="row"><button type="button" class="linkBtn" data-fane="elevkort" data-elev="${e.id}">${esc(e.navn)}</button></th>
          <td><button type="button" class="linkBtn" data-oppelev="${e.id}">${t.ok ? `${t.ok} av ${t.totalt}` : 'Ikke startet'}</button>${t.dato ? ` <small class="muted">${datoTxt(t.dato)}</small>` : ''}${ferdig ? ' ✓' : ''}</td>
          <td>${l.length}</td><td>${l[0] ? `${datoTxt(l[0].dato)} <small class="muted">${esc(l[0].type)}</small>` : '<span class="muted">–</span>'}</td>
          <td>${a.length ? `<span class="${fristKl(a.map(x => x.frist).filter(Boolean).sort()[0])}" style="display:inline-block;margin:0;padding:2px 8px">${a.length}</span>` : '<span class="muted">0</span>'}</td>
          <td class="noprint"><button type="button" class="btn sec small" data-nysamtale="${e.id}">+ Samtale</button></td></tr>`;
      }).join('')}</tbody></table></div>
      <h3 class="mt">Avtaler som skal følges opp</h3>
      ${avt.length ? `<div class="vList">${avt.map(s => `<article class="vItem"><div class="vTop"><span class="${fristKl(s.frist)}" style="margin:0;padding:4px 10px">${s.frist ? 'Innen ' + datoTxt(s.frist) : 'Ingen frist'}</span><div><b>${esc(elevNavn(s.elev))}</b><div class="muted">${datoTxt(s.dato)} · ${esc(s.type)}${s.tema ? ' · ' + esc(s.tema) : ''}</div></div><span class="vKnapper noprint"><button type="button" class="btn sec small" data-fulgtopp="${s.id}">Fulgt opp</button><button type="button" class="btn sec small" data-endresamtale="${s.id}">Åpne</button></span></div><p>${esc(s.avtaler)}</p></article>`).join('')}</div>` : '<p class="muted">Ingen åpne avtaler.</p>'}`;
  }

  /* ---------- Samtalelogg ---------- */
  function samtaleHtml(s, medNavn) {
    return `<article class="vItem${s.fulgtOpp || !s.avtaler ? '' : ''}"><div class="vTop"><span class="chip"><span class="kv">${datoTxt(s.dato)}</span></span>
      <div><b>${medNavn ? esc(elevNavn(s.elev)) + ' · ' : ''}${esc(s.type)}</b><div class="muted">${s.tema ? esc(s.tema) + ' · ' : ''}${(s.deltakere || []).map(esc).join(', ')}</div></div>
      <span class="vKnapper noprint"><button type="button" class="btn sec small" data-endresamtale="${s.id}">Endre</button></span></div>
      ${s.notat ? `<p><b>Dette kom fram:</b> ${esc(s.notat)}</p>` : ''}
      ${s.avtaler ? `<p><b>Avtaler:</b> ${esc(s.avtaler)}${s.frist ? ` <small class="muted">(følges opp innen ${datoTxt(s.frist)})</small>` : ''} ${s.fulgtOpp ? '<span class="tag" style="border-color:#4fa38f;color:#c9f5e8">fulgt opp</span>' : '<span class="tag">åpen</span>'}</p>` : ''}</article>`;
  }
  function tegnLogg() {
    const W = $('#samView'), el = S().data.elever;
    const l = D().logg.filter(s => iAar(s) && (!filterElev || s.elev === filterElev)).sort((a, b) => b.dato.localeCompare(a.dato) || (b.opprettet || '').localeCompare(a.opprettet || ''));
    W.innerHTML = `<div class="ekHead noprint"><div><label for="samFilter">Vis</label><select id="samFilter"><option value="">Alle elever</option>${el.map(e => `<option value="${e.id}" ${filterElev === e.id ? 'selected' : ''}>${esc(e.navn)}${e.aktiv ? '' : ' (deaktivert)'}</option>`).join('')}</select></div>
      <div><button type="button" class="btn" data-nysamtale="${filterElev}">+ Ny samtale</button></div></div>
      <p class="muted">Skoleår ${S().aar}. Bytt skoleår på Elevkort.</p>
      ${l.length ? `<div class="vList">${l.map(s => samtaleHtml(s, !filterElev)).join('')}</div>` : '<p class="muted">Ingen samtaler registrert ennå.</p>'}`;
    $('#samFilter').addEventListener('change', x => { filterElev = x.target.value; tegnLogg(); });
  }
  function samtaleSkjema(id, elevId) {
    const s = id ? D().logg.find(x => x.id === id) : null, el = s ? S().data.elever : aktive();
    const v = s || { elev: elevId || '', dato: idag(), type: TYPER[1], deltakere: ['Elev', 'Kontaktlærer'], tema: '', notat: '', avtaler: '', frist: '', fulgtOpp: false };
    const f = modal(`<h2>${s ? 'Endre samtale' : 'Ny samtale'}</h2>
      <div class="grid2 tight"><div><label for="smE">Elev</label><select id="smE" name="elev" required><option value="">Velg elev</option>${el.map(e => `<option value="${e.id}" ${v.elev === e.id ? 'selected' : ''}>${esc(e.navn)}</option>`).join('')}</select></div>
      <div><label for="smD">Dato</label><input id="smD" name="dato" type="date" value="${v.dato}" required></div></div>
      <label for="smT">Type samtale</label><select id="smT" name="type">${TYPER.map(t => `<option ${t === v.type ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <fieldset class="maalSet"><legend>Hvem var med?</legend><div class="grid3">${DELTAKERE.map(d => `<label class="chk"><input type="checkbox" name="dt" value="${d}" ${v.deltakere.includes(d) ? 'checked' : ''}> ${d}</label>`).join('')}</div></fieldset>
      <label for="smTe">Tema</label><input id="smTe" name="tema" maxlength="120" value="${esc(v.tema)}" placeholder="F.eks. trivsel, fravær, læreplass, arbeidsinnsats">
      <label for="smN">Dette kom fram</label><textarea id="smN" name="notat" rows="4" maxlength="3000">${esc(v.notat)}</textarea>
      <label for="smA">Avtaler</label><textarea id="smA" name="avtaler" rows="2" maxlength="1500" placeholder="Hva gjør eleven, hva gjør skolen?">${esc(v.avtaler)}</textarea>
      <div class="grid2 tight"><div><label for="smF">Følges opp innen</label><input id="smF" name="frist" type="date" value="${v.frist || ''}"></div><div><label class="chk" style="margin-top:38px"><input type="checkbox" name="fulgt" ${v.fulgtOpp ? 'checked' : ''}> Avtalene er fulgt opp</label></div></div>
      <p class="veil small">${PERSONVERN}</p><p class="err" role="alert"></p>
      <div class="actions"><button class="btn" type="submit">Lagre</button><button class="btn sec" value="avbryt" formnovalidate>Avbryt</button>${s ? '<button class="btn danger" type="button" id="smSlett">Slett</button>' : ''}</div>`, f => {
      const g = n => f.elements[n].value.trim(), err = f.querySelector('.err');
      if (!g('elev')) { err.textContent = 'Velg elev.'; return false; }
      if (!g('dato') || g('dato') > idag()) { err.textContent = 'Sjekk datoen.'; return false; }
      const ny = { elev: g('elev'), dato: g('dato'), type: g('type'), deltakere: [...f.querySelectorAll('input[name=dt]:checked')].map(c => c.value), tema: g('tema'), notat: g('notat'), avtaler: g('avtaler'), frist: g('frist'), fulgtOpp: f.elements.fulgt.checked };
      if (s) { Object.assign(s, ny, { endret: naa() }); endret(`Endret samtale med ${elevNavn(s.elev)} (${datoTxt(s.dato)})`); melding = 'Samtalen er oppdatert.'; }
      else { D().logg.push(Object.assign({ id: uid(), opprettet: naa() }, ny)); endret(`Ny samtale med ${elevNavn(ny.elev)} (${datoTxt(ny.dato)})`); melding = 'Samtalen er lagret.'; }
      oppfrisk();
    });
    if (s) f.querySelector('#smSlett').addEventListener('click', () => {
      if (!confirm('Slette denne samtalen permanent?')) return;
      D().logg = D().logg.filter(x => x !== s); endret(`Slettet en samtale med ${elevNavn(s.elev)}`); melding = 'Samtalen er slettet.'; $('#modal').close(); oppfrisk();
    });
  }
  function oppfrisk() { if (S().fane === 'samtaler') tegn(); else K.tegn(); }

  /* ---------- Oppstartsamtale per elev ---------- */
  function tegnOppstart() {
    const el = aktive(), W = $('#samView');
    if (!el.length) { W.innerHTML = '<p class="status warn">Ingen aktive elever.</p>'; return; }
    if (!oppElev || !el.find(e => e.id === oppElev)) oppElev = el[0].id;
    const e = el.find(x => x.id === oppElev), o = oppstart(e.id) || { dato: '', deltakere: ['Elev', 'Foresatte', 'Kontaktlærer'], punkter: {}, oppsummering: '' }, P = D().punkter, t = oppTall(e.id);
    W.innerHTML = `<div class="ekHead noprint"><div><label for="opElev">Elev</label><select id="opElev">${el.map(x => { const tt = oppTall(x.id); return `<option value="${x.id}" ${x.id === e.id ? 'selected' : ''}>${esc(x.navn)} (${tt.ok}/${tt.totalt})</option>`; }).join('')}</select></div>
      <div><button type="button" class="btn sec small" id="opSkriv">Skriv ut / lagre PDF</button></div></div>
      <div class="printHead"><h2>Oppstartsamtale – ${esc(e.navn)} · ${esc(e.klasse || '')}</h2></div>
      <form id="fOpp" class="card" novalidate>
        <div class="grid2 tight"><div><label for="opDato">Dato for samtalen</label><input id="opDato" name="dato" type="date" value="${o.dato || ''}"></div><div><p class="muted" style="margin-top:38px"><b>${t.ok} av ${t.totalt}</b> punkter er krysset av</p></div></div>
        <fieldset class="maalSet"><legend>Hvem var med?</legend><div class="grid3">${DELTAKERE.map(d => `<label class="chk"><input type="checkbox" name="dt" value="${d}" ${(o.deltakere || []).includes(d) ? 'checked' : ''}> ${d}</label>`).join('')}</div></fieldset>
        ${GRUPPER.map(([g, gt]) => { const pp = P.filter(p => p.gruppe === g); return pp.length ? `<h3 class="mt">${gt}</h3><div class="tblWrap"><table class="regTbl opTbl"><thead><tr><th>Punkt</th><th>Utført</th><th>Notat</th></tr></thead><tbody>
          ${pp.map(p => { const x = o.punkter[p.id] || {}; return `<tr data-p="${p.id}"><th scope="row">${esc(p.tekst)}</th><td style="text-align:center"><input type="checkbox" name="ok" aria-label="${esc(p.tekst)} utført" ${x.ok ? 'checked' : ''} style="width:22px;height:22px;accent-color:#8ed7cc"></td><td><input name="n" maxlength="400" value="${esc(x.notat || '')}" aria-label="Notat: ${esc(p.tekst)}" ${/hensyn/i.test(p.tekst) ? 'placeholder="Ikke helseopplysninger – skriv hvor det er dokumentert"' : ''}></td></tr>`; }).join('')}
        </tbody></table></div>` : ''; }).join('')}
        <label for="opSum">Oppsummering og avtaler fra samtalen</label><textarea id="opSum" name="sum" rows="3" maxlength="2000">${esc(o.oppsummering || '')}</textarea>
        <p class="veil small">${PERSONVERN}</p>
        <div class="actions noprint"><button class="btn" type="submit">Lagre oppstartsamtalen</button><button class="btn sec" type="button" id="opAlle">Kryss av alle «deles ut»</button></div><p class="err" role="alert"></p></form>`;
    $('#opElev').addEventListener('change', x => { oppElev = x.target.value; tegnOppstart(); });
    $('#opSkriv').addEventListener('click', () => print());
    $('#opAlle').addEventListener('click', () => $('#fOpp').querySelectorAll('tr[data-p]').forEach(r => { const p = P.find(q => q.id === r.dataset.p); if (p && p.gruppe === 'del') r.querySelector('[name=ok]').checked = true; }));
    $('#fOpp').addEventListener('submit', x => {
      x.preventDefault(); const f = x.target, dato = f.elements.dato.value;
      if (dato && dato > idag()) { f.querySelector('.err').textContent = 'Datoen kan ikke være fram i tid.'; return; }
      const r = oppstart(e.id, true);
      r.dato = dato; r.deltakere = [...f.querySelectorAll('input[name=dt]:checked')].map(c => c.value); r.oppsummering = f.elements.sum.value.trim(); r.endret = naa();
      f.querySelectorAll('tr[data-p]').forEach(tr => { const ok = tr.querySelector('[name=ok]').checked, n = tr.querySelector('[name=n]').value.trim(); if (ok || n) r.punkter[tr.dataset.p] = { ok, notat: n }; else delete r.punkter[tr.dataset.p]; });
      endret(`Oppstartsamtale lagret for ${e.navn}`); melding = `Oppstartsamtalen for ${e.navn} er lagret.`; tegn();
    });
  }

  /* ---------- Avkrysningsliste for hele klassen ---------- */
  function tegnListe() {
    const el = aktive(), W = $('#samView'), P = D().punkter, kn = kortNavn();
    if (!el.length) { W.innerHTML = '<p class="status warn">Ingen aktive elever.</p>'; return; }
    W.innerHTML = `<p class="muted noprint">Som det gamle Excel-arket: kryss av direkte i ruta. Endringene lagres med en gang. Klikk på et navn for å skrive notater for den eleven.</p>
      <div class="actions noprint"><button type="button" class="btn sec small" id="liSkriv">Skriv ut / lagre PDF</button></div>
      <div class="printHead"><h2>Oppstartsamtale – avkrysningsliste ${esc((el[0] || {}).klasse || '')}</h2></div>
      ${GRUPPER.map(([g, gt]) => { const pp = P.filter(p => p.gruppe === g); return pp.length ? `<h3 class="mt">${gt}</h3><div class="tblWrap"><table class="ovTbl liTbl"><thead><tr><th>Punkt</th>${el.map(e => `<th class="liNavn"><button type="button" class="linkBtn" data-oppelev="${e.id}" title="${esc(e.navn)}">${esc(kn[e.id] || e.navn)}</button></th>`).join('')}</tr></thead><tbody>
        ${pp.map(p => `<tr><th scope="row">${esc(p.tekst)}</th>${el.map(e => { const o = oppstart(e.id), x = o && o.punkter[p.id]; return `<td class="liCelle${x && x.notat ? ' harNotat' : ''}" ${x && x.notat ? `title="${esc(x.notat)}"` : ''}><input type="checkbox" data-kryss="${e.id}|${p.id}" aria-label="${esc(p.tekst)} – ${esc(e.navn)}" ${x && x.ok ? 'checked' : ''}></td>`; }).join('')}</tr>`).join('')}
        <tr class="liSum"><th scope="row">Krysset av</th>${el.map(e => `<td>${pp.filter(p => { const o = oppstart(e.id); return o && o.punkter[p.id] && o.punkter[p.id].ok; }).length}/${pp.length}</td>`).join('')}</tr>
      </tbody></table></div>` : ''; }).join('')}`;
    $('#liSkriv').addEventListener('click', () => print());
    W.addEventListener('change', x => {
      const c = x.target.closest('[data-kryss]'); if (!c) return;
      const [eid, pid] = c.dataset.kryss.split('|'), o = oppstart(eid, true), cur = o.punkter[pid] || { ok: false, notat: '' };
      cur.ok = c.checked; o.punkter[pid] = cur; o.endret = naa(); if (c.checked && !o.dato) o.dato = idag();
      endret(); const tbl = c.closest('table'), sum = tbl.querySelector('.liSum'), idx = [...c.closest('tr').children].indexOf(c.closest('td'));
      if (sum) { const n = [...tbl.querySelectorAll('tbody tr:not(.liSum)')].filter(r => r.children[idx].querySelector('input').checked).length; sum.children[idx].textContent = `${n}/${tbl.querySelectorAll('tbody tr:not(.liSum)').length}`; }
    });
  }

  /* ---------- Tilpass punktene ---------- */
  function tegnPunkter() {
    const W = $('#samView'), P = D().punkter;
    W.innerHTML = `<p class="muted">Punktene kommer fra arket «Trekantsamtalen – informasjonspunkter». Endre, flytt eller legg til punkter. Krysser og notater som allerede er lagt inn, følger punktet.</p>
      ${GRUPPER.map(([g, gt]) => `<section class="card"><h3>${gt}</h3><ol class="pktList">${P.filter(p => p.gruppe === g).map(p => `<li><span>${esc(p.tekst)}</span><span class="vKnapper"><button type="button" class="btn sec small" data-pflytt="${p.id}|-1" aria-label="Flytt opp: ${esc(p.tekst)}">↑</button><button type="button" class="btn sec small" data-pflytt="${p.id}|1" aria-label="Flytt ned: ${esc(p.tekst)}">↓</button><button type="button" class="btn sec small" data-pendre="${p.id}">Endre</button></span></li>`).join('')}</ol>
        <button type="button" class="btn sec small" data-pny="${g}">+ Nytt punkt</button></section>`).join('')}`;
  }
  function punktSkjema(id, gruppe) {
    const D_ = D(), p = id ? D_.punkter.find(x => x.id === id) : null, brukt = p && Object.values(D_.oppstart).some(o => o.punkter[p.id]);
    const f = modal(`<h2>${p ? 'Endre punkt' : 'Nytt punkt'}</h2><label for="pT">Tekst</label><input id="pT" name="t" maxlength="120" required value="${esc(p ? p.tekst : '')}">
      <label for="pG">Del</label><select id="pG" name="g">${GRUPPER.map(([g, gt]) => `<option value="${g}" ${(p ? p.gruppe : gruppe) === g ? 'selected' : ''}>${gt}</option>`).join('')}</select><p class="err"></p>
      <div class="actions"><button class="btn" type="submit">Lagre</button><button class="btn sec" value="avbryt" formnovalidate>Avbryt</button>${p ? `<button class="btn danger" type="button" id="pSlett">${brukt ? 'Fjern (sletter krysser og notater)' : 'Fjern'}</button>` : ''}</div>`, f => {
      const t = f.elements.t.value.trim(); if (!t) return false;
      if (p) { p.tekst = t; p.gruppe = f.elements.g.value; } else D_.punkter.push({ id: uid(), gruppe: f.elements.g.value, tekst: t });
      endret('Oppstartsamtale-punkt: ' + t); tegn();
    });
    if (p) f.querySelector('#pSlett').addEventListener('click', () => {
      if (brukt && !confirm('Punktet er krysset av eller har notater for noen elever. Fjerne likevel?')) return;
      D_.punkter = D_.punkter.filter(x => x !== p); Object.values(D_.oppstart).forEach(o => { delete o.punkter[p.id]; });
      endret('Fjernet oppstartsamtale-punkt: ' + p.tekst); $('#modal').close(); tegn();
    });
  }

  /* ---------- Kort på elevkortet ---------- */
  let medIUtskrift = false;
  function elevkort(e) {
    D();
    const l = D().logg.filter(s => s.elev === e.id && iAar(s)).sort((a, b) => b.dato.localeCompare(a.dato)), t = oppTall(e.id), o = oppstart(e.id), P = D().punkter;
    const mangler = o ? P.filter(p => !(o.punkter[p.id] && o.punkter[p.id].ok)) : P;
    const notater = o ? P.filter(p => o.punkter[p.id] && o.punkter[p.id].notat) : [];
    return `<section class="card samKort ${medIUtskrift ? '' : 'noprint'}"><div class="fkHead"><h3>Samtaler</h3><span class="noprint"><label class="chk" style="display:inline-flex"><input type="checkbox" data-samprint ${medIUtskrift ? 'checked' : ''}> Ta med i utskriften</label></span></div>
      <h4>Oppstartsamtale</h4>
      ${t.ok ? `<p><b>${t.ok} av ${t.totalt}</b> punkter${o.dato ? ` · ${datoTxt(o.dato)}` : ''}${(o.deltakere || []).length ? ' · ' + o.deltakere.map(esc).join(', ') : ''}</p>` : '<p class="muted">Ikke gjennomført ennå.</p>'}
      ${t.ok && mangler.length ? `<p class="muted small">Mangler: ${mangler.map(p => esc(p.tekst)).join(', ')}</p>` : ''}
      ${notater.length ? `<ul class="egne">${notater.map(p => `<li><b>${esc(p.tekst)}:</b> ${esc(o.punkter[p.id].notat)}</li>`).join('')}</ul>` : ''}
      ${o && o.oppsummering ? `<p><b>Oppsummering:</b> ${esc(o.oppsummering)}</p>` : ''}
      <p class="noprint"><button type="button" class="btn sec small" data-oppelev="${e.id}">${t.ok ? 'Åpne oppstartsamtalen' : 'Start oppstartsamtalen'}</button></p>
      <h4>Samtaler ${S().aar}</h4>
      ${l.length ? `<div class="vList">${l.map(s => samtaleHtml(s, false)).join('')}</div>` : '<p class="muted">Ingen samtaler registrert dette skoleåret.</p>'}
      <p class="noprint"><button type="button" class="btn small" data-nysamtale="${e.id}">+ Ny samtale</button></p></section>`;
  }

  /* ---------- Klikk ---------- */
  document.addEventListener('click', e => {
    if (!S().data) return;
    const sv = e.target.closest('[data-sam]'); if (sv) { V = sv.dataset.sam; tegn(); return; }
    const ny = e.target.closest('[data-nysamtale]'); if (ny) { samtaleSkjema(null, ny.dataset.nysamtale); return; }
    const en = e.target.closest('[data-endresamtale]'); if (en) { samtaleSkjema(en.dataset.endresamtale); return; }
    const fo = e.target.closest('[data-fulgtopp]'); if (fo) { const s = D().logg.find(x => x.id === fo.dataset.fulgtopp); if (s) { s.fulgtOpp = true; s.endret = naa(); endret(`Avtale fulgt opp: ${elevNavn(s.elev)}`); melding = 'Avtalen er merket som fulgt opp.'; tegn(); } return; }
    const op = e.target.closest('[data-oppelev]'); if (op) { oppElev = op.dataset.oppelev; V = 'oppstart'; S().fane = 'samtaler'; K.tegn(); scrollTo(0, 0); return; }
    const pe = e.target.closest('[data-pendre]'); if (pe) { punktSkjema(pe.dataset.pendre); return; }
    const pn = e.target.closest('[data-pny]'); if (pn) { punktSkjema(null, pn.dataset.pny); return; }
    const pf = e.target.closest('[data-pflytt]'); if (pf) {
      const [id, d] = pf.dataset.pflytt.split('|'), P = D().punkter, p = P.find(x => x.id === id), lik = P.filter(x => x.gruppe === p.gruppe), i = lik.indexOf(p), m = lik[i + +d];
      if (m) { const a = P.indexOf(p), b = P.indexOf(m); [P[a], P[b]] = [P[b], P[a]]; endret(); tegn(); }
      return;
    }
  });
  document.addEventListener('change', e => {
    const c = e.target.closest('[data-samprint]'); if (!c) return;
    medIUtskrift = c.checked; const k = c.closest('.samKort'); if (k) k.classList.toggle('noprint', !medIUtskrift);
  });

  /* Når en elev slettes permanent */
  function slettElev(id) { const d = S().data.samtaler; if (!d) return; delete d.oppstart[id]; d.logg = d.logg.filter(s => s.elev !== id); }

  window.KMR_SAMTALER = { tegn, elevkort, slettElev };
})();
