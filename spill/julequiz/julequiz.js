/* Julequiz 2026 – to moduser:
   1) Spill alene: eleven svarer på egen PC/mobil, poeng med tidsbonus, kontrollkode til slutt.
   2) Lagkonkurranse: læreren viser spørsmålene på storskjerm og deler ut poeng til lagene.
   Ingenting sendes ut av nettleseren. */
(function () {
  'use strict';
  const ALLE = window.JULEQUIZ || [];
  const SOLO_TID = 20;          // sekunder per spørsmål når man spiller alene
  const LAG_TID = 30;           // sekunder per spørsmål på storskjerm
  const KAT = { fag: '🚛 Fag', jul: '🎄 Jul', nyheter: '📰 Årets nyheter', div: '🎲 Litt av hvert' };
  const BOKST = ['A', 'B', 'C', 'D'];
  const app = document.getElementById('jq-app');
  const redusert = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const h = s => { let x = 5381; for (const c of s) x = ((x * 33) ^ c.codePointAt(0)) >>> 0; return x.toString(36); };
  const riktig = (sp, tekst) => h(sp.id + '|' + tekst) === sp.s;
  const fasitTekst = sp => sp.o.find(t => riktig(sp, t));
  const forklaring = sp => { try { return new TextDecoder().decode(Uint8Array.from(atob(sp.f), c => c.charCodeAt(0))); } catch (e) { return ''; } };
  const bland = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kontrollkode = (navn, poeng, rette) => h((navn || '').trim().toLowerCase() + '|' + poeng + '|' + rette + '|jul26').slice(-4).toUpperCase();
  const lagre = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignorer */ } };
  const hent = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };

  let timer = null;
  const stopp = () => { if (timer) { clearInterval(timer); timer = null; } };
  function nedtelling(sek, el, ferdig) {
    stopp();
    const slutt = Date.now() + sek * 1000;
    const tikk = () => {
      const igjen = Math.max(0, (slutt - Date.now()) / 1000);
      if (el) {
        el.querySelector('.jq-tid-tall').textContent = Math.ceil(igjen);
        el.querySelector('.jq-tid-fyll').style.width = (igjen / sek * 100) + '%';
        el.classList.toggle('lite', igjen <= 5);
      }
      if (igjen <= 0) { stopp(); ferdig(); }
    };
    tikk(); timer = setInterval(tikk, 200);
    return () => Math.max(0, (slutt - Date.now()) / 1000);
  }
  const tidHtml = sek => `<div class="jq-tid" role="timer" aria-label="Tid igjen"><span class="jq-tid-tall">${sek}</span><div class="jq-tid-bar"><div class="jq-tid-fyll"></div></div></div>`;
  function vis(html, fokus) { app.innerHTML = html; if (fokus === false) return; const f = app.querySelector(fokus || 'h2'); if (f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: false }); } }

  /* ---------- Startvalg ---------- */
  function start() {
    stopp();
    vis(`<div class="jq-valg">
      <button class="jq-modus" data-m="solo"><span class="jq-ikon" aria-hidden="true">🧑‍💻</span><h2>Spill alene</h2><p>Svar på din egen PC eller mobil. Raske, riktige svar gir mest poeng. Til slutt får du poengsum og kontrollkode som du viser læreren.</p><span class="go">Start →</span></button>
      <button class="jq-modus" data-m="lag"><span class="jq-ikon" aria-hidden="true">📺</span><h2>Lagkonkurranse på storskjerm</h2><p>Læreren viser spørsmålene på tavla. Lagene skriver svaret (A–D) på ark eller tavle, og læreren gir poeng etter hvert spørsmål.</p><span class="go">Sett opp lagene →</span></button>
    </div>`, false);
    app.querySelectorAll('.jq-modus').forEach(b => b.addEventListener('click', () => b.dataset.m === 'solo' ? soloOppsett() : lagOppsett()));
  }

  /* ---------- Spill alene ---------- */
  function soloOppsett() {
    vis(`<section class="jq-kort"><h2>Spill alene</h2>
      <p>${ALLE.length} spørsmål · ${SOLO_TID} sekunder per spørsmål. Riktig svar gir 100 poeng + opptil 50 i tidsbonus.</p>
      <label for="jq-navn">Fornavn eller kallenavn (vises bare på din skjerm)</label>
      <input id="jq-navn" maxlength="30" autocomplete="off" value="${esc(hent('julequiz-navn'))}">
      <div class="jq-knapper"><button class="btn primary" id="jq-go">Start quizen</button><button class="btn" id="jq-tilbake">Tilbake</button></div></section>`, '#jq-navn');
    const go = () => { const n = app.querySelector('#jq-navn').value.trim() || 'Ukjent'; lagre('julequiz-navn', n); soloSpill(n); };
    app.querySelector('#jq-go').addEventListener('click', go);
    app.querySelector('#jq-navn').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    app.querySelector('#jq-tilbake').addEventListener('click', start);
  }

  function soloSpill(navn) {
    const sp = bland(ALLE);
    const st = { i: 0, poeng: 0, rette: 0, svar: [] };
    const neste = () => {
      if (st.i >= sp.length) return soloSlutt(navn, sp, st);
      const q = sp[st.i];
      vis(`<section class="jq-kort jq-spm">
        <div class="jq-topp"><span class="jq-kat">${KAT[q.k] || ''}</span><span>Spørsmål ${st.i + 1} av ${sp.length}</span><span class="jq-poeng">${st.poeng} poeng</span></div>
        ${tidHtml(SOLO_TID)}
        <h2>${esc(q.q)}</h2>
        <div class="jq-alt">${q.o.map((t, j) => `<button class="jq-svar" data-t="${esc(t)}"><b>${BOKST[j]}</b> ${esc(t)}</button>`).join('')}</div>
        <div class="jq-tilbakemelding" aria-live="polite"></div></section>`);
      let besvart = false;
      const igjen = nedtelling(SOLO_TID, app.querySelector('.jq-tid'), () => svar(null));
      function svar(tekst) {
        if (besvart) return; besvart = true; stopp();
        const ok = tekst !== null && riktig(q, tekst);
        const p = ok ? 100 + Math.round(50 * igjen() / SOLO_TID) : 0;
        st.poeng += p; if (ok) st.rette++;
        st.svar.push({ q, valgt: tekst, ok });
        app.querySelectorAll('.jq-svar').forEach(b => {
          b.disabled = true;
          if (riktig(q, b.dataset.t)) b.classList.add('rett');
          else if (b.dataset.t === tekst) b.classList.add('feil');
        });
        app.querySelector('.jq-poeng').textContent = st.poeng + ' poeng';
        const tm = app.querySelector('.jq-tilbakemelding');
        tm.innerHTML = `<p class="jq-dom ${ok ? 'ok' : 'nei'}">${ok ? `Riktig! +${p} poeng` : (tekst === null ? 'Tiden er ute!' : 'Feil svar.')}</p>
          <p>${esc(forklaring(q))}</p><button class="btn primary" id="jq-neste">${st.i + 1 < sp.length ? 'Neste spørsmål' : 'Se resultatet'}</button>`;
        const nb = tm.querySelector('#jq-neste'); nb.focus();
        nb.addEventListener('click', () => { st.i++; neste(); });
      }
      app.querySelectorAll('.jq-svar').forEach(b => b.addEventListener('click', () => svar(b.dataset.t)));
    };
    neste();
  }

  function soloSlutt(navn, sp, st) {
    const kode = kontrollkode(navn, st.poeng, st.rette);
    const perKat = Object.keys(KAT).map(k => { const a = st.svar.filter(s => s.q.k === k); return `<li>${KAT[k]}: <b>${a.filter(s => s.ok).length} av ${a.length}</b></li>`; }).join('');
    const bom = st.svar.filter(s => !s.ok);
    const omtale = st.rette >= 20 ? 'Julestjerne! 🌟' : st.rette >= 15 ? 'Sterkt levert! 🎁' : st.rette >= 10 ? 'Godt jobbet! 🎄' : 'God jul – prøv igjen! ⛄';
    vis(`<section class="jq-kort jq-resultat">
      <h2>${omtale}</h2>
      <div class="jq-bevis">
        <div><span>Navn</span><b>${esc(navn)}</b></div>
        <div><span>Poeng</span><b class="stor">${st.poeng}</b></div>
        <div><span>Riktige</span><b>${st.rette} av ${sp.length}</b></div>
        <div><span>Kontrollkode</span><b class="kode">${kode}</b></div>
      </div>
      <p class="jq-hint">Ta skjermbilde av denne boksen og vis læreren, eller lever den i Teams. Kontrollkoden viser at navn og poeng ikke er endret.</p>
      <ul class="jq-kat-liste">${perKat}</ul>
      ${bom.length ? `<details><summary>Se de ${bom.length} du bommet på</summary><ol>${bom.map(s => `<li><b>${esc(s.q.q)}</b><br>Riktig: ${esc(fasitTekst(s.q))}${s.valgt ? ` · Du svarte: ${esc(s.valgt)}` : ' · Tiden gikk ut'}</li>`).join('')}</ol></details>` : '<p>Alt riktig – imponerende!</p>'}
      <div class="jq-knapper"><button class="btn primary" id="jq-igjen">Spill igjen</button><button class="btn" id="jq-meny">Til startsiden</button></div></section>`);
    app.querySelector('#jq-igjen').addEventListener('click', () => soloSpill(navn));
    app.querySelector('#jq-meny').addEventListener('click', start);
  }

  /* ---------- Lagkonkurranse ---------- */
  function lagOppsett() {
    const lagret = hent('julequiz-lag');
    const navn = lagret ? lagret.split('\n') : ['Nisse-laget', 'Reinsdyrene', 'Pepperkakene', 'Snømennene'];
    vis(`<section class="jq-kort"><h2>Sett opp lagene</h2>
      <p>Skriv ett lagnavn per linje (2–8 lag). ${ALLE.length} spørsmål · ${LAG_TID} sekunder per spørsmål. Hvert riktig svar gir lagene 1 poeng – de tre siste spørsmålene gir dobbel poeng.</p>
      <label for="jq-lagnavn">Lagnavn</label>
      <textarea id="jq-lagnavn" rows="6">${esc(navn.join('\n'))}</textarea>
      <label class="jq-av"><input type="checkbox" id="jq-utentid"> Spill uten nedtelling</label>
      <div class="jq-knapper"><button class="btn primary" id="jq-go">Start lagkonkurransen</button><button class="btn" id="jq-tilbake">Tilbake</button></div>
      <p class="jq-feil-melding" aria-live="polite"></p></section>`, '#jq-lagnavn');
    app.querySelector('#jq-tilbake').addEventListener('click', start);
    app.querySelector('#jq-go').addEventListener('click', () => {
      const lag = app.querySelector('#jq-lagnavn').value.split('\n').map(s => s.trim()).filter(Boolean).slice(0, 8);
      if (lag.length < 2) { app.querySelector('.jq-feil-melding').textContent = 'Skriv inn minst to lag.'; return; }
      lagre('julequiz-lag', lag.join('\n'));
      lagSpill(lag.map(n => ({ navn: n, poeng: 0 })), !app.querySelector('#jq-utentid').checked);
    });
  }

  const tavle = lag => `<aside class="jq-tavle" aria-label="Poengtavle"><h3>Poengtavle</h3><ol>${lag.slice().sort((a, b) => b.poeng - a.poeng).map(l => `<li><span>${esc(l.navn)}</span><b>${l.poeng}</b></li>`).join('')}</ol></aside>`;

  function lagSpill(lag, medTid) {
    lag.medTid = medTid;
    document.body.classList.add('jq-storskjerm');
    const sp = bland(ALLE);
    let i = 0;
    const neste = () => {
      if (i >= sp.length) return lagSlutt(lag);
      const q = sp[i];
      const dobbel = i >= sp.length - 3;
      vis(`<div class="jq-scene"><section class="jq-kort jq-spm">
        <div class="jq-topp"><span class="jq-kat">${KAT[q.k] || ''}</span><span>Spørsmål ${i + 1} av ${sp.length}${dobbel ? ' · <b class="jq-dobbel">DOBBEL POENG</b>' : ''}</span></div>
        ${medTid ? tidHtml(LAG_TID) : ''}
        <h2>${esc(q.q)}</h2>
        <div class="jq-alt">${q.o.map((t, j) => `<div class="jq-svar" data-t="${esc(t)}"><b>${BOKST[j]}</b> ${esc(t)}</div>`).join('')}</div>
        <div class="jq-tilbakemelding" aria-live="polite"><button class="btn primary" id="jq-vis">Vis riktig svar</button></div>
      </section>${tavle(lag)}</div>`);
      const visSvar = () => {
        stopp();
        app.querySelectorAll('.jq-svar').forEach(b => { if (riktig(q, b.dataset.t)) b.classList.add('rett'); else b.classList.add('dempet'); });
        const tm = app.querySelector('.jq-tilbakemelding');
        tm.innerHTML = `<p>${esc(forklaring(q))}</p>
          <fieldset class="jq-hvem"><legend>Hvilke lag svarte riktig? (${dobbel ? '2 poeng' : '1 poeng'})</legend>
          ${lag.map((l, n) => `<label><input type="checkbox" value="${n}"> ${esc(l.navn)}</label>`).join('')}</fieldset>
          <button class="btn primary" id="jq-gi">${i + 1 < sp.length ? 'Gi poeng og gå videre' : 'Gi poeng og se vinneren'}</button>`;
        tm.querySelector('#jq-gi').addEventListener('click', () => {
          tm.querySelectorAll('input:checked').forEach(c => { lag[+c.value].poeng += dobbel ? 2 : 1; });
          i++; neste();
        });
        tm.querySelector('legend').setAttribute('tabindex', '-1'); tm.querySelector('legend').focus();
      };
      app.querySelector('#jq-vis').addEventListener('click', visSvar);
      if (medTid) nedtelling(LAG_TID, app.querySelector('.jq-tid'), () => {});
    };
    neste();
  }

  function lagSlutt(lag) {
    const s = lag.slice().sort((a, b) => b.poeng - a.poeng);
    const topp = s[0].poeng;
    const vinnere = s.filter(l => l.poeng === topp).map(l => esc(l.navn)).join(' og ');
    const plass = [s[1], s[0], s[2]];
    vis(`<section class="jq-kort jq-resultat"><h2>🏆 ${vinnere} vant julequizen!</h2>
      <div class="jq-pall" aria-hidden="true">${plass.map((l, n) => l ? `<div class="jq-pall-${['to', 'en', 'tre'][n]}"><span>${esc(l.navn)}</span><b>${l.poeng}</b><div>${['2', '1', '3'][n]}</div></div>` : '<div></div>').join('')}</div>
      <ol class="jq-endelig">${s.map(l => `<li><span>${esc(l.navn)}</span><b>${l.poeng} poeng</b></li>`).join('')}</ol>
      <div class="jq-knapper"><button class="btn primary" id="jq-igjen">Ny runde med samme lag</button><button class="btn" id="jq-meny">Til startsiden</button></div></section>`);
    if (!redusert) document.body.classList.add('jq-feiring');
    app.querySelector('#jq-igjen').addEventListener('click', () => { document.body.classList.remove('jq-feiring'); lagSpill(lag.map(l => ({ navn: l.navn, poeng: 0 })), lag.medTid !== false); });
    app.querySelector('#jq-meny').addEventListener('click', () => { document.body.classList.remove('jq-storskjerm', 'jq-feiring'); start(); });
  }

  /* ---------- Sjekk kontrollkode (for læreren) ---------- */
  const skjema = document.getElementById('jq-sjekk');
  if (skjema) skjema.addEventListener('submit', e => {
    e.preventDefault();
    const f = skjema.elements;
    const ok = kontrollkode(f.navn.value, f.poeng.value.trim(), f.rette.value.trim()) === f.kode.value.trim().toUpperCase();
    const ut = skjema.querySelector('output');
    ut.textContent = ok ? '✅ Koden stemmer med navn, poeng og antall riktige.' : '❌ Koden stemmer ikke. Sjekk at navnet er skrevet likt.';
    ut.className = ok ? 'ok' : 'nei';
  });

  start();
})();
