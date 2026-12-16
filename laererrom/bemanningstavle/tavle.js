/* Bemanningstavle (enkel versjon). Lagres bare i nettleserens localStorage på lærerens PC. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const LAGER = 'tll-bemanningstavle';
  const TYPER = ['Praktisk', 'Prosjekt', 'Teori', 'Ungdomsbedrift', 'YFF', 'Annet'];
  const idag = () => new Date().toISOString().slice(0, 10);
  const uke = d => { const t = new Date(d + 'T12:00:00'); t.setDate(t.getDate() + 3 - (t.getDay() + 6) % 7); const f = new Date(t.getFullYear(), 0, 4); return 1 + Math.round(((t - f) / 864e5 - 3 + (f.getDay() + 6) % 7) / 7); };
  const ny = () => ({ v: 1, tittel: '', beskjed: '', klasse: '2TLLB', elever: [], oppgaver: [], kost: true });
  let D; try { D = Object.assign(ny(), JSON.parse(localStorage.getItem(LAGER) || 'null') || {}); } catch (e) { D = ny(); }
  let melding = null, endrer = null;
  const lagre = () => { try { localStorage.setItem(LAGER, JSON.stringify(D)); } catch (e) { melding = ['bad', 'Klarte ikke å lagre i nettleseren.']; } };
  const tittel = () => D.tittel || `Bemanningsplan uke ${uke(idag())}`;

  function grupper(o) {
    const g = {}; Object.entries(o.tildelt).forEach(([n, l]) => { if (D.elever.includes(n)) (g[l] = g[l] || []).push(n); });
    return Object.keys(g).sort((a, b) => a - b).map(k => g[k].sort((a, b) => a.localeCompare(b, 'nb')));
  }
  const opptatte = () => { const s = new Set(); D.oppgaver.forEach(o => Object.keys(o.tildelt).forEach(n => s.add(n))); return s; };
  const tavleData = () => ({ tittel: tittel(), undertittel: D.klasse, beskjed: D.beskjed, oppdrag: D.oppgaver.map(o => ({ ...o, grupper: grupper(o) })), ledige: D.kost ? D.elever.filter(n => !opptatte().has(n)) : [] });

  function tegn() {
    const opp = opptatte(), ledige = D.elever.filter(n => !opp.has(n));
    const e = endrer ? D.oppgaver.find(o => o.id === endrer) : null;
    $('#app').innerHTML = `
      ${melding ? `<p class="status ${melding[0]}" role="status">${esc(melding[1])}</p>` : ''}
      <div class="grid">
        <div>
          <section class="card"><h2>Tavla</h2>
            <label for="tT">Overskrift</label><input id="tT" value="${esc(D.tittel)}" placeholder="${esc(tittel())}" maxlength="80">
            <div class="g2"><div><label for="tK">Klasse</label><input id="tK" value="${esc(D.klasse)}" maxlength="20"></div><div><label class="chk" style="margin-top:36px;display:flex;gap:6px;align-items:center"><input type="checkbox" id="tKost" ${D.kost ? 'checked' : ''}> «Finn en kost» for ledige</label></div></div>
            <label for="tB">Beskjed på tavla</label><textarea id="tB" rows="2" maxlength="200">${esc(D.beskjed)}</textarea></section>
          <section class="card"><h2>Elever <span class="muted" style="font-size:15px">(${D.elever.length})</span></h2>
            <label for="tE">Én elev per linje – fornavn holder</label><textarea id="tE" rows="8">${esc(D.elever.join('\n'))}</textarea>
            <div class="actions"><button type="button" class="btn sec small" id="tLagreE">Oppdater elevlista</button><button type="button" class="btn sec small" id="tTeams">Hent fra Teams-fil …</button><input type="file" id="tTeamsFil" accept=".xlsx,.csv" hidden></div>
            <p class="muted" style="font-size:13.5px">Teams-filen er karakter-eksporten (Karakterer → Eksporter til Excel). Bare fornavnene hentes.</p></section>
          <section class="card"><h2>${e ? 'Endre oppgave' : 'Ny oppgave'}</h2>
            <form id="tOpp">
              <label for="oT">Oppgave</label><input id="oT" name="tittel" required maxlength="100" value="${esc(e ? e.tittel : '')}" placeholder="Sikring av last – betongrør">
              <div class="g2"><div><label for="oTy">Type</label><select id="oTy" name="type">${TYPER.map(t => `<option ${(e ? e.type : 'Praktisk') === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div><label for="oF">Frist</label><input id="oF" type="date" name="frist" value="${esc(e ? e.frist : '')}"></div></div>
              <div class="g2"><div><label for="oS">Sted</label><input id="oS" name="sted" maxlength="60" value="${esc(e ? e.sted : '')}"></div><div><label for="oU">Utstyr</label><input id="oU" name="utstyr" maxlength="100" value="${esc(e ? e.utstyr : '')}"></div></div>
              <div class="actions"><button class="btn" type="submit">${e ? 'Lagre endring' : 'Legg til oppgave'}</button>${e ? '<button type="button" class="btn sec" id="oAvbryt">Avbryt</button>' : ''}</div>
            </form></section>
          <details class="card"><summary>Sikkerhetskopi og nullstilling</summary>
            <p class="muted">Tavla ligger bare i denne nettleseren. Last ned en kopi hvis du vil bruke den på en annen PC.</p>
            <div class="actions"><button type="button" class="btn sec small" id="tNed">Last ned kopi</button><button type="button" class="btn sec small" id="tOpp-fil">Last inn kopi …</button><input type="file" id="tInn" accept=".json" hidden></div>
            <div class="actions"><button type="button" class="btn sec small" id="tTomTild">Fjern alle tildelinger</button><button type="button" class="btn danger small" id="tTom">Slett alle oppgaver</button></div></details>
        </div>
        <div>
          <section class="card"><h2>Oppgaver og hvem som gjør dem</h2>
            ${!D.elever.length ? '<p class="status warn">Legg inn elevene først (til venstre).</p>' : ''}
            ${D.oppgaver.length ? D.oppgaver.map((o, i) => { const g = grupper(o), lagAv = {}; g.forEach((x, gi) => x.forEach(n => { lagAv[n] = gi + 1; }));
              return `<article class="oppg"><div class="oppgTop"><div><h3>${esc(o.tittel)}</h3><div class="meta">${[o.type, o.sted, o.utstyr, o.frist && 'frist ' + o.frist.slice(8, 10) + '.' + o.frist.slice(5, 7)].filter(Boolean).map(esc).join(' · ')}</div></div>
                <div class="actions" style="margin:0"><button type="button" class="btn sec small" data-lag="${o.id}" data-n="2" title="Del de valgte elevene tilfeldig i par">Par</button><button type="button" class="btn sec small" data-lag="${o.id}" data-n="3">3-lag</button><button type="button" class="btn sec small" data-lag="${o.id}" data-n="0">Ett lag</button><button type="button" class="btn sec small" data-opp="${o.id}" ${i === 0 ? 'disabled' : ''} aria-label="Flytt opp">↑</button><button type="button" class="btn sec small" data-endre="${o.id}">Endre</button><button type="button" class="btn sec small" data-kopi="${o.id}">Kopier</button><button type="button" class="btn danger small" data-slett="${o.id}">Slett</button></div></div>
                <div class="chips" role="group" aria-label="Elever på ${esc(o.tittel)}">${D.elever.map(n => { const paa = o.tildelt[n] != null; return `<button type="button" class="chip ${!paa && opp.has(n) ? 'opptatt' : ''}" aria-pressed="${paa}" data-tild="${o.id}" data-navn="${esc(n)}" ${!paa && opp.has(n) ? 'title="Har allerede en annen oppgave"' : ''}>${esc(n)}${paa && g.length > 1 ? `<span class="lag">L${lagAv[n]}</span>` : ''}</button>`; }).join('')}</div></article>`; }).join('') : '<p class="muted">Ingen oppgaver ennå. Legg til den første til venstre.</p>'}
            ${D.elever.length ? `<h3 style="margin-top:14px">Uten oppgave (${ledige.length})</h3><div class="ledig" style="margin-top:8px">${ledige.map(n => `<span>${esc(n)}</span>`).join('') || '<span class="muted" style="border:0">Alle har en oppgave 👍</span>'}</div>` : ''}
            <p class="muted" style="font-size:13.5px">Trykk på et navn for å sette eleven på oppgaven. Stiplet ramme betyr at eleven allerede har en annen oppgave – det er lov å ha flere.</p></section>
        </div>
      </div>
      <section class="forh"><div class="forhHead"><h2>Forhåndsvisning</h2><button type="button" class="btn" id="tPrint">Skriv ut A3</button></div>
        <p class="muted">Velg A3 og liggende i utskriftsvinduet hvis skriveren ikke gjør det selv.</p>
        <div id="tVis">${window.BemanningTavle.html(tavleData())}</div></section>`;
    melding = null;
    koble();
  }
  const visTavle = () => { const t = $('#tVis'); if (t) t.innerHTML = window.BemanningTavle.html(tavleData()); };

  function koble() {
    $('#tT').addEventListener('input', e => { D.tittel = e.target.value; lagre(); visTavle(); });
    $('#tK').addEventListener('input', e => { D.klasse = e.target.value; lagre(); visTavle(); });
    $('#tB').addEventListener('input', e => { D.beskjed = e.target.value; lagre(); visTavle(); });
    $('#tKost').addEventListener('change', e => { D.kost = e.target.checked; lagre(); visTavle(); });
    $('#tLagreE').addEventListener('click', () => {
      const liste = [...new Set($('#tE').value.split('\n').map(s => s.trim()).filter(Boolean))];
      D.elever = liste; D.oppgaver.forEach(o => Object.keys(o.tildelt).forEach(n => { if (!liste.includes(n)) delete o.tildelt[n]; }));
      lagre(); melding = ['ok', `Elevlista er oppdatert (${liste.length} elever).`]; tegn();
    });
    $('#tTeams').addEventListener('click', () => $('#tTeamsFil').click());
    $('#tTeamsFil').addEventListener('change', async e => {
      const f = e.target.files[0]; if (!f) return;
      try {
        const r = await window.TeamsEksport.les(f);
        const forn = r.elever.map(x => (x.fornavn || x.navn).split(' ')[0]);
        const navn = r.elever.map((x, i) => forn.filter(y => y === forn[i]).length > 1 ? `${forn[i]} ${x.navn.trim().split(/\s+/).pop()[0]}.` : forn[i]);
        $('#tE').value = [...new Set(navn)].sort((a, b) => a.localeCompare(b, 'nb')).join('\n');
        melding = ['ok', `Fant ${navn.length} elever i Teams-filen. Trykk «Oppdater elevlista» for å bruke dem.`];
        const tekst = $('#tE').value; tegn(); $('#tE').value = tekst;
      } catch (x) { melding = ['bad', x.message]; tegn(); }
    });
    $('#tOpp').addEventListener('submit', e => {
      e.preventDefault(); const E = e.target.elements;
      const verdi = { tittel: E.tittel.value.trim(), type: E.type.value, frist: E.frist.value, sted: E.sted.value.trim(), utstyr: E.utstyr.value.trim() };
      if (!verdi.tittel) return;
      if (endrer) Object.assign(D.oppgaver.find(o => o.id === endrer), verdi); else D.oppgaver.push({ id: uid(), ...verdi, tildelt: {} });
      endrer = null; lagre(); tegn(); $('#oT').focus();
    });
    if ($('#oAvbryt')) $('#oAvbryt').addEventListener('click', () => { endrer = null; tegn(); });
    $('#tPrint').addEventListener('click', () => window.BemanningTavle.skrivUt(window.BemanningTavle.html(tavleData()), tittel()));
    $('#tNed').addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(D, null, 1)], { type: 'application/json' })); a.download = `bemanningstavle-${idag()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); });
    $('#tOpp-fil').addEventListener('click', () => $('#tInn').click());
    $('#tInn').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; try { const x = JSON.parse(await f.text()); if (!Array.isArray(x.elever) || !Array.isArray(x.oppgaver)) throw 0; D = Object.assign(ny(), x); lagre(); melding = ['ok', 'Kopien er lastet inn.']; } catch (er) { melding = ['bad', 'Filen er ikke en kopi av bemanningstavla.']; } tegn(); });
    $('#tTomTild').addEventListener('click', () => { if (!confirm('Fjerne alle elever fra alle oppgaver?')) return; D.oppgaver.forEach(o => { o.tildelt = {}; }); lagre(); tegn(); });
    $('#tTom').addEventListener('click', () => { if (!confirm('Slette alle oppgavene? Elevlista beholdes.')) return; D.oppgaver = []; lagre(); tegn(); });
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-tild]');
    if (t) { const o = D.oppgaver.find(x => x.id === t.dataset.tild), n = t.dataset.navn; if (o.tildelt[n] != null) delete o.tildelt[n]; else o.tildelt[n] = 1; lagre(); tegn(); const ny = document.querySelector(`[data-tild="${o.id}"][data-navn="${CSS.escape(n)}"]`); if (ny) ny.focus(); return; }
    const l = e.target.closest('[data-lag]');
    if (l) {
      const o = D.oppgaver.find(x => x.id === l.dataset.lag), n = +l.dataset.n, navn = Object.keys(o.tildelt);
      if (!n) navn.forEach(x => { o.tildelt[x] = 1; });
      else { const r = crypto.getRandomValues(new Uint32Array(navn.length)), bl = navn.map((x, i) => [r[i], x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), lag = Math.max(1, Math.floor(bl.length / n)); bl.forEach((x, i) => { o.tildelt[x] = (i % lag) + 1; }); }
      lagre(); tegn(); return;
    }
    const op = e.target.closest('[data-opp]'); if (op) { const i = D.oppgaver.findIndex(x => x.id === op.dataset.opp); if (i > 0) { [D.oppgaver[i - 1], D.oppgaver[i]] = [D.oppgaver[i], D.oppgaver[i - 1]]; lagre(); tegn(); } return; }
    const en = e.target.closest('[data-endre]'); if (en) { endrer = en.dataset.endre; tegn(); $('#oT').focus(); return; }
    const k = e.target.closest('[data-kopi]'); if (k) { const o = D.oppgaver.find(x => x.id === k.dataset.kopi); D.oppgaver.splice(D.oppgaver.indexOf(o) + 1, 0, { ...o, id: uid(), tittel: o.tittel + ' (2)', tildelt: {} }); lagre(); tegn(); return; }
    const s = e.target.closest('[data-slett]'); if (s) { const o = D.oppgaver.find(x => x.id === s.dataset.slett); if (confirm(`Slette «${o.tittel}»?`)) { D.oppgaver = D.oppgaver.filter(x => x !== o); if (endrer === o.id) endrer = null; lagre(); tegn(); } }
  });
  tegn();
})();
