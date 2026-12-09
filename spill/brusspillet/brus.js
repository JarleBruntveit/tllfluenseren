/* Brusspillet – en norsk variant av ølspillet (Beer game, MIT). Alt skjer i nettleseren; ingenting lagres. */
(function () {
  const el = document.getElementById('spill');
  if (!el) return;
  const LEDD = ['Butikken', 'Grossisten', 'Distributøren', 'Brusfabrikken'];
  const ROLLE = [
    'Du selger brus til kundene og bestiller fra grossisten.',
    'Du leverer til butikken og bestiller fra distributøren.',
    'Du leverer til grossisten og bestiller fra fabrikken.',
    'Du leverer til distributøren og bestemmer hvor mye som skal produseres.'
  ];
  const UKER = 20, START_LAGER = 12, MAL = 12, KOST_LAGER = 1, KOST_REST = 2;
  const ettersporsel = u => (u <= 4 ? 4 : 8);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let S;

  function nytt(rolle) {
    S = {
      rolle, uke: 1,
      lager: [START_LAGER, START_LAGER, START_LAGER, START_LAGER],
      rest: [0, 0, 0, 0],
      leveres: [[4, 4], [4, 4], [4, 4], [4, 4]], // varer på vei inn til hvert ledd (denne uka, neste uke)
      post: [0, 4, 4, 4], // bestilling som kommer inn til leddet denne uka (fra leddet under)
      kost: [0, 0, 0, 0],
      logg: { kunde: [], bestilt: [[], [], [], []], lager: [[], [], [], []] }
    };
    S.denneUka = forbered();
    tegnRunde();
  }

  // Del 1 av uka: varer kommer inn, bestillinger tas imot og sendes. Gir tallene spilleren ser før hun bestiller.
  function forbered() {
    const u = S.uke, inn = [], innBest = [], sendt = [];
    for (let i = 0; i < 4; i++) { inn[i] = S.leveres[i].shift(); S.lager[i] += inn[i]; }
    for (let i = 0; i < 4; i++) {
      innBest[i] = i === 0 ? ettersporsel(u) : S.post[i];
      const behov = innBest[i] + S.rest[i];
      sendt[i] = Math.min(S.lager[i], behov);
      S.lager[i] -= sendt[i];
      S.rest[i] = behov - sendt[i];
      if (i > 0) S.leveres[i - 1].push(sendt[i]);
      S.kost[i] += S.lager[i] * KOST_LAGER + S.rest[i] * KOST_REST;
      S.logg.lager[i].push(S.lager[i] - S.rest[i]);
    }
    S.logg.kunde.push(ettersporsel(u));
    return { inn, innBest, sendt };
  }

  function maskin(i) {
    const eff = S.lager[i] - S.rest[i];
    return Math.max(0, Math.round(S.denneUka.innBest[i] + 0.5 * (MAL - eff)));
  }

  // Del 2 av uka: alle bestiller.
  function bestill(egen) {
    for (let i = 0; i < 4; i++) {
      const o = i === S.rolle ? egen : maskin(i);
      S.logg.bestilt[i].push(o);
      if (i < 3) S.post[i + 1] = o; else S.leveres[3].push(o); // fabrikken produserer, tar to uker
    }
    if (S.uke >= UKER) return slutt();
    S.uke++;
    S.denneUka = forbered();
    tegnRunde();
  }

  function tegnStart() {
    el.innerHTML = `
      <div class="sp-panel">
        <h2>Velg ditt ledd i kjeden</h2>
        <p>Kjeden har fire ledd. Varene går fra fabrikken mot kunden, bestillingene går motsatt vei. Det tar <b>to uker</b> fra et ledd sender varer til de kommer fram, og <b>én uke</b> før en bestilling når leddet over.</p>
        <p>Hver kasse på lager koster <b>${KOST_LAGER} kr</b> per uke. Hver kasse du skylder (restordre) koster <b>${KOST_REST} kr</b> per uke. Målet er lavest mulig kostnad for <b>hele kjeden</b> på ${UKER} uker.</p>
        <p class="sp-small">Du ser bare ditt eget ledd. De tre andre styres av datamaskinen. Ingen snakker sammen – akkurat som i en ekte kjede uten deling av informasjon.</p>
        <div class="bs-roller">${LEDD.map((l, i) => `<button type="button" class="sp-btn ghost bs-rolle" data-r="${i}"><b>${l}</b><span>${ROLLE[i]}</span></button>`).join('')}</div>
      </div>`;
    el.querySelectorAll('.bs-rolle').forEach(b => b.addEventListener('click', () => nytt(+b.dataset.r)));
  }

  function tegnRunde() {
    const r = S.rolle, d = S.denneUka;
    const paVei = S.leveres[r].reduce((a, b) => a + b, 0);
    const fra = r === 0 ? 'kundene' : LEDD[r - 1].toLowerCase();
    const til = r === 3 ? 'produksjon (kommer om to uker)' : LEDD[r + 1].toLowerCase();
    el.innerHTML = `
      <div class="sp-panel">
        <div class="bs-top"><div><div class="kicker">${esc(LEDD[r])}</div><h2>Uke ${S.uke} av ${UKER}</h2></div>
        <div class="bs-kost" aria-label="Din kostnad">Din kostnad: <b>${S.kost[r]} kr</b></div></div>
        <div class="bs-tall">
          <div><span>Varer inn denne uka</span><b>${d.inn[r]}</b></div>
          <div><span>Bestilling fra ${esc(fra)}</span><b>${d.innBest[r]}</b></div>
          <div><span>Sendt videre</span><b>${d.sendt[r]}</b></div>
          <div><span>På lager nå</span><b>${S.lager[r]}</b></div>
          <div class="${S.rest[r] ? 'bs-rod' : ''}"><span>Restordre (skylder)</span><b>${S.rest[r]}</b></div>
          <div><span>På vei inn til deg</span><b>${paVei}</b></div>
        </div>
        <form class="bs-form" novalidate>
          <label for="best">Hvor mange kasser bestiller du fra ${esc(til)}?</label>
          <div><input id="best" type="number" inputmode="numeric" min="0" max="200" step="1" value="" required>
          <button class="sp-btn" type="submit">Bestill og gå til neste uke</button></div>
          <p class="sp-small bs-feil" aria-live="polite"></p>
        </form>
      </div>`;
    const f = el.querySelector('form'), inp = el.querySelector('#best');
    inp.focus({ preventScroll: true });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const v = Number(inp.value);
      if (inp.value === '' || !Number.isInteger(v) || v < 0 || v > 200) {
        el.querySelector('.bs-feil').textContent = 'Skriv et helt tall mellom 0 og 200.';
        return;
      }
      bestill(v);
    });
  }

  function graf() {
    const W = 640, H = 300, p = { l: 42, r: 12, t: 14, b: 34 };
    const serier = [
      { navn: 'Kundene', data: S.logg.kunde, farge: '#f5f7f9', strek: '2 5' },
      ...LEDD.map((l, i) => ({ navn: l, data: S.logg.bestilt[i], farge: ['#f2b84b', '#8cd6ae', '#7fb3ff', '#e88b8b'][i], strek: ['', '8 4', '3 3', '12 4 3 4'][i] }))
    ];
    const maks = Math.max(10, ...serier.flatMap(s => s.data));
    const x = u => p.l + (u / (UKER - 1)) * (W - p.l - p.r);
    const y = v => H - p.b - (v / maks) * (H - p.t - p.b);
    const steg = maks > 40 ? 10 : 5;
    let akse = '';
    for (let v = 0; v <= maks; v += steg) akse += `<line x1="${p.l}" x2="${W - p.r}" y1="${y(v)}" y2="${y(v)}" stroke="#2b3a48"/><text x="${p.l - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    for (let u = 0; u < UKER; u += 4) akse += `<text x="${x(u)}" y="${H - 12}" text-anchor="middle">${u + 1}</text>`;
    const linjer = serier.map(s => `<polyline fill="none" stroke="${s.farge}" stroke-width="${s.navn === 'Kundene' ? 2 : 3}" stroke-dasharray="${s.strek}" stroke-linejoin="round" points="${s.data.map((v, u) => `${x(u).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}"/>`).join('');
    const tekst = `Bestillinger per uke. Kundene: ${serier[0].data.join(', ')}. ` + LEDD.map((l, i) => `${l}: ${S.logg.bestilt[i].join(', ')}`).join('. ');
    return `<figure class="bs-graf"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tekst)}" font-size="12" fill="#aab7c4">${akse}${linjer}<text x="${W / 2}" y="${H - 1}" text-anchor="middle">Uke</text></svg>
      <figcaption><ul class="bs-legende">${serier.map(s => `<li><svg width="34" height="10" aria-hidden="true"><line x1="0" x2="34" y1="5" y2="5" stroke="${s.farge}" stroke-width="3" stroke-dasharray="${s.strek}"/></svg>${esc(s.navn)}</li>`).join('')}</ul></figcaption></figure>`;
  }

  function slutt() {
    const r = S.rolle, sum = S.kost.reduce((a, b) => a + b, 0);
    const maksBest = LEDD.map((_, i) => Math.max(...S.logg.bestilt[i]));
    const resultat = `Brusspillet – ${LEDD[r]}\nMin kostnad: ${S.kost[r]} kr\nHele kjeden: ${sum} kr\nStørste bestilling: ${LEDD.map((l, i) => `${l} ${maksBest[i]}`).join(', ')}\nMine bestillinger: ${S.logg.bestilt[r].join(', ')}`;
    el.innerHTML = `
      <div class="sp-panel">
        <div class="kicker">Ferdig · ${UKER} uker</div>
        <h2>Resultat</h2>
        <div class="bs-tall">
          <div><span>Din kostnad (${esc(LEDD[r].toLowerCase())})</span><b>${S.kost[r]} kr</b></div>
          <div><span>Hele kjeden</span><b>${sum} kr</b></div>
          ${LEDD.map((l, i) => i === r ? '' : `<div><span>${esc(l)}</span><b>${S.kost[i]} kr</b></div>`).join('')}
        </div>
        <h3>Se på grafen</h3>
        <p>Kundene økte fra 4 til 8 kasser i uke 5 – og holdt seg der. Se hvor mye de andre leddene bestilte.</p>
        ${graf()}
      </div>
      <div class="sp-panel">
        <h2>Piskesmell-effekten</h2>
        <p>En liten endring hos kunden blir større og større bakover i kjeden. Det kalles <b>piskesmell-effekten</b> (engelsk: <i>bullwhip effect</i>). Den oppstår fordi hvert ledd bare ser sin egen bestilling, glemmer varene som allerede er på vei, og bestiller ekstra «for sikkerhets skyld».</p>
        <h3>Snakk sammen</h3>
        <ol>
          <li>Hvilket ledd bestilte mest på det meste? Hvor mange ganger mer enn kundene?</li>
          <li>Hvorfor fikk noen ledd restordre først, og så altfor mye på lager?</li>
          <li>Hva kunne leddene gjort for å unngå dette? (Tenk på deling av salgstall, kortere leveringstid og å regne med varer på vei.)</li>
          <li>Hvor i en ekte transport- og lagerjobb ser du dette?</li>
        </ol>
        <div class="bs-knapper">
          <button class="sp-btn" type="button" id="kopier">Kopier resultatet til Teams</button>
          <button class="sp-btn ghost" type="button" id="igjen">Spill igjen</button>
          <p class="sp-small" aria-live="polite" id="kopiert"></p>
        </div>
      </div>`;
    el.querySelector('#igjen').addEventListener('click', tegnStart);
    el.querySelector('#kopier').addEventListener('click', async () => {
      const m = el.querySelector('#kopiert');
      try { await navigator.clipboard.writeText(resultat); m.textContent = 'Kopiert. Lim inn i innleveringen i Teams.'; }
      catch (e) { m.textContent = resultat; }
    });
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  tegnStart();
})();
