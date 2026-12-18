/* Quizmotor for kapittelquiz og repetisjonsquiz (/spill/quiz/kapittel/?k=kap5 eller ?k=kap1,kap2,bl-kap3).
   Henter quiz- og sant/usant-spørsmål fra kapitlenes data.js (øvelsesbanker tas ikke med).
   To moduser: «Alene» (poeng med tidsbonus og kontrollkode) og «Hele klassen» (lag på storskjerm).
   Ingenting sendes ut av nettleseren. */
(function () {
  'use strict';
  const Q = window.QUIZ;
  const app = document.getElementById('qz-app');
  const SOLO_TID = 20, LAG_TID = 30;
  const NIVA = { 0: 'Alle nivåer', 1: 'Nybegynner', 2: 'Trygg', 3: 'Ekspert' };
  const redusert = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ren = s => esc(String(s == null ? '' : s).replace(/<[^>]*>/g, ''));
  const bland = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const h = s => { let x = 5381; for (const c of s) x = ((x * 33) ^ c.codePointAt(0)) >>> 0; return x.toString(36); };
  const kontrollkode = (navn, quizId, poeng, rette) => h((navn || '').trim().toLowerCase() + '|' + quizId + '|' + poeng + '|' + rette + '|tllquiz').slice(-4).toUpperCase();
  const lagre = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* privat modus */ } };
  const hent = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const BOKST = ['A', 'B', 'C', 'D', 'E', 'F'];

  /* ---------- Hent kapitlene ---------- */
  const valgte = (new URLSearchParams(location.search).get('k') || '').split(',').map(s => s.trim())
    .map(id => Q.KAP.find(k => k.id === id)).filter(Boolean).filter((k, i, a) => a.indexOf(k) === i);
  const flere = valgte.length > 1;

  function lastKapittel(k) {
    return new Promise((ok, feil) => {
      window.TLL = { registrer(K) { ok(K); } };
      const s = document.createElement('script');
      s.src = k.sti + 'data.js?v=quiz';
      s.onerror = () => feil(new Error('Fant ikke ' + k.id));
      document.head.appendChild(s);
    });
  }
  async function hentAlle() {
    const sp = [], kat = [];
    for (const k of valgte) {
      const K = await lastKapittel(k);
      if (flere) kat.push({ id: k.id, navn: `Kap ${k.nr} · ${k.navn}`, fag: k.fag });
      K.temaer.forEach(t => {
        if (t.ovelsesbank) return;
        const katId = flere ? k.id : t.lok;
        const katNavn = flere ? `${k.fag === 'BL' ? 'BL ' : ''}Kap ${k.nr} · ${k.navn}` : `${t.lok} · ${t.tittel}`;
        if (!flere) kat.push({ id: t.lok, navn: `${t.lok} · ${t.tittel}` });
        (t.aktiviteter || []).forEach(a => {
          const n = a.nivaa || 0;
          if (a.type === 'quiz') a.sp.forEach(q => sp.push({ q: q.q, o: q.a, r: q.r, f: q.f, n, kat: katId, katNavn }));
          if (a.type === 'tf') a.ps.forEach(([p, v, f]) => sp.push({ q: p, o: ['Sant', 'Usant'], r: v ? 0 : 1, f, n, kat: katId, katNavn, tf: true }));
        });
      });
    }
    return { sp, kat };
  }

  /* ---------- Tidtaker ---------- */
  let timer = null;
  const stopp = () => { if (timer) { clearInterval(timer); timer = null; } };
  function nedtelling(sek, el, ferdig) {
    stopp();
    const slutt = Date.now() + sek * 1000;
    const tikk = () => {
      const igjen = Math.max(0, (slutt - Date.now()) / 1000);
      if (el) {
        el.querySelector('.qz-tid-tall').textContent = Math.ceil(igjen);
        el.querySelector('.qz-tid-fyll').style.width = (igjen / sek * 100) + '%';
        el.classList.toggle('lite', igjen <= 5);
      }
      if (igjen <= 0) { stopp(); ferdig(); }
    };
    tikk(); timer = setInterval(tikk, 200);
    return () => Math.max(0, (slutt - Date.now()) / 1000);
  }
  const tidHtml = sek => `<div class="qz-tid" role="timer" aria-label="Tid igjen"><span class="qz-tid-tall">${sek}</span><div class="qz-tid-bar"><div class="qz-tid-fyll"></div></div></div>`;
  function vis(html, fokus) { app.innerHTML = html; if (fokus === false) return; const f = app.querySelector(fokus || 'h2'); if (f) { f.setAttribute('tabindex', '-1'); f.focus(); } }

  /* Stokker svaralternativene, men beholder riktig svar (tf beholder Sant/Usant-rekkefølgen). */
  function klargjor(q) {
    const idx = q.tf ? q.o.map((_, i) => i) : bland(q.o.map((_, i) => i));
    return Object.assign({}, q, { o: idx.map(i => q.o[i]), r: idx.indexOf(q.r) });
  }
  const spmTekst = q => `${q.tf ? '<span class="qz-spm-tf">Sant eller usant?</span>' : ''}${ren(q.q)}`;

  /* ---------- Oppsett ---------- */
  let DATA = null;
  const tittel = () => flere ? `Repetisjonsquiz: ${valgte.length} kapitler` : `Kap ${valgte[0].nr}: ${valgte[0].navn}`;
  const topp = () => `<div class="qz-kaptopp"><div><div class="kicker">${flere ? 'Repetisjonsquiz' : esc(valgte[0].fagNavn)}</div><h1>${esc(tittel())}</h1></div>${flere ? '' : `<a href="${valgte[0].sti}">Til kapitlet →</a>`}</div>`;

  function velgModus() {
    stopp(); document.body.classList.remove('qz-storskjerm');
    vis(`${topp()}<p class="qz-antall">${DATA.sp.length} spørsmål i banken · ${DATA.kat.length} ${flere ? 'kapitler' : 'temaer'}</p>
      <div class="qz-valg">
      <button class="qz-modus" data-m="solo"><span class="qz-ikon" aria-hidden="true">🧑‍💻</span><h2>Alene</h2><p>Svar på din egen PC eller mobil. Raske, riktige svar gir mest poeng. Til slutt får du poengsum og kontrollkode som du viser læreren.</p><span class="go">Velg innstillinger →</span></button>
      <button class="qz-modus" data-m="lag"><span class="qz-ikon" aria-hidden="true">📺</span><h2>Hele klassen på storskjerm</h2><p>Læreren viser spørsmålene på tavla. Lagene skriver svaret (A–D) på ark eller minitavle, og læreren gir poeng etter hvert spørsmål.</p><span class="go">Velg innstillinger →</span></button>
      </div>`, false);
    app.querySelectorAll('.qz-modus').forEach(b => b.addEventListener('click', () => innstillinger(b.dataset.m)));
  }

  function innstillinger(modus) {
    const solo = modus === 'solo';
    const lagret = hent('tllquiz-lag');
    vis(`${topp()}<section class="qz-kort"><h2>${solo ? 'Alene' : 'Hele klassen på storskjerm'}: innstillinger</h2>
      <div class="qz-innst">
        <div><label for="qz-antall">Antall spørsmål</label><select id="qz-antall">${[10, 15, 20, 30].map(n => `<option value="${n}"${n === 15 ? ' selected' : ''}>${n}</option>`).join('')}</select></div>
        <div><label for="qz-niva">Nivå</label><select id="qz-niva">${[0, 1, 2, 3].map(n => `<option value="${n}">${NIVA[n]}</option>`).join('')}</select></div>
      </div>
      <fieldset class="qz-temaer"><legend>${flere ? 'Kapitler' : 'Temaer'} (kategorier)</legend>
        ${DATA.kat.map(k => `<label><input type="checkbox" value="${esc(k.id)}" checked> ${esc(k.navn)}</label>`).join('')}
      </fieldset>
      ${solo
        ? `<label for="qz-navn">Fornavn eller kallenavn (vises bare på din skjerm)</label><input id="qz-navn" maxlength="30" autocomplete="off" value="${esc(hent('tllquiz-navn'))}">`
        : `<label for="qz-lagnavn">Lagnavn – ett per linje (2–8 lag)</label><textarea id="qz-lagnavn" rows="5">${esc(lagret || 'Lag 1\nLag 2\nLag 3\nLag 4')}</textarea>
           <label class="qz-av"><input type="checkbox" id="qz-utentid"> Spill uten nedtelling</label>`}
      <p class="qz-antall" id="qz-tilgjengelig" aria-live="polite"></p>
      <div class="qz-knapper"><button class="btn primary" id="qz-go">Start quizen</button><button class="btn" id="qz-tilbake">Tilbake</button></div>
      <p class="qz-melding" aria-live="polite"></p></section>`, 'h2');
    const utvalg = () => {
      const n = +app.querySelector('#qz-niva').value;
      const kat = [...app.querySelectorAll('.qz-temaer input:checked')].map(c => c.value);
      return DATA.sp.filter(q => kat.includes(q.kat) && (!n || q.n === n || q.n === 0));
    };
    const oppdater = () => { app.querySelector('#qz-tilgjengelig').textContent = `${utvalg().length} spørsmål passer med valgene.`; };
    app.querySelectorAll('select, .qz-temaer input').forEach(e => e.addEventListener('change', oppdater)); oppdater();
    app.querySelector('#qz-tilbake').addEventListener('click', velgModus);
    app.querySelector('#qz-go').addEventListener('click', () => {
      const pool = utvalg(), melding = app.querySelector('.qz-melding');
      if (pool.length < 5) { melding.textContent = 'For få spørsmål – velg flere temaer eller «Alle nivåer».'; return; }
      const antall = Math.min(+app.querySelector('#qz-antall').value, pool.length);
      const niva = +app.querySelector('#qz-niva').value;
      const quizId = `${valgte.map(k => k.id).join('+')}-${antall}-${['alle', 'n1', 'n2', 'n3'][niva]}`;
      const spm = bland(pool).slice(0, antall).map(klargjor);
      if (solo) {
        const navn = app.querySelector('#qz-navn').value.trim() || 'Ukjent';
        lagre('tllquiz-navn', navn); soloSpill(navn, spm, quizId);
      } else {
        const lag = app.querySelector('#qz-lagnavn').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 8);
        if (lag.length < 2) { melding.textContent = 'Skriv inn minst to lag.'; return; }
        lagre('tllquiz-lag', lag.join('\n'));
        lagSpill(lag.map(n => ({ navn: n, poeng: 0 })), spm, !app.querySelector('#qz-utentid').checked);
      }
    });
  }

  /* ---------- Alene ---------- */
  function soloSpill(navn, sp, quizId) {
    const st = { i: 0, poeng: 0, rette: 0, svar: [] };
    const neste = () => {
      if (st.i >= sp.length) return soloSlutt(navn, sp, st, quizId);
      const q = sp[st.i];
      vis(`<section class="qz-kort qz-spm">
        <div class="qz-topp"><span class="qz-kat">${esc(q.katNavn)}</span><span>Spørsmål ${st.i + 1} av ${sp.length}</span><span class="qz-poeng">${st.poeng} poeng</span></div>
        ${tidHtml(SOLO_TID)}<h2>${spmTekst(q)}</h2>
        <div class="qz-alt">${q.o.map((t, j) => `<button class="qz-svar" data-j="${j}"><b>${BOKST[j]}</b> ${ren(t)}</button>`).join('')}</div>
        <div class="qz-tilbakemelding" aria-live="polite"></div></section>`);
      let besvart = false;
      const igjen = nedtelling(SOLO_TID, app.querySelector('.qz-tid'), () => svar(null));
      function svar(j) {
        if (besvart) return; besvart = true; stopp();
        const ok = j === q.r;
        const p = ok ? 100 + Math.round(50 * igjen() / SOLO_TID) : 0;
        st.poeng += p; if (ok) st.rette++;
        st.svar.push({ q, valgt: j, ok });
        app.querySelectorAll('.qz-svar').forEach((b, x) => { b.disabled = true; if (x === q.r) b.classList.add('rett'); else if (x === j) b.classList.add('feil'); });
        app.querySelector('.qz-poeng').textContent = st.poeng + ' poeng';
        const tm = app.querySelector('.qz-tilbakemelding');
        tm.innerHTML = `<p class="qz-dom ${ok ? 'ok' : 'nei'}">${ok ? `Riktig! +${p} poeng` : (j === null ? 'Tiden er ute!' : 'Feil svar.')}</p>
          ${q.f ? `<p>${ren(q.f)}</p>` : ''}<button class="btn primary" id="qz-neste">${st.i + 1 < sp.length ? 'Neste spørsmål' : 'Se resultatet'}</button>`;
        const nb = tm.querySelector('#qz-neste'); nb.focus();
        nb.addEventListener('click', () => { st.i++; neste(); });
      }
      app.querySelectorAll('.qz-svar').forEach(b => b.addEventListener('click', () => svar(+b.dataset.j)));
    };
    neste();
  }

  function soloSlutt(navn, sp, st, quizId) {
    const kode = kontrollkode(navn, quizId, st.poeng, st.rette);
    const andel = st.rette / sp.length;
    const omtale = andel >= 0.9 ? 'Ekspert! 🌟' : andel >= 0.7 ? 'Sterkt levert! 💪' : andel >= 0.5 ? 'Godt jobbet! 👍' : 'Bra forsøk – prøv igjen!';
    const katSum = {};
    st.svar.forEach(s => { const k = katSum[s.q.katNavn] || (katSum[s.q.katNavn] = [0, 0]); k[1]++; if (s.ok) k[0]++; });
    const bom = st.svar.filter(s => !s.ok);
    vis(`<section class="qz-kort qz-resultat"><h2>${omtale}</h2>
      <div class="qz-bevis">
        <div><span>Navn</span><b>${esc(navn)}</b></div>
        <div><span>Poeng</span><b class="stor">${st.poeng}</b></div>
        <div><span>Riktige</span><b>${st.rette} av ${sp.length}</b></div>
        <div><span>Kontrollkode</span><b class="kode">${kode}</b></div>
      </div>
      <p class="qz-hint">Quiz: <b>${esc(quizId)}</b>. Ta skjermbilde av boksen og vis læreren, eller lever den i Teams.</p>
      <h3>Slik gikk det per ${flere ? 'kapittel' : 'tema'}</h3>
      <ul>${Object.entries(katSum).map(([k, [r, n]]) => `<li>${esc(k)}: <b>${r} av ${n}</b></li>`).join('')}</ul>
      ${bom.length ? `<details><summary>Se de ${bom.length} du bommet på</summary><ol>${bom.map(s => `<li><b>${ren(s.q.q)}</b><br>Riktig: ${ren(s.q.o[s.q.r])}${s.valgt !== null ? ` · Du svarte: ${ren(s.q.o[s.valgt])}` : ' · Tiden gikk ut'}</li>`).join('')}</ol></details>` : '<p>Alt riktig – imponerende!</p>'}
      <div class="qz-knapper"><button class="btn primary" id="qz-igjen">Ny runde</button>${flere ? '' : `<a class="btn" href="${valgte[0].sti}">Til kapitlet</a>`}<a class="btn" href="/spill/quiz/">Flere quizer</a></div></section>`);
    app.querySelector('#qz-igjen').addEventListener('click', () => innstillinger('solo'));
  }

  /* ---------- Hele klassen ---------- */
  const tavle = lag => `<aside class="qz-tavle" aria-label="Poengtavle"><h3>Poengtavle</h3><ol>${lag.slice().sort((a, b) => b.poeng - a.poeng).map(l => `<li><span>${esc(l.navn)}</span><b>${l.poeng}</b></li>`).join('')}</ol></aside>`;

  function lagSpill(lag, sp, medTid) {
    document.body.classList.add('qz-storskjerm');
    let i = 0;
    const neste = () => {
      if (i >= sp.length) return lagSlutt(lag);
      const q = sp[i];
      const dobbel = sp.length >= 8 && i >= sp.length - 3;
      vis(`<div class="qz-scene"><section class="qz-kort qz-spm">
        <div class="qz-topp"><span class="qz-kat">${esc(q.katNavn)}</span><span>Spørsmål ${i + 1} av ${sp.length}${dobbel ? ' · <b class="qz-dobbel">DOBBEL POENG</b>' : ''}</span></div>
        ${medTid ? tidHtml(LAG_TID) : ''}<h2>${spmTekst(q)}</h2>
        <div class="qz-alt">${q.o.map((t, j) => `<div class="qz-svar"><b>${BOKST[j]}</b> ${ren(t)}</div>`).join('')}</div>
        <div class="qz-tilbakemelding" aria-live="polite"><button class="btn primary" id="qz-vis">Vis riktig svar</button></div>
      </section>${tavle(lag)}</div>`);
      app.querySelector('#qz-vis').addEventListener('click', () => {
        stopp();
        app.querySelectorAll('.qz-svar').forEach((b, x) => b.classList.add(x === q.r ? 'rett' : 'dempet'));
        const tm = app.querySelector('.qz-tilbakemelding');
        tm.innerHTML = `${q.f ? `<p>${ren(q.f)}</p>` : ''}
          <fieldset class="qz-hvem"><legend>Hvilke lag svarte riktig? (${dobbel ? '2 poeng' : '1 poeng'})</legend>
          ${lag.map((l, n) => `<label><input type="checkbox" value="${n}"> ${esc(l.navn)}</label>`).join('')}</fieldset>
          <button class="btn primary" id="qz-gi">${i + 1 < sp.length ? 'Gi poeng og gå videre' : 'Gi poeng og se vinneren'}</button>`;
        const lg = tm.querySelector('legend'); lg.setAttribute('tabindex', '-1'); lg.focus();
        tm.querySelector('#qz-gi').addEventListener('click', () => {
          tm.querySelectorAll('input:checked').forEach(c => { lag[+c.value].poeng += dobbel ? 2 : 1; });
          i++; neste();
        });
      });
      if (medTid) nedtelling(LAG_TID, app.querySelector('.qz-tid'), () => {});
    };
    neste();
  }

  function lagSlutt(lag) {
    const s = lag.slice().sort((a, b) => b.poeng - a.poeng);
    const vinnere = s.filter(l => l.poeng === s[0].poeng).map(l => esc(l.navn)).join(' og ');
    const plass = [s[1], s[0], s[2]];
    vis(`<section class="qz-kort qz-resultat"><h2>🏆 ${vinnere} vant!</h2>
      <div class="qz-pall" aria-hidden="true">${plass.map((l, n) => l ? `<div class="qz-pall-${['to', 'en', 'tre'][n]}"><span>${esc(l.navn)}</span><b>${l.poeng}</b><div>${['2', '1', '3'][n]}</div></div>` : '<div></div>').join('')}</div>
      <ol class="qz-endelig">${s.map(l => `<li><span>${esc(l.navn)}</span><b>${l.poeng} poeng</b></li>`).join('')}</ol>
      <div class="qz-knapper"><button class="btn primary" id="qz-igjen">Ny runde</button>${flere ? '' : `<a class="btn" href="${valgte[0].sti}">Til kapitlet</a>`}<a class="btn" href="/spill/quiz/">Flere quizer</a></div></section>`);
    app.querySelector('#qz-igjen').addEventListener('click', () => { document.body.classList.remove('qz-storskjerm'); innstillinger('lag'); });
  }

  /* ---------- Start ---------- */
  if (!valgte.length) {
    app.innerHTML = '<section class="qz-kort"><h2>Velg en quiz</h2><p>Fant ikke kapitlet. Gå til <a href="/spill/quiz/">Quiz-oversikten</a> og velg et kapittel.</p></section>';
    return;
  }
  document.title = tittel() + ' – Quiz – TLLfluenseren';
  app.innerHTML = `${topp()}<p class="qz-antall">Henter spørsmål …</p>`;
  hentAlle().then(d => { DATA = d; velgModus(); })
    .catch(() => { app.innerHTML = `${topp()}<section class="qz-kort"><h2>Noe gikk galt</h2><p>Klarte ikke å hente spørsmålene. Last siden på nytt.</p></section>`; });
  if (redusert) document.documentElement.classList.add('qz-rolig');
})();
