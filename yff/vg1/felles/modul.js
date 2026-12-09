/* Tegner én modulside ut fra <body data-modul="…"> og VG1_MODULER. Loggen lagres bare i elevens nettleser. */
(function () {
  const id = document.body.dataset.modul;
  const liste = window.VG1_MODULER || [];
  const i = liste.findIndex(m => m.id === id);
  const m = liste[i];
  const el = document.getElementById('tll-main');
  if (!m || !el) return;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ul = (a, tag = 'ul', cls = '') => `<${tag}${cls ? ` class="${cls}"` : ''}>${a.map(x => `<li>${esc(x)}</li>`).join('')}</${tag}>`;
  const forrige = liste[i - 1], neste = liste[i + 1];
  const nokkel = 'yff-vg1-logg-' + m.id;
  const felt = [
    ['gjorde', 'Hva gjorde vi i dag? (Ta gjerne 2–3 bilder også.)'],
    ['avvik', 'Hva gikk galt, eller hva fant vi ut? (Svar på sjekkspørsmålene.)'],
    ['ord', 'Hvilke fagord brukte jeg?'],
    ['bedre', 'Hva ville jeg gjort annerledes neste gang?']
  ];
  let lagret = {};
  try { lagret = JSON.parse(localStorage.getItem(nokkel) || '{}') || {}; } catch (e) { lagret = {}; }

  document.title = `M${m.nr} ${m.tittel} – YFF Vg1 – TLLfluenseren`;

  el.innerHTML = `
    <p class="v1-noprint"><a href="/yff/vg1/">← Smak på logistikk</a></p>
    <div class="kicker">YFF Vg1 · Modul ${m.nr} av ${liste.length} · 2 × 45 min</div>
    <h1>${esc(m.tittel)}</h1>
    <p class="v1-lead">${esc(m.slagord)}. ${esc(m.kort)}</p>
    <div class="v1-chips"><span class="v1-chip fase">Øv</span><span class="v1-chip">Praktisk</span><span class="v1-chip">Makkerpar</span></div>

    <section class="v1-section" aria-labelledby="mal-h">
      <h2 id="mal-h">Etter økten kan jeg …</h2>
      ${m.mal.map(x => `<p class="v1-goal">… ${esc(x)}</p>`).join('')}
    </section>

    <section class="v1-panel" aria-labelledby="oppdrag-h">
      <div class="kicker">Lær · Oppdraget</div>
      <h2 id="oppdrag-h">Oppdraget</h2>
      <p>${esc(m.oppdrag)}</p>
      <h3>Dette trenger dere</h3>
      ${ul(m.utstyr)}
      <p class="v1-muted v1-noprint">Læreren: se <a href="/yff/vg1/utstyr/?modul=M${m.nr}">utstyrslisten for denne modulen</a>.</p>
    </section>

    <section class="v1-panel" aria-labelledby="roller-h">
      <h2 id="roller-h">Roller i makkerparet</h2>
      <div class="v1-roles">
        <div><b>Operatør</b><br>Gjør jobben og forteller høyt hva du gjør.</div>
        <div><b>Kontrollør</b><br>Sjekker, tar tiden, tar bilder og skriver loggen.</div>
      </div>
      <p class="v1-muted">Bytt roller halvveis. Begge skal ha gjort jobben før økten er slutt.</p>
    </section>

    <section class="v1-panel" aria-labelledby="steg-h">
      <div class="kicker">Øv · Gjør det</div>
      <h2 id="steg-h">Slik gjør dere det</h2>
      ${ul(m.steg, 'ol', 'v1-steps')}
      ${m.ekstra ? `<h3>${esc(m.ekstra.tittel)}</h3>${ul(m.ekstra.liste)}` : ''}
    </section>

    <section class="v1-panel v1-warn" aria-labelledby="hms-h">
      <h3 id="hms-h">HMS – trygt arbeid</h3>
      <p>${esc(m.hms)}</p>
    </section>

    <section class="v1-section" aria-labelledby="ord-h">
      <h2 id="ord-h">Fem fagord</h2>
      <ul class="v1-words">${m.ord.map(([o, f]) => `<li><b>${esc(o)}</b>${esc(f)}</li>`).join('')}</ul>
      <p class="v1-muted v1-noprint">Finner du flere ord? Slå opp i <a href="/ressursbank/">Ressursbanken</a> eller <a href="/assistent/">TLL-assistenten</a>.</p>
    </section>

    <section class="v1-panel" aria-labelledby="tenk-h">
      <div class="kicker">Tenk · Sjekkpunkt</div>
      <h2 id="tenk-h">Snakk sammen</h2>
      ${ul(m.sjekk, 'ol')}
      <div class="v1-roles">
        <div><b>Trenger du hjelp?</b><br>${esc(m.stotte)}</div>
        <div><b>Ferdig før tiden? (Voks)</b><br>${esc(m.utfordring)}</div>
      </div>
    </section>

    <section class="v1-panel v1-log" aria-labelledby="logg-h">
      <div class="kicker">Voks · Logg</div>
      <h2 id="logg-h">Min logg</h2>
      <p class="v1-muted">Svarene lagres bare på denne PC-en. Skriv ut eller lagre som PDF og lever i Teams.</p>
      <label for="navn">Navn og klasse</label>
      <textarea id="navn" data-felt="navn" style="min-height:44px"></textarea>
      ${felt.map(([k, t]) => `<label for="f-${k}">${esc(t)}</label><textarea id="f-${k}" data-felt="${k}"></textarea>`).join('')}
      <p class="v1-saved" aria-live="polite"></p>
      <div class="v1-noprint">
        <button class="v1-btn" type="button" id="skrivut">Skriv ut / lagre som PDF</button>
        <button class="v1-btn ghost" type="button" id="tom">Tøm loggen</button>
      </div>
    </section>

    <section class="v1-section v1-muted" aria-label="Kompetansemål">
      <h3>Kompetansemål (Vg3 logistikkfaget, LOG03-02)</h3>
      ${ul(m.km.map(n => `KM ${n}: ${window.VG1_KM[n]}`))}
    </section>

    <nav class="v1-nav v1-noprint" aria-label="Moduler">
      ${forrige ? `<a href="../${forrige.id}/">← M${forrige.nr} ${esc(forrige.tittel)}</a>` : '<a href="/yff/vg1/">← Oversikt</a>'}
      ${neste ? `<a href="../${neste.id}/">M${neste.nr} ${esc(neste.tittel)} →</a>` : '<a href="/spill/brusspillet/">Avslutt med Brusspillet →</a>'}
    </nav>`;

  const melding = el.querySelector('.v1-saved');
  let tid;
  el.querySelectorAll('textarea[data-felt]').forEach(t => {
    t.value = lagret[t.dataset.felt] || '';
    t.addEventListener('input', () => {
      lagret[t.dataset.felt] = t.value;
      try { localStorage.setItem(nokkel, JSON.stringify(lagret)); melding.textContent = 'Lagret på denne PC-en.'; }
      catch (e) { melding.textContent = 'Kunne ikke lagre. Skriv ut før du lukker siden.'; }
      clearTimeout(tid); tid = setTimeout(() => { melding.textContent = ''; }, 2000);
    });
  });
  el.querySelector('#skrivut').addEventListener('click', () => window.print());
  el.querySelector('#tom').addEventListener('click', () => {
    if (!window.confirm('Vil du tømme loggen for denne modulen?')) return;
    lagret = {};
    try { localStorage.removeItem(nokkel); } catch (e) {}
    el.querySelectorAll('textarea[data-felt]').forEach(t => { t.value = ''; });
  });
})();
