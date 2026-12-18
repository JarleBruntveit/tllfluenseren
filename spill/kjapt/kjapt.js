/* TLLfluenseren – kjappe spill og klassekamp
   Én motor for alle kapitler i TLL og Bransjelære. Spillene henter fagstoffet direkte fra
   kapitlets data.js (begrepskort, quiz, sant/usant, sortering, rekkefølge og koblinger),
   så nye oppgaver i et kapittel blir automatisk med i spillene.
   Bare rekorder lagres, og bare i elevens nettleser (localStorage). Ingen elevdata sendes noe sted.
   Adresser:
     /spill/kjapt/                      oversikt over alle kapitler
     /spill/kjapt/?k=kap3               spillene i ett kapittel
     /spill/kjapt/?k=kap3&g=memory      ett spill (memory, jakt, lyn, sorter, rekke, klassekamp)
*/
(function () {
  'use strict';
  const TLLSTI = '/transport-logistikk-lofteoperasjoner/';
  const KAP = [
    ['kap1', 'TLL', 1, 'Lager og terminal'], ['kap2', 'TLL', 2, 'Planlegging av oppdrag'], ['kap3', 'TLL', 3, 'Kundebehandling'],
    ['kap4', 'TLL', 4, 'Emballering og merking'], ['kap5', 'TLL', 5, 'Sikring av last'], ['kap6', 'TLL', 6, 'Laste- og løfteoperasjoner'],
    ['kap7', 'TLL', 7, 'Arbeidsutstyr'], ['kap8', 'TLL', 8, 'Førstehjelp'], ['kap9', 'TLL', 9, 'Truck'],
    ['bl-kap1', 'BL', 1, 'Etablering og økonomi'], ['bl-kap2', 'BL', 2, 'Lover, forsikring og etikk'], ['bl-kap3', 'BL', 3, 'Bærekraft og grønn logistikk'],
    ['bl-kap4', 'BL', 4, 'HMS og kvalitet'], ['bl-kap5', 'BL', 5, 'Kosthold og helse'], ['bl-kap6', 'BL', 6, 'Samferdsel og trafikksikkerhet'],
    ['bl-kap7', 'BL', 7, 'Over grensen'], ['bl-kap8', 'BL', 8, 'Verdikjeder og gjenvinning'], ['bl-kap9', 'BL', 9, 'Kalkyler og pris'],
    ['bl-kap10', 'BL', 10, 'Likeverd og arbeidsliv']
  ].map(([id, fag, nr, navn]) => ({ id, fag, nr, navn, fagNavn: fag === 'TLL' ? 'Transport, logistikk og løfteoperasjoner' : 'Bransjelære',
    sti: fag === 'TLL' ? `${TLLSTI}kap${nr}/` : `/bransjelaere/kap${nr}/` }));
  /* Lange case-spill (minispillmotoren) som hører til et kapittel. Fylles på etter hvert. */
  const CASE = { kap1: 'varemottak', kap2: 'disponenten', kap3: 'kundeklage', kap4: 'pakkeriet', kap5: 'lastsikring', kap6: 'lofteoperasjonen', kap7: 'verkstedet', kap8: 'forstehjelp', kap9: 'nestenulykke', 'bl-kap1': '/spill/min-tll-bedrift/', 'bl-kap2': 'etikk', 'bl-kap3': 'gronn-bedrift', 'bl-kap4': 'hms-revisjon', 'bl-kap5': 'sjaforens-helse', 'bl-kap6': 'trafikksikkerhet', 'bl-kap7': 'over-grensen', 'bl-kap8': 'returlogistikk', 'bl-kap9': 'prisoppdrag', 'bl-kap10': 'forste-jobb' };
  const CASENAVN = { '/spill/min-tll-bedrift/': 'Min TLL-bedrift', 'gronn-bedrift': 'Den grønne bedriften', 'sjaforens-helse': 'En uke på vegen', trafikksikkerhet: 'Trafikksikkerhetsutvalget', 'over-grensen': 'Over grensen', returlogistikk: 'Varene som kom tilbake', 'forste-jobb': 'Første år i jobben', disponenten: 'Disponenten', pakkeriet: 'Pakkeriet', lofteoperasjonen: 'Løfteoperasjonen', verkstedet: 'Verkstedet', forstehjelp: 'Ulykken på vegen', varemottak: 'Varemottaket', kundeklage: 'Kunden klager', lastsikring: 'Lastsikringskontrollen', nestenulykke: 'Nesten-ulykke på lageret', etikk: 'Etisk dilemma på jobben', 'hms-revisjon': 'HMS-revisjonen', prisoppdrag: 'Prisen på oppdraget' };
  if (window.KJAPT_CASE) Object.assign(CASE, window.KJAPT_CASE.kart || {}), Object.assign(CASENAVN, window.KJAPT_CASE.navn || {});

  const SPILL = {
    memory: { navn: 'Vendespillet', ikon: '🃏', tid: '3–5 min', kort: 'Snu kortene og finn parene: begrep og forklaring, eller oppgave og svar. Klarer du det på få trekk?' },
    jakt: { navn: 'Begrepsjakten', ikon: '🎯', tid: '2–4 min', kort: 'Les forklaringen og finn riktig begrep før tiden renner ut.' },
    lyn: { navn: 'Lynrunden', ikon: '⚡', tid: '1–2 min', kort: 'Svar på så mange spørsmål du klarer på 60 sekunder. Riktige svar på rad gir bonus.' },
    sorter: { navn: 'Sorteringsbåndet', ikon: '📦', tid: '3–5 min', kort: 'Kortene kommer på båndet. Sorter dem i riktig kasse før tiden går ut. Tre liv.' },
    rekke: { navn: 'Rekkefølge-sprint', ikon: '🔢', tid: '2–4 min', kort: 'Trykk stegene i riktig rekkefølge – så raskt du kan. Feil gir straffesekunder.' }
  };

  const app = document.getElementById('tll-main');
  const qs = new URLSearchParams(location.search);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ren = s => esc(String(s == null ? '' : s).replace(/<[^>]*>/g, ''));
  const stokk = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const lite = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lager = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* privat modus */ } }
  };
  let timere = [];
  const stopp = () => { timere.forEach(t => { clearInterval(t); clearTimeout(t); }); timere = []; };
  const etter = (ms, f) => { const t = setTimeout(f, ms); timere.push(t); return t; };
  const hver = (ms, f) => { const t = setInterval(f, ms); timere.push(t); return t; };

  /* ---------- Hent kapitteldata ---------- */
  function lastKapittel(k) {
    return new Promise((ok, feil) => {
      window.TLL = { registrer(K) { ok(K); } };
      const s = document.createElement('script');
      s.src = k.sti + 'data.js?v=spill';
      s.onerror = () => feil(new Error('Fant ikke kapitlet'));
      document.head.appendChild(s);
    });
  }
  function hent(K) {
    const d = { par: [], sp: [], sort: [], rekke: [] };
    K.temaer.forEach(t => {
      if (t.ovelsesbank) return;
      t.aktiviteter.forEach(a => {
        const n = a.nivaa || 0;
        if (a.type === 'flash') a.kort.forEach(([o, f]) => d.par.push({ o, f, kilde: 'begrep', tema: t.lok }));
        if (a.type === 'match') a.par.forEach(([o, f]) => d.par.push({ o, f, kilde: 'kobling', tema: t.lok, ctx: a.tittel }));
        if (a.type === 'quiz') a.sp.forEach(q => d.sp.push({ q: q.q, a: q.a, r: q.r, f: q.f, n, tema: t.lok }));
        if (a.type === 'tf') a.ps.forEach(([p, v, f]) => d.sp.push({ q: p, a: ['Sant', 'Usant'], r: v ? 0 : 1, f, n, tema: t.lok, tf: true }));
        if (a.type === 'sort' && a.items.length >= 3) d.sort.push({ tittel: a.tittel, kat: a.kat, items: a.items });
        if (a.type === 'order' && a.steg.length >= 3) d.rekke.push({ tittel: a.tittel, instr: a.instr, steg: a.steg, f: a.f });
      });
    });
    d.begrep = d.par.filter(p => p.kilde === 'begrep');
    return d;
  }
  const kanSpille = (d, g) => ({ memory: d.par.length >= 6, jakt: d.begrep.length >= 6, lyn: d.sp.length >= 8, sorter: d.sort.length >= 1, rekke: d.rekke.length >= 1, klassekamp: d.sp.length >= 8 })[g];

  /* ---------- Felles visning ---------- */
  const rekordNokkel = (k, g, v) => `tll_kjapt_${k.id}_${g}${v ? '_' + v : ''}`;
  function rekord(k, g, v, poeng, lavestBest) {
    const nk = rekordNokkel(k, g, v), gml = lager.get(nk);
    const ny = gml == null || (lavestBest ? poeng < gml : poeng > gml);
    if (ny) lager.set(nk, poeng);
    return { gml, ny };
  }
  function topp(k, tittel) {
    return `<p class="kj-sti"><a href="./">Alle spill</a> › <a href="?k=${k.id}">${esc(k.fag === 'TLL' ? 'TLL' : 'Bransjelære')} kap ${k.nr}</a>${tittel ? ' › ' + esc(tittel) : ''}</p>`;
  }
  function slutt(k, g, html, igjen) {
    app.innerHTML = `${topp(k, SPILL[g] ? SPILL[g].navn : 'Klassekamp')}<div class="sp-panel kj-slutt">${html}
      <div class="sp-row"><button class="sp-btn" id="kj-igjen">Spill igjen</button><a class="sp-btn ghost" href="?k=${k.id}">Flere spill</a><a class="sp-btn ghost" href="${k.sti}">Til kapitlet</a></div></div>`;
    app.querySelector('#kj-igjen').onclick = igjen;
    app.querySelector('#kj-igjen').focus();
  }
  function hud(felter) { return `<div class="sp-hud" aria-live="off">${felter.map(([id, t]) => `<span id="${id}">${t}</span>`).join('')}</div>`; }

  /* ---------- Oversikt ---------- */
  function oversikt() {
    document.title = 'Kjappe spill – TLLfluenseren';
    const gruppe = fag => KAP.filter(k => k.fag === fag).map(k => `<a class="sp-card kj-kap" href="?k=${k.id}">
      <div class="sp-chips"><span class="sp-chip">Kap ${k.nr}</span>${CASE[k.id] ? '<span class="sp-chip fase">+ case-spill</span>' : ''}</div>
      <h3>${esc(k.navn)}</h3><span class="sp-go">Velg spill →</span></a>`).join('');
    app.innerHTML = `<p><a href="/spill/">← Spill</a></p><div class="kicker">Kjappe spill og klassekamp</div>
      <h1>Spill til hvert kapittel</h1>
      <p class="sp-lead">Korte spill på 1–5 minutter som bruker fagstoffet i kapitlet: vendespill, begrepsjakt, lynrunde, sorteringsbånd og rekkefølge-sprint. Læreren kan starte <b>klassekamp</b> på storskjerm.</p>
      <h2 class="kj-h">Transport, logistikk og løfteoperasjoner</h2><div class="sp-grid">${gruppe('TLL')}</div>
      <h2 class="kj-h">Bransjelære</h2><div class="sp-grid">${gruppe('BL')}</div>`;
  }

  /* ---------- Kapittelside ---------- */
  function kapittelside(k, K, d) {
    document.title = `Spill – ${K.kortTittel || K.tittel} – TLLfluenseren`;
    const kort = Object.entries(SPILL).map(([g, s]) => kanSpille(d, g)
      ? `<a class="sp-card" href="?k=${k.id}&g=${g}"><div class="sp-chips"><span class="sp-chip fase">Kort</span><span class="sp-chip">${s.tid}</span>${rekordTekst(k, g)}</div>
         <h3><span aria-hidden="true">${s.ikon}</span> ${s.navn}</h3><p>${s.kort}</p><span class="sp-go">Spill →</span></a>`
      : `<div class="sp-card kj-av" aria-disabled="true"><div class="sp-chips"><span class="sp-chip">${s.tid}</span></div><h3><span aria-hidden="true">${s.ikon}</span> ${s.navn}</h3><p>Kapitlet har ikke nok oppgaver av denne typen ennå.</p></div>`).join('');
    const cs = CASE[k.id];
    const caseKort = cs
      ? `<a class="sp-card" href="${cs.startsWith('/') ? cs : '/spill/minispill/?s=' + cs}"><div class="sp-chips"><span class="sp-chip fase">Langt</span><span class="sp-chip">10–20 min</span></div><h3><span aria-hidden="true">🧭</span> Case: ${esc(CASENAVN[cs] || cs)}</h3><p>${cs.startsWith('/') ? 'Start din egen bedrift, velg oppdrag og regn på økonomien – over én eller flere økter.' : 'Du får en rolle i en bedrift, tar valg og får tilbakemelding. Lever rapporten i Teams til slutt.'}</p><span class="sp-go">Spill →</span></a>`
      : `<div class="sp-card kj-av" aria-disabled="true"><div class="sp-chips"><span class="sp-chip">10–20 min</span></div><h3><span aria-hidden="true">🧭</span> Case-spill</h3><p>Et lengre situasjonsspill til dette kapitlet kommer.</p></div>`;
    const quizKort = d.sp.length >= 5
      ? `<a class="sp-card" href="/spill/quiz/kapittel/?k=${k.id}"><div class="sp-chips"><span class="sp-chip fase">Quiz</span><span class="sp-chip">10–30 min</span></div><h3><span aria-hidden="true">❓</span> Kapittelquiz</h3><p>Velg temaer og nivå. Spill alene med poeng og kontrollkode, eller kjør quiz for hele klassen på storskjerm.</p><span class="sp-go">Start quiz →</span></a>` : '';
    const kamp = kanSpille(d, 'klassekamp')
      ? `<a class="sp-card" href="?k=${k.id}&g=klassekamp"><div class="sp-chips"><span class="sp-chip fase">Storskjerm</span><span class="sp-chip">10–30 min</span></div><h3><span aria-hidden="true">🏆</span> Klassekamp</h3><p>For læreren: lag mot lag på tavla. Quizspørsmål og «forklar begrepet», med poengtavle.</p><span class="sp-go">Start →</span></a>` : '';
    app.innerHTML = `${topp(k)}<div class="kicker">${esc(k.fagNavn)} · kapittel ${k.nr}</div>
      <h1>Spill: ${esc(K.kortTittel || K.tittel)}</h1>
      <p class="sp-lead">${d.par.length} begreper og koblinger, ${d.sp.length} spørsmål, ${d.sort.length} sorteringer og ${d.rekke.length} rekkefølger fra kapitlet er med i spillene.</p>
      <h2 class="kj-h">Kjappe spill</h2><div class="sp-grid">${kort}</div>
      <h2 class="kj-h">Lengre spill</h2><div class="sp-grid">${quizKort}${caseKort}${kamp}</div>
      <p class="sp-small">Rekordene dine lagres bare i denne nettleseren. <a href="${k.sti}">Tilbake til kapitlet →</a></p>`;
  }
  function rekordTekst(k, g) {
    const keys = { memory: [rekordNokkel(k, 'memory', 6), 'trekk'], jakt: [rekordNokkel(k, 'jakt'), 'p'], lyn: [rekordNokkel(k, 'lyn', 0), 'p'], sorter: [rekordNokkel(k, 'sorter'), 'p'], rekke: [rekordNokkel(k, 'rekke'), 's'] }[g];
    const v = keys && lager.get(keys[0]);
    return v == null ? '' : `<span class="sp-chip">Rekord: ${v} ${keys[1]}</span>`;
  }

  /* ---------- 1 Vendespillet ---------- */
  function memory(k, d) {
    app.innerHTML = `${topp(k, SPILL.memory.navn)}<h1>${SPILL.memory.ikon} Vendespillet</h1><p class="sp-lead">Snu to kort. Hører de sammen, får du beholde dem. De fleste parene er et begrep og forklaringen. Noen er en oppgave og svaret – da står oppgaven med liten skrift øverst på begge kortene.</p>
      <div class="sp-panel"><h2>Velg størrelse</h2><div class="sp-row">
      <button class="sp-btn" data-n="6">Lett – 6 par</button><button class="sp-btn ghost" data-n="8">Vanskelig – 8 par</button></div></div>`;
    app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => runde(+b.dataset.n));
    function runde(n) {
      stopp();
      const sett = new Set(); const par = [];
      for (const p of stokk(d.par)) { const nk = p.o.toLowerCase(); if (!sett.has(nk)) { sett.add(nk); par.push(p); } if (par.length === n) break; }
      const kort = stokk(par.flatMap((p, i) => [{ i, t: p.o, s: 'o', ctx: p.ctx }, { i, t: p.f, s: 'f', ctx: p.ctx }]));
      let snudd = [], funnet = 0, trekk = 0, laast = false; const start = Date.now();
      app.innerHTML = `${topp(k, SPILL.memory.navn)}${hud([['kj-trekk', 'Trekk: 0'], ['kj-funnet', `Par: 0/${n}`]])}
        <div class="kj-mem" style="--kol:${n === 8 ? 4 : 3}">${kort.map((c, j) => `<button class="kj-kort" data-j="${j}" aria-label="Skjult kort ${j + 1}"><span class="kj-bak" aria-hidden="true">?</span><span class="kj-fram ${c.s}">${c.ctx ? `<span class="kj-ctx">${ren(c.ctx)}</span>` : ''}${ren(c.t)}</span></button>`).join('')}</div>
        <p class="sp-small" id="kj-status" aria-live="polite"></p>`;
      const knapper = [...app.querySelectorAll('.kj-kort')];
      knapper.forEach(b => b.onclick = () => {
        const j = +b.dataset.j; const c = kort[j];
        if (laast || b.classList.contains('vist') || b.classList.contains('ok')) return;
        b.classList.add('vist'); b.setAttribute('aria-label', (c.ctx ? c.ctx + ': ' : c.s === 'o' ? 'Begrep: ' : 'Forklaring: ') + c.t.replace(/<[^>]*>/g, ''));
        snudd.push(j);
        if (snudd.length < 2) return;
        trekk++; app.querySelector('#kj-trekk').textContent = `Trekk: ${trekk}`;
        const [a, bb] = snudd.map(x => kort[x]);
        if (a.i === bb.i && a.s !== bb.s) {
          snudd.forEach(x => { knapper[x].classList.remove('vist'); knapper[x].classList.add('ok'); });
          snudd = []; funnet++; app.querySelector('#kj-funnet').textContent = `Par: ${funnet}/${n}`;
          app.querySelector('#kj-status').textContent = 'Riktig par!';
          if (funnet === n) etter(600, () => {
            const sek = Math.round((Date.now() - start) / 1000); const r = rekord(k, 'memory', n, trekk, true);
            slutt(k, 'memory', `<h2>Alle par funnet! 🎉</h2><p class="kj-stor">${trekk} trekk · ${sek} sekunder</p>
              <p>${r.ny ? (r.gml == null ? 'Første rekord er satt.' : `Ny rekord! Forrige var ${r.gml} trekk.`) : `Rekorden din er ${r.gml} trekk.`} Det minste mulige er ${n} trekk.</p>
              <h3>Parene du fant</h3><ul class="kj-liste">${par.map(p => `<li>${p.ctx ? `<span class="sp-small">${ren(p.ctx)}:</span> ` : ''}<b>${ren(p.o)}</b> – ${ren(p.f)}</li>`).join('')}</ul>`, () => runde(n));
          });
        } else {
          laast = true; app.querySelector('#kj-status').textContent = 'Ikke et par. Prøv igjen.';
          etter(lite() ? 900 : 1100, () => { snudd.forEach(x => { knapper[x].classList.remove('vist'); knapper[x].setAttribute('aria-label', `Skjult kort ${x + 1}`); }); snudd = []; laast = false; });
        }
      });
    }
  }

  /* ---------- 2 Begrepsjakten ---------- */
  function jakt(k, d) {
    stopp();
    const ANT = 12, TID = 15;
    const runder = stokk(d.begrep).slice(0, ANT);
    let i = 0, poeng = 0, riktige = 0; const feil = [];
    app.innerHTML = `${topp(k, SPILL.jakt.navn)}${hud([['kj-nr', ''], ['kj-p', 'Poeng: 0'], ['kj-t', '']])}<div class="sp-bar"><i id="kj-bar" style="width:100%"></i></div><div id="kj-flate"></div>`;
    neste();
    function neste() {
      stopp();
      if (i >= runder.length) return ferdig();
      const r = runder[i];
      const andre = stokk(d.begrep.filter(p => p.o.toLowerCase() !== r.o.toLowerCase())).slice(0, 3).map(p => p.o);
      const valg = stokk([r.o, ...andre]);
      let igjen = TID;
      app.querySelector('#kj-nr').textContent = `Begrep ${i + 1} av ${runder.length}`;
      app.querySelector('#kj-t').textContent = `${igjen} s`;
      app.querySelector('#kj-flate').innerHTML = `<div class="sp-panel"><p class="sp-small">Hvilket begrep passer til forklaringen?</p><p class="kj-sp">${ren(r.f)}</p>
        <div class="sp-opts kj-2">${valg.map((v, j) => `<button class="sp-opt" data-v="${j}"><b class="kj-tast">${j + 1}</b> ${ren(v)}</button>`).join('')}</div><div id="kj-fb" aria-live="polite"></div></div>`;
      const bar = app.querySelector('#kj-bar');
      const svar = j => {
        stopp(); document.onkeydown = null;
        const ok = j != null && valg[j] === r.o;
        const p = ok ? 10 + igjen : 0; poeng += p; if (ok) riktige++; else feil.push(r);
        app.querySelector('#kj-p').textContent = `Poeng: ${poeng}`;
        app.querySelectorAll('.sp-opt').forEach((b, x) => { b.disabled = true; if (valg[x] === r.o) b.classList.add('kj-rett'); else if (x === j) b.classList.add('kj-galt'); });
        app.querySelector('#kj-fb').innerHTML = `<div class="sp-fb ${ok ? 'g' : 'b'}"><strong>${ok ? `Riktig! +${p}` : j == null ? 'Tiden gikk ut.' : 'Ikke riktig.'}</strong>Svaret er <b>${ren(r.o)}</b>.</div>
          <div class="sp-row"><button class="sp-btn" id="kj-neste">${i + 1 < runder.length ? 'Neste' : 'Se resultatet'}</button></div>`;
        const nb = app.querySelector('#kj-neste'); nb.focus(); nb.onclick = () => { i++; neste(); };
      };
      app.querySelectorAll('.sp-opt').forEach(b => b.onclick = () => svar(+b.dataset.v));
      document.onkeydown = e => { const n = +e.key; if (n >= 1 && n <= valg.length) svar(n - 1); };
      bar.style.width = '100%';
      hver(1000, () => { igjen--; app.querySelector('#kj-t').textContent = `${igjen} s`; bar.style.width = (igjen / TID * 100) + '%'; if (igjen <= 0) svar(null); });
    }
    function ferdig() {
      document.onkeydown = null;
      const r = rekord(k, 'jakt', null, poeng);
      slutt(k, 'jakt', `<h2>Jakten er over</h2><p class="kj-stor">${poeng} poeng · ${riktige} av ${runder.length} riktige</p>
        <p>${r.ny ? (r.gml == null ? 'Første rekord er satt.' : `Ny rekord! Forrige var ${r.gml} poeng.`) : `Rekorden din er ${r.gml} poeng.`} Raske svar gir flere poeng.</p>
        ${feil.length ? `<h3>Øv mer på disse</h3><ul class="kj-liste">${feil.map(p => `<li><b>${ren(p.o)}</b> – ${ren(p.f)}</li>`).join('')}</ul>` : '<p>Alle riktige – sterkt!</p>'}`, () => jakt(k, d));
    }
  }

  /* ---------- 3 Lynrunden ---------- */
  function lyn(k, d) {
    stopp();
    const tell = n => d.sp.filter(q => !n || q.n === n || q.n === 0).length;
    app.innerHTML = `${topp(k, SPILL.lyn.navn)}<h1>${SPILL.lyn.ikon} Lynrunden</h1><p class="sp-lead">60 sekunder. Svar riktig så mange ganger du klarer. Tre riktige på rad gir bonus. Du kan bruke tastene 1–4.</p>
      <div class="sp-panel"><h2>Velg nivå</h2><div class="sp-row">
      ${[[1, 'Nybegynner'], [2, 'Trygg'], [3, 'Ekspert'], [0, 'Alle nivåer']].map(([n, t]) => `<button class="sp-btn ${n === 1 ? '' : 'ghost'}" data-n="${n}" ${tell(n) < 4 ? 'disabled' : ''}>${t}</button>`).join('')}</div></div>`;
    app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => start(+b.dataset.n));
    function start(niva) {
      stopp();
      const pool = stokk(d.sp.filter(q => !niva || q.n === niva || q.n === 0));
      let i = 0, poeng = 0, rad = 0, riktige = 0, igjen = 60, laast = false; const feil = [];
      app.innerHTML = `${topp(k, SPILL.lyn.navn)}${hud([['kj-t', '60 s'], ['kj-p', 'Poeng: 0'], ['kj-rad', 'På rad: 0']])}<div class="sp-bar"><i id="kj-bar" style="width:100%"></i></div><div id="kj-flate"></div>`;
      const bar = app.querySelector('#kj-bar');
      hver(1000, () => { igjen--; app.querySelector('#kj-t').textContent = `${igjen} s`; app.querySelector('#kj-t').classList.toggle('lav', igjen <= 10); bar.style.width = (igjen / 60 * 100) + '%'; if (igjen <= 0) ferdig(); });
      vis();
      function vis() {
        if (i >= pool.length) { pool.push(...stokk(pool.slice())); }
        const q = pool[i]; const rekkef = q.tf ? [0, 1] : stokk(q.a.map((_, x) => x));
        app.querySelector('#kj-flate').innerHTML = `<div class="sp-panel"><p class="kj-sp">${ren(q.q)}</p><div class="sp-opts">${rekkef.map((x, j) => `<button class="sp-opt" data-x="${x}"><b class="kj-tast">${j + 1}</b> ${ren(q.a[x])}</button>`).join('')}</div><div id="kj-fb" aria-live="polite"></div></div>`;
        const svar = x => {
          if (laast) return; laast = true;
          const ok = x === q.r;
          if (ok) { rad++; riktige++; poeng += 10 + (rad >= 3 ? 5 : 0); } else { rad = 0; feil.push(q); }
          app.querySelector('#kj-p').textContent = `Poeng: ${poeng}`; app.querySelector('#kj-rad').textContent = `På rad: ${rad}`;
          app.querySelectorAll('.sp-opt').forEach(b => { b.disabled = true; if (+b.dataset.x === q.r) b.classList.add('kj-rett'); else if (+b.dataset.x === x) b.classList.add('kj-galt'); });
          app.querySelector('#kj-fb').innerHTML = ok ? `<div class="sp-fb g"><strong>Riktig!${rad >= 3 ? ' Bonus +5' : ''}</strong></div>` : `<div class="sp-fb b"><strong>Feil.</strong>${ren(q.f || '')}</div>`;
          etter(ok ? 450 : 1600, () => { laast = false; i++; if (igjen > 0) vis(); });
        };
        app.querySelectorAll('.sp-opt').forEach(b => b.onclick = () => svar(+b.dataset.x));
        document.onkeydown = e => { const n = +e.key; if (n >= 1 && n <= rekkef.length) svar(rekkef[n - 1]); };
      }
      function ferdig() {
        stopp(); document.onkeydown = null;
        const r = rekord(k, 'lyn', niva, poeng);
        const unike = [...new Map(feil.map(q => [q.q, q])).values()];
        slutt(k, 'lyn', `<h2>Tiden er ute! ⚡</h2><p class="kj-stor">${poeng} poeng · ${riktige} riktige</p>
          <p>${r.ny ? (r.gml == null ? 'Første rekord på dette nivået.' : `Ny rekord! Forrige var ${r.gml} poeng.`) : `Rekorden din på dette nivået er ${r.gml} poeng.`}</p>
          ${unike.length ? `<h3>Dette bommet du på</h3><ul class="kj-liste">${unike.map(q => `<li><b>${ren(q.q)}</b><br>Riktig: ${ren(q.a[q.r])}${q.f ? ` – ${ren(q.f)}` : ''}</li>`).join('')}</ul>` : ''}`, () => start(niva));
      }
    }
  }

  /* ---------- 4 Sorteringsbåndet ---------- */
  function sorter(k, d) {
    stopp();
    const baand = stokk(d.sort).slice(0, 4);
    let b = 0, poeng = 0, liv = 3, tid = 9, riktige = 0; const feil = []; let ko = [];
    app.innerHTML = `${topp(k, SPILL.sorter.navn)}${hud([['kj-b', ''], ['kj-p', 'Poeng: 0'], ['kj-liv', '❤️❤️❤️']])}<div id="kj-flate"></div>`;
    nyttBaand();
    function nyttBaand() {
      stopp();
      if (b >= baand.length || liv <= 0) return ferdig();
      const s = baand[b]; ko = stokk(s.items);
      app.querySelector('#kj-b').textContent = `Bånd ${b + 1} av ${baand.length}`;
      app.querySelector('#kj-flate').innerHTML = `<div class="sp-panel"><p class="sp-small">Nytt bånd</p><h2>${ren(s.tittel)}</h2><p>Kassene er: ${s.kat.map(ren).map(t => `<b>${t}</b>`).join(', ')}. Du har ${tid} sekunder per kort.</p>
        <div class="sp-row"><button class="sp-btn" id="kj-go">Start båndet</button></div></div>`;
      const g = app.querySelector('#kj-go'); g.focus(); g.onclick = () => vis(s);
    }
    function vis(s) {
      stopp();
      if (liv <= 0) return ferdig();
      if (!ko.length) { b++; tid = Math.max(5, tid - 1); return nyttBaand(); }
      const [tekst, kat, hvorfor] = ko[0]; let igjen = tid * 10;
      app.querySelector('#kj-flate').innerHTML = `<div class="sp-panel"><p class="sp-small">${ko.length} kort igjen på båndet</p>
        <div class="kj-pakke ${lite() ? '' : 'kj-inn'}">${ren(tekst)}</div><div class="sp-bar"><i id="kj-bar" style="width:100%"></i></div>
        <div class="kj-kasser">${s.kat.map((c, j) => `<button class="sp-btn ghost kj-kasse" data-k="${j}"><b class="kj-tast">${j + 1}</b> ${ren(c)}</button>`).join('')}</div><div id="kj-fb" aria-live="polite"></div></div>`;
      const bar = app.querySelector('#kj-bar');
      const svar = j => {
        stopp(); document.onkeydown = null;
        const ok = j === kat;
        if (ok) { poeng += 10 + Math.round(igjen / 10); riktige++; } else { liv--; feil.push({ tekst, kat: s.kat[kat], hvorfor }); }
        app.querySelector('#kj-p').textContent = `Poeng: ${poeng}`; app.querySelector('#kj-liv').textContent = liv > 0 ? '❤️'.repeat(liv) : 'Ingen liv igjen';
        app.querySelectorAll('.kj-kasse').forEach(x => { x.disabled = true; if (+x.dataset.k === kat) x.classList.add('kj-rett'); else if (+x.dataset.k === j) x.classList.add('kj-galt'); });
        app.querySelector('#kj-fb').innerHTML = `<div class="sp-fb ${ok ? 'g' : 'b'}"><strong>${ok ? 'Riktig kasse!' : j == null ? 'For sent!' : 'Feil kasse.'}</strong>${ok ? '' : `Riktig: <b>${ren(s.kat[kat])}</b>. `}${ren(hvorfor || '')}</div>`;
        ko.shift(); etter(ok ? 700 : 2200, () => vis(s));
      };
      app.querySelectorAll('.kj-kasse').forEach(x => x.onclick = () => svar(+x.dataset.k));
      document.onkeydown = e => { const n = +e.key; if (n >= 1 && n <= s.kat.length) svar(n - 1); };
      hver(100, () => { igjen--; bar.style.width = (igjen / (tid * 10) * 100) + '%'; if (igjen <= 0) svar(null); });
    }
    function ferdig() {
      stopp(); document.onkeydown = null;
      const r = rekord(k, 'sorter', null, poeng);
      slutt(k, 'sorter', `<h2>${liv > 0 ? 'Alle bånd er tømt! 📦' : 'Tom for liv'}</h2><p class="kj-stor">${poeng} poeng · ${riktige} riktig sortert</p>
        <p>${r.ny ? (r.gml == null ? 'Første rekord er satt.' : `Ny rekord! Forrige var ${r.gml} poeng.`) : `Rekorden din er ${r.gml} poeng.`}</p>
        ${feil.length ? `<h3>Dette havnet i feil kasse</h3><ul class="kj-liste">${feil.map(f => `<li><b>${ren(f.tekst)}</b> → ${ren(f.kat)}. ${ren(f.hvorfor || '')}</li>`).join('')}</ul>` : ''}`, () => sorter(k, d));
    }
  }

  /* ---------- 5 Rekkefølge-sprint ---------- */
  function rekke(k, d) {
    stopp();
    const oppg = stokk(d.rekke).slice(0, 3);
    let o = 0, straff = 0; const start = Date.now();
    app.innerHTML = `${topp(k, SPILL.rekke.navn)}${hud([['kj-o', ''], ['kj-t', '0 s'], ['kj-s', 'Straff: 0 s']])}<div id="kj-flate"></div>`;
    hver(1000, () => { app.querySelector('#kj-t').textContent = `${Math.round((Date.now() - start) / 1000)} s`; });
    vis();
    function vis() {
      if (o >= oppg.length) return ferdig();
      const s = oppg[o]; const blandet = stokk(s.steg.map((t, i) => ({ t, i }))); let neste = 0;
      app.querySelector('#kj-o').textContent = `Oppgave ${o + 1} av ${oppg.length}`;
      app.querySelector('#kj-flate').innerHTML = `<div class="sp-panel"><h2>${ren(s.tittel)}</h2><p class="sp-small">${ren(s.instr || 'Trykk stegene i riktig rekkefølge.')}</p>
        <ol class="kj-ferdig" id="kj-ferdig"></ol><div class="sp-opts">${blandet.map(x => `<button class="sp-opt" data-i="${x.i}">${ren(x.t)}</button>`).join('')}</div><div id="kj-fb" aria-live="polite"></div></div>`;
      app.querySelectorAll('.sp-opt').forEach(btn => btn.onclick = () => {
        const i = +btn.dataset.i;
        if (i === neste) {
          btn.remove(); app.querySelector('#kj-ferdig').insertAdjacentHTML('beforeend', `<li>${ren(s.steg[i])}</li>`); neste++;
          app.querySelector('#kj-fb').innerHTML = '';
          if (neste === s.steg.length) {
            app.querySelector('#kj-fb').innerHTML = `<div class="sp-fb g"><strong>Riktig rekkefølge!</strong>${ren(s.f || '')}</div><div class="sp-row"><button class="sp-btn" id="kj-n">${o + 1 < oppg.length ? 'Neste oppgave' : 'Se resultatet'}</button></div>`;
            const nb = app.querySelector('#kj-n'); nb.focus(); nb.onclick = () => { o++; vis(); };
          } else { const f = app.querySelector('.sp-opt'); if (f) f.focus(); }
        } else {
          straff += 5; app.querySelector('#kj-s').textContent = `Straff: ${straff} s`;
          btn.classList.add('kj-galt'); etter(500, () => btn.classList.remove('kj-galt'));
          app.querySelector('#kj-fb').innerHTML = '<div class="sp-fb b"><strong>Ikke nå – +5 sekunder.</strong>Hvilket steg kommer først av de som er igjen?</div>';
        }
      });
    }
    function ferdig() {
      stopp();
      const tot = Math.round((Date.now() - start) / 1000) + straff; const r = rekord(k, 'rekke', null, tot, true);
      slutt(k, 'rekke', `<h2>Ferdig! 🔢</h2><p class="kj-stor">${tot} sekunder totalt</p><p>Det er ${straff} straffesekunder med i tiden. ${r.ny ? (r.gml == null ? 'Første rekord er satt.' : `Ny rekord! Forrige var ${r.gml} s.`) : `Rekorden din er ${r.gml} s.`}</p>`, () => rekke(k, d));
    }
  }

  /* ---------- Klassekamp (storskjerm) ---------- */
  function klassekamp(k, K, d) {
    stopp();
    app.innerHTML = `${topp(k, 'Klassekamp')}<h1>🏆 Klassekamp</h1><p class="sp-lead">For læreren på storskjerm. Lagene svarer muntlig, med håndsopprekning eller på ark. Du gir poeng med knappene.</p>
      <div class="sp-panel"><h2>Lag</h2><label class="sp-label" for="kk-lag">Lagnavn, ett per linje (2–6 lag)</label>
      <textarea class="sp-input" id="kk-lag" rows="4">Lag 1\nLag 2\nLag 3</textarea>
      <h2 style="margin-top:18px">Runder</h2>
      <label class="sp-label" for="kk-ant">Antall spørsmål</label><select class="sp-input" id="kk-ant"><option>10</option><option selected>15</option><option>20</option><option>30</option></select>
      <label class="sp-label" for="kk-niva">Nivå</label><select class="sp-input" id="kk-niva"><option value="0">Alle nivåer</option><option value="1">Nybegynner</option><option value="2">Trygg</option><option value="3">Ekspert</option></select>
      <label class="sp-label" for="kk-tid">Tid per spørsmål</label><select class="sp-input" id="kk-tid"><option value="20">20 sekunder</option><option value="30" selected>30 sekunder</option><option value="45">45 sekunder</option><option value="0">Ingen klokke</option></select>
      <label class="kj-sjekk"><input type="checkbox" id="kk-begrep" checked> Ta med «Forklar begrepet»-runder (hvert fjerde spørsmål)</label>
      <div class="sp-row"><button class="sp-btn" id="kk-start">Start klassekampen</button></div></div>`;
    app.querySelector('#kk-start').onclick = () => {
      const lag = app.querySelector('#kk-lag').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 6);
      if (lag.length < 2) { app.querySelector('#kk-lag').focus(); return; }
      const ant = +app.querySelector('#kk-ant').value, niva = +app.querySelector('#kk-niva').value, tid = +app.querySelector('#kk-tid').value, medBegrep = app.querySelector('#kk-begrep').checked && d.begrep.length >= 4;
      const sp = stokk(d.sp.filter(q => !niva || q.n === niva || q.n === 0)), bg = stokk(d.begrep);
      const runder = []; let si = 0, bi = 0;
      for (let i = 0; i < ant; i++) runder.push(medBegrep && i % 4 === 3 && bi < bg.length ? { b: bg[bi++] } : { q: sp[si++ % sp.length] });
      spill(lag.map(n => ({ n, p: 0 })), runder, tid);
    };
    function spill(lag, runder, tid) {
      let i = 0;
      document.body.classList.add('kj-tavle');
      vis();
      function tavle() { return `<div class="kk-tavle">${lag.map((l, j) => `<div class="kk-lag"><span>${esc(l.n)}</span><b>${l.p}</b><button class="sp-btn ghost kk-pluss" data-j="${j}" aria-label="Gi ${esc(l.n)} ett poeng">+1</button><button class="sp-btn ghost kk-minus" data-j="${j}" aria-label="Trekk ett poeng fra ${esc(l.n)}">−1</button></div>`).join('')}</div>`; }
      function koble() {
        app.querySelectorAll('.kk-pluss').forEach(b => b.onclick = () => { lag[+b.dataset.j].p++; oppdater(); });
        app.querySelectorAll('.kk-minus').forEach(b => b.onclick = () => { lag[+b.dataset.j].p = Math.max(0, lag[+b.dataset.j].p - 1); oppdater(); });
      }
      function oppdater() { app.querySelector('#kk-t').outerHTML = `<div id="kk-t">${tavle()}</div>`; koble(); }
      function vis() {
        stopp();
        if (i >= runder.length) return ferdig();
        const r = runder[i]; let igjen = tid;
        const innhold = r.q
          ? `<p class="kk-q">${ren(r.q.q)}</p><ol class="kk-alt" type="A">${(r.q.tf ? [0, 1] : stokk(r.q.a.map((_, x) => x))).map(x => `<li data-x="${x}">${ren(r.q.a[x])}</li>`).join('')}</ol>`
          : `<p class="sp-small">Forklar begrepet med egne ord</p><p class="kk-q kk-begrep">${ren(r.b.o)}</p>`;
        app.innerHTML = `${topp(k, 'Klassekamp')}<div class="kk-hode"><span>${r.q ? 'Spørsmål' : 'Forklar begrepet'} ${i + 1} av ${runder.length}</span>${tid ? `<span id="kk-klokke" class="kk-klokke">${tid}</span>` : ''}<button class="sp-btn ghost" id="kk-full">Fullskjerm</button></div>
          <div id="kk-t">${tavle()}</div>
          <div class="sp-panel kk-flate">${innhold}<div id="kk-svar" aria-live="polite"></div>
          <div class="sp-row"><button class="sp-btn" id="kk-vis">Vis svaret</button><button class="sp-btn ghost" id="kk-neste">Neste →</button></div></div>`;
        koble();
        app.querySelector('#kk-full').onclick = () => { const f = document.documentElement; if (!document.fullscreenElement && f.requestFullscreen) f.requestFullscreen(); else if (document.exitFullscreen) document.exitFullscreen(); };
        const visSvar = () => {
          stopp();
          if (r.q) {
            app.querySelectorAll('.kk-alt li').forEach(li => li.classList.toggle('kj-rett', +li.dataset.x === r.q.r));
            app.querySelector('#kk-svar').innerHTML = `<div class="sp-fb g"><strong>Riktig svar: ${ren(r.q.a[r.q.r])}</strong>${ren(r.q.f || '')}</div>`;
          } else app.querySelector('#kk-svar').innerHTML = `<div class="sp-fb g"><strong>Forslag til forklaring</strong>${ren(r.b.f)}</div>`;
        };
        app.querySelector('#kk-vis').onclick = visSvar;
        app.querySelector('#kk-neste').onclick = () => { i++; vis(); };
        if (tid) hver(1000, () => { igjen--; const kl = app.querySelector('#kk-klokke'); if (kl) { kl.textContent = igjen; kl.classList.toggle('lav', igjen <= 5); } if (igjen <= 0) visSvar(); });
      }
      function ferdig() {
        stopp(); document.body.classList.remove('kj-tavle');
        const rang = lag.slice().sort((a, b) => b.p - a.p);
        slutt(k, null, `<h2>Resultat 🏆</h2><ol class="kk-res">${rang.map((l, j) => `<li><span>${j === 0 ? '🥇' : j === 1 ? '🥈' : j === 2 ? '🥉' : ''} ${esc(l.n)}</span><b>${l.p} poeng</b></li>`).join('')}</ol>`, () => klassekamp(k, K, d));
      }
    }
  }

  /* ---------- Start ---------- */
  const kid = qs.get('k'), g = qs.get('g');
  const k = KAP.find(x => x.id === kid);
  if (!k) return oversikt();
  app.innerHTML = '<p class="sp-small">Laster kapitlet …</p>';
  lastKapittel(k).then(K => {
    const d = hent(K);
    document.title = `${g && SPILL[g] ? SPILL[g].navn : g === 'klassekamp' ? 'Klassekamp' : 'Spill'} – ${K.kortTittel || K.tittel} – TLLfluenseren`;
    if (g && kanSpille(d, g)) {
      if (g === 'memory') return memory(k, d);
      if (g === 'jakt') return jakt(k, d);
      if (g === 'lyn') return lyn(k, d);
      if (g === 'sorter') return sorter(k, d);
      if (g === 'rekke') return rekke(k, d);
      if (g === 'klassekamp') return klassekamp(k, K, d);
    }
    kapittelside(k, K, d);
  }).catch(() => { app.innerHTML = '<p class="sp-notice">Fant ikke kapitlet. <a href="./">Til alle spill</a></p>'; });
})();
