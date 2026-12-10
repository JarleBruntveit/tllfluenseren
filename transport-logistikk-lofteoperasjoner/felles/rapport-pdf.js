/* Felles PDF-mal for alt eleven leverer i Teams: fremdrift, kapittelprøve og exit ticket (fra 12.2026).
   Samme oppbygning for alle tre: topp med elev og kapittel, en oppsummering som kan leses på fem sekunder,
   en tabell per tema, og detaljene til slutt. Rapportkoden ligger i PDF-ens Keywords-felt, så lærersiden kan lese den. */
const vendor = '/assets/vendor/jspdf/';
const datoFmt = new Intl.DateTimeFormat('nb-NO', { dateStyle: 'medium', timeZone: 'Europe/Oslo' });
const tidFmt = new Intl.DateTimeFormat('nb-NO', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Oslo' });
const dato = v => v ? datoFmt.format(new Date(v)) : '–';
const tid = v => v ? tidFmt.format(new Date(v)) : '–';
const nivaa = ['Alle nivåer', 'Nybegynner', 'Trygg', 'Ekspert'];
const ROT = { tll: '/transport-logistikk-lofteoperasjoner/', bransjelaere: '/bransjelaere/', bransjeteknikk: '/bransjeteknikk/' };
const TYPER = {
  fremdrift: { merke: 'FREMDRIFT', farge: '#7FB8F0', tittel: 'Fremdrift' },
  prove: { merke: 'KAPITTELPRØVE', farge: '#F3B84C', tittel: 'Kapittelprøve' },
  exit: { merke: 'EXIT TICKET', farge: '#E58C8C', tittel: 'Exit ticket' }
};
const C = { tekst: '#18232F', dempet: '#4A5B6A', linje: '#D6DFE5', flate: '#F3F6F8', gul: '#F3B84C', ok: '#2E8B57', paavei: '#D99A1E', svak: '#C0392B', tom: '#E4EAEE' };
const fargeFor = pct => pct == null ? C.tom : pct >= 80 ? C.ok : pct >= 50 ? C.paavei : C.svak;
const ordFor = pct => pct == null ? '' : pct >= 80 ? 'Mestrer' : pct >= 50 ? 'På vei' : 'Øv mer';
let pdfStotte;

const lesFont = fil => fetch(vendor + fil).then(async response => {
  if (!response.ok) throw new Error('Skrifttypen kunne ikke lastes.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  let s = ''; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
  return s;
});
function hentPdfStotte() {
  pdfStotte ??= Promise.all([import(vendor + 'jspdf.umd.min.js'), lesFont('OpenSans-Regular.ttf'), lesFont('OpenSans-Bold.ttf')])
    .then(([, font, fet]) => ({ jsPDF: window.jspdf.jsPDF, font, fet }))
    .catch(error => { pdfStotte = undefined; throw error; });
  return pdfStotte;
}

const kapNavn = (TLL, id) => {
  const k = TLL.kapitler[id] || (TLL.KAPITLER || []).find(x => x.id === id);
  if (!k) return id;
  const kort = k.kortnavn && !/^\d+$/.test(String(k.nr)) ? k.kortnavn : 'Kap ' + k.nr;
  return kort + ' · ' + k.tittel;
};

/* Tall for ett kapittel i fremdriften */
function kapStat(K, data) {
  const res = data.resultater || {};
  const temaer = (K?.temaer || []).map(t => {
    /* Samme telling som Elevfremdrift i Lærerrommet: Voks og begrepskort teller ikke med i tallene */
    const akt = t.aktiviteter.filter(a => a.type !== 'voks' && a.type !== 'flash');
    const gjort = akt.filter(a => Object.hasOwn(res, a.id));
    const snitt = gjort.length ? Math.round(gjort.reduce((s, a) => s + res[a.id].best, 0) / gjort.length) : null;
    return { t, total: akt.length, gjort: gjort.length, snitt };
  });
  const total = temaer.reduce((s, x) => s + x.total, 0), gjort = temaer.reduce((s, x) => s + x.gjort, 0);
  const verdier = temaer.flatMap(x => x.t.aktiviteter.filter(a => a.type !== 'voks' && a.type !== 'flash' && Object.hasOwn(res, a.id)).map(a => res[a.id].best));
  return {
    temaer, total, gjort,
    ferdige: temaer.filter(x => x.total && x.gjort === x.total).length,
    snitt: verdier.length ? Math.round(verdier.reduce((s, v) => s + v, 0) / verdier.length) : null
  };
}

export async function lagRapportPdf(rapport, TLL) {
  const type = TYPER[rapport.innlevering] || TYPER.fremdrift;
  const fremdrift = !TYPER[rapport.innlevering] || rapport.innlevering === 'fremdrift';
  const kapIder = Object.keys(rapport.kapitler || {});
  (rapport.prover || []).forEach(p => (p.kap || []).forEach(id => kapIder.push(id)));
  (rapport.exit || []).forEach(e => kapIder.push(e.kap));
  const mangler = [...new Set(kapIder)].filter(id => !TLL.kapitler[id] && (TLL.KAPITLER || []).some(k => k.id === id));
  const [{ jsPDF, font, fet }] = await Promise.all([
    hentPdfStotte(),
    TLL.lastKapitler(ROT[(TLL.FAG && TLL.FAG.id) || 'tll'] || ROT.tll, mangler)
  ]);
  const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true, putOnlyUsedFonts: true });
  doc.addFileToVFS('OpenSans-Regular.ttf', font);
  doc.addFont('OpenSans-Regular.ttf', 'OpenSans', 'normal');
  doc.addFileToVFS('OpenSans-Bold.ttf', fet);
  doc.addFont('OpenSans-Bold.ttf', 'OpenSans', 'bold');
  doc.setFont('OpenSans', 'normal');
  doc.setDocumentProperties({ title: type.tittel, creator: 'TLLfluenseren.no', keywords: TLL.rapportKode(rapport) });

  const M = 48, W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), B = W - 2 * M, BUNN = H - 64;
  let y;
  const nf = s => String(s ?? '').normalize('NFC');
  const stil = (size, farge = C.tekst, vekt = 'normal') => { doc.setFont('OpenSans', vekt); doc.setFontSize(size); doc.setTextColor(farge); };
  function startSide() {
    doc.setFillColor(C.gul); doc.rect(M, 36, 28, 4, 'F');
    stil(8.5, C.dempet, 'bold'); doc.text('TLLFLUENSEREN.NO', M + 36, 41);
    stil(8.5, C.dempet); doc.text(nf(rapport.navn + (rapport.klasse ? ' · ' + rapport.klasse : '')), W - M, 41, { align: 'right' });
    y = 64;
  }
  const plass = h => { if (y + h > BUNN) { doc.addPage(); startSide(); } };
  /* Tekst med linjeskift. innrykk flytter teksten mot høyre. */
  function skriv(tekst, { size = 10.5, farge = C.tekst, vekt = 'normal', gap = 4, innrykk = 0, bredde = B - innrykk, hold = 0 } = {}) {
    stil(size, farge, vekt);
    const lh = size * 1.4, linjer = doc.splitTextToSize(nf(tekst), bredde);
    plass(hold + lh * Math.min(linjer.length, 2));
    for (const l of linjer) { plass(lh); stil(size, farge, vekt); doc.text(l, M + innrykk, y + size); y += lh; }
    y += gap;
  }
  function overskrift(tekst, hold = 60) {
    plass(hold); y += 10;
    stil(13.5, C.tekst, 'bold'); doc.text(nf(tekst), M, y + 13.5); y += 22;
    doc.setDrawColor(C.linje); doc.setLineWidth(0.8); doc.line(M, y, W - M, y); y += 10;
  }
  function merke(x, yy, ok) {
    doc.setFillColor(ok ? C.ok : C.svak); doc.circle(x + 6, yy + 6, 6, 'F');
    doc.setDrawColor('#FFFFFF'); doc.setLineWidth(1.6);
    if (ok) { doc.line(x + 3.2, yy + 6.3, x + 5.3, yy + 8.4); doc.line(x + 5.3, yy + 8.4, x + 9, yy + 4); }
    else { doc.line(x + 3.8, yy + 3.8, x + 8.2, yy + 8.2); doc.line(x + 8.2, yy + 3.8, x + 3.8, yy + 8.2); }
  }

  /* ---------- topp ---------- */
  startSide();
  const kapTittel = rapport.innlevering === 'prove' ? nf((rapport.prover[0] || {}).navn || 'Prøve')
    : rapport.innlevering === 'exit' ? kapNavn(TLL, (rapport.exit[0] || {}).kap)
    : rapport.omfang && rapport.omfang !== 'alle' ? kapNavn(TLL, rapport.omfang) : 'Alle kapitler';
  stil(8.5, '#18232F', 'bold');
  const mw = doc.getTextWidth(type.merke) + 16;
  doc.setFillColor(type.farge); doc.roundedRect(M, y, mw, 18, 4, 4, 'F'); doc.text(type.merke, M + 8, y + 12.3);
  y += 26;
  skriv(kapTittel, { size: 20, vekt: 'bold', gap: 8 });

  /* Faktaboks: elev, klasse, levert, ekstra */
  const prove = rapport.prover?.[0];
  const fakta = [['Elev', rapport.navn || '–'], ['Klasse', rapport.klasse || 'Ikke oppgitt'], ['Levert', tid(rapport.laget)]];
  if (rapport.innlevering === 'prove' && prove) fakta.push(['Nivå', nivaa[prove.niva || 0]]);
  else if (fremdrift) fakta.push(['Omfang', rapport.omfang && rapport.omfang !== 'alle' ? 'Ett kapittel' : 'Alle kapitler']);
  else fakta.push(['Spørsmål', String(((rapport.exit || [])[0] || { sp: [] }).sp.length)]);
  const cw = B / fakta.length;
  doc.setFillColor(C.flate); doc.roundedRect(M, y, B, 44, 6, 6, 'F');
  fakta.forEach(([k, v], i) => {
    stil(8, C.dempet); doc.text(k.toUpperCase(), M + 12 + i * cw, y + 16);
    stil(10.5, C.tekst, 'bold'); doc.text(doc.splitTextToSize(nf(v), cw - 18)[0], M + 12 + i * cw, y + 33);
  });
  y += 58;

  /* Oppsummering: ett stort tall og tre forklaringer */
  function oppsummering(stort, undertekst, punkter, pct) {
    const h = 86;
    plass(h);
    doc.setDrawColor(C.linje); doc.setLineWidth(1); doc.roundedRect(M, y, B, h, 8, 8, 'S');
    doc.setFillColor(fargeFor(pct)); doc.roundedRect(M, y, 6, h, 3, 3, 'F');
    stil(30, C.tekst, 'bold'); doc.text(nf(stort), M + 22, y + 44);
    stil(9.5, C.dempet); doc.text(nf(undertekst), M + 22, y + 64);
    const x0 = M + 190;
    punkter.forEach((p, i) => { stil(10.5, C.tekst, i === 0 ? 'bold' : 'normal'); doc.text(doc.splitTextToSize(nf(p), B - 200)[0], x0, y + 26 + i * 19); });
    y += h + 14;
  }
  /* Tabell med en stolpe per rad: [etikett, andel 0–1, verdi-tekst, prosent for farge] */
  function stolper(rader) {
    const lw = B * 0.5, bw = B * 0.3, bx = M + lw + 8;
    rader.forEach(([etikett, andel, verdi, pct]) => {
      stil(9.5, C.tekst);
      const linjer = doc.splitTextToSize(nf(etikett), lw - 4).slice(0, 2);
      const h = Math.max(20, linjer.length * 13 + 7);
      plass(h);
      linjer.forEach((l, i) => doc.text(l, M, y + 13 + i * 13));
      doc.setFillColor(C.tom); doc.roundedRect(bx, y + 6, bw, 8, 4, 4, 'F');
      if (andel > 0) { doc.setFillColor(fargeFor(pct)); doc.roundedRect(bx, y + 6, Math.max(8, bw * Math.min(1, andel)), 8, 4, 4, 'F'); }
      stil(9.5, C.tekst, 'bold'); doc.text(nf(verdi), W - M, y + 13, { align: 'right' });
      y += h;
      doc.setDrawColor('#EDF1F4'); doc.setLineWidth(0.6); doc.line(M, y - 3, W - M, y - 3);
    });
    y += 6;
  }

  /* ---------- KAPITTELPRØVE ---------- */
  if (rapport.innlevering === 'prove') {
    if (!prove) skriv('Ingen prøve er registrert.');
    else {
      /* Én kapittel: dropp «Kap 2 · » foran hvert tema */
      const per = Object.entries(prove.perTema || {}).map(([k, v]) => [(prove.kap || []).length === 1 ? k.split(' · ').slice(1).join(' · ') || k : k, v]);
      const svake = per.filter(([, v]) => v.n && v.r / v.n < 0.5).map(([k]) => k.split(' · ').pop());
      const svakTekst = svake.length > 2 ? `${svake.slice(0, 2).join(', ')} + ${svake.length - 2} til` : svake.join(', ');
      oppsummering(prove.pct + ' %', 'riktige svar', [
        `${prove.riktige} av ${prove.antall} riktige · ${ordFor(prove.pct)}`,
        'Tatt ' + tid(prove.dato),
        svake.length ? 'Øv mer på: ' + svakTekst : 'Ingen temaer under 50 %'
      ], prove.pct);
      if (per.length) {
        overskrift('Resultat per tema');
        stolper(per.map(([k, v]) => [k, v.n ? v.r / v.n : 0, `${v.r} av ${v.n}`, v.n ? Math.round(100 * v.r / v.n) : null]));
      }
      if (prove.svar && prove.svar.length) {
        overskrift('Spørsmål og svar');
        prove.svar.forEach(([q, valgt, riktig, ok], i) => {
          stil(10.5, C.tekst, 'bold');
          const ql = doc.splitTextToSize(nf(`${i + 1}. ${q}`), B - 24);
          plass(ql.length * 14.7 + 34);
          merke(M, y + 2, !!ok);
          skriv(`${i + 1}. ${q}`, { vekt: 'bold', innrykk: 22, gap: 1 });
          skriv('Svar: ' + (valgt || '(ikke svart)'), { size: 10, farge: ok ? C.tekst : C.svak, innrykk: 22, gap: ok ? 9 : 1 });
          if (!ok) skriv('Riktig: ' + riktig, { size: 10, farge: C.ok, innrykk: 22, gap: 9 });
        });
      } else skriv('Denne prøven ble tatt før svarene ble lagret, så bare resultatet vises.', { size: 9.5, farge: C.dempet });
    }
  }

  /* ---------- EXIT TICKET ---------- */
  function exitSvar(e) {
    e.sp.forEach(([q, s], i) => {
      skriv(`${i + 1}. ${q}`, { vekt: 'bold', gap: 4, hold: 40 });
      const tekst = (s || '').trim() || '(ikke svart)';
      stil(10.5); const ln = doc.splitTextToSize(nf(tekst), B - 24);
      const h = ln.length * 14.7 + 14;
      if (h < BUNN - 64) plass(h);
      doc.setFillColor(C.flate); doc.roundedRect(M, y, B, Math.min(h, BUNN - y), 6, 6, 'F');
      y += 7;
      skriv(tekst, { innrykk: 12, bredde: B - 24, farge: (s || '').trim() ? C.tekst : C.dempet, gap: 14 });
    });
  }
  if (rapport.innlevering === 'exit') {
    const e = (rapport.exit || [])[0];
    if (!e) skriv('Ingen svar.');
    else {
      const n = e.sp.length, besvart = e.sp.filter(x => (x[1] || '').trim()).length;
      oppsummering(`${besvart} / ${n}`, 'spørsmål besvart', [
        besvart === n ? 'Alle spørsmålene er besvart' : `${n - besvart} spørsmål mangler svar`,
        'Skrevet ' + tid(e.dato),
        'Læreren bruker svarene til å planlegge neste økt'
      ], besvart === n ? 100 : besvart ? 60 : 0);
      overskrift('Spørsmål og svar', 110);
      exitSvar(e);
    }
  }

  /* ---------- FREMDRIFT ---------- */
  if (fremdrift) {
    const kapitler = Object.entries(rapport.kapitler || {});
    const stats = kapitler.map(([id, d]) => [id, d, TLL.kapitler[id], kapStat(TLL.kapitler[id], d)]);
    const sum = stats.reduce((a, [, , , s]) => ({ gjort: a.gjort + s.gjort, total: a.total + s.total, ferdige: a.ferdige + s.ferdige, temaer: a.temaer + s.temaer.length }), { gjort: 0, total: 0, ferdige: 0, temaer: 0 });
    const vektet = stats.filter(([, , , s]) => s.snitt != null).reduce((a, [, , , s]) => ({ sum: a.sum + s.snitt * s.gjort, n: a.n + s.gjort }), { sum: 0, n: 0 });
    const snitt = vektet.n ? Math.round(vektet.sum / vektet.n) : null;
    const pr = rapport.prover || [], beste = pr.length ? Math.max(...pr.map(p => p.pct)) : null;
    const andel = sum.total ? Math.round(100 * sum.gjort / sum.total) : 0;
    if (!kapitler.length && !pr.length) skriv('Ingen aktiviteter eller prøver er registrert ennå.');
    else oppsummering(`${andel} %`, `av oppgavene gjort (${sum.gjort} av ${sum.total})`, [
      `${sum.ferdige} av ${sum.temaer} temaer ferdige`,
      snitt != null ? `Snitt på det som er gjort: ${snitt} % · ${ordFor(snitt)}` : 'Ingen resultater ennå',
      beste != null ? `Kapittelprøve: beste ${beste} % (${pr.length} ${pr.length === 1 ? 'forsøk' : 'forsøk'})` : 'Kapittelprøve: ikke tatt'
    ], andel >= 80 ? 100 : andel >= 40 ? 60 : andel ? 30 : null);

    for (const [id, data, K, s] of stats) {
      if (stats.length > 1) { overskrift(kapNavn(TLL, id), 90); skriv(`${s.gjort} av ${s.total} aktiviteter · ${s.ferdige} av ${s.temaer.length} temaer ferdige${s.snitt != null ? ' · snitt ' + s.snitt + ' %' : ''}`, { size: 9.5, farge: C.dempet, gap: 6 }); }
      if (!K) { skriv('Kapitlet kunne ikke lastes, så bare tallene vises.', { size: 9.5, farge: C.dempet }); continue; }
      /* Samlet rapport: kapitler eleven ikke har begynt på, får bare én linje */
      if (stats.length > 1 && !s.gjort && !Object.keys(data.tekster || {}).length) { skriv('Ikke påbegynt.', { size: 10, gap: 8 }); continue; }
      if (stats.length === 1) overskrift('Per tema');
      stolper(s.temaer.map(x => [`${x.t.lok} · ${x.t.tittel}`, x.total ? x.gjort / x.total : 0,
        `${x.gjort}/${x.total}${x.snitt != null ? ' · ' + x.snitt + ' %' : ''}`, x.gjort ? x.snitt : null]));
      const res = data.resultater || {};
      const navn = new Map(K.temaer.flatMap(t => t.aktiviteter.map(a => [a.id, [t, a]])));
      const svake = Object.entries(res).filter(([a, r]) => r.best < 60 && navn.has(a)).map(([a, r]) => [navn.get(a), r]);
      if (svake.length) {
        overskrift('Øv mer på (under 60 %)');
        svake.forEach(([[t, a], r]) => skriv(`${t.lok} · ${a.tittel} – beste ${r.best} %, ${r.n} forsøk`, { gap: 3 }));
      }
      const tekster = Object.entries(data.tekster || {}).filter(([a]) => navn.has(a));
      if (tekster.length) {
        overskrift('Skriftlige svar');
        tekster.forEach(([a, svar]) => {
          const [t, akt] = navn.get(a);
          skriv(`${t.lok} · ${akt.tittel}`, { vekt: 'bold', gap: 1, hold: 30 });
          if (akt.q) skriv(akt.q, { size: 9.5, farge: C.dempet, gap: 3 });
          skriv(svar, { gap: 12 });
        });
      }
      const ex = (rapport.exit || []).find(e => e.kap === id);
      if (ex) { overskrift('Exit ticket', 110); exitSvar(ex); }
      const paabegynt = new Set([...(data.paabegynt || []), ...Object.keys(data.tekster || {})]);
      const rester = K.temaer.map(t => ({ t, akt: t.aktiviteter.filter(a => !Object.hasOwn(res, a.id)) })).filter(g => g.akt.length);
      if (rester.length) {
        overskrift('Gjenstår');
        rester.forEach(g => {
          skriv(`${g.t.lok} · ${g.t.tittel} (${g.akt.length})`, { vekt: 'bold', size: 10, gap: 1, hold: 28 });
          skriv(g.akt.map(a => a.tittel + (paabegynt.has(a.id) ? ' (påbegynt)' : '')).join(' · '), { size: 9.5, farge: C.dempet, gap: 7 });
        });
      } else skriv('Ingen aktiviteter gjenstår i dette kapitlet. Bra jobba!', { vekt: 'bold', farge: C.ok });
      y += 6;
    }
    if (pr.length) {
      overskrift('Kapittelprøver');
      pr.forEach(p => {
        plass(22);
        doc.setFillColor(fargeFor(p.pct)); doc.circle(M + 5, y + 9, 4, 'F');
        skriv(`${dato(p.dato)} · ${p.navn || 'Prøve'} · ${nivaa[p.niva || 0]} · ${p.riktige} av ${p.antall} riktige (${p.pct} %)`, { innrykk: 16, gap: 3 });
      });
    }
  }

  /* ---------- bunntekst ---------- */
  const n = doc.getNumberOfPages();
  for (let side = 1; side <= n; side++) {
    doc.setPage(side);
    doc.setDrawColor(C.linje); doc.setLineWidth(0.8); doc.line(M, H - 46, W - M, H - 46);
    stil(8.5, C.dempet);
    doc.text(nf(`${type.tittel} · ${kapTittel}`).slice(0, 90), M, H - 32);
    doc.text(`Side ${side} av ${n}`, W - M, H - 32, { align: 'right' });
  }
  return doc.output('blob');
}
