/* Truckkort – felles oppførsel: visning (Les selv / Gjennomgang), kontrollspørsmål,
   forrige/neste kort og utskrift. Kortets egen tegning/simulator ligger i kortets index.html.
   Kortet setter window.TK_QUIZ = [{q, a:[...], r:indeks, f:'forklaring'}] før denne fila lastes. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var art = $('.tk');
  if (!art) return;
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* Kontrollspørsmål */
  var Q = window.TK_QUIZ || [], qz = $('#tkQuiz');
  if (qz && Q.length) {
    qz.innerHTML = Q.map(function (o, i) {
      return '<fieldset data-i="' + i + '"><legend>' + (i + 1) + '. ' + esc(o.q) + '</legend>' +
        o.a.map(function (t, j) { return '<button type="button" data-j="' + j + '">' + esc(t) + '</button>'; }).join('') +
        '<p class="tk-fb" hidden></p></fieldset>';
    }).join('');
    qz.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var fs = b.closest('fieldset'), o = Q[+fs.dataset.i], ok = +b.dataset.j === o.r;
      fs.querySelectorAll('button').forEach(function (x) { x.classList.remove('r', 'w'); });
      b.classList.add(ok ? 'r' : 'w');
      var p = fs.querySelector('.tk-fb'); p.hidden = false;
      p.textContent = (ok ? 'Riktig. ' : 'Ikke helt. Prøv igjen, eller les forklaringen: ') + o.f;
    });
  }

  /* Visning: Les selv / Gjennomgang i klassen */
  var steps = [].slice.call(document.querySelectorAll('.tk-st')), cur = 0;
  var modes = $('#tkModes');
  if (modes) modes.innerHTML = '<button type="button" id="tkSelf" aria-pressed="true">Les selv</button>' +
    '<button type="button" id="tkPres" aria-pressed="false">Gjennomgang i klassen</button>';
  var bar = document.createElement('nav');
  bar.className = 'tk-bar'; bar.setAttribute('aria-label', 'Gjennomgang');
  bar.innerHTML = '<button type="button" id="tkPrev">Forrige</button><span id="tkCnt"></span><button type="button" id="tkNext">Neste</button>';
  document.body.appendChild(bar);
  function show() {
    steps.forEach(function (s, i) { s.classList.toggle('skjult', i > cur); s.classList.toggle('na', i === cur); });
    $('#tkCnt').textContent = (cur + 1) + ' / ' + steps.length;
    $('#tkPrev').disabled = cur === 0; $('#tkNext').disabled = cur === steps.length - 1;
    var d = steps[cur].querySelector('details.apnes'); if (d) d.open = true;
    steps[cur].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  function mode(p) {
    document.body.classList.toggle('tk-pres', p);
    $('#tkPres').setAttribute('aria-pressed', p); $('#tkSelf').setAttribute('aria-pressed', !p);
    if (p) { cur = 0; show(); } else steps.forEach(function (s) { s.classList.remove('skjult', 'na'); });
  }
  if (modes) {
    $('#tkPres').addEventListener('click', function () { mode(true); });
    $('#tkSelf').addEventListener('click', function () { mode(false); });
  }
  $('#tkNext').addEventListener('click', function () { if (cur < steps.length - 1) { cur++; show(); } });
  $('#tkPrev').addEventListener('click', function () { if (cur > 0) { cur--; show(); } });
  document.addEventListener('keydown', function (e) {
    if (!document.body.classList.contains('tk-pres')) return;
    var t = e.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); $('#tkNext').click(); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); $('#tkPrev').click(); }
    if (e.key === 'Escape') mode(false);
  });

  /* Forrige / neste kort */
  var nav = $('#tkNav'), slug = art.dataset.slug, alle = [];
  (window.TK_DELER || []).forEach(function (d) { d.kort.forEach(function (k) { alle.push(k); }); });
  var i = alle.findIndex(function (k) { return k.slug === slug; });
  if (nav && i > -1) {
    var h = '';
    if (i > 0) h += '<a class="forrige" href="../' + alle[i - 1].slug + '/"><small>← Forrige kort</small><strong>' + esc(alle[i - 1].nr + ' ' + alle[i - 1].tittel) + '</strong></a>';
    if (i < alle.length - 1) h += '<a class="neste" href="../' + alle[i + 1].slug + '/"><small>Neste kort →</small><strong>' + esc(alle[i + 1].nr + ' ' + alle[i + 1].tittel) + '</strong></a>';
    nav.innerHTML = h;
  }


  /* Felles runde med situasjoner (brukes av nyere kort):
     TK_RUNDE({S:[{t,r,f,...}], valg:[[verdi,'tekst'],...], tegn:function(s){}, neste:'Neste situasjon'})
     Kortet har elementene #sit, #valg, #fb, #neste, #ny og #status. */
  window.TK_RUNDE = function (o) {
    var S = o.S, rek = [], i = 0, poeng = 0, svart = false;
    var N = {}; o.valg.forEach(function (v) { N[v[0]] = v[1]; });
    var valg = $('#valg'), st = $('#status');
    valg.innerHTML = o.valg.map(function (v) { return '<button type="button" data-v="' + esc(v[0]) + '">' + esc(v[1]) + '</button>'; }).join('');
    if (o.neste) $('#neste').textContent = o.neste;
    function vis() {
      svart = false; $('#fb').textContent = ''; $('#neste').hidden = true;
      valg.querySelectorAll('button').forEach(function (b) { b.classList.remove('r', 'w'); b.disabled = false; });
      if (i >= rek.length) {
        $('#sit').textContent = 'Ferdig! Trykk «Start på nytt» for en ny runde.'; valg.hidden = true;
        st.textContent = poeng + ' av ' + S.length + ' riktige'; st.className = 'tk-status ' + (poeng >= Math.ceil(S.length * 0.75) ? '' : 'warn');
        if (o.tegn) o.tegn(null); return;
      }
      valg.hidden = false; var s = S[rek[i]]; if (o.tegn) o.tegn(s);
      $('#sit').textContent = (i + 1) + '/' + S.length + ': ' + s.t;
      st.textContent = poeng + ' riktige så langt'; st.className = 'tk-status';
    }
    function start() { rek = S.map(function (_, k) { return k; }).sort(function () { return Math.random() - .5; }); i = 0; poeng = 0; vis(); }
    valg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || svart) return; svart = true;
      var s = S[rek[i]], ok = b.dataset.v === String(s.r); if (ok) poeng++;
      valg.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x.dataset.v === String(s.r)) x.classList.add('r'); else if (x === b) x.classList.add('w'); });
      $('#fb').textContent = (ok ? 'Riktig. ' : 'Ikke helt. Riktig svar: ' + N[s.r] + '. ') + s.f;
      st.textContent = poeng + ' riktige så langt'; $('#neste').hidden = false; i++;
      if (o.etterSvar) o.etterSvar(s, ok);
    });
    $('#neste').addEventListener('click', vis);
    $('#ny').addEventListener('click', start);
    start();
  };

  /* Utskrift: vis alt */
  window.addEventListener('beforeprint', function () { document.querySelectorAll('.tk details').forEach(function (d) { d.open = true; }); });
})();
