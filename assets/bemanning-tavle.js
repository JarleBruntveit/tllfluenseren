/* Bemanningstavle – lager HTML for tavla (skjerm og A3-utskrift).
   BemanningTavle.html({ tittel, undertittel, beskjed, oppdrag: [{ tittel, type, sted, utstyr, frist, grupper: [[navn]] }], ledige: [navn], fot })
   BemanningTavle.skrivUt(html, tittel) – skriver ut bare tavla, A3 liggende. */
(() => {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dato = d => d ? `${d.slice(8, 10)}.${d.slice(5, 7)}` : '';
  function html(t) {
    const kort = (t.oppdrag || []).map((o, i) => {
      const grupper = (o.grupper || []).filter(g => g.length);
      const info = [o.sted && `<b>Sted:</b> ${esc(o.sted)}`, o.utstyr && `<b>Utstyr:</b> ${esc(o.utstyr)}`, o.frist && `<b>Frist:</b> ${dato(o.frist)}`].filter(Boolean).join(' · ');
      return `<article class="btKort btFarge${(i % 6) + 1}"><header>${o.type ? `<div class="btType">${esc(o.type)}</div>` : ''}<h3>${esc(o.tittel)}</h3></header>
        ${info ? `<div class="btInfo">${info}</div>` : ''}
        <div class="btGrupper">${grupper.length ? grupper.map((g, gi) => `<div class="btGruppe">${grupper.length > 1 ? `<small>${o.gruppeNavn ? esc(o.gruppeNavn) : 'Lag'} ${gi + 1}</small>` : ''}<div class="btNavn">${g.map(n => `<span>${esc(n)}</span>`).join('')}</div></div>`).join('') : '<div class="btTom">Ingen tildelt ennå</div>'}</div></article>`;
    }).join('');
    const ledige = t.ledige && t.ledige.length ? `<article class="btKort btKost"><header><div class="btType">Ferdig eller uten oppdrag?</div><h3>Finn en kost 🧹</h3></header><div class="btInfo">Kost til du får beskjed – eller spør læreren om neste oppdrag.</div><div class="btGrupper"><div class="btGruppe"><div class="btNavn">${t.ledige.map(n => `<span>${esc(n)}</span>`).join('')}</div></div></div></article>` : '';
    const antall = (t.oppdrag || []).length + (ledige ? 1 : 0);
    return `<div class="bTavle btPrint${antall > 8 ? ' btMange' : ''}">
      <div class="btHead"><h2>${esc(t.tittel || 'Bemanningsplan')}</h2>${t.undertittel ? `<div class="btSub">${esc(t.undertittel)}</div>` : ''}</div>
      ${t.beskjed ? `<p class="btBeskjed">${esc(t.beskjed)}</p>` : ''}
      <div class="btGrid">${kort}${ledige}</div>
      <div class="btFot"><span>${esc(t.fot || 'TLLfluenseren · Bemanningsplan')}</span><span>Skrevet ut ${new Date().toLocaleDateString('nb-NO')}</span></div></div>`;
  }
  /* Skriver ut i en egen ramme, så bare tavla kommer med (A3 liggende). */
  function skrivUt(innhold, tittel) {
    const f = document.createElement('iframe');
    f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    document.body.appendChild(f);
    const d = f.contentDocument;
    d.open();
    d.write(`<!doctype html><html lang="nb"><head><meta charset="utf-8"><title>${esc(tittel || 'Bemanningsplan')}</title><link rel="stylesheet" href="/assets/bemanning-tavle.css?v=1"><style>@page{size:A3 landscape;margin:10mm}html,body{margin:0;background:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}.bTavle{padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.bTavle .btGrid{grid-template-columns:repeat(4,1fr)}.bTavle.btMange .btGrid{grid-template-columns:repeat(5,1fr)}.bTavle .btHead h2{font-size:38px}html,body{height:100%}.bTavle{min-height:100%;display:flex;flex-direction:column}.bTavle .btGrid{flex:1;grid-auto-rows:1fr}.bTavle .btNavn{font-size:26px}.bTavle .btKort header h3{font-size:22px}.bTavle.btMange .btNavn{font-size:21px}</style></head><body>${innhold}</body></html>`);
    d.close();
    const kjor = () => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 2000); };
    const css = d.querySelector('link');
    if (css.sheet) setTimeout(kjor, 50); else { css.onload = () => setTimeout(kjor, 50); setTimeout(() => { if (f.isConnected && !css.sheet) kjor(); }, 1500); }
  }
  window.BemanningTavle = { html, skrivUt };
})();
