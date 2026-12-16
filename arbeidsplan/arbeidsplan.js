/* Min arbeidsordre – åpner elevens krypterte plan fra planer.enc.js med elevens egen kode.
   Koden sendes aldri noe sted. Den lagres bare i denne nettleseren hvis eleven velger «Husk koden». */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const LAGER = 'tll-arbeidsplan-kode';
  let F = null;
  /* Henter alltid nyeste planfil (ikke fra hurtigbufferen). */
  const hentFil = () => F ? Promise.resolve() : new Promise(res => {
    const s = document.createElement('script'); s.src = 'planer.enc.js?t=' + Date.now();
    s.onload = () => { F = window.ARBEIDSPLANER || null; res(); }; s.onerror = () => res(); document.head.appendChild(s);
  });
  const normKode = k => String(k || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const les = () => { try { return localStorage.getItem(LAGER) || ''; } catch (e) { return ''; } };
  const skriv = v => { try { v ? localStorage.setItem(LAGER, v) : localStorage.removeItem(LAGER); } catch (e) { } };

  async function aapne(kode) {
    await hentFil();
    if (!F || !F.planer || !F.planer.length) throw new Error('Det er ingen arbeidsplaner publisert ennå. Spør læreren.');
    if (!window.crypto || !crypto.subtle) throw new Error('Nettleseren støtter ikke dette. Bruk en oppdatert Edge eller Chrome.');
    const m = await crypto.subtle.importKey('raw', new TextEncoder().encode(normKode(kode)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: unb64(F.salt), iterations: F.iterations, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    for (const p of F.planer) {
      try { const ren = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(p.iv) }, key, unb64(p.data)); return JSON.parse(new TextDecoder().decode(ren)); } catch (e) { /* ikke denne */ }
    }
    throw new Error('Fant ingen plan med den koden. Sjekk at du har skrevet den riktig, eller spør læreren.');
  }
  function vis(plan) {
    $('#apPlan').innerHTML = window.ArbeidsplanVisning.html(plan);
    const dager = Math.floor((Date.now() - new Date(plan.generert)) / 864e5);
    $('#apAlder').textContent = dager >= 7 ? `Planen ble oppdatert for ${dager} dager siden. Det du har levert etterpå, kan fortsatt stå her.` : 'Det du har levert etter oppdateringen, kan fortsatt stå på lista til neste gang læreren oppdaterer.';
    $('#apInn').hidden = true; $('#apUt').hidden = false;
    document.title = `Arbeidsordre – ${plan.fornavn} – TLLfluenseren`;
    $('#apPlan').querySelector('h2')?.setAttribute('tabindex', '-1'); $('#apPlan').querySelector('h2')?.focus();
  }
  async function prov(kode, husk) {
    const knapp = $('#apKnapp'); knapp.disabled = true; knapp.textContent = 'Åpner …'; $('#apFeil').textContent = '';
    try { const plan = await aapne(kode); if (husk) skriv(normKode(kode)); vis(plan); }
    catch (x) { $('#apFeil').textContent = x.message; if (normKode(kode) === les()) skriv(''); }
    finally { knapp.disabled = false; knapp.textContent = 'Vis arbeidsordren'; }
  }
  $('#apSkjema').addEventListener('submit', e => { e.preventDefault(); prov($('#apKode').value, $('#apHusk').checked); });
  $('#apUt-knapp').addEventListener('click', () => { skriv(''); $('#apKode').value = ''; $('#apPlan').innerHTML = ''; $('#apUt').hidden = true; $('#apInn').hidden = false; document.title = 'Min arbeidsordre – TLLfluenseren'; $('#apKode').focus(); });

  // Kode i lenken (#PALL-XXXXXX) eller lagret fra før
  const fraLenke = decodeURIComponent(location.hash.slice(1));
  if (fraLenke) { history.replaceState(null, '', location.pathname); $('#apKode').value = fraLenke; prov(fraLenke, true); }
  else if (les()) { $('#apKode').value = les(); prov(les(), true); }
})();
