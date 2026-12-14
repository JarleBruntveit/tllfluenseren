/* Lærerversjonen av de tverrfaglige oppleggene.
   Innholdet ligger kryptert i innhold.enc.json (AES-GCM 256, PBKDF2-SHA256 600 000 iterasjoner) – samme format som ADR-opplegget.
   Klartekst og passord skal aldri inn i repoet. Innhold: { type: 'tv-laererinnhold', opplegg: { <slug>: '<html>' } }. */
(() => {
  let innhold = null;
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
  async function deriveKey(pw, salt, iterations, usage) {
    const m = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, [usage]);
  }
  function vis() {
    document.querySelectorAll('.fasit-plass').forEach(el => {
      const html = innhold.opplegg[el.dataset.opplegg];
      if (html) el.innerHTML = `<details open><summary>Lærerveiledning og fasit</summary><div class="fasit">${html}</div></details>`;
    });
  }

  document.getElementById('unlock').addEventListener('submit', async e => {
    e.preventDefault();
    const f = document.getElementById('pw'), b = document.getElementById('unlockBtn'), err = document.getElementById('err');
    if (!window.crypto?.subtle) { err.textContent = 'Nettleseren kan ikke åpne innholdet her. Bruk en oppdatert nettleser og HTTPS.'; return; }
    b.disabled = true; b.textContent = 'Åpner …'; err.textContent = '';
    try {
      const r = await fetch('innhold.enc.json', { cache: 'no-cache' });
      if (!r.ok) throw Error('mangler');
      const C = await r.json();
      const key = await deriveKey(f.value, bytes(C.salt), C.iterations, 'decrypt'); f.value = '';
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(C.iv) }, key, bytes(C.data));
      const obj = JSON.parse(new TextDecoder().decode(plain));
      if (!obj || obj.type !== 'tv-laererinnhold') throw Error('Ugyldig innhold');
      innhold = obj;
      document.getElementById('lockForm').hidden = true; document.getElementById('unlocked').hidden = false;
      vis();
    } catch (x) {
      f.value = ''; b.disabled = false; b.textContent = 'Åpne lærerversjonen';
      err.textContent = x.message === 'mangler' ? 'Lærerversjonen er ikke lastet opp ennå.' : 'Feil passord, eller filen kunne ikke lastes. Prøv igjen.';
      f.focus();
    }
  });

  document.getElementById('rekey').addEventListener('submit', async e => {
    e.preventDefault();
    const p1 = document.getElementById('pw1'), p2 = document.getElementById('pw2'), err = document.getElementById('err2'), b = document.getElementById('rekeyBtn');
    if (p1.value !== p2.value) { err.textContent = 'Passordene er ikke like.'; return; }
    if (!innhold) { err.textContent = 'Lås opp først.'; return; }
    b.disabled = true; err.textContent = 'Lager filen …';
    try {
      const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iterations = 600000;
      const key = await deriveKey(p1.value, salt, iterations, 'encrypt'); p1.value = ''; p2.value = '';
      const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(innhold))));
      const fil = JSON.stringify({ version: 1, salt: b64(salt), iv: b64(iv), iterations, data: b64(data) });
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([fil], { type: 'application/json' })); a.download = 'innhold.enc.json'; a.click();
      err.textContent = 'Filen er lastet ned. Send den til Claude.';
    } catch (x) { err.textContent = 'Kunne ikke lage filen.'; }
    b.disabled = false;
  });
})();
