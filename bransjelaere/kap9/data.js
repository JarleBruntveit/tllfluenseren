/* =====================================================================
   KAPITTELDATA – Bransjelære kap 9 Økonomiske kalkyler og prisberegning
   Alle tekster, oppgaver, tall og case er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk) og
   NDLA-emnet «Økonomiske kalkyler og prisberegninger» (lenket til, ikke kopiert).
   Ingenting er kopiert fra bøkene. Tallene i oppgavene og fraktregulativet er laget for øving.
   Øvelsesbanken (t6) er generert med et skript, slik at alle svar er regnet riktig.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift).
   Tverrfaglig kobling: BL kap 1 (økonomisk styring), TLL kap 1 (lastemeter og pallplasser), Matematikk.
   Presiseringer: Merverdiavgiften er 25 % på godstransport og 12 % på persontransport.
   Vi regner bidragskalkylen uten mva. (boka bruker priser med mva. i ett eksempel).
   ===================================================================== */
(function(){
const NDLA_B = 'https://ndla.no/r/bransjelare-tp-tol-vg2---beta/';
const NDLA_R = 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/';
const SUBJ = 'https://ndla.no/subject:1:67a5a464-ee5b-4b21-b383-fb744460dce4/topic:571782ad-7fb8-4e22-af3c-1bb0f8b7a9d1/topic:69a748b6-87f9-4ee4-a8b2-1483081b4b36/';
const N = {
  emne:      ['Økonomiske kalkyler og prisberegninger', 'https://ndla.no/e/bransjelare-tp-tol-vg2---ressurssamling/okonomiske-kalkyler-og-prisberegninger/a36ee8e1da', 'Emne'],
  kalkyler:  ['Kalkyler', NDLA_R + 'kalkyler/b074279502', 'Fagstoff'],
  selvkost:  ['Eksempel på en selvkostkalkyle', NDLA_B + 'eksempel-pa-en-selvkostkalkyle/fc9e5224e7', 'Fagstoff'],
  prising:   ['Prising (oppgave: ni europaller)', NDLA_R + 'prising/9e0b7dfcbb', 'Oppgave'],
  parti:     ['Prising av partigods', SUBJ + 'resource:1:195894', 'Fagstoff'],
  konteiner: ['Prising av hel konteiner', SUBJ + 'resource:1:106133', 'Fagstoff'],
  person:    ['Prising av persontransport', NDLA_B + 'prising-av-persontransport/7a69fca1dd', 'Fagstoff'],
  turbil:    ['Prising av turbiltransport', NDLA_B + 'prising-av-turbiltransport/10ca36299d', 'Fagstoff']
};

/* ---------- Koblinger til andre sider ---------- */
const BL1 = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Mer om økonomi:</b> Budsjett, regnskap og økonomisk styring av en hel bedrift lærer du i <a href="/bransjelaere/kap1/">Bransjelære kapittel 1 Etablering og ledelse →</a></div>`;
const KAP1 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med TLL.</b> Europaller, pallplasser og lastemeter bruker du også på lageret. Se <a href="/transport-logistikk-lofteoperasjoner/kap1/">TLL kapittel 1 Lager og terminal →</a></div>`;
const OB = `<div class="panel" style="border-left:5px solid #f2b84b"><b>Vil du øve mer?</b> I <a href="#/t6">Øvelsesbanken</a> finner du over hundre regneoppgaver med hint og fasit – fra kostnad per km til lastemeter og fraktregulativ.</div>`;

/* Fraktregulativet til øvelsesbanken – egne tall laget for øving */
const REGULATIV = `<h3 style="font-size:20px;margin-top:0">Ryfylke Nærfrakts fraktregulativ (øvingstall)</h3>
  <p class="small muted">Finn sonen i sonetabellen og vektgruppen i frakttabellen. Prisene er uten mva.</p>
  <div style="display:flex;flex-wrap:wrap;gap:18px">
  <table style="border-collapse:collapse;font-size:15px;margin-bottom:8px"><caption style="font-weight:700;text-align:left;padding-bottom:4px">Sonetabell fra Stavanger</caption><tr><th style="border:1px solid #9aa3ab;padding:5px 8px;background:rgba(242,184,75,.18)">Til</th><th style="border:1px solid #9aa3ab;padding:5px 8px;background:rgba(242,184,75,.18)">Sone</th></tr>
    <tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">Sandnes</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">1</td></tr><tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">Egersund</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">2</td></tr><tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">Haugesund</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">2</td></tr>
    <tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">Bergen</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">4</td></tr><tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">Kristiansand</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">4</td></tr><tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">Oslo</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">6</td></tr><tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">Trondheim</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">6</td></tr></table>
  <table style="border-collapse:collapse;font-size:15px;margin-bottom:8px"><caption style="font-weight:700;text-align:left;padding-bottom:4px">Frakttabell (kr per kolli)</caption><tr><th style="border:1px solid #9aa3ab;padding:5px 8px;background:rgba(242,184,75,.18)">Sone</th><th style="border:1px solid #9aa3ab;padding:5px 8px;background:rgba(242,184,75,.18)">0–10 kg</th><th style="border:1px solid #9aa3ab;padding:5px 8px;background:rgba(242,184,75,.18)">10,1–25 kg</th><th style="border:1px solid #9aa3ab;padding:5px 8px;background:rgba(242,184,75,.18)">25,1–50 kg</th><th style="border:1px solid #9aa3ab;padding:5px 8px;background:rgba(242,184,75,.18)">50,1–100 kg</th></tr>
    <tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">1</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">89</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">119</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">159</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">219</td></tr>
    <tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">2</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">99</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">129</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">169</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">229</td></tr>
    <tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">3</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">115</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">145</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">185</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">245</td></tr>
    <tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">4</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">129</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">159</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">199</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">259</td></tr>
    <tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">5</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">145</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">175</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">215</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">275</td></tr>
    <tr><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">6</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">159</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">189</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">229</td><td style="border:1px solid #9aa3ab;padding:5px 8px;text-align:center">289</td></tr></table>
  </div>
  <h3 style="font-size:20px">Huskelapp</h3>
  <ul class="reslist">
    <li><span class="tag">Per km</span><span>Faste kostnader per km = faste kostnader per år : km per år</span></li>
    <li><span class="tag">Diesel</span><span>Liter per mil × pris per liter : 10 = kr per km</span></li>
    <li><span class="tag">Pris</span><span>Selvkost + fortjeneste = pris uten mva. Pris uten mva. × 1,25 (gods) eller × 1,12 (person)</span></li>
    <li><span class="tag">DB</span><span>Dekningsbidrag = pris − variable kostnader</span></li>
    <li><span class="tag">Last</span><span>1 europall = 0,4 lastemeter. Fraktberegningsvekt = lastemeter × kg per lm. Den største av virkelig vekt og beregnet vekt gjelder.</span></li>
  </ul>`;

/* ---------- Forklaringstegninger – egne SVG-er ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const blokk = (x, y, w, h, fill, stroke, tekst, fs = 13) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${F.ink}">${tekst}</text>`;
const FIGUR = {
  t2: { tekst: 'Selvkostkalkylen bygges nedenfra: faste og variable kostnader (og eventuelle særkostnader) blir selvkost. Så legger du på fortjeneste og til slutt merverdiavgift.',
    svg: `<svg viewBox="0 0 600 250" ${S} role="img" aria-label="Stablet søyle med faste kostnader, variable kostnader, særkostnader, fortjeneste og merverdiavgift"><rect width="600" height="250" fill="#fff"/>
      ${blokk(60, 180, 200, 50, F.blaL, F.bla, 'Faste kostnader')}
      ${blokk(60, 120, 200, 60, F.blaL, F.bla, 'Variable kostnader')}
      ${blokk(60, 100, 200, 20, F.blaL, F.bla, 'Særkostnader', 11)}
      ${blokk(60, 75, 200, 25, F.gronnL, F.gronn, 'Fortjeneste', 12)}
      ${blokk(60, 20, 200, 55, F.gulL, F.gul, 'Merverdiavgift')}
      <g stroke="${F.ink}" stroke-width="2" fill="none"><path d="M272 100h8v130h-8M287 75h8v155h-8M302 20h8v210h-8"/></g>
      <text x="330" y="165" font-size="13" fill="${F.ink}"><tspan font-weight="800">Selvkost</tspan> = det oppdraget koster deg</text>
      <text x="330" y="90" font-size="13" fill="${F.ink}"><tspan font-weight="800">Pris uten mva.</tspan> = selvkost + fortjeneste</text>
      <text x="330" y="45" font-size="13" fill="${F.ink}"><tspan font-weight="800">Pris med mva.</tspan> (25 % gods, 12 % person)</text></svg>` },
  t4: { tekst: 'En semitrailer har 13,6 lastemeter. Europaller kan stå tre i bredden (tar 1,2 m) eller to på tvers (tar 0,8 m). Begge deler gir 0,4 lastemeter per pall.',
    svg: `<svg viewBox="0 0 600 200" ${S} role="img" aria-label="Lasteplan sett ovenfra med europaller tre i bredden og to på tvers"><rect width="600" height="200" fill="#fff"/>
      <rect x="20" y="40" width="560" height="100" fill="#f4f6f8" stroke="${F.ink}" stroke-width="2"/>
      ${[0,1,2].map(i => `<rect x="44" y="${44 + i * 32}" width="48" height="30" fill="${F.gulL}" stroke="${F.gul}" stroke-width="2"/>`).join('')}
      ${[0,1].map(i => `<rect x="150" y="${44 + i * 48}" width="32" height="46" fill="${F.blaL}" stroke="${F.bla}" stroke-width="2"/>`).join('')}
      <path d="M44 150h48M150 150h32" stroke="${F.ink}" stroke-width="2"/>
      <text x="68" y="166" text-anchor="middle" font-size="12" fill="${F.ink}">1,2 m</text><text x="166" y="166" text-anchor="middle" font-size="12" fill="${F.ink}">0,8 m</text>
      <text x="68" y="30" text-anchor="middle" font-size="12" fill="${F.ink}">3 paller i bredden</text>
      <text x="166" y="30" text-anchor="middle" font-size="12" fill="${F.ink}">2 på tvers</text>
      <text x="390" y="88" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Begge deler: 1 europall = 0,4 lm</text><text x="390" y="110" text-anchor="middle" font-size="12" fill="${F.gra}">1,2 m : 3 = 0,4 m · 0,8 m : 2 = 0,4 m</text></svg>` }
};

TLL.registrer({
  id: 'bl-kap9',
  fag: 'Bransjelære',
  nr: 9,
  tittel: 'Økonomiske kalkyler og prisberegning',
  kortTittel: 'Kalkyler og pris',
  oppsett: 'fokus',
  ingress: 'Hva koster det egentlig å kjøre en tur – og hva bør kunden betale? Du lærer faste og variable kostnader, selvkostkalkyle og bidragskalkyle, merverdiavgift, fraktregulativ, lastemeter og fraktberegningsvekt. Øvelsesbanken gir deg regnetrening hele året.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'gjøre enkle økonomiske beregninger og vurdere hvilke faktorer som har betydning for prisfastsettelse av oppdrag' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Øvelsesbanken oppdages automatisk. */
  fastePoster: {
    spill: '/spill/kjapt/?k=bl-kap9',
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:9'
  },
  exitTicket: [
    'Gi ett eksempel på en fast og én variabel kostnad for en lastebil.',
    'Selvkost er 2 000 kr og fortjenesten 10 %. Hva er prisen med 25 % mva.?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    laerebok: 'Bransjelære, kapittel 9 (s. 257–270)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 9',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Økonomiske kalkyler og prisberegninger» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Kostnader og kalkyler',
    kort: 'Faste, variable og særkostnader – og forskjellen på forkalkyle, etterkalkyle, selvkostkalkyle og bidragskalkyle.',
    bok: 'Bransjelære 9.1–9.2 (s. 258–260)',
    mal: ['skille mellom faste kostnader, variable kostnader og særkostnader','forklare hva en forkalkyle og en etterkalkyle er','forklare forskjellen på selvkostkalkyle og bidragskalkyle'],
    punkter: [
      'I små transportbedrifter må både daglig leder og sjåfører kunne regne på hva et oppdrag koster.',
      '<b>Faste kostnader</b> må betales uansett hvor mye bilen kjører: lønn til fast ansatte og sosiale kostnader, forsikring, vektårsavgift, renter og avskrivninger.',
      '<b>Variable kostnader</b> øker med kjøringen: diesel, dekk, olje og service.',
      '<b>Særkostnader</b> gjelder bare ett bestemt oppdrag: ferje, bom og bru.',
      'En <b>forkalkyle</b> lages før oppdraget for å finne prisen. En <b>etterkalkyle</b> sammenligner med det som faktisk skjedde, så du kan justere neste gang.',
      '<b>Selvkostkalkyle</b>: alle kostnader + fortjeneste = pris. <b>Bidragskalkyle</b>: pris − variable kostnader = <b>dekningsbidrag</b>, som skal dekke faste kostnader og gi fortjeneste.'
    ],
    ekstra: BL1,
    ndla: [N.kalkyler, N.emne, ['Tverrfaglig: Fra lærlinglønn til første leilighet', 'https://tllfluenseren.no/fellesfag/tverrfaglig/personlig-okonomi/', 'Tverrfaglig']],
    arbeidsbok: 'Oppgavene til 9.1 og 9.2',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Sjåføren som regner', tekst:['En sjåfør som forstår hva en tur koster, tar bedre valg – om kjørestil, ruter og tomgang.','Mange som starter egen transportbedrift, gjør det fordi de har lært å regne på oppdragene.','Økonomi er ikke bare for kontoret.'], sporsmal:['Hva tror du en lastebil koster i drift per dag?','Hvordan kan kjørestilen din påvirke kostnadene?'], handling:'Spør en sjåfør eller disponent hva diesel og dekk koster for bilene deres.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: kostnader', kort:[
        ['Fast kostnad','Kostnad som må betales uansett hvor mye du kjører.'],
        ['Variabel kostnad','Kostnad som øker når du kjører mer.'],
        ['Særkostnad','Kostnad som bare gjelder ett oppdrag, som ferje og bom.'],
        ['Selvkost','Summen av alle kostnadene ved oppdraget.'],
        ['Fortjeneste','Det bedriften tjener utover kostnadene.'],
        ['Forkalkyle','Beregning av kostnad og pris før oppdraget.'],
        ['Etterkalkyle','Sammenligning med de faktiske tallene etter oppdraget.'],
        ['Dekningsbidrag','Pris minus variable kostnader.'],
        ['Merverdiavgift','Avgift til staten som legges på prisen (mva.).']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Kostnadene', sp:[
        { q:'Hvilken er en fast kostnad?', a:['Bilforsikring','Diesel','Dekkslitasje','Ferjebillett'], r:0, f:'Forsikringen betales per år uansett kjørelengde.' },
        { q:'Hvilken er en variabel kostnad?', a:['Diesel','Vektårsavgift','Lønn til fast ansatt','Renter på billånet'], r:0, f:'Dieselforbruket øker med kilometerne.' },
        { q:'Hva er en særkostnad?', a:['En kostnad som bare gjelder ett oppdrag, for eksempel ferje','En kostnad som er ekstra høy','Lønn','Merverdiavgift'], r:0, f:'Ferje, bom og bru på en bestemt tur.' },
        { q:'Hva er selvkost?', a:['Summen av alle kostnadene ved oppdraget','Prisen kunden betaler','Fortjenesten','Bare dieselen'], r:0, f:'Selvkost + fortjeneste = pris uten mva.' },
        { q:'Hva er dekningsbidrag?', a:['Pris minus variable kostnader','Pris minus alle kostnader','Faste kostnader','Merverdiavgift'], r:0, f:'Det skal dekke faste kostnader og gi fortjeneste.' },
        { q:'Når lager du en forkalkyle?', a:['Før oppdraget','Etter oppdraget','Ved årsslutt','Aldri'], r:0, f:'Forkalkylen brukes til å finne prisen.' }
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Fast, variabel eller særkostnad?', instr:'Sorter kostnadene for Ryfylke Nærfrakt.', kat:['Fast','Variabel','Særkostnad'], items:[
        ['Lønn og feriepenger til fast sjåfør',0,'Må betales uansett.'],
        ['Vektårsavgift',0,'Årsavgift.'],
        ['Kaskoforsikring',0,'Årlig premie.'],
        ['Diesel',1,'Følger kilometerne.'],
        ['Dekkslitasje',1,'Følger kilometerne.'],
        ['Service hver 30 000 km',1,'Kilometerstyrt.'],
        ['Ferje Mortavika–Arsvågen',2,'Bare på denne turen.'],
        ['Bompenger i Bergen',2,'Bare på denne turen.']
      ], f:'Spør deg selv: Betales det uansett? Øker det med km? Gjelder det bare denne turen?' },
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Kalkyler i praksis', sp:[
        { q:'Etter oppdraget viser det seg at dieselen kostet mye mer enn beregnet. Hva bør bedriften gjøre?', a:['Justere kalkylen før neste lignende oppdrag','Ingenting','Kreve penger tilbake fra kunden','Bytte sjåfør'], r:0, f:'Det er hele poenget med etterkalkylen.' },
        { q:'Bilen står stille en uke på grunn av lite oppdrag. Hvilke kostnader løper likevel?', a:['De faste – lønn, forsikring, avgifter og renter','De variable – diesel og dekk','Ingen kostnader','Bare ferje'], r:0, f:'Derfor er det dyrt med lite oppdrag.' },
        { q:'Hvilken kalkyle passer når kunden sier «konkurrenten tar 1 300 kr»?', a:['Bidragskalkyle – prisen er gitt av markedet','Selvkostkalkyle','Ingen kalkyle','Etterkalkyle'], r:0, f:'Du sjekker om prisen dekker variable kostnader og gir et bidrag.' },
        { q:'Hva er dekningsbidraget når prisen er 1 500 kr og de variable kostnadene 1 100 kr?', a:['400 kr','2 600 kr','1 100 kr','1 500 kr'], r:0, f:'1 500 − 1 100 = 400 kr.' },
        { q:'Hvorfor er lønn til en fast ansatt sjåfør en fast kostnad?', a:['Den må betales selv om bilen ikke kjører','Fordi sjåføren alltid kjører like mye','Fordi den er lav','Det er den ikke'], r:0, f:'Lønn til timeansatte per oppdrag kan derimot være variabel.' },
        { q:'Hva er riktig rekkefølge i en selvkostkalkyle?', a:['Kostnader → selvkost → fortjeneste → pris uten mva. → mva. → pris med mva.','Mva. → fortjeneste → kostnader','Pris → kostnader → mva.','Fortjeneste → mva. → kostnader'], r:0, f:'Mva. legges alltid på til slutt.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder kalkylen', sp:[
        { q:'Hvorfor er det farlig å glemme en fast kostnad, for eksempel bedriftshelsetjeneste, i kalkylen?', a:['Alle priser blir litt for lave, og over et år kan det bli et stort tap','Det er ikke farlig','Fordi kunden merker det','Fordi mva. blir feil'], r:0, f:'Små feil i hver pris blir store over mange oppdrag.' },
        { q:'Hvorfor kan to like turer ha ulik selvkost?', a:['Ulik rute, ferje, bom, vær og trafikk gir ulike variable og særkostnader','Det kan de ikke','Fordi mva. varierer','Fordi kunden er ulik'], r:0, f:'Kalkylen må tilpasses oppdraget.' },
        { q:'Hva er den viktigste grunnen til at bedrifter tar etterkalkyle?', a:['For å lære og prise riktigere neste gang','For å straffe sjåføren','For å slippe skatt','Fordi loven sier det'], r:0, f:'Kalkyler bygger på anslag – etterkalkylen viser om anslagene holdt.' },
        { q:'Hvilken faktor påvirker prisen på et oppdrag MEST for en liten bedrift med høye faste kostnader?', a:['Hvor mange km bilen kjører per år, fordi de faste kostnadene fordeles på dem','Fargen på bilen','Tidspunktet for fakturering','Navnet på kunden'], r:0, f:'Lav utnyttelse gir høy kostnad per km.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Hva koster en tur?', q:'Lag en liste over alle kostnadene du kan tenke deg for en tur med vogntog fra Stavanger til Bergen. Merk hver kostnad som fast, variabel eller særkostnad.', punkter:[
        'Kostnader ved bilen',
        'Kostnader ved sjåføren',
        'Kostnader ved ruta (ferje, bom)',
        'Kostnader på kontoret',
        'Hvilken kostnad tror du er størst?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Selvkostkalkyle for et oppdrag',
    figur: FIGUR.t2,
    kort: 'Regn ut kostnad per kilometer, legg på fortjeneste og merverdiavgift – og finn prisen på et transportoppdrag.',
    bok: 'Bransjelære 9.2 (s. 259–262)',
    mal: ['regne ut faste og variable kostnader per kilometer','regne ut selvkost for et oppdrag','legge på fortjeneste og riktig merverdiavgift'],
    punkter: [
      '<b>Faste kostnader per km</b> = faste kostnader per år : antall km bilen kjører per år.',
      'Jo mer bilen kjører i året, jo <b>lavere</b> blir de faste kostnadene per km. Derfor må årlig kjørelengde anslås så riktig som mulig.',
      '<b>Variable kostnader per km</b>: diesel (liter per mil × pris : 10) + dekk + olje + service.',
      '<b>Selvkost</b> for turen = (faste + variable kostnader per km) × antall km + særkostnader.',
      '<b>Pris uten mva.</b> = selvkost + fortjeneste (ofte som prosent av selvkost).',
      '<b>Pris med mva.</b> = pris uten mva. × 1,25 for godstransport, eller × 1,12 for persontransport.',
      'Lønnskostnaden består av mer enn lønna: feriepenger, pensjon, sykelønn og <b>arbeidsgiveravgift</b> kommer i tillegg.'
    ],
    ekstra: OB,
    ndla: [N.selvkost, N.kalkyler, N.konteiner],
    arbeidsbok: 'Oppgavene til selvkostkalkylen i 9.2',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Riktig pris er rettferdig', tekst:['En for lav pris kan se snill ut, men den kan gjøre at bedriften ikke klarer å betale lønn eller vedlikehold.','En for høy pris gjør at kundene går et annet sted.','Å regne riktig er å ta ansvar for både kunden, kollegene og bedriften.'], sporsmal:['Hva kan skje med sikkerheten hvis en transportbedrift priser seg for lavt?','Hvordan kan du vite om en pris er rimelig?'], handling:'Regn ut hva diesel koster per km for en bil som bruker 3 liter per mil.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: selvkost', kort:[
        ['Faste kostnader per km','Faste kostnader per år delt på km per år.'],
        ['Variable kostnader per km','Diesel, dekk, olje og service per km.'],
        ['Liter per mil','Dieselforbruk per 10 km.'],
        ['Arbeidsgiveravgift','Avgift arbeidsgiver betaler av lønna.'],
        ['Påslag','Prosent som legges på selvkost som fortjeneste.'],
        ['Pris uten mva.','Selvkost + fortjeneste.'],
        ['× 1,25','Slik legger du 25 % mva. på godstransport.'],
        ['× 1,12','Slik legger du 12 % mva. på persontransport.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Regnereglene', sp:[
        { q:'Hvordan finner du faste kostnader per km?', a:['Faste kostnader per år : km per år','Faste kostnader × km','Diesel : km','Pris : km'], r:0, f:'Fordel den faste kostnaden på alle kilometerne.' },
        { q:'Hvor mange km er en mil?', a:['10 km','1 km','100 km','1,6 km'], r:0, f:'I Norge er en mil 10 km.' },
        { q:'Hvordan legger du 25 % mva. på 1 000 kr?', a:['1 000 × 1,25 = 1 250 kr','1 000 + 25 = 1 025 kr','1 000 × 25 = 25 000 kr','1 000 : 1,25 = 800 kr'], r:0, f:'Gang med 1,25.' },
        { q:'Hva er mva.-satsen for godstransport?', a:['25 %','12 %','15 %','0 %'], r:0, f:'Persontransport har 12 %.' },
        { q:'Hva skjer med faste kostnader per km når bilen kjører mer?', a:['De går ned','De går opp','De er like','De forsvinner'], r:0, f:'Samme beløp fordeles på flere km.' },
        { q:'Hva legger du på selvkost for å få pris uten mva.?', a:['Fortjeneste','Merverdiavgift','Arbeidsgiveravgift','Ingenting'], r:0, f:'Mva. kommer til slutt.' }
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Regn på oppdraget', sp:[
        { q:'Faste kostnader er 500 000 kr i året, og bilen kjører 100 000 km. Hva er faste kostnader per km?', a:['5 kr','50 kr','0,50 kr','500 kr'], r:0, f:'500 000 : 100 000 = 5 kr per km.' },
        { q:'Bilen bruker 3 liter per mil. Diesel koster 20 kr per liter. Hva er dieselkostnaden per km?', a:['6 kr','60 kr','0,60 kr','23 kr'], r:0, f:'3 × 20 = 60 kr per mil = 6 kr per km.' },
        { q:'Totale kostnader er 14 kr per km. Turen er 150 km. Hva er selvkost?', a:['2 100 kr','164 kr','1 400 kr','21 000 kr'], r:0, f:'14 × 150 = 2 100 kr.' },
        { q:'Selvkost er 2 000 kr. Fortjenesten er 10 %. Hva er prisen uten mva.?', a:['2 200 kr','2 010 kr','2 500 kr','200 kr'], r:0, f:'2 000 × 1,10 = 2 200 kr.' },
        { q:'Prisen uten mva. for et godsoppdrag er 2 200 kr. Hva er prisen med mva.?', a:['2 750 kr','2 464 kr','2 225 kr','1 760 kr'], r:0, f:'2 200 × 1,25 = 2 750 kr.' },
        { q:'Selvkost er 1 800 kr, og det er 300 kr i ferje på turen som ikke er tatt med. Hva er riktig selvkost?', a:['2 100 kr','1 500 kr','1 800 kr','2 400 kr'], r:0, f:'Særkostnader legges til: 1 800 + 300 = 2 100 kr.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Finn feilen', sp:[
        { q:'En elev regner 25 % mva. på et turbiloppdrag. Hva er feil?', a:['Persontransport har 12 % mva.','Ingenting','Mva. skal trekkes fra','Turbil er fritatt for mva.'], r:0, f:'Godstransport 25 %, persontransport 12 %.' },
        { q:'En kalkyle bruker 100 000 km per år, men bilen kjører bare 60 000 km. Hva er konsekvensen?', a:['Faste kostnader per km er regnet for lavt, så prisene blir for lave','Prisene blir for høye','Ingenting','Bare dieselen blir feil'], r:0, f:'Faste kostnader per km blir 1,67 ganger høyere enn kalkulert.' },
        { q:'En elev legger på mva. før fortjenesten. Hvorfor er det feil?', a:['Mva. skal beregnes av prisen inkludert fortjeneste, og legges på til slutt','Det er riktig','Fortjeneste skal ikke være med','Mva. beregnes av lønna'], r:0, f:'Ellers blir både fortjeneste og mva. feil.' },
        { q:'En kunde har fått pris 2 500 kr inkl. mva. Han tror prisen uten mva. er 1 875 kr (25 % trukket fra). Hva er riktig?', a:['2 500 : 1,25 = 2 000 kr','1 875 kr','2 475 kr','3 125 kr'], r:0, f:'Del på 1,25 – ikke trekk fra 25 %.' }
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Pris til betongstasjonen', intro:'En betongstasjon i Sandnes ber Ryfylke Nærfrakt om pris på en tur til Hjelmeland, 80 km hver veg. Bilen har faste kostnader på 6 kr per km og variable kostnader på 9 kr per km. Ferja koster 600 kr tur–retur. Bilen må kjøre tom tilbake.', steg:[
        { q:'Hvor mange km skal du regne med?', valg:[
          { t:'160 km – bilen må tilbake, og den kjører tom', ok:true, f:'Tomkjøringen er en del av oppdraget.' },
          { t:'80 km', ok:false, f:'Da betaler ingen for turen tilbake.' },
          { t:'40 km', ok:false, f:'Det er halve vegen.' }
        ]},
        { q:'Hva blir selvkost?', valg:[
          { t:'(6 + 9) × 160 + 600 = 3 000 kr', ok:true, f:'15 × 160 = 2 400 + 600 = 3 000 kr.' },
          { t:'15 × 80 = 1 200 kr', ok:false, f:'Du har glemt returen og ferja.' },
          { t:'9 × 160 = 1 440 kr', ok:false, f:'Du har glemt faste kostnader og ferja.' }
        ]},
        { q:'Med 10 % fortjeneste og 25 % mva. – hva blir prisen?', valg:[
          { t:'3 000 × 1,10 × 1,25 = 4 125 kr', ok:true, f:'3 300 kr uten mva., 4 125 kr med mva.' },
          { t:'3 000 × 1,35 = 4 050 kr', ok:false, f:'Prosentene skal ganges etter hverandre, ikke legges sammen.' },
          { t:'3 300 kr', ok:false, f:'Det er uten mva.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Bidragskalkyle og dekningsbidrag',
    kort: 'Når markedet setter prisen: Lønner det seg å ta oppdraget, og hvor lav pris kan du gå ned til?',
    bok: 'Bransjelære 9.2 (s. 262–264). NB: Vi regner her uten mva.',
    mal: ['regne ut dekningsbidrag','vurdere om et oppdrag bør tas til en gitt pris','forklare hvorfor bidragskalkyle må brukes med forsiktighet'],
    punkter: [
      'I et marked med mange konkurrenter er det ofte <b>markedet</b> som bestemmer prisen.',
      '<b>Dekningsbidrag (DB) = pris − variable kostnader</b>. DB skal dekke de faste kostnadene og gi fortjeneste.',
      'Prisen må <b>aldri</b> være lavere enn de variable kostnadene. Da taper du penger på å kjøre.',
      'Har du <b>ledig kapasitet</b> (en bil som ellers ville stått), kan et oppdrag med positivt dekningsbidrag være bedre enn ingenting.',
      'Bidragskalkyle kan brukes for å vinne en <b>ny kunde</b> eller komme inn på et nytt marked.',
      'Men: Bruker du bare bidragskalkyle, får du <b>ikke dekket de faste kostnadene</b> på lang sikt. Da går bedriften med tap.'
    ],
    ekstra: OB,
    ndla: [N.kalkyler, N.emne],
    arbeidsbok: 'Oppgavene til bidragskalkylen i 9.2',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Si nei til dårlige oppdrag', tekst:['Det kan være fristende å si ja til alt for å holde bilene i gang.','Men et oppdrag som ikke dekker de variable kostnadene, gjør bedriften fattigere for hver kilometer.','Profesjonelle sier nei når regnestykket ikke går opp – og forklarer hvorfor.'], sporsmal:['Hvordan kan du si nei til en kunde på en høflig måte?','Når kan det likevel være lurt å ta et oppdrag med lavt dekningsbidrag?'], handling:'Skriv en høflig setning der du takker nei til en for lav pris.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: bidragskalkyle', kort:[
        ['Bidragskalkyle','Kalkyle der du starter med prisen og trekker fra variable kostnader.'],
        ['Dekningsbidrag','Pris minus variable kostnader.'],
        ['Markedspris','Prisen kundene er vant til å betale.'],
        ['Ledig kapasitet','En bil eller sjåfør som ellers ikke ville hatt oppdrag.'],
        ['Negativt dekningsbidrag','Prisen er lavere enn de variable kostnadene – tap på hver tur.'],
        ['Konkurranse','Flere bedrifter som vil ha den samme kunden.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Dekningsbidrag', sp:[
        { q:'Hvordan regner du ut dekningsbidrag?', a:['Pris minus variable kostnader','Pris minus faste kostnader','Pris pluss mva.','Faste minus variable kostnader'], r:0, f:'DB = pris − variable kostnader.' },
        { q:'Hva skal dekningsbidraget dekke?', a:['Faste kostnader og fortjeneste','Bare diesel','Merverdiavgift','Ingenting'], r:0, f:'Derfor heter det dekningsbidrag.' },
        { q:'Hva er det laveste en pris kan være på kort sikt?', a:['Lik de variable kostnadene','Null','Lik de faste kostnadene','Lik mva.'], r:0, f:'Under det taper du på å kjøre.' },
        { q:'Når passer bidragskalkyle best?', a:['Når markedet allerede har satt prisen og du har ledig kapasitet','Alltid','Aldri','Når du ikke kjenner kostnadene'], r:0, f:'Du sjekker om prisen gir et bidrag.' },
        { q:'Pris 1 200 kr, variable kostnader 800 kr. Hva er DB?', a:['400 kr','2 000 kr','800 kr','1 200 kr'], r:0, f:'1 200 − 800 = 400 kr.' },
        { q:'Hva betyr negativt dekningsbidrag?', a:['Du taper penger på hver tur','Du tjener mye','Du betaler mindre mva.','Ingenting'], r:0, f:'Prisen dekker ikke engang de variable kostnadene.' }
      ]},
      { type:'tf', id:'t3-tf', nivaa:2, tittel:'Sant eller usant: bidrag', ps:[
        ['Et oppdrag med positivt dekningsbidrag gir alltid fortjeneste.', false, 'DB må først dekke de faste kostnadene.'],
        ['Hvis bilen ellers ville stått stille, kan et lavt, men positivt DB være bedre enn ingenting.', true, 'De faste kostnadene løper uansett.'],
        ['En bedrift kan leve lenge på bare bidragskalkyler.', false, 'Da blir de faste kostnadene ikke dekket.'],
        ['Dekningsbidraget regnes ut før de faste kostnadene trekkes fra.', true, 'DB = pris − variable kostnader.'],
        ['Bidragskalkyle kan brukes for å vinne en ny kunde.', true, 'Men det bør være et bevisst og tidsbegrenset valg.'],
        ['Hvis prisen er lavere enn de variable kostnadene, bør du ta oppdraget for å holde sjåføren i arbeid.', false, 'Da taper du mer enn om bilen står.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Ta oppdraget?', sp:[
        { q:'Pris 1 350 kr, variable kostnader 988 kr, bilen er ledig. Bør du vurdere oppdraget?', a:['Ja – det gir 362 kr i dekningsbidrag','Nei – det gir tap','Nei – prisen er for høy','Ja – det gir 1 350 kr i fortjeneste'], r:0, f:'Bedre at bilen tjener 362 kr enn ingenting.' },
        { q:'Pris 900 kr, variable kostnader 1 000 kr. Hva gjør du?', a:['Takker nei – du taper 100 kr på turen','Tar det','Tar det to ganger','Kjører tom'], r:0, f:'Negativt DB.' },
        { q:'Pris 2 600 kr, variable 1 700 kr, turens andel av faste 700 kr. Hva gir oppdraget?', a:['200 kr i fortjeneste','900 kr i fortjeneste','Tap på 700 kr','Ingenting'], r:0, f:'DB 900 − faste 700 = 200 kr.' },
        { q:'Hvorfor sier boka at du sjelden får vite konkurrentens pris?', a:['Fordi kunder vanligvis ikke forteller det, så du må kjenne dine egne kostnader','Fordi det er ulovlig','Fordi alle har samme pris','Det sier den ikke'], r:0, f:'Egen kalkyle er det tryggeste grunnlaget.' },
        { q:'De faste kostnadene øker. Hva skjer med dekningsbidraget for et oppdrag?', a:['Det endrer seg ikke, men du trenger mer DB for å dekke de faste','Det øker','Det blir null','Det blir negativt'], r:0, f:'DB avhenger bare av pris og variable kostnader.' },
        { q:'Hvilket oppdrag gir best dekningsbidrag?', a:['Pris 3 000, variable 1 900','Pris 2 000, variable 1 200','Pris 4 000, variable 3 400','Pris 1 500, variable 1 100'], r:0, f:'DB: 1 100, 800, 600 og 400 kr.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder strategien', sp:[
        { q:'Hvorfor kan lave priser fra mange transportører være et problem for hele bransjen?', a:['Bedriftene får ikke dekket vedlikehold, lønn og sikkerhet, og useriøse aktører presser prisene','Det er bare bra for alle','Fordi kundene får for lite','Fordi staten får for mye mva.'], r:0, f:'Lave priser kan gå ut over sikkerhet og arbeidsvilkår.' },
        { q:'Ryfylke Nærfrakt vil inn på et nytt marked i Haugesund og tilbyr lav pris første halvår. Hva er risikoen?', a:['Kundene forventer samme lave pris senere','Ingen risiko','At de får for mye fortjeneste','At mva. blir feil'], r:0, f:'Det kan være vanskelig å øke prisen etterpå.' },
        { q:'Hva er den beste måten å bruke bidragskalkyle på?', a:['Som et bevisst valg for ledig kapasitet, med en plan for at faste kostnader blir dekket totalt','Som eneste kalkyle','Aldri','Bare for persontransport'], r:0, f:'Totalt over året må alle kostnader dekkes.' },
        { q:'En kunde vil ha fast avtale til en pris som akkurat dekker de variable kostnadene. Hva svarer du?', a:['Nei – en fast avtale må også dekke faste kostnader og gi fortjeneste','Ja, takk','Ja, hvis kunden betaler kontant','Ja, det gir stor fortjeneste'], r:0, f:'Faste avtaler må prises med selvkost.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Fredagsturen', intro:'Fredag ettermiddag ringer en kunde og vil ha en tur Stavanger–Egersund. Han sier han har fått 1 900 kr (uten mva.) hos en konkurrent. Bilen din står ellers ledig. Variable kostnader for turen er 1 350 kr, og turens andel av de faste kostnadene er 800 kr.', steg:[
        { q:'Hva er dekningsbidraget hvis du tar turen for 1 850 kr?', valg:[
          { t:'500 kr', ok:true, f:'1 850 − 1 350 = 500 kr.' },
          { t:'−300 kr', ok:false, f:'Det ville vært resultatet etter at faste kostnader er trukket fra.' },
          { t:'1 850 kr', ok:false, f:'Du må trekke fra variable kostnader.' }
        ]},
        { q:'Bør du ta turen?', valg:[
          { t:'Det kan være lurt – bilen er ledig, og 500 kr går til de faste kostnadene som løper uansett', ok:true, f:'Bedre enn at bilen står.' },
          { t:'Nei, alle oppdrag må gi fortjeneste', ok:false, f:'Med ledig bil kan et positivt DB være bedre enn ingenting.' },
          { t:'Ja, for den gir 1 850 kr i fortjeneste', ok:false, f:'Fortjeneste er ikke det samme som pris.' }
        ]},
        { q:'Kunden vil ha samme pris hver fredag i et år. Hva gjør du?', valg:[
          { t:'Regner selvkost og gir en pris som dekker alle kostnader og gir fortjeneste', ok:true, f:'Faste avtaler skal dekke faste kostnader.' },
          { t:'Sier ja til 1 850 kr i et år', ok:false, f:'Da taper du 300 kr hver fredag.' },
          { t:'Senker prisen enda mer', ok:false, f:'Det øker tapet.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Prising av godstransport',
    figur: FIGUR.t4,
    kort: 'Fraktregulativ med sone- og frakttabell, samlastgods og fyllingsgrad, partigods med lastemeter og fraktberegningsvekt – og hele konteinere.',
    bok: 'Bransjelære 9.3–9.7 (s. 264–268)',
    mal: ['finne prisen på en sending i et fraktregulativ','regne ut lastemeter og fraktberegningsvekt','forklare hvordan fyllingsgrad påvirker pris og kostnad'],
    punkter: [
      '<b>Enkeltsendinger</b> prises med et <b>fraktregulativ</b>: Sonetabellen viser antall soner mellom to steder, frakttabellen viser prisen for vekt og antall soner.',
      '<b>Samlastgods</b> blir sortert på terminal. Store kunder forhandler fram fast pris per tonn eller rabatt. Ekspress eller tidsgaranti koster mer.',
      '<b>Fyllingsgrad</b> er hvor godt bilen er utnyttet. Høyere fyllingsgrad gir lavere kostnad per kg.',
      '<b>Partigods</b> går direkte uten terminal og prises etter volum eller <b>lastemeter</b>. En semitrailer har 13,6 lastemeter, og én europall tar i snitt <b>0,4 lastemeter</b>.',
      '<b>Fraktberegningsvekt</b> sørger for at lett, men stort gods betaler for plassen. Transportøren oppgir en vekt per lastemeter (ofte rundt 1 850 kg) eller per m³ (ofte 333 kg). Den <b>største</b> av virkelig vekt og beregnet vekt gjelder.',
      '<b>Hel konteiner</b> legger beslag på hele bilen. Da brukes <b>selvkostkalkyle</b>, fordi kostnaden ikke kan deles med andre kunder.'
    ],
    ekstra: KAP1,
    ndla: [N.parti, N.prising, N.konteiner, N.emne],
    arbeidsbok: 'Oppgavene til 9.4–9.7',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Luft er dyrt', tekst:['En halvfull bil koster nesten like mye å kjøre som en full bil.','Den som lærer å laste smart og fylle bilen godt, sparer både penger og utslipp.','God lastplanlegging er både økonomi og miljø.'], sporsmal:['Hvorfor betaler en kunde med store, lette esker «for luft»?','Hvordan kan dere øke fyllingsgraden på returturen?'], handling:'Regn ut hvor mange lastemeter 15 europaller tar.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: frakt', kort:[
        ['Fraktregulativ','Prisliste for sendinger etter vekt og avstand.'],
        ['Sonetabell','Viser antall fraktsoner mellom to steder.'],
        ['Frakttabell','Viser pris for vekt og antall soner.'],
        ['Samlastgods','Små sendinger fra mange kunder som samles via terminal.'],
        ['Partigods','Gods som går direkte fra avsender til mottaker uten terminal.'],
        ['Lastemeter','1 meter av lastelengden i full bredde.'],
        ['Fraktberegningsvekt','Vekt beregnet ut fra plassen godset tar.'],
        ['Fyllingsgrad','Hvor stor del av kapasiteten som er brukt.'],
        ['Tidsgaranti','Transportprodukt med lovet leveringstid – koster ekstra.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Frakt og lastemeter', sp:[
        { q:'Hvor mange lastemeter har en vanlig semitrailer?', a:['13,6','10','7,2','20'], r:0, f:'Innvendig lengde 13,6 m.' },
        { q:'Hvor mange lastemeter tar én europall i snitt?', a:['0,4','1,2','0,8','1'], r:0, f:'Tre paller i bredden tar 1,2 m.' },
        { q:'Hva viser sonetabellen?', a:['Antall fraktsoner mellom to steder','Prisen','Vekten','Kjøretiden'], r:0, f:'Frakttabellen viser prisen.' },
        { q:'Hva er partigods?', a:['Gods som går direkte uten terminalbehandling','Små pakker via terminal','Farlig gods','Avfall'], r:0, f:'Ofte hele eller halve billass.' },
        { q:'Hva gir høyere fyllingsgrad?', a:['Lavere kostnad per kg','Høyere kostnad per kg','Ingen endring','Mer tomkjøring'], r:0, f:'Kostnaden deles på mer gods.' },
        { q:'Hvilken kalkyle brukes for en hel konteiner?', a:['Selvkostkalkyle','Fraktregulativ for småpakker','Bidragskalkyle alltid','Ingen'], r:0, f:'Kunden legger beslag på hele bilen.' }
      ]},
      { type:'match', id:'t4-m1', nivaa:2, tittel:'Hvilken prismetode?', instr:'Koble sendingen med vanlig prismetode.', par:[
        ['En pakke på 12 kg fra Stavanger til Bergen','Fraktregulativ (sone og vekt)'],
        ['En stor kunde sender 200 tonn samlastgods i året','Avtalt pris per tonn eller rabatt'],
        ['Åtte paller direkte fra fabrikk til butikk','Lastemeter og fraktberegningsvekt'],
        ['En hel konteiner Stavanger–Oslo','Selvkostkalkyle'],
        ['En pakke som må fram før kl. 09 neste dag','Tidsgaranti med pristillegg']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Regn på frakten', sp:[
        { q:'Hvor mange lastemeter tar 15 europaller i én høyde?', a:['6 lm','15 lm','4,5 lm','12 lm'], r:0, f:'15 × 0,4 = 6 lm.' },
        { q:'Firmaet bruker 1 850 kg per lastemeter. Hva er fraktberegningsvekten for 6 lm?', a:['11 100 kg','1 856 kg','308 kg','6 000 kg'], r:0, f:'6 × 1 850 = 11 100 kg.' },
        { q:'En sending veier 2 000 kg og tar 3 lm. Firmaet bruker 1 850 kg per lm. Hvilken vekt gjelder?', a:['5 550 kg – den beregnede er størst','2 000 kg','3 850 kg','1 850 kg'], r:0, f:'Den største av virkelig og beregnet vekt.' },
        { q:'En sending veier 14 000 kg og tar 4 lm (1 850 kg/lm). Hvilken vekt gjelder?', a:['14 000 kg – den virkelige vekten er størst','7 400 kg','18 000 kg','4 000 kg'], r:0, f:'Tungt gods betaler etter virkelig vekt.' },
        { q:'Firmaet regner 333 kg per m³. Hva er fraktberegningsvekten for 9 m³?', a:['2 997 kg','342 kg','333 kg','9 000 kg'], r:0, f:'9 × 333 = 2 997 kg.' },
        { q:'Bilen har plass til 33 paller og har 22 om bord. Hva er fyllingsgraden?', a:['Ca. 67 %','22 %','33 %','150 %'], r:0, f:'22 : 33 × 100 ≈ 67 %.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder prisingen', sp:[
        { q:'Hvorfor bruker transportører fraktberegningsvekt?', a:['For å få betalt for plassen lett, men stort gods tar','For å straffe kunder','For å slippe mva.','Fordi vektene er unøyaktige'], r:0, f:'Plassen i bilen er like begrenset som vekten.' },
        { q:'Hvorfor kan en stor kunde få lavere pris per kg enn en privatperson?', a:['Store volum gir høyere fyllingsgrad og lavere kostnad per kg for transportøren','Fordi store kunder er hyggeligere','Det kan de ikke','Fordi de betaler mindre mva.'], r:0, f:'Volum gir stordriftsfordeler.' },
        { q:'En kunde sender skumplast i store esker. Hva bør kunden gjøre for å få lavere frakt?', a:['Pakke tettere eller bruke mindre emballasje, så godset tar mindre plass','Sende det tyngre','Ingenting','Bruke større esker'], r:0, f:'Lavere volum gir lavere fraktberegningsvekt.' },
        { q:'Hvorfor koster tidsgaranti ekstra?', a:['Transportøren må prioritere sendingen og kan ikke vente på full bil','Fordi pakken er tyngre','Fordi mva. er høyere','Det koster ikke ekstra'], r:0, f:'Lavere fyllingsgrad og mer planlegging gir høyere kostnad.' }
      ]},
      { type:'case', id:'t4-case', nivaa:3, tittel:'Case: Ni paller til Haugesund', intro:'En kunde vil sende ni europaller med isolasjon fra Stavanger til Haugesund. Pallene er lette – totalt 1 800 kg – men kan ikke stables. Ryfylke Nærfrakt bruker 1 850 kg per lastemeter som fraktberegningsvekt.', steg:[
        { q:'Hvor mange lastemeter tar pallene?', valg:[
          { t:'3,6 lm', ok:true, f:'9 × 0,4 = 3,6 lm.' },
          { t:'9 lm', ok:false, f:'Én pall tar 0,4 lm, ikke 1 lm.' },
          { t:'1,8 lm', ok:false, f:'Pallene kan ikke stables.' }
        ]},
        { q:'Hvilken vekt skal frakten beregnes etter?', valg:[
          { t:'6 660 kg – den beregnede vekten (3,6 × 1 850) er større enn 1 800 kg', ok:true, f:'Lett gods som tar mye plass.' },
          { t:'1 800 kg', ok:false, f:'Da betaler kunden bare for vekten, ikke plassen.' },
          { t:'1 850 kg', ok:false, f:'Det er per lastemeter.' }
        ]},
        { q:'Kunden synes det er dyrt. Hva kan du foreslå?', valg:[
          { t:'Å bruke pallekarmer eller annen emballasje som gjør at pallene kan stables', ok:true, f:'Halvparten så mange lastemeter gir lavere frakt.' },
          { t:'At han lyver om vekten', ok:false, f:'Det løser ikke plassproblemet og er uærlig.' },
          { t:'At han sender én pall om gangen', ok:false, f:'Det blir dyrere totalt.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Prising av persontransport',
    kort: 'Hvordan kollektivselskapene setter billettpriser med soner og rabatter – og hvordan du kalkulerer et turbiloppdrag.',
    bok: 'Bransjelære 9.8–9.9 (s. 268–270)',
    mal: ['forklare kilometertakst og sonetakst','forklare hvilke rabatter som finnes i kollektivtransporten','kalkulere et turbiloppdrag med selvkostkalkyle'],
    punkter: [
      'Når du kjøper en billett, inngår du en <b>transportavtale</b>. Billetten og <b>transportvilkårene</b> dokumenterer avtalen.',
      'I dag er det <b>fylkeskommunene</b> som har ansvar for prisene i lokal kollektivtransport (i Rogaland gjennom Kolumbus).',
      'Før var billettprisen en <b>minstetakst</b> pluss en <b>kilometertakst</b> for hver sone. I dag bruker mange en <b>enhetlig sonetakst</b>: samme pris uansett hvor langt du reiser innenfor sonen.',
      'Regulativene har <b>rabatter</b> for grupper som barn, ungdom, studenter og honnør, <b>grupperabatter</b> og <b>periodebilletter</b> (for eksempel 30-dagersbillett).',
      'Et <b>turbiloppdrag</b> legger beslag på hele bussen. Da brukes <b>selvkostkalkyle</b>.',
      'Husk <b>hotell og diett</b> til sjåføren ved overnatting, og kostnaden til <b>reisegaranti</b> ved pakkereiser.',
      'Persontransport har <b>12 % mva.</b>'
    ],
    ndla: [N.person, N.turbil, N.emne],
    arbeidsbok: 'Oppgavene til 9.8 og 9.9',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Passasjerene er kundene', tekst:['En bussjåfør er bedriftens ansikt utad.','Riktig pris og god service gjør at folk velger bussen igjen.','Du kan være med på å få flere til å reise kollektivt.'], sporsmal:['Hva gjør at du selv velger bussen – eller lar være?','Hva er en rettferdig pris for en skoletur med buss?'], handling:'Finn prisen på en 30-dagersbillett for ungdom hos Kolumbus.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: persontransport', kort:[
        ['Transportavtale','Avtalen du inngår når du kjøper billett.'],
        ['Transportvilkår','Reglene for reisen (før: befordringsvedtekter).'],
        ['Kilometertakst','Pris som øker med reiseavstanden.'],
        ['Sonetakst','Samme pris innenfor en sone, uansett avstand.'],
        ['Minstetakst','Laveste pris for en kort reise.'],
        ['Periodebillett','Billett for mange reiser i en periode, for eksempel 30 dager.'],
        ['Grupperabatt','Lavere pris når mange reiser sammen.'],
        ['Turbiloppdrag','Leie av en hel buss til en gruppe.'],
        ['Reisegaranti','Garanti arrangøren av pakkereiser må stille.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Billetter og takster', sp:[
        { q:'Hvem har ansvar for prisene i lokal kollektivtransport i dag?', a:['Fylkeskommunen','Staten','Bussjåføren','Tolletaten'], r:0, f:'I Rogaland gjennom Kolumbus.' },
        { q:'Hva er en sonetakst?', a:['Samme pris uansett avstand innenfor sonen','Pris per km','Pris per time','Gratis reise'], r:0, f:'Enkelt for passasjerene å forstå.' },
        { q:'Hva er en periodebillett?', a:['En billett for mange reiser i en periode','En enkeltbillett','En gruppebillett for én tur','En billett for hunder'], r:0, f:'Den gir rabatt for de som reiser ofte.' },
        { q:'Hvilken mva.-sats gjelder for persontransport?', a:['12 %','25 %','15 %','0 %'], r:0, f:'Redusert sats.' },
        { q:'Hvilken kalkyle passer for et turbiloppdrag?', a:['Selvkostkalkyle','Fraktregulativ','Lastemeter','Ingen'], r:0, f:'Oppdraget bruker hele bussen.' },
        { q:'Hva dokumenterer transportavtalen når du reiser med buss?', a:['Billetten og transportvilkårene','Pass','Fraktbrev','Førerkort'], r:0, f:'Vilkårene kan du få på forespørsel.' }
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Regn på persontransport', sp:[
        { q:'Minstetakst er 40 kr for de første 6 km. Deretter øker prisen med 5 kr per sone på 3 km. Hva koster 12 km?', a:['50 kr','40 kr','60 kr','45 kr'], r:0, f:'6 km ekstra = 2 soner × 5 kr = 10 kr. 40 + 10 = 50 kr.' },
        { q:'Et turbiloppdrag koster 10 000 kr uten mva. Hva blir prisen med mva.?', a:['11 200 kr','12 500 kr','10 120 kr','8 800 kr'], r:0, f:'10 000 × 1,12 = 11 200 kr.' },
        { q:'Ved en tur med overnatting – hvilken kostnad må med i kalkylen?', a:['Hotell og diett til sjåføren','Ingen ekstra','Bare diesel','Billetter til passasjerene'], r:0, f:'Sjåføren må hvile forsvarlig.' },
        { q:'Hvorfor kan det lønne seg for en klasse på 25 å leie egen buss?', a:['Prisen per person kan bli lavere enn kollektivbillett, og bussen går dit dere vil','Det lønner seg aldri','Fordi bussen er gratis','Fordi mva. forsvinner'], r:0, f:'Kostnaden deles på mange.' },
        { q:'En 30-dagersbillett koster 600 kr. Du reiser 44 ganger. Hva koster hver tur?', a:['Ca. 13,60 kr','600 kr','44 kr','26 kr'], r:0, f:'600 : 44 ≈ 13,64 kr.' },
        { q:'Et turbiloppdrag har selvkost 8 000 kr. Fortjeneste 10 %. Hva er prisen med 12 % mva.?', a:['9 856 kr','8 800 kr','11 000 kr','9 600 kr'], r:0, f:'8 000 × 1,10 = 8 800. 8 800 × 1,12 = 9 856 kr.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder prisene', sp:[
        { q:'Hvorfor har mange byer gått over til enhetlig sonetakst?', a:['Det er enklere for passasjerene og kan få flere til å reise kollektivt','Fordi det er dyrere for alle','Fordi km-takst er forbudt','Det har de ikke'], r:0, f:'Enkle priser senker terskelen.' },
        { q:'Hvorfor gir kollektivselskapene rabatt på periodebilletter?', a:['For å få faste kunder og sikre inntekter på forhånd','Fordi de taper på det','For å få færre reisende','Fordi loven krever det'], r:0, f:'Forutsigbare inntekter og flere reisende.' },
        { q:'Du kalkulerer et turbiloppdrag i en periode der det ikke finnes konkurrenter og bussen er ledig. Hvilken kalkyle bør du bruke?', a:['Selvkostkalkyle – det er ingen markedspris som presser deg ned','Bidragskalkyle med lav pris','Ingen kalkyle','Fraktregulativ'], r:0, f:'Uten konkurranse er det ingen grunn til å gå under selvkost.' },
        { q:'Hvorfor må turbilselskap som selger pakkereiser stille reisegaranti?', a:['For å sikre at kundene får pengene tilbake eller kommer hjem om selskapet går konkurs','For å betale mva.','For å slippe forsikring','Det må de ikke'], r:0, f:'Kostnaden må regnes inn i prisen.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Kalkuler klasseturen', q:'Klassen vil leie buss til en dagstur fra skolen til Preikestolen (ca. 45 km hver veg). Sett opp en enkel selvkostkalkyle med kostnader du antar, legg på fortjeneste og 12 % mva., og regn ut pris per elev for 15 elever.', punkter:[
        'Kostnad per km (anta faste og variable)',
        'Antall km (husk returen)',
        'Ferje, bom og parkering',
        'Sjåførens tid',
        'Fortjeneste, mva. og pris per elev'
      ]}
    ]
  },
  /* ================================================================ T6 – ØVELSESBANK */
  {
    id: 't6', lok: 'ØB-01', ovelsesbank: true, tittel: 'Øvelsesbank: transportøkonomi',
    kort: '126 regneoppgaver om kostnader, kalkyler, mva., fraktregulativ og lastemeter – fra grunnleggende til ekspert. Jobb med dem gjennom hele skoleåret.',
    bok: 'Læreboka 9.2–9.9 (s. 258–270) og huskelappen under',
    mal: ['regne ut kostnad per km og selvkost for et oppdrag','legge på fortjeneste og riktig mva., og regne ut dekningsbidrag','bruke fraktregulativ, lastemeter og fraktberegningsvekt'],
    punkter: [
      'Banken har <b>fire deler</b>: begreper, kostnad per km, pris og dekningsbidrag, og frakt. Start i Del 1, men hopp gjerne dit du trenger å øve.',
      'Skriv bare tallet, uten benevning. Bruk komma eller punktum, for eksempel 4,58.',
      'Kroner kan du runde av til nærmeste hele krone. Kr per km skriver du med to desimaler.',
      'Står du fast, trykk <b>Hint</b>. Etter to feil kan du se riktig svar.'
    ],
    ekstra: REGULATIV,
    ndla: [N.kalkyler, N.selvkost, N.parti, N.prising],
    aktiviteter: [
      {"type":"bank","id":"t6-del1","lenker":true,"nivaa":1,"kilde":"Kilde","rundOpp":false,"tittel":"Del 1 – Begreper og regler","intro":"Lær ordene og reglene du trenger før du regner.","oppg":[{"k": "mc", "q": "Er lønn til en fast ansatt sjåfør en fast eller variabel kostnad?", "o": ["Fast", "Variabel", "Særkostnad", "Fortjeneste"], "r": 0, "f": "Lønnen må betales uansett hvor mye bilen kjører.", "h": "Må den betales også en rolig uke?", "s": "Læreboka 9.2", "tema": "Faste og variable"}, {"k": "mc", "q": "Er diesel en fast eller variabel kostnad?", "o": ["Fast", "Fortjeneste", "Variabel", "Særkostnad"], "r": 2, "f": "Dieselforbruket øker med antall kilometer.", "h": "Kjører du mer, bruker du mer.", "s": "Læreboka 9.2", "tema": "Faste og variable"}, {"k": "mc", "q": "Er bilforsikringen en fast eller variabel kostnad?", "o": ["Merverdiavgift", "Særkostnad", "Variabel", "Fast"], "r": 3, "f": "Forsikringen betales per år, uansett kjørelengde.", "h": "Betales per år.", "s": "Læreboka 9.2", "tema": "Faste og variable"}, {"k": "mc", "q": "Er dekkslitasje en fast eller variabel kostnad?", "o": ["Særkostnad", "Fortjeneste", "Fast", "Variabel"], "r": 3, "f": "Dekkene slites mer jo lenger du kjører.", "h": "Henger sammen med kilometer.", "s": "Læreboka 9.2", "tema": "Faste og variable"}, {"k": "mc", "q": "Er vektårsavgiften en fast eller variabel kostnad?", "o": ["Særkostnad", "Variabel", "Fast", "Fortjeneste"], "r": 2, "f": "Den betales én gang i året.", "h": "Årsavgift.", "s": "Læreboka 9.2", "tema": "Faste og variable"}, {"k": "mc", "q": "Hva er ferjebilletten på én bestemt tur?", "o": ["Fast kostnad", "Fortjeneste", "Særkostnad", "Indirekte kostnad"], "r": 2, "f": "Særkostnader gjelder bare det ene oppdraget – ferje, bom og bru.", "h": "Den gjelder bare denne turen.", "s": "Læreboka 9.2", "tema": "Faste og variable"}, {"k": "mc", "q": "Er service og oljeskift en fast eller variabel kostnad?", "o": ["Fortjeneste", "Særkostnad", "Variabel", "Fast"], "r": 2, "f": "Service gjøres etter et visst antall kilometer.", "h": "Kilometerstyrt.", "s": "Læreboka 9.2", "tema": "Faste og variable"}, {"k": "mc", "q": "Er arbeidsgiveravgift på lønn til fast ansatt en fast eller variabel kostnad?", "o": ["Fortjeneste", "Fast", "Særkostnad", "Variabel"], "r": 1, "f": "Den følger lønnen, som er fast.", "h": "Følger lønnen.", "s": "Læreboka 9.2", "tema": "Faste og variable"}, {"k": "mc", "q": "Hva er selvkost?", "o": ["Prisen kunden betaler", "Summen av alle kostnadene ved oppdraget", "Fortjenesten", "Merverdiavgiften"], "r": 1, "f": "Selvkost = faste + variable kostnader (+ særkostnader).", "h": "Hva koster det deg selv?", "s": "Læreboka 9.2", "tema": "Kalkyler"}, {"k": "mc", "q": "Hva er dekningsbidrag?", "o": ["Pris minus alle kostnader", "Merverdiavgift minus fortjeneste", "Pris minus variable kostnader", "Faste kostnader pluss fortjeneste minus pris"], "r": 2, "f": "Dekningsbidraget skal dekke faste kostnader og gi fortjeneste.", "h": "Det som er igjen når de variable er betalt.", "s": "Læreboka 9.2", "tema": "Kalkyler"}, {"k": "mc", "q": "Hvilken kalkyle passer best når markedet allerede har satt prisen?", "o": ["Etterkalkyle", "Selvkostkalkyle", "Bidragskalkyle", "Lønnskalkyle"], "r": 2, "f": "Bidragskalkylen viser om prisen dekker de variable kostnadene og gir et bidrag.", "h": "Prisen er gitt – hva blir igjen?", "s": "Læreboka 9.2", "tema": "Kalkyler"}, {"k": "mc", "q": "Hva gjør du når du sammenligner forkalkylen med resultatet etter oppdraget?", "o": ["En etterkalkyle", "En budsjettkontroll av lønn", "En tolldeklarasjon", "En bidragskalkyle"], "r": 0, "f": "Etterkalkylen viser om prisen var riktig, så du kan justere neste gang.", "h": "Etter = etter oppdraget.", "s": "Læreboka 9.2", "tema": "Kalkyler"}, {"k": "mc", "q": "Hva er minstekravet til en pris på lang sikt?", "o": ["Den må dekke dieselen", "Den må være lik i fjor", "Den må dekke alle kostnader – både faste og variable", "Den må være lavest i markedet"], "r": 2, "f": "På lang sikt går bedriften med tap om de faste kostnadene ikke blir dekket.", "h": "Alle kostnader.", "s": "Læreboka 9.2", "tema": "Kalkyler"}, {"k": "mc", "q": "Hva er det absolutte minimum for en pris på kort sikt?", "o": ["Null kroner", "Den må dekke forsikringen", "Den må dekke lønn til alle", "Den må dekke de variable kostnadene"], "r": 3, "f": "Under de variable kostnadene taper du på å kjøre.", "h": "Hva koster det ekstra å kjøre turen?", "s": "Læreboka 9.2", "tema": "Kalkyler"}, {"k": "num", "q": "Hvor mange prosent merverdiavgift er det på godstransport?", "ans": 25, "f": "25 % (alminnelig sats).", "h": "Den vanlige satsen.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "%"}, {"k": "num", "q": "Hvor mange prosent merverdiavgift er det på persontransport?", "ans": 12, "f": "12 % (redusert sats).", "h": "Lavere enn gods.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "%"}, {"k": "mc", "q": "Hvordan regner du ut faste kostnader per kilometer?", "o": ["Diesel delt på km", "Faste kostnader per år delt på kjørte km per år", "Faste kostnader ganger km", "Pris delt på fortjeneste"], "r": 1, "f": "FEK = faste årlige kostnader : årlig kjørelengde.", "h": "Fordel kostnaden på alle kilometerne.", "s": "Læreboka 9.2", "tema": "Kostnad per km"}, {"k": "mc", "q": "Hva skjer med faste kostnader per km når bilen kjører mer i året?", "o": ["De er like", "De blir høyere", "De blir null", "De blir lavere"], "r": 3, "f": "Samme faste kostnad fordeles på flere kilometer.", "h": "Del på et større tall.", "s": "Læreboka 9.2", "tema": "Kostnad per km"}, {"k": "num", "q": "Hvor mange meter er en lastemeter?", "ans": 1, "f": "1 meter av lastelengden, i full bredde.", "h": "Ordet sier det.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "m", "tol": 0.01}, {"k": "num", "q": "Hvor mange lastemeter er en vanlig semitrailer?", "ans": 13.6, "f": "13,6 m innvendig lastelengde = 13,6 lastemeter.", "h": "Mellom 13 og 14.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "lm", "tol": 0.01}, {"k": "num", "q": "Hvor mange lastemeter tar én europall (1,2 × 0,8 m) i gjennomsnitt?", "ans": 0.4, "f": "Tre paller i bredden tar 1,2 m, to paller på tvers tar 0,8 m. Begge gir 0,4 lm per pall.", "h": "1,2 : 3.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "lm", "tol": 0.001}, {"k": "mc", "q": "Hva er fyllingsgrad?", "o": ["Hvor mye diesel det er i tanken", "Hvor mye fortjeneste du har", "Hvor mange sjåfører som er på jobb", "Hvor stor del av lastekapasiteten som er brukt"], "r": 3, "f": "Høy fyllingsgrad gir lavere kostnad per kg.", "h": "Hvor full er bilen?", "s": "Læreboka 9.5", "tema": "Frakt"}, {"k": "mc", "q": "Hvorfor regner transportøren med fraktberegningsvekt for lett, stort gods?", "o": ["For å straffe kunden", "Fordi tollen krever det", "Fordi vekten er feil", "Godset tar mye plass, og transportøren må få betalt for plassen"], "r": 3, "f": "Lett, men stort gods fyller bilen før den er tung.", "h": "Plass koster også.", "s": "Læreboka 9.6", "tema": "Frakt"}, {"k": "mc", "q": "Hva viser en sonetabell?", "o": ["Kjøre- og hviletid", "Hvor mange fraktsoner det er mellom to steder", "Tollsatsene", "Prisen per kg"], "r": 1, "f": "Sonetabellen kombineres med frakttabellen for å finne prisen.", "h": "Avstand i soner.", "s": "Læreboka 9.4", "tema": "Frakt"}, {"k": "mc", "q": "Hva er partigods?", "o": ["Små pakker via terminal", "Gods til fest", "Avfall", "Gods som går direkte fra avsender til mottaker uten terminalbehandling"], "r": 3, "f": "Partigods er ofte palletert og prises etter lastemeter eller volum.", "h": "Ingen terminal.", "s": "Læreboka 9.6", "tema": "Frakt"}, {"k": "mc", "q": "Hva er samlastgods?", "o": ["Persontransport", "Én hel konteiner", "Farlig gods", "Mindre sendinger fra mange avsendere som samles via terminal"], "r": 3, "f": "Terminalen sorterer godset etter mottakersone.", "h": "Sam = sammen.", "s": "Læreboka 9.5", "tema": "Frakt"}]},
      {"type":"bank","id":"t6-del2","lenker":true,"nivaa":1,"kilde":"Kilde","rundOpp":false,"tittel":"Del 2 – Kostnad per km","intro":"Regn ut faste og variable kostnader per km og hva en tur koster.","oppg":[{"k": "num", "q": "Faste kostnader er 600 000 kr i året. Bilen kjører 100 000 km i året. Hva er faste kostnader per km?", "ans": 6.0, "f": "600 000 : 100 000 = 6 kr per km.", "h": "Del faste kostnader på kjørte kilometer.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 480 000 kr i året. Bilen kjører 80 000 km i året. Hva er faste kostnader per km?", "ans": 6.0, "f": "480 000 : 80 000 = 6 kr per km.", "h": "Del faste kostnader på kjørte kilometer.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 900 000 kr i året. Bilen kjører 60 000 km i året. Hva er faste kostnader per km?", "ans": 15.0, "f": "900 000 : 60 000 = 15 kr per km.", "h": "Del faste kostnader på kjørte kilometer.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 750 000 kr i året. Bilen kjører 120 000 km i året. Hva er faste kostnader per km?", "ans": 6.25, "f": "750 000 : 120 000 = 6,25 kr per km.", "h": "Del faste kostnader på kjørte kilometer.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 540 000 kr i året. Bilen kjører 90 000 km i året. Hva er faste kostnader per km?", "ans": 6.0, "f": "540 000 : 90 000 = 6 kr per km.", "h": "Del faste kostnader på kjørte kilometer.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 360 000 kr i året. Bilen kjører 40 000 km i året. Hva er faste kostnader per km?", "ans": 9.0, "f": "360 000 : 40 000 = 9 kr per km.", "h": "Del faste kostnader på kjørte kilometer.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 1 050 000 kr i året. Bilen kjører 150 000 km i året. Hva er faste kostnader per km?", "ans": 7.0, "f": "1 050 000 : 150 000 = 7 kr per km.", "h": "Del faste kostnader på kjørte kilometer.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Bilen bruker 3 liter diesel per mil. Dieselen koster 18 kr per liter. Hva er dieselkostnaden per km?", "ans": 5.4, "f": "3 × 18 = 54 kr per mil. 1 mil = 10 km, så 54 : 10 = 5,40 kr per km.", "h": "Regn først per mil, del så på 10.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Bilen bruker 4 liter diesel per mil. Dieselen koster 16,50 kr per liter. Hva er dieselkostnaden per km?", "ans": 6.6, "f": "4 × 16,50 = 66 kr per mil. 1 mil = 10 km, så 66 : 10 = 6,60 kr per km.", "h": "Regn først per mil, del så på 10.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Bilen bruker 3,50 liter diesel per mil. Dieselen koster 20 kr per liter. Hva er dieselkostnaden per km?", "ans": 7.0, "f": "3,50 × 20 = 70 kr per mil. 1 mil = 10 km, så 70 : 10 = 7 kr per km.", "h": "Regn først per mil, del så på 10.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Bilen bruker 2,80 liter diesel per mil. Dieselen koster 19 kr per liter. Hva er dieselkostnaden per km?", "ans": 5.32, "f": "2,80 × 19 = 53,20 kr per mil. 1 mil = 10 km, så 53,20 : 10 = 5,32 kr per km.", "h": "Regn først per mil, del så på 10.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Bilen bruker 4,20 liter diesel per mil. Dieselen koster 17,50 kr per liter. Hva er dieselkostnaden per km?", "ans": 7.35, "f": "4,20 × 17,50 = 73,50 kr per mil. 1 mil = 10 km, så 73,50 : 10 = 7,35 kr per km.", "h": "Regn først per mil, del så på 10.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Bilen bruker 3,20 liter diesel per mil. Dieselen koster 21 kr per liter. Hva er dieselkostnaden per km?", "ans": 6.72, "f": "3,20 × 21 = 67,20 kr per mil. 1 mil = 10 km, så 67,20 : 10 = 6,72 kr per km.", "h": "Regn først per mil, del så på 10.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Diesel 6,30 kr/km, dekk 0,50 kr/km, olje 0,80 kr/km og service 1 kr/km. Hva er variable kostnader per km?", "ans": 8.6, "f": "6,30 + 0,50 + 0,80 + 1 = 8,60 kr per km.", "h": "Legg sammen.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Diesel 5,60 kr/km, dekk 0,60 kr/km, olje 0,40 kr/km og service 1,20 kr/km. Hva er variable kostnader per km?", "ans": 7.8, "f": "5,60 + 0,60 + 0,40 + 1,20 = 7,80 kr per km.", "h": "Legg sammen.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Diesel 7 kr/km, dekk 0,45 kr/km, olje 0,55 kr/km og service 0,90 kr/km. Hva er variable kostnader per km?", "ans": 8.9, "f": "7 + 0,45 + 0,55 + 0,90 = 8,90 kr per km.", "h": "Legg sammen.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Diesel 6,80 kr/km, dekk 0,70 kr/km, olje 0,50 kr/km og service 1,50 kr/km. Hva er variable kostnader per km?", "ans": 9.5, "f": "6,80 + 0,70 + 0,50 + 1,50 = 9,50 kr per km.", "h": "Legg sammen.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 4,50 kr/km og variable 8,20 kr/km. Hva er totale kostnader per km?", "ans": 12.7, "f": "4,50 + 8,20 = 12,70 kr per km.", "h": "Faste + variable.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 6 kr/km og variable 7,50 kr/km. Hva er totale kostnader per km?", "ans": 13.5, "f": "6 + 7,50 = 13,50 kr per km.", "h": "Faste + variable.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 3,80 kr/km og variable 9,10 kr/km. Hva er totale kostnader per km?", "ans": 12.9, "f": "3,80 + 9,10 = 12,90 kr per km.", "h": "Faste + variable.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 5,25 kr/km og variable 8,75 kr/km. Hva er totale kostnader per km?", "ans": 14.0, "f": "5,25 + 8,75 = 14 kr per km.", "h": "Faste + variable.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Faste kostnader er 7,10 kr/km og variable 6,90 kr/km. Hva er totale kostnader per km?", "ans": 14.0, "f": "7,10 + 6,90 = 14 kr per km.", "h": "Faste + variable.", "s": "Læreboka 9.2", "tema": "Kostnad per km", "u": "kr/km", "tol": 0.01}, {"k": "num", "q": "Totale kostnader er 12,50 kr per km. Turen er 120 km. Hva koster turen (uten fortjeneste og mva.)?", "ans": 1500.0, "f": "12,50 × 120 = 1 500 kr.", "h": "Kostnad per km ganger antall km.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Totale kostnader er 14 kr per km. Turen er 85 km. Hva koster turen (uten fortjeneste og mva.)?", "ans": 1190.0, "f": "14 × 85 = 1 190 kr.", "h": "Kostnad per km ganger antall km.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Totale kostnader er 13,20 kr per km. Turen er 250 km. Hva koster turen (uten fortjeneste og mva.)?", "ans": 3300.0, "f": "13,20 × 250 = 3 300 kr.", "h": "Kostnad per km ganger antall km.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Totale kostnader er 15,60 kr per km. Turen er 100 km. Hva koster turen (uten fortjeneste og mva.)?", "ans": 1560.0, "f": "15,60 × 100 = 1 560 kr.", "h": "Kostnad per km ganger antall km.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Totale kostnader er 11,80 kr per km. Turen er 340 km. Hva koster turen (uten fortjeneste og mva.)?", "ans": 4012.0, "f": "11,80 × 340 = 4 012 kr.", "h": "Kostnad per km ganger antall km.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Totale kostnader er 16,40 kr per km. Turen er 60 km. Hva koster turen (uten fortjeneste og mva.)?", "ans": 984.0, "f": "16,40 × 60 = 984 kr.", "h": "Kostnad per km ganger antall km.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Totale kostnader er 13 kr/km. Turen er 150 km, og det er 420 kr i ferje og bom. Hva er selvkost for turen?", "ans": 2370.0, "f": "13 × 150 = 1 950. Pluss særkostnader 420 = 2 370 kr.", "h": "Ikke glem særkostnadene.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Totale kostnader er 12,40 kr/km. Turen er 90 km, og det er 260 kr i ferje og bom. Hva er selvkost for turen?", "ans": 1376.0, "f": "12,40 × 90 = 1 116. Pluss særkostnader 260 = 1 376 kr.", "h": "Ikke glem særkostnadene.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Totale kostnader er 14,50 kr/km. Turen er 210 km, og det er 880 kr i ferje og bom. Hva er selvkost for turen?", "ans": 3925.0, "f": "14,50 × 210 = 3 045. Pluss særkostnader 880 = 3 925 kr.", "h": "Ikke glem særkostnadene.", "s": "Læreboka 9.2", "tema": "Selvkost for en tur", "u": "kr", "tol": 0.5}]},
      {"type":"bank","id":"t6-del3","lenker":true,"nivaa":2,"kilde":"Kilde","rundOpp":false,"tittel":"Del 3 – Pris, mva. og dekningsbidrag","intro":"Legg på fortjeneste og mva., og regn ut dekningsbidraget.","oppg":[{"k": "num", "q": "Selvkost for et oppdrag er 1 250 kr. Bedriften legger på 10 % fortjeneste. Hva er prisen uten mva.?", "ans": 1375.0, "f": "10 % av 1 250 = 125. 1 250 + 125 = 1 375 kr.", "h": "Gang med 1,10.", "s": "Læreboka 9.2", "tema": "Fortjeneste", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Selvkost for et oppdrag er 2 400 kr. Bedriften legger på 8 % fortjeneste. Hva er prisen uten mva.?", "ans": 2592.0, "f": "8 % av 2 400 = 192. 2 400 + 192 = 2 592 kr.", "h": "Gang med 1,08.", "s": "Læreboka 9.2", "tema": "Fortjeneste", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Selvkost for et oppdrag er 3 600 kr. Bedriften legger på 12 % fortjeneste. Hva er prisen uten mva.?", "ans": 4032.0, "f": "12 % av 3 600 = 432. 3 600 + 432 = 4 032 kr.", "h": "Gang med 1,12.", "s": "Læreboka 9.2", "tema": "Fortjeneste", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Selvkost for et oppdrag er 980 kr. Bedriften legger på 15 % fortjeneste. Hva er prisen uten mva.?", "ans": 1127.0, "f": "15 % av 980 = 147. 980 + 147 = 1 127 kr.", "h": "Gang med 1,15.", "s": "Læreboka 9.2", "tema": "Fortjeneste", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Selvkost for et oppdrag er 5 200 kr. Bedriften legger på 5 % fortjeneste. Hva er prisen uten mva.?", "ans": 5460.0, "f": "5 % av 5 200 = 260. 5 200 + 260 = 5 460 kr.", "h": "Gang med 1,05.", "s": "Læreboka 9.2", "tema": "Fortjeneste", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Selvkost for et oppdrag er 1 840 kr. Bedriften legger på 10 % fortjeneste. Hva er prisen uten mva.?", "ans": 2024.0, "f": "10 % av 1 840 = 184. 1 840 + 184 = 2 024 kr.", "h": "Gang med 1,10.", "s": "Læreboka 9.2", "tema": "Fortjeneste", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Selvkost for et oppdrag er 7 500 kr. Bedriften legger på 7 % fortjeneste. Hva er prisen uten mva.?", "ans": 8025.0, "f": "7 % av 7 500 = 525. 7 500 + 525 = 8 025 kr.", "h": "Gang med 1,07.", "s": "Læreboka 9.2", "tema": "Fortjeneste", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Prisen for et godsoppdrag er 1 375 kr uten mva. Hva er prisen med 25 % mva.?", "ans": 1718.75, "f": "1 375 × 1,25 = 1 718,75 kr.", "h": "Gang med 1,25.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Prisen for et godsoppdrag er 2 592 kr uten mva. Hva er prisen med 25 % mva.?", "ans": 3240.0, "f": "2 592 × 1,25 = 3 240 kr.", "h": "Gang med 1,25.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Prisen for et godsoppdrag er 4 032 kr uten mva. Hva er prisen med 25 % mva.?", "ans": 5040.0, "f": "4 032 × 1,25 = 5 040 kr.", "h": "Gang med 1,25.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Prisen for et godsoppdrag er 1 127 kr uten mva. Hva er prisen med 25 % mva.?", "ans": 1408.75, "f": "1 127 × 1,25 = 1 408,75 kr.", "h": "Gang med 1,25.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Prisen for et godsoppdrag er 5 460 kr uten mva. Hva er prisen med 25 % mva.?", "ans": 6825.0, "f": "5 460 × 1,25 = 6 825 kr.", "h": "Gang med 1,25.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Prisen for et godsoppdrag er 2 024 kr uten mva. Hva er prisen med 25 % mva.?", "ans": 2530.0, "f": "2 024 × 1,25 = 2 530 kr.", "h": "Gang med 1,25.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Et turbiloppdrag koster 8 000 kr uten mva. Hva blir prisen med 12 % mva.?", "ans": 8960.0, "f": "8 000 × 1,12 = 8 960 kr.", "h": "Persontransport har 12 %.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Et turbiloppdrag koster 12 500 kr uten mva. Hva blir prisen med 12 % mva.?", "ans": 14000.0, "f": "12 500 × 1,12 = 14 000 kr.", "h": "Persontransport har 12 %.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Et turbiloppdrag koster 4 600 kr uten mva. Hva blir prisen med 12 % mva.?", "ans": 5152.0, "f": "4 600 × 1,12 = 5 152 kr.", "h": "Persontransport har 12 %.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Et turbiloppdrag koster 15 800 kr uten mva. Hva blir prisen med 12 % mva.?", "ans": 17696.0, "f": "15 800 × 1,12 = 17 696 kr.", "h": "Persontransport har 12 %.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Kunden har fått et tilbud på 2 500 kr inkludert 25 % mva. Hva er prisen uten mva.?", "ans": 2000.0, "f": "2 500 : 1,25 = 2 000 kr.", "h": "Del på 1,25 – ikke trekk fra 25 %.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Kunden har fått et tilbud på 1 875 kr inkludert 25 % mva. Hva er prisen uten mva.?", "ans": 1500.0, "f": "1 875 : 1,25 = 1 500 kr.", "h": "Del på 1,25 – ikke trekk fra 25 %.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Kunden har fått et tilbud på 6 250 kr inkludert 25 % mva. Hva er prisen uten mva.?", "ans": 5000.0, "f": "6 250 : 1,25 = 5 000 kr.", "h": "Del på 1,25 – ikke trekk fra 25 %.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Kunden har fått et tilbud på 3 125 kr inkludert 25 % mva. Hva er prisen uten mva.?", "ans": 2500.0, "f": "3 125 : 1,25 = 2 500 kr.", "h": "Del på 1,25 – ikke trekk fra 25 %.", "s": "Læreboka 9.2", "tema": "Merverdiavgift", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Markedsprisen er 1 350 kr (uten mva.). De variable kostnadene for turen er 988 kr. Hva er dekningsbidraget?", "ans": 362, "f": "1 350 − 988 = 362 kr.", "h": "Pris minus variable kostnader.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Markedsprisen er 2 200 kr (uten mva.). De variable kostnadene for turen er 1 540 kr. Hva er dekningsbidraget?", "ans": 660, "f": "2 200 − 1 540 = 660 kr.", "h": "Pris minus variable kostnader.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Markedsprisen er 980 kr (uten mva.). De variable kostnadene for turen er 1 060 kr. Hva er dekningsbidraget?", "ans": -80, "f": "980 − 1 060 = -80 kr. Negativt dekningsbidrag betyr tap på hver tur.", "h": "Pris minus variable kostnader.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Markedsprisen er 3 100 kr (uten mva.). De variable kostnadene for turen er 2 480 kr. Hva er dekningsbidraget?", "ans": 620, "f": "3 100 − 2 480 = 620 kr.", "h": "Pris minus variable kostnader.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Markedsprisen er 1 600 kr (uten mva.). De variable kostnadene for turen er 1 600 kr. Hva er dekningsbidraget?", "ans": 0, "f": "1 600 − 1 600 = 0 kr.", "h": "Pris minus variable kostnader.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle", "u": "kr", "tol": 0.5}, {"k": "num", "q": "Markedsprisen er 4 500 kr (uten mva.). De variable kostnadene for turen er 3 150 kr. Hva er dekningsbidraget?", "ans": 1350, "f": "4 500 − 3 150 = 1 350 kr.", "h": "Pris minus variable kostnader.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle", "u": "kr", "tol": 0.5}, {"k": "mc", "q": "Pris 1 350 kr, variable kostnader 988 kr og turens andel av faste kostnader 572 kr. Hva dekker prisen?", "o": ["Nei – den dekker ikke de variable kostnadene", "Delvis – den dekker de variable og en del av de faste kostnadene", "Ja – den gir stor fortjeneste", "Ja – den dekker alt og gir fortjeneste"], "r": 1, "f": "Dekningsbidrag = 1 350 − 988 = 362 kr. Faste kostnader å dekke: 572 kr.", "h": "Regn ut dekningsbidraget først.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle"}, {"k": "mc", "q": "Pris 2 600 kr, variable kostnader 1 700 kr og turens andel av faste kostnader 700 kr. Hva dekker prisen?", "o": ["Nei – den dekker ikke de variable kostnadene", "Bare delvis – den dekker noe av de faste", "Ja – den dekker alle kostnader og gir fortjeneste", "Nei – den gir tap"], "r": 2, "f": "Dekningsbidrag = 2 600 − 1 700 = 900 kr. Faste kostnader å dekke: 700 kr.", "h": "Regn ut dekningsbidraget først.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle"}, {"k": "mc", "q": "Pris 900 kr, variable kostnader 950 kr og turens andel av faste kostnader 400 kr. Hva dekker prisen?", "o": ["Ja – men bare de faste kostnadene", "Ja – den gir fortjeneste", "Nei – prisen dekker ikke engang de variable kostnadene", "Ja – den dekker alt"], "r": 2, "f": "Dekningsbidrag = 900 − 950 = -50 kr. Faste kostnader å dekke: 400 kr.", "h": "Regn ut dekningsbidraget først.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle"}, {"k": "mc", "q": "Pris 3 000 kr, variable kostnader 2 100 kr og turens andel av faste kostnader 1 200 kr. Hva dekker prisen?", "o": ["Nei – den dekker ikke de variable kostnadene", "Ja – den gir stor fortjeneste", "Ja – den dekker alt og gir fortjeneste", "Delvis – den dekker de variable og en del av de faste kostnadene"], "r": 3, "f": "Dekningsbidrag = 3 000 − 2 100 = 900 kr. Faste kostnader å dekke: 1 200 kr.", "h": "Regn ut dekningsbidraget først.", "s": "Læreboka 9.2", "tema": "Bidragskalkyle"}]},
      {"type":"bank","id":"t6-del4","lenker":true,"nivaa":3,"kilde":"Kilde","rundOpp":false,"tittel":"Del 4 – Ekspert: frakt og vurdering","intro":"Bruk fraktregulativet, regn lastemeter og fraktberegningsvekt, og vurder priser.","oppg":[{"k": "num", "q": "Bruk fraktregulativet. Hva koster det å sende et kolli på 8 kg fra Stavanger til Sandnes?", "ans": 89, "f": "Sandnes er sone 1. 8 kg er i vektgruppen opp til 10 kg. Pris: 89 kr.", "h": "Finn sonen først, så vektgruppen.", "s": "Fraktregulativet i «Det du trenger»", "tema": "Fraktregulativ", "u": "kr"}, {"k": "num", "q": "Bruk fraktregulativet. Hva koster det å sende et kolli på 22 kg fra Stavanger til Bergen?", "ans": 159, "f": "Bergen er sone 4. 22 kg er i vektgruppen opp til 25 kg. Pris: 159 kr.", "h": "Finn sonen først, så vektgruppen.", "s": "Fraktregulativet i «Det du trenger»", "tema": "Fraktregulativ", "u": "kr"}, {"k": "num", "q": "Bruk fraktregulativet. Hva koster det å sende et kolli på 48 kg fra Stavanger til Oslo?", "ans": 229, "f": "Oslo er sone 6. 48 kg er i vektgruppen opp til 50 kg. Pris: 229 kr.", "h": "Finn sonen først, så vektgruppen.", "s": "Fraktregulativet i «Det du trenger»", "tema": "Fraktregulativ", "u": "kr"}, {"k": "num", "q": "Bruk fraktregulativet. Hva koster det å sende et kolli på 75 kg fra Stavanger til Egersund?", "ans": 229, "f": "Egersund er sone 2. 75 kg er i vektgruppen opp til 100 kg. Pris: 229 kr.", "h": "Finn sonen først, så vektgruppen.", "s": "Fraktregulativet i «Det du trenger»", "tema": "Fraktregulativ", "u": "kr"}, {"k": "num", "q": "Bruk fraktregulativet. Hva koster det å sende et kolli på 10 kg fra Stavanger til Kristiansand?", "ans": 129, "f": "Kristiansand er sone 4. 10 kg er i vektgruppen opp til 10 kg. Pris: 129 kr.", "h": "Finn sonen først, så vektgruppen.", "s": "Fraktregulativet i «Det du trenger»", "tema": "Fraktregulativ", "u": "kr"}, {"k": "num", "q": "Bruk fraktregulativet. Hva koster det å sende et kolli på 26 kg fra Stavanger til Trondheim?", "ans": 229, "f": "Trondheim er sone 6. 26 kg er i vektgruppen opp til 50 kg. Pris: 229 kr.", "h": "Finn sonen først, så vektgruppen.", "s": "Fraktregulativet i «Det du trenger»", "tema": "Fraktregulativ", "u": "kr"}, {"k": "num", "q": "Bruk fraktregulativet. Hva koster det å sende et kolli på 55 kg fra Stavanger til Haugesund?", "ans": 229, "f": "Haugesund er sone 2. 55 kg er i vektgruppen opp til 100 kg. Pris: 229 kr.", "h": "Finn sonen først, så vektgruppen.", "s": "Fraktregulativet i «Det du trenger»", "tema": "Fraktregulativ", "u": "kr"}, {"k": "num", "q": "Bruk fraktregulativet. Hva koster det å sende et kolli på 99 kg fra Stavanger til Bergen?", "ans": 259, "f": "Bergen er sone 4. 99 kg er i vektgruppen opp til 100 kg. Pris: 259 kr.", "h": "Finn sonen først, så vektgruppen.", "s": "Fraktregulativet i «Det du trenger»", "tema": "Fraktregulativ", "u": "kr"}, {"k": "num", "q": "Hvor mange lastemeter tar 9 europaller i én høyde?", "ans": 3.6, "f": "9 × 0,4 = 3,60 lm.", "h": "0,4 lm per europall.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "lm", "tol": 0.01}, {"k": "num", "q": "Hvor mange lastemeter tar 15 europaller i én høyde?", "ans": 6.0, "f": "15 × 0,4 = 6 lm.", "h": "0,4 lm per europall.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "lm", "tol": 0.01}, {"k": "num", "q": "Hvor mange lastemeter tar 6 europaller i én høyde?", "ans": 2.4, "f": "6 × 0,4 = 2,40 lm.", "h": "0,4 lm per europall.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "lm", "tol": 0.01}, {"k": "num", "q": "Hvor mange lastemeter tar 22 europaller i én høyde?", "ans": 8.8, "f": "22 × 0,4 = 8,80 lm.", "h": "0,4 lm per europall.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "lm", "tol": 0.01}, {"k": "num", "q": "Hvor mange lastemeter tar 12 europaller i én høyde?", "ans": 4.8, "f": "12 × 0,4 = 4,80 lm.", "h": "0,4 lm per europall.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "lm", "tol": 0.01}, {"k": "num", "q": "Hvor mange lastemeter tar 30 europaller i én høyde?", "ans": 12.0, "f": "30 × 0,4 = 12 lm.", "h": "0,4 lm per europall.", "s": "Læreboka 9.6", "tema": "Lastemeter", "u": "lm", "tol": 0.01}, {"k": "num", "q": "Firmaet bruker 1850 kg per lastemeter som fraktberegningsvekt. Hva blir fraktberegningsvekten for 9 europaller?", "ans": 6660, "f": "9 × 0,4 = 3,60 lm. 3,60 × 1850 = 6 660 kg.", "h": "Regn ut lastemeter først.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Firmaet bruker 2000 kg per lastemeter som fraktberegningsvekt. Hva blir fraktberegningsvekten for 15 europaller?", "ans": 12000, "f": "15 × 0,4 = 6 lm. 6 × 2000 = 12 000 kg.", "h": "Regn ut lastemeter først.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Firmaet bruker 1850 kg per lastemeter som fraktberegningsvekt. Hva blir fraktberegningsvekten for 6 europaller?", "ans": 4440, "f": "6 × 0,4 = 2,40 lm. 2,40 × 1850 = 4 440 kg.", "h": "Regn ut lastemeter først.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Firmaet bruker 1850 kg per lastemeter som fraktberegningsvekt. Hva blir fraktberegningsvekten for 12 europaller?", "ans": 8880, "f": "12 × 0,4 = 4,80 lm. 4,80 × 1850 = 8 880 kg.", "h": "Regn ut lastemeter først.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Firmaet bruker 2000 kg per lastemeter som fraktberegningsvekt. Hva blir fraktberegningsvekten for 20 europaller?", "ans": 16000, "f": "20 × 0,4 = 8 lm. 8 × 2000 = 16 000 kg.", "h": "Regn ut lastemeter først.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "En sending veier 3 200 kg og tar 4 lastemeter. Firmaet bruker 1 850 kg per lm. Hvilken vekt skal frakten beregnes etter?", "ans": 7400, "f": "Fraktberegningsvekt: 4 × 1 850 = 7 400 kg. Virkelig vekt: 3 200 kg. Den største gjelder: 7 400 kg.", "h": "Regn ut begge – den største vekten gjelder.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "En sending veier 9 500 kg og tar 3,20 lastemeter. Firmaet bruker 1 850 kg per lm. Hvilken vekt skal frakten beregnes etter?", "ans": 9500, "f": "Fraktberegningsvekt: 3,20 × 1 850 = 5 920 kg. Virkelig vekt: 9 500 kg. Den største gjelder: 9 500 kg.", "h": "Regn ut begge – den største vekten gjelder.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "En sending veier 1 200 kg og tar 2,40 lastemeter. Firmaet bruker 2 000 kg per lm. Hvilken vekt skal frakten beregnes etter?", "ans": 4800, "f": "Fraktberegningsvekt: 2,40 × 2 000 = 4 800 kg. Virkelig vekt: 1 200 kg. Den største gjelder: 4 800 kg.", "h": "Regn ut begge – den største vekten gjelder.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "En sending veier 14 000 kg og tar 6 lastemeter. Firmaet bruker 2 000 kg per lm. Hvilken vekt skal frakten beregnes etter?", "ans": 14000, "f": "Fraktberegningsvekt: 6 × 2 000 = 12 000 kg. Virkelig vekt: 14 000 kg. Den største gjelder: 14 000 kg.", "h": "Regn ut begge – den største vekten gjelder.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "En sending veier 4 000 kg og tar 2 lastemeter. Firmaet bruker 1 850 kg per lm. Hvilken vekt skal frakten beregnes etter?", "ans": 4000, "f": "Fraktberegningsvekt: 2 × 1 850 = 3 700 kg. Virkelig vekt: 4 000 kg. Den største gjelder: 4 000 kg.", "h": "Regn ut begge – den største vekten gjelder.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Firmaet regner 333 kg per m³ for volumgods. Hva er fraktberegningsvekten for 3 m³?", "ans": 999, "f": "3 × 333 = 999 kg.", "h": "Volum ganger 333.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Firmaet regner 333 kg per m³ for volumgods. Hva er fraktberegningsvekten for 7,50 m³?", "ans": 2498, "f": "7,50 × 333 = 2 498 kg.", "h": "Volum ganger 333.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Firmaet regner 333 kg per m³ for volumgods. Hva er fraktberegningsvekten for 12 m³?", "ans": 3996, "f": "12 × 333 = 3 996 kg.", "h": "Volum ganger 333.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Firmaet regner 333 kg per m³ for volumgods. Hva er fraktberegningsvekten for 20 m³?", "ans": 6660, "f": "20 × 333 = 6 660 kg.", "h": "Volum ganger 333.", "s": "Læreboka 9.6", "tema": "Fraktberegningsvekt", "u": "kg", "tol": 1}, {"k": "num", "q": "Semitraileren har plass til 33 europaller. Den har 9 paller om bord. Hva er fyllingsgraden i prosent (rund av til hele prosent)?", "ans": 27, "f": "9 : 33 × 100 = 27 %.", "h": "Del og gang med 100.", "s": "Læreboka 9.5", "tema": "Fyllingsgrad", "u": "%", "tol": 1}, {"k": "num", "q": "Semitraileren har plass til 33 europaller. Den har 24 paller om bord. Hva er fyllingsgraden i prosent (rund av til hele prosent)?", "ans": 73, "f": "24 : 33 × 100 = 73 %.", "h": "Del og gang med 100.", "s": "Læreboka 9.5", "tema": "Fyllingsgrad", "u": "%", "tol": 1}, {"k": "num", "q": "Semitraileren har plass til 33 europaller. Den har 30 paller om bord. Hva er fyllingsgraden i prosent (rund av til hele prosent)?", "ans": 91, "f": "30 : 33 × 100 = 91 %.", "h": "Del og gang med 100.", "s": "Læreboka 9.5", "tema": "Fyllingsgrad", "u": "%", "tol": 1}, {"k": "num", "q": "Semitraileren har plass til 34 europaller. Den har 16 paller om bord. Hva er fyllingsgraden i prosent (rund av til hele prosent)?", "ans": 47, "f": "16 : 34 × 100 = 47 %.", "h": "Del og gang med 100.", "s": "Læreboka 9.5", "tema": "Fyllingsgrad", "u": "%", "tol": 1}, {"k": "mc", "q": "Kunden har fått 1 400 kr inkl. mva. fra en konkurrent. Dine variable kostnader er 988 kr og totale kostnader 1 560 kr (inkl. mva.). Du har ledig bil. Hva er klokest?", "o": ["Avslå, fordi prisen ikke gir fortjeneste", "Vurdere å gi tilbud på for eksempel 1 350 kr – det gir et dekningsbidrag til faste kostnader", "Kreve 1 560 kr uansett", "Tilby 900 kr for å vinne kunden"], "r": 1, "f": "Med ledig kapasitet er et positivt dekningsbidrag bedre enn ingenting – men ikke som fast prispolitikk.", "h": "Sammenlign med de variable kostnadene.", "s": "Læreboka 9.2", "tema": "Vurdering"}, {"k": "mc", "q": "Hvorfor bør du ikke bruke bidragskalkyle for alle oppdrag?", "o": ["Fordi den gir for høye priser", "Fordi den er ulovlig", "Fordi mva. blir feil", "På lang sikt blir de faste kostnadene ikke dekket"], "r": 3, "f": "Bedriften må dekke faste kostnader og tjene penger for å overleve.", "h": "Hva med lønn og forsikring?", "s": "Læreboka 9.2", "tema": "Vurdering"}, {"k": "mc", "q": "En kunde vil ha pris på en hel konteiner fra Stavanger til Oslo. Hvilken kalkyle bruker du?", "o": ["Ingen kalkyle", "Bidragskalkyle alltid", "Selvkostkalkyle – kunden legger beslag på hele bilen", "Fraktregulativ for småpakker"], "r": 2, "f": "Hel konteiner betyr at kostnadene ikke kan deles med andre kunder.", "h": "Hvem andre betaler for turen?", "s": "Læreboka 9.7", "tema": "Vurdering"}, {"k": "mc", "q": "Et turbiloppdrag krever overnatting. Hvilken kostnad er lett å glemme?", "o": ["Merverdiavgift på diesel", "Hotell og diett til sjåføren", "Dekkslitasje", "Bompenger i Norge"], "r": 1, "f": "Ved overnatting må sjåførens opphold regnes inn.", "h": "Hvor sover sjåføren?", "s": "Læreboka 9.9", "tema": "Vurdering"}, {"k": "mc", "q": "Bilen kjører 50 000 km i året i stedet for 100 000 km som planlagt. Hva skjer med kalkylen?", "o": ["Fortjenesten dobles", "Ingenting", "Faste kostnader per km dobles, så prisene har vært for lave", "Variable kostnader per km dobles"], "r": 2, "f": "Samme faste kostnad fordeles på halvparten så mange km.", "h": "Del på et mindre tall.", "s": "Læreboka 9.2", "tema": "Vurdering"}, {"k": "mc", "q": "En kunde får et tilbud basert på 25 % mva. for et turbiloppdrag. Hva er feil?", "o": ["Turbil har 0 % mva.", "Ingenting", "Persontransport har 12 % mva., ikke 25 %", "Mva. legges bare på diesel"], "r": 2, "f": "Persontransport har redusert sats.", "h": "Gods eller person?", "s": "Læreboka 9.2", "tema": "Vurdering"}]}
    ]
  }
  ]
});
})();
