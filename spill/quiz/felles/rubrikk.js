/* Tegner Quiz-rubrikken (/spill/quiz/) ut fra QUIZ i quizer.js. */
(function () {
  'use strict';
  const Q = window.QUIZ;
  const el = document.getElementById('qz-rubrikk');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kort = k => `<a class="qz-kap" href="kapittel/?k=${k.id}"><span class="qz-chip">${k.fag === 'BL' ? 'Bransjelære' : 'TLL'} · Kap ${k.nr}</span><b>${esc(k.navn)}</b><span class="go">Start quiz →</span></a>`;
  const valg = k => `<label><input type="checkbox" value="${k.id}"> ${k.fag === 'BL' ? 'BL ' : ''}Kap ${k.nr} · ${esc(k.navn)}</label>`;
  const tll = Q.KAP.filter(k => k.fag === 'TLL'), bl = Q.KAP.filter(k => k.fag === 'BL');

  el.innerHTML = `
    <section class="qz-kategori" aria-labelledby="qz-k1"><h2 id="qz-k1"><span aria-hidden="true">📘</span> Kapittelquiz – Transport, logistikk og løfteoperasjoner</h2>
      <p>Én quiz per kapittel. Kategoriene er kapitlets temaer, og du kan velge nivå og antall spørsmål.</p>
      <div class="qz-grid">${tll.map(kort).join('')}</div></section>
    <section class="qz-kategori" aria-labelledby="qz-k2"><h2 id="qz-k2"><span aria-hidden="true">📗</span> Kapittelquiz – Bransjelære</h2>
      <p>Én quiz per kapittel i Bransjelære, bygget på samme måte.</p>
      <div class="qz-grid">${bl.map(kort).join('')}</div></section>
    <section class="qz-kategori" aria-labelledby="qz-k3"><h2 id="qz-k3"><span aria-hidden="true">🔀</span> Repetisjonsquiz</h2>
      <p>Bland spørsmål fra flere kapitler – fint før prøver, tverrfaglig eksamen eller som oppsummering av en periode.</p>
      <form class="qz-rep" id="qz-rep">
        <fieldset><legend>TLL</legend><div class="qz-velg">${tll.map(valg).join('')}</div></fieldset>
        <fieldset><legend>Bransjelære</legend><div class="qz-velg">${bl.map(valg).join('')}</div></fieldset>
        <div class="qz-knapper"><button class="btn primary" type="submit">Start repetisjonsquiz</button><button class="btn" type="button" id="qz-alle-tll">Velg alle TLL</button><button class="btn" type="button" id="qz-alle-bl">Velg alle Bransjelære</button></div>
        <p class="qz-melding" aria-live="polite"></p>
      </form></section>
    <section class="qz-kategori" aria-labelledby="qz-k4"><h2 id="qz-k4"><span aria-hidden="true">🎉</span> Temaquiz og høytid</h2>
      <p>Quizer med blandede spørsmål om fag, nyheter og allmennkunnskap – til avslutninger og høytider.</p>
      <div class="qz-grid">${Q.TEMAQUIZ.map(t => `<a class="qz-kap" href="${t.url}"><span class="qz-chip">Temaquiz</span><b><span aria-hidden="true">${t.ikon}</span> ${esc(t.navn)}</b><span class="qz-tekst">${esc(t.tekst)}</span><span class="go">Start quiz →</span></a>`).join('')}
        <div class="qz-kommer"><span class="qz-chip">Kommer</span><b>Flere temaquizer</b><span class="qz-tekst">Påskequiz, sommeravslutning og flere.</span></div></div></section>`;

  const rep = document.getElementById('qz-rep');
  const velgAlle = fag => rep.querySelectorAll('input').forEach(c => { if (Q.KAP.find(k => k.id === c.value).fag === fag) c.checked = true; });
  document.getElementById('qz-alle-tll').addEventListener('click', () => velgAlle('TLL'));
  document.getElementById('qz-alle-bl').addEventListener('click', () => velgAlle('BL'));
  rep.addEventListener('submit', e => {
    e.preventDefault();
    const ids = [...rep.querySelectorAll('input:checked')].map(c => c.value);
    if (ids.length < 2) { rep.querySelector('.qz-melding').textContent = 'Velg minst to kapitler. Ett kapittel finner du som kapittelquiz over.'; return; }
    location.href = 'kapittel/?k=' + ids.join(',');
  });

  /* Kontrollkode – samme formel som i quizmotor.js */
  const h = s => { let x = 5381; for (const c of s) x = ((x * 33) ^ c.codePointAt(0)) >>> 0; return x.toString(36); };
  const skjema = document.getElementById('qz-sjekk');
  if (skjema) skjema.addEventListener('submit', e => {
    e.preventDefault();
    const f = skjema.elements;
    const kode = h(f.navn.value.trim().toLowerCase() + '|' + f.quiz.value.trim() + '|' + f.poeng.value.trim() + '|' + f.rette.value.trim() + '|tllquiz').slice(-4).toUpperCase();
    const ok = kode === f.kode.value.trim().toUpperCase();
    const ut = skjema.querySelector('output');
    ut.textContent = ok ? '✅ Koden stemmer.' : '❌ Koden stemmer ikke. Sjekk at navn og quiz-id er skrevet helt likt.';
    ut.className = ok ? 'ok' : 'nei';
  });
})();
