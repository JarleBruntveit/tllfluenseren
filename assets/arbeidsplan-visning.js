/* Viser en elevs arbeidsplan («arbeidsordre»). Brukes av /arbeidsplan/ (elevene) og som
   forhåndsvisning i kompetansemålsregnskapet. Planen er laget i registeret – her vises den bare.
   ArbeidsplanVisning.html(plan) */
(() => {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dato = d => { if (!d) return ''; const x = new Date(d + 'T12:00:00'); return x.toLocaleDateString('nb-NO', { weekday: 'short', day: 'numeric', month: 'short' }); };
  const trygg = u => /^(https:\/\/|\/)/.test(u || '') ? u : '';
  const lenke = (u, tekst) => trygg(u) ? `<a class="apLenke" href="${esc(trygg(u))}" target="_blank" rel="noopener">${esc(tekst)} ↗</a>` : '';
  const teamsLenke = u => lenke(u, 'Åpne i Teams');

  function rad(o) {
    return `<li class="apRad"><div><b>${esc(o.tittel)}</b>${o.prioritert ? ' <span class="apMerke">Viktig</span>' : ''}<div class="apMeta">${o.frist ? 'Frist ' + esc(dato(o.frist)) : 'Ingen frist'}${o.status === 'åpnet' ? ' · åpnet, ikke levert' : ''}</div></div>${teamsLenke(o.lenke)}</li>`;
  }
  /* Lange lister: vis de 5 første, resten bak «Vis alle». */
  const liste = l => l.length <= 6 ? `<ul class="apListe">${l.map(rad).join('')}</ul>`
    : `<ul class="apListe">${l.slice(0, 5).map(rad).join('')}</ul><details class="apMer"><summary>Vis ${l.length - 5} til</summary><ul class="apListe">${l.slice(5).map(rad).join('')}</ul></details>`;
  function oppdragKort(o) {
    const info = [o.sted && ['Sted', o.sted], o.utstyr && ['Utstyr', o.utstyr], o.start && ['Start', dato(o.start)], o.frist && ['Frist', dato(o.frist)], o.sammen && o.sammen.length && ['Sammen med', o.sammen.join(', ')]].filter(Boolean);
    return `<article class="apOppdrag${o.prioritet === 'Høy' ? ' hoy' : ''}"><div class="apType">${esc(o.type || 'Oppdrag')}${o.prioritet === 'Høy' ? ' · prioritert' : ''}</div><h3>${esc(o.tittel)}</h3>
      ${o.beskrivelse ? `<p>${esc(o.beskrivelse).replace(/\n/g, '<br>')}</p>` : ''}
      ${info.length ? `<dl>${info.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
      ${lenke(o.lenke, 'Åpne oppgaven')}</article>`;
  }
  function html(p) {
    const topp = p.topp || [], forfalt = p.forfalt || [], kommende = p.kommende || [], oppdrag = p.oppdrag || [];
    const tomt = !forfalt.length && !kommende.length && !oppdrag.length;
    const andel = p.teamsTotalt ? Math.round(100 * p.teamsLevert / p.teamsTotalt) : null;
    return `<div class="apPlan">
      <header class="apHead"><div><div class="apKicker">Arbeidsordre</div><h2>${esc(p.fornavn)}</h2></div><div class="apOppdatert">Oppdatert ${esc(new Date(p.generert).toLocaleDateString('nb-NO', { day: 'numeric', month: 'long' }))}</div></header>
      ${p.beskjed ? `<p class="apBeskjed"><b>Beskjed fra læreren:</b> ${esc(p.beskjed)}</p>` : ''}
      ${topp.length ? `<section class="apTopp"><h3>Gjør dette først</h3><ol>${topp.map(t => `<li><div><b>${esc(t.tittel)}</b><span>${esc(t.hvorfor)}</span></div>${t.lenke ? (t.kilde === 'teams' ? teamsLenke(t.lenke) : lenke(t.lenke, 'Åpne')) : ''}</li>`).join('')}</ol></section>` : ''}
      ${oppdrag.length ? `<section><h3 class="apH blaa">Dine oppdrag</h3><div class="apOppdragListe">${oppdrag.map(oppdragKort).join('')}</div></section>` : ''}
      ${forfalt.length ? `<section><h3 class="apH rod">Forfalt – lever så fort du kan <span>${forfalt.length}</span></h3>${liste(forfalt)}</section>` : ''}
      ${kommende.length ? `<section><h3 class="apH gul">Kommende frister <span>${kommende.length}</span></h3>${liste(kommende)}</section>` : ''}
      ${tomt ? '<p class="apAlt">Du har ingen oppgaver eller oppdrag som venter. Bra jobbet!</p>' : ''}
      ${andel !== null ? `<section class="apFremdrift"><div>Du har levert <b>${p.teamsLevert}</b> av ${p.teamsTotalt} oppgaver i Teams</div><div class="apBar" role="img" aria-label="${andel} prosent levert"><span style="width:${andel}%"></span></div></section>` : ''}
      <a class="apKost" href="/yff/den-gyldne-kost/"><span aria-hidden="true">🧹</span><div><b>Ferdig med alt?</b> Finn en kost og kost til du får beskjed – eller spør læreren om neste oppdrag. Les om Den gyldne kost →</div></a>
    </div>`;
  }
  window.ArbeidsplanVisning = { html };
})();
