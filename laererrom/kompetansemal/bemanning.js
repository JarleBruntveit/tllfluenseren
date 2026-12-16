/* Bemanning – fane i kompetansemålsregnskapet.
   Leser Teams-eksporten, lar læreren tildele oppdrag og lager én kryptert arbeidsplan per elev.
   Planene publiseres som /arbeidsplan/planer.enc.js. Hver plan er kryptert med elevens egen kode,
   så filen inneholder ingen lesbare navn. Alt annet blir i det krypterte registeret. */
(() => {
  'use strict';
  const K = window.KMR; if (!K) return;
  const { $, esc, uid, idag, naa, datoTxt, normNavn, foreslaElev, endret, modal } = K;
  const S = () => K.S, B = () => K.S.data.bemanning;
  const ITER = 300000;
  const TYPER = ['Praktisk', 'Prosjekt', 'Teori', 'Ungdomsbedrift', 'YFF', 'Annet'];
  const ORD = ['PALL', 'TRUCK', 'KRAN', 'LAST', 'GODS', 'HYLLE', 'RAMPE', 'KASSE', 'KROK', 'STROPP', 'TERMINAL', 'LAGER', 'RUTE', 'BIL', 'HENGER', 'SJAKKEL', 'WIRE', 'KOST', 'FRAKT', 'ORDRE'];
  const KODETEGN = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let V = 'oversikt', ventende = null, melding = '';

  /* ---------- Hjelpere ---------- */
  const aktive = () => S().data.elever.filter(e => e.aktiv);
  const levert = s => s === 'levert' || s === 'levert sent';
  const uke = d => { const t = new Date(d + 'T12:00:00'); t.setDate(t.getDate() + 3 - (t.getDay() + 6) % 7); const f = new Date(t.getFullYear(), 0, 4); return 1 + Math.round(((t - f) / 864e5 - 3 + (f.getDay() + 6) % 7) / 7); };
  const pluss = (d, n) => { const x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
  function fornavnMap() {
    const el = aktive(), m = {};
    const forst = e => e.navn.trim().split(/\s+/)[0];
    el.forEach(e => {
      const f = forst(e), like = el.filter(x => forst(x).toLocaleLowerCase('nb') === f.toLocaleLowerCase('nb'));
      const deler = e.navn.trim().split(/\s+/);
      m[e.id] = like.length > 1 && deler.length > 1 ? `${f} ${deler[deler.length - 1][0]}.` : f;
    });
    return m;
  }
  function teamsFor(elevId) {
    const T = B().teams; if (!T) return { forfalt: [], kommende: [], levert: 0, totalt: 0 };
    const st = T.status[elevId] || {}, i = idag(), forfalt = [], kommende = []; let lev = 0, tot = 0;
    T.oppgaver.forEach(o => {
      const s = st[o.key]; if (!s || o.avsluttet) return;
      tot++; if (levert(s)) { lev++; return; }
      const x = { tittel: o.tittel, frist: o.frist, lenke: o.lenke, prioritert: !!o.prioritert, status: s };
      (o.frist && o.frist < i ? forfalt : kommende).push(x);
    });
    forfalt.sort((a, b) => (b.prioritert - a.prioritert) || b.frist.localeCompare(a.frist));
    kommende.sort((a, b) => (b.prioritert - a.prioritert) || (a.frist || '9').localeCompare(b.frist || '9'));
    return { forfalt, kommende, levert: lev, totalt: tot };
  }
  const oppdragFor = id => B().oppdrag.filter(o => !o.arkivert && o.tildelt[id] != null && !(o.ferdig || []).includes(id));
  function lagPlan(e, fm) {
    const t = teamsFor(e.id), i = idag();
    const opp = oppdragFor(e.id).sort((a, b) => ((b.prioritet === 'Høy') - (a.prioritet === 'Høy')) || (a.frist || '9').localeCompare(b.frist || '9')).map(o => ({
      tittel: o.tittel, type: o.type, beskrivelse: o.beskrivelse, sted: o.sted, utstyr: o.utstyr, lenke: o.lenke, start: o.start, frist: o.frist, prioritet: o.prioritet,
      sammen: Object.keys(o.tildelt).filter(x => x !== e.id && o.tildelt[x] === o.tildelt[e.id] && fm[x] && !(o.ferdig || []).includes(x)).map(x => fm[x])
    }));
    // «Gjør dette først»: prioriterte oppdrag → oppgaver merket viktig → frist innen 7 dager → forfalte (nyeste først) → resten av oppdragene
    const kand = [];
    opp.filter(o => o.prioritet === 'Høy').forEach(o => kand.push({ kilde: 'oppdrag', tittel: o.tittel, lenke: o.lenke, hvorfor: o.frist ? 'Prioritert oppdrag · frist ' + datoTxt(o.frist).slice(0, 5) : 'Prioritert oppdrag' }));
    t.forfalt.concat(t.kommende).filter(o => o.prioritert).forEach(o => kand.push({ kilde: 'teams', tittel: o.tittel, lenke: o.lenke, hvorfor: 'Viktig – merket av læreren' + (o.frist ? ' · frist ' + datoTxt(o.frist).slice(0, 5) : '') }));
    t.kommende.filter(o => o.frist && o.frist <= pluss(i, 7)).forEach(o => kand.push({ kilde: 'teams', tittel: o.tittel, lenke: o.lenke, hvorfor: 'Frist ' + datoTxt(o.frist).slice(0, 5) }));
    t.forfalt.forEach(o => kand.push({ kilde: 'teams', tittel: o.tittel, lenke: o.lenke, hvorfor: 'Forfalt ' + datoTxt(o.frist).slice(0, 5) }));
    opp.forEach(o => kand.push({ kilde: 'oppdrag', tittel: o.tittel, lenke: o.lenke, hvorfor: o.frist ? 'Oppdrag · frist ' + datoTxt(o.frist).slice(0, 5) : 'Oppdrag' }));
    const sett = new Set(), topp = [];
    kand.forEach(k => { if (topp.length < 3 && !sett.has(k.tittel)) { sett.add(k.tittel); topp.push(k); } });
    return { v: 1, fornavn: fm[e.id], generert: naa(), beskjed: B().beskjed || '', topp, oppdrag: opp, forfalt: t.forfalt, kommende: t.kommende, teamsLevert: t.levert, teamsTotalt: t.totalt };
  }
  function nyKode() {
    const r = crypto.getRandomValues(new Uint32Array(7));
    let k = ORD[r[0] % ORD.length] + '-';
    for (let i = 1; i < 7; i++) k += KODETEGN[r[i] % KODETEGN.length];
    const brukt = Object.values(B().koder);
    return brukt.includes(k) ? nyKode() : k;
  }
  const normKode = k => String(k || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const planUrl = k => `${location.origin}/arbeidsplan/#${k}`;

  /* ---------- Ramme ---------- */
  const DELER = [['oversikt', 'Oversikt'], ['teams', 'Teams-oppgaver'], ['oppdrag', 'Oppdrag'], ['tavle', 'Tavle (A3)'], ['publiser', 'Publiser til elevene']];
  function tegn() {
    const view = $('#view');
    view.innerHTML = `<h2>Bemanning</h2>
      <p class="muted">Som i en bedrift: hver elev får sin egen arbeidsordre med det som mangler i Teams og oppdragene du tildeler. Elevene ser planen på <b>tllfluenseren.no/arbeidsplan</b> med sin personlige kode.</p>
      <nav class="tabs subTabs" aria-label="Deler av bemanning">${DELER.map(([k, t]) => `<button type="button" data-bem="${k}" ${V === k ? 'aria-current="page"' : ''}>${t}</button>`).join('')}</nav>
      ${melding ? `<p class="status ok" role="status">${esc(melding)}</p>` : ''}
      <div id="bemView"></div>`;
    melding = '';
    ({ oversikt: tegnOversikt, teams: tegnTeams, oppdrag: tegnOppdrag, tavle: tegnTavle, publiser: tegnPubliser })[V]();
  }

  /* ---------- Oversikt ---------- */
  function tegnOversikt() {
    const W = $('#bemView'), T = B().teams, el = aktive(), fm = fornavnMap();
    const gammel = T && T.importert && (Date.now() - new Date(T.importert)) > 7 * 864e5;
    W.innerHTML = `
      <div class="bemStat">
        <div class="card"><h3>Teams</h3>${T ? `<p>Lest inn ${esc(new Date(T.importert).toLocaleDateString('nb-NO'))}<br><span class="muted">${T.oppgaver.filter(o => !o.avsluttet).length} aktive av ${T.oppgaver.length} oppgaver</span></p>` : '<p class="muted">Ikke lest inn ennå.</p>'}<button type="button" class="btn sec small" data-bem="teams">${T ? 'Les inn ny eksport' : 'Les inn Teams-eksport'}</button></div>
        <div class="card"><h3>Oppdrag</h3><p>${B().oppdrag.filter(o => !o.arkivert).length} aktive</p><button type="button" class="btn sec small" data-bem-nytt="1">+ Nytt oppdrag</button></div>
        <div class="card"><h3>Publisert</h3><p>${B().publisert ? esc(new Date(B().publisert).toLocaleString('nb-NO', { dateStyle: 'short', timeStyle: 'short' })) : '<span class="muted">Ikke ennå</span>'}</p><button type="button" class="btn sec small" data-bem="publiser">Til publisering</button></div>
      </div>
      ${gammel ? '<p class="status warn">Teams-eksporten er mer enn en uke gammel. Les inn en ny før du publiserer, så elevene ikke ser oppgaver de allerede har levert.</p>' : ''}
      ${!el.length ? '<p class="status warn">Du har ingen aktive elever ennå. Les inn Teams-eksporten – da kan du legge til elevene derfra.</p>' : `
      <div class="tblWrap"><table class="ovTbl bemTbl"><thead><tr><th>Elev</th><th>Forfalt</th><th>Kommende</th><th>Oppdrag</th><th>Gjør dette først</th><th></th></tr></thead><tbody>
      ${el.map(e => { const p = lagPlan(e, fm); return `<tr><th scope="row">${esc(e.navn)}</th><td class="${p.forfalt.length >= 5 ? 'k-lav' : p.forfalt.length ? 'k-mid' : 'k-hoy'}">${p.forfalt.length}</td><td>${p.kommende.length}</td><td>${p.oppdrag.length ? p.oppdrag.map(o => esc(o.tittel)).join('<br>') : '<span class="muted">–</span>'}</td><td>${p.topp.length ? esc(p.topp[0].tittel) : '<span class="muted">Ingenting – finn en kost 🧹</span>'}</td><td class="nowrap"><button type="button" class="btn sec small" data-bem-plan="${e.id}">Se planen</button></td></tr>`; }).join('')}
      </tbody></table></div>
      <p class="muted">«Forfalt» teller oppgaver som ikke er levert innen fristen, også de som bare er åpnet. Oppgaver du har avsluttet under «Teams-oppgaver», telles ikke.</p>`}`;
  }
  function visPlan(id) {
    const e = S().data.elever.find(x => x.id === id), p = lagPlan(e, fornavnMap());
    const d = $('#modal');
    d.innerHTML = `<div class="mForm"><p class="muted" style="margin-top:0">Slik ser ${esc(e.navn)} planen når den er publisert.</p>${window.ArbeidsplanVisning.html(p)}
      ${oppdragFor(id).length ? `<h3 class="mt">Merk oppdrag som ferdig</h3><div class="actions">${oppdragFor(id).map(o => `<button type="button" class="btn sec small" data-ferdig="${o.id}" data-elev="${id}">✓ ${esc(o.tittel)}</button>`).join('')}</div>` : ''}
      <div class="actions"><button type="button" class="btn" data-lukk>Lukk</button></div></div>`;
    d.showModal();
  }

  /* ---------- Teams ---------- */
  function tegnTeams(feil) {
    const W = $('#bemView'), T = B().teams;
    if (ventende) return tegnKobling(feil);
    const oppg = T ? T.oppgaver.slice().sort((a, b) => (b.frist || '').localeCompare(a.frist || '')) : [];
    const ant = o => { let l = 0, t = 0; Object.values(T.status).forEach(st => { if (st[o.key]) { t++; if (levert(st[o.key])) l++; } }); return [l, t]; };
    W.innerHTML = `
      <section class="card"><h3>Les inn Teams-eksporten</h3>
        <p class="muted">I Teams: <b>Karakterer</b> → <b>Eksporter til Excel</b>. Dra filen hit. Filen leses bare her i nettleseren og lagres kryptert i registeret. Hver innlesing erstatter statusene fra forrige gang, men beholder det du har merket som avsluttet eller viktig.</p>
        <div class="drop" id="bemDrop"><p>Slipp Excel-filen (.xlsx) eller CSV her</p><button type="button" class="btn sec small" id="bemVelg">Velg fil …</button><input type="file" id="bemFil" accept=".xlsx,.csv,.tsv,.txt" hidden></div>
        ${feil ? `<p class="status bad" role="alert">${esc(feil)}</p>` : ''}
        ${T ? `<p class="muted">Sist lest inn: ${esc(T.filnavn || '')} · ${esc(new Date(T.importert).toLocaleString('nb-NO', { dateStyle: 'short', timeStyle: 'short' }))}</p>` : ''}</section>
      ${T ? `<section class="card"><h3>Oppgaver fra Teams</h3>
        <p class="muted"><b>Avslutt</b> oppgaver som ikke lenger skal leveres – da forsvinner de fra elevenes planer. <b>Viktig</b> løfter oppgaven øverst i «Gjør dette først».</p>
        <form class="actions" id="bemAvslutt"><label class="inline" for="bemFor">Avslutt alle med frist før</label><input type="date" id="bemFor" value="${pluss(idag(), -21)}" style="width:auto"><button class="btn sec small" type="submit">Avslutt</button><button class="btn sec small" type="button" id="bemAktiverAlle">Gjør alle aktive igjen</button></form>
        <div class="tblWrap"><table class="ovTbl"><thead><tr><th>Oppgave</th><th>Frist</th><th>Levert</th><th>Viktig</th><th>Status</th></tr></thead><tbody>
        ${oppg.map(o => { const [l, t] = ant(o); return `<tr class="${o.avsluttet ? 'ferdig' : ''}"><th scope="row" style="white-space:normal">${esc(o.tittel)}</th><td class="nowrap">${o.frist ? datoTxt(o.frist) : '–'}</td><td class="nowrap">${l} / ${t}</td><td><label class="chk"><input type="checkbox" data-viktig="${esc(o.key)}" ${o.prioritert ? 'checked' : ''} ${o.avsluttet ? 'disabled' : ''}> Viktig</label></td><td><button type="button" class="btn sec small" data-avslutt="${esc(o.key)}">${o.avsluttet ? 'Avsluttet – gjenåpne' : 'Aktiv – avslutt'}</button></td></tr>`; }).join('')}
        </tbody></table></div></section>` : ''}`;
    const fil = $('#bemFil'), drop = $('#bemDrop');
    $('#bemVelg').addEventListener('click', () => fil.click());
    fil.addEventListener('change', () => { if (fil.files[0]) lesFil(fil.files[0]); });
    drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('on'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('on'));
    drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('on'); if (e.dataTransfer.files[0]) lesFil(e.dataTransfer.files[0]); });
    if (T) {
      $('#bemAvslutt').addEventListener('submit', e => { e.preventDefault(); const f = $('#bemFor').value; if (!f) return; let n = 0; T.oppgaver.forEach(o => { if (o.frist && o.frist < f && !o.avsluttet) { o.avsluttet = true; n++; } }); endret(`Bemanning: avsluttet ${n} Teams-oppgaver med frist før ${datoTxt(f)}`); melding = `Avsluttet ${n} oppgaver.`; tegn(); });
      $('#bemAktiverAlle').addEventListener('click', () => { T.oppgaver.forEach(o => { o.avsluttet = false; }); endret('Bemanning: alle Teams-oppgaver aktive'); tegn(); });
    }
  }
  async function lesFil(f) {
    try {
      const r = await window.TeamsEksport.les(f);
      ventende = { filnavn: f.name, ...r, valg: {} };
      const tom = !S().data.elever.length;
      r.elever.forEach(e => { const fs = foreslaElev(e.navn); ventende.valg[e.navn] = fs.id || (tom ? 'ny' : ''); ventende['sikker_' + e.navn] = fs.sikker; });
      tegnTeams();
    } catch (x) { ventende = null; tegnTeams(x.message || 'Klarte ikke å lese filen.'); }
  }
  function tegnKobling(feil) {
    const W = $('#bemView'), P = ventende, el = S().data.elever;
    const usikre = P.elever.filter(e => !P['sikker_' + e.navn]).length;
    W.innerHTML = `<section class="card"><h3>Koble elevene i Teams-filen</h3>
      <p>Fant <b>${P.elever.length}</b> elever og <b>${P.oppgaver.length}</b> oppgaver i ${esc(P.filnavn)}. ${usikre ? `Sjekk de ${usikre} som er merket.` : 'Alle elevene ble koblet automatisk.'}</p>
      <form id="bemKobl"><div class="tblWrap"><table class="ovTbl"><thead><tr><th>Navn i Teams</th><th>Elev i registeret</th></tr></thead><tbody>
      ${P.elever.map((e, i) => `<tr class="${P['sikker_' + e.navn] ? '' : 'sjekk'}"><th scope="row">${esc(e.navn)}${P['sikker_' + e.navn] ? '' : ' <span class="tag">sjekk</span>'}</th><td><select data-i="${i}" aria-label="Elev for ${esc(e.navn)}">
        <option value="">– velg –</option><option value="ny" ${P.valg[e.navn] === 'ny' ? 'selected' : ''}>+ Legg til som ny elev</option><option value="hopp" ${P.valg[e.navn] === 'hopp' ? 'selected' : ''}>Hopp over</option>
        ${el.map(x => `<option value="${x.id}" ${P.valg[e.navn] === x.id ? 'selected' : ''}>${esc(x.navn)}${x.aktiv ? '' : ' (deaktivert)'}</option>`).join('')}</select></td></tr>`).join('')}
      </tbody></table></div>
      ${feil ? `<p class="status bad" role="alert">${esc(feil)}</p>` : ''}
      <div class="actions"><button class="btn" type="submit">Lagre innlesingen</button><button class="btn sec" type="button" id="bemAvbryt">Avbryt</button><button class="btn sec small" type="button" id="bemAlleNye">Sett alle uten valg til «ny elev»</button></div></form>
      <p class="muted">Nye elever legges inn med fullt navn fra Teams i klassen ${esc((el[el.length - 1] || {}).klasse || '2TLLB')}. Navnet i Teams huskes, så neste innlesing kobles automatisk.</p></section>`;
    $('#bemAvbryt').addEventListener('click', () => { ventende = null; tegnTeams(); });
    $('#bemAlleNye').addEventListener('click', () => { W.querySelectorAll('select[data-i]').forEach(s => { if (!s.value) s.value = 'ny'; }); });
    $('#bemKobl').addEventListener('submit', e => {
      e.preventDefault();
      const sel = [...W.querySelectorAll('select[data-i]')], mangler = sel.filter(s => !s.value);
      if (mangler.length) { sel.forEach(s => { P.valg[P.elever[+s.dataset.i].navn] = s.value; }); return tegnKobling(`Velg elev, «ny elev» eller «hopp over» for ${mangler.length} ${mangler.length === 1 ? 'navn' : 'navn'}.`); }
      lagreImport(sel.map(s => [P.elever[+s.dataset.i], s.value]));
    });
  }
  function lagreImport(par) {
    const P = ventende, D = S().data, kl = (D.elever[D.elever.length - 1] || {}).klasse || '2TLLB';
    const gml = B().teams, gmlOpp = {}; (gml ? gml.oppgaver : []).forEach(o => { gmlOpp[o.key] = o; });
    const idFor = {}; let nye = 0;
    par.forEach(([te, v]) => {
      if (v === 'hopp') return;
      let el;
      if (v === 'ny') { el = D.elever.find(x => normNavn(x.navn) === normNavn(te.navn)); if (!el) { el = { id: uid(), navn: te.navn.slice(0, 80), klasse: kl, aktiv: true, opprettet: naa() }; D.elever.push(el); nye++; } }
      else el = D.elever.find(x => x.id === v);
      if (!el) return;
      const n = normNavn(te.navn); el.rapportNavn = el.rapportNavn || []; if (normNavn(el.navn) !== n && !el.rapportNavn.includes(n)) el.rapportNavn.push(n);
      idFor[te.navn] = el.id;
    });
    const status = {};
    P.rader.forEach(r => { const id = idFor[r.navn]; if (!id) return; (status[id] = status[id] || {})[r.key] = r.status; });
    const oppgaver = P.oppgaver.map(o => ({ ...o, avsluttet: gmlOpp[o.key] ? !!gmlOpp[o.key].avsluttet : false, prioritert: gmlOpp[o.key] ? !!gmlOpp[o.key].prioritert : false }));
    B().teams = { importert: naa(), filnavn: P.filnavn, oppgaver, status };
    ventende = null;
    endret(`Bemanning: leste inn Teams-eksport (${oppgaver.length} oppgaver, ${Object.keys(status).length} elever${nye ? `, ${nye} nye elever` : ''})`);
    melding = `Teams-eksporten er lest inn: ${oppgaver.length} oppgaver for ${Object.keys(status).length} elever.${nye ? ` ${nye} nye elever er lagt til.` : ''} Avslutt gjerne gamle oppgaver som ikke skal leveres lenger.`;
    tegn();
  }

  /* ---------- Oppdrag ---------- */
  function tegnOppdrag() {
    const W = $('#bemView'), fm = fornavnMap();
    const liste = B().oppdrag.slice().sort((a, b) => (a.arkivert - b.arkivert) || (a.frist || '9').localeCompare(b.frist || '9'));
    const navnListe = o => { const g = grupper(o, fm); return g.length ? g.map((x, i) => (g.length > 1 ? `<b>Lag ${i + 1}:</b> ` : '') + x.map(esc).join(', ')).join('<br>') : '<span class="muted">Ingen tildelt</span>'; };
    W.innerHTML = `<div class="actions"><button type="button" class="btn" data-bem-nytt="1">+ Nytt oppdrag</button></div>
      <p class="muted">Oppdrag er prosjekter og praktiske oppgaver som ikke ligger i Teams, for eksempel «Sikring av last – betongrør». Del elevene i lag, så ser hver elev hvem de jobber sammen med.</p>
      ${liste.length ? `<div class="vList">${liste.map(o => `<div class="vItem ${o.arkivert ? 'lukket' : ''}"><div class="vTop"><span class="tag">${esc(o.type)}</span><div><b>${esc(o.tittel)}</b>${o.prioritet === 'Høy' ? ' <span class="tag">Prioritert</span>' : ''}${o.paaTavla === false ? ' <span class="tag">Ikke på tavla</span>' : ''}<div class="muted small">${[o.sted, o.start && 'start ' + datoTxt(o.start), o.frist && 'frist ' + datoTxt(o.frist), (o.ferdig || []).length && (o.ferdig.length + ' ferdig')].filter(Boolean).map(esc).join(' · ')}</div></div>
        <div class="vKnapper"><button type="button" class="btn sec small" data-bem-endre="${o.id}">Endre</button><button type="button" class="btn sec small" data-bem-arkiv="${o.id}">${o.arkivert ? 'Gjenåpne' : 'Arkiver'}</button><button type="button" class="btn danger small" data-bem-slett="${o.id}">Slett</button></div></div><p>${navnListe(o)}</p></div>`).join('')}</div>` : '<p class="status warn">Ingen oppdrag ennå.</p>'}
      <p class="muted">Arkiverte oppdrag vises ikke for elevene eller på tavla, men ligger her til senere bruk.</p>`;
  }
  function grupper(o, fm) {
    const g = {}; Object.entries(o.tildelt).forEach(([id, nr]) => { if (fm[id]) (g[nr] = g[nr] || []).push(fm[id]); });
    return Object.keys(g).sort((a, b) => a - b).map(k => g[k].sort((a, b) => a.localeCompare(b, 'nb')));
  }
  function skjemaOppdrag(id) {
    const o = id ? B().oppdrag.find(x => x.id === id) : { tittel: '', type: 'Praktisk', beskrivelse: '', sted: '', utstyr: '', lenke: '', start: idag(), frist: '', prioritet: 'Normal', tildelt: {}, ferdig: [], paaTavla: true };
    const el = aktive(), lagOpt = v => `<option value="">–</option>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option value="${n}" ${+v === n ? 'selected' : ''}>Lag ${n}</option>`).join('')}`;
    const f = modal(`<h2>${id ? 'Endre oppdrag' : 'Nytt oppdrag'}</h2>
      <label for="oT">Tittel</label><input id="oT" name="tittel" value="${esc(o.tittel)}" maxlength="120" required>
      <div class="grid2 tight"><div><label for="oTy">Type</label><select id="oTy" name="type">${TYPER.map(t => `<option ${o.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
        <div><label for="oP">Prioritet</label><select id="oP" name="prioritet"><option ${o.prioritet !== 'Høy' ? 'selected' : ''}>Normal</option><option ${o.prioritet === 'Høy' ? 'selected' : ''}>Høy</option></select></div></div>
      <label for="oB">Hva skal gjøres? (eleven ser dette)</label><textarea id="oB" name="beskrivelse" rows="3" maxlength="800">${esc(o.beskrivelse)}</textarea>
      <div class="grid2 tight"><div><label for="oS">Sted</label><input id="oS" name="sted" value="${esc(o.sted)}" maxlength="80" placeholder="Lageret, verkstedet …"></div><div><label for="oU">Utstyr</label><input id="oU" name="utstyr" value="${esc(o.utstyr)}" maxlength="120" placeholder="Stropper, kantbeskytter …"></div></div>
      <div class="grid2 tight"><div><label for="oSt">Start</label><input id="oSt" type="date" name="start" value="${esc(o.start || '')}"></div><div><label for="oF">Frist</label><input id="oF" type="date" name="frist" value="${esc(o.frist || '')}"></div></div>
      <label for="oL">Lenke (valgfritt, f.eks. øvelsen på TLLfluenseren)</label><input id="oL" name="lenke" value="${esc(o.lenke)}" maxlength="400" placeholder="/truck/praksis/?ovelse=…">
      <label class="chk"><input type="checkbox" name="tavla" ${o.paaTavla !== false ? 'checked' : ''}> Vis på tavla (A3)</label>
      <h3 class="mt">Hvem skal gjøre det?</h3>
      <div class="actions"><button type="button" class="btn sec small" data-alle="1">Alle i lag 1</button><button type="button" class="btn sec small" data-fordel="2">Fordel valgte i par</button><button type="button" class="btn sec small" data-fordel="3">Fordel valgte i lag på 3</button><button type="button" class="btn sec small" data-ingen="1">Fjern alle</button></div>
      <div class="medl">${el.map(e => `<div class="medlRad"><span>${esc(e.navn)}</span><div class="actions" style="flex-wrap:nowrap"><select name="lag" data-elev="${e.id}" aria-label="Lag for ${esc(e.navn)}">${lagOpt(o.tildelt[e.id])}</select><label class="chk" style="white-space:nowrap"><input type="checkbox" name="ferdig" value="${e.id}" ${(o.ferdig || []).includes(e.id) ? 'checked' : ''}> Ferdig</label></div></div>`).join('') || '<p class="muted">Ingen aktive elever.</p>'}</div>
      <p class="err" role="alert"></p>
      <div class="actions"><button class="btn" type="submit">Lagre oppdrag</button><button class="btn sec" value="avbryt" formnovalidate>Avbryt</button></div>`, f => {
      const E = f.elements, t = E.tittel.value.trim();
      if (!t) return false;
      const lenke = E.lenke.value.trim();
      if (lenke && !/^(https:\/\/|\/)/.test(lenke)) { f.querySelector('.err').textContent = 'Lenken må starte med https:// eller /'; return false; }
      const tildelt = {}; f.querySelectorAll('select[name=lag]').forEach(s => { if (s.value) tildelt[s.dataset.elev] = +s.value; });
      Object.assign(o, { tittel: t, type: E.type.value, prioritet: E.prioritet.value, beskrivelse: E.beskrivelse.value.trim(), sted: E.sted.value.trim(), utstyr: E.utstyr.value.trim(), start: E.start.value, frist: E.frist.value, lenke, paaTavla: E.tavla.checked, tildelt, ferdig: [...f.querySelectorAll('input[name=ferdig]:checked')].map(c => c.value) });
      if (!id) { o.id = uid(); o.opprettet = naa(); B().oppdrag.push(o); }
      endret(`Bemanning: ${id ? 'endret' : 'nytt'} oppdrag «${t}»`); melding = `Oppdraget «${t}» er lagret.`; tegn();
    });
    f.addEventListener('click', e => {
      const sel = [...f.querySelectorAll('select[name=lag]')];
      if (e.target.closest('[data-alle]')) sel.forEach(s => { s.value = '1'; });
      if (e.target.closest('[data-ingen]')) sel.forEach(s => { s.value = ''; });
      const fd = e.target.closest('[data-fordel]');
      if (fd) {
        const n = +fd.dataset.fordel; let valgt = sel.filter(s => s.value);
        if (!valgt.length) valgt = sel;
        const r = crypto.getRandomValues(new Uint32Array(valgt.length));
        valgt = valgt.map((s, i) => [r[i], s]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
        const lag = Math.max(1, Math.floor(valgt.length / n));
        valgt.forEach((s, i) => { s.value = String(Math.min(i % lag, 7) + 1); });
      }
    });
  }

  /* ---------- Tavle ---------- */
  let tavleTittel = '', tavleKost = true;
  function tavleData() {
    const fm = fornavnMap(), opp = B().oppdrag.filter(o => !o.arkivert && o.paaTavla !== false);
    const med = new Set(); opp.forEach(o => Object.keys(o.tildelt).forEach(id => { if (!(o.ferdig || []).includes(id)) med.add(id); }));
    return {
      tittel: tavleTittel || `Bemanningsplan uke ${uke(idag())}`, undertittel: (aktive()[0] || {}).klasse || '', beskjed: B().beskjed,
      oppdrag: opp.map(o => ({ tittel: o.tittel, type: o.type, sted: o.sted, utstyr: o.utstyr, frist: o.frist, grupper: grupper({ tildelt: Object.fromEntries(Object.entries(o.tildelt).filter(([id]) => !(o.ferdig || []).includes(id))) }, fm) })),
      ledige: tavleKost ? aktive().filter(e => !med.has(e.id)).map(e => fm[e.id]).sort((a, b) => a.localeCompare(b, 'nb')) : [],
      fot: 'TLLfluenseren · Se din egen arbeidsordre på tllfluenseren.no/arbeidsplan'
    };
  }
  function tegnTavle() {
    const W = $('#bemView');
    W.innerHTML = `<div class="card noprint"><div class="grid2 tight"><div><label for="tvT">Overskrift</label><input id="tvT" value="${esc(tavleData().tittel)}" maxlength="80"></div>
      <div><label for="tvB">Beskjed på tavla (vises også i elevenes planer)</label><input id="tvB" value="${esc(B().beskjed || '')}" maxlength="200"></div></div>
      <label class="chk"><input type="checkbox" id="tvK" ${tavleKost ? 'checked' : ''}> Vis elever uten oppdrag under «Finn en kost»</label>
      <div class="actions"><button type="button" class="btn" id="tvPrint">Skriv ut A3</button><span class="muted">Velg A3 og liggende hvis skriveren ikke gjør det selv. Tavla viser bare oppdrag – aldri hva elevene mangler i Teams.</span></div></div>
      <div id="tvVis"></div>`;
    const vis = () => { $('#tvVis').innerHTML = window.BemanningTavle.html(tavleData()); };
    vis();
    $('#tvT').addEventListener('input', e => { tavleTittel = e.target.value; vis(); });
    $('#tvB').addEventListener('change', e => { B().beskjed = e.target.value.trim(); endret('Bemanning: endret beskjed'); vis(); });
    $('#tvB').addEventListener('input', e => { B().beskjed = e.target.value.trim(); vis(); });
    $('#tvK').addEventListener('change', e => { tavleKost = e.target.checked; vis(); });
    $('#tvPrint').addEventListener('click', () => window.BemanningTavle.skrivUt(window.BemanningTavle.html(tavleData()), tavleData().tittel));
  }

  /* ---------- Publiser ---------- */
  function tegnPubliser(info) {
    const W = $('#bemView'), el = aktive(), K2 = B().koder, mangler = el.filter(e => !K2[e.id]).length;
    W.innerHTML = `
      <section class="card"><h3>1. Beskjed til alle (valgfritt)</h3><label for="pbB">Vises øverst i alle planene</label><input id="pbB" value="${esc(B().beskjed || '')}" maxlength="200" placeholder="F.eks. Husk vernesko på lageret torsdag"></section>
      <section class="card"><h3>2. Elevkoder</h3>
        <p class="muted">Hver elev åpner planen med sin egen kode. Gi koden én gang, f.eks. i en privat chat i Teams eller på en kodelapp. Lenken nedenfor åpner planen direkte. Lager du ny kode, slutter den gamle å virke etter neste publisering.</p>
        ${mangler ? `<p class="status warn">${mangler} ${mangler === 1 ? 'elev mangler' : 'elever mangler'} kode. <button type="button" class="linkBtn" id="pbLagKoder">Lag koder til alle som mangler</button></p>` : ''}
        <div class="tblWrap"><table class="ovTbl"><thead><tr><th>Elev</th><th>Kode</th><th></th></tr></thead><tbody>
        ${el.map(e => `<tr><th scope="row">${esc(e.navn)}</th><td class="nowrap"><code class="kode">${K2[e.id] ? esc(K2[e.id]) : '<span class="muted">–</span>'}</code></td><td class="nowrap">${K2[e.id] ? `<button type="button" class="btn sec small" data-kopier="${esc(planUrl(K2[e.id]))}">Kopier lenke</button> ` : ''}<button type="button" class="btn sec small" data-nykode="${e.id}">${K2[e.id] ? 'Ny kode' : 'Lag kode'}</button></td></tr>`).join('')}
        </tbody></table></div>
        <div class="actions"><button type="button" class="btn sec" id="pbLapper" ${Object.keys(K2).length ? '' : 'disabled'}>Skriv ut kodelapper</button></div></section>
      <section class="card"><h3>3. Lag arbeidsplanfilen</h3>
        <p>Filen inneholder én kryptert plan per elev med kode. Uten riktig kode kan ingen lese den – heller ikke på GitHub.</p>
        <ol class="muted"><li>Trykk «Lag arbeidsplanfil». Filen <b>planer.enc.js</b> lastes ned.</li><li>Send filen til Claude og si «publiser arbeidsplanene». Etter et par minutter ser elevene den nye planen.</li></ol>
        ${!B().teams ? '<p class="status warn">Teams-eksporten er ikke lest inn – planene viser bare oppdragene.</p>' : ''}
        <div class="actions"><button type="button" class="btn" id="pbLag" ${el.some(e => K2[e.id]) ? '' : 'disabled'}>Lag arbeidsplanfil</button></div>
        ${info ? `<p class="status ${info.feil ? 'bad' : 'ok'}" role="status">${esc(info.tekst)}</p>` : ''}</section>`;
    $('#pbB').addEventListener('change', e => { B().beskjed = e.target.value.trim(); endret('Bemanning: endret beskjed'); });
    if ($('#pbLagKoder')) $('#pbLagKoder').addEventListener('click', () => { el.forEach(e => { if (!K2[e.id]) K2[e.id] = nyKode(); }); endret('Bemanning: laget elevkoder'); tegnPubliser(); });
    $('#pbLapper').addEventListener('click', skrivLapper);
    $('#pbLag').addEventListener('click', lagFil);
  }
  async function nokkel(kode, salt) {
    const m = await crypto.subtle.importKey('raw', K.enc(normKode(kode)), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  }
  async function lagFil() {
    const knapp = $('#pbLag'); knapp.disabled = true; knapp.textContent = 'Krypterer …';
    try {
      const fm = fornavnMap(), salt = crypto.getRandomValues(new Uint8Array(16)), planer = [];
      const el = aktive().filter(e => B().koder[e.id]);
      for (const e of el) {
        const key = await nokkel(B().koder[e.id], salt), iv = crypto.getRandomValues(new Uint8Array(12));
        const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, K.enc(JSON.stringify(lagPlan(e, fm))));
        planer.push({ iv: K.b64(iv), data: K.b64(ct) });
      }
      const r = crypto.getRandomValues(new Uint32Array(planer.length));
      const blandet = planer.map((p, i) => [r[i], p]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      const innhold = `/* Arbeidsplaner for TLLfluenseren – KRYPTERT. Lages i kompetansemålsregnskapet (Bemanning → Publiser til elevene).\n   Hver plan kan bare åpnes med elevens egen kode. Ikke rediger filen. */\nwindow.ARBEIDSPLANER = ${JSON.stringify({ format: 'tll-arbeidsplan', versjon: 1, generert: naa(), iterations: ITER, salt: K.b64(salt), planer: blandet })};\n`;
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([innhold], { type: 'text/javascript' })); a.download = 'planer.enc.js'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      B().publisert = naa(); endret(`Bemanning: laget arbeidsplanfil for ${planer.length} elever`);
      tegnPubliser({ tekst: `Filen planer.enc.js er lastet ned med ${planer.length} planer. Send den til Claude for publisering.` });
    } catch (x) { tegnPubliser({ feil: true, tekst: 'Klarte ikke å lage filen: ' + x.message }); }
  }
  function skrivLapper() {
    const fm = fornavnMap(), el = aktive().filter(e => B().koder[e.id]);
    const html = `<div class="lapper">${el.map(e => `<div class="lapp"><div class="lk">Din arbeidsordre</div><div class="ln">${esc(fm[e.id])}</div><div class="lu">tllfluenseren.no/arbeidsplan</div><div class="lc">${esc(B().koder[e.id])}</div><div class="lt">Koden er personlig – ikke del den.</div></div>`).join('')}</div>`;
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'; document.body.appendChild(f);
    const d = f.contentDocument; d.open();
    d.write(`<!doctype html><html lang="nb"><head><meta charset="utf-8"><title>Kodelapper</title><style>@page{size:A4;margin:10mm}body{margin:0;font-family:system-ui,"Segoe UI",Arial,sans-serif}.lapper{display:grid;grid-template-columns:repeat(3,1fr);gap:0}.lapp{border:1px dashed #888;padding:12px 10px;text-align:center;break-inside:avoid;height:52mm;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;gap:3px}.lk{font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:#555;font-weight:700}.ln{font-size:22px;font-weight:800}.lu{font-size:13px}.lc{font:700 22px ui-monospace,Consolas,monospace;letter-spacing:.06em;border:2px solid #000;border-radius:6px;padding:4px 6px;margin:4px auto}.lt{font-size:10.5px;color:#555}</style></head><body>${html}</body></html>`);
    d.close(); setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 2000); }, 100);
  }

  /* ---------- Hendelser ---------- */
  document.addEventListener('click', e => {
    if (!K.S.data || K.S.fane !== 'bemanning' && !e.target.closest('#modal')) return;
    const d = e.target.closest('[data-bem]'); if (d) { V = d.dataset.bem; if (V !== 'teams') ventende = null; tegn(); return; }
    if (e.target.closest('[data-bem-nytt]')) { skjemaOppdrag(); return; }
    const en = e.target.closest('[data-bem-endre]'); if (en) { skjemaOppdrag(en.dataset.bemEndre); return; }
    const ar = e.target.closest('[data-bem-arkiv]'); if (ar) { const o = B().oppdrag.find(x => x.id === ar.dataset.bemArkiv); o.arkivert = !o.arkivert; endret(`Bemanning: ${o.arkivert ? 'arkiverte' : 'gjenåpnet'} «${o.tittel}»`); tegn(); return; }
    const sl = e.target.closest('[data-bem-slett]'); if (sl) {
      const o = B().oppdrag.find(x => x.id === sl.dataset.bemSlett);
      modal(`<h2>Slette «${esc(o.tittel)}»?</h2><p>Oppdraget fjernes fra alle elevene. Vil du bare skjule det, bruk «Arkiver».</p><div class="actions"><button class="btn danger" type="submit">Slett</button><button class="btn sec" value="avbryt" formnovalidate>Avbryt</button></div>`, () => { B().oppdrag = B().oppdrag.filter(x => x !== o); endret(`Bemanning: slettet oppdrag «${o.tittel}»`); tegn(); });
      return;
    }
    const pl = e.target.closest('[data-bem-plan]'); if (pl) { visPlan(pl.dataset.bemPlan); return; }
    const fe = e.target.closest('[data-ferdig]'); if (fe) { const o = B().oppdrag.find(x => x.id === fe.dataset.ferdig); o.ferdig = [...new Set([...(o.ferdig || []), fe.dataset.elev])]; endret(`Bemanning: «${o.tittel}» ferdig for ${(S().data.elever.find(x => x.id === fe.dataset.elev) || {}).navn}`); visPlan(fe.dataset.elev); tegn(); return; }
    if (e.target.closest('[data-lukk]')) { $('#modal').close(); return; }
    const av = e.target.closest('[data-avslutt]'); if (av) { const o = B().teams.oppgaver.find(x => x.key === av.dataset.avslutt); o.avsluttet = !o.avsluttet; endret(`Bemanning: ${o.avsluttet ? 'avsluttet' : 'gjenåpnet'} «${o.tittel}»`); tegn(); return; }
    const nk = e.target.closest('[data-nykode]'); if (nk) { B().koder[nk.dataset.nykode] = nyKode(); endret('Bemanning: ny elevkode'); tegnPubliser(); return; }
    const kp = e.target.closest('[data-kopier]'); if (kp) { navigator.clipboard.writeText(kp.dataset.kopier).then(() => { kp.textContent = 'Kopiert ✓'; setTimeout(() => { kp.textContent = 'Kopier lenke'; }, 1500); }, () => { prompt('Kopier lenken:', kp.dataset.kopier); }); }
  });
  document.addEventListener('change', e => {
    const v = e.target.closest('[data-viktig]'); if (!v || !K.S.data) return;
    const o = B().teams.oppgaver.find(x => x.key === v.dataset.viktig); o.prioritert = v.checked; endret(`Bemanning: «${o.tittel}» ${v.checked ? 'merket viktig' : 'ikke lenger viktig'}`);
  });

  window.KMR_BEMANNING = { tegn, lagPlan, fornavnMap };
})();
