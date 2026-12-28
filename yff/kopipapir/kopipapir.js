/* Kopipapirlageret – TLLfluenseren.no
 * Felles logg via Google Apps Script (se _verktoy/kopipapir/README.md).
 * Uten SKRIPT_URL kjører siden i demomodus med lagring i nettleseren.
 */
(function () {
  'use strict';

  var URL_API = ((window.KOPIPAPIR_OPPSETT || {}).SKRIPT_URL || '').trim();
  var MODUS = URL_API ? 'live' : 'demo';
  var NOKKEL_DEMO = 'kopipapir-demo-v1';
  var NOKKEL_BRUKER = 'kopipapir-bruker-v1';

  var TYPER = {
    utlevering: { navn: 'Utlevering', tekst: 'Esker kjørt ut til en kopimaskin. Lageret går ned.' },
    varemottak: { navn: 'Varemottak', tekst: 'Leveranse fra leverandøren er kontrollert og satt på lager.' },
    bestilling: { navn: 'Bestilling', tekst: 'Ordre sendt til leverandøren. Venter på levering.' },
    varetelling: { navn: 'Varetelling', tekst: 'Dere har telt lageret. Systemet viser avviket.' }
  };

  var data = null;
  var bruker = lesJSON(NOKKEL_BRUKER) || null;
  var valgtType = 'utlevering';
  var filter = { type: '', maskin: '' };
  var opptatt = false;

  // ---------- hjelpere ----------
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tall(n, des) { return Number(n || 0).toLocaleString('nb-NO', { maximumFractionDigits: des || 0, minimumFractionDigits: 0 }); }
  function iDag() { var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); }
  function datoTekst(iso) { if (!iso) return '–'; var p = iso.split('-'); return p.length === 3 ? (+p[2]) + '.' + (+p[1]) + '.' + p[0] : iso; }
  function dagerMellom(a, b) { return (Date.parse(b) - Date.parse(a)) / 86400000; }
  function lesJSON(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function skrivJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* lagring blokkert */ } }
  function nyId() { return Math.random().toString(16).slice(2, 10); }
  function maskinNavn(id) { var m = (data.maskiner || []).filter(function (x) { return x.id === id; })[0]; return m ? m.navn : id; }

  // ---------- demodata ----------
  function demoStart() {
    var maskiner = [];
    for (var i = 1; i <= 8; i++) maskiner.push({ id: 'M' + i, navn: 'Maskin ' + i, plassering: 'Plassering kommer', etasje: i <= 3 ? '1. etasje' : '2. etasje' });
    function r(dato, type, maskin, esker, ref, merk, av) { return { id: nyId(), registrert: dato + 'T09:00:00', dato: dato, type: type, maskin: maskin || '', esker: esker, referanse: ref || '', merknad: merk || '', av: av || 'Eksempel' }; }
    var logg = [
      r('2026-11-02', 'varemottak', '', 45, '', 'Startlager fra Excel-loggen'),
      r('2026-11-02', 'utlevering', 'M1', 1), r('2026-11-02', 'utlevering', 'M2', 3),
      r('2026-11-02', 'utlevering', 'M4', 4), r('2026-11-02', 'utlevering', 'M6', 5),
      r('2026-11-16', 'utlevering', 'M2', 2), r('2026-11-16', 'utlevering', 'M6', 3), r('2026-11-16', 'utlevering', 'M4', 2),
      r('2026-11-23', 'utlevering', 'M1', 1), r('2026-11-23', 'utlevering', 'M3', 1),
      r('2026-11-30', 'varetelling', '', 22, '', 'Månedstelling'),
      r('2026-12-07', 'utlevering', 'M6', 3), r('2026-12-07', 'utlevering', 'M2', 2), r('2026-12-07', 'utlevering', 'M8', 1)
    ];
    return { maskiner: maskiner, innstillinger: { arkPerEske: 2500, bestillingspunkt: 10, ledetid: 5 }, logg: logg };
  }

  // ---------- beregning ----------
  function beregn() {
    var logg = data.logg || [];
    var annullert = {};
    logg.forEach(function (r) { if (r.type === 'annullert') annullert[r.referanse] = r; });
    var aktive = logg.filter(function (r) { return r.type !== 'annullert' && !annullert[r.id]; })
      .slice().sort(function (a, b) { return a.dato < b.dato ? -1 : a.dato > b.dato ? 1 : (a.registrert < b.registrert ? -1 : 1); });

    var arkPerEske = Number(data.innstillinger.arkPerEske) || 2500;
    var beh = 0, inn = 0, ut = 0, avvikSum = 0, sisteTelling = null;
    var perMaskin = {};
    (data.maskiner || []).forEach(function (m) { perMaskin[m.id] = { esker: 0, datoer: [], leveringer: [] }; });
    var mottattRef = {};

    aktive.forEach(function (r) {
      var e = Number(r.esker) || 0;
      if (r.type === 'varemottak') { beh += e; inn += e; if (r.referanse) mottattRef[r.referanse] = true; }
      else if (r.type === 'utlevering') {
        beh -= e; ut += e;
        if (!perMaskin[r.maskin]) perMaskin[r.maskin] = { esker: 0, datoer: [], leveringer: [] };
        perMaskin[r.maskin].esker += e;
        perMaskin[r.maskin].leveringer.push({ dato: r.dato, esker: e });
      } else if (r.type === 'varetelling') {
        var avvik = e - beh; r._avvik = avvik; avvikSum += avvik; beh = e;
        sisteTelling = { dato: r.dato, telt: e, avvik: avvik };
      }
    });

    var aapne = aktive.filter(function (r) { return r.type === 'bestilling' && !mottattRef[r.id]; });
    var bestilt = aapne.reduce(function (s, r) { return s + (Number(r.esker) || 0); }, 0);

    var totalPerUke = 0, harRate = false;
    Object.keys(perMaskin).forEach(function (id) {
      var p = perMaskin[id], lev = p.leveringer;
      p.ark = p.esker * arkPerEske;
      p.sist = lev.length ? lev[lev.length - 1].dato : '';
      p.perUke = null;
      if (lev.length >= 2) {
        var dager = dagerMellom(lev[0].dato, lev[lev.length - 1].dato);
        if (dager >= 1) {
          var eskerForSiste = lev.slice(0, -1).reduce(function (s, x) { return s + x.esker; }, 0);
          p.perUke = eskerForSiste * arkPerEske / (dager / 7);
          totalPerUke += p.perUke; harRate = true;
        }
      }
    });

    var rekkerUker = harRate && totalPerUke > 0 ? (Math.max(beh, 0) * arkPerEske) / totalPerUke : null;
    return {
      aktive: aktive, annullert: annullert, beh: beh, inn: inn, ut: ut, bestilt: bestilt, aapne: aapne,
      perMaskin: perMaskin, totalPerUke: harRate ? totalPerUke : null, rekkerUker: rekkerUker,
      arkPerEske: arkPerEske, sisteTelling: sisteTelling, avvikSum: avvikSum
    };
  }

  // ---------- server / lagring ----------
  function api(kropp) {
    return fetch(URL_API, { method: 'POST', body: JSON.stringify(kropp), redirect: 'follow' })
      .then(function (res) { if (!res.ok) throw new Error('Nettverksfeil (' + res.status + ')'); return res.json(); })
      .then(function (svar) { if (!svar.ok) throw new Error(svar.feil || 'Ukjent feil'); return svar.data; });
  }

  function lastInn() {
    if (MODUS === 'demo') {
      data = lesJSON(NOKKEL_DEMO) || demoStart();
      return Promise.resolve();
    }
    if (!bruker) return Promise.reject(new Error('login'));
    visStatus('Henter loggen …');
    return api({ handling: 'les', kode: bruker.kode, navn: bruker.navn }).then(function (d) { data = d; });
  }

  function lagre(rad) {
    rad.dato = rad.dato || iDag();
    if (MODUS === 'demo') {
      rad.id = nyId(); rad.registrert = new Date().toISOString().slice(0, 19); rad.av = bruker ? bruker.navn : 'Demo';
      data.logg.push(rad); skrivJSON(NOKKEL_DEMO, data);
      return Promise.resolve();
    }
    return api({ handling: 'registrer', kode: bruker.kode, navn: bruker.navn, rad: rad }).then(function (d) { data = d; });
  }

  // ---------- status og innlogging ----------
  function visStatus(ekstra) {
    var el = $('#kp-status');
    var h = MODUS === 'demo'
      ? '<span class="kp-chip demo">Demomodus</span><span>Registreringer lagres bare på denne PC-en. Siden kobles til klassens felles logg når læreren har satt den opp.</span> <button type="button" class="kp-lenke" id="kp-nullstill">Start demo på nytt</button>'
      : '<span class="kp-chip live">Felles logg</span>' + (bruker ? '<span>Innlogget som <strong>' + esc(bruker.navn) + '</strong></span> <button type="button" class="kp-lenke" id="kp-loggut">Bytt bruker</button>' : '');
    if (ekstra) h += ' <span>' + esc(ekstra) + '</span>';
    el.innerHTML = h;
    var n = $('#kp-nullstill'); if (n) n.onclick = function () { try { localStorage.removeItem(NOKKEL_DEMO); } catch (e) {} data = demoStart(); tegnAlt(); };
    var u = $('#kp-loggut'); if (u) u.onclick = function () { bruker = null; try { localStorage.removeItem(NOKKEL_BRUKER); } catch (e) {} visLogin(); };
  }

  function visLogin(feil) {
    $('#kp-app').hidden = true;
    $('#kp-login').hidden = false;
    visStatus(feil || '');
    var f = $('#kp-login-form');
    f.onsubmit = function (ev) {
      ev.preventDefault();
      var kode = f.kode.value.trim(), navn = f.navn.value.trim();
      if (!kode || !navn) return;
      bruker = { kode: kode, navn: navn };
      start();
    };
  }

  function start() {
    lastInn().then(function () {
      if (MODUS === 'live') skrivJSON(NOKKEL_BRUKER, bruker);
      $('#kp-login').hidden = true;
      $('#kp-app').hidden = false;
      visStatus();
      tegnAlt();
    }).catch(function (e) {
      if (e.message !== 'login') { bruker = null; try { localStorage.removeItem(NOKKEL_BRUKER); } catch (x) {} }
      visLogin(e.message === 'login' ? '' : e.message);
    });
  }

  // ---------- faner ----------
  function oppsettFaner() {
    var faner = Array.prototype.slice.call(document.querySelectorAll('.kp-tabs [role=tab]'));
    function velg(t, fokus) {
      faner.forEach(function (x) {
        var valgt = x === t;
        x.setAttribute('aria-selected', valgt ? 'true' : 'false');
        x.tabIndex = valgt ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !valgt;
      });
      if (fokus) t.focus();
    }
    faner.forEach(function (t, i) {
      t.addEventListener('click', function () { velg(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? faner.length - 1 : null;
        if (n === null) return;
        e.preventDefault(); velg(faner[(n + faner.length) % faner.length], true);
      });
    });
    window.kpVelgFane = function (id) { velg(document.getElementById(id), true); };
  }

  // ---------- tegning ----------
  function tegnAlt() { var b = beregn(); tegnOversikt(b); tegnRegistrer(b); tegnMaskiner(b); tegnLogg(b); }

  function tegnOversikt(b) {
    var s = data.innstillinger, varsel;
    var dagerIgjen = b.rekkerUker != null ? b.rekkerUker * 7 : null;
    if (b.beh <= 0) varsel = '<div class="kp-varsel feil">Lageret er tomt (eller registreringene stemmer ikke). Gjør en varetelling og bestill.</div>';
    else if (b.beh <= s.bestillingspunkt && b.bestilt === 0) varsel = '<div class="kp-varsel bestill">Bestill nå! Lageret har ' + tall(b.beh) + ' esker, og bestillingspunktet er ' + tall(s.bestillingspunkt) + '. Ingen bestilling er på vei.</div>';
    else if (dagerIgjen != null && dagerIgjen < (s.ledetid || 0) * 1.5 && b.bestilt === 0) varsel = '<div class="kp-varsel bestill">Lageret rekker bare ca. ' + tall(dagerIgjen) + ' dager, og ledetiden er ' + tall(s.ledetid) + ' dager. Bestill nå.</div>';
    else if (b.bestilt > 0) varsel = '<div class="kp-varsel ok">' + tall(b.bestilt) + ' esker er bestilt og på vei. Husk å registrere varemottaket når de kommer.</div>';
    else varsel = '<div class="kp-varsel ok">Lageret er over bestillingspunktet (' + tall(s.bestillingspunkt) + ' esker). Ingen bestilling trengs nå.</div>';

    var maks = 1;
    var maskiner = (data.maskiner || []).map(function (m) { var p = b.perMaskin[m.id] || { esker: 0, ark: 0 }; maks = Math.max(maks, p.esker); return { m: m, p: p }; })
      .sort(function (x, y) { return y.p.esker - x.p.esker; });
    var bars = maskiner.map(function (x) {
      return '<div class="kp-bar"><span class="navn" title="' + esc(x.m.plassering) + '">' + esc(x.m.navn) + '</span>' +
        '<span class="spor" aria-hidden="true"><span class="fyll" style="width:' + (x.p.esker / maks * 100).toFixed(1) + '%"></span></span>' +
        '<span class="tall">' + tall(x.p.esker) + ' esker · ' + tall(x.p.ark) + ' ark</span></div>';
    }).join('');

    var siste = b.aktive.slice(-5).reverse().map(function (r) {
      return '<li>' + datoTekst(r.dato) + ' – <span class="kp-merke ' + r.type + '">' + TYPER[r.type].navn + '</span> ' +
        (r.maskin ? esc(maskinNavn(r.maskin)) + ', ' : '') + tall(r.esker) + ' esker' + (r.av ? ' <span class="kp-hint">(' + esc(r.av) + ')</span>' : '') + '</li>';
    }).join('');

    $('#p-oversikt').innerHTML = varsel +
      '<div class="kp-kpi">' +
      tile('Lagerbeholdning', tall(b.beh) + ' esker', tall(b.beh * b.arkPerEske) + ' ark') +
      tile('Bestilt, ikke mottatt', tall(b.bestilt) + ' esker', b.aapne.length + ' åpne bestillinger') +
      tile('Forbruk per uke', b.totalPerUke != null ? tall(b.totalPerUke) + ' ark' : '–', b.totalPerUke != null ? '≈ ' + tall(b.totalPerUke / b.arkPerEske, 1) + ' esker per uke' : 'Trenger flere utleveringer') +
      tile('Lageret rekker', b.rekkerUker != null ? tall(b.rekkerUker, 1) + ' uker' : '–', 'med dagens forbruk') +
      '</div>' +
      '<div class="kp-grid2"><article class="kp-panel"><h2>Utlevert per maskin</h2><div class="kp-bars">' + bars + '</div>' +
      '<p class="kp-hint">1 eske = ' + tall(b.arkPerEske) + ' ark. Totalt ut: ' + tall(b.ut) + ' esker · inn: ' + tall(b.inn) + ' esker.</p></article>' +
      '<article class="kp-panel"><h2>Siste hendelser</h2>' + (siste ? '<ul class="kp-rutine">' + siste + '</ul>' : '<p>Ingen registreringer ennå.</p>') +
      (b.sisteTelling ? '<p>Siste varetelling ' + datoTekst(b.sisteTelling.dato) + ': telt ' + tall(b.sisteTelling.telt) + ' esker, avvik <strong>' + (b.sisteTelling.avvik > 0 ? '+' : '') + tall(b.sisteTelling.avvik) + '</strong> esker.</p>' : '') +
      '<button class="kp-btn kp-btn-primar" type="button" onclick="kpVelgFane(\'tab-registrer\')">Registrer ny hendelse</button></article></div>';
  }
  function tile(lbl, val, sub) { return '<div class="kp-tile"><div class="lbl">' + lbl + '</div><div class="val">' + val + '</div><div class="sub">' + sub + '</div></div>'; }

  function tegnRegistrer(b) {
    var typer = Object.keys(TYPER).map(function (k) {
      return '<button type="button" class="kp-type" data-type="' + k + '" aria-pressed="' + (k === valgtType) + '"><strong>' + TYPER[k].navn + '</strong><span>' + TYPER[k].tekst + '</span></button>';
    }).join('');
    var felt = '<label>Dato <input type="date" name="dato" value="' + iDag() + '" required></label>';
    if (valgtType === 'utlevering') {
      felt += '<label>Kopimaskin <select name="maskin" required><option value="">Velg maskin …</option>' +
        (data.maskiner || []).map(function (m) { return '<option value="' + esc(m.id) + '">' + esc(m.navn) + (m.plassering ? ' – ' + esc(m.plassering) : '') + '</option>'; }).join('') + '</select></label>' +
        '<label>Antall esker <input type="number" name="esker" min="1" max="500" step="1" value="1" required></label>';
    } else if (valgtType === 'varemottak') {
      felt += '<label>Antall esker mottatt <input type="number" name="esker" min="1" max="500" step="1" required> <span class="kp-hint">Tell selv – ikke bare les følgeseddelen.</span></label>' +
        '<label>Gjelder bestilling <select name="referanse"><option value="">Uten bestilling</option>' +
        b.aapne.map(function (r) { return '<option value="' + esc(r.id) + '"' + (b.aapne.length === 1 ? ' selected' : '') + '>' + datoTekst(r.dato) + ': ' + tall(r.esker) + ' esker' + (r.referanse ? ' (' + esc(r.referanse) + ')' : '') + '</option>'; }).join('') + '</select></label>';
    } else if (valgtType === 'bestilling') {
      var forslag = b.totalPerUke ? Math.max(1, Math.ceil(b.totalPerUke * 6 / b.arkPerEske)) : '';
      felt += '<label>Antall esker <input type="number" name="esker" min="1" max="500" step="1" value="' + forslag + '" required>' +
        (forslag ? ' <span class="kp-hint">Forslag: ' + forslag + ' esker dekker ca. 6 uker med dagens forbruk.</span>' : '') + '</label>' +
        '<label>Leverandør / ordrenummer <input name="referanse" maxlength="60" placeholder="F.eks. Staples, ordre 12345"></label>';
    } else {
      felt += '<label>Telt antall esker på lageret <input type="number" name="esker" min="0" max="500" step="1" required> <span class="kp-hint">Systemet tror det står ' + tall(b.beh) + ' esker.</span></label>';
    }
    felt += '<label class="hel">Merknad <textarea name="merknad" maxlength="200" placeholder="' +
      (valgtType === 'varemottak' ? 'Avvik mot følgeseddelen? Skadet emballasje?' : valgtType === 'varetelling' ? 'Hvem telte? Mulig årsak til avvik?' : 'Valgfritt') + '"></textarea></label>' +
      '<div class="kp-forhand" id="kp-forhand" aria-live="polite"></div>' +
      '<div><button class="kp-btn kp-btn-primar" type="submit">Registrer ' + TYPER[valgtType].navn.toLowerCase() + '</button></div>' +
      '<div class="hel" id="kp-melding" role="status" aria-live="polite"></div>';

    var p = $('#p-registrer');
    p.innerHTML = '<div class="kp-typer" role="group" aria-label="Velg hendelse">' + typer + '</div><article class="kp-panel"><h2>' + TYPER[valgtType].navn + '</h2><form class="kp-form" id="kp-reg" novalidate>' + felt + '</form></article>';

    Array.prototype.forEach.call(p.querySelectorAll('.kp-type'), function (knapp) {
      knapp.onclick = function () { valgtType = knapp.getAttribute('data-type'); tegnRegistrer(beregn()); var f = p.querySelector('.kp-type[data-type="' + valgtType + '"]'); if (f) f.focus(); };
    });
    var f = $('#kp-reg');
    function forhand() {
      var e = parseInt(f.esker.value, 10), ut = $('#kp-forhand'), h = '';
      if (isNaN(e)) { ut.innerHTML = 'Lager nå: <strong>' + tall(b.beh) + ' esker</strong>.'; return; }
      if (valgtType === 'utlevering') h = 'Lager etter registrering: <strong>' + tall(b.beh - e) + ' esker</strong> (' + tall(e * b.arkPerEske) + ' ark ut).' + (b.beh - e < 0 ? ' <strong>Lageret blir negativt – sjekk tallet eller gjør en varetelling.</strong>' : '');
      else if (valgtType === 'varemottak') h = 'Lager etter registrering: <strong>' + tall(b.beh + e) + ' esker</strong>.';
      else if (valgtType === 'bestilling') h = 'Lageret endres ikke før varene er mottatt. Bestilt totalt etterpå: <strong>' + tall(b.bestilt + e) + ' esker</strong>.';
      else { var a = e - b.beh; h = 'Avvik: <strong>' + (a > 0 ? '+' : '') + tall(a) + ' esker</strong> (' + (a === 0 ? 'alt stemmer' : a < 0 ? 'mindre enn systemet tror – mulig svinn eller glemt registrering' : 'mer enn systemet tror – glemt varemottak?') + ').'; }
      ut.innerHTML = h;
    }
    f.addEventListener('input', forhand); forhand();
    f.onsubmit = function (ev) {
      ev.preventDefault();
      if (opptatt) return;
      var mld = $('#kp-melding');
      var e = parseInt(f.esker.value, 10);
      if (valgtType === 'utlevering' && !f.maskin.value) { mld.innerHTML = '<div class="kp-varsel feil">Velg hvilken maskin du har fylt.</div>'; f.maskin.focus(); return; }
      if (isNaN(e) || e < (valgtType === 'varetelling' ? 0 : 1) || e > 500) { mld.innerHTML = '<div class="kp-varsel feil">Skriv et gyldig antall esker.</div>'; f.esker.focus(); return; }
      var rad = { type: valgtType, dato: f.dato.value || iDag(), maskin: f.maskin ? f.maskin.value : '', esker: e, referanse: f.referanse ? f.referanse.value.trim() : '', merknad: f.merknad.value.trim() };
      var knapp = f.querySelector('button[type=submit]'); knapp.disabled = true; opptatt = true;
      mld.textContent = 'Lagrer …';
      lagre(rad).then(function () {
        opptatt = false;
        var b2 = beregn();
        tegnOversikt(b2); tegnMaskiner(b2); tegnLogg(b2); tegnRegistrer(b2);
        $('#kp-melding').innerHTML = '<div class="kp-varsel ok">Registrert: ' + TYPER[rad.type].navn + (rad.maskin ? ' til ' + esc(maskinNavn(rad.maskin)) : '') + ', ' + tall(rad.esker) + ' esker. Lager nå: ' + tall(b2.beh) + ' esker.</div>';
      }).catch(function (err) {
        opptatt = false; knapp.disabled = false;
        mld.innerHTML = '<div class="kp-varsel feil">Ble ikke lagret: ' + esc(err.message) + '</div>';
      });
    };
  }

  function tegnMaskiner(b) {
    var rader = (data.maskiner || []).map(function (m) {
      var p = b.perMaskin[m.id] || { esker: 0, ark: 0, sist: '', perUke: null };
      return '<tr><td><strong>' + esc(m.navn) + '</strong><br><span class="kp-hint">' + esc(m.id) + '</span></td><td>' + esc(m.plassering || '–') + '</td><td>' + esc(m.etasje || '–') + '</td>' +
        '<td class="num">' + tall(p.esker) + '</td><td class="num">' + tall(p.ark) + '</td><td>' + datoTekst(p.sist) + '</td>' +
        '<td class="num">' + (p.perUke != null ? tall(p.perUke) : '–') + '</td></tr>';
    }).join('');
    $('#p-maskiner').innerHTML = '<article class="kp-panel"><h2>Kopimaskinene</h2><p>Ark per uke regnes ut fra tiden mellom første og siste påfylling. Det trengs minst to påfyllinger før tallet vises. Navn og plassering legges inn av læreren.</p>' +
      '<div class="kp-tabell-wrap"><table class="kp-tabell"><thead><tr><th scope="col">Maskin</th><th scope="col">Plassering</th><th scope="col">Etasje</th><th scope="col" class="num">Esker</th><th scope="col" class="num">Ark</th><th scope="col">Sist fylt</th><th scope="col" class="num">Ark per uke</th></tr></thead><tbody>' + rader + '</tbody></table></div></article>';
  }

  function tegnLogg(b) {
    var alle = (data.logg || []).filter(function (r) { return r.type !== 'annullert'; })
      .slice().sort(function (a, c) { return a.dato > c.dato ? -1 : a.dato < c.dato ? 1 : (a.registrert > c.registrert ? -1 : 1); });
    var vis = alle.filter(function (r) { return (!filter.type || r.type === filter.type) && (!filter.maskin || r.maskin === filter.maskin); });
    var rader = vis.map(function (r) {
      var ann = b.annullert[r.id];
      var best = r.type === 'varemottak' && r.referanse ? (data.logg || []).filter(function (x) { return x.id === r.referanse; })[0] : null;
      var ref = best ? 'Mottak av bestilling ' + datoTekst(best.dato) + (best.referanse ? ' (' + esc(best.referanse) + ')' : '') : esc(r.referanse);
      var avvik = r.type === 'varetelling' && r._avvik != null ? 'Avvik ' + (r._avvik > 0 ? '+' : '') + tall(r._avvik) : '';
      var tekst = [ref, avvik, esc(r.merknad), ann ? '<em>Annullert av ' + esc(ann.av) + '</em>' : ''].filter(Boolean).join(' · ');
      return '<tr class="' + (ann ? 'annullert' : '') + '"><td>' + datoTekst(r.dato) + '</td><td><span class="kp-merke ' + r.type + '">' + TYPER[r.type].navn + '</span></td>' +
        '<td>' + (r.maskin ? esc(maskinNavn(r.maskin)) : '–') + '</td><td class="num">' + tall(r.esker) + '</td><td class="num">' + (r.type === 'bestilling' ? '–' : tall(r.esker * b.arkPerEske)) + '</td>' +
        '<td>' + (tekst || '') + '</td><td>' + esc(r.av) + '</td><td class="handling">' + (ann ? '' : '<button type="button" class="kp-btn kp-btn-liten" data-annuller="' + esc(r.id) + '">Annuller</button>') + '</td></tr>';
    }).join('');
    var opsType = '<option value="">Alle</option>' + Object.keys(TYPER).map(function (k) { return '<option value="' + k + '"' + (filter.type === k ? ' selected' : '') + '>' + TYPER[k].navn + '</option>'; }).join('');
    var opsMaskin = '<option value="">Alle</option>' + (data.maskiner || []).map(function (m) { return '<option value="' + esc(m.id) + '"' + (filter.maskin === m.id ? ' selected' : '') + '>' + esc(m.navn) + '</option>'; }).join('');
    $('#p-logg').innerHTML = '<article class="kp-panel"><h2>Logg</h2><p>Alt som er registrert, nyeste først. Feil slettes ikke – de annulleres, så det alltid er sporbart.</p>' +
      '<div class="kp-filter"><label>Type <select id="kp-f-type">' + opsType + '</select></label><label>Maskin <select id="kp-f-maskin">' + opsMaskin + '</select></label>' +
      '<button type="button" class="kp-btn" id="kp-csv">Last ned som Excel (CSV)</button></div>' +
      '<div class="kp-tabell-wrap">' + (rader ? '<table class="kp-tabell"><thead><tr><th scope="col">Dato</th><th scope="col">Type</th><th scope="col">Maskin</th><th scope="col" class="num">Esker</th><th scope="col" class="num">Ark</th><th scope="col">Referanse / merknad</th><th scope="col">Av</th><th scope="col"><span class="kp-sr">Handling</span></th></tr></thead><tbody>' + rader + '</tbody></table>' : '<p class="kp-tom">Ingen registreringer med dette filteret.</p>') + '</div></article>';

    $('#kp-f-type').onchange = function () { filter.type = this.value; tegnLogg(beregn()); $('#kp-f-type').focus(); };
    $('#kp-f-maskin').onchange = function () { filter.maskin = this.value; tegnLogg(beregn()); $('#kp-f-maskin').focus(); };
    $('#kp-csv').onclick = function () { lastNedCSV(alle, b); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-annuller]'), function (k) {
      k.onclick = function () {
        if (k.getAttribute('data-bekreft') !== '1') { k.setAttribute('data-bekreft', '1'); k.textContent = 'Bekreft annullering'; return; }
        if (opptatt) return; opptatt = true; k.disabled = true;
        lagre({ type: 'annullert', referanse: k.getAttribute('data-annuller'), esker: 0, merknad: '' })
          .then(function () { opptatt = false; tegnAlt(); })
          .catch(function (e) { opptatt = false; k.disabled = false; alertLite(e.message); });
      };
    });
  }
  function alertLite(t) { visStatus('Feil: ' + t); }

  function lastNedCSV(rader, b) {
    var linjer = [['Dato', 'Type', 'Maskin', 'Esker', 'Ark', 'Referanse', 'Merknad', 'Registrert av', 'Annullert'].join(';')];
    rader.slice().reverse().forEach(function (r) {
      var f = [r.dato, TYPER[r.type].navn, r.maskin ? maskinNavn(r.maskin) : '', r.esker, r.type === 'bestilling' ? '' : r.esker * b.arkPerEske, r.referanse, r.merknad, r.av, b.annullert[r.id] ? 'ja' : ''];
      linjer.push(f.map(function (v) { v = String(v == null ? '' : v); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';'));
    });
    var blob = new Blob(['﻿' + linjer.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'kopipapir-logg-' + iDag() + '.csv';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // ---------- start ----------
  document.addEventListener('DOMContentLoaded', function () {
    oppsettFaner();
    if (MODUS === 'demo') { bruker = bruker || null; start(); }
    else if (bruker) start();
    else visLogin();
  });
})();
