/* =====================================================================
   KAPITTELDATA – Bransjelære kap 8 Verdikjeder fra produksjon til sluttbruker – og gjenvinning
   Alle tekster, oppgaver og case er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk),
   NDLA-emnet «Verdikjede og vareflyt» (lenket til, ikke kopiert), forurensningsloven og avfallsforskriften.
   Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift).
   Tverrfaglig kobling: BL kap 3 (grønn logistikk), TLL kap 1 (vareflyt på lager), TLL kap 4 (emballasje og kildesortering).
   Presiseringer i forhold til læreboka (utgitt 2021):
   - Matavfall blir i dag i stor grad til biogass og biogjødsel. Det er ikke riktig at brenning er eneste alternativ.
   - Forurensningsloven bruker i dag begrepet «farlig avfall» der boka skriver «spesialavfall».
   - Navn og antall på returselskaper endrer seg ofte. Vi nevner bare ordninger som er godt etablert.
   ===================================================================== */
(function(){
const NDLA_B = 'https://ndla.no/r/bransjelare-tp-tol-vg2---beta/';
const N = {
  emne:      ['Verdikjede og vareflyt', 'https://ndla.no/e/bransjelare-tp-tol-vg2---ressurssamling/verdikjede-og-vareflyt/c2b25b1df2', 'Emne'],
  begreper:  ['Definisjoner av viktige begreper', NDLA_B + 'definisjoner-av-viktige-begreper/56d6d0c78f', 'Fagstoff'],
  handel:    ['Vareflyten gjennom en handelsbedrift', 'https://ndla.no/nb/subject:1:67a5a464-ee5b-4b21-b383-fb744460dce4/topic:2:109314/resource:1:109355', 'Fagstoff'],
  avfallRet: ['Varekjøp fører til avfall og returtransporter', 'https://ndla.no/subjects/subject:36/topic:1:109314/resource:1:109350', 'Fagstoff'],
  typer:     ['Ulike typer avfall', 'https://ndla.no/nb/subject:1:67a5a464-ee5b-4b21-b383-fb744460dce4/topic:878097af-9236-47e5-a2af-ced906bcd0c8/resource:1:111921', 'Fagstoff'],
  emballasje:['Emballasjeavfall', 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---beta/emballasjeavfall/f837af0fa1', 'Fagstoff'],
  gronn:     ['Grønn logistikk', 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---beta/gronn-logistikk/8838cd4ba0', 'Fagstoff'],
  grontpunkt:['Grønt Punkt Norge: Hva skjer med emballasjen?', 'https://www.grontpunkt.no/', 'Kilde'],
  sortere:   ['Sortere.no: Hvor skal avfallet?', 'https://sortere.no/', 'Kilde']
};

/* ---------- Koblinger til andre sider ---------- */
const GRONN = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Mer om miljø:</b> Hvordan en transportbedrift kan kutte utslipp og jobbe med sirkulær økonomi, lærer du i <a href="/bransjelaere/kap3/">Bransjelære kapittel 3 Grønn logistikk →</a></div>`;
const KAP1 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med TLL.</b> Hvordan varene flyter gjennom et lager – mottak, plukk, pakking og utlevering – lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap1/">TLL kapittel 1 Lager og terminal →</a></div>`;
const KAP4 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med TLL.</b> Emballasjenivåer, ombruksemballasje og merking for kildesortering lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap4/">TLL kapittel 4 Emballering og merking →</a></div>`;

/* ---------- Forklaringstegninger – egne SVG-er ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const boks = (x, y, w, h, fill, stroke, tekst, fs = 13, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;
const FIGUR = {
  t1: { tekst: 'Varekretsløpet: Blå piler er logistikk (nedstrøms, mot kunden). Grønne piler er returlogistikk og gjenvinning (oppstrøms, tilbake). Mellom hvert ledd er det transport.',
    svg: `<svg viewBox="0 0 600 260" ${S} role="img" aria-label="Kretsløp fra råvareprodusent via industri, grossist og butikk til kunde, og tilbake via kildesortering og gjenvinning"><rect width="600" height="260" fill="#fff"/>
      <defs><marker id="pb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${F.bla}"/></marker>
      <marker id="pg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${F.gronn}"/></marker></defs>
      ${boks(20, 20, 130, 44, F.blaL, F.bla, 'Råvare')}
      ${boks(235, 20, 130, 44, F.blaL, F.bla, 'Industri')}
      ${boks(450, 20, 130, 44, F.blaL, F.bla, 'Grossist')}
      ${boks(450, 108, 130, 44, F.blaL, F.bla, 'Butikk')}
      ${boks(450, 196, 130, 44, F.gulL, F.gul, 'Sluttbruker')}
      ${boks(235, 196, 130, 44, F.gronnL, F.gronn, 'Kildesortering')}
      ${boks(20, 196, 130, 44, F.gronnL, F.gronn, 'Gjenvinning')}
      <g stroke="${F.bla}" stroke-width="3" fill="none"><path d="M150 42h80" marker-end="url(#pb)"/><path d="M365 42h80" marker-end="url(#pb)"/><path d="M515 64v40" marker-end="url(#pb)"/><path d="M515 152v40" marker-end="url(#pb)"/></g>
      <g stroke="${F.gronn}" stroke-width="3" fill="none"><path d="M450 218h-80" marker-end="url(#pg)"/><path d="M235 218h-80" marker-end="url(#pg)"/><path d="M85 196V68" marker-end="url(#pg)"/></g>
      <text x="300" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="${F.gra}">Transport mellom hvert ledd</text></svg>` },
  t4: { tekst: 'Avfallshierarkiet: Jo høyere opp, jo bedre for miljøet. Først forebygge, så ombruke, så materialgjenvinne, så energiutnytte – og deponere bare det som er igjen.',
    svg: `<svg viewBox="0 0 600 250" ${S} role="img" aria-label="Avfallshierarkiet som en trapp med fem trinn fra avfallsreduksjon øverst til deponering nederst"><rect width="600" height="250" fill="#fff"/>
      ${boks(200, 15, 200, 38, F.gronnL, F.gronn, '1 Avfallsreduksjon')}
      ${boks(165, 60, 270, 38, F.gronnL, F.gronn, '2 Ombruk')}
      ${boks(130, 105, 340, 38, F.blaL, F.bla, '3 Materialgjenvinning')}
      ${boks(95, 150, 410, 38, F.gulL, F.gul, '4 Energiutnyttelse')}
      ${boks(60, 195, 480, 38, F.rodL, F.rod, '5 Deponering')}
      <text x="560" y="40" text-anchor="end" font-size="12" fill="${F.gronn}" font-weight="700">best</text>
      <text x="560" y="220" text-anchor="end" font-size="12" fill="${F.rod}" font-weight="700">dårligst</text></svg>` }
};

TLL.registrer({
  id: 'bl-kap8',
  fag: 'Bransjelære',
  nr: 8,
  tittel: 'Verdikjeder fra produksjon til sluttbruker – og gjenvinning',
  kortTittel: 'Verdikjeder og gjenvinning',
  oppsett: 'fokus',
  ingress: 'Fra tømmerstokk og råolje til ferdig vare i butikken – og tilbake som gjenvunnet råstoff. Du lærer hvordan varer flyter gjennom råvareprodusenter, industri og handel, hva JIT og forsyningskjeder er, og hvordan avfall blir sortert og gjenvunnet.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'beskrive verdikjeder fra produksjon til sluttbruker og gjenvinning' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». */
  fastePoster: {
    spill: '/spill/kjapt/?k=bl-kap8',
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:8',
    ovelsesbank: false
  },
  exitTicket: [
    'Tegn eller beskriv varekretsløpet med minst fem ledd.',
    'Hva er forskjellen på logistikk og returlogistikk?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    laerebok: 'Bransjelære, kapittel 8 (s. 217–255)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 8',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Verdikjede og vareflyt» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Varekretsløpet og viktige begreper',
    figur: FIGUR.t1,
    kort: 'Hva en vare, et kjøp og gods er – og forskjellen på logistikk, returlogistikk, grønn logistikk og tredjepartslogistikk.',
    bok: 'Bransjelære 8.1–8.2 (s. 218–223)',
    mal: ['beskrive hovedleddene i varekretsløpet','forklare forskjellen på forbrukerkjøp, hentekjøp, plasskjøp og sendekjøp','forklare logistikk, returlogistikk, grønn logistikk og tredjepartslogistikk'],
    punkter: [
      '<b>Varekretsløpet</b>: råvareprodusent → industri (ferdigvareprodusent) → grossist → detaljist (butikk) → sluttbruker → kildesortering → gjenvinning → ny råvare.',
      'De fleste bedrifter <b>spesialiserer</b> seg på det de er best på, og kjøper resten av <b>tredjepartsleverandører</b>. Derfor går varene gjennom mange bedrifter.',
      'En <b>vare</b> er noe som noen eier og kan selge. Under transport kalles varen <b>gods</b> (vegfraktloven).',
      '<b>Forbrukerkjøp</b>: næringsdrivende selger til privatperson (forbrukerkjøpsloven). <b>Handelskjøp</b>: mellom næringsdrivende (kjøpsloven). Ved netthandel gir <b>angrerettloven</b> 14 dagers angrerett.',
      'Etter kjøpsloven: <b>Hentekjøp</b> – kjøper henter selv. <b>Plasskjøp</b> – selger kjører ut med egen bil i sitt område. <b>Sendekjøp</b> – varen sendes med en ekstern transportør.',
      '<b>Logistikk</b> er styring av vare-, informasjons- og pengestrømmen – nedstrøms mot kunden. <b>Returlogistikk</b> er vareflyten tilbake (oppstrøms). <b>Grønn logistikk</b> handler om å hindre avfall og forurensning gjennom hele produktets levetid.',
      '<b>Tredjepartslogistikk (3PL)</b>: En bedrift kjøper lager- og transporttjenester fra en logistikkbedrift i stedet for å gjøre det selv.'
    ],
    ekstra: GRONN,
    ndla: [N.begreper, N.emne, N.gronn],
    arbeidsbok: 'Oppgavene til 8.1 og 8.2',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Ledd i en kjede', tekst:['Du er ett ledd i en lang kjede. Når du gjør jobben din godt, merker kunden det – selv om hun aldri ser deg.','Hvis ett ledd svikter, stopper hele kjeden.','Å forstå helheten gjør at du tar bedre valg i ditt eget ledd.'], sporsmal:['Hvilket ledd i kjeden kunne du tenke deg å jobbe i?','Hva skjer i kjeden hvis sjåføren kommer to timer for sent?'], handling:'Velg en vare du har brukt i dag. Skriv ned leddene den har gått gjennom.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: vareflyt', kort:[
        ['Varekretsløp','Alle trinnene en vare går gjennom – fra råvare til gjenvinning.'],
        ['Primærnæring','Jordbruk, skogbruk, fiske, fangst og utvinning.'],
        ['Grossist','Mellomledd som kjøper inn store mengder og selger videre til butikker.'],
        ['Detaljist','Butikk som selger til sluttbrukeren.'],
        ['Gods','Varer under transport.'],
        ['Sendekjøp','Kjøp der varen sendes med en ekstern transportør.'],
        ['Logistikk','Styring av vareflyten fra produsent til kunde.'],
        ['Returlogistikk','Vareflyten tilbake fra kunde til selger eller produsent.'],
        ['Grønn logistikk','Å forebygge avfall og forurensning gjennom hele produktets levetid.'],
        ['Tredjepartslogistikk','Logistikktjenester kjøpt fra en ekstern bedrift.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Begrepene', sp:[
        { q:'Hva er primærnæringene?', a:['Jordbruk, skogbruk, fiske, fangst og utvinning','Butikker og grossister','Transport og lager','Banker og forsikring'], r:0, f:'Vareflyten starter i primærnæringene.' },
        { q:'Hva kalles varer under transport?', a:['Gods','Avfall','Halvfabrikat','Råvare'], r:0, f:'Vegfraktloven bruker ordet gods.' },
        { q:'Hva er returlogistikk?', a:['Vareflyten tilbake fra kunden til selgeren eller produsenten','Vareflyten fra fabrikk til butikk','Lagerstyring','Fortolling'], r:0, f:'Returlogistikk går oppstrøms.' },
        { q:'Hvor lang angrerett har en forbruker ved netthandel?', a:['14 dager','3 dager','30 dager','Ingen'], r:0, f:'Angrerettloven – og det gir mange returer.' },
        { q:'Hva er et hentekjøp?', a:['Kjøperen henter varen selv hos selgeren','Selgeren kjører varen ut','Varen sendes med posten','Varen leies'], r:0, f:'Varen er levert når kjøperen har overtatt den.' },
        { q:'Hva er en grossist?', a:['Et mellomledd som kjøper store mengder og selger videre til butikker','En butikk','En fabrikk','En sluttbruker'], r:0, f:'Grossister har ofte sentral- og regionlagre.' }
      ]},
      { type:'order', id:'t1-o1', nivaa:1, tittel:'Varekretsløpet', instr:'Sett leddene i riktig rekkefølge.', steg:[
        'Råvareprodusent','Industri (ferdigvareprodusent)','Grossist','Detaljist (butikk)','Sluttbruker','Kildesortering','Gjenvinning'
      ], f:'Gjenvunnet materiale blir ny råvare – derfor er det et kretsløp.' },
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Hvilken type kjøp?', instr:'Koble situasjonen med riktig kjøpstype.', par:[
        ['Snekkeren henter materialer selv på trelasten','Hentekjøp'],
        ['Bakeriet kjører brød ut til kafeene i byen med egen bil','Plasskjøp'],
        ['Fabrikken i Sandnes sender maling til Tromsø med en speditør','Sendekjøp'],
        ['Du kjøper sko på nett fra en norsk nettbutikk','Forbrukerkjøp'],
        ['To bedrifter handler med hverandre','Handelskjøp']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Begreper i praksis', sp:[
        { q:'En møbelfabrikk lar et logistikkfirma lagre og kjøre ut alle møblene. Hva kalles det?', a:['Tredjepartslogistikk','Returlogistikk','Hentekjøp','Kabotasje'], r:0, f:'Logistikkfirmaet er en tredjepartsleverandør.' },
        { q:'Kunder sender tilbake klær de har kjøpt på nett. Hvilken del av logistikken er det?', a:['Returlogistikk','Grønn logistikk','Forsyningskjede','Plasskjøp'], r:0, f:'Vareflyten går tilbake mot selgeren.' },
        { q:'Når er varen levert ved et sendekjøp (uten annen avtale)?', a:['Når den er overlevert til fraktføreren','Når kunden har åpnet pakken','Når fakturaen er betalt','Når den er produsert'], r:0, f:'Kjøpsloven § 7: levering ved overgivelse til fraktfører.' },
        { q:'En produsent designer en vare slik at alle deler kan gjenvinnes. Hva er det et eksempel på?', a:['Grønn logistikk','Returlogistikk','Tredjepartslogistikk','Transittering'], r:0, f:'Grønn logistikk forebygger avfall gjennom hele levetiden.' },
        { q:'Hvorfor går varer i dag gjennom mange bedrifter i stedet for én?', a:['Bedriftene spesialiserer seg på det de er best på og kjøper resten','Fordi loven krever det','Fordi transport er gratis','Fordi kundene vil det'], r:0, f:'Spesialisering gir lavere kostnader og høyere kvalitet.' },
        { q:'Hvorfor gir netthandel mye returtransport?', a:['Angreretten gjør at mange sender varer tilbake','Fordi pakker ofte forsvinner','Fordi butikker ikke vil ha dem','Fordi det er billigere'], r:0, f:'Returer koster penger og gir utslipp.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder kjeden', sp:[
        { q:'Hvorfor kan gratis retur i netthandel være et miljøproblem?', a:['Det gir mange ekstra transporter og mye emballasje som blir avfall','Det gir mindre transport','Det er ikke et problem','Fordi returvarer alltid kastes på fylling'], r:0, f:'Billig for kunden – men noen betaler for transporten og utslippene.' },
        { q:'Hva er den største risikoen for en bedrift som setter bort all transport til en tredjepart?', a:['Den blir avhengig av at leverandøren leverer til rett tid og kvalitet','Ingen risiko','At den får for mange sjåfører','At varene blir dyrere å produsere'], r:0, f:'Derfor er gode avtaler og oppfølging viktig.' },
        { q:'Hvordan kan en transportbedrift bidra til grønn logistikk?', a:['Bruke ombruksemballasje, fylle bilene bedre og hente returemballasje på tilbaketuren','Kjøre flere halvtomme biler','Bruke mer engangsplast','Kjøre fortere'], r:0, f:'Fyllingsgrad og retur på samme tur gir mindre utslipp per vare.' },
        { q:'Hvorfor er det nyttig for en sjåfør å kjenne hele varekretsløpet?', a:['Han forstår hvorfor tid, temperatur og håndtering betyr noe for de neste leddene','Det er ikke nyttig','Fordi han skal produsere varene','For å kunne bytte jobb'], r:0, f:'Helhetsforståelse gir bedre beslutninger.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Følg en vare', q:'Velg én vare (for eksempel en melkekartong, en mobiltelefon eller en europall). Beskriv varekretsløpet fra råvare til gjenvinning, og marker hvor det trengs transport og hvilken type transport.', punkter:[
        'Råvare og hvor den kommer fra',
        'Industri og produksjon',
        'Grossist, butikk og sluttbruker',
        'Hva skjer når varen er brukt opp?',
        'Hvor er transporten viktigst, og hvorfor?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Vareflyten: råvare, industri og handel',
    kort: 'Hvordan tømmer blir til papir, melk blir til smør – og hvordan dagligvarekjedene får varene ut i butikkene.',
    bok: 'Bransjelære 8.3–8.5 og 8.9 (s. 223–228 og 234)',
    mal: ['beskrive vareflyten for en råvareprodusent med et eksempel','forklare hva en industribedrift gjør med råvarer og halvfabrikater','forklare hvordan handelsnæringen bruker sentrallager og regionlager'],
    punkter: [
      '<b>Råvareprodusenter</b>: Tømmer hogges og fraktes til <b>lunneplass</b>, så med tømmerbil eller tog til sagbruk eller cellulosefabrikk. Fisk, melk, malm og råolje går til industrien på samme måte.',
      '<b>Innsatsfaktorer</b> er det som går inn i en produksjon. <b>Halvfabrikat</b> er et produkt som skal bearbeides mer. <b>Ferdigvare</b> er klar til salg.',
      '<b>Industribedrifter</b> omdanner råvarer og halvfabrikater til nye produkter – for eksempel meieri (melk → smør), sagbruk (tømmer → plank) eller oljeraffineri (råolje → plast).',
      'Noen industribedrifter bare <b>monterer</b> deler som andre har produsert, for eksempel bilfabrikker.',
      '<b>Handelsnæringen</b> er delt i dagligvarekjeder (for eksempel NorgesGruppen, Coop og Rema 1000) og faghandelskjeder (for eksempel byggevarer og VVS).',
      'Kjedene har <b>sentrallager</b> og <b>regionlager</b> nær store byer, slik at butikkene kan fylles opp raskt. Regionlageret plukker frys, kjøl, tørrvarer og frukt/grønt i hver sin sone.',
      'Ulike varer krever ulike <b>distribusjonskanaler</b>: kjølebil for meieri, lange tilhengere for rør, fly til Svalbard.'
    ],
    ekstra: KAP1,
    ndla: [N.handel, N.emne, ['Tverrfaglig: Hvor reiser Temu-pakken din?', 'https://tllfluenseren.no/fellesfag/tverrfaglig/netthandel/', 'Tverrfaglig']],
    arbeidsbok: 'Oppgavene til 8.3–8.5 og 8.9',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Butikkhylla fylles om natta', tekst:['Når du handler, er hylla full. Det er fordi noen har plukket, pakket og kjørt mens du sov.','Lagerarbeidere og sjåfører er usynlige helter i hverdagen.','Faget ditt holder samfunnet i gang.'], sporsmal:['Hvor ligger det nærmeste regionlageret for en dagligvarekjede?','Hvilken jobb på et regionlager virker mest spennende?'], handling:'Se på en vare i kjøleskapet. Finn ut hvor den er produsert.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: produksjon og handel', kort:[
        ['Råvare','Materiale fra naturen som skal bearbeides.'],
        ['Innsatsfaktor','Det som går inn i en produksjon.'],
        ['Halvfabrikat','Produkt som skal bearbeides mer før det er ferdig.'],
        ['Ferdigvare','Produkt som er klart til salg.'],
        ['Lunneplass','Sted der tømmeret samles før det hentes med tømmerbil.'],
        ['Sentrallager','Kjedens hovedlager som kjøper inn fra industrien.'],
        ['Regionlager','Lager nær en landsdel som forsyner butikkene der.'],
        ['Faghandel','Butikker som selger én type varer, for eksempel byggevarer.'],
        ['Distribusjonskanal','Veien varen tar fra produsent til kunde.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Fra råvare til butikk', sp:[
        { q:'Hva er en lunneplass?', a:['Et sted der tømmeret samles før det hentes med tømmerbil','Et lager for frosne varer','En butikk','En havn'], r:0, f:'Tømmeret fraktes fra skogen til lunneplassen.' },
        { q:'Hva er et halvfabrikat?', a:['Et produkt som skal bearbeides mer','En ferdig vare','Avfall','En råvare rett fra naturen'], r:0, f:'Eksempel: plastgranulat som blir til plastprodukter.' },
        { q:'Hva gjør et meieri?', a:['Gjør råmelk om til produkter som lettmelk, smør og ost','Selger melk i butikk','Kjører melk','Produserer gress'], r:0, f:'Meieriet er en industribedrift.' },
        { q:'Hvilken er en dagligvarekjede?', a:['Rema 1000','Statens vegvesen','Tolletaten','Avinor'], r:0, f:'Andre eksempler er NorgesGruppen og Coop.' },
        { q:'Hvorfor har kjedene regionlager?', a:['For å fylle opp butikkene raskt i hver landsdel','For å spare på lys','Fordi loven krever det','For å lagre avfall'], r:0, f:'Kort avstand gir rask etterfylling.' },
        { q:'Hva er innsatsfaktorer for en bonde som dyrker poteter?', a:['Settepoteter, jord og gjødsel','Ferdige potetgull','Butikkhyller','Lastebiler'], r:0, f:'Innsatsfaktorer er det som går inn i produksjonen.' }
      ]},
      { type:'sort', id:'t2-s1', nivaa:2, tittel:'Hvor i kjeden?', instr:'Sorter bedriftene.', kat:['Råvareprodusent','Industri','Handel'], items:[
        ['Skogeier som hogger tømmer',0,'Primærnæring.'],
        ['Fiskebåt',0,'Primærnæring.'],
        ['Sagbruk',1,'Bearbeider tømmer.'],
        ['Meieri',1,'Bearbeider melk.'],
        ['Regionlager for en dagligvarekjede',2,'Handel – grossistledd.'],
        ['Byggevarebutikk',2,'Handel – detaljist.'],
        ['Oljefelt i Nordsjøen',0,'Utvinning.'],
        ['Fabrikk som lager maling',1,'Industri.']
      ], f:'Råvare → industri → handel.' },
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Vareflyt i praksis', sp:[
        { q:'Butikkene bestiller varer etter stengetid. Hva skjer først på regionlageret?', a:['Ordren splittes i delordrer for frys, kjøl, tørrvarer og frukt/grønt','Varene lastes på bilen','Varene kastes','Sjåføren kjører'], r:0, f:'Plukkerne i hver sone jobber samtidig.' },
        { q:'Hvorfor trenger meieriprodukter en annen distribusjonskanal enn rør til byggeplasser?', a:['De må holdes kalde og leveres raskt','Rør er tyngre å selge','Meieriprodukter kan sendes som brev','Det trenger de ikke'], r:0, f:'Varens egenskaper styrer valg av transport.' },
        { q:'Ryfylke Nærfrakt kjører fisk fra et oppdrettsanlegg til et filetanlegg. Hvilke ledd kobler bedriften?', a:['Råvareprodusent og industri','Butikk og kunde','Grossist og butikk','Gjenvinning og råvare'], r:0, f:'Filetanlegget er industri.' },
        { q:'Hvordan kommer dagligvarer til Svalbard?', a:['Blant annet med fly og båt','Med tog','Med lastebil hele veien','Med drone alltid'], r:0, f:'Avstand og geografi bestemmer transportmåten.' },
        { q:'Hva kjennetegner en industribedrift?', a:['Den omdanner råvarer og halvfabrikater til nye produkter','Den selger til forbrukere','Den kjører varer','Den henter råvarer fra naturen'], r:0, f:'Industrien bearbeider.' },
        { q:'Hvorfor sammenstilles varer fra ulike lagersoner før lasting?', a:['Så hver butikk får hele bestillingen samlet og riktig merket','For å telle avfall','For å spare strøm','Det gjøres ikke'], r:0, f:'Riktig merking gjør lossingen enkel i butikken.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder vareflyten', sp:[
        { q:'Hvorfor kan et regionlager i Sandnes være lønnsomt selv om det koster mye å drive?', a:['Kortere kjøreavstand til mange butikker gir raskere levering og lavere transportkostnader','Fordi det er billig å bygge i Sandnes','Fordi det er pålagt','Det er ikke lønnsomt'], r:0, f:'Lager og transport må sees i sammenheng.' },
        { q:'Hva er en ulempe med at mye av handelen styres fra et sentrallager på Østlandet?', a:['Varer kan bli kjørt langt fram og tilbake før de kommer til butikken','Ingen ulemper','Det gir for få lastebiler','Lokale varer kommer raskere'], r:0, f:'Lokale produsenter kan få lang omvei.' },
        { q:'Hvorfor er råolje en del av så mange varekretsløp?', a:['Den blir til drivstoff, plast, maling og mange andre produkter','Fordi den er billig','Den er bare drivstoff','Den brukes ikke i produkter'], r:0, f:'Mange dagligdagse produkter har råolje som råstoff.' },
        { q:'Hva er det beste argumentet for at sjåføren bør kjenne regionlagerets tidsplan?', a:['Butikkene og lageret planlegger rundt faste tider, og forsinkelser forplanter seg','Det er ikke viktig','Fordi sjåføren skal plukke','For å få lunsj'], r:0, f:'Logistikk er samspill.' }
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Fra skog til panel', intro:'En byggevarekjede vil vite hvorfor det malte ytterpanelet de selger er blitt dyrere. Ryfylke Nærfrakt kjører flere ledd i kjeden.', steg:[
        { q:'Hvilket ledd kommer først?', valg:[
          { t:'Skogeieren som hogger tømmer', ok:true, f:'Råvareprodusenten.' },
          { t:'Byggevarebutikken', ok:false, f:'Butikken er siste ledd før kunden.' },
          { t:'Malingsfabrikken', ok:false, f:'Den leverer en innsatsfaktor senere.' }
        ]},
        { q:'Sagbruket høvler og maler panelet. Hva slags bedrift er det?', valg:[
          { t:'Industri', ok:true, f:'Det bearbeider råvaren.' },
          { t:'Handel', ok:false, f:'Handelen selger videre.' },
          { t:'Primærnæring', ok:false, f:'Det er skogeieren.' }
        ]},
        { q:'Hvor kan transporten påvirke prisen mest?', valg:[
          { t:'Mellom alle ledd – særlig hvis bilene kjører halvfulle eller lange omveier', ok:true, f:'Transport er en del av kostnaden i hvert ledd.' },
          { t:'Ingen steder', ok:false, f:'Transport koster alltid noe.' },
          { t:'Bare i butikken', ok:false, f:'Butikken bruker lite transport.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'JIT og forsyningskjeder',
    kort: 'Hvordan bilfabrikker produserer «just in time», og hvorfor det i dag er hele nettverk av bedrifter som konkurrerer mot hverandre.',
    bok: 'Bransjelære 8.7–8.8 (s. 230–233)',
    mal: ['forklare hva «just in time» (JIT) betyr','forklare hva en forsyningskjede og et forsyningsnettverk er','forklare hvorfor transport er livsviktig i en JIT-produksjon'],
    punkter: [
      '<b>JIT – just in time</b>: Produksjonen er <b>ordrestyrt</b>. Deler og materialer kommer akkurat når de skal brukes, slik at det trengs minst mulig lager.',
      'Målet med JIT er å fjerne all <b>sløsing</b> – for eksempel deler som står på lager, venting og unødvendig transport inne i fabrikken.',
      'I <b>celleproduksjon</b> lager hver arbeidscelle én type komponent. Komponentene settes sammen til større deler og til slutt til ferdig produkt på <b>samlebåndet</b>.',
      'JIT gjør produksjonen <b>sårbar</b>: Stopper transporten, stopper fabrikken. Derfor er presise transportører livsviktige.',
      'En <b>forsyningskjede</b> (supply chain) er alle bedriftene som sammen får et produkt fram til kunden. Bedrifter som samarbeider tett over tid, danner <b>strategiske allianser</b> og <b>forsyningsnettverk</b>.',
      'Kostnadene <b>øker for hvert ledd</b> i kjeden – også transporten mellom leddene. Markedet bestemmer hva sluttproduktet kan koste, så alle ledd presses på pris.'
    ],
    ndla: [N.emne, N.begreper],
    arbeidsbok: 'Oppgavene til 8.7 og 8.8',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Presisjon gir yrkesstolthet', tekst:['Når en bilfabrikk venter på deler, kan hvert minutt med stans koste mye penger.','Sjåføren som kommer presist, er en del av produksjonen – ikke bare en som kjører.','Presisjon er noe du kan være stolt av.'], sporsmal:['Hva kan du selv gjøre for å være presis på jobben?','Hva bør du gjøre hvis du ser at du blir forsinket?'], handling:'Øv på å gi beskjed om forsinkelse: hvem, hva, hvor lenge og hva du gjør.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: JIT og kjeder', kort:[
        ['JIT','Just in time – deler kommer akkurat når de skal brukes.'],
        ['Ordrestyrt produksjon','Produksjonen starter først når kunden har bestilt.'],
        ['Sløsing','Alt som koster uten å skape verdi, for eksempel unødvendig lager.'],
        ['Celleproduksjon','Hver arbeidscelle lager én type komponent.'],
        ['Samlebånd','Linje der delene monteres til ferdig produkt.'],
        ['Forsyningskjede','Bedriftene som sammen får et produkt fram til kunden.'],
        ['Strategisk allianse','Tett og langsiktig samarbeid mellom bedrifter.'],
        ['Forsyningsnettverk','Mange bedrifter som samarbeider om produksjon og levering.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'JIT', sp:[
        { q:'Hva betyr JIT?', a:['Just in time – deler kommer akkurat når de trengs','Jobb i tide','Japansk industritransport','Juster i tide'], r:0, f:'JIT gir minimalt lager.' },
        { q:'Hva er målet med JIT?', a:['Å unngå sløsing, blant annet unødvendig lager','Å ha store lager','Å produsere uten ordre','Å kjøre flest mulig turer'], r:0, f:'Lager koster penger og plass.' },
        { q:'Hva betyr ordrestyrt produksjon?', a:['Produksjonen starter når kunden har bestilt','Produksjonen går uansett','Kunden produserer selv','Ingen bestiller'], r:0, f:'Derfor kan leveringstiden på en ny bil være lang.' },
        { q:'Hva er en forsyningskjede?', a:['Alle bedriftene som sammen får et produkt fram til kunden','En kjetting på lastebilen','En butikkjede','Et lager'], r:0, f:'Engelsk: supply chain.' },
        { q:'Hva skjer med en JIT-fabrikk hvis delene ikke kommer?', a:['Produksjonen stopper','Den bruker lageret','Ingenting','Den produserer fortere'], r:0, f:'Det er nesten ikke lager å ta av.' },
        { q:'Hva gjør en arbeidscelle i celleproduksjon?', a:['Lager én bestemt type komponent','Selger biler','Kjører deler','Rydder avfall'], r:0, f:'Cellene får materialer akkurat når de trenger dem.' }
      ]},
      { type:'tf', id:'t3-tf', nivaa:2, tittel:'Sant eller usant: kjeder', ps:[
        ['I dag konkurrerer ofte hele nettverk av bedrifter mot hverandre, ikke bare enkeltbedrifter.', true, 'Kjedens samlede pris og kvalitet avgjør.'],
        ['Kostnadene til et produkt synker for hvert ledd i kjeden.', false, 'De øker – også på grunn av transporten mellom leddene.'],
        ['JIT gjør produksjonen mindre avhengig av transport.', false, 'JIT gjør den mer avhengig av presis transport.'],
        ['En bilfabrikk kan få deler fra mange land.', true, 'Forsyningsnettverket kan strekke seg over hele Europa og verden.'],
        ['Markedet bestemmer ofte hvor høy sluttprisen kan være.', true, 'Derfor blir alle ledd presset på pris.'],
        ['Med JIT trenger fabrikken et stort lager av deler.', false, 'Poenget er minst mulig lager.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'JIT i praksis', sp:[
        { q:'Ryfylke Nærfrakt leverer deler til en fabrikk som bruker JIT. Hva er viktigst for kunden?', a:['At leveransen kommer presist – verken for sent eller altfor tidlig','At bilen er ny','At sjåføren er rask','Laveste pris uansett'], r:0, f:'For tidlig levering krever lagerplass, for sent stopper produksjonen.' },
        { q:'Hvorfor kan for tidlig levering også være et problem i JIT?', a:['Fabrikken har ikke lagerplass til delene','Det er aldri et problem','Fordi sjåføren får mindre lønn','Fordi delene blir dårlige'], r:0, f:'JIT betyr akkurat i tide.' },
        { q:'En ferje blir innstilt og delene blir forsinket. Hva bør transportøren gjøre?', a:['Varsle kunden straks og finne en alternativ rute','Vente og si ingenting','Kjøre hjem','Skylde på ferja senere'], r:0, f:'Tidlig varsling gir kunden mulighet til å planlegge.' },
        { q:'Hvorfor øker kostnadene for hvert ledd i forsyningskjeden?', a:['Hvert ledd legger til produksjon, transport og fortjeneste','Fordi varene blir tyngre','Fordi avgiftene halveres','De øker ikke'], r:0, f:'Sluttprisen er summen av alle leddene.' },
        { q:'Hva er en strategisk allianse?', a:['Et tett og langsiktig samarbeid mellom bedrifter','En engangsavtale','En fagforening','En type kontrakt for sjåfører'], r:0, f:'Bedriftene tilpasser seg hverandre.' },
        { q:'Hvorfor er JIT-leveranser ofte planlagt med faste tidsvinduer?', a:['Så fabrikken og transportøren kan planlegge produksjon og kjøring sammen','For å få lunsj','Fordi loven krever det','For å kunne kjøre om natta'], r:0, f:'Faste vinduer gir forutsigbarhet.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder JIT', sp:[
        { q:'Hva er den største svakheten ved JIT?', a:['Sårbarhet – små forstyrrelser i transport eller hos leverandører kan stoppe produksjonen','Det gir for store lager','Det er for billig','Ingen svakheter'], r:0, f:'Pandemi, streik og vær har vist dette.' },
        { q:'Hvordan kan en bedrift redusere sårbarheten uten å gi opp JIT?', a:['Ha et lite sikkerhetslager av kritiske deler og flere leverandører','Kutte alle leverandører','Slutte å varsle','Bruke én transportør uten reserve'], r:0, f:'Det handler om å balansere kostnad og risiko.' },
        { q:'Hvorfor kan JIT gi flere, men mindre leveranser?', a:['Delene skal komme akkurat når de trengs, ikke i store partier','Fordi bilene er små','Fordi lageret er stort','Det gir ikke flere leveranser'], r:0, f:'Det kan gi mer transport – en miljøutfordring.' },
        { q:'Hvorfor må alle i et forsyningsnettverk ta ansvar for kostnadene?', a:['Sluttprisen må være konkurransedyktig, og alle ledd bidrar til den','Fordi staten krever det','Bare fabrikken har ansvar','Bare transportøren har ansvar'], r:0, f:'Et dyrt ledd kan gjøre hele produktet usalgbart.' }
      ]},
      { type:'reflect', id:'t3-r1', nivaa:3, tittel:'Når kjeden ryker', q:'Tenk deg at en viktig leverandør i Tyskland ikke kan levere på en uke. Beskriv hva som skjer med en JIT-fabrikk i Norge, og hva transportøren kan gjøre for å hjelpe.', punkter:[
        'Hva skjer med produksjonen?',
        'Hvem rammes videre i kjeden?',
        'Hva kan transportøren gjøre?',
        'Hva bør fabrikken lære av dette?'
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Gjenvinning og avfallshierarkiet',
    figur: FIGUR.t4,
    kort: 'Hvorfor vi sorterer avfall, hvilke trinn avfallshierarkiet har, og hvordan returordningene for emballasje finansieres.',
    bok: 'Bransjelære 8.6 og 8.10 (s. 228–230 og 234–243). NB: Matavfall blir i dag mest til biogass.',
    mal: ['forklare hvorfor vi sorterer avfall','forklare de fem trinnene i avfallshierarkiet','forklare forskjellen på emballasjeavfall og produktavfall, og hvordan returordningene finansieres'],
    punkter: [
      'Når et produkt er brukt opp, blir det <b>avfall</b>. Før havnet nesten alt på fylling. Det forurenset luft, jord og vann.',
      'Vi sorterer fordi: matavfall og papir på fylling gir <b>metangass</b> (sterk klimagass), farlige stoffer kan forurense grunnvannet, og papir, metall, glass og plast kan bli <b>nye råvarer</b>.',
      '<b>Avfallshierarkiet</b>: 1 avfallsreduksjon → 2 ombruk → 3 materialgjenvinning → 4 energiutnyttelse (brenning med varmegjenvinning) → 5 deponering.',
      'Det er forbudt å deponere <b>nedbrytbart avfall</b> (som matavfall og papir) på fylling. Matavfall blir i dag i stor grad til <b>biogass</b> og biogjødsel.',
      '<b>Emballasjeavfall</b> kommer fra innpakningen, <b>produktavfall</b> er selve produktet når det er kassert.',
      'Bedrifter som lager emballasje, betaler et <b>vederlag</b> til returordningene. <b>Grønt Punkt Norge</b> organiserer innsamling og gjenvinning av emballasje, og pantesystemet for flasker og bokser drives av <b>Infinitum</b>.',
      '<b>Kommunen</b> samler inn husholdningsavfall. <b>Næringslivet</b> må selv levere sitt avfall til godkjente mottak.'
    ],
    ekstra: KAP4 + GRONN,
    ndla: [N.avfallRet, N.typer, N.emballasje, N.grontpunkt],
    arbeidsbok: 'Oppgavene til 8.6 og 8.10',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Avfall er en ressurs', tekst:['Det du kaster, kan bli en ny europall, en ny flaske eller strøm i ledningen.','Transportbransjen frakter ikke bare varer – den frakter også ressurser tilbake.','Godt sortert avfall er verdt penger. Dårlig sortert avfall koster.'], sporsmal:['Hvor mye avfall tror du en butikk kaster hver dag?','Hva kan du gjøre annerledes hjemme?'], handling:'Finn ut på sortere.no hvor du skal levere en tom malingsboks i din kommune.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: gjenvinning', kort:[
        ['Avfallshierarkiet','Rangering av hva vi helst skal gjøre med avfall – fra reduksjon til deponering.'],
        ['Avfallsreduksjon','Å lage mindre avfall i utgangspunktet.'],
        ['Ombruk','Å bruke en ting om igjen, slik den er.'],
        ['Materialgjenvinning','Å lage nye produkter av materialet i avfallet.'],
        ['Energiutnyttelse','Å brenne avfall og bruke varmen.'],
        ['Deponering','Å legge avfall på fylling.'],
        ['Emballasjeavfall','Avfall fra innpakning.'],
        ['Produktavfall','Et produkt som er kassert.'],
        ['Kildesortering','Å sortere avfallet der det oppstår.'],
        ['Metangass','Sterk klimagass som dannes når organisk avfall brytes ned uten luft.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Hierarkiet', sp:[
        { q:'Hva er det øverste og beste trinnet i avfallshierarkiet?', a:['Avfallsreduksjon','Deponering','Energiutnyttelse','Materialgjenvinning'], r:0, f:'Best er avfall som aldri oppstår.' },
        { q:'Hva er det nederste trinnet?', a:['Deponering','Ombruk','Materialgjenvinning','Avfallsreduksjon'], r:0, f:'Deponering er siste utvei.' },
        { q:'Hva er ombruk?', a:['Å bruke en ting om igjen slik den er','Å smelte den om','Å brenne den','Å grave den ned'], r:0, f:'Eksempel: europaller og plastkasser som går i retur.' },
        { q:'Hvilken gass dannes når matavfall brytes ned på en fylling?', a:['Metan','Oksygen','Helium','Nitrogen'], r:0, f:'Metan er en sterk klimagass.' },
        { q:'Hvem samler inn husholdningsavfall?', a:['Kommunen','Hver butikk','Tolletaten','Staten direkte'], r:0, f:'Husholdningene betaler renovasjonsgebyr.' },
        { q:'Hva er produktavfall?', a:['Et produkt som er kassert','Innpakningen rundt et produkt','Matrester','Gass'], r:0, f:'Emballasjeavfall er innpakningen.' }
      ]},
      { type:'order', id:'t4-o1', nivaa:1, tittel:'Avfallshierarkiet', instr:'Sett trinnene i rekkefølge fra best til dårligst.', steg:[
        'Avfallsreduksjon','Ombruk','Materialgjenvinning','Energiutnyttelse','Deponering'
      ], f:'Jo høyere opp, jo mindre ressurser går tapt.' },
      { type:'sort', id:'t4-s1', nivaa:2, tittel:'Hvilket trinn?', instr:'Hvilket trinn i avfallshierarkiet er eksemplet?', kat:['Reduksjon','Ombruk','Materialgjenvinning','Energiutnyttelse'], items:[
        ['Butikken bestiller presist slik at mindre mat går ut på dato',0,'Mindre avfall oppstår.'],
        ['Plastkasser for frukt vaskes og brukes igjen',1,'Ombruksemballasje.'],
        ['Brukt papp blir til ny bølgepapp',2,'Materialet brukes på nytt.'],
        ['Restavfall brennes og varmer opp boliger',3,'Fjernvarme.'],
        ['En produsent bruker tynnere plast i emballasjen',0,'Mindre materiale.'],
        ['Europaller repareres og går i retur',1,'Ombruk.'],
        ['Aluminiumsbokser smeltes om',2,'Materialgjenvinning.']
      ], f:'Huskeregel: Mindre – igjen – nytt – varme – fylling.' },
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Gjenvinning i praksis', sp:[
        { q:'Hvorfor skal papir ikke deponeres?', a:['Det kan materialgjenvinnes, og det danner metan når det brytes ned','Det er for tungt','Det er farlig avfall','Det skal deponeres'], r:0, f:'Deponiforbud for nedbrytbart avfall.' },
        { q:'Hva skjer med matavfall i mange kommuner i dag?', a:['Det blir til biogass og biogjødsel','Det graves ned','Det sendes til utlandet','Det blir dyrefôr'], r:0, f:'Biogass kan brukes som drivstoff i busser og lastebiler.' },
        { q:'Hvem betaler for returordningene for emballasje?', a:['Bedriftene som setter emballasjen på markedet','Bare kommunen','Bare sjåførene','Ingen'], r:0, f:'Vederlaget beregnes etter mengden emballasje.' },
        { q:'En lastebil kjører varer ut og henter presset papp på tilbaketuren. Hva er fordelen?', a:['Bilen slipper å kjøre tom, og pappen blir gjenvunnet','Det gir dobbel lønn','Ingen fordel','Pappen blir dyrere'], r:0, f:'Returtransport er en del av grønn logistikk.' },
        { q:'Hva er en europall som repareres og brukes igjen, et eksempel på?', a:['Ombruk','Deponering','Energiutnyttelse','Avfallsreduksjon på fabrikken'], r:0, f:'Ombruk er trinn 2 i hierarkiet.' },
        { q:'Hvorfor må plastemballasje være ren før den leveres til gjenvinning?', a:['Skitten plast er vanskelig å gjenvinne og kan ødelegge et helt parti','Fordi den skal brukes i mat igjen','Fordi den er farlig','Det spiller ingen rolle'], r:0, f:'Det som er vanskelig å rengjøre, går i restavfallet.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder gjenvinningen', sp:[
        { q:'Hvorfor er ombruk bedre enn materialgjenvinning?', a:['Ombruk krever mindre energi fordi produktet ikke må smeltes eller bearbeides på nytt','Det er ikke bedre','Fordi ombruk gir mer avfall','Fordi materialgjenvinning er ulovlig'], r:0, f:'Hver bearbeiding bruker energi og gir tap.' },
        { q:'En bedrift sier: «Vi brenner alt, det er jo energigjenvinning.» Hva svarer du?', a:['Det er bedre enn deponi, men materialer som kunne vært gjenvunnet går tapt','Det er det beste','Det er ulovlig','Det er ombruk'], r:0, f:'Energiutnyttelse er trinn 4 av 5.' },
        { q:'Hva er en konflikt mellom JIT og gjenvinning?', a:['Mange små leveranser kan gi mer emballasje og transport','JIT gir mindre emballasje','Det er ingen sammenheng','JIT forbyr gjenvinning'], r:0, f:'Ombruksemballasje kan løse noe av dette.' },
        { q:'Hvorfor lønner det seg ofte for en butikk å sortere papp godt?', a:['Ren papp har verdi og koster mindre å levere enn blandet avfall','Fordi kommunen henter gratis','Det lønner seg aldri','Fordi papp er farlig avfall'], r:0, f:'Blandet avfall er dyrt å behandle.' }
      ]},
      { type:'case', id:'t4-case', nivaa:3, tittel:'Case: Returtransport fra butikkene', intro:'Ryfylke Nærfrakt kjører varer til ti butikker i Ryfylke hver dag. Butikkene har mye papp, plastfolie og tomme plastkasser.', steg:[
        { q:'Hva er den beste løsningen for plastkassene?', valg:[
          { t:'Ta dem med tilbake på bilen, så de kan vaskes og brukes igjen', ok:true, f:'Ombruk.' },
          { t:'Kaste dem i restavfallet', ok:false, f:'Kassene har verdi og kan brukes mange ganger.' },
          { t:'Brenne dem', ok:false, f:'Det er langt ned i hierarkiet.' }
        ]},
        { q:'Hva bør butikkene gjøre med pappen?', valg:[
          { t:'Presse den i baller og sende den til materialgjenvinning', ok:true, f:'Papp blir til ny papp.' },
          { t:'Blande den med matavfall', ok:false, f:'Da blir den vanskelig å gjenvinne.' },
          { t:'Legge den på fylling', ok:false, f:'Det er forbudt å deponere papir og papp.' }
        ]},
        { q:'Hvorfor er dette lønnsomt for Ryfylke Nærfrakt?', valg:[
          { t:'Bilen er likevel på vei tilbake, og bedriften kan ta betalt for returtransporten', ok:true, f:'Bedre utnyttelse av bilen.' },
          { t:'Det er ikke lønnsomt', ok:false, f:'Tomkjøring er dyrere.' },
          { t:'Fordi avfall er gratis å frakte', ok:false, f:'Det koster, men det kan faktureres.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Husholdningsavfall, næringsavfall og farlig avfall',
    kort: 'Hvem har ansvaret for hvilket avfall, hvordan farlig avfall og EE-avfall skal håndteres, og hva du må vite hvis du skal kjøre avfall.',
    bok: 'Bransjelære 8.11–8.12 (s. 243–255). NB: Loven bruker i dag «farlig avfall» der boka skriver «spesialavfall».',
    mal: ['forklare forskjellen på husholdningsavfall, næringsavfall og farlig avfall','beskrive hvordan farlig avfall og EE-avfall skal leveres','forklare hvilket ansvar en bedrift har for sitt eget avfall'],
    punkter: [
      'Forurensningsloven skiller mellom <b>husholdningsavfall</b> (fra private hjem) og <b>næringsavfall</b> (fra bedrifter og offentlige virksomheter). I tillegg har <b>farlig avfall</b> egne regler.',
      '<b>Kommunen</b> har ansvar for husholdningsavfallet, og husholdningene betaler <b>renovasjonsgebyr</b>. <b>Bedriften</b> må selv sørge for at næringsavfallet leveres til et lovlig mottak.',
      '<b>Farlig avfall</b> kan gi alvorlig forurensning eller skade på mennesker og dyr – for eksempel spillolje, maling, løsemidler, batterier, lysrør og kvikksølv. Det skal leveres til godkjent mottak og <b>deklareres</b>.',
      '<b>EE-avfall</b> (elektrisk og elektronisk avfall) kan leveres gratis til <b>forhandlere</b> som selger samme type produkter, og til kommunale mottak.',
      '<b>Medisinrester</b> leveres på apoteket. <b>Bilvrak</b> leveres til godkjent mottak mot vrakpant. <b>Dekk</b> og <b>bilbatterier</b> leveres til forhandler eller returpunkt.',
      '<b>Bygg- og anleggsavfall</b> krever avfallsplan for større prosjekter. <b>Smittefarlig avfall</b> fra helsetjenesten hentes på egne ruter og brennes ved høy temperatur.',
      'Skal du <b>transportere avfall</b>, må du kjenne reglene: Skadde bilbatterier er for eksempel farlig gods (ADR), mens hele brukte batterier har lettere regler.'
    ],
    ndla: [N.typer, N.avfallRet, N.sortere],
    arbeidsbok: 'Oppgavene til 8.11 og 8.12',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Den som lager avfallet, har ansvaret', tekst:['I bedriften er det ikke «noen andre» som tar seg av avfallet. Det er bedriften – og dermed deg.','Feil sortering av farlig avfall kan skade kolleger, renovatører og naturen.','Å ta ansvar for avfallet er å ta ansvar for arbeidsplassen.'], sporsmal:['Hvilket farlig avfall finnes på verkstedet på skolen?','Hvem på skolen har ansvar for å levere det?'], handling:'Finn ut hvor skolen leverer spillolje og batterier.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: avfallstyper', kort:[
        ['Husholdningsavfall','Avfall fra private husholdninger.'],
        ['Næringsavfall','Avfall fra bedrifter og offentlige virksomheter.'],
        ['Farlig avfall','Avfall som kan gi alvorlig forurensning eller skade på mennesker og dyr.'],
        ['EE-avfall','Kasserte elektriske og elektroniske produkter.'],
        ['Renovasjonsgebyr','Avgift husholdningene betaler for kommunens avfallsinnsamling.'],
        ['Våtorganisk avfall','Matavfall og annet som lett brytes ned.'],
        ['Restavfall','Det som er igjen når alt annet er sortert ut.'],
        ['Avfallsplan','Plan for hvordan avfallet i et byggeprosjekt skal håndteres.'],
        ['Avfallsdeklarasjon','Skjema som følger farlig avfall til mottaket.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Hvem har ansvaret?', sp:[
        { q:'Hvem har ansvaret for næringsavfall?', a:['Bedriften som lager avfallet','Kommunen','Staten','Sjåføren alene'], r:0, f:'Bedriften må levere det til lovlig mottak.' },
        { q:'Hvor leverer du medisinrester?', a:['På apoteket','I restavfallet','I matavfallet','I papiret'], r:0, f:'Medisiner kan skade miljøet.' },
        { q:'Hvem må ta imot gamle elektriske produkter gratis?', a:['Forhandlere som selger samme type produkter, og kommunale mottak','Ingen','Bare produsenten i Kina','Bare Tolletaten'], r:0, f:'Mottaksplikten gjelder uansett merke.' },
        { q:'Hvilket av disse er farlig avfall?', a:['Spillolje','Tørr papp','Ren glassflaske','Potetskrell'], r:0, f:'Spillolje kan forurense grunn og vann.' },
        { q:'Hva betaler husholdningene for avfallsinnsamlingen?', a:['Renovasjonsgebyr','Bompenger','Toll','Merverdiavgift bare'], r:0, f:'Gebyret skal dekke kommunens kostnader.' },
        { q:'Hva er restavfall?', a:['Det som er igjen når alt som kan sorteres, er sortert ut','Alt avfall','Farlig avfall','Matavfall'], r:0, f:'Hva som er restavfall, varierer mellom kommunene.' }
      ]},
      { type:'sort', id:'t5-s1', nivaa:2, tittel:'Hvor skal det?', instr:'Sorter avfallet etter riktig mottak.', kat:['Farlig avfall-mottak','Forhandler / returpunkt','Vanlig sortering'], items:[
        ['Rester av maling og løsemidler',0,'Farlig avfall.'],
        ['Lysrør',0,'Inneholder kvikksølv.'],
        ['Gammel mobiltelefon',1,'EE-avfall.'],
        ['Utslitte bildekk',1,'Leveres til dekkforhandler.'],
        ['Bølgepapp',2,'Papp og papir.'],
        ['Ren plastfolie',2,'Plastemballasje.'],
        ['Skadet blybatteri fra truck',0,'Farlig avfall – og farlig gods ved transport.']
      ], f:'Farlig avfall skal aldri i vanlig søppel.' },
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Avfall på jobben', sp:[
        { q:'Verkstedet hos Ryfylke Nærfrakt har tre fat med spillolje. Hva må gjøres?', a:['Levere det til godkjent mottak for farlig avfall med avfallsdeklarasjon','Helle det i sluket','Kaste det i restavfallet','Brenne det i en tønne'], r:0, f:'Mottaket må vite hva det får.' },
        { q:'En sjåfør skal hente et skadet, lekkende bilbatteri. Hva må han tenke på?', a:['Det er farlig gods og må fraktes etter ADR-reglene','Det er vanlig avfall','Han kan legge det i førerhuset','Ingenting'], r:0, f:'Skadde batterier kan lekke syre.' },
        { q:'Hvorfor må en byggherre lage avfallsplan?', a:['Bygg- og rivingsavfall kan inneholde miljøfarlige stoffer og skal sorteres riktig','For å få byggelån','Fordi kommunen samler inn alt','Det må de ikke'], r:0, f:'Asbest og PCB er eksempler.' },
        { q:'En kunde vil at dere skal hente «litt blandet avfall» fra fabrikken. Hva spør du om?', a:['Hva avfallet inneholder, så dere vet om noe er farlig avfall','Ingenting','Bare adressen','Fargen på containeren'], r:0, f:'Dere må vite hva dere frakter.' },
        { q:'Hva skjer med smittefarlig avfall fra sykehus?', a:['Det hentes på egne ruter og brennes ved høy temperatur','Det kastes i restavfallet','Det gjenvinnes','Det deponeres'], r:0, f:'Smitte må uskadeliggjøres.' },
        { q:'Hvorfor får du vrakpant når du leverer bilvrak?', a:['For at bileiere skal levere vraket til godkjent mottak i stedet for å etterlate det i naturen','Som lønn','Fordi bilen var dyr','Det får du ikke'], r:0, f:'Pant gir en økonomisk grunn til å gjøre det riktige.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder ansvaret', sp:[
        { q:'Hvorfor er det strenge regler for farlig avfall, men lettere regler for papp?', a:['Feil håndtering av farlig avfall kan gi alvorlig skade på helse og miljø','Fordi papp er dyrere','Fordi papp er farligere','Det er like regler'], r:0, f:'Regelverket står i forhold til risikoen.' },
        { q:'En transportør tar på seg å kjøre næringsavfall billig, men dumper det i skogen. Hvem kan holdes ansvarlig?', a:['Både transportøren og bedriften som ikke sørget for lovlig levering','Ingen','Bare kommunen','Bare grunneieren'], r:0, f:'Den som lager avfallet, har ansvar for at det kommer til lovlig mottak.' },
        { q:'Hvorfor er det lurt at forhandlere tar imot EE-avfall gratis?', a:['Det blir enkelt for kundene å gjøre det riktige, og verdifulle og farlige stoffer tas vare på','Fordi forhandlerne tjener penger på søppel','Det er ikke lurt','Fordi EE-avfall er ufarlig'], r:0, f:'EE-avfall inneholder både metaller og miljøgifter.' },
        { q:'Hva er en god rutine for en sjåfør som henter avfall hos en ny kunde?', a:['Sjekke avfallstype, emballasje og dokumentasjon før lasting','Laste alt og spørre senere','Bare telle sekker','Ta bilde av kunden'], r:0, f:'Uten kontroll kan du ende med farlig gods uten papirer.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Avfallsplan for verkstedet', q:'Lag en enkel avfallsplan for et transportverksted. Lag en liste over avfallstyper, hvor de skal oppbevares, hvem som henter dem, og hva som er farlig avfall.', punkter:[
        'Avfallstyper (olje, filtre, dekk, batterier, papp, plast, restavfall …)',
        'Hva er farlig avfall?',
        'Oppbevaring og merking',
        'Hvem henter, og hvilke papirer trengs?',
        'Hvem på verkstedet har ansvaret?'
      ]}
    ]
  }
  ]
});
})();
