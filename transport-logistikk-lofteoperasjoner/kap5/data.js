/* =====================================================================
   KAPITTELDATA – Kap 5 Sikring av last etter gjeldende forskrifter
   Alle tekster, oppgaver og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka i Transport, logistikk og løfteoperasjoner (Vg2), kapittel 5,
   forskrift om bruk av kjøretøy §§ 3-2 og 3-3 og NDLA-emnet «Sikring av last» (lenket til, ikke kopiert).
   Ingenting er kopiert fra boka. Tabellverdier i oppgavene er oppgitt i selve oppgaven («tabellen viser …»),
   slik at elevene øver på framgangsmåten – de faktiske tabellene finner de i læreboka eller i veilederen.
   Oppgavetyper: flash, quiz, tf, fill, match, order, sort, calc, check, hotspot, case, reflect, voks
   ===================================================================== */
(function(){
const NDLA_E = 'https://ndla.no/nb/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/sikring-av-last/63c9b82c0d';
const NDLA_R = 'https://ndla.no/nb/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';

/* NDLA-ressursene i emnet «Sikring av last» (stier relativt til ressurssamlingen) */
const N = {
  viktig:   ['Hva er viktig å tenke på ved sikring av last?', 'hva-er-viktig-a-tenke-pa-ved-sikring-av-last/fa6979744c', 'Film'],
  tre:      ['Hvordan tre en lastestropp', 'hvordan-tre-en-lastestropp/1554d978b7', 'Film'],
  kolli:    ['Stroppe et kolli', 'stroppe-et-kolli/9a7ca857be', 'Film'],
  forsp:    ['Forspenning av lastestropp', 'forspenning-av-lastestropp/60dc116d7d', 'Film'],
  demo:     ['Friksjon og stenging av last – demonstrasjon', 'friksjon-og-stenging-av-last--demonstrasjon/d8f8f086cd', 'Film'],
  togbat:   ['Regler for lastsikring på tog, båt og fly', 'regler-for-lastsikring-pa-tog-bat-og-fly/7d675e6901', 'Fagstoff'],
  bil:      ['Regler for lastsikring på bil (utdatert – se merknad)', 'regler-for-lastsikring-pa-bil/7f6e2cc45e', 'Fagstoff · utdatert'],
  surreband:['Surrebånd', 'surreband/d5899881fd', 'Fagstoff'],
  kjetting: ['Kjetting', 'kjetting/50c46d320f', 'Fagstoff'],
  lastbarer:['Lastbærer', 'lastbarer/8a40f1065e', 'Fagstoff'],
  begreper: ['Begreper i lastsikring', 'begreper-i-lastsikring/373cb41de2', 'Fagstoff'],
  test:     ['Lastsikring – hva har du lært? (ett spørsmål er utdatert – se merknad)', 'lastsikring---hva-har-du-lart/54c69097f4', 'Vurderingsressurs · utdatert'],
  krefter:  ['Krefter', 'krefter/138056486f', 'Fagstoff'],
  friksjon: ['Friksjon', 'friksjon/97a407eb6d', 'Fagstoff'],
  lasting:  ['Lasting og sikring', 'lasting-og-sikring/5b6441f803', 'Fagstoff'],
  brosjyre: ['Lastsikringsbrosjyre (miniguide etter NS-EN 12195)', 'lastsikringsbrosjyre/de48b28cc9', 'Fagstoff']
};

/* ---------- Egne tegninger (SVG). Klikkbare områder har data-z. ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';

/* Lasteplan sett ovenfra */
const SVG_PLAN = `<svg viewBox="0 0 600 340" ${S} role="img" aria-label="Lasteplanet på en lastebil sett ovenfra, med paller">
  <rect x="0" y="0" width="600" height="340" fill="#ffffff"/>
  <text x="14" y="24" font-size="13" font-weight="700" fill="#1b2128">← KJØRERETNING</text>
  <rect x="12" y="92" width="66" height="150" rx="10" fill="#c9ced3" stroke="#5c6670" stroke-width="2"/>
  <text x="45" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#1b2128" transform="rotate(-90 45 172)">FØRERHUS</text>
  <rect x="95" y="40" width="480" height="256" fill="#f4f1ea" stroke="#5c6670" stroke-width="2"/>
  <rect data-z="side" x="109" y="40" width="452" height="13" fill="#9aa3ab"/>
  <rect data-z="side" x="109" y="283" width="452" height="13" fill="#9aa3ab"/>
  <rect data-z="front" x="95" y="40" width="15" height="256" fill="#1d6fb8"/>
  <rect data-z="bak" x="560" y="40" width="15" height="256" fill="#e07b00"/>
  <g pointer-events="none" fill="#d9b98a" stroke="#8b6a38" stroke-width="2">
    <rect x="112" y="56" width="74" height="104"/><rect x="190" y="56" width="74" height="104"/><rect x="268" y="56" width="74" height="104"/><rect x="346" y="56" width="74" height="104"/>
    <rect x="112" y="164" width="74" height="86"/><rect x="190" y="164" width="74" height="86"/><rect x="268" y="164" width="74" height="86"/><rect x="346" y="164" width="74" height="86"/>
  </g>
  <rect data-z="gap" x="112" y="252" width="308" height="30" fill="#fff4e5" stroke="#e07b00" stroke-dasharray="5 4" stroke-width="2"/>
  <text x="266" y="272" text-anchor="middle" font-size="12" fill="#8a4b00" pointer-events="none">25 cm luft</text>
  <rect data-z="bom" x="426" y="54" width="11" height="228" fill="#f2b84b" stroke="#8b6a38"/>
  <g fill="#1b2128">
    <circle data-z="feste" cx="150" cy="46" r="7"/><circle data-z="feste" cx="270" cy="46" r="7"/><circle data-z="feste" cx="390" cy="46" r="7"/><circle data-z="feste" cx="510" cy="46" r="7"/>
    <circle data-z="feste" cx="150" cy="290" r="7"/><circle data-z="feste" cx="270" cy="290" r="7"/><circle data-z="feste" cx="390" cy="290" r="7"/><circle data-z="feste" cx="510" cy="290" r="7"/>
  </g>
  <text x="335" y="326" text-anchor="middle" font-size="12" fill="#5c6670">Åtte paller på et lasteplan (sett ovenfra). Tegningen er ikke i målestokk.</text>
</svg>`;

/* Fire surringsteknikker, merket A–D */
const kolliEnde = `<rect x="95" y="62" width="100" height="78" fill="#d9b98a" stroke="#8b6a38" stroke-width="2"/>`;
const planLinje = `<line x1="15" y1="140" x2="275" y2="140" stroke="#1b2128" stroke-width="4"/>`;
const stropp = 'fill="none" stroke="#e07b00" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const feste = (x) => `<circle cx="${x}" cy="140" r="6" fill="#1b2128"/>`;
const panel = (tx, ty, z, bokstav, tekst, innhold) => `<g transform="translate(${tx} ${ty})">
    <rect data-z="${z}" x="4" y="4" width="282" height="160" rx="10" fill="#ffffff" stroke="#9aa3ab" stroke-width="2"/>
    <g pointer-events="none"><text x="18" y="28" font-size="18" font-weight="800" fill="#1b2128">${bokstav}</text><text x="272" y="26" text-anchor="end" font-size="11" fill="#5c6670">${tekst}</text>${innhold}</g></g>`;
const SVG_TEKNIKK = `<svg viewBox="0 0 590 340" ${S} role="img" aria-label="Fire tegninger av ulike surringsteknikker, merket A, B, C og D">
  ${panel(0, 0, 'overfall', 'A', 'sett bakfra', planLinje + kolliEnde + `<path ${stropp} d="M58 140 L95 62 L195 62 L232 140"/>` + feste(58) + feste(232))}
  ${panel(300, 0, 'loop', 'B', 'sett bakfra', planLinje + kolliEnde + `<path ${stropp} d="M52 140 L95 60 L197 60 L199 136 L95 137 L68 140"/>` + feste(52) + feste(68))}
  ${panel(0, 172, 'grime', 'C', 'sett fra siden · kjøreretning ←', planLinje + `<rect x="110" y="52" width="110" height="88" fill="#d9b98a" stroke="#8b6a38" stroke-width="2"/><path ${stropp} d="M111 78 L111 53 L202 140"/>` + feste(202))}
  ${panel(300, 172, 'direkte', 'D', 'sett fra siden', planLinje + `<rect x="100" y="62" width="90" height="78" fill="#d9b98a" stroke="#8b6a38" stroke-width="2"/><circle cx="106" cy="100" r="5" fill="#fff" stroke="#1b2128" stroke-width="2"/><circle cx="184" cy="100" r="5" fill="#fff" stroke="#1b2128" stroke-width="2"/><path ${stropp} d="M106 100 L52 140"/><path ${stropp} d="M184 100 L238 140"/>` + feste(52) + feste(238))}
</svg>`;

/* Surringsvinkler: stroppen går fra festet (nede til venstre) opp til lastens øverste punkt */
const vpanel = (tx, z, deg, L) => { const ax = 24, ay = 160, r = 24, rad = deg*Math.PI/180;
  const ex = +(ax + L*Math.cos(rad)).toFixed(1), ey = +(ay - L*Math.sin(rad)).toFixed(1);
  return `<g transform="translate(${tx} 0)">
    <rect data-z="${z}" x="3" y="4" width="139" height="190" rx="10" fill="#ffffff" stroke="#9aa3ab" stroke-width="2"/>
    <g pointer-events="none">
      <rect x="${ex}" y="${ey}" width="${(136-ex).toFixed(1)}" height="${(ay-ey).toFixed(1)}" fill="#d9b98a" stroke="#8b6a38" stroke-width="2"/>
      <line x1="8" y1="${ay}" x2="137" y2="${ay}" stroke="#1b2128" stroke-width="3"/>
      <path ${stropp} d="M${ax} ${ay} L${ex} ${ey}"/>
      <circle cx="${ax}" cy="${ay}" r="5" fill="#1b2128"/>
      <path d="M${ax+r} ${ay} A ${r} ${r} 0 0 0 ${(ax + r*Math.cos(rad)).toFixed(1)} ${(ay - r*Math.sin(rad)).toFixed(1)}" fill="none" stroke="#1d6fb8" stroke-width="2"/>
      <text x="72" y="184" text-anchor="middle" font-size="16" font-weight="800" fill="#1d6fb8">${deg}°</text>
    </g></g>`; };
const SVG_VINKEL = `<svg viewBox="0 0 580 200" ${S} role="img" aria-label="Fire stropper med surringsvinkel 90, 60, 45 og 20 grader">
  ${vpanel(0, 'v90', 90, 110)}${vpanel(145, 'v60', 60, 115)}${vpanel(290, 'v45', 45, 115)}${vpanel(435, 'v20', 20, 82)}
</svg>`;


/* ---------- Egne øvingstabeller (egenprodusert, IKKE kopiert fra boka/veilederne) ----------
   Overfallssurring: én stropp, STF 400 daN, vinkel 75–90°, friksjon på begge sider av stroppen.
   Formel (etter prinsippet i EN 12195-1): kg = 2 · µ · 4 000 N / (10 · (krav − µ)) / fs, rundet til nærmeste 10 kg.
   Sikkerhetsfaktor fs = 1,25 framover og 1,1 sidevegs. Verdiene stemmer da omtrent med NLF-heftet «Lastsikring ved vegtransport».
   Krav: 0,8 framover og 0,5 sidevegs. Tallene er forenklet – bruk veileder, app eller lærebokas tabeller i praksis. */
const holder = (mu, krav) => mu >= krav ? null : Math.round(2*mu*4000/(10*(krav - mu))/(krav === 0.8 ? 1.25 : 1.1)/10)*10;
const OVERFALL = { rader: [0.15,0.2,0.25,0.3,0.35,0.4,0.45,0.5,0.6].map(mu => ({ mu, fram: holder(mu, 0.8), side: holder(mu, 0.5) })) };
const FRIKSJON = [
  ['plastpall mot stålplate', 0.15], ['plastpall mot kryssfiner', 0.2], ['høvlet tre mot riflet aluminium', 0.25],
  ['trepall mot stålplate', 0.3], ['sagd tre (trepall) mot riflet aluminium', 0.4], ['kartong mot trepall', 0.4],
  ['trepall mot kryssfiner', 0.45], ['kartong mot kartong', 0.5], ['trepall på friksjonsmatte av gummi', 0.6]
];
const nb = n => n.toLocaleString('nb-NO');
const mu2 = mu => mu.toLocaleString('nb-NO',{minimumFractionDigits:2});
const TS = 'style="border-collapse:collapse;width:100%;font-size:15px"', TD = 'style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center"', TH = 'style="border:1px solid #9aa3ab;padding:5px 8px;background:rgba(242,184,75,.18)"';
const VIS_OVERFALL = `<h3 style="font-size:18px;margin:0 0 6px">Øvingstabell: Hvor mange kg gods sikrer én overfallssurring?</h3>
  <table ${TS}><thead><tr><th ${TH}>Friksjon µ</th><th ${TH}>Framover (kg)</th><th ${TH}>Sidevegs og bakover (kg)</th></tr></thead><tbody>
  ${OVERFALL.rader.map(r => `<tr><td ${TD}>${mu2(r.mu)}</td><td ${TD}>${r.fram ? nb(r.fram) : 'glir ikke'}</td><td ${TD}>${r.side ? nb(r.side) : 'glir ikke'}</td></tr>`).join('')}
  </tbody></table>
  <p class="small muted" style="margin-top:6px"><b>Kravene (0,8 × vekta framover, 0,5 × vekta sidevegs og bakover) er allerede regnet inn i tallene.</b> Antall surringer = lastens vekt ÷ tallet i tabellen. Forutsetninger: surrebånd strammet til S<sub>TF</sub> 400 daN, surringsvinkel 75–90°. Ved 30–75° holder stroppen halvparten. Øvingstabellen er regnet ut av TLLfluenseren og stemmer omtrent med lastsikringsheftet fra NLF. I praksis bruker du heftet, læreboka eller en lastsikringsapp. Kjenner du ikke friksjonen, bruker du µ = 0,20.</p>`;
const VIS_FRIKSJON = `<h3 style="font-size:18px;margin:0 0 6px">Friksjonstabell (omtrentlige verdier)</h3>
  <table ${TS}><thead><tr><th ${TH}>Kontaktflate</th><th ${TH}>µ</th></tr></thead><tbody>
  ${FRIKSJON.map(([m,mu]) => `<tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:left">${m}</td><td ${TD}>${mu2(mu)}</td></tr>`).join('')}
  </tbody></table><p class="small muted" style="margin-top:6px">Bruk alltid den laveste friksjonen i «stabelen» – der glir godset først.</p><hr style="margin:14px 0;border:0;border-top:1px solid #9aa3ab">`;


/* Merknad om NDLA-ressurser som bygger på reglene fra før 2018 (kontrollert mot Lovdata 6.11.2026). */
const MERKNAD_UTDATERT = `<div class="note warn"><span aria-hidden="true">⚠️</span><span><b>Merknad om to NDLA-ressurser.</b>
  <b>«Regler for lastsikring på bil»</b> er skrevet før reglene ble endret 1. januar 2018. Der står det at Sverige og Danmark «kan komme til» å innføre EU-reglene i 2012–2013. I dag gjelder EU-nivået også i Norge.
  I testen <b>«Lastsikring – hva har du lært?»</b> er alternativet «hele lastens vekt forover og halve til sidene og bakover» den gamle regelen.
  <b>Dette gjelder i dag</b> (forskrift om bruk av kjøretøy § 3-3): tunge kjøretøy (M2, M3, N2, N3, O3, O4) skal tåle <b>0,8 × vekta framover</b> og <b>0,5 × vekta bakover og sidevegs</b>. Lettere kjøretøy som varebil og små tilhengere: <b>1,0 × vekta framover</b>. Fra 1. juni 2026 krever § 3-2a også skriftlig sikringsdokumentasjon ved gods med høy transportrisiko.</span></div>`;

/* ---------- Forklaringstegninger (tema.figur) – egne SVG-er laget for TLLfluenseren ---------- */
const F = { ink:'#1b2128', gra:'#5c6670', lys:'#9aa3ab', bla:'#1d6fb8', ora:'#e07b00', gul:'#f2b84b', tre:'#d9b98a', trek:'#8b6a38', pap:'#f4f1ea', gronn:'#1f8a4c', rod:'#c0392b' };
const fSvg = (w, h, label, innhold) => `<svg viewBox="0 0 ${w} ${h}" ${S} role="img" aria-label="${label}"><rect width="${w}" height="${h}" fill="#ffffff"/>${innhold}</svg>`;
const fPilDef = (id, farge) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${farge}"/></marker></defs>`;
const fPil = (id, x1, y1, x2, y2, farge, b, ekstra) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${farge}" stroke-width="${b || 3}" marker-end="url(#${id})" ${ekstra || ''}/>`;
/* Tekst over flere linjer: linjer er en liste */
const fT = (x, y, linjer, o) => { o = o || {}; const st = o.s || 14, lh = o.lh || st * 1.25;
  return `<text x="${x}" y="${y}" font-size="${st}" font-weight="${o.w || 400}" fill="${o.f || F.ink}" text-anchor="${o.a || 'start'}">${[].concat(linjer).map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${l}</tspan>`).join('')}</text>`; };
const fBoks = (x, y, w, h, fyll, kant, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r == null ? 8 : r}" fill="${fyll}" stroke="${kant || F.gra}" stroke-width="2"/>`;
/* Pil fra kanten av én boks til kanten av en annen (boksene gitt ved midtpunkt og halv bredde/høyde) */
const fKant = (ax, ay, bx, by, hw, hh, gap) => { const dx = bx - ax, dy = by - ay, t = Math.min(dx ? hw / Math.abs(dx) : 1e9, dy ? hh / Math.abs(dy) : 1e9), L = Math.hypot(dx, dy), g = (gap || 6) / L;
  return [ax + dx * (t + g), ay + dy * (t + g), bx - dx * (t + g), by - dy * (t + g)].map(v => Math.round(v)); };
const fNr = (x, y, n, farge) => `<circle cx="${x}" cy="${y}" r="13" fill="${farge || F.ink}"/><text x="${x}" y="${y + 5}" font-size="14" font-weight="800" fill="#ffffff" text-anchor="middle">${n}</text>`;
const fPall = (x, y, w) => `<g fill="${F.tre}" stroke="${F.trek}" stroke-width="1.5"><rect x="${x}" y="${y}" width="${w}" height="5"/><rect x="${x}" y="${y + 5}" width="10" height="8"/><rect x="${x + w / 2 - 5}" y="${y + 5}" width="10" height="8"/><rect x="${x + w - 10}" y="${y + 5}" width="10" height="8"/><rect x="${x}" y="${y + 13}" width="${w}" height="4"/></g>`;
const fHjul = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 12}" fill="${F.ink}"/><circle cx="${x}" cy="${y}" r="${(r || 12) * .4}" fill="${F.lys}"/>`;
/* Tykk pil med eget pilhode (for kraftpiler) */
const fKraft = (x1, y1, x2, y2, farge, b) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, hl = b * 2.6, hb = b * 1.6, bx = x2 - ux * hl, by = y2 - uy * hl;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${farge}" stroke-width="${b}"/><path d="M${x2} ${y2} L${bx - uy * hb} ${by + ux * hb} L${bx + uy * hb} ${by - ux * hb} Z" fill="${farge}"/>`; };

/* A-01 Kravene i § 3-3 (tunge kjøretøy) */
const FIG_KRAV = (() => {
  let s = fPilDef('k5a', F.rod) + fPilDef('k5b', F.ink);
  s += fT(20, 30, 'Hva sikringen må holde igjen (tunge kjøretøy)', { s: 15, w: 800 });
  s += fT(420, 62, 'Kjøreretning', { s: 13, w: 700, a: 'end' }) + fPil('k5b', 430, 58, 560, 58, F.ink, 2.5);
  s += `<rect x="250" y="135" width="100" height="100" fill="${F.tre}" stroke="${F.trek}" stroke-width="3"/>` + fT(300, 180, ['Lasten', 'sett ovenfra'], { s: 13, w: 700, a: 'middle', lh: 16 });
  s += fKraft(354, 185, 514, 185, F.rod, 7) + fT(430, 168, '0,8 × vekta', { s: 16, w: 900, f: F.rod, a: 'middle' }) + fT(430, 212, 'framover', { s: 13, w: 700, a: 'middle' });
  s += fKraft(246, 185, 146, 185, F.rod, 7) + fT(200, 168, '0,5 × vekta', { s: 16, w: 900, f: F.rod, a: 'middle' }) + fT(200, 212, 'bakover', { s: 13, w: 700, a: 'middle' });
  s += fKraft(300, 131, 300, 81, F.rod, 7) + fKraft(300, 239, 300, 289, F.rod, 7);
  s += fT(326, 100, '0,5 × vekta sidevegs', { s: 14, w: 800, f: F.rod }) + fT(326, 276, '0,5 × vekta sidevegs', { s: 14, w: 800, f: F.rod });
  s += fBoks(20, 300, 560, 46, F.pap, F.lys) + fT(300, 320, 'Varebil (N1) og små tilhengere (O1, O2): 1,0 × vekta framover', { s: 13, w: 700, a: 'middle' }) + fT(300, 338, 'Sikringen skal også hindre at lasten heller eller velter.', { s: 13, f: F.gra, a: 'middle' });
  return fSvg(600, 356, 'Lasten sett ovenfra med piler: 0,8 ganger vekta framover og 0,5 ganger vekta bakover og til hver side', s);
})();

/* A-02 Treghet: hvor vil lasten? */
const FIG_TREGHET = (() => {
  let s = fPilDef('k5c', F.rod) + fPilDef('k5d', F.gra);
  const bil = `<rect x="0" y="20" width="110" height="46" fill="#f4f1ea" stroke="${F.gra}" stroke-width="2"/><path d="M113 30 h22 q12 0 16 14 l3 10 v12 h-41 z" fill="#c9ced3" stroke="${F.gra}" stroke-width="2"/>${fHjul(28, 72, 9)}${fHjul(132, 72, 9)}<rect x="34" y="34" width="40" height="32" fill="${F.tre}" stroke="${F.trek}" stroke-width="2"/>`;
  const panel = (x, tittel, kraft, inn) => fBoks(x, 10, 188, 210, F.pap, F.lys, 12) + fT(x + 94, 38, tittel, { s: 16, w: 800, a: 'middle' }) + inn + fT(x + 94, 200, kraft, { s: 14, w: 800, f: F.rod, a: 'middle' });
  s += panel(4, 'Bremsing', 'ca. 8 N per kg', `<g transform="translate(${4 + 16} 70)">${bil}</g>` + fKraft(98, 120, 150, 120, F.rod, 5) + fT(94, 172, 'Lasten vil framover', { s: 13, a: 'middle' }));
  s += panel(206, 'Akselerasjon', 'ca. 5 N per kg', `<g transform="translate(${206 + 16} 70)">${bil}</g>` + fKraft(252, 120, 214, 120, F.rod, 5) + fT(300, 172, 'Lasten vil bakover', { s: 13, a: 'middle' }));
  s += panel(408, 'Sving', 'ca. 5 N per kg', `<path d="M428 62 Q502 178 576 62" fill="none" stroke="${F.lys}" stroke-width="22"/><path d="M428 62 Q502 178 576 62" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="8 8"/><rect x="485" y="101" width="34" height="20" fill="${F.tre}" stroke="${F.trek}" stroke-width="2"/>` + fKraft(502, 125, 502, 156, F.rod, 5) + fT(502, 180, 'Lasten vil utover', { s: 13, a: 'middle' }));
  s += fT(300, 246, 'Kjøreretning er mot høyre. Lasten vil fortsette i samme fart og retning (treghet).', { s: 13, f: F.gra, a: 'middle' });
  return fSvg(600, 256, 'Tre tegninger: ved bremsing vil lasten framover, ved akselerasjon bakover og i sving utover', s);
})();

/* A-02 Friksjon holder igjen en del – resten må sikres */
const FIG_FRIKSJON = (() => {
  const x0 = 40, k = 0.065;
  let s = fT(20, 30, 'Eksempel: 1 000 kg, friksjon µ = 0,3', { s: 15, w: 800 });
  s += fT(20, 54, 'Tyngde ca. 10 000 N. Kravet framover: 0,8 × 10 000 N = 8 000 N', { s: 13, f: F.gra });
  s += `<rect x="${x0}" y="80" width="${8000 * k}" height="54" fill="none" stroke="${F.ink}" stroke-width="2"/>`;
  s += `<rect x="${x0}" y="80" width="${3000 * k}" height="54" fill="#dceccc" stroke="${F.gronn}" stroke-width="2"/>` + fT(x0 + 1500 * k, 104, 'Friksjonen', { s: 14, w: 800, a: 'middle', f: F.gronn }) + fT(x0 + 1500 * k, 123, '3 000 N', { s: 14, w: 700, a: 'middle' });
  s += `<rect x="${x0 + 3000 * k}" y="80" width="${5000 * k}" height="54" fill="#fff0e0" stroke="${F.ora}" stroke-width="2"/>` + fT(x0 + 5500 * k, 104, 'Må sikres med blokkering eller surring', { s: 14, w: 800, a: 'middle', f: '#8a4b00' }) + fT(x0 + 5500 * k, 123, '5 000 N', { s: 14, w: 700, a: 'middle' });
  s += `<path d="M${x0} 146 v8 H${x0 + 8000 * k} v-8" fill="none" stroke="${F.ink}" stroke-width="2"/>` + fT(x0 + 4000 * k, 174, 'Kravet framover: 8 000 N', { s: 14, w: 800, a: 'middle' });
  s += fT(20, 206, 'Friksjonen holder igjen tyngden × µ = 10 000 N × 0,3 = 3 000 N.', { s: 13 });
  s += fT(20, 226, 'Ujevn veg kan få godset til å lette – da forsvinner friksjonen et øyeblikk.', { s: 13, f: F.gra });
  return fSvg(600, 240, 'Stolpe som viser at friksjonen holder igjen 3 000 av 8 000 newton, og at 5 000 newton må sikres', s);
})();

/* B-01 Blokkering sett ovenfra */
const FIG_BLOKKERING = (() => {
  let s = fPilDef('k5e', F.ink);
  s += fT(20, 26, '← KJØRERETNING', { s: 13, w: 700 });
  s += `<rect x="20" y="70" width="56" height="150" rx="10" fill="#c9ced3" stroke="${F.gra}" stroke-width="2"/>`;
  s += `<text x="48" y="145" font-size="11" font-weight="700" fill="${F.ink}" text-anchor="middle" transform="rotate(-90 48 145)">FØRERHUS</text>`;
  s += `<rect x="86" y="44" width="490" height="202" fill="${F.pap}" stroke="${F.gra}" stroke-width="2"/>`;
  s += `<rect x="86" y="44" width="12" height="202" fill="${F.bla}"/><rect x="564" y="44" width="12" height="202" fill="${F.ora}"/>`;
  const pall = (x, y) => `<rect x="${x}" y="${y}" width="76" height="92" fill="${F.tre}" stroke="${F.trek}" stroke-width="2"/>`;
  s += pall(100, 56) + pall(178, 56) + pall(256, 56) + pall(100, 150) + pall(178, 150) + pall(256, 150);
  s += `<rect x="334" y="150" width="40" height="92" fill="#e9e2d2" stroke="${F.trek}" stroke-width="2" stroke-dasharray="5 3"/>` + pall(334, 56);
  s += `<rect x="414" y="52" width="10" height="190" fill="${F.gul}" stroke="${F.trek}"/>`;
  s += `<line x1="100" y1="150" x2="100" y2="242" stroke="none"/>`;
  /* forklaringer */
  const lapp = (x1, y1, x2, y2, tekst, o) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${F.ink}" stroke-width="1.5"/><circle cx="${x1}" cy="${y1}" r="3.5" fill="${F.ink}"/>` + fT(x2, y2 + (o && o.dy || 0), tekst, Object.assign({ s: 13, w: 700 }, o || {}));
  s += lapp(92, 240, 92, 276, ['Inntil frontveggen'], { a: 'middle', dy: 14 });
  s += lapp(354, 230, 300, 276, ['Mellomlegg fyller', 'tomrommet'], { a: 'middle', dy: 14 });
  s += lapp(419, 236, 460, 276, ['Sperrebom der', 'lasten slutter'], { a: 'middle', dy: 14 });
  s += lapp(570, 236, 570, 276, ['Baklem'], { a: 'middle', dy: 14 });
  s += `<path d="M300 44 v-12 M300 56 v0" stroke="${F.ink}"/>`;
  s += fT(300, 26, 'Maks 15 cm luft mot sidekarmen', { s: 13, w: 700, a: 'middle', f: F.rod });
  return fSvg(600, 316, 'Lasteplan sett ovenfra: paller inntil frontveggen, mellomlegg, sperrebom og baklem', s);
})();

/* B-01 Blokkering mot velt */
const FIG_VELT = (() => {
  const panel = (x, tittel, h, ok) => {
    const kx = x + 70, gy = 200;
    return fBoks(x, 10, 288, 220, F.pap, F.lys, 12) + fT(x + 144, 38, tittel, { s: 15, w: 800, a: 'middle', f: ok ? F.gronn : F.rod })
      + `<line x1="${x + 20}" y1="${gy}" x2="${x + 268}" y2="${gy}" stroke="${F.ink}" stroke-width="4"/>`
      + `<rect x="${kx}" y="${gy - 140}" width="70" height="140" fill="${F.tre}" stroke="${F.trek}" stroke-width="2"/>`
      + `<circle cx="${kx + 35}" cy="${gy - 70}" r="7" fill="${F.ink}"/>` + fT(kx + 35, gy - 80, 'TP', { s: 12, w: 800, a: 'middle' })
      + `<rect x="${kx + 72}" y="${gy - h}" width="30" height="${h}" fill="${ok ? '#dceccc' : '#fbe7e4'}" stroke="${ok ? F.gronn : F.rod}" stroke-width="2"/>`
      + `<line x1="${kx + 35}" y1="${gy - 70}" x2="${kx + 112}" y2="${gy - 70}" stroke="${F.gra}" stroke-dasharray="4 4"/>`
      + fT(kx + 112, gy - h + 16, ok ? ['Blokkering', 'opp til TP'] : ['Blokkering', 'for lav'], { s: 13, w: 700, lh: 16 });
  };
  const s = panel(4, 'Kan velte', 40, false) + panel(308, 'Velter ikke den veien', 72, true)
    + fT(300, 252, 'TP = tyngdepunktet. Høyt tyngdepunkt gir større fare for velt.', { s: 13, f: F.gra, a: 'middle' });
  return fSvg(600, 262, 'Et høyt kolli med blokkering som er for lav, og et kolli med blokkering opp til tyngdepunktet', s);
})();

/* B-02 Surringsvinkelen ved overfallssurring */
const FIG_VINKEL = (() => {
  const cx = 60, cy = 255, r = 205;
  const pt = (g, rr) => [cx + (rr || r) * Math.cos(g * Math.PI / 180), cy - (rr || r) * Math.sin(g * Math.PI / 180)].map(v => v.toFixed(1));
  const sektor = (a, b, fyll) => { const [x1, y1] = pt(a), [x2, y2] = pt(b); return `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 0 0 ${x2} ${y2} Z" fill="${fyll}" stroke="#fff" stroke-width="2"/>`; };
  let s = sektor(0, 30, '#fbe7e4') + sektor(30, 75, '#fdf0d2') + sektor(75, 90, '#dceccc');
  s += `<line x1="${cx - 20}" y1="${cy}" x2="${cx + r + 4}" y2="${cy}" stroke="${F.ink}" stroke-width="4"/>` + fT(cx + r + 4, cy + 20, 'planet', { s: 12, f: F.gra, a: 'end' });
  const [lx, ly] = pt(55, r - 10);
  s += `<line x1="${cx}" y1="${cy}" x2="${lx}" y2="${ly}" stroke="${F.ora}" stroke-width="6" stroke-linecap="round"/>` + fT(+lx + 10, +ly + 4, 'stroppen', { s: 13, w: 700, f: F.ora });
  const [ax, ay] = pt(55, 50);
  s += `<path d="M${cx + 50} ${cy} A50 50 0 0 0 ${ax} ${ay}" fill="none" stroke="${F.ink}" stroke-width="2"/>` + fT(cx + 58, cy - 18, 'vinkel', { s: 12, w: 700 });
  [30, 75, 90].forEach(g => { const [x, y] = pt(g, r + 14); s += fT(x, +y + 5, g + '°', { s: 13, w: 800, a: g === 90 ? 'middle' : 'start' }); });
  const forklar = (y, fyll, kant, tittel, tekst) => fBoks(390, y, 200, 62, fyll, kant) + fT(402, y + 22, tittel, { s: 14, w: 800 }) + fT(402, y + 42, tekst, { s: 12, lh: 15 });
  s += forklar(30, '#dceccc', F.gronn, '75–90°', ['Tabellen gjelder']) + forklar(102, '#fdf0d2', F.ora, '30–75°', ['Dobbelt så mange stropper']) + forklar(174, '#fbe7e4', F.rod, 'Under 30°', ['Velg en annen metode']);
  s += fT(20, 292, 'Jo brattere stroppen står, desto mer presser den lasten ned mot planet.', { s: 13, f: F.gra });
  return fSvg(600, 302, 'Kvartsirkel som viser surringsvinkler: 75 til 90 grader gir full effekt, 30 til 75 grader krever dobbelt så mange stropper, under 30 grader må du velge en annen metode', s);
})();

/* B-02 Merkelappen på et surrebånd */
const FIG_MERKELAPP = (() => {
  let s = `<rect x="0" y="118" width="284" height="34" fill="${F.ora}" opacity=".85"/>`;
  s += `<rect x="40" y="24" width="210" height="236" rx="6" fill="#e3f1f4" stroke="${F.bla}" stroke-width="3"/>`;
  s += fT(145, 52, 'SURREBÅND', { s: 15, w: 900, a: 'middle', f: F.bla });
  const linje = (y, tekst, o) => fT(58, y, tekst, Object.assign({ s: 15, w: 800 }, o || {}));
  s += linje(88, 'LC 1 600 daN') + linje(120, 'SHF 50 daN') + linje(152, 'STF 400 daN');
  s += linje(186, 'Produsent · år · materiale', { s: 12, w: 400, f: F.gra }) + linje(206, 'EN 12195-2', { s: 12, w: 400, f: F.gra });
  s += `<rect x="54" y="220" width="182" height="26" rx="4" fill="${F.rod}"/>` + fT(145, 238, 'NOT FOR LIFTING', { s: 13, w: 900, a: 'middle', f: '#fff' });
  const pil = (y, tittel, tekst) => `<line x1="200" y1="${y - 5}" x2="290" y2="${y - 5}" stroke="${F.ink}" stroke-width="1.5"/><circle cx="290" cy="${y - 5}" r="3.5" fill="${F.ink}"/>` + fT(300, y - 8, tittel, { s: 14, w: 800 }) + fT(300, y + 10, tekst, { s: 12, f: F.gra });
  s += pil(88, 'LC – lashing capacity', 'Det båndet tåler i rett strekk. Dette regner du med.');
  s += pil(130, 'SHF – standard håndkraft', 'Kraften du bruker på strammeren.');
  s += pil(172, 'STF – strammekraft', 'Kraften du oppnår i båndet.');
  s += fT(300, 218, 'Ikke forveksle LC med bruddstyrken', { s: 13, w: 800, f: F.rod }) + fT(300, 236, '(f.eks. 4 000 kg) som også kan stå på lappen.', { s: 12, f: F.gra });
  s += fT(300, 262, 'Mangler lappen? Kasser båndet.', { s: 13, w: 800 });
  return fSvg(600, 280, 'Merkelapp på et surrebånd med LC, SHF og STF forklart', s);
})();

/* C-01 Fart i sving og klosser for ruller */
const FIG_SVING = (() => {
  let s = fT(150, 28, 'Kraften utover i sving', { s: 15, w: 800, a: 'middle' });
  const bar = (x, enhet, fart, kraft) => `<rect x="${x}" y="${220 - enhet * 17}" width="56" height="${enhet * 17}" fill="${F.rod}" opacity="${.35 + enhet / 15}"/>` + fT(x + 28, 214 - enhet * 17, kraft, { s: 14, w: 900, a: 'middle', f: F.rod }) + fT(x + 28, 240, fart, { s: 13, w: 700, a: 'middle' });
  s += bar(40, 1, '1 × fart', '1 ×') + bar(122, 4, '2 × fart', '4 ×') + bar(204, 9, '3 × fart', '9 ×');
  s += `<line x1="30" y1="220" x2="276" y2="220" stroke="${F.ink}" stroke-width="2"/>`;
  s += fT(150, 266, 'Dobbel fart gir fire ganger så stor kraft.', { s: 12, f: F.gra, a: 'middle' });
  s += `<line x1="306" y1="16" x2="306" y2="276" stroke="${F.lys}" stroke-dasharray="4 4"/>`;
  s += fT(450, 28, 'Klosser for ruller', { s: 15, w: 800, a: 'middle' });
  const cx = 440, cy = 140, r = 78, gy = cy + r, kh = Math.round(r / 3);
  s += `<line x1="326" y1="${gy}" x2="590" y2="${gy}" stroke="${F.ink}" stroke-width="4"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#efe9ff" stroke="${F.gra}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="18" fill="#fff" stroke="${F.gra}" stroke-width="2"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${gy}" stroke="${F.bla}" stroke-width="2"/>` + fT(cx + 6, cy + 46, 'r', { s: 15, w: 800, f: F.bla });
  s += `<path d="M${cx - 76} ${gy} L${cx - 48} ${gy - kh} L${cx - 40} ${gy - kh} L${cx - 40} ${gy} Z" fill="${F.gul}" stroke="${F.trek}" stroke-width="2" transform="translate(-28 0)"/>`;
  s += `<path d="M${cx + 76} ${gy} L${cx + 48} ${gy - kh} L${cx + 40} ${gy - kh} L${cx + 40} ${gy} Z" fill="${F.gul}" stroke="${F.trek}" stroke-width="2" transform="translate(28 0)"/>`;
  s += fT(cx + 86, gy + 20, 'min. ⅓ r', { s: 13, w: 800, a: 'middle' }) + fT(cx - 86, gy + 20, 'min. ⅓ r', { s: 13, w: 800, a: 'middle' });
  s += fT(450, 262, ['Én eller to ruller: kloss minst ⅓ av radien.', 'Surr fast i tillegg.'], { s: 12, f: F.gra, a: 'middle', lh: 15 });
  return fSvg(600, 286, 'Søylediagram som viser at dobbel fart gir fire ganger så stor kraft i sving, og en rull med klosser på minst en tredel av radien', s);
})();

/* C-02 Slik bruker du lastsikringsheftet */
const FIG_HEFTE = (() => {
  let s = fPilDef('k5f', F.gra);
  const st = [['Finn fakta', ['Vekt, friksjon µ', '(ukjent: 0,20),', 'H/B og H/L']], ['Slå opp', ['Hva én sikring', 'holder – gli og', 'tippe']], ['Regn ut', ['Vekt ÷ tabell-', 'verdi. Rund', 'alltid opp.']], ['Velg', ['Gjør det for alle', 'retninger. Høyeste', 'antall gjelder.']]];
  const w = 134, g = 17;
  st.forEach(([t, u], i) => { const x = 6 + i * (w + g); s += fBoks(x, 20, w, 140, i === 3 ? '#dceccc' : '#e3f1f4') + fNr(x + 22, 44, i + 1, F.bla) + fT(x + 42, 49, t, { s: 15, w: 800 }) + fT(x + 12, 82, u, { s: 13, lh: 18 });
    if (i < 3) s += fPil('k5f', x + w + 2, 90, x + w + g - 2, 90, F.gra, 3); });
  s += fBoks(6, 176, 588, 76, F.pap, F.lys) + fT(20, 200, 'Tabellene i heftet forutsetter:', { s: 14, w: 800 })
    + fT(20, 222, ['LC 1 600 daN · SHF 50 daN · STF 400 daN · surrefester 2 000 daN', 'Annet utstyr? Bruk en omregningsfaktor, f.eks. aktuell STF ÷ 400.'], { s: 13, f: F.gra, lh: 18 });
  return fSvg(600, 262, 'Fire steg for å bruke lastsikringsheftet: finn fakta, slå opp, regn ut og velg høyeste antall', s);
})();

/* C-03 H/B og H/L */
const FIG_HB = (() => {
  const vis = (x, tittel, bredde, navn, verdi, resultat) => {
    const kx = x + 150 - bredde / 2, gy = 220, h = 150;
    return fT(x + 150, 30, tittel, { s: 15, w: 800, a: 'middle' }) + `<line x1="${x + 20}" y1="${gy}" x2="${x + 280}" y2="${gy}" stroke="${F.ink}" stroke-width="4"/>`
      + `<rect x="${kx}" y="${gy - h}" width="${bredde}" height="${h}" fill="${F.tre}" stroke="${F.trek}" stroke-width="2"/><circle cx="${x + 150}" cy="${gy - h / 2}" r="6" fill="${F.ink}"/>`
      + `<path d="M${kx - 16} ${gy - h} v${h} M${kx - 22} ${gy - h} h12 M${kx - 22} ${gy} h12" stroke="${F.bla}" stroke-width="2"/>` + fT(kx - 26, gy - h / 2 + 5, 'H = 1,8', { s: 13, w: 800, f: F.bla, a: 'end' })
      + `<path d="M${kx} ${gy + 16} h${bredde} M${kx} ${gy + 10} v12 M${kx + bredde} ${gy + 10} v12" stroke="${F.ora}" stroke-width="2"/>` + fT(x + 150, gy + 38, `${navn} = ${verdi}`, { s: 13, w: 800, f: F.ora, a: 'middle' })
      + fBoks(x + 40, 272, 220, 40, F.pap, F.lys) + fT(x + 150, 297, resultat, { s: 14, w: 800, a: 'middle' });
  };
  const s = vis(0, 'Sett bakfra (sidevegs)', 90, 'B', '1,2', 'H/B = 1,8 ÷ 1,2 = 1,5') + vis(300, 'Sett fra siden (framover/bakover)', 180, 'L', '2,4', 'H/L = 1,8 ÷ 2,4 = 0,75')
    + `<line x1="300" y1="14" x2="300" y2="316" stroke="${F.lys}" stroke-dasharray="4 4"/>`
    + fT(300, 340, 'Rund opp til nærmeste tabellverdi i heftet. Prikken er tyngdepunktet. Mål i meter.', { s: 13, f: F.gra, a: 'middle' });
  return fSvg(600, 352, 'Et kolli sett bakfra og fra siden med mål for høyde, bredde og lengde, og utregning av H/B og H/L', s);
})();

const FIGUR = {
  t1: { svg: FIG_KRAV, tekst: 'Kravene i forskrift om bruk av kjøretøy § 3-3 for tunge kjøretøy. Pilene viser hvor stor del av lastens vekt sikringen må tåle i hver retning.' },
  t2: [{ svg: FIG_TREGHET, tekst: 'Lasten står ikke fast av seg selv. Den vil fortsette i samme fart og retning når bilen bremser, akselererer eller svinger.' },
       { svg: FIG_FRIKSJON, tekst: 'Friksjonen tar en del av kraften. Resten må du sikre med blokkering eller surring.' }],
  t3: [{ svg: FIG_BLOKKERING, tekst: 'Blokkering betyr at lasten står tett inntil noe som hindrer den i å flytte seg: frontveggen, mellomlegg, sperrebommer og baklemmen.' },
       { svg: FIG_VELT, tekst: 'Mot velt må blokkeringen gå høyt nok – helt opp til tyngdepunktet.' }],
  t4: [{ svg: FIG_VINKEL, tekst: 'Surringsvinkelen er vinkelen mellom planet og stroppen. Tabellene for overfallssurring gjelder ved 75–90°.' },
       { svg: FIG_MERKELAPP, tekst: 'Merkingen på et surrebånd etter EN 12195-2. Båndet skal aldri brukes til løft.' }],
  t5: { svg: FIG_SVING, tekst: 'Kraften utover i sving øker med farten i andre. Ruller sikres med klosser og surring.' },
  t6: { svg: FIG_HEFTE, tekst: 'Fire steg når du regner med lastsikringsheftet «Lastsikring ved vegtransport».' },
  t7: { svg: FIG_HB, tekst: 'Til tippetabellene trenger du H/B og H/L. Målene her er bare et eksempel.' }
};


TLL.registrer({
  id: 'kap5',
  fag: 'Transport, logistikk og løfteoperasjoner',
  nr: 5,
  tittel: 'Sikring av last etter gjeldende forskrifter',
  kortTittel: 'Sikring av last',
  oppsett: 'fokus',   // forsøk: enklere kapittelside (se felles/README.md)
  ingress: 'Hvorfor lasten må sitte fast, hvilke krefter den utsettes for, og hvordan du sikrer den med låsing, blokkering og surring – etter regelverket som gjelder i dag.',
  kompetansemal: [
    { kode: 'TOL02-01 · KV427', tekst: 'sikre last etter gjeldende forskrifter' },
    { kode: 'TOL02-01 · KV427', tekst: 'bruke ulike metoder og utstyr for å utføre sikre laste-, losse- og løfteoperasjoner' }
  ],
  visKapittelkilder: true,
  filmLenker: [
    { type: 'Fagfilm · NDLA', tittel: N.viktig[0], url: NDLA_R + N.viktig[1] },
    { type: 'Fagfilm · NDLA', tittel: N.tre[0], url: NDLA_R + N.tre[1] },
    { type: 'Fagfilm · NDLA', tittel: N.kolli[0], url: NDLA_R + N.kolli[1] },
    { type: 'Fagfilm · NDLA', tittel: N.forsp[0], url: NDLA_R + N.forsp[1] },
    { type: 'Fagfilm · NDLA', tittel: N.demo[0], url: NDLA_R + N.demo[1] }
  ],
  /* Faste poster (se felles/README.md): lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer» */
  fastePoster: {
    spill: '/spill/minispill/?s=lastsikring'
    // avatarvideo: kommer
  },
  exitTicket: [
    'Du kjører en tung lastebil med 10 tonn last. Hvor mange tonn må sikringen minst tåle framover, og hvor mange til sidene og bakover?',
    'Forklar forskjellen på blokkering og surring. Gi ett eksempel på hver.',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    // KUN egenprodusert materiell her (f.eks. egne lysark). IKKE last opp forlagets presentasjon eller PDF-er.
    presentasjon: 'https://gamma.app/docs/Kapittel-5-Sikring-av-last-pxxgviezgffefo9',
    laerebok: 'Læreboka, kapittel 5 (s. 117–158)',
    arbeidsbok: 'Arbeidsboka, kapittel 5 (oppgave 5.1–5.21)',
    ndlaEmne: NDLA_E,
    ndlaEmneNavn: 'Emnet «Sikring av last» på NDLA',
    ordliste: NDLA_R + N.begreper[1],
    ordlisteNavn: 'Begreper i lastsikring (NDLA)'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Regelverket for sikring av last',
    figur: FIGUR.t1,
    kort: 'Hvorfor lasten må sikres, forskrift om bruk av kjøretøy §§ 3-2 og 3-3, kravene 0,8 og 0,5, kjøretøygrupper, standarder og veiledere.',
    bok: 'Læreboka 5.1–5.3 (s. 118–123)',
    mal: ['forklare hvorfor både sjåfører og logistikkoperatører må kunne sikre last','gjengi hvor mye lastsikringen minst skal tåle framover, bakover og sidevegs','finne ut hvilket krav som gjelder for ulike kjøretøygrupper','nevne de godkjente sikringsmetodene og hvor reglene og veilederne finnes','forklare når transportforetaket må gi sjåføren skriftlig sikringsdokumentasjon'],
    punkter: [
      'Last som forskyver seg, velter eller faller av, kan skade sjåføren, andre trafikanter, godset og kjøretøyet. Derfor er sikring av last både et <b>trafikksikkerhetstiltak</b> og et krav i loven.',
      'Sikring av last er pensum i føreropplæringen for tunge kjøretøy og i yrkessjåførutdanningen. <b>Logistikkoperatører</b> laster også biler og konteinere – og må derfor kunne reglene.',
      'EU vedtok i 2014 et direktiv om <b>utekontroll</b> (kontroll av kjøretøy langs veg). Det ga et felles minimumsnivå for lastsikring. Norge innførte nivået fra <b>1. januar 2018</b> i <b>forskrift om bruk av kjøretøy, §§ 3-2 og 3-3</b>.',
      '§ 3-2 handler om plassering: sjåføren skal ha godt utsyn, lys og skilt skal ikke dekkes til, vekta skal fordeles jevnt – og minst <b>20 %</b> av totalvekta skal ligge på hjulene som styrer. Godset skal ikke kunne falle eller renne av, slepe i vegen, støve eller sjenere andre.',
      '<b>Nytt fra 1. juni 2026 – § 3-2a:</b> Transportforetaket skal sørge for at sjåføren kan sikre lasten etter reglene (kjøretøy over 3 500 kg). Ved gods med <b>høy transportrisiko</b> skal sjåføren ha med <b>skriftlig dokumentasjon</b> på hvordan lasten skal sikres og med hvilket utstyr – for eksempel ved høyde/bredde over 3, betongelementer, stålcoiler, kabeltromler, stående papirruller og krokløftcontainere. Dokumentasjonen skal være klar før lasting og kunne vises fram ved kontroll.',
      '§ 3-3 setter kravene. For tunge kjøretøy (M2, M3, N2, N3, O3, O4 og raske traktorer) skal sikringen tåle <b>0,8 × godsets vekt framover</b> og <b>0,5 × vekta bakover og sidevegs</b>. For lettere kjøretøy, som varebil (N1) og små tilhengere (O1, O2), er kravet <b>1,0 × vekta framover</b>. Sikringen skal også hindre at lasten <b>heller eller velter</b>.',
      'Godkjente metoder er <b>låsing, blokkering, direktesurring og overfallssurring</b> – eller en kombinasjon. Veilederne beskriver også <b>loopsurring</b> og <b>grimesurring</b>. Det gamle ordet «stenging» heter nå <b>blokkering</b>.',
      'Utstyret skal oppfylle europeiske standarder, for eksempel <b>EN 12195</b> (beregning, stropper, kjetting, ståltau), <b>EN 12640</b> (surringspunkter) og <b>EN 12642</b> (styrken i påbygget). Gode hjelpemidler er IRU-veilederen med «Quick Lashing Guide», den svenske TYA-veilederen og lastsikringsapper.',
      'Ved <b>kombinert transport</b> (for eksempel bil + ferje eller bil + tog) skal lasten sikres etter reglene for alle transportformene på turen.'
    ],
    ndla: [['Lovdata: forskrift om bruk av kjøretøy, kapittel 3', 'https://lovdata.no/dokument/SF/forskrift/1990-01-25-92/KAPITTEL_4', 'Lovtekst'], N.togbat, N.brosjyre, N.lasting, N.bil],
    arbeidsbok: '5.1, 5.2, 5.3, 5.8, 5.9',
    ekstra: MERKNAD_UTDATERT,
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Reglene er skrevet av erfaring', tekst:['Mange regler i transport finnes fordi noe har gått galt. Kravet om at lasten skal tåle 0,8 ganger vekta framover er ikke et tilfeldig tall – det er målt i forsøk med bråbremsing.','Det er lett å tenke at regler er noe kontrolløren bryr seg om. Men den som får en løs pall gjennom frontveggen, er sjåføren. Den som møter et lass som glir av i en sving, er en annen trafikant.','En god fagarbeider følger reglene også når ingen kontrollerer – fordi hun vet hvorfor de finnes.'], sporsmal:['Hvilke regler på skolen eller i praksis forstår du bedre når du vet hvorfor de finnes?','Hvem har du ansvar for når du laster en bil som andre skal kjøre?'], handling:'Spør en sjåfør eller instruktør i praksis om en gang lasten nesten gikk galt – og hva de lærte av det.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: regelverket', kort:[
        ['Forskrift om bruk av kjøretøy','Forskriften med de norske reglene for plassering og sikring av gods (§§ 3-2 og 3-3).'],
        ['Utekontroll','Kontroll av kjøretøy langs vegen. Et EU-direktiv fra 2014 ga felles krav til lastsikring ved slike kontroller.'],
        ['0,8 × vekta','Hvor mye sikringen minst skal tåle framover på tunge kjøretøy.'],
        ['0,5 × vekta','Hvor mye sikringen minst skal tåle bakover og sidevegs.'],
        ['1,0 × vekta','Kravet framover på lettere kjøretøy, for eksempel varebil og små tilhengere.'],
        ['Låsing','Godset festes direkte til kjøretøyet med låser, for eksempel konteinerlåser.'],
        ['Blokkering','Godset plasseres inntil vegger, lemmer, staker eller mellomlegg slik at det ikke kan flytte seg. Før kalt «stenging».'],
        ['Surring','Godset festes med stropper, kjetting, ståltau eller lignende.'],
        ['N3','Lastebil med tillatt totalvekt over 12 000 kg.'],
        ['N1','Varebil – bil for gods med tillatt totalvekt opptil 3 500 kg.'],
        ['O4','Tilhenger eller semitrailer med tillatt totalvekt over 10 000 kg.'],
        ['EN 12195-1','Standarden som beskriver hvordan surringskrefter skal beregnes.'],
        ['Quick Lashing Guide','Kortversjon av IRU-veilederen med tabeller for hvor mye ulike sikringer holder.'],
        ['Kombinert transport','Transport med flere transportformer, for eksempel bil og ferje. Lasten må sikres for alle.'],
        ['§ 3-2a (fra 2026)','Transportforetaket skal veilede sjåføren og gi skriftlig sikringsdokumentasjon ved gods med høy transportrisiko.'],
        ['Høy transportrisiko','F.eks. gods med høyde/bredde over 3, betongelementer, stål, kabeltromler, stående papirruller og krokløftcontainere.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Hvorfor og hvor mye?', sp:[
        { q:'Hvor mye skal lastsikringen på en tung lastebil minst tåle framover?', a:['0,5 ganger godsets vekt','0,8 ganger godsets vekt','2 ganger godsets vekt','Det finnes ikke noe krav'], r:1, f:'Framover 0,8 – bakover og sidevegs 0,5.' },
        { q:'Hvor mye skal sikringen minst tåle sidevegs?', a:['0,5 ganger godsets vekt','0,8 ganger godsets vekt','1,0 ganger godsets vekt','0,2 ganger godsets vekt'], r:0, f:'Halve vekta sidevegs og bakover.' },
        { q:'Hvilken forskrift har de norske reglene for sikring av last?', a:['Arbeidsmiljøloven','Forskrift om bruk av kjøretøy','Kjøpsloven','Forskrift om førerkort'], r:1, f:'Reglene står i §§ 3-2 og 3-3.' },
        { q:'Hvorfor må en logistikkoperatør kunne lastsikring?', a:['Fordi logistikkoperatører ofte laster biler og konteinere','Fordi de skal kjøre bilen','Fordi det står på fraktbrevet','Det trenger de ikke'], r:0, f:'Den som laster, påvirker hvor godt lasten kan sikres.' },
        { q:'Hvilken av disse er IKKE en sikringsmetode i forskriften?', a:['Låsing','Blokkering','Surring','Presenning'], r:3, f:'Presenning beskytter mot vær og vind, men sikrer ikke lasten.' },
        { q:'Fra når gjaldt EUs minimumsnivå for lastsikring i Norge?', a:['1. januar 2008','1. januar 2018','1. januar 2024','Det gjelder ikke i Norge'], r:1, f:'Det ble innført gjennom forskrift om bruk av kjøretøy fra 1. januar 2018.' }
      ]},
      { type:'tf', id:'t1-tf', nivaa:1, tittel:'Sant eller usant: regelverket', ps:[
        ['Minst 20 % av kjøretøyets aktuelle totalvekt skal hvile på hjulene som styrer.', true, 'Ellers blir bilen vanskelig å styre.'],
        ['Det er lov å dekke til baklysene hvis lasten er godt surret.', false, 'Påbudt lys og kjennemerker skal ikke dekkes til.'],
        ['Reglene om sikring gjelder også for kjetting, tau og presenning på bilen.', true, 'Heller ikke festemidlene skal kunne falle av eller slenge.'],
        ['«Stenging» og «blokkering» betyr det samme.', true, 'Forskriften bruker i dag ordet blokkering. Noen sier også «stempling».'],
        ['På en varebil (N1) er kravet framover 0,8 ganger vekta.', false, 'Lettere kjøretøy som ikke er nevnt i § 3-3 nr. 2, har kravet 1,0 ganger vekta framover.'],
        ['Sikringen skal også hindre at lasten heller eller velter.', true, 'Det holder ikke bare å hindre at lasten glir.'],
        ['Tar du ferje, holder det å sikre lasten for vegtransport.', false, 'Ved kombinert transport må lasten sikres for alle transportformene.'],
        ['Surringer på åpent lasteplan bør ligge innenfor sidelemmene når det er mulig.', true, 'Ellers må løse ender festes så de ikke kan skade andre trafikanter.'],
        ['Fra 1. juni 2026 skal sjåføren ha med skriftlig sikringsdokumentasjon når han frakter betongelementer.', true, '§ 3-2a: Betongelementer regnes som gods med høy transportrisiko.'],
        ['Gods kan stikke 40 cm ut på siden av bilen uten tillatelse hvis det er merket.', false, '§ 3-4: Mer enn 15 cm ut på sidene krever tillatelse fra Statens vegvesen (med unntak for båt).']
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Hvilket krav gjelder?', instr:'Hvor mye skal sikringen minst tåle i retningen som er oppgitt?', kat:['0,5 × vekta','0,8 × vekta','1,0 × vekta'], items:[
        ['Lastebil N3 – framover',1,'Tunge kjøretøy: 0,8 framover.'],
        ['Lastebil N3 – sidevegs',0,'Sidevegs er kravet 0,5.'],
        ['Semitrailer O4 – framover',1,'O4 er nevnt i § 3-3 nr. 2.'],
        ['Semitrailer O4 – bakover',0,'Bakover er kravet 0,5.'],
        ['Varebil N1 – framover',2,'Lettere kjøretøy: 1,0 framover.'],
        ['Varebil N1 – sidevegs',0,'Sidevegs er det 0,5 for alle.'],
        ['Tilhenger O2 (bak personbil) – framover',2,'O2 er ikke nevnt i nr. 2, så kravet er 1,0.'],
        ['Lastebil N2 – framover',1,'N2 er nevnt i nr. 2.']
      ]},
      { type:'calc', id:'t1-c1', nivaa:1, gen:'sikrkrav', tittel:'Hvor mye skal sikringen tåle?', antall:5 },
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Kjøretøygrupper', instr:'Koble kjøretøygruppen med riktig beskrivelse.', par:[
        ['M1','Personbil med høyst 8 sitteplasser i tillegg til føreren'],
        ['M3','Buss med over 8 sitteplasser og tillatt totalvekt over 5 000 kg'],
        ['N1','Varebil med tillatt totalvekt opptil 3 500 kg'],
        ['N2','Lastebil over 3 500 kg, men ikke over 12 000 kg'],
        ['N3','Lastebil over 12 000 kg'],
        ['O4','Tilhenger eller semitrailer over 10 000 kg']
      ]},
      { type:'match', id:'t1-m2', nivaa:3, tittel:'Standarder for lastsikringsutstyr', instr:'Koble standarden med det den handler om.', par:[
        ['EN 12195-1','Beregning av surringskrefter'],
        ['EN 12195-2','Surrebånd (stropper) av kunstfiber'],
        ['EN 12195-3','Surringskjettinger'],
        ['EN 12640','Surringspunkter (fester) på kjøretøyet'],
        ['EN 12642','Styrken i påbygget (vegger og lemmer)'],
        ['EN 12641','Presenninger']
      ]},
      { type:'fill', id:'t1-fill', nivaa:2, tittel:'Fyll inn: kravene i § 3-3', tekst:'På en tung lastebil skal lastsikringen minst tåle [[0,8]] ganger godsets vekt framover og [[0,5]] ganger vekta bakover og [[sidevegs]]. Sikringen skal også hindre at lasten heller eller [[velter]]. Godkjente metoder er låsing, [[blokkering]], direktesurring og overfallssurring. Surringskreftene skal beregnes etter standarden [[EN 12195-1]].', ekstra:['1,5','0,2','presenning','EN 283','glir'], f:'På lettere kjøretøy, som varebil, er kravet framover 1,0 ganger vekta.' },
      { type:'order', id:'t1-o1', nivaa:2, tittel:'Planlegg lastsikringen', instr:'Sett stegene i en fornuftig rekkefølge – fra du får oppdraget til bilen ruller.', steg:[
        'Finn ut hva godset veier, hvor høyt det er og hvor tyngdepunktet ligger','Finn ut hvilken kjøretøygruppe bilen er, og hvilke krav som gjelder','Finn friksjonen mellom godset og underlaget','Velg metode – blokker så mye som mulig','Regn ut hvor mange surringer du trenger i tillegg','Last og sikr godset','Kontroller sikringen før avreise','Etterstram etter en tids kjøring'
      ], f:'Blokkering er ofte den enkleste og sikreste løsningen. Surring kommer i tillegg der blokkering ikke holder.' },
      { type:'quiz', id:'t1-q2', nivaa:3, tittel:'Bruk regelverket', sp:[
        { q:'Du har 20 tonn gods på en semitrailer. Hvor mye må sikringen minst holde igjen framover?', a:['10 tonn','16 tonn','20 tonn','8 tonn'], r:1, f:'20 t × 0,8 = 16 t framover. Bakover og sidevegs: 20 t × 0,5 = 10 t.' },
        { q:'Hvorfor er kravet framover høyere enn bakover?', a:['Fordi lasten er tyngre framme','Fordi bråbremsing gir større krefter enn akselerasjon','Fordi frontveggen er svakere','Det er tilfeldig'], r:1, f:'Forsøk viser at bremsekreftene er størst. Når bilen bremser, skyves lasten framover.' },
        { q:'Hvorfor har svenske veiledere et strengere krav sidevegs for rullende last?', a:['Fordi Sverige har flere svinger','Fordi Sverige frakter mye papir på tunge ruller','Fordi svenske lastebiler er smalere','Fordi EU krever det'], r:1, f:'For rullende last sidevegs bruker den svenske veilederen 0,6 i stedet for 0,5.' },
        { q:'En kollega vil bruke en egen beregningsmetode i stedet for EN 12195-1. Hva sier forskriften?', a:['Det er aldri lov','Det kan godtas hvis det kan dokumenteres at sikringen tåler kravene','Det er alltid lov','Bare politiet kan bestemme det'], r:1, f:'Andre metoder kan godtas når det er dokumentert at sikringen minst tåler kreftene i kravet.' },
        { q:'Du skal kjøre en stående papirrull for et transportfirma. Hva krever § 3-2a (fra 1. juni 2026)?', a:['Ingenting spesielt','At firmaet gir deg skriftlig dokumentasjon på hvordan lasten skal sikres, og at du har den med','At du kjører under 50 km/t','At kunden sikrer lasten'], r:1, f:'Stående papirruller regnes som gods med høy transportrisiko. Dokumentasjonen skal kunne vises ved kontroll.' },
        { q:'Et kolli er 2,4 m høyt og 0,7 m bredt. Hvorfor er det ekstra viktig å ha sikringsdokumentasjon?', a:['Fordi høyde/bredde er over 3 – høy transportrisiko etter § 3-2a','Fordi det er tungt','Fordi det er bredt','Det trengs ikke'], r:0, f:'2,4 ÷ 0,7 ≈ 3,4. Over 3 gir dokumentasjonsplikt.' },
        { q:'Du kjører en container fra Stavanger til Danmark med ferje. Hvilke regler gjelder?', a:['Bare vegreglene','Bare sjøreglene','Reglene for både veg og sjø','Ingen – containeren er lukket'], r:2, f:'Ved kombinert transport sikrer du for alle transportformene.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:2, tittel:'Bruk kravene i praksis', sp:[
        { q:'Du kjører en varebil (N1) med 800 kg gods. Hvor mye må sikringen minst tåle framover?', a:['400 kg','640 kg','800 kg','1 000 kg'], r:2, f:'For lette kjøretøy som varebil (N1) er kravet 1,0 × vekta framover: 800 kg × 1,0 = 800 kg.' },
        { q:'En lastebil har 12 tonn gods. Hvor mye må sikringen minst tåle sidevegs?', a:['6 tonn','9,6 tonn','12 tonn','4 tonn'], r:0, f:'Tunge kjøretøy: 0,5 × vekta sidevegs og bakover. 12 t × 0,5 = 6 t.' },
        { q:'Nesten hele lasten står bakerst på lastebilen, og det blir lite vekt på hjulene foran. Hvilket krav i § 3-2 bryter du?', a:['Kravet om skriftlig sikringsdokumentasjon','Kravet om 0,8 × vekta framover','Kravet om at minst 20 % av totalvekta skal ligge på hjulene som styrer','Ingen krav – vektfordelingen bestemmer du selv'], r:2, f:'Vekta skal fordeles jevnt, og minst 20 % av totalvekta skal hvile på hjulene som styrer. Ellers blir bilen vanskelig å styre og bremse.' },
        { q:'Når lasten er på plass, ser du at den dekker til den ene baklykta. Hva gjør du?', a:['Kjører, fordi lasten er godt surret','Laster om slik at lys og skilt blir synlige','Slår på nødblinken','Kjører bare i dagslys'], r:1, f:'Etter § 3-2 skal lasten ikke dekke til lys eller skilt. Du må laste om før du kjører.' },
        { q:'Du blokkerer pallene mot frontveggen og bruker i tillegg overfallssurring. Er det lov å kombinere metoder?', a:['Nei, du skal bare bruke én metode','Ja, forskriften godtar en kombinasjon av de godkjente metodene','Bare hvis lasten veier under 3 500 kg','Bare på ferje'], r:1, f:'Godkjente metoder er låsing, blokkering, direktesurring og overfallssurring – eller en kombinasjon av disse.' },
        { q:'Du vil sjekke om surringspunktene på lasteplanet er laget etter riktig standard. Hvilken standard gjelder for surringspunkter?', a:['EN 12195','EN 12642','EN 12640','ISO 9001'], r:2, f:'EN 12640 gjelder surringspunkter. EN 12195 gjelder beregning og surringsutstyr, og EN 12642 gjelder styrken i påbygget.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Forklar: Hvorfor sikre last?', q:'En ny sommervikar på lageret sier: «Det er jo sjåføren som har ansvaret for lasten. Jeg setter bare pallene inn.» Forklar hvorfor også logistikkoperatøren må kunne lastsikring. Bruk regelverket i svaret.', punkter:[
        'Lasten kan skade folk, gods og kjøretøy hvis den flytter seg',
        'Sikring av last er et trafikksikkerhetstiltak',
        'Reglene står i forskrift om bruk av kjøretøy §§ 3-2 og 3-3',
        'Kravene: 0,8 × vekta framover og 0,5 × vekta bakover og sidevegs (tunge kjøretøy)',
        'Den som laster, bestemmer om lasten kan blokkeres (inntil frontvegg, uten luft)',
        'Riktig plassering gir jevn vektfordeling og nok vekt på styrende hjul',
        'Godt samarbeid mellom lager og sjåfør gjør sikringen enklere og tryggere'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Krefter, friksjon og tyngdepunkt',
    figur: FIGUR.t2,
    podkast: { tittel: 'Fysikken bak lastsikring på norske veier' },
    kort: 'Treghetskrefter ved bremsing, akselerasjon og sving, tyngdekraft i newton, Newtons lover, friksjonskoeffisient og hvor mye friksjonen holder igjen.',
    bok: 'Læreboka 5.4 (s. 124–130)',
    mal: ['forklare hvilke krefter lasten blir utsatt for når bilen bremser, akselererer og svinger','regne om fra kilogram til newton','forklare hva friksjonskoeffisienten forteller','regne ut hvor mye av kraften friksjonen holder igjen, og hvor mye som må sikres i tillegg'],
    punkter: [
      'Lasten står ikke fast av seg selv. Den vil fortsette i samme fart og retning (<b>treghet</b>). Når bilen <b>bremser</b>, skyves lasten <b>framover</b>. Når bilen <b>akselererer</b>, skyves den <b>bakover</b>. I en <b>sving</b> skyves den <b>utover</b>.',
      'Forsøk viser omtrent 8 N per kg ved full bråbremsing og omtrent 5 N per kg ved kraftig akselerasjon og i sving. Det er bakgrunnen for kravene 0,8 og 0,5.',
      'Tyngdekraften trekker 1 kg ned med omtrent <b>10 N</b> (egentlig 9,81 N). Et kolli på 600 kg presses mot planet med 6 000 N. I lastsikring brukes også <b>dekanewton</b>: 1 daN = 10 N.',
      '<b>Newtons 1. lov:</b> Et kolli i ro blir liggende i ro – eller i jevn fart – til en kraft virker på det. <b>2. lov:</b> Kraft = masse × akselerasjon. Dobbelt så tung last gir dobbelt så stor kraft. Tungt gods står altså <i>ikke</i> bedre enn lett gods. <b>3. lov:</b> Til hver kraft finnes en like stor motkraft.',
      '<b>Friksjonskoeffisienten (µ)</b> forteller hvor godt to flater «griper» i hverandre. Den måles med en <b>krengeprøve</b>: Du vipper underlaget til godset begynner å gli. Jo brattere, desto høyere µ.',
      'Eksempler: plastpall mot stålplate har lav friksjon (rundt 0,15–0,2). Tre mot riflet aluminium ligger mellom 0,25 (høvlet tre) og 0,4 (sagd tre). En <b>friksjonsmatte</b> av gummi gir rundt 0,6. Bruk alltid den <b>laveste</b> friksjonen i «stabelen» – det er der godset glir først.',
      'Friksjonen holder igjen <b>tyngden × µ</b>. Resten må sikres med blokkering eller surring. Eksempel: 1 000 kg og µ = 0,3 → friksjonen holder 3 000 N. Kravet framover er 8 000 N, så 5 000 N må sikres.',
      'På ujevn veg («vaskebrett») kan godset lette fra planet et øyeblikk. Da forsvinner friksjonen. Stramme <b>overfallssurringer</b> presser godset ned og holder friksjonen på plass.',
      '<b>Tyngdepunktet</b> er punktet der vi kan tenke oss at all massen er samlet. Høyt tyngdepunkt gir større fare for velt. Kolli med skjevt tyngdepunkt er ofte merket med et eget symbol.'
    ],
    ndla: [N.krefter, N.friksjon, N.demo, N.begreper],
    arbeidsbok: '5.10, 5.11 (friksjon), 5.16, 5.17, 5.18',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Små krefter, store følger', tekst:['En pall på 500 kg står helt rolig på lasteplanet når du kjører jevnt. Men ved en bråbremsing presses den framover med en kraft som tilsvarer 400 kg. Den kraften kan ingen holde igjen med hendene.','Det samme gjelder mye annet: Små ting som ser ufarlige ut når alt går rolig, blir store når noe uventet skjer. En dårlig vane, en snarvei, en løs stropp.','Profesjonelle planlegger for det som kan skje – ikke bare for det som pleier å skje.'], sporsmal:['Hva er «bråbremsingen» i ditt liv – situasjoner der små svakheter plutselig blir store?','Hva kan du gjøre i dag for å være forberedt?'], handling:'Velg én ting du ofte tar en snarvei på, og gjør den grundig hver gang denne uka.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: krefter og friksjon', kort:[
        ['Treghet','Godset vil fortsette i samme fart og retning. Derfor «vil» det videre når bilen bremser.'],
        ['Treghetskraft','Kraften som skyver lasten motsatt vei av kjøretøyets fartsendring.'],
        ['Newton (N)','Enheten for kraft. 1 kg blir trukket ned med omtrent 10 N.'],
        ['Dekanewton (daN)','10 N. Brukes ofte på merkingen av surrebånd.'],
        ['Newtons 1. lov','Et kolli i ro blir i ro – eller i jevn fart – til en kraft virker på det.'],
        ['Newtons 2. lov','Kraft = masse × akselerasjon. Tyngre gods trenger kraftigere sikring.'],
        ['Newtons 3. lov','Til hver kraft finnes en like stor motkraft.'],
        ['Friksjon','Motstanden mot å gli når to flater ligger mot hverandre.'],
        ['Friksjonskoeffisient (µ)','Tall som viser hvor stor friksjonen er mellom to materialer. Høyere tall = bedre grep.'],
        ['Krengeprøve','Test der underlaget vippes til godset glir. Vinkelen viser friksjonen.'],
        ['Friksjonsmatte','Gummimatte som legges under godset for å øke friksjonen (rundt µ = 0,6).'],
        ['Vaskebrett','Ujevn veg der godset kan lette fra planet og miste friksjonen.'],
        ['Tyngdepunkt','Punktet der vi tenker oss at all massen er samlet.'],
        ['Udelbar enhet','Når last og kjøretøy er låst eller sikret så godt at de oppfører seg som én enhet.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Hvilken vei skyves lasten?', sp:[
        { q:'Bilen bråbremser. Hvilken vei skyves lasten?', a:['Framover','Bakover','Oppover','Den står stille'], r:0, f:'Lasten vil fortsette framover når bilen stopper.' },
        { q:'Bilen akselererer kraftig fra lyskrysset. Hvilken vei skyves lasten?', a:['Framover','Bakover','Sidevegs','Nedover'], r:1, f:'Bilen drar fra lasten, så lasten skyves bakover.' },
        { q:'Bilen kjører i en krapp venstresving. Hvilken vei skyves lasten?', a:['Mot venstre (inn i svingen)','Mot høyre (ut av svingen)','Framover','Bakover'], r:1, f:'I sving skyves lasten utover – bort fra sentrum av svingen.' },
        { q:'Omtrent hvor stor kraft trekker tyngdekraften 1 kg ned med?', a:['1 N','10 N','100 N','1 000 N'], r:1, f:'9,81 N – rundet av til 10 N.' },
        { q:'Hva viser friksjonskoeffisienten?', a:['Hvor tungt godset er','Hvor godt to flater griper i hverandre','Hvor fort bilen kan kjøre','Hvor høyt godset er'], r:1, f:'Jo høyere µ, desto bedre grep.' }
      ]},
      { type:'tf', id:'t2-tf', nivaa:1, tittel:'Sant eller usant: krefter og friksjon', ps:[
        ['Tungt gods står så godt at det ikke trenger sikring.', false, 'Newtons 2. lov: Tyngre gods gir større krefter og trenger kraftigere sikring.'],
        ['1 daN er det samme som 10 N.', true, 'Deka betyr ti.'],
        ['Friksjonsmatter øker friksjonen mellom godset og underlaget.', true, 'Gummimatter gir ofte rundt µ = 0,6.'],
        ['Plastpall mot stålgolv gir høy friksjon.', false, 'Den kombinasjonen gir lav friksjon, rundt 0,15–0,2.'],
        ['På ujevn veg kan friksjonen mellom godset og planet forsvinne helt et øyeblikk.', true, 'Godset kan «hoppe» – derfor må overfallssurringer være strammet.'],
        ['Høyt tyngdepunkt gir mindre fare for velt.', false, 'Høyt tyngdepunkt gir større veltefare.'],
        ['De største kreftene på lasten oppstår vanligvis ved bråbremsing.', true, 'Omtrent 8 N per kg framover.']
      ]},
      { type:'match', id:'t2-m1', nivaa:1, tittel:'Situasjon og kraft', instr:'Hva skjer med lasten i hver situasjon?', par:[
        ['Bråbremsing','Lasten skyves framover'],
        ['Kraftig akselerasjon','Lasten skyves bakover'],
        ['Krapp sving','Lasten skyves utover'],
        ['Vaskebrettveg','Lasten kan lette og miste friksjonen'],
        ['Bratt motbakke','Lasten vil gli bakover']
      ]},
      { type:'fill', id:'t2-fill', nivaa:2, tittel:'Fyll inn: friksjon', tekst:'Et kolli på 500 kg blir trukket ned med en kraft på [[5 000]] N. Friksjonskoeffisienten mellom kolliet og planet er 0,4. Da holder friksjonen igjen [[2 000]] N. Kravet framover er 0,8 × 5 000 N = [[4 000]] N. Derfor må du sikre [[2 000]] N i tillegg med blokkering eller [[surring]].', ekstra:['500','3 000','1 000','presenning'], f:'Framgangsmåten: tyngde → det friksjonen holder → kravet → differansen må sikres.' },
      { type:'sort', id:'t2-s1', nivaa:2, tittel:'Høy eller lav friksjon?', instr:'Gir kombinasjonen lav eller god friksjon? Tenk på materialene.', kat:['Lav (0,3 eller lavere)','God (0,4 eller høyere)'], items:[
        ['Plastpall mot rustfri stålplate',0,'Rundt 0,15.'],
        ['Kolli på friksjonsmatte av gummi',1,'Rundt 0,6.'],
        ['Glatt, malt plate mot glatt, malt plate',0,'Rundt 0,2.'],
        ['Grov betong mot sagd treplate',1,'Rundt 0,7.'],
        ['Lasteplan med is og snø',0,'Is gir svært lav friksjon – rengjør planet.'],
        ['Trepall mot stålplate',0,'Rundt 0,3.'],
        ['Kartong mot kartong',1,'Rundt 0,5.']
      ]},
      { type:'calc', id:'t2-c1', nivaa:1, gen:'tyngde', tittel:'Fra kilo til newton', antall:5 },
      { type:'calc', id:'t2-c2', nivaa:2, gen:'friksjon', tittel:'Hvor mye holder friksjonen?', antall:5 },
      { type:'calc', id:'t2-c3', nivaa:3, gen:'restkraft', tittel:'Hvor mye må sikres?', antall:5 },
      { type:'quiz', id:'t2-q2', nivaa:3, tittel:'Tenk som en lastsikrer', sp:[
        { q:'En storsekk står på en trepall på et stålgolv. Storsekk mot trepall har µ = 0,4. Trepall mot stål har µ = 0,3. Hvilken friksjon regner du med?', a:['0,4','0,3','0,7','0,1'], r:1, f:'Bruk den laveste. Pallen glir på stålet før sekken glir på pallen.' },
        { q:'Du har 5 tonn på bilen og akselererer med 5 m/s². Hvor stor kraft virker på godset?', a:['1 000 N','25 000 N','5 000 N','50 000 N'], r:1, f:'F = m × a = 5 000 kg × 5 m/s² = 25 000 N.' },
        { q:'Du dobler lastvekta fra 5 til 10 tonn. Hva skjer med kreftene ved samme bremsing?', a:['De halveres','De blir like','De dobles','De firedobles'], r:2, f:'Kraften er proporsjonal med massen.' },
        { q:'Hvorfor er friksjonsmatter ekstra nyttige på vinteren?', a:['De holder godset varmt','Snø og is på planet gir svært lav friksjon','De er påbudt om vinteren','De gjør stroppene sterkere'], r:1, f:'Matter og rent plan gir mer friksjon – og mindre behov for andre sikringer.' },
        { q:'Du vipper et lasteplan sakte opp. Kolliet begynner å gli ved ca. 15°. Omtrent hvilken friksjonskoeffisient har du?', a:['0,1','0,3','0,6','0,9'], r:1, f:'En helning på rundt 15° svarer til µ ≈ 0,3. Ved rundt 30° er µ ≈ 0,6.' },
        { q:'Vinterføre med våt is gir µ mellom 0,05 og 0,15 mellom dekk og veg. Hva bør du gjøre før en bratt bakke?', a:['Kjøre fortere','Legge på kjetting for å øke friksjonen','Slippe luft ut av dekkene','Ingenting – lasten er sikret'], r:1, f:'Lastsikringen hjelper ikke hvis hele bilen sklir. Kjetting øker grepet.' },
        { q:'Du skal sette et tungt kolli med skjevt tyngdepunkt på en bakløfter. Hvor skal tyngdepunktet være?', a:['Ytterst på plattformen','Midt mellom løftearmene','Så nær bilen som mulig, uansett side','Det spiller ingen rolle'], r:1, f:'Da fordeles vekta jevnt på løftearmene.' },
        { q:'Hvorfor skal overfallssurringer være strammet, selv om friksjonen er høy?', a:['For at de ikke skal blafre','For å presse godset ned og hindre at friksjonen forsvinner på ujevn veg','Fordi kontrolløren vil se det','Det trengs ikke'], r:1, f:'Uten forspenning kan godset «vandre» på vaskebrett.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:2, tittel:'Regn med krefter og friksjon', sp:[
        { q:'Et kolli veier 800 kg. Omtrent hvor stor kraft presser det ned mot planet?', a:['800 N','8 000 N','80 000 N','4 000 N'], r:1, f:'Tyngdekraften trekker 1 kg ned med omtrent 10 N. 800 kg × 10 N = 8 000 N.' },
        { q:'Et kolli på 2 000 kg står på et underlag med µ = 0,3. Hvor stor kraft holder friksjonen igjen?', a:['6 000 N','600 N','16 000 N','10 000 N'], r:0, f:'Tyngden er 2 000 × 10 = 20 000 N. Friksjonen holder igjen tyngden × µ: 20 000 × 0,3 = 6 000 N.' },
        { q:'Samme kolli (2 000 kg, µ = 0,3). Kravet framover er 0,8 × tyngden. Hvor mye må du sikre i tillegg til friksjonen framover?', a:['16 000 N','6 000 N','10 000 N','4 000 N'], r:2, f:'Kravet framover er 0,8 × 20 000 N = 16 000 N. Friksjonen holder 6 000 N. Resten, 10 000 N, må sikres med blokkering eller surring.' },
        { q:'Et kolli på 1 000 kg står på en friksjonsmatte med µ = 0,6. Hvor mye må sikres sidevegs i tillegg til friksjonen?', a:['5 000 N','1 000 N','3 000 N','Ingenting – friksjonen holder mer enn kravet'], r:3, f:'Kravet sidevegs er 0,5 × 10 000 N = 5 000 N. Friksjonen holder 0,6 × 10 000 N = 6 000 N. Men husk at friksjonen kan forsvinne på ujevn veg, så lasten bør likevel være surret eller blokkert.' },
        { q:'Merkelappen på en stropp oppgir 400 daN. Hvor mange newton er det?', a:['40 N','400 N','4 000 N','40 000 N'], r:2, f:'1 daN = 10 N. 400 daN × 10 = 4 000 N.' },
        { q:'Lasteplanet er av riflet aluminium. Du kan velge mellom plastpaller og sagde trepaller. Hva gir best friksjon?', a:['Plastpaller','Sagde trepaller','Det er ingen forskjell','Plastpaller hvis planet er vått'], r:1, f:'Ifølge friksjonstabellen gir sagd trepall mot riflet aluminium µ = 0,40, mens plastpall mot riflet aluminium gir bare 0,15.' }
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Malingspallen', intro:'Du skal frakte en pall med malingsspann på en lastebil (N3). Pallen med maling veier 800 kg. Det er en plastpall, og lasteplanet har stålgolv. Spannene er krympet fast til pallen.', steg:[
        { q:'Hva er det første du bør finne ut?', valg:[
          { t:'Friksjonen mellom plastpallen og stålgolvet', ok:true, f:'Riktig. Spannene er krympet fast, så pallen og malingen er én enhet. Da er det pallen mot golvet som avgjør.' },
          { t:'Hvilken farge malingen har', ok:false, f:'Fargen påvirker ikke sikringen.' },
          { t:'Om spannene har lokk', ok:false, f:'Viktig for emballasjen, men ikke for hvor mye som må sikres.' }
        ]},
        { q:'Friksjonen er lav, rundt µ = 0,2. Hvor mye holder friksjonen igjen?', valg:[
          { t:'800 × 10 × 0,2 = 1 600 N', ok:true, f:'Tyngden er 8 000 N, og friksjonen holder 20 % av det.' },
          { t:'800 × 0,2 = 160 N', ok:false, f:'Husk å gjøre om til newton først: 800 kg ≈ 8 000 N.' },
          { t:'8 000 N', ok:false, f:'Det er hele tyngden. Friksjonen holder bare en del av den.' }
        ]},
        { q:'Kravet framover er 0,8 × 8 000 N = 6 400 N. Hvor mye må sikres i tillegg til friksjonen?', valg:[
          { t:'4 800 N', ok:true, f:'6 400 N − 1 600 N = 4 800 N.' },
          { t:'1 600 N', ok:false, f:'Det er det friksjonen klarer selv.' },
          { t:'0 N – friksjonen holder', ok:false, f:'Friksjonen holder bare 1 600 N av 6 400 N.' }
        ]},
        { q:'Hva er den enkleste måten å bedre situasjonen på?', valg:[
          { t:'Legg friksjonsmatte under pallen og plasser den helt inntil frontveggen', ok:true, f:'Matten øker friksjonen, og frontveggen blokkerer framover. Sikr i tillegg mot sideforskyvning og velt.' },
          { t:'Kjør sakte, så trengs ingen sikring', ok:false, f:'En bråbremsing kan skje uansett fart.' },
          { t:'Legg en presenning over pallen', ok:false, f:'Presenning er ikke lastsikringsutstyr.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Låsing og blokkering',
    figur: FIGUR.t3,
    kort: 'Konteinerlåser, blokkering mot frontvegg, baklem og sidekarmer, mellomlegg, sperrebommer, strekk- og krympefilm og blokkering mot velt.',
    bok: 'Læreboka 5.5–5.6 (s. 131–134) og 5.9 (s. 149)',
    mal: ['forklare forskjellen på låsing og blokkering','blokkere last framover, bakover og sidevegs','forklare 15 cm-regelen og når du trenger mellomlegg','forklare hvor høyt du må blokkere for å hindre velt'],
    punkter: [
      '<b>Låsing</b> betyr at godset festes direkte i kjøretøyet med låser. Typisk eksempel: en konteiner som låses til chassiset med <b>konteinerlåser</b> (twistlocks). Da blir bil og last én <b>udelbar enhet</b>.',
      '<b>Blokkering</b> betyr at godset står tett inntil noe som hindrer det i å flytte seg: frontveggen, lemmene, delevegger, staker – eller <b>mellomlegg</b> som bukker, klosser, kiler og tomme paller.',
      '<b>Framover:</b> Sett lasten helt inntil frontveggen. Hvor mye frontveggen tåler, avhenger av påbygget (standarden EN 12642) og av friksjonen – bedre friksjon betyr at frontveggen kan holde igjen mer gods.',
      '<b>Bakover:</b> Blokker mot baklemmen eller mot en tverrgående innretning. Mange distribusjonsbiler har <b>skinner og sperrebommer</b> som kan settes der lasten slutter.',
      '<b>Sidevegs:</b> Det bør ikke være mer enn <b>15 cm</b> luft mellom lasten og sidekarmene. Er det mer, fyller du med mellomlegg.',
      '<b>Mot velt:</b> Blokkeringen må gå høyt nok i forhold til tyngdepunktet. Blokkerer du helt opp til tyngdepunktet, kan ikke kolliet velte den veien.',
      'Pallet gods er ofte stabilisert med <b>strekkfilm</b> (plast som strekkes 20–40 % rundt pallen) eller <b>krympefilm</b> (plast som krymper rundt varene når den varmes opp). Filmen holder kolliene sammen, men pallen må fortsatt blokkeres og sikres mot velt på bilen.',
      'Blokkering er ofte nok for lett stykkgods i lukket konteiner – men tyngre last trenger nesten alltid <b>surring i tillegg</b>.'
    ],
    ndla: [N.viktig, N.demo, N.lastbarer, N.lasting],
    arbeidsbok: '5.5, 5.11 (blokkering, strekk- og krympefilm), 5.12, 5.19',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Gjør det riktig første gang', tekst:['Det tar kanskje fem minutter ekstra å flytte pallene helt inntil frontveggen og fylle hullene med mellomlegg. Det tar mye lenger tid å rydde opp etter en last som har veltet.','Kvalitet handler ofte om å gjøre det kjedelige grundig – også på fredag ettermiddag.','Kunden ser ikke hvordan du lastet. Men kunden merker det når varene kommer hele fram.'], sporsmal:['Når er det mest fristende for deg å «gjøre det fort» i stedet for «gjøre det riktig»?','Hvordan føles det når noen andre har gjort en jobb grundig for deg?'], handling:'Velg én oppgave denne uka som du gjør så grundig at du kunne vist den fram til en sensor.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: låsing og blokkering', kort:[
        ['Låsing','Godset festes direkte i kjøretøyet med låser, f.eks. konteinerlåser.'],
        ['Konteinerlås (twistlock)','Lås som fester konteinerens hjørner til chassiset.'],
        ['Blokkering','Lasten står tett inntil vegger, lemmer, staker eller mellomlegg og kan ikke flytte seg.'],
        ['Frontvegg','Veggen foran på lasteplanet. Blokkerer lasten framover.'],
        ['Baklem','Lemmen bak på lasteplanet. Kan blokkere lasten bakover.'],
        ['Sperrebom','Tverrstang som festes i skinner i distribusjonsbiler og blokkerer lasten bakover.'],
        ['Mellomlegg','Tomme paller, klosser, bukker, kiler eller luftputer som fyller tomrom.'],
        ['15 cm-regelen','Mer enn 15 cm luft til sidekarmene? Fyll med mellomlegg.'],
        ['Strekkfilm','Plastfilm som strekkes rundt kolliene på en pall for å holde dem samlet.'],
        ['Krympefilm','Plastfilm som krymper rundt varene når den varmes opp. Gir svært stram pakking.'],
        ['Staker','Stolper på siden av lasteplanet, f.eks. for tømmer og materialpakker.'],
        ['Blokkering mot velt','Blokkeringen må gå minst opp til tyngdepunktet for å hindre velt.']
      ]},
      { type:'hotspot', id:'t3-hs1', nivaa:1, tittel:'Finn fram på lasteplanet', instr:'Tegningen viser lasteplanet på en lastebil sett ovenfra. Trykk på riktig sted.', svg:SVG_PLAN, sp:[
        { q:'Hva blokkerer pallene mot forskyvning framover?', z:'front', f:'Frontveggen. Pallene står helt inntil den, så de kan ikke skli framover ved bråbremsing.' },
        { q:'Hva blokkerer pallene mot forskyvning bakover?', z:'bom', f:'Sperrebommen er satt rett bak den siste pallen. Baklemmen står for langt unna til å blokkere.' },
        { q:'Her er det for mye luft mellom lasten og sidekarmen. Trykk der det må fylles med mellomlegg.', z:'gap', f:'25 cm er mer enn 15 cm. Fyll med mellomlegg, eller sikr med surring.' },
        { q:'Trykk på et surringsfeste.', z:'feste', f:'Surringsfestene sitter i lastbæreren. Husk: Ingen kjede er sterkere enn det svakeste leddet.' },
        { q:'Hvilken del av lastbæreren blokkerer lasten sidevegs – når det ikke er for mye luft?', z:'side', f:'Sidekarmene (lemmene), så sant de er sterke nok.' },
        { q:'Trykk på baklemmen.', z:'bak', f:'Baklemmen kan blokkere bakover når lasten står helt inntil den.' }
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Låsing eller blokkering?', sp:[
        { q:'En konteiner festes til chassiset med konteinerlåser. Hvilken metode er dette?', a:['Låsing','Blokkering','Surring','Overfallssurring'], r:0, f:'Godset låses direkte til kjøretøyet.' },
        { q:'Du setter pallene tett inntil frontveggen. Hvilken metode er dette?', a:['Låsing','Blokkering','Grimesurring','Direktesurring'], r:1, f:'Frontveggen blokkerer lasten framover.' },
        { q:'Hvor mye luft bør det maksimalt være mellom lasten og sidekarmene?', a:['5 cm','15 cm','50 cm','1 meter'], r:1, f:'Mer enn 15 cm – fyll med mellomlegg.' },
        { q:'Hva kan du bruke som mellomlegg?', a:['Tomme paller, klosser og kiler','Presenning','Løse stropper','Ingenting'], r:0, f:'Også luftputer og bukker kan brukes.' },
        { q:'Hva gjør strekkfilmen rundt en pall?', a:['Holder kolliene på pallen samlet','Sikrer pallen til lasteplanet','Erstatter all surring','Gjør pallen lettere'], r:0, f:'Filmen stabiliserer pallen, men pallen må fortsatt sikres på bilen.' }
      ]},
      { type:'tf', id:'t3-tf', nivaa:1, tittel:'Sant eller usant: blokkering', ps:[
        ['Når en konteiner er låst til chassiset, blir bil og konteiner en udelbar enhet.', true, 'Låsene holder konteineren fast i alle retninger.'],
        ['Det er greit med 40 cm luft til sidekarmen hvis lasten er tung.', false, 'Mer enn 15 cm luft må fylles med mellomlegg – uansett vekt.'],
        ['Bedre friksjon gjør at frontveggen kan blokkere mer gods.', true, 'Friksjonen tar en del av kraften, så frontveggen får mindre å holde igjen.'],
        ['Blokkering framover hindrer også at lasten glir bakover.', false, 'Bakover må du blokkere for seg – f.eks. med sperrebom eller baklem.'],
        ['Blokkerer du opp til tyngdepunktet, kan kolliet ikke velte den veien.', true, 'Høy nok blokkering hindrer både forskyvning og velt.'],
        ['Krympefilm krymper når den varmes opp.', true, 'Pallen sendes gjennom et varmekammer.']
      ]},
      { type:'sort', id:'t3-s1', nivaa:2, tittel:'Låsing, blokkering eller surring?', instr:'Hvilken sikringsmetode beskrives?', kat:['Låsing','Blokkering','Surring'], items:[
        ['Konteineren festes med twistlocks i alle fire hjørner',0,'Låser i kjøretøyet = låsing.'],
        ['Pallene står tett mot frontveggen',1,'Frontveggen blokkerer.'],
        ['En sperrebom settes rett bak de siste pallene',1,'Sperrebommen blokkerer bakover.'],
        ['Et kolli strammes ned mot planet med to stropper',2,'Stropper = surring.'],
        ['Tomme paller fyller luft mellom lasten og sidekarmen',1,'Mellomlegg blokkerer sidevegs.'],
        ['En maskin festes med kjetting fra løfteøyene til festene på planet',2,'Kjetting = surring (direktesurring).'],
        ['Kiler legges foran og bak hjulene på en bil som fraktes',1,'Klosser og kiler blokkerer.'],
        ['Et vekselflak festes med låser til bilen',0,'Låser = låsing.']
      ]},
      { type:'fill', id:'t3-fill', nivaa:2, tittel:'Fyll inn: blokkering', tekst:'For å blokkere lasten framover setter du den helt inntil [[frontveggen]]. Bakover kan du bruke baklemmen eller en [[sperrebom]]. Sidevegs bør det ikke være mer enn [[15]] cm luft til sidekarmene. Er det mer, fyller du med [[mellomlegg]]. For å hindre velt må blokkeringen gå minst opp til [[tyngdepunktet]].', ekstra:['taket','50','presenning','hjulene'], f:'Blokkering er ofte den raskeste og sikreste metoden – men tung last trenger surring i tillegg.' },
      { type:'quiz', id:'t3-q3', nivaa:2, tittel:'Blokker riktig', sp:[
        { q:'Det er 25 cm luft mellom pallene og sidekarmen. Hva gjør du?', a:['Ingenting, 25 cm er greit','Fyller tomrommet med mellomlegg, for eksempel tomme paller eller klosser','Kjører saktere i svingene','Strammer strekkfilmen ekstra'], r:1, f:'Det bør ikke være mer enn 15 cm luft til sidekarmene. Er det mer, fyller du med mellomlegg.' },
        { q:'En konteiner skal fraktes på et konteinerchassis. Hvordan sikrer du konteineren til chassiset?', a:['Med overfallssurring','Med konteinerlåser (twistlocks)','Med presenning','Med friksjonsmatter'], r:1, f:'Dette er låsing. Konteinerlåsene gjør bil og konteiner til én udelbar enhet.' },
        { q:'Pallene står 40 cm fra frontveggen. Hvorfor er dette et problem?', a:['Det er ikke et problem','Lasten kan skli og få fart før den treffer frontveggen, og da blir kraften mye større','Frontveggen blir skitten','Det gir for mye vekt på styrehjulene'], r:1, f:'Blokkering virker bare når lasten står tett inntil. Skyv lasten fram eller fyll gapet med mellomlegg.' },
        { q:'Du har levert halve lasset underveis på ruta. Hva må du gjøre før du kjører videre?', a:['Ingenting – lasten var sikret da du startet','Blokkere lasten på nytt, for eksempel med en sperrebom rett bak den siste pallen','Bare stramme strekkfilmen','Kjøre saktere'], r:1, f:'Når deler av lasset er tatt ut, blir det tomrom. Lasten må blokkeres eller sikres på nytt før du kjører videre.' },
        { q:'En pall er pakket godt inn i strekkfilm. Trenger den blokkering på bilen?', a:['Nei, strekkfilmen holder pallen på plass','Ja, filmen holder bare kolliene samlet på pallen','Bare hvis den er tyngre enn 1 tonn','Bare om vinteren'], r:1, f:'Strekkfilm og krympefilm holder kolliene sammen på pallen, men selve pallen må fortsatt blokkeres og sikres mot velt.' },
        { q:'Du vil vite hvor mye gods frontveggen kan blokkere. Hva avgjør det?', a:['Bare hvor tung bilen er','Styrken i påbygget (EN 12642) og friksjonen mellom godset og planet','Fargen på påbygget','Hvor mange stropper du har med'], r:1, f:'Styrken i frontveggen står i dokumentasjonen til påbygget (EN 12642). Bedre friksjon gjør at frontveggen kan holde igjen mer gods.' }
      ]},
      { type:'quiz', id:'t3-q2', nivaa:3, tittel:'Blokkering i praksis', sp:[
        { q:'Du har bare 10 paller på en bil med plass til 16. Hvordan blokkerer du best bakover?', a:['Sett pallene bakerst','Sett pallene inntil frontveggen og en sperrebom rett bak den siste','La det være luft – den er jo tung','Legg pallene på høykant'], r:1, f:'Framover blokkerer frontveggen, bakover sperrebommen.' },
        { q:'En høy pall har tyngdepunktet 1,0 m over planet. Du blokkerer bare de nederste 20 cm. Hva er problemet?', a:['Ingenting','Pallen kan velte over blokkeringen','Pallen blir for tung','Blokkeringen er for høy'], r:1, f:'Blokker opp til tyngdepunktet – eller sikr mot velt med surring.' },
        { q:'Hvorfor kan en frontvegg holde igjen mer gods når friksjonen er høy?', a:['Fordi veggen blir sterkere','Fordi friksjonen tar en del av kraften','Fordi godset blir lettere','Det stemmer ikke'], r:1, f:'Friksjonen og frontveggen deler på jobben.' },
        { q:'Du laster lett stykkgods i en lukket konteiner. Hva er normalt nok?', a:['Blokkering mot veggene i hele bredden og høyden','Ingen sikring','Bare presenning','Bare én stropp'], r:0, f:'Start mot frontveggen og fyll hele bredden og høyden. Tunge kolli lavt og fremme.' },
        { q:'Et kolli er 180 cm høyt og har tyngdepunktet midt i. Hvor høyt må blokkeringen minst gå for å hindre velt?', a:['30 cm','90 cm','150 cm','180 cm'], r:1, f:'Opp til tyngdepunktet: 180 cm ÷ 2 = 90 cm.' },
        { q:'Hvorfor må du blokkere «platelaster» helt opp til den øverste platen?', a:['Ellers kan de øverste platene skli over blokkeringen','Fordi det ser pent ut','Fordi platene er lette','Det trenger du ikke'], r:0, f:'Plater glir lett på hverandre. I tillegg må lasten surres.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Distribusjonsbilen', intro:'Du laster en distribusjonsbil med skillevegg, skinner og to sperrebommer. Du har 11 paller dagligvarer. Bilen har plass til 18 paller. Pallene er filmet.', steg:[
        { q:'Hvor setter du de første pallene?', valg:[
          { t:'Tett inntil frontveggen, i hele bredden', ok:true, f:'Da er lasten blokkert framover fra starten.' },
          { t:'Bakerst, så de er lette å få ut', ok:false, f:'Da står lasten fritt framover – og kan skli ved bråbremsing.' },
          { t:'Spredt utover hele planet for jevn vekt', ok:false, f:'Luft mellom pallene gjør at de kan flytte seg.' }
        ]},
        { q:'Den siste raden har bare én pall. Det er 1 meter luft ved siden av den. Hva gjør du?', valg:[
          { t:'Fyller med mellomlegg (for eksempel tomme paller) eller sikrer pallen med surring', ok:true, f:'1 meter er mye mer enn 15 cm. Pallen må blokkeres eller surres sidevegs.' },
          { t:'Lar den stå – den er filmet', ok:false, f:'Filmen holder kolliene på pallen sammen, men hindrer ikke pallen i å skli.' },
          { t:'Legger presenning rundt', ok:false, f:'Presenning er ikke sikringsutstyr.' }
        ]},
        { q:'Hvordan blokkerer du lasten bakover?', valg:[
          { t:'Setter en sperrebom i skinnene rett bak de siste pallene', ok:true, f:'Bommen blokkerer bakover der lasten slutter.' },
          { t:'Stoler på baklemmen, selv om den står 3 meter bak', ok:false, f:'Baklemmen blokkerer bare når lasten står inntil den.' },
          { t:'Kjører forsiktig fra lyskryss', ok:false, f:'Kjørestil erstatter ikke sikring.' }
        ]},
        { q:'Underveis tømmer du de fire første pallene hos første kunde. Hva nå?', valg:[
          { t:'Flytter sperrebommen eller sikrer de resterende pallene på nytt før du kjører videre', ok:true, f:'Lasten skal være sikret på hele turen – også etter hver levering.' },
          { t:'Kjører videre – resten står jo fortsatt', ok:false, f:'Nå er det luft foran pallene. De kan skli framover.' },
          { t:'Ringer kunden og spør', ok:false, f:'Det er sjåførens ansvar å sikre lasten.' }
        ]}
      ]},
      { type:'reflect', id:'t3-r1', nivaa:2, tittel:'Lag en oversikt: Når passer blokkering?', q:'Lag en oversikt over situasjoner der du kan bruke blokkering som sikringsmetode. Ta med hva du blokkerer mot, og når du må surre i tillegg.', punkter:[
        'Blokkering framover mot frontveggen',
        'Blokkering bakover mot baklem eller sperrebom',
        'Blokkering sidevegs med mellomlegg når det er mer enn 15 cm luft',
        'Klosser eller kiler for runde kolli og kjøretøy',
        'Blokkering opp til tyngdepunktet for å hindre velt',
        'Surring i tillegg for tung last eller når blokkeringen ikke er høy nok'
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Surring og surringsutstyr',
    figur: FIGUR.t4,
    kort: 'Overfalls-, loop-, grime- og direktesurring, surringsvinkler, etterstramming, merking av surrebånd (LC, STF, SHF), kjetting og surringsfester.',
    bok: 'Læreboka 5.7 (s. 135–148)',
    mal: ['kjenne igjen de fire surringsteknikkene og vite hva hver av dem brukes til','forklare hvordan surringsvinkelen påvirker kraften','lese merkingen på et surrebånd og vite når utstyret skal kasseres','bruke en tabellverdi til å regne ut hvor mange surringer du trenger'],
    punkter: [
      '<b>Overfallssurring</b> (overtoppsurring): Stroppen går over lasten fra side til side og presser den ned mot planet. Den virker ved å <b>øke friksjonen</b>. Den skal ligge over tyngdepunktet, og den må være godt strammet.',
      '<b>Loopsurring</b>: Stroppen går rundt lasten og festes på samme side. Den brukes <b>i par</b> (én på hver side) og hindrer forskyvning og velt <b>sidevegs</b>. Minst ett par per lastseksjon – lange kolli minst to par.',
      '<b>Grimesurring</b>: Stroppen legges rundt toppkanten foran (eller bak) på lasten og går skrått ned til et feste på hver side langs lasten. Den hindrer glidning og velt <b>framover eller bakover</b>. Vinkelen mot planet skal ikke være over <b>45°</b>. Festet på halv høyde holder den bare halvparten.',
      '<b>Direktesurring</b> (også kalt kryssurring): Stroppen eller kjettingen går direkte fra et feste <b>på godset</b> til et feste på bilen. Vinkelen bør være mellom <b>30° og 60°</b>. Krysser surringene, skal krysset ligge over tyngdepunktet.',
      '<b>Surringsvinkelen</b> er vinkelen mellom planet og stroppen. Ved 90° presser hele strammekraften nedover. Jo lavere vinkel, desto mindre presser den ned. Tabellene for overfallssurring gjelder ved 75–90°. Ved 30–75° trenger du dobbelt så mange stropper. Under 30° må du velge en annen metode.',
      '<b>Merking av surrebånd</b> (EN 12195-2): <b>LC</b> (lashing capacity – hva båndet tåler i rett strekk, oppgitt i daN), <b>S<sub>HF</sub></b> (standard håndkraft på strammeren) og <b>S<sub>TF</sub></b> (strammekraften du oppnår i båndet), i tillegg til produsent, år, materiale og «Not for lifting». Båndet skal ikke brukes til løft.',
      '<b>Kasser</b> båndet hvis merkelappen mangler, eller hvis det har kutt, knuter eller andre skader, eller hvis strammeren er rustet og treg. Bruk <b>kantbeskyttere</b> mot skarpe kanter.',
      '<b>Kjetting</b> brukes særlig på stein, stål og betong. Den skal være <b>kortlenket</b>, merket og minst <b>Grade 80</b>. En <b>tolk</b> viser om kjettingen har vært overbelastet.',
      'Surringene er aldri sterkere enn <b>surringsfestet</b> de sitter i. Stropper strekker seg og lasten «setter seg» – derfor skal du alltid <b>etterstramme</b> etter en tids kjøring.'
    ],
    ndla: [N.tre, N.kolli, N.forsp, N.surreband, N.kjetting, N.lastbarer, N.brosjyre],
    arbeidsbok: '5.4, 5.6, 5.7, 5.11 (surringer, lastrad, lastseksjon), 5.14, 5.15, 5.20, 5.21',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Si fra om utstyret', tekst:['Du finner en stropp med et lite kutt. Det er travelt, og den ser ut til å holde. Kanskje legger du den tilbake i kassa – og så tar en kollega den i morgen.','Å kassere eller merke dårlig utstyr er en liten handling. Men den beskytter neste person som bruker det, kanskje i en situasjon der stroppen må holde igjen flere tonn.','Å si fra er ikke å sladre. Det er å ta vare på hverandre.'], sporsmal:['Har du sett utstyr – på skolen, i praksis eller hjemme – som burde vært byttet ut?','Hva gjør det lettere eller vanskeligere å si fra?'], handling:'Neste gang du ser utstyr som ikke er i orden: Merk det eller si fra med én gang.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: surring og utstyr', kort:[
        ['Overfallssurring','Stroppen går over lasten og presser den ned. Øker friksjonen.'],
        ['Loopsurring','Stroppen går rundt lasten og festes på samme side. Brukes i par. Sikrer sidevegs.'],
        ['Grimesurring','Stroppen går rundt toppkanten foran (eller bak) og ned til feste på hver side. Sikrer framover eller bakover. Maks 45°.'],
        ['Direktesurring','Fra feste på godset direkte til feste på bilen. Vinkel 30–60°.'],
        ['Surringsvinkel','Vinkelen mellom planet og stroppen.'],
        ['LC (lashing capacity)','Hvor stor kraft båndet er beregnet for i rett strekk. Oppgis i daN.'],
        ['SHF (standard hand force)','Den vanlige håndkraften på strammeren, ca. 50 daN.'],
        ['STF (standard tension force)','Strammekraften du oppnår i båndet med normal håndkraft.'],
        ['Etterstramming','Stramme surringene igjen etter en tids kjøring fordi lasten har satt seg.'],
        ['Kantbeskytter','Beskytter stroppen mot skarpe kanter – og godset mot stroppen.'],
        ['Kortlenket kjetting','Kjetting der løkka innvendig er høyst tre ganger så lang som materialtykkelsen.'],
        ['Grade 80','Minste kvalitetsklasse for surringskjetting. Grade 100 er sterkere.'],
        ['Tolk','Måleverktøy som viser om kjettingløkkene er strukket (overbelastet).'],
        ['Surringsfeste','Festepunktet i lastbæreren. Surringen er aldri sterkere enn festet.']
      ]},
      { type:'hotspot', id:'t4-hs1', nivaa:1, tittel:'Kjenn igjen surringsteknikken', instr:'Tegningene viser fire surringsteknikker. Stroppen er oransje. Trykk på riktig tegning.', svg:SVG_TEKNIKK, sp:[
        { q:'Hvilken tegning viser overfallssurring?', z:'overfall', f:'A: Stroppen går over lasten fra side til side og presser den ned.' },
        { q:'Hvilken tegning viser loopsurring?', z:'loop', f:'B: Stroppen går rundt lasten og begge endene er festet på samme side.' },
        { q:'Hvilken tegning viser grimesurring?', z:'grime', f:'C: Stroppen ligger rundt toppkanten foran og går skrått ned til et feste langs siden. Vinkelen er under 45°.' },
        { q:'Hvilken tegning viser direktesurring?', z:'direkte', f:'D: Stroppene går direkte fra festene på godset til festene på bilen.' },
        { q:'Hvilken teknikk virker ved å øke friksjonen?', z:'overfall', f:'Overfallssurringen presser lasten ned – da øker friksjonen.' },
        { q:'Hvilken teknikk krever et feste på selve godset?', z:'direkte', f:'Direktesurring festes i løfteøyer eller surringspunkter på godset.' }
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Surringsteknikker og utstyr', sp:[
        { q:'Hvilken surringsteknikk brukes i par og sikrer lasten sidevegs?', a:['Loopsurring','Grimesurring','Overfallssurring','Låsing'], r:0, f:'Ett loopsurringspar per lastseksjon.' },
        { q:'Hvilken vinkel skal en grimesurring maksimalt ha mot planet?', a:['30°','45°','75°','90°'], r:1, f:'Maks 45° – ellers holder den for lite i lengderetningen.' },
        { q:'Hva betyr «LC» på merkelappen til et surrebånd?', a:['Lengden på båndet','Lashing capacity – hva båndet tåler i rett strekk','Lastens vekt','Leverandørens kode'], r:1, f:'LC oppgis i daN.' },
        { q:'Når skal et surrebånd kasseres?', a:['Når det er nytt','Når merkelappen mangler eller båndet har kutt eller knuter','Når det er vått','Når det er oransje'], r:1, f:'Også når strammeren er rustet og treg.' },
        { q:'Hvorfor skal du etterstramme etter en tids kjøring?', a:['Fordi lasten setter seg og stroppene strekker seg','Fordi kontrolløren krever det','For å teste strammeren','Det trengs ikke'], r:0, f:'Slakke stropper kan gi rykk som overbelaster utstyret.' },
        { q:'Hva slags kjetting skal brukes på stein, stål og betong?', a:['Langlenket kjetting','Kortlenket kjetting, merket, minst Grade 80','Hvilken som helst','Tau'], r:1, f:'Langlenket kjetting er forbudt på stein, stål og betong.' }
      ]},
      { type:'tf', id:'t4-tf', nivaa:1, tittel:'Sant eller usant: surring', ps:[
        ['Et surrebånd kan også brukes til løft hvis du er forsiktig.', false, 'Båndet er merket «Not for lifting» – det er ikke laget for løft.'],
        ['Ved 90° surringsvinkel virker hele strammekraften nedover.', true, 'Jo lavere vinkel, desto mindre kraft nedover.'],
        ['Overfallssurringer bør ligge over tyngdepunktet.', true, 'Da står kolliet stabilt.'],
        ['Under 30° vinkel er overfallssurring en god metode.', false, 'Under 30° må du velge en annen metode.'],
        ['En grime festet på halv høyde holder like mye som en festet på toppen.', false, 'Den holder bare halvparten av tabellverdien.'],
        ['Surringen er aldri sterkere enn festet den sitter i.', true, 'Ingen kjede er sterkere enn det svakeste leddet.'],
        ['Polyester er det vanligste materialet i surrebånd.', true, 'Polyamid og polypropylen finnes også.'],
        ['Går tolken ikke inn i kjettingløkka på tvers, er kjettingen i orden.', false, 'Da er løkka strukket – kjettingen har vært overbelastet.']
      ]},
      { type:'order', id:'t4-o1', nivaa:1, tittel:'Slik bruker du et surrebånd', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Kontroller båndet: merkelapp, kutt, knuter og strammer','Fest kroken i et surringsfeste på lastbæreren','Legg kantbeskyttere på skarpe kanter','Legg båndet over lasten','Tre båndet inn i snella på strammeren','Dra den løse enden stramt','Jekk med strammeren til båndet er godt strammet','Fest den løse enden så den ikke slenger','Etterstram etter en tids kjøring'
      ], f:'Se gjerne NDLA-filmene «Hvordan tre en lastestropp» og «Forspenning av lastestropp».' },
      { type:'match', id:'t4-m1', nivaa:2, tittel:'Merking og utstyr', instr:'Koble begrepet med riktig forklaring.', par:[
        ['LC','Hva båndet tåler i rett strekk (daN)'],
        ['SHF','Normal håndkraft på strammeren'],
        ['STF','Strammekraften du oppnår i båndet'],
        ['Grade 80','Minstekrav til kvalitet på surringskjetting'],
        ['Tolk','Viser om kjettingen er overbelastet'],
        ['Kantbeskytter','Hindrer at stroppen kuttes av skarpe kanter']
      ]},
      { type:'sort', id:'t4-s1', nivaa:2, tittel:'Hvilken teknikk passer?', instr:'Hvilken surringsteknikk passer best til situasjonen?', kat:['Overfallssurring','Loopsurring','Grimesurring','Direktesurring'], items:[
        ['Pallen står inntil frontveggen og må presses ned mot planet for å hindre glidning bakover og sidevegs',0,'Overfallssurring øker friksjonen.'],
        ['En høy, smal kasse må sikres mot å velte sidevegs',1,'Et loopsurringspar sikrer sidevegs mot både glidning og velt.'],
        ['Lasten kan ikke stå inntil frontveggen, og den må hindres i å gli framover',2,'Grimen holder lasten tilbake framover.'],
        ['En gravemaskin har egne surringsøyer',3,'Fest direkte i øynene på maskinen.'],
        ['En stor transformator med løfteører skal på trailer',3,'Direktesurring fra ørene til festene på trailer.'],
        ['Lang last må sikres sidevegs og hindres i å vri seg',1,'Lange kolli: minst to loopsurringspar.']
      ]},
      { type:'hotspot', id:'t4-hs2', nivaa:3, tittel:'Surringsvinkelen', instr:'Tegningene viser stropper med ulik surringsvinkel. Trykk på riktig tegning.', svg:SVG_VINKEL, sp:[
        { q:'Hvilken stropp presser med hele strammekraften nedover?', z:'v90', f:'Ved 90° virker all kraft rett ned.' },
        { q:'Hvilken vinkel er for lav til at du kan bruke overfallssurring?', z:'v20', f:'Under 30° må du velge en annen metode.' },
        { q:'Ved hvilken vinkel virker omtrent like mye av kraften nedover som sidevegs?', z:'v45', f:'Ved 45° virker rundt 70 % nedover og 70 % sidevegs.' },
        { q:'Ved hvilken vinkel virker omtrent 90 % nedover og halvparten sidevegs?', z:'v60', f:'Ved 60° presser stroppen fortsatt godt ned.' }
      ]},
      { type:'calc', id:'t4-c1', nivaa:2, gen:'overfallTabell', tittel:'Slå opp i øvingstabellen', antall:5, tabell:OVERFALL, vis:VIS_OVERFALL },
      { type:'calc', id:'t4-c2', nivaa:3, gen:'overfallTabell', tittel:'Fra materiale til antall surringer', antall:5, tabell:OVERFALL, friksjon:FRIKSJON, medMateriale:true, vis:VIS_FRIKSJON + VIS_OVERFALL },
      { type:'check', id:'t4-chk1', nivaa:2, tittel:'Kontroll av surringsutstyr', instr:'Du går gjennom kassa med surringsutstyr før en tur. Kryss av utstyret som ikke kan brukes.', dok:'Utstyrskontroll – bil 14', meta:'Kontrollert av: lærling · Før avreise', kolonner:['Utstyr','Det du ser'], kryss:'Kan ikke brukes', rader:[
        { c:['Surrebånd 1','Hel merkelapp: LC 2 500 daN, STF 400 daN, «Not for lifting». Ingen skader.'], avvik:false, f:'Merket og uten skader.' },
        { c:['Surrebånd 2','Merkelappen er revet av.'], avvik:true, f:'Uten merking vet du ikke hva båndet tåler. Kasser det.' },
        { c:['Surrebånd 3','Et kutt på 1 cm i kanten av båndet.'], avvik:true, f:'Kutt svekker båndet. Kasser det.' },
        { c:['Surrebånd 4','Det er knyttet en knute for å gjøre båndet kortere.'], avvik:true, f:'Knuter svekker båndet kraftig.' },
        { c:['Surrebånd 5','Skittent etter forrige tur, men helt og merket.'], avvik:false, f:'Vask det gjerne i varmt såpevann, men det kan brukes.' },
        { c:['Strammer på bånd 6','Rustet og går tungt.'], avvik:true, f:'En treg strammer gir dårlig forspenning – bytt ut.' },
        { c:['Kjetting 1','Kortlenket, merket Grade 80, tolken går inn på tvers.'], avvik:false, f:'Tolken går inn – løkkene er ikke strukket.' },
        { c:['Kjetting 2','Langlenket, umerket. Skal brukes på betongelementer.'], avvik:true, f:'Langlenket kjetting er forbudt på stein, stål og betong – og den er umerket.' },
        { c:['Kantbeskyttere','Fire stykker i plast, hele.'], avvik:false, f:'I orden.' }
      ], etter:'Utstyr som ikke kan brukes, skal merkes og tas ut av bruk med én gang – så ingen andre tar det.' },
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Velg teknikk og bruk utstyret', sp:[
        { q:'En høy og smal kasse står på et åpent plan uten sidekarmer og kan velte sidevegs. Hvilken teknikk er laget for å hindre forskyvning og velt sidevegs?', a:['Grimesurring','Loopsurring i par','Bare friksjonsmatte','Presenning'], r:1, f:'Loopsurring brukes i par (én på hver side) og hindrer forskyvning og velt sidevegs.' },
        { q:'Lasten kan ikke blokkeres mot frontveggen og kan gli framover. Hvilken teknikk er laget for akkurat dette?', a:['Grimesurring','Loopsurring','Overfallssurring med lav vinkel','Kantbeskyttere'], r:0, f:'En grime legges rundt toppkanten foran på lasten og hindrer glidning og velt framover (eller bakover).' },
        { q:'En anleggsmaskin har egne festeøyer. Hvilken teknikk passer, og hvilken vinkel bør surringene ha?', a:['Overfallssurring, 75–90°','Direktesurring, mellom 30° og 60°','Loopsurring, under 30°','Grimesurring, over 45°'], r:1, f:'Direktesurring går fra et feste på godset til et feste på bilen. Vinkelen bør være mellom 30° og 60°.' },
        { q:'Overfallsstroppen får 60° vinkel mot planet. Hva betyr det for antall stropper?', a:['Du kan bruke tabellen som den er','Du trenger dobbelt så mange stropper','Du må velge en annen metode','Du trenger halvparten så mange'], r:1, f:'Tabellene gjelder ved 75–90°. Ved 30–75° trenger du dobbelt så mange stropper (eller halverer tabellverdiene).' },
        { q:'Merkelappen på et surrebånd viser LC, SHF og STF. Hvilken verdi forteller hvor hardt båndet presser lasten ned når du strammer det med vanlig håndkraft?', a:['LC','SHF','STF','Produksjonsåret'], r:2, f:'STF er strammekraften du oppnår i båndet. Det er den som presser lasten ned ved overfallssurring. LC er hva båndet tåler i rett strekk.' },
        { q:'Stroppen skal gå over en skarp stålkant. Hva gjør du?', a:['Strammer ekstra hardt','Bruker kantbeskytter mellom stroppen og kanten','Legger stroppen løst','Bruker stroppen uten tiltak – den er ny'], r:1, f:'Skarpe kanter kan kutte stroppen. Bruk kantbeskyttere – og kasser båndet hvis det har fått kutt.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder surringen', sp:[
        { q:'Én overfallsstropp holder 2 tonn mot å gli sidevegs ifølge tabellen. Lasten veier 10 tonn, men vinkelen blir bare 50°. Hvor mange stropper trenger du?', a:['5','8','10','20'], r:2, f:'10 t ÷ 2 t = 5 stropper ved 75–90°. Ved 50° (mellom 30° og 75°) trenger du dobbelt så mange: 10 stropper. Kan du få høyere vinkel eller bruke en annen metode, sparer du stropper.' },
        { q:'Stroppene har LC 2 500 daN, men surringspunktene på bilen tåler bare 2 000 daN. Hva kan du regne med?', a:['2 500 daN – stroppen bestemmer','2 000 daN – surringen er aldri sterkere enn festet','4 500 daN – du legger dem sammen','1 600 daN – det står i heftet'], r:1, f:'Surringen er aldri sterkere enn festet den sitter i. Det svakeste leddet bestemmer.' },
        { q:'En grime holder 6 tonn mot tipping i tabellen når den ligger i toppkanten. Du får den bare festet på halv høyde. Hvor mye regner du med?', a:['6 tonn','4,5 tonn','3 tonn','1,5 tonn'], r:2, f:'En grime festet på halv høyde holder bare halvparten mot tipping: 6 t ÷ 2 = 3 t.' },
        { q:'To direktesurringer krysser hverandre lavt, under tyngdepunktet til kolliet. Hva er problemet?', a:['Ingen problem, krysset kan ligge hvor som helst','Kolliet kan velte, fordi krysset skal ligge over tyngdepunktet','Surringene blir for stramme','Vinkelen blir automatisk 90°'], r:1, f:'Når direktesurringer krysser, skal krysset ligge over tyngdepunktet. Ellers holder de ikke kolliet mot velt.' },
        { q:'Hvorfor holder en overfallssurring så lite framover?', a:['Fordi stroppen er for kort','Fordi den bare virker ved å presse lasten ned og øke friksjonen, mens kravet framover er 0,8 × vekta','Fordi den alltid ligger skjevt','Det gjør den ikke – den holder mest framover'], r:1, f:'Overfallssurring øker friksjonen. Framover er kravet størst, så lasten bør heller blokkeres mot frontveggen eller sikres med grime.' }
      ]},
      { type:'case', id:'t4-case', nivaa:3, tittel:'Case: Velg surringsmetode', vis:VIS_FRIKSJON + VIS_OVERFALL, intro:'Du skal sikre en kasse med maskindeler på en lastebil (N3). Kassa veier 2 500 kg, er 1,8 m høy, 1,2 m lang og 1,0 m bred. Den står på lemmer av sagd tre på et lasteplan av riflet aluminium. Kassa kan ikke stå inntil frontveggen fordi det står annet gods der.', steg:[
        { q:'Hvor mye må sikringen minst holde igjen framover?', valg:[
          { t:'0,8 × 2 500 kg = 2 000 kg', ok:true, f:'Tunge kjøretøy: 0,8 framover. NB: Dette kravet er allerede regnet inn i tabellene. Når du teller stropper, deler du hele vekta på tabellverdien.' },
          { t:'0,5 × 2 500 kg = 1 250 kg', ok:false, f:'0,5 gjelder bakover og sidevegs.' },
          { t:'2 500 kg', ok:false, f:'1,0 gjelder lettere kjøretøy som varebil.' }
        ]},
        { q:'Bruk tabellene over: Sagd tre mot riflet aluminium gir µ = 0,40. Hvor mange overfallssurringer trenger du framover?', valg:[
          { t:'4 – fordi 2 500 ÷ 640 = 3,9, rundet opp', ok:true, f:'Du deler hele vekta (2 500 kg). Kravet 0,8 er allerede regnet inn i tabellen. Rund alltid opp.' },
          { t:'3 – fordi 0,8 × 2 500 = 2 000 kg, og 3 × 640 = 1 920 kg er nesten nok', ok:false, f:'Her er kravet regnet to ganger, og «nesten nok» holder aldri. Del hele vekta: 2 500 ÷ 640 = 3,9 → 4.' },
          { t:'2 – friksjonen tar resten', ok:false, f:'Tabellverdien har allerede regnet med friksjonen.' }
        ]},
        { q:'Hvilken løsning gir færre stropper framover?', valg:[
          { t:'En grimesurring rundt fronten av kassa', ok:true, f:'Grimen holder lasten tilbake framover og er langt mer effektiv enn overfallssurring i den retningen.' },
          { t:'Flere overfallssurringer på skrå', ok:false, f:'Lavere vinkel gjør overfallssurringen svakere.' },
          { t:'Presenning over kassa', ok:false, f:'Presenning sikrer ikke.' }
        ]},
        { q:'Grimen kan bare festes på halv høyde. Hva betyr det?', valg:[
          { t:'Den holder bare halvparten av tabellverdien', ok:true, f:'Regn med halve verdien – og sjekk om det fortsatt holder.' },
          { t:'Den holder dobbelt så mye', ok:false, f:'Det er motsatt.' },
          { t:'Det spiller ingen rolle', ok:false, f:'Høyden på grimen har mye å si.' }
        ]},
        { q:'Kassa er høy og smal (1,8 m høy, 1,0 m bred). Hva må du også sjekke?', valg:[
          { t:'At den er sikret mot å velte – både sidevegs og framover', ok:true, f:'Sikringen skal hindre både glidning og velt.' },
          { t:'Ingenting mer – den glir ikke', ok:false, f:'Høyt tyngdepunkt gir veltefare.' },
          { t:'At den er merket med farlig gods', ok:false, f:'Bare hvis innholdet er farlig gods.' }
        ]}
      ]},
      { type:'reflect', id:'t4-r1', nivaa:3, tittel:'Forklar: Fire surringsteknikker', q:'Forklar de fire surringsteknikkene for en medelev som har vært borte. Si hvordan stroppen legges, hva teknikken sikrer mot, og én ting man må passe på for hver av dem.', punkter:[
        'Overfallssurring: over lasten, presser ned og øker friksjonen – over tyngdepunktet, godt strammet',
        'Loopsurring: rundt lasten med begge ender på samme side – i par, sikrer sidevegs',
        'Grimesurring: rundt toppkanten foran eller bak – sikrer framover/bakover, maks 45°',
        'Direktesurring: fra feste på godset til feste på bilen – vinkel 30–60°',
        'Surringsvinkelen påvirker hvor mye stroppen holder',
        'Kontroller utstyret og etterstram underveis'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Ulike lasttyper og kombinert transport',
    figur: FIGUR.t5,
    kort: 'Velt i sving, ruller, rør, tromler, materialpakker, kjøretøy, tømmer, betongelementer, løsmasser og stykkgods – og lastsikring på ferje og tog.',
    bok: 'Læreboka 5.8–5.10 (s. 149–158)',
    mal: ['forklare hvorfor farten i sving har så mye å si for veltefaren','velge riktig sikring for runde kolli, kjøretøy, tømmer, betong og løsmasser','forklare hvorfor presenning og nett ikke er lastsikringsutstyr','forklare hva som gjelder når lasten skal på ferje eller tog'],
    punkter: [
      'I sving øker treghetskraften med farten i andre: <b>dobbel fart gir fire ganger så stor kraft</b> utover, tredobbel fart gir ni ganger så stor. Høyt tyngdepunkt gjør veltefaren ekstra stor.',
      '<b>Ruller</b> (f.eks. papirruller) sikres med <b>klosser</b> og surring. Med én eller to ruller skal klossene være minst <b>1/3 av radien</b> høye. <b>Kabeltromler</b> som kan rulle i kjøreretningen, får klosser foran og bak på minst <b>1/5 av radien</b> – og surres fast.',
      '<b>Kjøretøy</b> på lasteplanet får klosser foran og bak på alle hjul, minst <b>1/3 av hjulradien</b>. Surringene festes i hjul eller aksler – ikke i fjærende deler – og skal til sammen tåle kjøretøyets vekt.',
      '<b>Materialpakker</b> sikres helst med sidestaker, blokkeres mot frontveggen og surres. <b>Tømmer</b> skal ha støtte av minst to sidestaker, ingen stokker over frontveggen, og surres med automatiske strammere festet i rammen.',
      '<b>Betongelementer</b> skal ligge direkte mot blokkeringen. Mellomlegg bør være minst 5 cm høye. Surr med <b>kjetting</b> og blokker – på et underlag uten snø og is.',
      '<b>Løsmasser</b> blokkeres av påbygget. Bakkanten bør ikke ha brattere vinkel enn 45°, og massene skal ikke gå over karmene. Støvende masser fuktes eller dekkes. <b>Presenning, nett og kapell er ikke lastsikringsutstyr</b> – de beskytter mot vær, støv og løse biter.',
      '<b>Stykkgods</b> i konteiner blokkeres ved å starte mot frontveggen i hele bredden og høyden. Tunge kolli plasseres lavt og fremme – innenfor aksellastene.',
      '<b>Kombinert transport:</b> På ferje og skip må lasten også sikres mot krefter <b>oppover og sidevegs</b> fordi skipet ruller og stamper. Havet deles i sjøområder (A, B og C) etter bølgehøyde – Skagerrak og Nordsjøen er strengere enn Kattegat. Skal konteineren videre på tog, sikrer du for toget også.'
    ],
    ndla: [N.togbat, N.viktig, N.kjetting, N.test],
    arbeidsbok: '5.13',
    ekstra: MERKNAD_UTDATERT,
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Ansvaret følger lasten', tekst:['En last passerer mange hender: Den som pakker, den som laster, sjåføren, ferjemannskapet, den som losser. Det er fristende å tenke at «noen andre» sjekker.','Men når noe går galt, spør alle: Hvem så det – og hvorfor sa ingen noe?','Å ta ansvar betyr å gjøre sin egen del ordentlig og si fra når man ser noe som ikke er i orden – selv om det ikke er «din» last.'], sporsmal:['Har du opplevd at alle trodde noen andre hadde ansvaret?','Hvordan kan du si fra på en måte som blir tatt godt imot?'], handling:'Øv på en setning du kan bruke når du må si fra om noe på jobb – for eksempel: «Jeg ser at … Kan vi sjekke det sammen?»' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: lasttyper', kort:[
        ['Velt i sving','Dobbel fart gir fire ganger så stor kraft utover. Høyt tyngdepunkt øker faren.'],
        ['Kloss','Blokk av tre eller annet materiale som hindrer runde kolli og hjul i å rulle.'],
        ['Kabeltrommel','Stor trommel med kabel. Klosser minst 1/5 av radien når den kan rulle i kjøreretningen.'],
        ['Rullende last','Ruller, rør og tromler. Trenger klosser og surring.'],
        ['Sidestaker','Stolper langs siden av planet. Brukes for tømmer, rør og materialpakker.'],
        ['Tømmer','Minst to sidestaker per stokk, ingen stokker over frontveggen, surring festet i rammen.'],
        ['Betongelementer','Blokkeres og surres med kjetting. Mellomlegg minst 5 cm.'],
        ['Løsmasser','Sand, grus, jord. Påbygget blokkerer. Maks 45° i bakkant.'],
        ['Presenning og nett','Beskytter mot vær og støv – er ikke lastsikringsutstyr.'],
        ['Stykkgods','Enkeltkolli av ulik størrelse. Blokkeres mot veggene i konteineren.'],
        ['Kombinert transport','Transport med flere transportformer. Lasten sikres for alle.'],
        ['Sjøområde A, B og C','Inndeling av havet etter bølgehøyde. C har de høyeste bølgene.'],
        ['Rulle og stampe','Et skip ruller sidevegs og stamper (vipper) framover og bakover i bølgene.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Lasttyper', sp:[
        { q:'Er presenning lastsikringsutstyr?', a:['Ja','Nei – den beskytter bare mot vær og vind','Bare om vinteren','Bare på åpne biler'], r:1, f:'Presenning, nett og kapell sikrer ikke lasten.' },
        { q:'Hva bruker du for å hindre at en papirrull ruller?', a:['Klosser og surring','Bare presenning','Ingenting – den er tung','Strekkfilm'], r:0, f:'Klosser hindrer rulling, surring holder rullen nede.' },
        { q:'Hvor fester du surringene når du frakter en bil på et lasteplan?', a:['I hjulene eller akslene','I speilene','I fjærene','I panseret'], r:0, f:'Ikke i deler som fjærer, for da blir surringene slakke.' },
        { q:'Hvilken last surres vanligvis med kjetting?', a:['Betongelementer','Bleier','Tomme paller','Pappesker'], r:0, f:'Stein, stål og betong surres helst med kjetting.' },
        { q:'Hva skjer med kraften utover i en sving hvis du dobler farten?', a:['Den dobles','Den blir fire ganger så stor','Den halveres','Den er lik'], r:1, f:'Kraften øker med farten i andre.' }
      ]},
      { type:'tf', id:'t5-tf', nivaa:1, tittel:'Sant eller usant: lasttyper', ps:[
        ['Ingen tømmerstokker skal stikke over frontveggen.', true, 'Stokker over frontveggen kan gå inn i førerhuset ved bråbremsing.'],
        ['Tunge kolli plasseres helst lavt og fremme.', true, 'Men innenfor aksellastene.'],
        ['Nett er godkjent lastsikringsutstyr for tunge kolli.', false, 'Nett holder på lette ting som bark og flis, men er ikke lastsikringsutstyr.'],
        ['Støvende løsmasser kan fuktes for å hindre støv.', true, 'Eller dekkes med presenning.'],
        ['På ferje i Nordsjøen må lasten også sikres mot krefter oppover.', true, 'Skipet ruller og stamper i bølgene.'],
        ['Det er lov å feste surringene i fjærene på en bil som fraktes.', false, 'Fest i hjul eller aksler.'],
        ['Betongelementer kan fraktes på et lasteplan med is, bare de er surret.', false, 'Underlaget skal være fritt for snø og is.']
      ]},
      { type:'match', id:'t5-m1', nivaa:2, tittel:'Lasttype og sikring', instr:'Koble lasttypen med riktig sikring.', par:[
        ['Papirruller i én høyde','Klosser minst 1/3 av radien + surring'],
        ['Kabeltrommel som kan rulle i kjøreretningen','Klosser minst 1/5 av radien + surring'],
        ['Personbil på lasteplanet','Klosser ved alle hjul + surring i hjul eller aksler'],
        ['Tømmer','Minst to sidestaker per stokk + surring i rammen'],
        ['Betongelementer','Blokkering + kjetting, mellomlegg minst 5 cm'],
        ['Løsmasser','Påbygget blokkerer, maks 45° i bakkant']
      ]},
      { type:'sort', id:'t5-s1', nivaa:2, tittel:'Er dette lastsikringsutstyr?', instr:'Kan dette brukes til å sikre lasten – eller beskytter det bare?', kat:['Sikringsutstyr','Ikke sikringsutstyr'], items:[
        ['Surrebånd med merkelapp',0,'Godkjent etter EN 12195-2.'],
        ['Kortlenket kjetting, Grade 80',0,'Godkjent etter EN 12195-3.'],
        ['Presenning',1,'Beskytter mot vær og vind.'],
        ['Klosser og kiler',0,'Blokkerer runde kolli og hjul.'],
        ['Nett over et lass med flis',1,'Hindrer at lette biter blåser av, men sikrer ikke.'],
        ['Kapell på lastebilen',1,'Kapellet beskytter mot vær – det er ikke beregnet på å holde igjen last.'],
        ['Sperrebom',0,'Blokkerer bakover.'],
        ['Friksjonsmatte',0,'Øker friksjonen og reduserer behovet for andre sikringer.']
      ]},
      { type:'calc', id:'t5-c1', nivaa:2, gen:'kloss', tittel:'Hvor høye klosser?', antall:5 },
      { type:'calc', id:'t5-c2', nivaa:3, gen:'fart', tittel:'Fart og veltefare', antall:4 },
      { type:'check', id:'t5-chk1', nivaa:3, tittel:'Sjekk lasten før avreise', instr:'Du er lærling og går en runde rundt lastebilen (N3) sammen med sjåføren før avreise. Kryss av punktene som må rettes før bilen kan kjøre.', dok:'Lastkontroll – oppdrag 5521', meta:'Blandet last · Stavanger → Haugesund', kolonner:['Last','Det du ser'], kryss:'Må rettes', rader:[
        { c:['Paller med dagligvarer','Står tett inntil frontveggen i hele bredden.'], avvik:false, f:'Blokkert framover.' },
        { c:['Pall nr. 9','Det er 30 cm luft mellom pallen og sidekarmen.'], avvik:true, f:'Mer enn 15 cm – fyll med mellomlegg eller surr.' },
        { c:['Kabeltrommel','Står på planet uten klosser, med én stropp over.'], avvik:true, f:'Trommelen kan rulle. Den trenger klosser foran og bak og må surres fast.' },
        { c:['Papirrull','Klosser på 1/3 av radien foran og bak, og surret.'], avvik:false, f:'Riktig sikret.' },
        { c:['Løse kartonger bakerst','Bare dekket med presenning.'], avvik:true, f:'Presenning er ikke sikringsutstyr. Blokker eller surr kartongene.' },
        { c:['Tunge maskindeler','Plassert øverst på pallene.'], avvik:true, f:'Tunge kolli skal stå lavt – høyt tyngdepunkt gir veltefare.' },
        { c:['Stroppeender','Rullet opp og festet.'], avvik:false, f:'Løse ender kan slå og skade andre.' },
        { c:['Baklys og skilt','Synlige og ikke tildekket.'], avvik:false, f:'I orden etter § 3-2.' }
      ], etter:'Husk å etterstramme surringene etter en tids kjøring – og etter hver levering der lasten endres.' },
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Sikre ulike lasttyper', sp:[
        { q:'Du skal frakte to papirruller med radius 60 cm. Hvor høye må klossene minst være?', a:['12 cm','15 cm','20 cm','30 cm'], r:2, f:'Med én eller to ruller skal klossene være minst 1/3 av radien: 60 cm ÷ 3 = 20 cm.' },
        { q:'En kabeltrommel med radius 1,0 m kan rulle i kjøreretningen. Hvor høye må klossene foran og bak minst være?', a:['10 cm','20 cm','33 cm','50 cm'], r:1, f:'Kabeltromler som kan rulle i kjøreretningen, får klosser på minst 1/5 av radien: 100 cm ÷ 5 = 20 cm. Trommelen skal også surres.' },
        { q:'En personbil skal fraktes på et lasteplan. Hjulradien er 30 cm. Hvordan kloss er riktig?', a:['Klosser bare foran forhjulene, 5 cm','Klosser foran og bak på alle hjul, minst 10 cm høye','Klosser bak bakhjulene, 30 cm','Ingen klosser – bruk håndbrekket'], r:1, f:'Kjøretøy får klosser foran og bak på alle hjul, minst 1/3 av hjulradien: 30 cm ÷ 3 = 10 cm. I tillegg surres bilen i hjul eller aksler.' },
        { q:'Du kjører grus på en tipperbil. Hva er riktig?', a:['Grusen kan gå litt over karmene hvis du har presenning','Grusen skal ikke gå over karmene, og bakkanten bør ikke være brattere enn 45°','Bakkanten kan være loddrett','Presenningen sikrer grusen'], r:1, f:'Løsmasser blokkeres av påbygget. De skal ikke gå over karmene, og bakkanten bør ikke være brattere enn 45°.' },
        { q:'Hva er riktig for et tømmerlass?', a:['Én sidestake holder','Støtte av minst to sidestaker, ingen stokker over frontveggen, og surringer med automatiske strammere i rammen','Stokkene kan stikke over frontveggen hvis de er surret','Nett over lasset er nok'], r:1, f:'Tømmer skal ha støtte av minst to sidestaker, ingen stokker over frontveggen, og surres med automatiske strammere festet i rammen.' },
        { q:'Du skal frakte betongelementer. Hvor høye bør mellomleggene minst være?', a:['1 cm','2 cm','5 cm','Ingen mellomlegg'], r:2, f:'Mellomlegg under betongelementer bør være minst 5 cm høye. Elementene surres med kjetting og blokkeres, på et underlag uten snø og is.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder lasten og turen', sp:[
        { q:'Du øker farten i en sving fra 40 til 60 km/t. Hvor mange ganger større blir kraften utover?', a:['1,5 ganger','2,25 ganger','3 ganger','4 ganger'], r:1, f:'Kraften øker med farten i andre. 60 ÷ 40 = 1,5. 1,5 × 1,5 = 2,25. En liten fartsøkning gir mye større kraft.' },
        { q:'Du har et høyt lass med høyt tyngdepunkt og skal gjennom en rundkjøring. Hva er det tryggeste?', a:['Holde samme fart som ellers','Senke farten godt, fordi kraften utover øker med farten i andre og høyt tyngdepunkt gir større veltefare','Kjøre fort gjennom for å bli ferdig raskt','Bremse midt i svingen'], r:1, f:'Høyt tyngdepunkt og høy fart i sving gir stor veltefare. Lav fart er det viktigste tiltaket.' },
        { q:'Samme trailer skal over Skagerrak én dag og over Kattegat en annen dag. Hvilken overfart stiller strengest krav til lastsikringen?', a:['Kattegat','Skagerrak','De er like','Ingen av dem – det er bare vegtransport som teller'], r:1, f:'Havet deles i sjøområder etter bølgehøyde. Skagerrak og Nordsjøen er strengere enn Kattegat.' },
        { q:'En kunde vil at du bare legger et nett over løse kasser på planet. Hvordan vurderer du det?', a:['Det holder hvis nettet er stramt','Nett er ikke lastsikringsutstyr. Kassene må blokkeres eller surres, og nettet kan brukes i tillegg mot løse biter','Det holder hvis du kjører sakte','Det holder om sommeren'], r:1, f:'Presenning, nett og kapell beskytter mot vær, støv og løse biter. De er ikke lastsikringsutstyr.' },
        { q:'Du laster blandet stykkgods i en konteiner. Noen kolli er mye tyngre enn resten. Hvordan laster du?', a:['Tunge kolli øverst og bakerst','Start mot frontveggen i hele bredden og høyden, og sett de tunge kolliene lavt og fremme innenfor aksellastene','Tunge kolli midt i, løst plassert','Lett gods nederst'], r:1, f:'Tunge kolli plasseres lavt og fremme, innenfor aksellastene. Blokkeringen starter mot frontveggen i hele bredden og høyden.' }
      ]},
      { type:'case', id:'t5-case', nivaa:3, tittel:'Case: Til Danmark med ferje', intro:'Du skal kjøre en semitrailer med maskindeler fra Stavanger til Hirtshals i Danmark. Turen går med ferje over Skagerrak. Lasten er sikret etter vegreglene.', steg:[
        { q:'Hvilke regler må du sikre etter?', valg:[
          { t:'Reglene for både veg og sjø', ok:true, f:'Ved kombinert transport sikrer du for alle transportformene.' },
          { t:'Bare vegreglene – traileren står jo stille på ferja', ok:false, f:'Ferja ruller og stamper. Det gir krefter lasten ikke møter på vegen.' },
          { t:'Bare dansk lov', ok:false, f:'Du må følge reglene for strekningene du kjører og seiler.' }
        ]},
        { q:'Hvorfor må lasten sikres annerledes på sjøen?', valg:[
          { t:'Skipet ruller og stamper, så lasten utsettes også for krefter oppover og større krefter sidevegs', ok:true, f:'Derfor trengs ofte flere surringer, særlig sidevegs og vertikalt.' },
          { t:'Fordi saltvann gjør stroppene svakere', ok:false, f:'Det er bevegelsene i sjøen som er grunnen.' },
          { t:'Det trengs ikke', ok:false, f:'Jo høyere bølger, desto strengere krav.' }
        ]},
        { q:'Hvilket sjøområde er Skagerrak i?', valg:[
          { t:'Område B – samme som Nordsjøen', ok:true, f:'Kattegat er område A. Skagerrak og Nordsjøen har høyere bølger og er område B.' },
          { t:'Område A – samme som Kattegat', ok:false, f:'Kattegat har lavere bølger enn Skagerrak.' },
          { t:'Ingen område – det er en fjord', ok:false, f:'Skagerrak er åpent hav.' }
        ]},
        { q:'Hvor kan du finne hvor mye ekstra sikring som trengs?', valg:[
          { t:'I veiledere for sikring ved kombinert transport, f.eks. en Quick Lashing Guide eller en lastsikringsapp', ok:true, f:'Spør også rederiet – de har egne krav.' },
          { t:'Gjette ut fra erfaring', ok:false, f:'Bruk tabeller og veiledere.' },
          { t:'Spørre en tilfeldig passasjer', ok:false, f:'Rederiet og veilederne er riktig kilde.' }
        ]}
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Utforsk: Lastsikring på din praksisplass', q:'Tenk på en bedrift du har vært på (praksis, YFF eller deltidsjobb). Beskriv to typer last som blir fraktet der, og forklar hvordan hver av dem bør sikres. Bruk fagbegrepene fra kapitlet.', punkter:[
        'Jeg har beskrevet to konkrete lasttyper',
        'Jeg har valgt sikringsmetode (låsing, blokkering, surring eller kombinasjon) for hver',
        'Jeg har nevnt riktig utstyr (stropper, kjetting, klosser, mellomlegg osv.)',
        'Jeg har tenkt på friksjon og tyngdepunkt',
        'Jeg har nevnt kravene 0,8 og 0,5',
        'Jeg har nevnt kontroll før avreise og etterstramming'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Lastsikringsheftet og dokumenter',
    figur: FIGUR.t6,
    kort: 'Dokumentene du trenger: hjelpedokument for sikringsplan, NLF-heftet «Lastsikring ved vegtransport» og NLF-standarden for betongelementer – med oppgaver der du slår opp og regner som en sjåfør.',
    bok: 'Læreboka 5.3 og 5.7 (s. 122–148)',
    mal: ['finne fram i lastsikringsheftet og vite hvilke forutsetninger tabellene bygger på','slå opp friksjon og hvor mye én surring holder','regne ut hvor mange surringer som trengs mot glidning og tipping','lage en enkel sikringsplan for et kolli'],
    punkter: [
      '<b>Lastsikringsheftet</b> («Lastsikring ved vegtransport», NLF-standard 2021) er en miniguide etter EN 12195-1. Tabellene viser hvor mange tonn én sikring holder igjen mot å <b>gli</b> og mot å <b>tippe</b>.',
      'Tabellene forutsetter <b>surrefester på 2 000 daN</b>, <b>stropper med LC 1 600 daN</b>, håndkraft S<sub>HF</sub> 50 daN og forspenning <b>S<sub>TF</sub> 400 daN</b>. Har utstyret andre verdier, bruker du en <b>omregningsfaktor</b> (f.eks. aktuell S<sub>TF</sub> ÷ 400).',
      'Kjenner du ikke friksjonen, skal du bruke <b>µ = 0,20</b>. Flatene skal være rene og fri for frost, is og snø.',
      'For tipping regner du ut <b>H/B</b> (høyde delt på bredde) og <b>H/L</b> (høyde delt på lengde) og <b>runder opp</b> til nærmeste tabellverdi. Har kolliet skjevt tyngdepunkt, måler du fra tyngdepunktet.',
      'Regn ut antall surringer for hver retning – framover, bakover og sidevegs, både gli og tippe. <b>Det høyeste antallet gjelder.</b>',
      'Blokkering er det beste alternativet når det er mulig. Heftet har også en tabell for <b>blokkeringskapasitet (BC)</b> – hvor mye frontvegg, bakkarm eller støtter kan holde igjen.',
      'NB: På merkelappen står ofte <b>bruddstyrken</b> (f.eks. 4 000 kg). Den må ikke forveksles med <b>LC</b>, som er det du regner med.',
      'Fra 1. juni 2026 krever <b>§ 3-2a</b> skriftlig sikringsdokumentasjon for gods med høy transportrisiko. Et heftet, en standard eller en sikringsplan som viser metode og utstyr, er eksempler på slik dokumentasjon.',
      '<b>Betongelementer</b> har en egen NLF-standard: bare <b>kjetting</b> (minst 8 mm kortlenket Grade 80), kantbeskyttelse av metall, dokumenterte surrefester – og <b>kassetthenger</b> som førstevalg for veggelementer.'
    ],
    ekstra: MERKNAD_UTDATERT + `<h3 style="font-size:22px;margin-top:14px">Dokumenter</h3>
      <ul class="reslist">
        <li><span class="tag">Formler</span><span><a href="dokumenter/formelark-lastsikring.html" target="_blank" rel="noopener">Formelark – lastsikring med heftet</a><br><span class="small muted">Alle formlene, regnerekkefølgen steg for steg og eksempler. Kan skrives ut.</span></span></li>
        <li><span class="tag">PDF</span><span><a href="dokumenter/Sikring_av_last_hjelpedokument.pdf" target="_blank" rel="noopener">Sikring av last – hjelpedokument (sikringsplan)</a><br><span class="small muted">Skriv ut og fyll inn for kolliet du skal sikre. Laget av Jarle Bruntveit.</span></span></li>
        <li><span class="tag ndla">NDLA</span><span><a href="${NDLA_R + N.brosjyre[1]}" target="_blank" rel="noopener">Lastsikring ved vegtransport – lastsikringsheftet (NLF)</a><br><span class="small muted">Åpne PDF-en fra NDLA-siden. Klassen har også papireksemplarer – spør læreren.</span></span></li>
        <li><span class="tag">Bok</span><span>Lastsikring av betongelementer under transport (NLF-standard)<br><span class="small muted">Standarden selges av Norges Lastebileier-Forbund og legges ikke ut her. Bruk skolens eksemplar.</span></span></li>
        <li><span class="tag">Lov</span><span>Forskrift om bruk av kjøretøy (Lovdata): <a href="https://lovdata.no/forskrift/1990-01-25-92/%C2%A73-2" target="_blank" rel="noopener">§ 3-2 Plassering og sikring av gods</a> · <a href="https://lovdata.no/forskrift/1990-01-25-92/%C2%A73-2a" target="_blank" rel="noopener">§ 3-2a Dokumentasjonsplikt (fra 2026)</a> · <a href="https://lovdata.no/forskrift/1990-01-25-92/%C2%A73-3" target="_blank" rel="noopener">§ 3-3 Nærmere om sikring av gods</a> · <a href="https://lovdata.no/forskrift/1990-01-25-92/%C2%A73-4" target="_blank" rel="noopener">§ 3-4 Utstikkende gods</a></span></li>
        <li><span class="tag">App</span><span>Lastsikringsapper, for eksempel TYA Lastsikring og ReadyLash (MariTerm), regner ut sikringen for deg.</span></li>
      </ul>`,
    ndla: [N.brosjyre, N.bil, N.begreper],
    arbeidsbok: '5.14, 5.15, 5.21',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Slå det opp', tekst:['Erfarne sjåfører har ofte god magefølelse for hvor mange stropper som trengs. Men magefølelsen tar feil oftere enn vi tror – særlig med høye kolli og glatte underlag.','Å slå opp i heftet eller bruke en app er ikke et tegn på at du er usikker. Det er et tegn på at du er profesjonell.','De beste fagarbeiderne er ikke de som aldri sjekker. Det er de som vet når de må sjekke.'], sporsmal:['Når stoler du på magefølelsen – og når burde du heller sjekket?','Hva kan du gjøre for å bli raskere til å finne fram i heftet?'], handling:'Neste gang du er usikker på jobb eller skole: Slå det opp eller spør, i stedet for å gjette.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: lastsikringsheftet', kort:[
        ['LC (lashing capacity)','Sikringskapasiteten til stroppen. Heftet regner med LC 1 600 daN.'],
        ['Bruddstyrke','Kraften der stroppen ryker. Ofte oppgitt i Norge – må ikke forveksles med LC.'],
        ['S<sub>TF</sub> 400 daN'.replace(/<[^>]+>/g,''),'Forspenningen heftet regner med i hver stropp.'],
        ['Surrefeste 2 000 daN','Kapasiteten heftet regner med i hvert surrefeste. Den må ikke overskrides.'],
        ['Omregningsfaktor','Brukes når utstyret har andre verdier enn heftet, f.eks. aktuell S_TF ÷ 400.'],
        ['µ = 0,20','Friksjonen du skal bruke når du ikke vet hva friksjonen er.'],
        ['H/B','Høyde delt på bredde. Brukes for å finne om kolliet kan tippe sidevegs.'],
        ['H/L','Høyde delt på lengde. Brukes for tipping framover og bakover.'],
        ['Lastrad','Kolli som står ved siden av hverandre på tvers av planet.'],
        ['Lasteseksjon','En «skive» av lasten på tvers – kan ha flere rader og lag.'],
        ['Blokkeringskapasitet (BC)','Hvor stor kraft frontvegg, bakkarm eller støtter tåler. Tabellen gjelder BC 1 000 daN.'],
        ['Kantprofil','Planke eller profil langs kanten som fordeler kraften fra stroppene over flere seksjoner.'],
        ['Det høyeste antallet gjelder','Regn ut for alle retninger, både gli og tippe – og bruk det største tallet.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Hva bygger tabellene på?', sp:[
        { q:'Hvilken forspenning (S_TF) regner lastsikringsheftet med i stroppene?', a:['50 daN','400 daN','1 600 daN','4 000 daN'], r:1, f:'50 daN er håndkraften, 1 600 daN er LC.' },
        { q:'Hvor mye regner heftet med at et surrefeste tåler?', a:['500 daN','2 000 daN','5 000 daN','10 000 daN'], r:1, f:'Kapasiteten til surrefestene må ikke overskrides.' },
        { q:'Du vet ikke hva friksjonen mellom godset og planet er. Hvilken verdi bruker du?', a:['0,20','0,40','0,60','0,80'], r:0, f:'Ukjent friksjon: bruk µ = 0,20.' },
        { q:'Merkelappen sier «4 000 kg». Hva er det mest sannsynlig?', a:['LC','Bruddstyrken','S_TF','Vekta på stroppen'], r:1, f:'I Norge står ofte bruddstyrken på lappen. LC er det du regner med.' },
        { q:'Du har regnet ut antall surringer for alle retninger. Hvilket tall bruker du?', a:['Det laveste','Gjennomsnittet','Det høyeste','Bare tallet for framover'], r:2, f:'Det høyeste antallet gjelder.' },
        { q:'Overfallssurringen har en vinkel på 50°. Hva sier heftet?', a:['Bruk tabellen som den er','Doble antall surringer eller halver verdiene','Velg en annen metode','Tredoble antallet'], r:1, f:'75–90°: tabellen gjelder. 30–75°: doble antallet. Under 30°: annen metode.' }
      ]},
      { type:'tf', id:'t6-tf', nivaa:1, tittel:'Sant eller usant: heftet og betongstandarden', ps:[
        ['H/B og H/L skal rundes opp til nærmeste tabellverdi.', true, 'Da regner du på den sikre siden.'],
        ['Blokkering er ifølge heftet det beste alternativet når det er mulig.', true, 'Surring kommer i tillegg der blokkering ikke holder.'],
        ['Betongelementer kan surres med fiberstropper hvis de er nye.', false, 'Betongstandarden sier kjetting – aldri fiberstropper.'],
        ['Pinnekrakken holder veggelementene fast under transport.', false, 'Pinnekrakken er bare til hjelp ved lasting og lossing. Den er ikke sikring.'],
        ['Mangler dokumentasjon på surrefestene, regner du med 2 tonn.', true, 'Det står i betongstandarden.'],
        ['En kjetting uten merkebrikke regnes som 8 mm Grade 80 med LC 4 tonn.', true, 'Det er det sikre valget når merkingen mangler.'],
        ['Ved kjetting over betongkanter bør du bruke kantbeskyttelse av metall.', true, 'Både kjettingen og elementet beskyttes.']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Slå opp i lastsikringsheftet', sp:[
        { q:'Bruk friksjonstabellen i heftet: Hva er friksjonen for sagd tre/trepall mot riflet aluminium?', a:['0,15','0,25','0,40','0,60'], r:2, f:'Høvlet tre mot riflet aluminium er bare 0,25 – sjekk hvilket tre det er.' },
        { q:'Bruk friksjonstabellen: Hva er friksjonen for plastpall mot rustfri stålplate?', a:['0,15','0,30','0,45','0,70'], r:0, f:'Plastpaller har lav friksjon. Vurder friksjonsmatte.' },
        { q:'Bruk tabellen for overfallssurring mot å GLI: Hvor mange tonn holder én stropp framover når µ = 0,40?', a:['0,38 t','0,63 t','2,9 t','6,0 t'], r:1, f:'Sidevegs og bakover holder den 2,9 t ved samme friksjon.' },
        { q:'Bruk tabellen for loopsurring mot å GLI: Hvor mange tonn holder ett loopsurringspar sidevegs når µ = 0,30?', a:['1,1 t','3,3 t','7,3 t','11 t'], r:2, f:'Loopsurring er svært effektiv sidevegs.' },
        { q:'Bruk tabellen for grimesurring mot å GLI: Hvor mange tonn holder én grime framover når µ = 0,30?', a:['0,38 t','1,3 t','4,9 t','10 t'], r:2, f:'Sammenlign med overfallssurring: 0,38 t. Grimen er mye mer effektiv framover.' },
        { q:'Bruk tabellen for direktesurring mot å GLI: Hvor mange tonn holder én direktesurring framover når µ = 0,30?', a:['0,51 t','1,3 t','2,6 t','4,9 t'], r:1, f:'Sidevegs og bakover holder den 2,6 t.' }
      ], fase:'ov' },
      { type:'calc', id:'t6-c1', nivaa:2, gen:'overfallTabell', tittel:'Øv med øvingstabellen (samme framgangsmåte som heftet)', antall:5, tabell:OVERFALL, friksjon:FRIKSJON, medMateriale:true, vis:VIS_FRIKSJON + VIS_OVERFALL },
      { type:'case', id:'t6-case1', nivaa:3, tittel:'Case: Pallen med maskindeler', intro:'Du skal sikre en pall med maskindeler på en lastebil (N3) med overfallssurringer. Pallen veier 1 500 kg og er 1,8 m høy, 1,2 m lang og 0,8 m bred. Tyngdepunktet er midt i. Det er en trepall av sagd tre, og lasteplanet er riflet aluminium. Pallen står alene. Ha lastsikringsheftet foran deg.', steg:[
        { q:'Hvilken friksjon bruker du?', valg:[
          { t:'µ = 0,40 (sagd tre mot riflet aluminium)', ok:true, f:'Sjekk alltid om treet er sagd eller høvlet.' },
          { t:'µ = 0,25', ok:false, f:'0,25 gjelder høvlet tre mot riflet aluminium.' },
          { t:'µ = 0,20 – det gjelder alltid', ok:false, f:'0,20 bruker du bare når du ikke vet friksjonen.' }
        ]},
        { q:'Heftet sier at én overfallssurring sikrer 0,63 t framover, men 2,9 t sidevegs ved µ = 0,40. Hvorfor er tallet framover så mye lavere?', valg:[
          { t:'Kravet er 0,8 × vekta framover og 0,5 × vekta sidevegs – og det er allerede regnet inn i tabellen', ok:true, f:'Derfor deler du hele lastens vekt (1,5 t) på tabellverdien. Du skal ikke gange med 0,8 eller 0,5 først – da regner du kravet to ganger og får for få stropper.' },
          { t:'Stroppen er svakere når den trekkes framover', ok:false, f:'Overfallssurringen presser lasten ned og virker likt i alle retninger. Forskjellen kommer av kravene.' },
          { t:'Du må gange lastens vekt med 0,8 før du bruker tabellen', ok:false, f:'Nei – kravet er allerede med i tabellen. Ganger du med 0,8, regner du det to ganger.' }
        ]},
        { q:'Hvor mange overfallssurringer trenger du mot å gli framover? (1,5 t, 0,63 t per surring)', valg:[
          { t:'3 – fordi 1,5 ÷ 0,63 = 2,4, rundet opp', ok:true, f:'Sidevegs: 1,5 ÷ 2,9 = 0,5, så der holder det med én.' },
          { t:'2 – fordi 0,8 × 1,5 = 1,2 t og 2 × 0,63 = 1,26 t', ok:false, f:'Her er kravet regnet to ganger. Tabellen har allerede tatt med 0,8. Del hele vekta: 1,5 ÷ 0,63 = 2,4 → 3.' },
          { t:'1', ok:false, f:'0,63 t er mye mindre enn 1,5 t.' }
        ]},
        { q:'Så tipping sidevegs: H/B = 1,8 ÷ 0,8 = 2,25. Hvilken rad i tabellen bruker du?', valg:[
          { t:'2,4 – du runder opp til nærmeste tabellverdi', ok:true, f:'Ved H/B 2,4 og én rad sikrer én overfallssurring 3,3 t mot tipping. 1,5 ÷ 3,3 = 0,5, så én holder.' },
          { t:'2,2 – du runder til nærmeste', ok:false, f:'Rund alltid opp – da er du på den sikre siden.' },
          { t:'2,0', ok:false, f:'Det er å runde ned. Rund opp.' }
        ]},
        { q:'Tipping framover: H/L = 1,8 ÷ 1,2 = 1,5 → 1,6 i tabellen. Én surring sikrer 2,3 t. Hva blir konklusjonen?', valg:[
          { t:'3 overfallssurringer – det høyeste antallet (glidning framover) gjelder', ok:true, f:'Tipping framover: 1,5 ÷ 2,3 = 0,7 → 1. Står pallen inntil frontveggen, er den blokkert framover. Da holder det med 1.' },
          { t:'1 overfallssurring – tipping krever bare én', ok:false, f:'Du må ta det høyeste antallet av alle utregningene.' },
          { t:'2 overfallssurringer', ok:false, f:'Det får du hvis du ganger med 0,8 først. Da er kravet regnet to ganger.' }
        ]}
      ]},
      { type:'case', id:'t6-case2', nivaa:3, tittel:'Case: Annen stropp – omregningsfaktor', intro:'Du har stropper med LC 2 500 daN. Merkelappen sier S_TF 500 daN. Heftet regner med LC 1 600 daN og S_TF 400 daN.', steg:[
        { q:'Overfallssurring mot å GLI: Hvilken omregningsfaktor gjelder?', valg:[
          { t:'500 ÷ 400 = 1,25', ok:true, f:'Mot glidning er det forspenningen som teller.' },
          { t:'2 500 ÷ 1 600 ≈ 1,56', ok:false, f:'LC brukes for loop-, grime- og direktesurring – ikke for overfallssurring mot å gli.' },
          { t:'1,0 – stroppen er jo sterkere', ok:false, f:'Når utstyret avviker, bruker du omregningsfaktoren.' }
        ]},
        { q:'Overfallssurring mot å TIPPE: Heftet sier du skal bruke den minste av S_TF ÷ 400 og LC ÷ 1 600. Hva blir faktoren?', valg:[
          { t:'1,25 – den minste av 1,25 og 1,56', ok:true, f:'Bruk alltid den minste verdien – da regner du på den sikre siden.' },
          { t:'1,56 – den største', ok:false, f:'Heftet sier den minste.' },
          { t:'2,81 – summen', ok:false, f:'Faktorene skal ikke legges sammen.' }
        ]},
        { q:'Én standard overfallssurring holder 0,63 t framover (µ = 0,40). Omtrent hvor mye holder din stropp?', valg:[
          { t:'Omtrent 0,79 t (0,63 × 1,25)', ok:true, f:'Bedre forspenning gir mer friksjon.' },
          { t:'Omtrent 0,98 t (0,63 × 1,56)', ok:false, f:'Mot glidning er faktoren 1,25.' },
          { t:'0,63 t – det samme', ok:false, f:'Omregningsfaktoren gjør at den holder mer.' }
        ]},
        { q:'Kan du regne med at stroppen holder mer enn surrefestet tåler?', valg:[
          { t:'Nei – kapasiteten til surrefestene må ikke overskrides', ok:true, f:'Ingen kjede er sterkere enn det svakeste leddet.' },
          { t:'Ja, stroppen bestemmer', ok:false, f:'Surrefestet er ofte det svakeste leddet.' },
          { t:'Bare om sommeren', ok:false, f:'Det gjelder alltid.' }
        ]}
      ]},
      { type:'case', id:'t6-case3', nivaa:3, tittel:'Case: Hvor mye holder frontveggen?', intro:'Du skal frakte 12 tonn gods på en lastebil med påbygg i L-klasse (EN 12642 L). Lasten står helt inntil frontveggen. Friksjonen er µ = 0,30. Heftets blokkeringstabell gjelder for 1 000 daN, og frontveggen på et L-kjøretøy har BC 5 000 daN (faktor 5).', steg:[
        { q:'Ved µ = 0,30 viser blokkeringstabellen 2,0 t framover per 1 000 daN. Hvor mye kan frontveggen blokkere?', valg:[
          { t:'2,0 t × 5 = 10 t', ok:true, f:'Omregningsfaktoren er BC ÷ 1 000 = 5.' },
          { t:'2,0 t', ok:false, f:'Husk faktoren for frontveggen.' },
          { t:'12 t – den holder alt', ok:false, f:'Regn det ut før du stoler på det.' }
        ]},
        { q:'Lasten er 12 t. Hva betyr det?', valg:[
          { t:'Frontveggen holder 10 t – du må sikre de resterende 2 t framover på annen måte', ok:true, f:'For eksempel med grimesurring eller flere stropper.' },
          { t:'Det går fint – det er nesten nok', ok:false, f:'«Nesten» er ikke godt nok i lastsikring.' },
          { t:'Du må kjøre uten last', ok:false, f:'Du sikrer resten med surring.' }
        ]},
        { q:'Hva kan du gjøre for at frontveggen skal holde mer?', valg:[
          { t:'Øke friksjonen, for eksempel med friksjonsmatter', ok:true, f:'Høyere friksjon gir høyere tabellverdi.' },
          { t:'Kjøre fortere', ok:false, f:'Det gjør kreftene større.' },
          { t:'Legge presenning over lasten', ok:false, f:'Presenning er ikke sikringsutstyr.' }
        ]}
      ]},
      { type:'quiz', id:'t6-q3', nivaa:2, tittel:'Betongelementer (NLF-standarden)', sp:[
        { q:'Hva skal du bruke for å surre betongelementer?', a:['Fiberstropper','Kjetting','Tau','Strekkfilm'], r:1, f:'Aldri fiberstropper på betongelementer.' },
        { q:'Hva er minstekravet til kjettingen?', a:['6 mm langlenket','8 mm kortlenket Grade 80','Hvilken som helst merket kjetting','10 mm langlenket Grade 50'], r:1, f:'Langlenket kjetting skal ikke brukes til lastsikring.' },
        { q:'Hva er førstevalget for transport av veggelementer?', a:['Vanlig lasteplan','Kassetthenger','Varebil','Container'], r:1, f:'I kassetthengeren holder hydrauliske armer elementene sidevegs og bakover.' },
        { q:'Hva brukes heisklokkene til ved direktesurring?', a:['Som festepunkt for kjettingen på toppen av elementet','Som pynt','Til å måle vekt','De brukes ikke'], r:0, f:'Gjelder elementer der klokkene er godkjent for sikring.' },
        { q:'Hvorfor skal elementene stemples av i bunnen med staker og kiler?', a:['For at de ikke skal skli ut i bunnen','For at de skal se ryddige ut','For å gjøre dem lettere','Det trengs ikke'], r:0, f:'Direktesurringen holder toppen. Bunnen må også låses.' },
        { q:'Hvilket verneutstyr skal du alltid bruke ved lasting og lossing av betongelementer?', a:['Hjelm, vernesko og hansker','Bare refleksvest','Ingenting spesielt','Bare hørselvern'], r:0, f:'Tunge løft med kran krever fullt verneutstyr.' }
      ]},
      { type:'quiz', id:'t6-q4', nivaa:3, tittel:'Bruk heftet på en hel last', sp:[
        { q:'4 tonn last på trepaller står på plywood (µ = 0,45). Du bruker overfallssurring (75–90°) og har ikke blokkert framover. Én stropp holder 0,81 tonn framover. Hvor mange stropper trenger du mot å gli framover?', a:['4','5','6','8'], r:1, f:'4 t ÷ 0,81 t = 4,9. Rund alltid opp: 5 stropper. Blokkering mot frontveggen ville spart de fleste av dem.' },
        { q:'Samme last blir nå blokkert tett mot frontveggen. Hva må du fortsatt regne på?', a:['Ingenting – frontveggen tar alt','Sidevegs og bakover, både gli og tippe','Bare framover','Bare tipping framover'], r:1, f:'Frontveggen tar kreftene framover (hvis den er sterk nok). Du må fortsatt regne ut antall surringer sidevegs og bakover, både mot å gli og å tippe, og bruke det høyeste antallet.' },
        { q:'Stroppene dine har STF 300 daN i stedet for 400 daN. Tabellen gir 2,9 tonn per overfallsstropp mot å gli sidevegs. Hvor mye holder én av dine stropper?', a:['Omtrent 2,2 tonn','2,9 tonn','Omtrent 3,9 tonn','1,45 tonn'], r:0, f:'Omregningsfaktor mot glidning = aktuell STF ÷ 400 = 300 ÷ 400 = 0,75. 2,9 t × 0,75 ≈ 2,2 t.' },
        { q:'Et kolli i én rad er 2,1 m høyt og 0,9 m bredt. Hvilken H/B-rad bruker du i tippetabellen?', a:['2,2','2,4','2,0','2,6'], r:1, f:'H/B = 2,1 ÷ 0,9 = 2,33. Du runder opp til nærmeste høyere tabellverdi: 2,4.' }
      ]},
      { type:'reflect', id:'t6-r1', nivaa:3, tittel:'Lag en sikringsplan', q:'Velg et kolli (fra praksis, fra skolens lager eller et du finner på). Lag en sikringsplan etter hjelpedokumentet: oppgi vekt, mål, friksjon og hvilke metoder og hvor mange surringer du vil bruke. Bruk lastsikringsheftet.', punkter:[
        'Jeg har oppgitt vekt, høyde, lengde og bredde',
        'Jeg har funnet friksjonen i friksjonstabellen (eller brukt 0,20)',
        'Jeg har regnet ut antall surringer som lastens vekt ÷ tabellverdien (kravene 0,8 og 0,5 er allerede med i tabellen)',
        'Jeg har valgt metode og brukt blokkering der det er mulig',
        'Jeg har regnet ut antall surringer mot å gli og mot å tippe (H/B og H/L)',
        'Jeg har brukt det høyeste antallet',
        'Jeg har sjekket at utstyret er merket og at surrefestene tåler kreftene'
      ]}
    ]
  }
  ,
  {
    id: 't7', lok: 'C-03', tittel: 'Oppgavebank: regn med lastsikringsheftet',
    figur: FIGUR.t7,
    kort: 'Mange oppgaver der du slår opp i NLF-heftet «Lastsikring ved vegtransport» og regner ut sikringen – fra grunnreglene til hele case med overfalls-, loop-, grime- og direktesurring.',
    bok: 'Læreboka 5.3 og 5.7 (s. 122–148)',
    mal: ['regne ut hvor mange tonn lasten må sikres for framover, sidevegs og bakover','finne friksjonen og riktig tabellverdi i lastsikringsheftet','regne ut antall surringer for hver retning og velge det høyeste','justere for vinkel, omregningsfaktor og last i flere lag','velge og begrunne en sikringsmetode'],
    punkter: [
      'Ha <b>lastsikringsheftet</b> åpent mens du jobber. Tabellene står ikke her – du skal øve på å finne fram i heftet.',
      '<b>Krav:</b> framover 0,8 × vekta, sidevegs og bakover 0,5 × vekta (tunge kjøretøy). <b>Kravene er allerede regnet inn i heftets tabeller.</b>',
      '<b>Antall surringer</b> = lastens <b>hele</b> vekt ÷ det én surring sikrer ifølge tabellen. Ikke gang med 0,8 eller 0,5 først. <b>Rund alltid opp.</b>',
      'Regn ut for alle retninger – både gli og tippe. <b>Det høyeste antallet gjelder.</b>',
      '<b>Tipping:</b> regn ut H/B og H/L og rund opp til nærmeste <b>høyere</b> tabellverdi.',
      '<b>Blokkering</b> mot frontvegg eller annen last tar de store kreftene framover og sparer mange stropper.'
    ],
    ekstra: `<h3 style="font-size:22px;margin-top:0">Det du trenger</h3>
      <ul class="reslist">
        <li><span class="tag">Øv</span><span><a href="#/t8">Øvelsesbank: lastsikringsheftet (ØB-01)</a><br><span class="small muted">110 oppgaver, fra «bli kjent med heftet» til ekspert.</span></span></li>
        <li><span class="tag ndla">NDLA</span><span><a href="${NDLA_R + N.brosjyre[1]}" target="_blank" rel="noopener">Lastsikring ved vegtransport – lastsikringsheftet (NLF)</a><br><span class="small muted">Åpne PDF-en fra NDLA-siden, eller bruk papireksemplaret i klassen.</span></span></li>
        <li><span class="tag">Formler</span><span><a href="dokumenter/formelark-lastsikring.html" target="_blank" rel="noopener">Formelark – lastsikring med heftet</a><br><span class="small muted">Alle formlene, regnerekkefølgen steg for steg og eksempler. Kan skrives ut.</span></span></li>
        <li><span class="tag">PDF</span><span><a href="dokumenter/Sikring_av_last_hjelpedokument.pdf" target="_blank" rel="noopener">Sikring av last – hjelpedokument (sikringsplan)</a><br><span class="small muted">Bruk det som kladd når du regner gjennom casene.</span></span></li>
      </ul>`,
    ndla: [N.brosjyre, N.friksjon, N.krefter],
    aktiviteter: [
      { type:'quiz', id:'t7-q1', nivaa:1, tittel:'Grunnreglene i heftet', sp:[
        { q:'Hvor mye skal lastsikringen tåle sidevegs og bakover på en lastebil (N3)?', a:['0,5 × vekta','0,8 × vekta','1,0 × vekta','0,3 × vekta'], r:0, f:'Framover er det 0,8 × vekta.' },
        { q:'Hvilken metode bør du velge først når det er mulig?', a:['Blokkering – lasten står tett mot frontvegg, karmer eller annen last','Overfallssurring','Loopsurring','Kjøre forsiktig'], r:0, f:'Blokkering er det beste alternativet. Surring kommer i tillegg.' },
        { q:'Hvor mye fritt rom er tillatt til sammen når lasten er blokkert?', a:['Inntil 5 cm','Inntil 15 cm','Inntil 30 cm','Så mye du vil'], r:1, f:'For tungt, stumt gods som stål, stein og betong skal avstanden være så liten som mulig.' },
        { q:'LC for en kjetting er ikke kjent. Hva kan du sette LC til?', a:['100 % av bruddstyrken','50 % av bruddstyrken','25 % av bruddstyrken','Det samme som en stropp'], r:1, f:'Halvparten av bruddstyrken.' },
        { q:'Hvor mange loopsurringspar skal lasten minst sikres med?', a:['1','2','3','4'], r:1, f:'Én loopsurring består av to stropper – og du trenger minst to par.', fast:true },
        { q:'Et kolli er 2,0 m høyt og 1,2 m bredt. H/B = 1,67. Hvilken rad i tippetabellen bruker du?', a:['1,6','1,8','2,0','1,4'], r:1, f:'Rund alltid opp til nærmeste høyere tabellverdi.' },
        { q:'Hvorfor gir et lavt friksjonstall flere surringer?', a:['Godset glir lettere, så surringene må gjøre mer av jobben','Stroppene blir svakere','Lasten blir tyngre','Det gjør det ikke'], r:0, f:'Høy friksjon hjelper. Derfor er friksjonsmatter så effektive.' }
      ]},
      { type:'calc', id:'t7-c1', nivaa:1, gen:'perFireTonn', tittel:'Én surring per 4 tonn', antall:4 },
      { type:'quiz', id:'t7-q2', nivaa:2, tittel:'Slå opp: friksjonstabellen', fase:'ov', sp:[
        { q:'Hva er friksjonen for sagd tre/trepall mot plywood?', a:['0,30','0,40','0,45','0,60'], r:2, f:'En av de høyeste verdiene for trepaller.', fast:true },
        { q:'Hva er friksjonen for høvlet treverk mot plywood?', a:['0,20','0,30','0,45','0,55'], r:1, f:'Høvlet tre er glattere enn sagd tre.', fast:true },
        { q:'Hva er friksjonen for stål mot rustfri stålplate?', a:['0,15','0,20','0,30','0,45'], r:1, f:'Stål mot plywood er hele 0,45.', fast:true },
        { q:'Hva er friksjonen for plastpall mot riflet aluminium?', a:['0,15','0,20','0,25','0,40'], r:0, f:'Plastpaller er glatte. Vurder friksjonsmatte.', fast:true },
        { q:'Hva er friksjonen for grov betongoverflate mot tre?', a:['0,45','0,55','0,60','0,7'], r:3, f:'Slett betong mot tre er 0,55.', fast:true },
        { q:'Hva er friksjonen for et friksjonsmellomlegg av gummi?', a:['0,30','0,45','0,60','0,80'], r:2, f:'Gummimatter kan gjøre at lasten ikke glir sidevegs i det hele tatt.', fast:true }
      ]},
      { type:'quiz', id:'t7-q3', nivaa:2, tittel:'Slå opp: tabellene for gli og tippe', fase:'ov', sp:[
        { q:'Overfallssurring mot å GLI, µ = 0,45: Hvor mange tonn holder én stropp sidevegs?', a:['0,81 t','2,9 t','6,4 t','13 t'], r:2, f:'Framover holder den bare 0,81 t ved samme friksjon.', fast:true },
        { q:'Overfallssurring mot å TIPPE, 1 rad, H/B = 2,4: Hvor mange tonn holder én stropp sidevegs?', a:['0,64 t','3,3 t','4,5 t','tipper ikke'], r:1, f:'Med flere rader holder hver stropp mindre.', fast:true },
        { q:'Overfallssurring mot å GLI, µ = 0,70: Hvor mange tonn holder én stropp framover?', a:['1,9 t','2,7 t','4,4 t','glir ikke'], r:2, f:'Sidevegs og bakover glir ikke lasten ved denne friksjonen.', fast:true },
        { q:'Loopsurring mot å GLI, µ = 0,20: Hvor mange tonn holder ett par sidevegs?', a:['1,8 t','4,1 t','5,4 t','7,6 t'], r:2, f:'Loopsurring er svært effektiv sidevegs.', fast:true },
        { q:'Grimesurring mot å GLI, µ = 0,40: Hvor mange tonn holder én grime framover?', a:['0,63 t','2,5 t','6,0 t','15 t'], r:2, f:'Bakover holder den 15 t.', fast:true },
        { q:'Direktesurring mot å TIPPE, H/L = 1,4: Hvor mange tonn holder én surring framover?', a:['2,6 t','3,8 t','8,2 t','tipper ikke'], r:2, f:'Bakover tipper ikke kolliet ved denne H/L-verdien.', fast:true },
        { q:'Blokkering, µ = 0,45: Hvor mange tonn holder en anordning med BC 1 000 daN framover?', a:['1,9 t','2,9 t','5,1 t','20 t'], r:1, f:'En frontvegg med BC 5 000 daN holder fem ganger så mye: 14,5 t.', fast:true }
      ]},
      { type:'calc', id:'t7-c2', nivaa:2, gen:'antallStropper', tittel:'Hvor mange surringer trenger du?', antall:6, oppslag:[
        ['overfallssurring', 0.45, 'sidevegs', 6.4], ['overfallssurring', 0.45, 'framover', 0.81], ['overfallssurring', 0.30, 'sidevegs', 1.1],
        ['overfallssurring', 0.40, 'framover', 0.63], ['overfallssurring', 0.70, 'framover', 4.4], ['direktesurring', 0.20, 'sidevegs', 1.8],
        ['grimesurring', 0.30, 'framover', 4.9], ['grimesurring', 0.40, 'framover', 6.0], ['direktesurring', 0.30, 'sidevegs', 2.6],
        ['direktesurring', 0.45, 'framover', 1.9], ['direktesurring', 0.35, 'bakover', 3.3]
      ]},
      { type:'quiz', id:'t7-q4', nivaa:2, tittel:'Vinkler og justeringer', fase:'tenk', sp:[
        { q:'Overfallssurringen har 25° vinkel mot planet. Hva gjør du?', a:['Bruker tabellen som vanlig','Dobler antall surringer','Velger en annen metode','Strammer hardere'], r:2, f:'Under 30° presser stroppen nesten ikke lasten ned.' },
        { q:'Hvilken vinkel skal direktesurring ha på langs og på tvers?', a:['30°–60°','75°–90°','Maks 45°','Under 30°'], r:0, f:'Overfallssurring: 75–90°. Grime: maks 45° mot planet.' },
        { q:'Grimen får 20° vinkel sidevegs. Hva skjer med tabellverdien?', a:['Den ganges med 0,85','Den ganges med 0,70','Den halveres','Ingen endring'], r:0, f:'5–30°: × 0,85. 30–45°: × 0,70.' },
        { q:'Grimen sitter halvveis opp på lasten. Hvor mye holder den mot tipping?', a:['Dobbelt så mye','Halvparten av tabellverdien','Det samme','Ingenting'], r:1, f:'Grimen bør sitte øverst for å hindre tipping best.' },
        { q:'Grimen har to parter per side. Hva betyr det?', a:['Den holder dobbelt så mye som tabellen viser','Den holder halvparten','Den kan ikke brukes','Ingen endring'], r:0, f:'To parter per side = dobbel verdi.' },
        { q:'Du trenger fire direktesurringer som virker i samme retning. Hva advarer heftet om?', a:['At surringene ikke alltid tar belastningen samtidig','At det blir for dyrt','At du må bruke kjetting','Ingenting'], r:0, f:'Sikringen kan bli underdimensjonert. Blokkering er ofte bedre.' },
        { q:'Det er is og snø på lasteplanet. Hva betyr det for friksjonstabellen?', a:['Verdiene gjelder ikke – friksjonen blir lavere, så du må rengjøre planet eller regne med lavere µ','Ingenting – tabellen gjelder alltid','Friksjonen blir høyere','Du kan bruke 0,60'], r:0, f:'Tabellverdiene forutsetter rene flater uten frost, is og snø. Vær også obs på oljete flater.' },
        { q:'Stroppene har LC 2 500 daN, men surrefestene tåler 2 000 daN. Hvilken omregningsfaktor gjelder for loopsurring?', a:['2 500 ÷ 1 600 ≈ 1,56','2 000 ÷ 1 600 = 1,25','1,0','2 500 ÷ 400 ≈ 6,3'], r:1, f:'Surrefestets kapasitet må ikke overskrides.' }
      ]},
      { type:'quiz', id:'t7-q5', nivaa:3, tittel:'Regn ut og vurder', sp:[
        { q:'12 tonn last skal sikres med loopsurring. Friksjonen er ukjent. Ett loopsurringspar holder 5,4 tonn sidevegs ved µ = 0,20. Hvor mange par trenger du?', a:['2','3','4','6'], r:1, f:'Ukjent friksjon: bruk µ = 0,20. 12 t ÷ 5,4 t = 2,2. Rund opp: 3 par. Det oppfyller også kravet om minst to par.' },
        { q:'En grime holder 6,0 tonn framover ved µ = 0,40. Vinkelen sidevegs blir 35°. Lasten veier 10 tonn. Hvor mange grimer trenger du?', a:['2','3','4','5'], r:1, f:'Ved 30–45° sidevegs ganger du med 0,70: 6,0 × 0,70 = 4,2 t per grime. 10 ÷ 4,2 = 2,4. Rund opp: 3 grimer.' },
        { q:'Et L-kjøretøy har frontvegg med BC 5 000 daN (faktor 5). Friksjonen er µ = 0,45, og tabellen for blokkering gir 2,9 tonn framover per 1 000 daN. Lasten veier 13 tonn. Holder frontveggen?', a:['Nei, den holder bare 2,9 tonn','Ja, den holder 2,9 × 5 = 14,5 tonn','Nei, den holder 10 tonn','Det kan ikke regnes ut'], r:1, f:'2,9 t × 5 = 14,5 t. Det er mer enn 13 t, så frontveggen holder lasten framover. Du må fortsatt sikre sidevegs og bakover.' },
        { q:'9 tonn last på trepaller mot plywood (µ = 0,45) er blokkert framover. Du regner ut at 2 overfallsstropper holder mot å gli sidevegs. Hva bør du likevel tenke på?', a:['Ingenting – regnestykket er ferdig','At du også må regne på tipping og bakover, og at EU-retningslinjene anbefaler én surring per 4 tonn mot at lasten «vandrer»','At du må bruke presenning','At du kan droppe blokkeringen'], r:1, f:'Regn ut for alle retninger, både gli og tippe – det høyeste antallet gjelder. Heftet viser også til EU-retningslinjene: én surring per 4 tonn anbefales for at lasten ikke skal bevege seg av risting. 9 ÷ 4 = 2,25, altså 3 surringer.' }
      ]},
      { type:'case', id:'t7-case1', nivaa:3, tittel:'Case: Maskinkassen som ikke er blokkert', intro:'En maskinkasse i stål på 6 tonn står alene på et plywoodplan. Den er 2,2 m høy, 1,0 m bred og 2,0 m lang, med tyngdepunktet på midten. Du bruker overfallssurring med 85° vinkel. Kassen står ikke inntil frontveggen. Ha heftet foran deg.', steg:[
        { q:'Hvilken friksjon bruker du?', valg:[
          { t:'µ = 0,45 (stål mot plywood)', ok:true, f:'Stål mot rustfri stålplate ville gitt bare 0,20.' },
          { t:'µ = 0,20', ok:false, f:'0,20 bruker du bare når du ikke vet friksjonen.' },
          { t:'µ = 0,30', ok:false, f:'Sjekk friksjonstabellen under «Stål mot plater».' }
        ]},
        { q:'Én overfallssurring holder 6,4 t sidevegs og 0,81 t framover ved µ = 0,45. Hvor mange trenger du mot å gli?', valg:[
          { t:'1 sidevegs og 8 framover', ok:true, f:'6 ÷ 6,4 = 0,94 → 1. 6 ÷ 0,81 = 7,4 → 8.' },
          { t:'1 sidevegs og 1 framover', ok:false, f:'Overfallssurring er svak framover. Regn ut 6 ÷ 0,81.' },
          { t:'2 sidevegs og 4 framover', ok:false, f:'Del lastens vekt på tabellverdien og rund opp.' }
        ]},
        { q:'Tipping sidevegs: H/B = 2,2 ÷ 1,0 = 2,2. Én stropp holder 4,5 t (1 rad). Hvor mange trenger du?', valg:[
          { t:'2', ok:true, f:'6 ÷ 4,5 = 1,33 → 2. Framover er H/L = 1,1 → rad 1,2: kassen tipper ikke.' },
          { t:'1', ok:false, f:'1,33 må rundes opp.' },
          { t:'Ingen', ok:false, f:'Ved H/B 2,2 og én rad kan kassen tippe.' }
        ]},
        { q:'Hva blir svaret med bare overfallssurring?', valg:[
          { t:'8 surringer – det høyeste antallet gjelder', ok:true, f:'Det er mange stropper. Finnes det en smartere løsning?' },
          { t:'2 surringer', ok:false, f:'Du må ta det høyeste antallet av alle utregningene.' },
          { t:'11 surringer – summen', ok:false, f:'Tallene skal ikke legges sammen.' }
        ]},
        { q:'Du flytter kassen helt inntil frontveggen. Hvor mange overfallssurringer trenger du nå?', valg:[
          { t:'2 – frontveggen tar kreftene framover, og tipping sidevegs bestemmer', ok:true, f:'6 ÷ 4 = 1,5 → 2 stemmer også med én surring per 4 tonn.' },
          { t:'8 – det endrer ingenting', ok:false, f:'Blokkering framover fjerner behovet for de åtte stroppene.' },
          { t:'0 – blokkering er nok', ok:false, f:'Kassen kan fortsatt gli og tippe sidevegs.' }
        ]}
      ]},
      { type:'case', id:'t7-case2', nivaa:3, tittel:'Case: Grimer på trailer', intro:'Du skal frakte 14 tonn trepaller (sagd tre) på en trailer med riflet aluminiumsgolv. Lasten står ikke inntil frontveggen, så du sikrer framover med grimer.', steg:[
        { q:'Hvilken friksjon gjelder?', valg:[
          { t:'µ = 0,40', ok:true, f:'Sagd tre mot riflet aluminium.' },
          { t:'µ = 0,25', ok:false, f:'0,25 er høvlet treverk mot riflet aluminium.' },
          { t:'µ = 0,15', ok:false, f:'Det er plastpall mot riflet aluminium.' }
        ]},
        { q:'Én grime holder 6,0 t framover ved µ = 0,40. Hvor mange grimer trenger du?', valg:[
          { t:'3', ok:true, f:'14 ÷ 6,0 = 2,33 → rund opp til 3.' },
          { t:'2', ok:false, f:'2 × 6,0 = 12 t er mindre enn 14 t.' },
          { t:'14', ok:false, f:'Del lastens vekt på det én grime holder.' }
        ]},
        { q:'Grimen får 20° vinkel sidevegs. Hva holder én grime nå?', valg:[
          { t:'5,1 t (6,0 × 0,85)', ok:true, f:'14 ÷ 5,1 = 2,75 → fortsatt 3 grimer.' },
          { t:'4,2 t (6,0 × 0,70)', ok:false, f:'× 0,70 gjelder 30–45°.' },
          { t:'3,0 t (halvparten)', ok:false, f:'Halvering gjelder overfallssurring med 30–75° vinkel.' }
        ]},
        { q:'Du bruker grimer med to parter per side. Hvor mange trenger du da (rett grime, 6,0 t)?', valg:[
          { t:'2', ok:true, f:'Hver grime holder 12 t. 14 ÷ 12 = 1,17 → 2.' },
          { t:'1', ok:false, f:'12 t er mindre enn 14 t.' },
          { t:'3', ok:false, f:'Med dobbel verdi holder det med 2.' }
        ]}
      ]},
      { type:'case', id:'t7-case3', nivaa:3, tittel:'Case: Sterkere stropper enn surrefestene', intro:'Du skal sikre en seksjon med stålprofiler på 16 tonn sidevegs med loopsurring. Friksjonen er µ = 0,30. Stroppene har LC 2 500 daN og S_TF 600 daN. Surrefestene på bilen tåler 2 000 daN.', steg:[
        { q:'Hvilken omregningsfaktor bruker du for loopsurring?', valg:[
          { t:'1,25 – surrefestet (2 000 ÷ 1 600) begrenser', ok:true, f:'Du kan aldri regne med mer enn det svakeste leddet.' },
          { t:'1,56 – stroppens LC (2 500 ÷ 1 600)', ok:false, f:'Surrefestet tåler bare 2 000 daN.' },
          { t:'1,5 – forspenningen (600 ÷ 400)', ok:false, f:'Forspenningen brukes for overfallssurring mot å gli.' }
        ]},
        { q:'Ett loopsurringspar holder 7,3 t ved µ = 0,30. Hva holder ditt par?', valg:[
          { t:'Omtrent 9,1 t (7,3 × 1,25)', ok:true, f:'Bedre utstyr gir mer, men bare opp til surrefestets grense.' },
          { t:'Omtrent 11,4 t (7,3 × 1,56)', ok:false, f:'Bruk faktoren 1,25.' },
          { t:'7,3 t', ok:false, f:'Utstyret er bedre enn tabellstroppen, så du kan bruke omregningsfaktoren.' }
        ]},
        { q:'Hvor mange loopsurringspar trenger du?', valg:[
          { t:'2 par', ok:true, f:'16 ÷ 9,1 = 1,75 → 2. Det stemmer også med kravet om minst to par.' },
          { t:'1 par', ok:false, f:'9,1 t er mindre enn 16 t – og du trenger uansett minst to par.' },
          { t:'3 par', ok:false, f:'To par holder 18,2 t.' }
        ]},
        { q:'Du vil heller bruke overfallssurring mot å gli. Hvilken omregningsfaktor gjelder da?', valg:[
          { t:'1,5 (600 ÷ 400)', ok:true, f:'Mot glidning er det forspenningen S_TF som teller.' },
          { t:'1,25 (2 000 ÷ 1 600)', ok:false, f:'1,25 gjelder LC-baserte metoder her.' },
          { t:'1,56 (2 500 ÷ 1 600)', ok:false, f:'LC brukes ikke for overfallssurring mot å gli.' }
        ]}
      ]},
      { type:'case', id:'t7-case4', nivaa:3, tittel:'Case: Last i to lag', intro:'En seksjon med paller i to lag og én rad veier 4 tonn. Øvre lag veier 2 tonn. Nedre lag står på plywood (µ = 0,45). Mellom lagene er det trepall mot krympefilm (µ = 0,30). Seksjonen er 2,4 m høy og 1,0 m bred. Du bruker overfallssurring med 85° vinkel, og lasten er ikke blokkert sidevegs.', steg:[
        { q:'Steg 1: Hele seksjonen mot å gli sidevegs. Én stropp holder 6,4 t ved µ = 0,45. Hvor mange?', valg:[
          { t:'1', ok:true, f:'4 ÷ 6,4 = 0,63 → 1.' },
          { t:'2', ok:false, f:'4 ÷ 6,4 er mindre enn 1.' },
          { t:'0', ok:false, f:'Du runder alltid opp – minst 1.' }
        ]},
        { q:'Steg 2: Øvre lag mot å gli. Én stropp holder 1,1 t ved µ = 0,30. Hvor mange?', valg:[
          { t:'2', ok:true, f:'2 ÷ 1,1 = 1,82 → 2. Det er friksjonen mellom lagene som teller for øvre lag.' },
          { t:'1', ok:false, f:'1,1 t er mindre enn 2 t.' },
          { t:'4', ok:false, f:'Her regner du bare øvre lag: 2 tonn.' }
        ]},
        { q:'Steg 3: Hele seksjonen mot å tippe. H/B = 2,4, 1 rad: én stropp holder 3,3 t. Hvor mange?', valg:[
          { t:'2', ok:true, f:'4 ÷ 3,3 = 1,21 → 2. Høy last gir ofte flere surringer mot tipping.' },
          { t:'1', ok:false, f:'3,3 t er mindre enn 4 t.' },
          { t:'Ingen', ok:false, f:'Ved H/B 2,4 kan seksjonen tippe.' }
        ]},
        { q:'Steg 4: Hvor mange overfallssurringer bruker du per seksjon?', valg:[
          { t:'2 – det høyeste av de tre utregningene', ok:true, f:'1, 2 og 2 → 2.' },
          { t:'5 – summen', ok:false, f:'Tallene legges ikke sammen.' },
          { t:'1 – det laveste', ok:false, f:'Det høyeste antallet gjelder.' }
        ]}
      ]},
      { type:'case', id:'t7-case5', nivaa:3, tittel:'Case: Glatte plastpaller', intro:'Du skal frakte 4 tonn varer på plastpaller på et lasteplan av riflet aluminium. Pallene står ikke inntil frontveggen. Du har overfallssurringer og noen friksjonsmatter av gummi i bilen.', steg:[
        { q:'Ved µ = 0,15 holder én overfallssurring 0,31 t sidevegs. Hvor mange trenger du sidevegs?', valg:[
          { t:'13', ok:true, f:'4 ÷ 0,31 = 12,9 → 13. Framover blir det enda verre: 4 ÷ 0,15 = 27.' },
          { t:'2', ok:false, f:'Del lastens vekt på 0,31.' },
          { t:'4', ok:false, f:'Hver stropp holder bare 0,31 t.' }
        ]},
        { q:'Hva er det smarteste tiltaket?', valg:[
          { t:'Legge friksjonsmatter under pallene (µ = 0,60)', ok:true, f:'Med gummimatter glir lasten ikke sidevegs og bakover etter tabellen.' },
          { t:'Bruke 27 stropper', ok:false, f:'Det finnes ikke så mange surrefester – og det tar altfor lang tid.' },
          { t:'Kjøre ekstra forsiktig', ok:false, f:'Lasten må være sikret etter kravene uansett.' }
        ]},
        { q:'Med matter (µ = 0,60) holder én overfallssurring 1,9 t framover. Hvor mange trenger du framover?', valg:[
          { t:'2', ok:false, f:'2 × 1,9 = 3,8 t er mindre enn 4 t.' },
          { t:'3', ok:true, f:'4 ÷ 1,9 = 2,1 → 3. Alternativt: flytt pallene inntil frontveggen. Da holder det med 1 per 4 tonn.' },
          { t:'1', ok:false, f:'1,9 t er mindre enn 4 t.' }
        ]}
            ]},
      { type:'case', id:'t7-case6', nivaa:2, tittel:'Case: Les merkelappen', intro:'Merkelappen på stroppen viser: LC 1 700 daN, S_HF 50 daN, S_TF 400 daN. Under «Lokale regler» står det 4 000 kg for Norge og Sverige. Heftet regner med LC 1 600 daN og S_TF 400 daN.', steg:[
        { q:'Hva er stroppens sikringskapasitet (LC)?', valg:[
          { t:'1 700 daN', ok:true, f:'LC er det du regner med.' },
          { t:'4 000 kg', ok:false, f:'Det er bruddstyrken. Den må ikke forveksles med LC.' },
          { t:'400 daN', ok:false, f:'Det er forspenningen S_TF.' }
        ]},
        { q:'Hvilken omregningsfaktor gjelder for direktesurring?', valg:[
          { t:'Omtrent 1,06 (1 700 ÷ 1 600)', ok:true, f:'Direktesurring, loopsurring og grime regnes om med LC.' },
          { t:'1,0 (400 ÷ 400)', ok:false, f:'Forspenningen brukes for overfallssurring mot å gli.' },
          { t:'2,5 (4 000 ÷ 1 600)', ok:false, f:'4 000 kg er bruddstyrken, ikke LC.' }
        ]},
        { q:'Hvilken omregningsfaktor gjelder for overfallssurring mot å gli?', valg:[
          { t:'1,0 (400 ÷ 400)', ok:true, f:'Stroppen er like god som tabellstroppen mot glidning.' },
          { t:'Omtrent 1,06 (1 700 ÷ 1 600)', ok:false, f:'Mot glidning er det forspenningen S_TF som teller.' },
          { t:'0,125 (50 ÷ 400)', ok:false, f:'50 daN er håndkraften S_HF.' }
        ]}
      ]},
      { type:'case', id:'t7-case7', nivaa:3, tittel:'Case: Velg og begrunn opplegget', intro:'Du skal frakte 8 tonn kartonger på trepaller (sagd tre) på plywood. Lasten fyller hele planet og står inntil frontveggen og sideveggene. Én overfallssurring holder bare 0,81 t framover ved µ = 0,45.', steg:[
        { q:'Hvilket opplegg er best?', valg:[
          { t:'Blokkering mot frontvegg og sider, pluss overfallssurringer mot risting', ok:true, f:'Blokkeringen tar de store kreftene. Surringene holder lasten nede.' },
          { t:'10 overfallssurringer uten å bruke blokkeringen', ok:false, f:'8 ÷ 0,81 = 9,9 → 10 stropper. Det er unødvendig mye arbeid når lasten allerede er blokkert.' },
          { t:'Ingen sikring – lasten er tung nok', ok:false, f:'Tung last glir like lett som lett last. Den trenger bare større kraft for å stoppe.' }
        ]},
        { q:'Lasten verken glir eller tipper etter tabellene. Hvor mange surringer anbefaler heftet mot risting?', valg:[
          { t:'2', ok:true, f:'Én per 4 tonn: 8 ÷ 4 = 2.' },
          { t:'0', ok:false, f:'Det er lov, men risting kan få lasten til å vandre. Heftet anbefaler én per 4 tonn.' },
          { t:'8', ok:false, f:'Anbefalingen er én per 4 tonn, ikke én per tonn.' }
        ]},
        { q:'Hvordan begrunner du valget overfor sjåføren?', valg:[
          { t:'Blokkering er heftets førstevalg, sparer stropper og tid – og surringene sikrer mot risting', ok:true, f:'En god begrunnelse viser til regelverket og forklarer hvorfor metoden passer lasten.' },
          { t:'Sånn har vi alltid gjort det', ok:false, f:'Vane er ingen faglig begrunnelse.' },
          { t:'Det ser stødig ut', ok:false, f:'Magefølelse er ikke nok. Regn det ut eller slå det opp.' }
        ]}
      ]}
    ]
  }
  ,
  {
    id: 't8', lok: 'ØB-01', ovelsesbank: true, tittel: 'Øvelsesbank: lastsikringsheftet',
    kort: '110 oppgaver til NLF-heftet «Lastsikring ved vegtransport» – fra å bli kjent med heftet til ekspertnivå. Jobb med dem gjennom hele skoleåret.',
    bok: 'Læreboka 5.3 og 5.7 (s. 122–148)',
    mal: ['finne fram i lastsikringsheftet og lese av riktig tabellverdi','regne ut hvor mange surringer som trengs, og korrigere for vinkel og utstyr','finne feil i andres lastsikring og begrunne en bedre løsning'],
    punkter: [
      'Ha <b>lastsikringsheftet</b> åpent. Hver oppgave sier hvilken side svaret står på.',
      'Banken har <b>fire deler</b>, fra «bli kjent med heftet» til ekspert. Start i Del 1, men hopp gjerne dit du trenger å øve.',
      'Skriv tall med komma eller punktum, for eksempel 2,4 – bare tallet, uten benevning.',
      '<b>Antall stropper rundes alltid opp.</b> 2,1 stropper betyr 3 stropper.',
      'Står du fast, trykk <b>Hint</b>. Etter to feil kan du se riktig svar.'
    ],
    ekstra: `<h3 style="font-size:22px;margin-top:0">Det du trenger</h3>
      <ul class="reslist">
        <li><span class="tag ndla">NDLA</span><span><a href="${NDLA_R + N.brosjyre[1]}" target="_blank" rel="noopener">Lastsikring ved vegtransport – lastsikringsheftet (NLF)</a><br><span class="small muted">Åpne PDF-en fra NDLA-siden, eller bruk papireksemplaret i klassen.</span></span></li>
        <li><span class="tag">Formler</span><span><a href="dokumenter/formelark-lastsikring.html" target="_blank" rel="noopener">Formelark – lastsikring med heftet</a><br><span class="small muted">Alle formlene, regnerekkefølgen steg for steg og eksempler. Kan skrives ut.</span></span></li>
        <li><span class="tag">PDF</span><span><a href="dokumenter/Sikring_av_last_hjelpedokument.pdf" target="_blank" rel="noopener">Sikring av last – hjelpedokument (sikringsplan)</a><br><span class="small muted">Bruk det som kladd når du regner.</span></span></li>
      </ul>`,
    ndla: [N.brosjyre, N.friksjon, N.krefter],
    aktiviteter: [
      {"type":"bank","id":"t8-del1","nivaa":1,"tittel":"Del 1 – Bli kjent med heftet","intro":"Bla i heftet og finn svarene. Her øver du på å finne fram – ikke på å regne.","oppg":[{"k":"mc","q":"Hvem har gitt ut heftet?","s":"forsiden","tema":"Bli kjent","f":"Heftet er en NLF-standard. NLF er Norges Lastebileier-Forbund (lastebil.no).","h":"Se på logoen og nettadressen på forsiden.","o":["Statens vegvesen","NLF – Norges Lastebileier-Forbund","Arbeidstilsynet","Trafikksikkerhetsforeningen"],"r":1},{"k":"mc","q":"Hvilken europeisk standard bygger heftet på?","s":"forsiden","tema":"Bli kjent","f":"Heftet følger EN 12195-1:2010. Den standarden handler om beregning av lastsikring.","h":"Står under tittelen på forsiden.","o":["EN 12195-1:2010","ISO 9001","EN 1090","EN 13414"],"r":0},{"k":"num","q":"Hvilket år er denne utgaven av heftet fra?","s":"forsiden","tema":"Bli kjent","f":"Utgaven er fra 2021.","h":"Se på forsiden.","ans":2021},{"k":"mc","q":"Hvilken norsk forskrift gjelder for lastsikring ifølge heftet?","s":"2","tema":"Bli kjent","f":"Forskrift om bruk av kjøretøy § 3-2 og § 3-3 er den norske forskriften for lastsikring.","h":"Første setning på side 2.","o":["Forskrift om bruk av kjøretøy § 3-2 og § 3-3","Kjøre- og hviletidsforskriften","Vegtrafikkloven § 1","Forskrift om utførelse av arbeid kap. 10"],"r":0},{"k":"mc","q":"Heftet viser til «EU BPG» flere steder. Hva er det?","s":"2","tema":"Bli kjent","f":"EU BPG står for EU Best Practice Guidelines, altså EUs retningslinjer for god praksis ved lastsikring på vei.","h":"Side 2: «Noen prinsipper fra EU …»","o":["EUs retningslinjer for beste praksis for lastsikring på vei","En europeisk pall-standard","Et EU-krav til bremser","En app for lastberegning"],"r":0},{"k":"mc","q":"Hva betyr det når det står «glir ikke» eller «tipper ikke» i en tabell?","s":"2","tema":"Bli kjent","f":"«Glir ikke» og «tipper ikke» betyr at det ikke er noen risiko for at kolliet glir eller tipper i den retningen.","h":"Les nederst på side 2.","o":["Det er ingen risiko for at kolliet glir eller tipper i den retningen","Lasten er ikke lov å kjøre","Du må bruke minst én stropp","Tabellen mangler en verdi"],"r":0},{"k":"mc","q":"Hvor mange siffer er verdiene i tabellene avrundet til?","s":"2","tema":"Bli kjent","f":"Alle verdier i tabellene er avrundet til maksimalt to siffer.","h":"Side 2.","o":["Maksimalt to siffer","Maksimalt ett siffer","Nøyaktig tre desimaler","De er ikke avrundet"],"r":0},{"k":"mc","q":"På hvilke sider finner du friksjonstabellen?","s":"10–11","tema":"Bli kjent","f":"Friksjon står på side 10 og 11.","h":"Bla til du finner overskriften «Friksjon».","o":["Side 4","Side 10–11","Side 17","Side 25"],"r":1},{"k":"mc","q":"Hvilken side forklarer merkingen på fiberstropper?","s":"25","tema":"Bli kjent","f":"Side 25 forklarer merkingen, og side 24 viser et bilde av en merkelapp.","h":"Se etter «Merking av fiberstropper (EN 12195-2)».","o":["Side 7","Side 12","Side 20","Side 25"],"r":3},{"k":"mc","q":"Hvilke metoder kan brukes for å sikre gods ifølge side 4?","s":"4","tema":"Bli kjent","f":"Gods skal sikres ved låsing, blokkering, direkte surring eller overfallssurring, eller ved en kombinasjon av disse.","h":"Les nederst på side 4.","o":["Låsing, blokkering, direkte surring, overfallssurring eller en kombinasjon av disse","Tau, presenning og nett","Bare stropper","Bare friksjonsmatter"],"r":0},{"k":"mc","q":"Hvilken metode er den beste for lastsikring når det er mulig å bruke den?","s":"6","tema":"Blokkering","f":"Blokkering er det beste alternativet. Lasten plasseres mot framvegg, karmer, støtter eller annen last slik at den ikke kan flytte seg.","h":"Overskriften på side 6.","o":["Overfallssurring","Blokkering (stengning)","Friksjonsmatte alene","Loopsurring"],"r":1},{"k":"mc","q":"Hvilke verdier for stroppene er tabellene i heftet beregnet ut fra?","s":"3","tema":"Utstyr og merking","f":"Tabellene forutsetter stropper med sikringskapasitet LC 1600 daN og forspenning Stf 400 daN.","h":"Side 3, «Sikringsutstyr».","o":["LC 1600 daN og Stf 400 daN","LC 4000 daN og Stf 1000 daN","LC 2000 daN og Stf 50 daN","LC 1000 daN og Stf 400 daN"],"r":0},{"k":"num","q":"Hvor stor kapasitet har surrefestene som heftet regner med?","s":"3","tema":"Utstyr og merking","f":"Heftet regner med surrefester med kapasitet 2000 daN (ca. 2000 kg).","h":"Side 3, «Surrefestene».","ans":2000,"u":"daN"},{"k":"num","q":"Hvor stor håndkraft (Shf) regner heftet med at du bruker når du strammer stroppen?","s":"3","tema":"Utstyr og merking","f":"Heftet regner med en håndkraft på 50 kg.","h":"Side 3, «Håndkraft».","ans":50,"u":"kg"},{"k":"mc","q":"Hva må være oppfylt for stroppene under hele transporten?","s":"3","tema":"Utstyr og merking","f":"Stroppene må være stramme under hele transporten. Etterstram underveis ved behov.","h":"Siste linje på side 3.","o":["De må være stramme","De må byttes hver dag","De må være nye","De kan henge litt løst"],"r":0},{"k":"num","q":"Figuren på side 6 viser et lass. Hvor mange lasterader har lasset?","s":"6","tema":"Bli kjent","f":"Figuren viser 2 lasterader og 6 lasteseksjoner.","h":"Les teksten ved figuren.","ans":2},{"k":"mc","q":"Hva er en lasteseksjon?","s":"6","tema":"Bli kjent","f":"En lasteseksjon er en «skive» av lasset på tvers av planet. Lasteradene går på langs. Ofte sikres hver seksjon for seg.","h":"Se figuren på side 6 med 6 lasteseksjoner og 2 lasterader.","o":["En gruppe kolli som står ved siden av hverandre på tvers av planet og sikres sammen","Hele lasteplanet","Én enkelt stropp","Avstanden mellom to surrefester"],"r":0},{"k":"mc","q":"Hva står H, B og L for i tipptabellene?","s":"12","tema":"Tipping","f":"H er høyde, B er bredde og L er lengde. Du bruker dem til å regne ut H/B og H/L.","h":"Side 12.","o":["Høyde, bredde og lengde","Hjul, bremse og last","Halvdel, bunn og lengde","Høyre, bak og langs"],"r":0},{"k":"mc","q":"Hvilke to apper for lastsikring nevner heftet?","s":"27","tema":"Bli kjent","f":"TYA Lastsikring og ReadyLash fra MariTerm AB.","h":"Side 27, «Mer informasjon om lastsikring».","o":["TYA Lastsikring og MariTerm ReadyLash","Vegvesen-appen og Yr","Truckappen og Lastpro","Google Maps og Waze"],"r":0},{"k":"mc","q":"Hva viser figuren på baksiden av heftet?","s":"bakside","tema":"Overfallssurring","f":"Baksiden viser vinklene for overfallssurring: 75–90° gir tabellverdiene, 30–75° gir halv verdi, og under 30° skal du velge en annen metode.","h":"Snu heftet.","o":["Vinkler for overfallssurring","Riktig dekktrykk","Kart over vektstasjoner","Hvordan du knyter en knute"],"r":0},{"k":"open","q":"Bla gjennom heftet og lag din egen innholdsfortegnelse med minst 10 temaer og sidetall. Hvilket tema tror du blir vanskeligst? Hvorfor?","s":"hele heftet","tema":"Bli kjent","f":"Eksempel: Forskrift og forutsetninger (2–3) · Krefter lasten skal tåle (4) · Kantprofiler (5) · Blokkering (6–7) · Hvordan velge metode (8) · Gods uten stropper (9) · Friksjon (10–11) · Tipping, H/B og H/L (12–13) · Overfallssurring (14–15) · Loopsurring (16–17) · Grimesurring (18–19) · Direktesurring (20–21) · Omregningsfaktorer (22–23) · Merking av stropper (24–25) · Last i flere lag (26) · Apper og dokumenter (27)."}]},
      {"type":"bank","id":"t8-del2","nivaa":1,"tittel":"Del 2 – Les tabellene","intro":"Finn riktig tabell og les av verdien. Se etter riktig kolonne (sideveis, fremover, bakover) og riktig rad (μ, H/B eller H/L).","oppg":[{"k":"num","q":"Hvor mange prosent av lastens vekt skal lastsikringen tåle fremover?","s":"4","tema":"Krefter","f":"80 % fremover (vekt × 0,8).","h":"Side 4.","ans":80,"u":"%"},{"k":"num","q":"Hvor mange prosent av lastens vekt skal lastsikringen tåle til sidene?","s":"4","tema":"Krefter","f":"50 % til sidene (vekt × 0,5).","h":"Side 4.","ans":50,"u":"%"},{"k":"num","q":"Hvor mange prosent av lastens vekt skal lastsikringen tåle bakover?","s":"4","tema":"Krefter","f":"50 % bakover (vekt × 0,5).","h":"Side 4.","ans":50,"u":"%"},{"k":"num","q":"Lasten veier 10 tonn. Hvor mange tonn skal sikringen tåle fremover?","s":"4","tema":"Krefter","f":"10 × 0,8 = 8 tonn.","h":"Vekt × 0,8","ans":8,"tol":0.01,"u":"tonn"},{"k":"num","q":"Lasten veier 7 tonn. Hvor mange tonn skal sikringen tåle sideveis?","s":"4","tema":"Krefter","f":"7 × 0,5 = 3,5 tonn.","h":"Vekt × 0,5","ans":3.5,"tol":0.01,"u":"tonn"},{"k":"mc","q":"Hvorfor må sikringen tåle mer fremover enn bakover?","s":"4","tema":"Krefter","f":"Ved nødbrems blir kraften fremover størst. Derfor skal sikringen tåle 0,8 × vekten fremover og 0,5 × vekten bakover og til sidene.","h":"Tenk på hva som skjer med lasten når du bråbremser.","o":["Ved kraftig nedbremsing presses lasten fremover med større kraft enn ved akselerasjon","Fordi lasten alltid står lenger bak","Fordi bakkarmen er sterkere","Det er ingen forskjell"],"r":0},{"k":"mc","q":"Hva er friksjon?","s":"10","tema":"Friksjon","f":"Friksjon er motstanden mot bevegelse mellom godset og underlaget. Høy friksjon gir mindre fare for glidning.","h":"Første setning på side 10.","o":["Motstanden mot bevegelse mellom godset og underlaget","Hvor mye stroppen strekker seg","Vekten av godset","Kraften i strammeren"],"r":0},{"k":"num","q":"Hva er friksjonen (μ) for saget tre/trepall mot plywood?","s":"10","tema":"Friksjon","f":"μ = 0,45","h":"Tabellen «Saget tre/trepall».","ans":0.45,"tol":0.001},{"k":"num","q":"Hva er friksjonen (μ) for plastpall mot riflet aluminium?","s":"11","tema":"Friksjon","f":"μ = 0,15. Det er svært glatt.","h":"Tabellen «Plastpaller».","ans":0.15,"tol":0.001},{"k":"num","q":"Hva er friksjonen (μ) for stål mot rustfri stålplate?","s":"11","tema":"Friksjon","f":"μ = 0,20","h":"Tabellen «Stål mot plater».","ans":0.2,"tol":0.001},{"k":"num","q":"Hvilken friksjon (μ) gir et friksjonsmellomlegg av gummi?","s":"11","tema":"Friksjon","f":"Gummi gir μ = 0,60.","h":"«Friksjonsmellomlegg».","ans":0.6,"tol":0.001},{"k":"num","q":"Du vet ikke hvilken friksjon du har. Hvilken μ skal du bruke?","s":"10","tema":"Friksjon","f":"Er du usikker på friksjonen, skal du bruke μ = 0,2.","h":"Side 10, nederst i teksten.","ans":0.2,"tol":0.001},{"k":"mc","q":"Hvilken kombinasjon har lavest friksjon?","s":"10–11","tema":"Friksjon","f":"Plastpall mot rustfri stålplate har μ = 0,15. Det er lavest av alternativene.","h":"Sammenlign verdiene i tabellen.","o":["Plastpall mot rustfri stålplate","Saget trepall mot plywood","Stål mot plywood","Slett betong mot tre"],"r":0},{"k":"mc","q":"Friksjonsverdiene i tabellen gjelder bare når …","s":"10","tema":"Friksjon","f":"Flatene må være rene og frie for frost, is og snø. Vær også spesielt oppmerksom på oljete flater.","h":"Side 10.","o":["flatene er rene og frie for frost, is og snø","lasten veier under 5 tonn","stroppene er nye","det er sommer"],"r":0},{"k":"mc","q":"Hvilket underlag gir høyest friksjon mot tre?","s":"11","tema":"Friksjon","f":"Grov betongoverflate mot tre har μ = 0,7.","h":"Se avsnittet «Betong».","o":["Grov betongoverflate","Slett betongoverflate","Plastpall","Høvlet treverk"],"r":0},{"k":"num","q":"Blokkering: Hvor mange tonn gods kan sikres sideveis mot en anordning med BC 1000 daN når μ = 0,30?","s":"7","tema":"Blokkering","f":"5,1 tonn.","h":"Tabellen på side 7. Finn μ 0,30 i kolonnen «Sideveis».","ans":5.1,"tol":0.01,"u":"tonn"},{"k":"num","q":"Hvilken blokkeringskapasitet (BC) har framveggen på et L-kjøretøy?","s":"7","tema":"Blokkering","f":"Framveggen på et L-kjøretøy har BC 5000 daN (faktor 5).","h":"Side 7, «Blokkeringskapasiteter».","ans":5000,"u":"daN"},{"k":"num","q":"Hvilken blokkeringskapasitet (BC) har bakkarmen på et L-kjøretøy?","s":"7","tema":"Blokkering","f":"Bakkarmen har BC 3500 daN (faktor 3,5).","h":"Side 7.","ans":3500,"u":"daN"},{"k":"num","q":"Overfallssurring med vinkel 75–90°, μ = 0,40. Hvor mange tonn sikrer én stropp mot å gli sideveis?","s":"14","tema":"Overfallssurring","f":"2,9 tonn per stropp.","h":"Tabellen «Overfallssurring … GLI», side 14.","ans":2.9,"tol":0.01,"u":"tonn"},{"k":"num","q":"Samme situasjon (overfall, μ = 0,40). Hvor mange tonn sikrer én stropp mot å gli fremover?","s":"14","tema":"Overfallssurring","f":"0,63 tonn. Overfallssurring sikrer lite fremover. Derfor bør lasten heller blokkeres fremover.","h":"Samme tabell, kolonnen «Fremover».","ans":0.63,"tol":0.005,"u":"tonn"},{"k":"mc","q":"Vinkelen mellom overfallsstroppen og lasteplanet er 50°. Hva gjør du?","s":"14","tema":"Overfallssurring","f":"Er vinkelen mellom 30° og 75°, halverer du tabellverdiene.","h":"Side 14 og baksiden.","o":["Halverer verdiene i tabellen (eller dobler antall stropper)","Bruker tabellen som den er","Velger en annen metode","Ganger med 0,85"],"r":0},{"k":"mc","q":"Vinkelen mellom overfallsstroppen og lasteplanet er 20°. Hva gjør du?","s":"14","tema":"Overfallssurring","f":"Er vinkelen under 30°, skal du velge en annen metode. Da har stroppen for liten nedoverrettet kraft.","h":"Side 14.","o":["Halverer tabellverdiene","Bruker tabellen som den er","Velger en annen sikringsmetode","Dobler tabellverdiene"],"r":2},{"k":"num","q":"Hvor mange loopsurringspar skal lasten minst sikres med?","s":"16","tema":"Loopsurring","f":"Lasten skal ALLTID sikres med to loopsurringspar. En loopsurring består av to stropper.","h":"Side 16, store bokstaver.","ans":2},{"k":"num","q":"Hvor mange tonn sikrer ett loopsurringspar mot å gli sideveis når μ = 0,25?","s":"17","tema":"Loopsurring","f":"6,2 tonn.","h":"Tabellen øverst på side 17.","ans":6.2,"tol":0.01,"u":"tonn"},{"k":"num","q":"Hvor mange grader kan vinkelen mellom grimestroppen og lasteplanet høyst være?","s":"18","tema":"Grimesurring","f":"Høyst 45°.","h":"Side 18.","ans":45,"u":"grader"},{"k":"num","q":"Hvor mange tonn sikrer én grimesurring mot å gli fremover når μ = 0,30?","s":"19","tema":"Grimesurring","f":"4,9 tonn.","h":"Side 19.","ans":4.9,"tol":0.01,"u":"tonn"},{"k":"mc","q":"Hvilken vinkel skal direktesurringen ha på langs, på tvers og i høyden?","s":"20","tema":"Direktesurring","f":"Mellom 30° og 60°. Da hindrer surringen både tipping og glidning på langs og på tvers.","h":"Side 20.","o":["Mellom 30° og 60°","Mellom 75° og 90°","Under 30°","Nøyaktig 45°"],"r":0},{"k":"num","q":"Hvor mange tonn sikrer én direktesurring mot å gli fremover når μ = 0,30?","s":"21","tema":"Direktesurring","f":"1,3 tonn.","h":"Tabellen «Direktesurring … GLI».","ans":1.3,"tol":0.01,"u":"tonn"},{"k":"num","q":"Se på merkelappen på side 24. Hva er stroppens LC?","s":"24","tema":"Utstyr og merking","f":"LC 1700 daN.","h":"LC = Lashing Capacity.","ans":1700,"u":"daN"},{"k":"mc","q":"Hvilket tall på merkelappen må du IKKE forveksle med LC?","s":"24–25","tema":"Utstyr og merking","f":"I Norge står ofte bruddstyrken (4000 kg) på stroppen. Den er ikke det samme som sikringskapasiteten LC. Bruker du bruddstyrken, regner du med altfor høy kapasitet.","h":"Les NB-avsnittet på side 25.","o":["4000 (bruddstyrke, NO/SE)","1700","400","60"],"r":0},{"k":"mc","q":"Hva betyr STF på merkelappen?","s":"25","tema":"Utstyr og merking","f":"STF er spennkraften i stroppen når du strammer med den oppgitte håndkraften SHF.","h":"Side 25.","o":["Spennkraften (forspenningen) du oppnår når du bruker den oppgitte håndkraften SHF","Bruddstyrken","Stroppens lengde","Maks håndkraft"],"r":0},{"k":"num","q":"Merkelappen på side 24 oppgir en annen håndkraft (SHF) enn heftet regner med. Hvor mange kg står det på lappen?","s":"24","tema":"Utstyr og merking","f":"SHF 60 kg. Heftet regner med 50 kg (side 3).","h":"Se etter S HF.","ans":60,"u":"kg"},{"k":"mc","q":"Hvilke opplysninger på merkelappen er IKKE krav i Norge?","s":"25","tema":"Utstyr og merking","f":"Lengde (LGL) og elongation er ikke krav i Norge.","h":"Side 25: «Ikke krav i Norge».","o":["Lengde (LGL) og forlengelse (elongation)","LC","STF","Materialtype"],"r":0},{"k":"num","q":"Et rullende kolli har radius 45 cm. Hvor høy må klossen minst være?","s":"3","tema":"Grunnlag","f":"45 / 3 = 15 cm.","h":"Minst 1/3 av radien.","ans":15,"tol":0.01,"u":"cm"},{"k":"mc","q":"Hva kan kantprofiler lages av ifølge heftet?","s":"5","tema":"Grunnlag","f":"Treplanker på 20 × 100 mm eller annet materiale med tilsvarende styrke.","h":"Side 5.","o":["Treplanker på 20 × 100 mm eller annet materiale med tilsvarende styrke","Papp","Plastfolie","Tau"],"r":0},{"k":"mc","q":"Hvorfor bruker man kantprofiler?","s":"5","tema":"Grunnlag","f":"Kantprofilen fordeler kraften fra stroppen over flere seksjoner. Da trenger du ikke én stropp per seksjon. Heftet krever likevel minst én stropp i hver ende og en stropp på annenhver seksjon.","h":"Side 5.","o":["For å fordele effekten av én stropp over flere seksjoner, slik at du trenger færre stropper","For at lasten skal se penere ut","For å øke friksjonen mot planet","For å slippe å stramme stroppene"],"r":0},{"k":"num","q":"EU BPG anbefaler én surring per hvor mange tonn gods for å hindre at lasten «vandrer» under kjøring?","s":"9","tema":"Grunnlag","f":"Én surring per 4 tonn gods. Lasten kan bevege seg på grunn av risting selv om tabellene sier at den ikke glir eller tipper.","h":"Side 9.","ans":4,"u":"tonn"},{"k":"mc","q":"Du har regnet ut antall stropper for glidning og tipping i alle retninger med samme metode. Hvilket tall bruker du?","s":"8","tema":"Grunnlag","f":"Du bruker det høyeste antallet.","h":"Siste punkt på side 8.","o":["Det høyeste antallet","Gjennomsnittet","Det laveste antallet","Summen av alle"],"r":0},{"k":"mc","q":"Hva forteller H/B om et kolli?","s":"12","tema":"Tipping","f":"Jo høyere H/B, desto høyere og smalere er kolliet, og desto lettere tipper det sideveis.","h":"Høyden delt på bredden.","o":["Hvor lett det tipper sideveis. Høy og smal last har høy H/B og tipper lettere","Hvor tungt kolliet er","Hvor glatt underlaget er","Hvor mange stropper du har"],"r":0}]},
      {"type":"bank","id":"t8-del3","nivaa":2,"tittel":"Del 3 – Regn ut sikringen","intro":"Regn ut antall stropper og korriger for vinkel, blokkeringskapasitet og utstyr. Antall stropper rundes alltid opp.","oppg":[{"k":"num","q":"Et lass veier 24 tonn. Hvor mange tonn skal sikringen tåle fremover?","s":"4","tema":"Krefter","f":"24 × 0,8 = 19,2 tonn.","h":"24 × 0,8","ans":19.2,"tol":0.01,"u":"tonn"},{"k":"num","q":"Et kolli er 1,6 m høyt og 1,2 m bredt og står i én rad. Regn ut H/B (to desimaler).","s":"12","tema":"Tipping","f":"1,6 / 1,2 = 1,33","h":"H delt på B.","ans":1.33,"tol":0.01},{"k":"mc","q":"Du har regnet ut H/B = 1,33. Hvilken rad i tipptabellen bruker du?","s":"15","tema":"Tipping","f":"Du runder opp til nærmeste høyere tabellverdi, altså 1,4. Høyere H/B gir lavere kapasitet per stropp, så det er det sikreste valget.","h":"Hvilken rad gir den sikreste verdien?","o":["1,4 (runder opp)","1,2 (runder ned)","1,3","1,0"],"r":0},{"k":"num","q":"Kolli: H = 2,0 m, B = 0,8 m, én rad, overfallssurring 75–90°. Hvor mange tonn sikrer én stropp mot å tippe sideveis?","s":"15","tema":"Tipping","f":"H/B = 2,0 / 0,8 = 2,5. Du runder opp til 2,6, og tabellen gir 2,4 tonn per stropp.","h":"H/B = 2,5. Rund opp til 2,6. Les av i kolonnen «1 rad».","ans":2.4,"tol":0.01,"u":"tonn"},{"k":"num","q":"Samme kolli (H/B 2,5, én rad) veier 6 tonn. Hvor mange overfallsstropper trengs mot sideveis tipping?","s":"15","tema":"Tipping","f":"6 / 2,4 = 2,5, som rundes opp til 3 stropper.","h":"6 / 2,4 og rund opp.","ans":3,"u":"stropper"},{"k":"num","q":"En lasteseksjon med 2 rader er 1,8 m høy og 1,6 m bred. Hvor mange tonn sikrer én overfallsstropp mot å tippe sideveis?","s":"15","tema":"Tipping","f":"H/B = 1,8 / 1,6 = 1,125. Du runder opp til 1,2, og kolonnen «2 rader» gir 4,1 tonn.","h":"H/B = 1,125. Rund opp til 1,2. Les av i kolonnen «2 rader».","ans":4.1,"tol":0.01,"u":"tonn"},{"k":"num","q":"4 tonn last på plastpaller står på riflet aluminium. Du bruker overfallssurring (75–90°). Hvor mange stropper trengs mot å gli sideveis?","s":"11, 14","tema":"Overfallssurring","f":"μ = 0,15, som gir 0,31 tonn per stropp. 4 / 0,31 = 12,9, altså 13 stropper. Det er urealistisk. Bruk heller friksjonsmatte eller blokkering.","h":"Finn μ på side 11, og les deretter av tabellen på side 14.","ans":13,"u":"stropper"},{"k":"num","q":"Samme last (4 t), men nå med gummimatte under (μ = 0,60). Hvor mange overfallsstropper trengs mot å gli fremover?","s":"11, 14","tema":"Overfallssurring","f":"Fremover gir tabellen 1,9 tonn per stropp. 4 / 1,9 = 2,1, altså 3 stropper. Sideveis glir lasten ikke.","h":"μ 0,60, kolonnen «Fremover».","ans":3,"u":"stropper"},{"k":"num","q":"3 tonn gods på ukjent underlag (du vet ikke friksjonen). Overfallssurring 75–90°. Hvor mange stropper trengs mot å gli sideveis?","s":"10, 14","tema":"Overfallssurring","f":"μ = 0,20 gir 0,48 tonn per stropp. 3 / 0,48 = 6,25, altså 7 stropper.","h":"Ukjent friksjon: μ = 0,2.","ans":7,"u":"stropper"},{"k":"num","q":"5 tonn, μ = 0,45, overfallssurring med vinkel 60°. Hvor mange stropper trengs mot å gli sideveis?","s":"14","tema":"Overfallssurring","f":"Tabellen gir 6,4 tonn. Halvert blir det 3,2 tonn per stropp. 5 / 3,2 = 1,56, altså 2 stropper.","h":"Vinkel 30–75°: halver tabellverdien.","ans":2,"u":"stropper"},{"k":"num","q":"6 tonn på trepaller mot plywood, overfallssurring (75–90°) og ingen blokkering fremover. Hvor mange stropper trengs mot å gli fremover?","s":"14","tema":"Overfallssurring","f":"Tabellen gir 0,81 tonn per stropp. 6 / 0,81 = 7,4, altså 8 stropper. Dette viser hvorfor du bør blokkere fremover.","h":"μ 0,45, kolonnen «Fremover».","ans":8,"u":"stropper"},{"k":"num","q":"L-kjøretøy med μ = 0,30. Hvor mange tonn kan blokkeres fremover mot framveggen?","s":"7","tema":"Blokkering","f":"Tabellen gir 2,0 tonn. 2,0 × 5 = 10 tonn.","h":"Tabellverdien fremover × faktor 5.","ans":10,"tol":0.01,"u":"tonn"},{"k":"mc","q":"Du skal frakte 12 tonn med μ = 0,30, blokkert bare mot framveggen på et L-kjøretøy. Holder det?","s":"7","tema":"Blokkering","f":"Nei, framveggen holder 2,0 × 5 = 10 tonn. Med gummimatte (μ 0,60) blir det 5,1 × 5 = 25,5 tonn, og da holder det.","h":"Se forrige oppgave.","o":["Nei. Framveggen holder bare 10 tonn, så du trenger mer sikring, for eksempel friksjonsmatte","Ja, framveggen holder alt","Ja, hvis du kjører sakte","Det kommer an på været"],"r":0},{"k":"num","q":"L-kjøretøy med μ = 0,30. Hvor mange tonn kan blokkeres bakover mot bakkarmen (to desimaler)?","s":"7","tema":"Blokkering","f":"5,1 × 3,5 = 17,85 tonn.","h":"Tabellverdien bakover × 3,5.","ans":17.85,"tol":0.05,"u":"tonn"},{"k":"num","q":"XL-kjøretøy: Framveggen har en testkapasitet på 12 000 daN. Hvilken BC kan du regne med?","s":"7","tema":"Blokkering","f":"12 000 × 0,5 = 6000 daN.","h":"Framvegg XL: 50 % av testkapasiteten.","ans":6000,"u":"daN"},{"k":"num","q":"XL-kjøretøy: Bakkarmen har en testkapasitet på 10 000 daN. Hvilken BC kan du regne med?","s":"7","tema":"Blokkering","f":"10 000 × 0,3 = 3000 daN.","h":"Bakkarm XL: 30 % av testkapasiteten.","ans":3000,"u":"daN"},{"k":"num","q":"8 tonn, μ = 0,30, loopsurring. Hvor mange loopsurringspar trengs mot å gli sideveis?","s":"17","tema":"Loopsurring","f":"7,3 tonn per par. 8 / 7,3 = 1,1, som rundes opp til 2 par. Det oppfyller også kravet om minst to par.","h":"Regn ut, men husk minstekravet.","ans":2,"u":"par"},{"k":"num","q":"20 tonn, μ = 0,20, loopsurring. Hvor mange par trengs mot å gli sideveis?","s":"17","tema":"Loopsurring","f":"20 / 5,4 = 3,7, altså 4 par.","h":"5,4 tonn per par.","ans":4,"u":"par"},{"k":"num","q":"Loopsurringen festes i SAMME surrefeste. Stroppene har LC 1600 daN. Hvor mye må surrefestet minst tåle?","s":"17","tema":"Loopsurring","f":"1600 × 1,4 = 2240 daN. Heftet regner med surrefester på 2000 daN, så et vanlig feste er for svakt til dette.","h":"Stroppens LC × 1,4","ans":2240,"u":"daN"},{"k":"num","q":"10 tonn, μ = 0,20, grimesurring. Hvor mange grimer trengs mot å gli fremover?","s":"19","tema":"Grimesurring","f":"10 / 4,1 = 2,4, altså 3 grimer.","h":"4,1 tonn per grime.","ans":3,"u":"grimer"},{"k":"num","q":"Grime med μ = 0,20 fremover, men vinkelen sideveis er 20°. Hvor mange tonn sikrer grimen nå (to desimaler)?","s":"19","tema":"Grimesurring","f":"4,1 × 0,85 = 3,49 tonn.","h":"Vinkel 5–30°: tabellverdien × 0,85.","ans":3.485,"tol":0.01,"u":"tonn"},{"k":"num","q":"10 tonn, μ = 0,20, grime fremover med sidevinkel 40°. Hvor mange grimer trengs?","s":"19","tema":"Grimesurring","f":"4,1 × 0,70 = 2,87 tonn per grime. 10 / 2,87 = 3,5, altså 4 grimer.","h":"Vinkel 30–45°: × 0,70.","ans":4,"u":"grimer"},{"k":"num","q":"Grimen har to parter per side (som på figuren på side 18). μ = 0,20, 10 tonn, fremover. Hvor mange slike grimer trengs?","s":"18–19","tema":"Grimesurring","f":"4,1 × 2 = 8,2 tonn per grime. 10 / 8,2 = 1,2, altså 2 grimer.","h":"To parter per side sikrer dobbelt så mye.","ans":2,"u":"grimer"},{"k":"num","q":"Grime mot tipping fremover, H/L = 2,0. Grimen sitter bare halvveis oppe på godset. Hvor mange tonn sikrer den?","s":"18–19","tema":"Grimesurring","f":"Halvveis oppe sikrer grimen halvparten: 15 / 2 = 7,5 tonn.","h":"Tabellen gir 15 tonn. Hva skjer når grimen sitter halvveis oppe?","ans":7.5,"tol":0.01,"u":"tonn"},{"k":"num","q":"En stålmaskin på 7 tonn står på plywood. Hvor mange direktesurringer trengs mot å gli fremover?","s":"11, 21","tema":"Direktesurring","f":"Tabellen gir 1,9 tonn per surring. 7 / 1,9 = 3,7, altså 4 surringer.","h":"Stål mot plywood: μ 0,45. Les av kolonnen «Fremover».","ans":4,"u":"surringer"},{"k":"num","q":"Du bruker overfallsstropper med Stf 300 daN. Hva blir omregningsfaktoren mot å gli?","s":"22","tema":"Omregning","f":"300 / 400 = 0,75. Hver stropp sikrer da bare 75 % av tabellverdien.","h":"Aktuell Stf / 400","ans":0.75,"tol":0.001},{"k":"num","q":"Overfallsstropp med LC 2500 daN og Stf 500 daN. Hva blir omregningsfaktoren mot å TIPPE?","s":"22","tema":"Omregning","f":"500 / 400 = 1,25 og 2500 / 1600 = 1,56. Den minste verdien gjelder, altså 1,25.","h":"Den minste av Stf/400 og LC/1600.","ans":1.25,"tol":0.001},{"k":"num","q":"Du har en kjetting med bruddstyrke 8000 daN, men LC er ikke oppgitt. Hvilken LC kan du regne med?","s":"22","tema":"Omregning","f":"LC kan settes til 50 % av bruddstyrken: 8000 × 0,5 = 4000 daN.","h":"Se den gule boksen på side 22.","ans":4000,"u":"daN"},{"k":"num","q":"En seksjon med 3 rader er 1,5 m høy og 2,4 m bred. Hvor mange tonn sikrer én overfallsstropp mot å tippe sideveis?","s":"15","tema":"Overfallssurring","f":"H/B 0,625 rundes opp til 0,8. Kolonnen «3 rader» gir 4,9 tonn.","h":"H/B = 0,625. Rund opp til 0,8.","ans":4.9,"tol":0.01,"u":"tonn"},{"k":"num","q":"Et rullende kolli har radius 90 cm. Surring hindrer at det ruller over klossen. Hvor høy trenger klossen å være?","s":"3","tema":"Grunnlag","f":"Når surring hindrer kolliet i å rulle over klossen, trenger ikke klossen være høyere enn 20 cm. Uten surring måtte den vært 30 cm.","h":"1/3 av radien er 30 cm, men les resten av avsnittet.","ans":20,"u":"cm"}]},
      {"type":"bank","id":"t8-del4","nivaa":3,"tittel":"Del 4 – Ekspert","intro":"Sammensatte beregninger, feilsøking og hele case. Begrunn svarene dine og vis til sidetall i heftet.","oppg":[{"k":"num","q":"Direktesurring med kjetting som har LC 5000 daN. Surrefestene tåler 2000 daN. Hvilken omregningsfaktor bruker du?","s":"22–23","tema":"Omregning","f":"Surrefestet begrenser til 2000 daN. 2000 / 1600 = 1,25. Kjettingen hjelper ikke når festet er svakere.","h":"NB på side 22: kapasiteten til surrefestene må ikke overskrides.","ans":1.25,"tol":0.001},{"k":"num","q":"Overfallsstropp med Stf 600 daN, μ = 0,35. Hvor mange tonn sikrer én stropp mot å gli sideveis (to desimaler)?","s":"14, 22","tema":"Omregning","f":"Faktoren er 600 / 400 = 1,5. 1,7 × 1,5 = 2,55 tonn.","h":"Faktor = Stf / 400. Tabellverdien finner du på side 14.","ans":2.55,"tol":0.01,"u":"tonn"},{"k":"num","q":"Overfallsstropp med LC 1600 daN og Stf 600 daN. Hvilken omregningsfaktor gjelder mot TIPPING?","s":"22","tema":"Omregning","f":"600 / 400 = 1,5, men 1600 / 1600 = 1,0. Den minste gjelder, altså 1,0. Høy forspenning hjelper ikke mot tipping når LC er lav.","h":"Den minste av Stf/400 og LC/1600.","ans":1,"tol":0.001},{"k":"num","q":"Direktesurring med stropper som har LC 2000 daN. Stål mot riflet aluminium. 9 tonn maskin. Hvor mange surringer trengs mot å gli fremover?","s":"21–23","tema":"Omregning","f":"μ = 0,30 gir 1,3 tonn fremover. Faktoren er 2000 / 1600 = 1,25, så hver surring sikrer 1,625 tonn. 9 / 1,625 = 5,5, altså 6 surringer.","h":"Finn μ, les av tabellen og gang med LC/1600.","ans":6,"u":"surringer"},{"k":"num","q":"En maskin på 9 tonn, stål mot riflet aluminium, direktesurring (LC 1600). Hvor mange surringer trengs på hver side mot å gli sideveis?","s":"11, 21","tema":"Direktesurring","f":"2,6 tonn per surring. 9 / 2,6 = 3,5, altså 4 surringer per side.","h":"μ 0,30, kolonnen «Sideveis».","ans":4,"u":"surringer"},{"k":"mc","q":"Du trenger 4 direktesurringer som virker i samme retning. Hva advarer heftet om?","s":"20","tema":"Direktesurring","f":"Surringene virker ikke alltid samtidig, så det er fare for underdimensjonering. Vurder blokkering, friksjonsmatte eller sterkere utstyr.","h":"Side 20.","o":["Flere enn to surringer i en retning virker ikke alltid samtidig, og da kan sikringen bli underdimensjonert","Det er forbudt med mer enn to","Flere surringer dobler kapasiteten","Det er ingen problemer med det"],"r":0},{"k":"num","q":"En seksjon med én rad og to pallelag (2 + 2 tonn) har trepall mot plywood i bunnen. Mellom lagene står trepall mot krympefilm. H = 2,4 m og B = 0,8 m. Hvor mange overfallsstropper (75–90°) trengs sideveis? Bruk de tre stegene på side 26.","s":"10, 14–15, 26","tema":"Flere lag","f":"Steg 1: 4 / 6,4 = 0,6, altså 1 stropp. Steg 2: 2 / 1,1 = 1,8, altså 2 stropper. Steg 3: H/B = 3,0, og «1 rad» gir 1,4 tonn. 4 / 1,4 = 2,9, altså 3 stropper. Det høyeste svaret er 3 stropper.","h":"1) Hele seksjonen glir (μ 0,45). 2) Øvre lag glir (μ 0,30). 3) Hele seksjonen tipper (H/B). Velg det høyeste svaret.","ans":3,"u":"stropper"},{"k":"num","q":"Grimesurring bakover med μ = 0,40. Grimen har to parter per side, og sidevinkelen er 20°. Hvor mange tonn sikrer grimen?","s":"18–19","tema":"Grimesurring","f":"15 × 2 × 0,85 = 25,5 tonn.","h":"Tabellverdi × 2 (to parter) × 0,85 (vinkel).","ans":25.5,"tol":0.05,"u":"tonn"},{"k":"num","q":"En sjåfør har regnet ut at han trenger 2 stropper mot glidning sideveis, 6 mot glidning fremover og 3 mot tipping sideveis (samme metode). Hvor mange stropper må han bruke?","s":"8","tema":"Grunnlag","f":"Han må bruke det høyeste antallet, altså 6. Et smartere valg er å blokkere fremover. Da faller kravet på 6 bort, og han trenger 3 stropper.","h":"Side 8.","ans":6,"u":"stropper"},{"k":"mc","q":"Feilsøk: En sjåfør sier: «Stroppen min tåler 4000 kg, så jeg trenger færre stropper enn tabellen sier.» Hva er feil?","s":"25","tema":"Feilsøking","f":"4000 kg er bruddstyrken. Den sier ikke hva stroppen kan brukes til ved sikring. Du skal regne med LC, for eksempel 1600 daN, og bruke Stf og omregningsfaktorene.","h":"NB-avsnittet på side 25.","o":["Han forveksler bruddstyrken med sikringskapasiteten LC","Ingenting, det stemmer","Han burde bruke 2000 kg","Stropper tåler aldri over 1000 kg"],"r":0},{"k":"mc","q":"Feilsøk: Det er januar og is på lasteplanet. Kollegaen din bruker μ = 0,45 fordi «plywood er jo ru». Hva gjør du?","s":"10","tema":"Feilsøking","f":"Friksjonsverdiene forutsetter rene flater uten frost, is og snø. Fjern isen eller bruk friksjonsmatte. Er du usikker, skal du bruke μ = 0,2.","h":"Side 10.","o":["Sier fra: Tabellverdiene gjelder bare for rene flater uten is og snø. Planet må gjøres rent, ellers må dere regne med lav friksjon","Ingenting, plywood er alltid 0,45","Bruker 0,60 fordi det er kaldt","Bruker bare én stropp ekstra"],"r":0},{"k":"mc","q":"Feilsøk: En lav kasse er overfallssurret, og stroppen danner bare 25° med lasteplanet. Sjåføren har brukt tabellverdiene uten justering. Hva er riktig?","s":"14","tema":"Feilsøking","f":"Under 30° skal du velge en annen metode, for eksempel blokkering eller direktesurring.","h":"Side 14.","o":["Han må velge en annen metode. Under 30° fungerer ikke overfallssurring","Han må halvere verdiene","Det er riktig gjort","Han må gange med 0,85"],"r":0},{"k":"mc","q":"Feilsøk: Et tungt kolli er sikret sideveis med ett loopsurringspar, og ifølge tabellen holder det. Er sikringen godkjent?","s":"16–17","tema":"Feilsøking","f":"Heftet krever ALLTID to loopsurringspar. Er det flere seksjoner som støtter hverandre, kan ett par per seksjon være nok.","h":"Side 16.","o":["Nei. Lasten skal alltid sikres med minst to loopsurringspar","Ja, tabellen holder","Ja, hvis stroppene er nye","Nei, loopsurring er ikke lov"],"r":0},{"k":"mc","q":"Feilsøk: I et regneeksempel skal et kolli på 2 tonn (µ = 0,40) sikres mot å gli fremover med overfallssurring. Eksempelet regner 0,8 × 2 = 1,6 tonn, og så 1,6 / 0,63 = 2,5, altså 3 stropper. Hva er feil?","s":"4, 14","tema":"Feilsøking","f":"Kravet på 0,8 fremover er allerede regnet inn i tabellen. Derfor er tallet fremover (0,63) så mye lavere enn sideveis (2,9). Du skal dele hele vekten: 2 / 0,63 = 3,2, altså 4 stropper. Ganger du med 0,8 først, regner du kravet to ganger og får for få stropper. Denne feilen finnes også i læreboka, så se etter den.","h":"Hvorfor er tabellverdien fremover så mye lavere enn sideveis, når stroppen presser like hardt ned?","o":["Kravet 0,8 er regnet to ganger. Det står allerede i tabellen, så riktig er 2 / 0,63 → 4 stropper","Ingenting, utregningen er riktig","Man skulle ganget med 0,5 i stedet for 0,8","Man skulle rundet ned til 2 stropper"],"r":0},{"k":"num","q":"Regn riktig: Kolliet på 2 tonn (µ = 0,40) skal sikres mot å gli fremover med overfallssurring. Én stropp sikrer 0,63 tonn gods fremover. Hvor mange stropper trengs?","s":"14","tema":"Feilsøking","f":"2 / 0,63 = 3,2, altså 4 stropper. Kravet 0,8 er allerede med i tabellen. Et smartere valg er å blokkere mot frontveggen.","h":"Del hele vekten på tabellverdien.","ans":4,"u":"stropper"},{"k":"mc","q":"Feilsøk: En sjåfør bruker kjettinger med LC 5000 daN i surrefester på 2000 daN og regner med faktor 3,1. Hva er feil?","s":"22","tema":"Feilsøking","f":"Det svakeste leddet bestemmer. Kapasiteten til surrefestene må ikke overskrides.","h":"NB på side 22.","o":["Surrefestets kapasitet kan ikke overskrides, så faktoren blir høyst 2000/1600 = 1,25","Ingenting","Han skulle brukt faktor 5","Kjetting kan ikke brukes"],"r":0},{"k":"open","q":"CASE: Du skal laste 12 europaller med maling, 500 kg per pall (6 tonn totalt), på et L-kjøretøy med plywoodplan. Pallene står 3 i bredden (seksjonen er 2,4 m bred) i 4 seksjoner, og de er 1,6 m høye. Lasset står tett mot framveggen, men det er luft bak og på sidene. Du bruker overfallsstropper (LC 1600 / Stf 400, 75–90°).\n\na) Hvilke krefter skal lasset tåle i hver retning?\nb) Holder blokkeringen mot framveggen?\nc) Hvor mange stropper trengs mot glidning og tipping sideveis per seksjon?\nd) Hvor mange stropper bruker du totalt? Begrunn svaret og vis til sidetall i heftet.","s":"4–9, 14–15","tema":"Helhetlige case","f":"a) Fremover 6 × 0,8 = 4,8 t. Sideveis og bakover 6 × 0,5 = 3 t (s. 4).\nb) Trepall mot plywood gir μ 0,45 (s. 10). Fremover gir tabellen 2,9 t per 1000 daN, og 2,9 × 5 = 14,5 t. Det er mer enn 6 t, så blokkeringen holder (s. 7).\nc) Hver seksjon veier 1,5 t. Glidning sideveis: μ 0,45 gir 6,4 t per stropp, så 1 stropp per seksjon holder (s. 14). Tipping: H/B = 1,6 / 2,4 = 0,67, som rundes opp til 0,8. Kolonnen «3 rader» gir 4,9 t per stropp, så 1 stropp holder (s. 15). Bakover: μ 0,45 gir 6,4 t, så det holder.\nd) Du trenger 1 stropp per seksjon, altså 4 stropper. EU BPG anbefaler 1 per 4 t, altså minst 2, og det er oppfylt (s. 9). Med kantprofiler kan du redusere antallet etter regelen på s. 5. Stroppene må være stramme under hele turen (s. 3)."},{"k":"open","q":"SAMMENLIGN METODER: 6 tonn på trepaller mot plywood. Regn ut hvor mange overfallsstropper som trengs fremover uten blokkering, og hvor mye som kan blokkeres mot framveggen på et L-kjøretøy. Hva anbefaler du til sjåføren, og hvorfor?","s":"7, 14","tema":"Helhetlige case","f":"Overfallssurring fremover: 6 / 0,81 = 7,4, altså 8 stropper (s. 14). Blokkering mot framveggen: 2,9 × 5 = 14,5 t, så du trenger 0 stropper fremover (s. 7). Anbefaling: Last tett mot framveggen. Det er raskere, sikrere og gir færre stropper. Blokkering er den beste metoden (s. 6)."},{"k":"open","q":"FRIKSJONSMATTE ELLER IKKE? 5 tonn på plastpaller mot riflet aluminium, overfallssurring. Regn ut antall stropper mot sideveis glidning uten matte og med gummimatte. Hva koster det i tid og utstyr å la være å bruke matte?","s":"10–11, 14","tema":"Helhetlige case","f":"Uten matte: μ 0,15 gir 0,31 t per stropp. 5 / 0,31 = 16,1, altså 17 stropper. Med gummimatte: μ 0,60 gir «glir ikke» sideveis (s. 14). Fremover gir 1,9 t: 5 / 1,9 = 2,6, altså 3 stropper, eller 0 stropper hvis lasten blokkeres mot framveggen. Matta sparer altså mange stropper og mye tid, og den gir en tryggere last."},{"k":"open","q":"FORSKJØVET TYNGDEPUNKT: En maskin er 2,2 m høy og 1,0 m bred. Tyngdepunktet ligger 1,4 m over planet og 0,4 m fra den nærmeste siden. Forklar hvordan du finner H og B (side 13), regn ut H/B og vurder om maskinen kan tippe sideveis med direktesurring (side 21).","s":"12–13, 20–21","tema":"Helhetlige case","f":"H = avstanden opp til tyngdepunktet = 1,4 m. B = den korteste avstanden fra tyngdepunktet til godsets side = 0,4 m (s. 13). H/B = 1,4 / 0,4 = 3,5. Det er høyere enn den høyeste raden i tabellen (3,2), så tabellen dekker ikke denne lasten. Velg en annen eller ekstra metode, for eksempel blokkering, eller bruk en app eller beregning (s. 27). Tips: Hadde du regnet med hele bredden, ville H/B blitt 2,2 / 1,0 = 2,2. Det gir et altfor gunstig svar."},{"k":"open","q":"MUNTLIG: Forklar til en ny kollega hvorfor overfallssurring er svak fremover, men god sideveis. Bruk tall fra tabellen på side 14 og kreftene fra side 4.","s":"hele heftet","tema":"Helhetlige case","f":"Overfallssurring sikrer ved å presse lasten ned mot planet, slik at friksjonen øker. Den holder ikke lasten direkte. Fremover må sikringen tåle 0,8 × vekten, mens den sideveis bare må tåle 0,5 × vekten. Eksempel med μ 0,40: én stropp sikrer 2,9 t sideveis, men bare 0,63 t fremover. Derfor bør lasten blokkeres fremover."},{"k":"open","q":"VOKS: Lag din egen lastsikringsoppgave til en medelev. Den skal inneholde last, vekt, underlag, mål og metode, og den skal ha fasit med sidehenvisninger. Bytt oppgave med en medelev, løs hverandres oppgaver og gi tilbakemelding.","s":"hele heftet","tema":"Helhetlige case","f":"En god oppgave har: 1) en realistisk last med vekt og mål, 2) et underlag slik at μ kan finnes, 3) et valg av metode og vinkel, 4) en fasit som regner både glidning og tipping og velger det høyeste antallet, 5) sidehenvisninger. Sjekk spesielt at medeleven har rundet opp og brukt riktig kolonne (antall rader)."}]}
    ]
  }
  ,
  {
    id: 't9', lok: 'ØB-02', ovelsesbank: true, tittel: 'Øvelsesbank: praktisk lastsikring',
    kort: 'Praktiske oppgaver med betonglodd, betongrør, IBC og plasttønner. Se filmen, gjør det selv og dokumenter det. Jobb med dem gjennom hele skoleåret.',
    bok: 'Læreboka 5.4–5.7 (s. 124–148)',
    mal: [
      'tre, stramme og løsne en lastestropp riktig og kontrollere den før bruk',
      'måle og regne ut vekten på lasten og finne riktig friksjon',
      'planlegge, gjennomføre og dokumentere lastsikring av ekte last etter lastsikringsheftet',
      'vurdere og forbedre lastsikring som andre har gjort'
    ],
    punkter: [
      '<b>Se – Gjør – Dokumenter.</b> Se filmen først. Gjør det selv sammen med makkeren din. Dokumenter med bilde eller en kort film (under 1 minutt) der du forklarer hva du gjør.',
      '<b>Bytt roller.</b> Den ene gjør, den andre filmer og sjekker. Så bytter dere.',
      'Ha <b>lastsikringsheftet</b> og <b>hjelpedokumentet (sikringsplan)</b> med ut. Skriv tall og utregninger i dokumentasjonen.',
      '<b>HMS først:</b> vernesko og hansker. Ingen står på lasteplanet eller i kjøreveien når trucken laster. Bare elever med truckopplæring kjører truck.',
      'Skriv svaret ditt i feltet, og trykk <b>Vis løsningsforslag</b>. Der ser du hva som skal være med for at oppgaven er godkjent. Lever bilder og film i Teams.',
      '<b>Rydd utstyret tilbake</b> etter hvert oppdrag. Rull opp stroppene og legg dem på plass.'
    ],
    ekstra: `<h3 style="font-size:22px;margin-top:0">Se først</h3>
      <ul class="reslist">
        <li><span class="tag ndla">Film</span><a href="${NDLA_R + N.tre[1]}" target="_blank" rel="noopener">${N.tre[0]}</a></li>
        <li><span class="tag ndla">Film</span><a href="${NDLA_R + N.forsp[1]}" target="_blank" rel="noopener">${N.forsp[0]}</a></li>
        <li><span class="tag ndla">Film</span><a href="${NDLA_R + N.kolli[1]}" target="_blank" rel="noopener">${N.kolli[0]}</a></li>
        <li><span class="tag ndla">Film</span><a href="${NDLA_R + N.demo[1]}" target="_blank" rel="noopener">${N.demo[0]}</a></li>
        <li><span class="tag ndla">Film</span><a href="${NDLA_R + N.viktig[1]}" target="_blank" rel="noopener">${N.viktig[0]}</a></li>
        <li><span class="tag">PDF</span><span><a href="dokumenter/Sikring_av_last_hjelpedokument.pdf" target="_blank" rel="noopener">Sikring av last – hjelpedokument (sikringsplan)</a><br><span class="small muted">Skriv ut og bruk det når dere planlegger.</span></span></li>
        <li><span class="tag">Formler</span><a href="dokumenter/formelark-lastsikring.html" target="_blank" rel="noopener">Formelark – lastsikring med heftet</a></li>
      </ul>
      <p class="small muted" style="margin-bottom:0">Egne filmer fra TLLfluenseren kommer etter hvert.</p>`,
    ndla: [N.tre, N.forsp, N.kolli, N.demo, N.viktig],
    aktiviteter: [
      {type:'bank', id:'t9-del1', lenker:true, nivaa:1, kilde:'Kilde', rundOpp:false, tittel:'Del 1 – Grunnferdigheter med stroppen',
       intro:'Se filmen, gjør det selv og dokumenter det. Når du kan dette, er du klar til å sikre ekte last.',
       oppg:[
        {k:'open', tema:'Se – gjør – dokumenter', s:'NDLA-film: Hvordan tre en lastestropp', film:{tittel:N.tre[0], url:NDLA_R + N.tre[1]},
         q:'TRE STROPPEN\n1. Se filmen «Hvordan tre en lastestropp».\n2. Tre en stropp i strammeren og stram den rundt et betonglodd eller en IBC.\n3. Makkeren din filmer. Forklar høyt hva du gjør.\n\nSkriv kort: Hvilke steg gjorde du, og hva var vanskeligst?',
         f:'Godkjent når filmen viser at du\n• trer stroppen gjennom slissen i akselen og drar den stram for hånd før du bruker strammeren\n• får minst halvannen og ikke mer enn rundt tre omdreininger på akselen\n• har stroppen flat, uten vridninger og knuter\n• legger strammeren slik at den ikke ligger mot en skarp kant\n• forklarer hvert steg med egne ord.'},
        {k:'open', tema:'Se – gjør – dokumenter', s:'NDLA-film: Forspenning av lastestropp', film:{tittel:N.forsp[0], url:NDLA_R + N.forsp[1]},
         q:'STRAM OG LØSNE TRYGT\n1. Se filmen «Forspenning av lastestropp».\n2. Stram stroppen med strammeren. Løsne den så på en trygg måte.\n3. Makkeren din filmer.\n\nSkriv: Hvor står du når du løsner stroppen, og hvorfor?',
         f:'Godkjent når\n• du strammer med vanlig håndkraft, uten forlenger eller rør på strammeren\n• du står til siden for strammeren når du løsner, og holder i håndtaket\n• du forklarer at stroppen kan slå når spenningen slippes\n• stroppen er løs før du kroker den av surrefestet.'},
        {k:'open', tema:'Kontroll før bruk', s:'Lastsikringsheftet s. 24–25',
         q:'KONTROLL AV STROPPER\nHent fem stropper fra lageret. Kontroller hver stropp før bruk: merkelapp, bånd, sømmer, strammer og kroker.\nTa bilde av merkelappen på én stropp, og skriv LC og STF.\n\nSkriv en kort kontrolliste for hver stropp: Godkjent eller kasseres – og hvorfor?',
         f:'Godkjent når\n• du har kontrollert alle fem stroppene og skrevet resultatet\n• du har funnet LC og STF på merkelappen og ikke forvekslet LC med bruddstyrken\n• du vet at stroppen skal kasseres ved kutt eller slitasje i båndet, skadde sømmer, knuter, varme- eller kjemikalieskade, skadd strammer eller krok eller manglende eller uleselig merkelapp\n• stropper som skal kasseres, er merket og lagt til side, og du har sagt fra til læreren.'},
        {k:'open', tema:'Se – gjør – dokumenter', s:'NDLA-film: Stroppe et kolli', film:{tittel:N.kolli[0], url:NDLA_R + N.kolli[1]},
         q:'OVERFALLSSURRING PÅ ETT KOLLI\n1. Se filmen «Stroppe et kolli».\n2. Sett ett betonglodd på pall på lasteplanet og sikre det med to overfallssurringer.\n3. Ta bilde fra siden, slik at vinkelen på stroppen synes.\n\nSkriv: Hvor stor er vinkelen mellom stroppen og lasteplanet? Hva betyr vinkelen for hvor mye stroppen sikrer?',
         f:'Godkjent når\n• stroppene går over lasten og er festet i surrefester på hver side\n• stroppene er flate og stramme, og strammerne er ikke på samme side\n• du har målt eller anslått vinkelen\n• du forklarer at 75–90° gir full tabellverdi, 30–75° gir halv verdi og under 30° betyr at du må velge en annen metode (heftet, baksiden).'},
        {k:'open', tema:'Utstyr', s:'Lastsikringsheftet s. 5',
         q:'KANTBESKYTTER OG FRIKSJONSMATTE\nSikre et betonglodd med skarpe kanter. Bruk kantbeskyttere der stroppen går over kantene, og legg friksjonsmatte under pallen.\nTa bilde av kantbeskytterne og av mattene.\n\nSkriv: Hva gjør kantbeskytteren, og hva gjør friksjonsmatta?',
         f:'Godkjent når\n• kantbeskytterne sitter på alle skarpe kanter som stroppen går over\n• mattene ligger under hele pallen eller under hvert hjørne, og stikker litt ut\n• du forklarer at kantbeskytteren hindrer at stroppen kuttes og fordeler kraften, og at friksjonsmatta øker friksjonen (μ 0,6 med gummi) slik at du trenger færre stropper.'},
        {k:'open', tema:'Utstyr', s:'Læreboka kap. 5',
         q:'RULL OPP OG LAGRE\nRull opp tre stropper slik at de er klare til neste bruk. Ta bilde av stroppene på plass i lageret.\n\nSkriv: Hvorfor er det viktig at stroppene lagres tørt og ordentlig?',
         f:'Godkjent når stroppene er rullet stramt opp, strammeren er lukket og stroppene ligger tørt på fast plass. Fuktige stropper skal tørke før lagring. Sol, varme og kjemikalier svekker båndet, og stropper som er rotet sammen, blir fort skadet.'},
        {k:'mc', tema:'Tre stroppen', s:'NDLA-film: Hvordan tre en lastestropp', film:{tittel:N.tre[0], url:NDLA_R + N.tre[1]},
         q:'Hvor mange omdreininger bør stroppen minst ha rundt akselen på strammeren?',
         o:['En halv omdreining','Minst halvannen omdreining','Minst seks omdreininger','Det spiller ingen rolle'], r:1,
         h:'For få omdreininger kan gjøre at stroppen sklir. For mange gjør det vanskelig å løsne.',
         f:'Minst halvannen omdreining, men ikke mer enn rundt tre. Da holder stroppen, og den er lett å løsne.'},
        {k:'mc', tema:'Tre stroppen', s:'NDLA-film: Hvordan tre en lastestropp', film:{tittel:N.tre[0], url:NDLA_R + N.tre[1]},
         q:'Hvorfor drar du stroppen stram for hånd før du begynner å bruke strammeren?',
         o:['For at det ikke skal bli for mange omdreininger på akselen','For at stroppen skal bli lengre','For å teste bruddstyrken','For at strammeren skal bli varm'], r:0,
         h:'Tenk på hva som skjer på akselen hvis det er mye slakk.',
         f:'Er stroppen slakk, blir det for mange omdreininger på akselen. Da tåler strammeren mindre, og stroppen er vanskelig å løsne.'},
        {k:'mc', tema:'Tre stroppen', s:'Læreboka kap. 5',
         q:'Stroppen er for lang. Hva gjør du med resten av båndet?',
         o:['Knyter den fast rundt lasten','Fester eller ruller den opp slik at den ikke blafrer','Klipper den av','Lar den henge ned bak bilen'], r:1,
         h:'Båndet skal ikke slites eller skade andre i trafikken.',
         f:'Fest eller rull opp den løse enden. Knuter svekker båndet, og en stropp som blafrer, slites og kan bli farlig.'},
        {k:'mc', tema:'Kontroll før bruk', s:'Lastsikringsheftet s. 24–25',
         q:'Hvilken stropp skal kasseres?',
         o:['En stropp som er skitten','En stropp med uleselig merkelapp','En stropp som er våt','En stropp som er ny'], r:1,
         h:'Uten merkelapp vet du ikke hva stroppen tåler.',
         f:'Uten lesbar merkelapp vet du ikke LC, og da kan du ikke bruke stroppen i beregningene. Den skal kasseres.'},
        {k:'mc', tema:'Kontroll før bruk', s:'Lastsikringsheftet s. 24–25',
         q:'Du finner et kutt i kanten av båndet. Hva gjør du?',
         o:['Bruker den, siden kuttet er lite','Snur stroppen slik at kuttet ligger ned','Kasserer stroppen og merker den','Teiper over kuttet'], r:2,
         h:'Et kutt svekker hele båndet.',
         f:'Et kutt i båndet svekker stroppen kraftig. Stroppen skal kasseres og merkes, slik at ingen andre bruker den.'},
        {k:'mc', tema:'Kontroll før bruk', s:'Lastsikringsheftet s. 25',
         q:'På merkelappen står det LC 2500 daN og 5000 daN bruddstyrke. Hvilket tall bruker du i lastsikringen?',
         o:['5000 daN','2500 daN','7500 daN','Gjennomsnittet'], r:1,
         h:'LC står for Lashing Capacity.',
         f:'Du bruker LC, sikringskapasiteten. Bruddstyrken er mye høyere og gir altfor høy kapasitet hvis du regner med den.'},
        {k:'mc', tema:'Stramme og løsne', s:'Lastsikringsheftet s. 3',
         q:'Hvor stor forspenning (Stf) regner tabellene i heftet med?',
         o:['50 daN','400 daN','1600 daN','2000 daN'], r:1,
         h:'Side 3, «Sikringsutstyr».',
         f:'Tabellene regner med Stf 400 daN og LC 1600 daN.'},
        {k:'mc', tema:'Stramme og løsne', s:'Lastsikringsheftet s. 3',
         q:'En medelev setter et rør på håndtaket til strammeren for å stramme hardere. Hva sier du?',
         o:['Bra, da blir det sikrere','Ikke gjør det. Det kan ødelegge strammeren og stroppen','Det er greit på tung last','Det er bare lov om vinteren'], r:1,
         h:'Heftet regner med vanlig håndkraft.',
         f:'Strammeren er laget for vanlig håndkraft (50 kg i heftet). Med forlenger kan strammeren og stroppen bli overbelastet og ryke.'},
        {k:'mc', tema:'Stramme og løsne', s:'Lastsikringsheftet s. 3',
         q:'Når skal du sjekke at stroppene fortsatt er stramme?',
         o:['Bare når du laster','Under hele transporten, for eksempel etter de første kilometerne og ved pauser','Bare hvis det regner','Aldri, de holder seg stramme'], r:1,
         h:'Lasten kan sette seg når du kjører.',
         f:'Stroppene må være stramme under hele transporten. Lasten setter seg, så du må etterstramme.'},
        {k:'mc', tema:'Stramme og løsne', s:'NDLA-film: Forspenning av lastestropp', film:{tittel:N.forsp[0], url:NDLA_R + N.forsp[1]},
         q:'Hvor står du når du løsner en stram stropp?',
         o:['Rett foran strammeren','Til siden for strammeren, med et fast grep i håndtaket','Oppå lasten','Det spiller ingen rolle'], r:1,
         h:'Stroppen kan slå når spenningen slippes.',
         f:'Stå til siden og hold i håndtaket. Når spenningen slippes, kan strammeren og stroppen slå.'},
        {k:'mc', tema:'Utstyr', s:'Lastsikringsheftet s. 5',
         q:'Hvorfor bruker vi kantbeskytter på et betonglodd?',
         o:['For at loddet skal bli lettere','For at stroppen ikke skal kuttes, og for å fordele kraften','For å øke vekten','For at stroppen skal gli lettere'], r:1,
         h:'Betong har skarpe og ru kanter.',
         f:'Kantbeskytteren hindrer at stroppen blir kuttet eller slitt, og den fordeler kraften fra stroppen over et større område.'},
        {k:'mc', tema:'Utstyr', s:'Lastsikringsheftet s. 11',
         q:'Hvilken friksjon (μ) gir en friksjonsmatte av gummi?',
         o:['0,15','0,30','0,45','0,60'], r:3,
         h:'«Friksjonsmellomlegg» på side 11.',
         f:'Gummi gir μ 0,60. Da glir ikke lasten sideveis, og du trenger færre stropper.'},
        {k:'mc', tema:'Overfallssurring', s:'Lastsikringsheftet, baksiden',
         q:'Overfallsstroppen har en vinkel på 85° mot lasteplanet. Hva betyr det?',
         o:['Du kan bruke tabellverdiene som de er','Du må halvere tabellverdiene','Du må velge en annen metode','Du må doble antall stropper'], r:0,
         h:'Se figuren på baksiden av heftet.',
         f:'75–90° gir full tabellverdi. Høye og smale kolli gir ofte en god vinkel.'},
        {k:'mc', tema:'Overfallssurring', s:'Lastsikringsheftet s. 14',
         q:'Et lavt og bredt betonglodd gir stroppen en vinkel på 25°. Hva gjør du?',
         o:['Bruker tabellen som den er','Halverer tabellverdiene','Velger en annen metode, for eksempel blokkering eller loopsurring','Strammer hardere'], r:2,
         h:'Under 30° hjelper overfallssurringen lite.',
         f:'Under 30° gir overfallssurringen for lite trykk ned mot planet. Velg en annen metode, for eksempel blokkering, loopsurring eller direktesurring.'},
        {k:'mc', tema:'HMS', s:'Læreboka kap. 5',
         q:'Trucken setter en IBC på lasteplanet. Hvor står du?',
         o:['Oppå lasteplanet for å vise vei','Utenfor kjøreveien og godt synlig for truckføreren','Bak trucken','Under gaflene'], r:1,
         h:'Truckføreren må se deg, og du må ikke kunne bli klemt.',
         f:'Stå utenfor kjøreveien og der truckføreren ser deg. Gå aldri under eller ved siden av en hevet last.'}
       ]},
      {type:'bank', id:'t9-del2', lenker:true, nivaa:1, kilde:'Kilde', rundOpp:false, tittel:'Del 2 – Mål, vei og finn friksjonen',
       intro:'Før du kan sikre lasten, må du vite hvor mye den veier og hvor glatt underlaget er. Mål selv, og regn ut.',
       oppg:[
        {k:'open', tema:'Friksjon', s:'NDLA-film: Friksjon og stenging av last', film:{tittel:N.demo[0], url:NDLA_R + N.demo[1]},
         q:'FRIKSJONSFORSØK\n1. Se filmen «Friksjon og stenging av last – demonstrasjon».\n2. Dra en tom europall med en vekt eller kraftmåler på disse underlagene: lagergulvet, asfalt, asfalt med grus, lasteplanet, stålplate og gummimatte.\n3. Skriv ned kraften på hvert underlag. Makkeren din filmer.\n\nSkriv: Hvilket underlag ga størst og minst friksjon? Hva betyr det for lastsikringen?',
         f:'Godkjent når\n• du har målt alle underlagene og skrevet tallene i en tabell\n• du sammenligner tallene. Som regel gir gummimatta størst kraft, og stål eller grus minst\n• du forklarer at høy friksjon gjør at lasten glir mindre, slik at du trenger færre stropper\n• du forklarer at grus, is, olje og vann gjør underlaget glattere.'},
        {k:'open', tema:'Friksjon', s:'Lastsikringsheftet s. 10–11',
         q:'FINN FRIKSJONEN PÅ VÅRT LASTEPLAN\nUndersøk hva lasteplanet på bilen eller flaket er laget av. Ta bilde.\nFinn μ i heftet for\na) trepall mot lasteplanet\nb) plastpall mot lasteplanet\nc) trepall på gummimatte.\n\nSkriv svarene med sidetall.',
         f:'Godkjent når du har bilde av lasteplanet og riktige verdier fra heftet. For plywood (kryssfiner): trepall 0,45, plastpall 0,2, gummimatte 0,6. Er planet skittent, vått eller frosset, gjelder ikke tabellen. Er du usikker, bruker du μ 0,2.'},
        {k:'open', tema:'Vekt', s:'Formelark',
         q:'MÅL ET BETONGLODD\nVelg et betonglodd. Mål lengde, bredde og høyde. Ta bilde av målingene.\nRegn ut volumet og vekten (betong veier 2,4 tonn per m³).\n\nSkriv utregningen.',
         f:'Godkjent når du har tre mål i meter, volum = L × B × H, og vekt = volum × 2,4. Eksempel: 1,2 × 0,8 × 0,75 = 0,72 m³, og 0,72 × 2,4 = 1,73 tonn. Husk at pallen også veier litt (ca. 25 kg for en europall).'},
        {k:'open', tema:'Vekt', s:'Formelark',
         q:'MÅL ET BETONGRØR\nMål ytre diameter, indre diameter og lengden på et betongrør. Ta bilde.\nRegn ut vekten. Tips: Volumet av veggen = 3,14 / 4 × (ytre² – indre²) × lengde.\n\nSkriv utregningen.',
         f:'Godkjent når du har målt i meter og regnet riktig. Eksempel: ytre 1,0 m, indre 0,8 m, lengde 2,0 m gir 0,785 × (1,0 – 0,64) × 2,0 = 0,57 m³. Vekt: 0,57 × 2,4 = 1,36 tonn.'},
        {k:'num', tema:'Vekt', s:'Formelark', u:'m³',
         q:'Et betonglodd er 1,2 m langt, 0,8 m bredt og 0,75 m høyt. Hva er volumet?',
         ans:0.72, tol:0.005, h:'Lengde × bredde × høyde.', f:'1,2 × 0,8 × 0,75 = 0,72 m³.'},
        {k:'num', tema:'Vekt', s:'Formelark', u:'tonn',
         q:'Samme betonglodd (0,72 m³). Hvor mange tonn veier det? Betong veier 2,4 tonn per m³. Svar med to desimaler.',
         ans:1.73, tol:0.01, h:'Volum × 2,4.', f:'0,72 × 2,4 = 1,728 tonn, altså ca. 1,73 tonn.'},
        {k:'num', tema:'Vekt', s:'Formelark', u:'tonn',
         q:'Et betonglodd er 1,0 × 1,0 × 0,5 m. Hvor mange tonn veier det?',
         ans:1.2, tol:0.01, h:'Volum først: 1,0 × 1,0 × 0,5.', f:'1,0 × 1,0 × 0,5 = 0,5 m³. 0,5 × 2,4 = 1,2 tonn.'},
        {k:'num', tema:'Vekt', s:'Formelark', u:'tonn',
         q:'Et betongrør har ytre diameter 1,0 m, indre diameter 0,8 m og lengde 2,0 m. Hvor mange tonn veier det? Svar med to desimaler.',
         ans:1.36, tol:0.02, h:'3,14 / 4 × (1,0² – 0,8²) × 2,0 gir volumet. Gang med 2,4.', f:'0,785 × 0,36 × 2,0 = 0,565 m³. 0,565 × 2,4 = 1,36 tonn.'},
        {k:'num', tema:'Vekt', s:'Formelark', u:'kg',
         q:'En IBC er fylt med 1000 liter vann. Den tomme tanken veier 60 kg. Hva er totalvekten?',
         ans:1060, tol:1, h:'1 liter vann veier 1 kg.', f:'1000 kg vann + 60 kg tank = 1060 kg.'},
        {k:'num', tema:'Vekt', s:'Formelark', u:'kg',
         q:'En IBC er fylt med 1000 liter diesel (0,84 kg per liter). Den tomme tanken veier 60 kg. Hva er totalvekten?',
         ans:900, tol:1, h:'1000 × 0,84 + 60', f:'1000 × 0,84 = 840 kg. 840 + 60 = 900 kg.'},
        {k:'num', tema:'Vekt', s:'Formelark', u:'kg',
         q:'Fire plasttønner er fylt med 200 liter vann hver. En tom tønne veier 10 kg. Hva er totalvekten for alle fire?',
         ans:840, tol:1, h:'Én tønne: 200 + 10.', f:'Én tønne veier 210 kg. 4 × 210 = 840 kg.'},
        {k:'num', tema:'Krefter', s:'Lastsikringsheftet s. 4', u:'kg',
         q:'Lasten veier 1730 kg. Hvor mange kg skal sikringen tåle fremover?',
         ans:1384, tol:1, h:'Vekt × 0,8', f:'1730 × 0,8 = 1384 kg.'},
        {k:'num', tema:'Krefter', s:'Lastsikringsheftet s. 4', u:'kg',
         q:'To IBC-er med vann veier til sammen 2120 kg. Hvor mange kg skal sikringen tåle sideveis?',
         ans:1060, tol:1, h:'Vekt × 0,5', f:'2120 × 0,5 = 1060 kg.'},
        {k:'mc', tema:'Friksjon', s:'Lastsikringsheftet s. 10',
         q:'Dere har ikke funnet ut hva lasteplanet er laget av. Hvilken μ bruker dere?',
         o:['0,2','0,4','0,6','Den høyeste i tabellen'], r:0,
         h:'Når du er usikker, velger du den sikre verdien.',
         f:'Er du usikker på friksjonen, skal du bruke μ 0,2.'},
        {k:'mc', tema:'Friksjon', s:'Lastsikringsheftet s. 10–11',
         q:'Et betonglodd står på plastpall på et lasteplan av kryssfiner. Hvilken μ bruker du?',
         o:['0,15','0,2','0,45','0,6'], r:1,
         h:'Se på plastpaller i tabellen.',
         f:'Plastpall mot kryssfiner gir μ 0,2. Det er mye glattere enn trepall (0,45).'},
        {k:'mc', tema:'Friksjon', s:'Lastsikringsheftet s. 10',
         q:'Det er rim på lasteplanet en morgen i januar. Hva gjør du før du laster?',
         o:['Bruker tabellverdien som vanlig','Fjerner rimet og isen, eller bruker friksjonsmatte','Kjører litt saktere','Bruker en høyere μ'], r:1,
         h:'Tabellen gjelder bare når flatene er rene og tørre.',
         f:'Friksjonsverdiene gjelder bare for rene flater uten frost, is og snø. Fjern isen eller bruk friksjonsmatte.'},
        {k:'mc', tema:'Friksjon', s:'Lastsikringsheftet s. 10',
         q:'Hva skjer med antall stropper du trenger når friksjonen øker?',
         o:['Du trenger flere stropper','Du trenger færre stropper','Det skjer ingenting','Du må bruke kjetting'], r:1,
         h:'Friksjonen holder lasten på plass sammen med stroppene.',
         f:'Høyere friksjon tar mer av kraften, så du trenger færre stropper.'},
        {k:'mc', tema:'Vekt', s:'Formelark',
         q:'Hvor mye veier 1 m³ betong?',
         o:['1,0 tonn','1,5 tonn','2,4 tonn','7,8 tonn'], r:2,
         h:'Det står i oppgavene om betonglodd.',
         f:'Betong veier ca. 2,4 tonn per m³. Stål veier ca. 7,8 tonn per m³, og vann 1,0 tonn per m³.'}
       ]},
      {type:'bank', id:'t9-del3', lenker:true, nivaa:2, kilde:'Kilde', tittel:'Del 3 – Sikre ekte last',
       intro:'Planlegg – gjør – dokumenter – vurder. Bruk sikringsplanen i hjelpedokumentet. Målet er trygg last med færrest mulig stropper.',
       oppg:[
        {k:'open', tema:'Betonglodd', s:'Lastsikringsheftet s. 4, 10–11, 14',
         q:'OPPDRAG: ETT BETONGLODD\nSett ett betonglodd på trepall midt på lasteplanet.\nPlanlegg: vekt, friksjon, krefter fremover, sideveis og bakover.\nGjør: Sikre loddet med overfallssurring.\nDokumenter: bilder fra siden og ovenfra og utregningen.\nVurder: Hva endrer seg hvis loddet står på plastpall? Og hvis dere legger gummimatte under?',
         f:'Godkjent når dokumentasjonen viser\n• vekt med utregning og riktig μ (trepall mot kryssfiner 0,45)\n• kreftene: 0,8 × vekten fremover, 0,5 × vekten sideveis og bakover\n• antall stropper med henvisning til tabellen. Eksempel 1,73 t: fremover 1,73 / 0,81 = 2,1, altså 3 stropper. Sideveis 1,73 / 6,4 = 0,3, altså 1 stropp\n• vurdering: plastpall (μ 0,2) gir mange flere stropper. Gummimatte (μ 0,6) gir 1,73 / 1,9 = 0,9, altså 1 stropp fremover\n• bilder som viser riktig vinkel, flate stropper og kantbeskytter.'},
        {k:'open', tema:'Betonglodd', s:'Lastsikringsheftet s. 6–7',
         q:'OPPDRAG: BLOKKER MOT FRAMVEGGEN\nFlytt det samme betongloddet helt inntil framveggen.\nRegn ut hvor mange stropper dere trenger nå.\nTa bilde av lasten mot framveggen.\n\nSkriv: Hvorfor trenger dere færre stropper når lasten står mot framveggen?',
         f:'Godkjent når\n• lasten står helt inntil framveggen, uten luft\n• du forklarer at framveggen tar kreftene fremover, slik at du bare må sikre sideveis og bakover\n• utregningen viser at én overfallssurring holder sideveis og bakover med μ 0,45 (6,4 t per stropp)\n• du sammenligner med oppdraget der loddet sto midt på planet.'},
        {k:'open', tema:'Betonglodd', s:'Lastsikringsheftet s. 26',
         q:'OPPDRAG: TO BETONGLODD I HØYDEN\nSett to paller med betonglodd oppå hverandre (de største loddene) og sikre dem.\nPlanlegg vekt, friksjon og antall stropper. Vurder om lasten kan tippe.\nFinn en annen surremetode som gir færre stropper, og regn på nytt.',
         f:'Godkjent når\n• vekten for begge loddene er regnet ut\n• du har sjekket både glidning og tipping (H/B), og brukt det høyeste antallet stropper\n• du har vurdert friksjonen mellom loddene (betong mot trepall) og ikke bare mot planet\n• du har regnet ut en alternativ metode, for eksempel blokkering mot framveggen eller grimesurring, og sammenlignet\n• du har bilder av ferdig sikret last.'},
        {k:'open', tema:'Betongrør', s:'Lastsikringsheftet s. 3',
         q:'OPPDRAG: ETT BETONGRØR (RULLENDE LAST)\nLast ett betongrør liggende på lasteplanet. Velg riktig truck, og forklar valget.\nSikre røret mot å rulle med kiler, og sikre det med stropper.\nDokumenter med bilder og utregning.\n\nSkriv: Hvor høye må kilene være?',
         f:'Godkjent når\n• du har valgt en truck som tåler vekten og kan løfte røret trygt, og forklart hvorfor\n• røret ligger på tvers eller på langs med begrunnelse, og kilene står på begge sider\n• kilene er minst 1/3 av radien høye (heftet s. 3). Er røret 1,0 m i diameter, er radien 50 cm, og kilene må være minst 17 cm. Med surring som hindrer at røret ruller over kilen, holder 20 cm uansett radius\n• stroppene er stramme, og vekten er regnet ut.'},
        {k:'open', tema:'IBC', s:'Lastsikringsheftet s. 14, 18–19',
         q:'OPPDRAG: TO IBC-ER MED VANN\nLast to IBC-er med vann (på plastpall) på lasteplanet. Sikre dem med grimesurring fremover og overfallssurring.\nRegn ut hvor mange stropper dere trenger av hver type.\n\nSkriv: Hvor mye sikrer grimesurringen, og hvor mye sikrer overfallssurringene?',
         f:'Godkjent når\n• vekten er riktig (ca. 2 × 1060 kg = 2120 kg)\n• μ er 0,2 for plastpall mot kryssfiner\n• grime fremover: 4,1 t per grime, altså 1 grime\n• overfall sideveis: 2,12 / 0,48 = 4,4, altså 5 stropper. Det er mange. Foreslå friksjonsmatte eller å stenge sideveis\n• du har bilder som viser at grimen er under 45° og at stroppene ikke ligger mot skarpe kanter på buret.'},
        {k:'open', tema:'Plasttønner', s:'Lastsikringsheftet s. 5–7',
         q:'OPPDRAG: FIRE PLASTTØNNER\nLast fire plasttønner med vann (200 liter) som én blokk, 2 × 2, inntil framveggen.\nSikre blokken slik at tønnene ikke glir, tipper eller vandrer.\nDokumenter og forklar valget av metode.',
         f:'Godkjent når\n• vekten er riktig (4 × 210 kg = 840 kg)\n• tønnene står tett som én blokk inntil framveggen\n• overfallsstroppene har kantprofil eller brett oppå, slik at kraften fordeles på alle tønnene\n• du har vurdert tipping (tønnene er høye og smale) og forklart hvorfor blokken er mer stabil enn én tønne alene\n• du forklarer at tønnene ikke skal kunne vandre bakover.'},
        {k:'num', tema:'Betonglodd', s:'Lastsikringsheftet s. 14', u:'stropper',
         q:'Et betonglodd på 1,73 tonn står på trepall mot kryssfiner (μ 0,45), midt på planet. Overfallssurring gir 0,81 tonn per stropp fremover. Hvor mange stropper trengs fremover?',
         ans:3, h:'1,73 / 0,81 og rund opp.', f:'1,73 / 0,81 = 2,1. Du runder opp til 3 stropper.'},
        {k:'num', tema:'Betonglodd', s:'Lastsikringsheftet s. 14', u:'stropper',
         q:'Samme lodd (1,73 t, μ 0,45). Overfallssurring gir 6,4 tonn per stropp sideveis. Hvor mange stropper trengs sideveis?',
         ans:1, h:'1,73 / 6,4', f:'1,73 / 6,4 = 0,27. Du runder opp til 1 stropp.'},
        {k:'num', tema:'Betonglodd', s:'Lastsikringsheftet s. 11, 14', u:'stropper',
         q:'Loddet (1,73 t) står nå på plastpall (μ 0,2). Overfallssurring gir 0,48 tonn per stropp sideveis. Hvor mange stropper trengs sideveis?',
         ans:4, h:'1,73 / 0,48 og rund opp.', f:'1,73 / 0,48 = 3,6. Du runder opp til 4 stropper. Plastpallen gir altså 3 stropper mer enn trepallen.'},
        {k:'num', tema:'Betonglodd', s:'Lastsikringsheftet s. 11, 14', u:'stropper',
         q:'Loddet (1,73 t) står på gummimatte (μ 0,6). Overfallssurring gir 1,9 tonn per stropp fremover. Hvor mange stropper trengs fremover?',
         ans:1, h:'1,73 / 1,9', f:'1,73 / 1,9 = 0,9. Du runder opp til 1 stropp. Sideveis glir ikke lasten.'},
        {k:'num', tema:'IBC', s:'Lastsikringsheftet s. 19', u:'grimer',
         q:'To IBC-er (2,12 t) står på plastpall (μ 0,2). En grime sikrer 4,1 tonn fremover. Hvor mange grimer trengs?',
         ans:1, h:'2,12 / 4,1', f:'2,12 / 4,1 = 0,5. Du runder opp til 1 grime.'},
        {k:'num', tema:'IBC', s:'Lastsikringsheftet s. 14', u:'stropper',
         q:'To IBC-er (2,12 t) på plastpall (μ 0,2). Overfallssurring gir 0,48 tonn per stropp sideveis. Hvor mange stropper trengs sideveis?',
         ans:5, h:'2,12 / 0,48 og rund opp.', f:'2,12 / 0,48 = 4,4. Du runder opp til 5 stropper.'},
        {k:'num', tema:'Betongrør', s:'Lastsikringsheftet s. 3', u:'cm',
         q:'Et betongrør har diameter 1,2 m. Hvor høye må kilene minst være (1/3 av radien)?',
         ans:20, tol:0.5, h:'Radien er halve diameteren.', f:'Radius 60 cm. 60 / 3 = 20 cm.'},
        {k:'num', tema:'Plasttønner', s:'Lastsikringsheftet s. 4', u:'kg',
         q:'Fire tønner veier 840 kg. Hvor mange kg skal sikringen tåle bakover?',
         ans:420, tol:1, h:'Vekt × 0,5', f:'840 × 0,5 = 420 kg.'},
        {k:'mc', tema:'Betongrør', s:'Lastsikringsheftet s. 3',
         q:'Hvorfor trenger et liggende betongrør kiler?',
         o:['For å gjøre det lettere','For at det ikke skal rulle','For at stroppen skal bli strammere','For å øke vekten'], r:1,
         h:'Røret er rundt.',
         f:'Rund last kan rulle selv om friksjonen er god. Kilene stopper rullingen, og stroppene holder røret nede.'},
        {k:'mc', tema:'IBC', s:'Lastsikringsheftet s. 5',
         q:'Overfallsstroppen ligger rett på stålburet til en IBC. Hva er problemet?',
         o:['Ingenting','Buret kan bøyes, og stroppen kan bli kuttet av skarpe kanter','Stroppen blir for lang','IBC-en blir tyngre'], r:1,
         h:'Stålburet er tynt og har kanter.',
         f:'Kraften kan bøye buret, og skarpe kanter kan kutte stroppen. Bruk kantbeskytter eller fest stroppen slik produsenten anbefaler.'},
        {k:'mc', tema:'Plasttønner', s:'Lastsikringsheftet s. 5',
         q:'Fire tønner står tett i en blokk. Hvorfor legger du kantprofil eller et brett oppå før du strammer?',
         o:['For at blokken skal se pen ut','For at stroppen skal presse på alle tønnene, ikke bare på kantene','For å gjøre lasten lettere','For å slippe å stramme'], r:1,
         h:'Tenk på hvordan kraften fordeles.',
         f:'Kantprofilen fordeler kraften fra stroppen, slik at alle tønnene holdes nede og ingen blir presset skjevt.'},
        {k:'mc', tema:'Planlegging', s:'Lastsikringsheftet s. 8',
         q:'Du har regnet ut 3 stropper fremover, 1 sideveis og 1 bakover med overfallssurring. Hvor mange bruker du?',
         o:['1','3','5','Gjennomsnittet, 2'], r:1,
         h:'Siste punkt på side 8.',
         f:'Du bruker det høyeste antallet, altså 3 stropper. Da er alle retninger sikret.'},
        {k:'mc', tema:'Planlegging', s:'Lastsikringsheftet s. 6',
         q:'Hvilken plassering gir oftest færrest stropper?',
         o:['Midt på planet med luft rundt','Tett inntil framveggen','Helt bakerst','På skrå'], r:1,
         h:'Hva er den beste sikringsmetoden?',
         f:'Blokkering mot framveggen tar kreftene fremover. Da trenger du bare sikre sideveis og bakover.'}
       ]},
      {type:'bank', id:'t9-del4', lenker:true, nivaa:3, kilde:'Kilde', tittel:'Del 4 – Ekspert: oppdrag og feilsøking',
       intro:'Større oppdrag med flere kolli, begrenset plass og feilsøking. Begrunn valgene med heftet, og vis utregningene.',
       oppg:[
        {k:'open', tema:'Oppdrag', s:'Lastsikringsheftet s. 6–7, 14, 18–19',
         q:'OPPDRAG: TRE IBC-ER – TO PLASSERINGER\na) Sett tre IBC-er mot framveggen og sikre dem kun med overfallssurring.\nb) Sett dem midt på planet og sikre dem med færrest mulig stropper.\nLag skisse, regn ut, gjennomfør og ta bilder av begge.\n\nSkriv: Hvilken plassering var best, og hvorfor?',
         f:'Godkjent når\n• begge plasseringene har skisse, utregning og bilder\n• a) viser at framveggen tar kreftene fremover, og at overfallsstroppene bare må sikre sideveis og bakover\n• b) bruker en metode som sikrer fremover, for eksempel grime eller loopsurring, og ikke bare overfallssurring\n• du sammenligner antall stropper og tid, og begrunner hvilken plassering du ville valgt som sjåfør.'},
        {k:'open', tema:'Oppdrag', s:'Lastsikringsheftet s. 6–7',
         q:'OPPDRAG: FIRE IBC-ER PÅ LITEN PLASS\nDere har bare et område på 240 × 80 cm på lasteplanet.\na) Last fire IBC-er mot framveggen og sikre dem kun med overfallssurring.\nb) Last dem midt på planet og sikre dem med færrest mulig stropper.\nLag skisse, og vis hvordan dere løste plassproblemet.',
         f:'Godkjent når\n• skissen viser hvordan IBC-ene får plass (de kan stå to og to i lengderetningen, eller stables tomme hvis det er tillatt)\n• dere har vurdert tipping og om det er trygt å stable\n• hver plassering har utregning og bilder\n• dere forklarer valgene og hva som var vanskelig. Dette er et oppdrag der det er flere riktige løsninger.'},
        {k:'open', tema:'Oppdrag', s:'Lastsikringsheftet s. 4–14',
         q:'OPPDRAG: SEKS BETONGLODD\nSeks betonglodd på trepall skal sikres. Hvert lodd veier 1300 kg.\na) Fritt midt på planet.\nb) Inntil framveggen.\nMålet er færrest mulig stropper. Skriv hvilke metoder du bruker, antall stropper og hvorfor sikringen er godkjent.',
         f:'Godkjent når\n• totalvekten er 7800 kg, og kreftene er regnet ut (6240 kg fremover, 3900 kg sideveis og bakover)\n• μ 0,45 er brukt for trepall mot kryssfiner\n• a) viser at overfallssurring alene gir svært mange stropper fremover (0,81 t per stropp), og at grime eller loopsurring er bedre\n• b) viser at framveggen tar kreftene fremover, og at du bare trenger å sikre sideveis og bakover\n• EU BPG-regelen om minst én surring per 4 tonn er sjekket.'},
        {k:'open', tema:'Oppdrag', s:'Lastsikringsheftet, hele',
         q:'OPPDRAG: MAKS NYTTELAST\nFlaket skal lastes så nær maks nyttelast (11 450 kg) som mulig. Bruk betonglodd, betongrør, IBC-er og tønner. Lasten skal være jevnt fordelt.\nLag lasteplan med skisse og vekter, sikre lasten og dokumenter.\n\nSkriv: Hvor mye last fikk dere med? Ble det endringer fra planen?',
         f:'Godkjent når\n• lasteplanen har en liste over all last med vekt og utregning, og summen er under 11 450 kg\n• lasten er jevnt fordelt, med tyngste last nederst og nærmest midten\n• hver del av lasten er sikret med begrunnelse og riktig metode\n• bildene viser ferdig sikret last\n• dere har vurdert hva som kunne vært gjort bedre.'},
        {k:'open', tema:'Feilsøking', s:'Lastsikringsheftet, hele',
         q:'FEILSØK EN ANNEN GRUPPES LAST\nLæreren eller en annen gruppe har sikret en last med minst tre feil.\nFinn feilene, ta bilde av hver feil, og forklar hva som er galt og hvordan det skal rettes.',
         f:'Godkjent når du har funnet minst tre feil med bilde og forklaring. Typiske feil:\n• vridd eller knyttet stropp\n• stropp mot skarp kant uten kantbeskytter\n• for liten vinkel (under 30°)\n• luft mellom last og framvegg\n• løs stropp eller strammer som ligger mot lasten\n• stropp med skadet eller manglende merkelapp\n• rund last uten kiler.\nForklaringen viser til riktig side i heftet.'},
        {k:'open', tema:'Instruksjon', s:'NDLA-film: Hvordan tre en lastestropp', film:{tittel:N.tre[0], url:NDLA_R + N.tre[1]},
         q:'LAG EN INSTRUKSJONSFILM\nLag en film på maks 2 minutter som lærer en Vg1-elev å tre, stramme og løsne en lastestropp trygt.\nFilmen skal ha et HMS-tips og en vanlig feil som du viser hvordan man unngår.',
         f:'Godkjent når filmen\n• viser stegene i riktig rekkefølge\n• forklarer med egne ord og fagord (strammer, aksel, forspenning, LC)\n• har minst ett HMS-tips og én vanlig feil\n• er tydelig og kort nok til at en Vg1-elev kan følge den.'},
        {k:'open', tema:'Oppdrag', s:'Lastsikringsheftet s. 26',
         q:'OPPDRAG: BLANDET LAST\nLast ett betonglodd, ett betongrør og to tønner på samme bil.\nPlanlegg rekkefølge og plassering, sikre hver del og dokumenter.\n\nSkriv: Hvorfor valgte du denne rekkefølgen?',
         f:'Godkjent når\n• tung last står nærmest framveggen og lavt, og lett last står bakerst\n• hver lasttype er sikret med riktig metode: blokkering eller overfall for loddet, kiler og stropper for røret, blokk med kantprofil for tønnene\n• utregningene er gjort for hver del\n• rekkefølgen er begrunnet med vektfordeling og at det skal være lett å losse.'},
        {k:'mc', tema:'Feilsøking', s:'Lastsikringsheftet s. 25',
         q:'En medelev har brukt 4000 kg (bruddstyrke) i stedet for LC 1600 daN i utregningen. Hva blir følgen?',
         o:['Han bruker for mange stropper','Han bruker for få stropper, og lasten er ikke sikret nok','Det har ingen betydning','Stroppene ryker med en gang'], r:1,
         h:'Hvilket tall er størst?',
         f:'Bruddstyrken er mye høyere enn LC. Da tror han hver stropp tåler mer enn den gjør, og han bruker for få.'},
        {k:'mc', tema:'Feilsøking', s:'Lastsikringsheftet s. 6',
         q:'Betongloddet står 30 cm fra framveggen. Gruppen har regnet som om det er blokkert. Hva er feilen?',
         o:['Ingen feil, 30 cm er nært nok','Lasten kan skli og slå i framveggen. Den regnes ikke som blokkert','Framveggen er for sterk','De har for mange stropper'], r:1,
         h:'Blokkering krever at lasten står tett.',
         f:'Med luft er lasten ikke blokkert. Den kan få fart og slå inn i veggen. Fyll luften eller sikre med stropper fremover.'},
        {k:'mc', tema:'Feilsøking', s:'Lastsikringsheftet s. 9',
         q:'Tabellen sier at lasten ikke glir sideveis på gummimatte. Gruppen bruker derfor ingen stropper. Hva sier du?',
         o:['Det er riktig','Lasten kan likevel vandre på grunn av risting. EU BPG anbefaler minst én surring per 4 tonn','Det er bare galt om vinteren','De må bruke kjetting'], r:1,
         h:'Side 9.',
         f:'Lasten kan bevege seg på grunn av risting. EU BPG anbefaler én surring per 4 tonn gods, også når tabellen sier «glir ikke».'},
        {k:'mc', tema:'Feilsøking', s:'Lastsikringsheftet s. 16',
         q:'En gruppe har sikret en last med bare ett loopsurringspar. Hva er feil?',
         o:['Ingenting','Lasten skal alltid sikres med minst to loopsurringspar','Loopsurring er ikke lov','De skulle brukt tre stropper'], r:1,
         h:'Side 16, store bokstaver.',
         f:'Heftet krever minst to loopsurringspar. Med bare ett par kan lasten vri seg.'},
        {k:'mc', tema:'Vurdering', s:'Lastsikringsheftet s. 6–8',
         q:'Seks betonglodd (7,8 t) står midt på planet. Overfallssurring gir 0,81 t per stropp fremover. Hva er den beste løsningen?',
         o:['Bruke 10 overfallsstropper','Flytte lasten inntil framveggen og sikre sideveis og bakover','Kjøre sakte','Bruke halvparten av stroppene'], r:1,
         h:'7,8 / 0,81 gir mange stropper.',
         f:'7,8 / 0,81 = 9,6, altså 10 stropper fremover. Blokkering mot framveggen er raskere, tryggere og gir mye færre stropper.'},
        {k:'num', tema:'Oppdrag', s:'Lastsikringsheftet s. 4', u:'kg',
         q:'Seks betonglodd veier 1300 kg hver. Hvor mange kg skal sikringen tåle fremover?',
         ans:6240, tol:1, h:'6 × 1300 × 0,8', f:'6 × 1300 = 7800 kg. 7800 × 0,8 = 6240 kg.'},
        {k:'num', tema:'Oppdrag', s:'Formelark', u:'kg',
         q:'Dere har lastet 4 betonglodd à 1730 kg og 2 IBC-er med diesel à 900 kg. Hvor mange kg kan dere fortsatt laste før dere når 11 450 kg?',
         ans:2730, tol:1, h:'Summer lasten og trekk fra 11 450.', f:'4 × 1730 = 6920 kg. 2 × 900 = 1800 kg. Sum 8720 kg. 11 450 – 8720 = 2730 kg.'}
       ]}
    ]
  }
  ]
});
})();
