/* Tegner utstyrslisten med filter og «Har vi»-avkryssing (lagres bare i nettleseren). */
(function () {
  const U = window.VG1_UTSTYR || [];
  const liste = document.getElementById('liste'), sum = document.querySelector('.ut-sum');
  const filterEl = document.querySelector('.ut-filter'), mangler = document.getElementById('bare-mangler');
  const NOKKEL = 'yff-vg1-utstyr-har';
  const KILDE = { skolen: 'Skolen har', gratis: 'Gratis', lan: 'Lånes', kjop: 'Kjøpes', elev: 'Elevene har' };
  const FILTER = ['Alle', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'Brusspillet'];
  const NAVN = { M1: 'M1 Varemottaket', M2: 'M2 Plukkløpet', M3: 'M3 Eggtesten', M4: 'M4 Byggepallen', M5: 'M5 Lasteplanen', M6: 'M6 Kunden ringer', Brusspillet: 'Brusspillet' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let har = {};
  try { har = JSON.parse(localStorage.getItem(NOKKEL) || '{}') || {}; } catch (e) { har = {}; }
  const start = new URLSearchParams(location.search).get('modul');
  let valgt = FILTER.includes(start) ? start : 'Alle';

  filterEl.innerHTML = FILTER.map(f => `<button type="button" data-f="${f}" aria-pressed="${f === valgt}">${esc(f === 'Alle' ? 'Alle' : NAVN[f])}</button>`).join('');
  filterEl.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    valgt = b.dataset.f;
    filterEl.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    tegn();
  });
  mangler.addEventListener('change', tegn);
  document.getElementById('nullstill').addEventListener('click', () => { har = {}; lagre(); tegn(); });

  function lagre() { try { localStorage.setItem(NOKKEL, JSON.stringify(har)); } catch (e) {} }

  function rad(u) {
    return `<label class="ut-rad${har[u.id] ? ' har' : ''}"><input type="checkbox" data-id="${u.id}"${har[u.id] ? ' checked' : ''} aria-label="Har vi: ${esc(u.navn)}">
      <span><span class="ut-navn">${esc(u.navn)}</span> <span class="ut-tag ${u.krav}">${u.krav === 'ma' ? 'Må ha' : 'Fint å ha'}</span>
      <span class="ut-info" style="display:block"><b>${esc(u.antall)}</b> · <b>${KILDE[u.kilde]}:</b> ${esc(u.hvor)} · ${u.moduler.map(esc).join(', ')}</span></span></label>`;
  }

  function tegn() {
    const utvalg = U.filter(u => valgt === 'Alle' || u.moduler.includes(valgt));
    const vis = utvalg.filter(u => !mangler.checked || !har[u.id]);
    const maHa = utvalg.filter(u => u.krav === 'ma'), maMangler = maHa.filter(u => !har[u.id]);
    sum.innerHTML = maMangler.length
      ? `Dere mangler <b>${maMangler.length}</b> av ${maHa.length} ting som må til${valgt === 'Alle' ? '' : ' for ' + esc(NAVN[valgt])}.`
      : `Dere har alt som må til${valgt === 'Alle' ? '' : ' for ' + esc(NAVN[valgt])}.`;
    const grupper = [['ma', 'Må ha'], ['fint', 'Fint å ha']];
    liste.innerHTML = grupper.map(([k, t]) => {
      const r = vis.filter(u => u.krav === k);
      return r.length ? `<section class="ut-gruppe"><h2>${t}</h2>${r.map(rad).join('')}</section>` : '';
    }).join('') || '<p class="v1-panel">Dere har alt i dette utvalget.</p>';
    liste.querySelectorAll('input[data-id]').forEach(i => i.addEventListener('change', () => {
      if (i.checked) har[i.dataset.id] = true; else delete har[i.dataset.id];
      lagre(); tegn();
      const ny = liste.querySelector(`input[data-id="${i.dataset.id}"]`); if (ny) ny.focus();
    }));
  }
  tegn();
})();
