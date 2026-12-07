/* =====================================================================
   KAPITTELDATA – Kap 7 Bruk og vedlikehold av arbeidsutstyr
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Transport, logistikk og løfteoperasjoner (Vg2),
   NDLA-emnet «Kjøretøy og arbeidsutstyr» (lenket til, ikke kopiert), Statens vegvesen
   (krav til kjetting og vinterdekk på tunge kjøretøy, sjekket desember 2026) og
   standardene NS-EN 12195-2 og -3 slik læreboka beskriver dem. Ingenting er kopiert fra bøkene.
   Presiseringer i forhold til læreboka:
   - Kjettingkravene er sjekket mot Statens vegvesen (2026): kjettinger skal være med fra 1. november
     (16. oktober i Nordland, Troms og Finnmark), og vinterdekk er påbudt 15. november–31. mars.
   - Vi bruker ikke bokas tall for bruddstyrke på fiberbånd, siden produsentens etikett er det som gjelder.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
const NDLA_E = 'https://ndla.no/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/kjoretoy-og-arbeidsutstyr/dbd1da46eb';
const N = {
  daglig:    ['Daglig kontroll', NDLA_R + 'daglig-kontroll/04a7917baa', 'Film'],
  brems:     ['Bremsesystemer', NDLA_R + 'bremsesystemer/63606ba114', 'Fagstoff'],
  semiTil:   ['Koble til semitrailer', NDLA_R + 'koble-til-semitrailer/8670daca9c', 'Film'],
  hjorne:    ['Bruk av hjørnelås', NDLA_R + 'bruk-av-hjornelas/25ed60495a', 'Film'],
  surreband: ['Surrebånd', NDLA_R + 'surreband/d5899881fd', 'Fagstoff'],
  kjetting:  ['Kjetting', NDLA_R + 'kjetting/50c46d320f', 'Fagstoff'],
  forspenn:  ['Forspenning av lastestropp', NDLA_R + 'forspenning-av-lastestropp/60dc116d7d', 'Film'],
  treStropp: ['Hvordan tre en lastestropp', NDLA_R + 'hvordan-tre-en-lastestropp/1554d978b7', 'Film'],
  friksjon:  ['Friksjon', NDLA_R + 'friksjon/97a407eb6d', 'Fagstoff'],
  begreper:  ['Begreper i lastsikring', NDLA_R + 'begreper-i-lastsikring/373cb41de2', 'Fagstoff'],
  jekk:      ['Jekketralle', NDLA_R + 'jekketralle/6b32670b04', 'Film'],
  baklofter: ['Bakløfter', NDLA_R + 'baklofter/a7e435e1aa', 'Film'],
  krokPaa:   ['Kroke på konteiner', NDLA_R + 'kroke-pa-konteiner/575ea20a8f', 'Film'],
  krokTest:  ['Hva har du lært om bruk av krokbil?', NDLA_R + 'hva-har-du-lart-om-bruk-av-krokbil/f32b2d6c76', 'Oppgave'],
  kranbil:   ['Lastebil med kran og lastebil med krokløfter', NDLA_R + 'lastebil-med-kran-og-lastebil-med-kroklofter/602a30e500', 'Fagstoff'],
  bakOppg:   ['Oppgave: bakløfter', NDLA_R + 'oppgave-baklofter/63a13405e3', 'Oppgave'],
  bussKtr:   ['Daglig kontroll av buss', NDLA_R + 'daglig-kontroll-av-buss/1315058129', 'Film'],
  bussTur:   ['På rundtur i bussen', NDLA_R + 'pa-rundtur-i-bussen/44043f2e5c', 'Film'],
  rullestol: ['Rullestolheis i buss', NDLA_R + 'rullestolheis-i-buss/28f5a37760', 'Film'],
  farts:     ['Fartsskriver', NDLA_R + 'fartsskriver/762e67be32', 'Fagstoff'],
  fartsHv:   ['Hvordan fungerer en fartsskriver?', NDLA_R + 'hvordan-fungerer-en-fartsskriver/ee2e3c09aa', 'Film'],
  alkolas:   ['Hvordan fungerer en alkolås?', NDLA_R + 'hvordan-fungerer-en-alkolas/9fbb1ec8ed', 'Film'],
  flate:     ['Hvorfor flåtestyring?', NDLA_R + 'hvorfor-flatestyring/995898aaf7', 'Fagstoff'],
  flateBuss: ['Flåtestyring av buss', NDLA_R + 'flatestyring-av-buss/93a6d43072', 'Film'],
  svvKjett:  ['Statens vegvesen: Kjettinger på tungbil', 'https://www.vegvesen.no/kjoretoy/yrkestransport/dekk-og-kjetting/kjettinger-tungbil/', 'Kilde'],
  svvDekk:   ['Statens vegvesen: Dekk på tunge kjøretøy', 'https://www.vegvesen.no/kjoretoy/yrkestransport/dekk-og-kjetting/dekk-pa-tunge-kjoretoy/', 'Kilde']
};

/* ---------- Koblinger til andre sider ---------- */
const LAST = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette bygger på kapittel 5.</b> Hvor mange surringer du trenger og hvordan du regner på lastsikring, lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap5/">kapittel 5 Sikring av last →</a></div>`;
const TRAFIKK = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Bransjelære.</b> Veggrep handler om trafikksikkerhet. I Bransjelære lærer du om nullvisjonen og hvorfor fart og masse avgjør hvor alvorlig en ulykke blir. <a href="/bransjelaere/kap6/">Gå til Bransjelære kapittel 6 →</a></div>`;
const KRO = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Kroppsøving.</b> Hjelpemidler sparer kroppen, men du trenger også en kropp som tåler arbeidet. <a href="/fellesfag/kroppsoving/helse/">Gå til Kroppsøving → Trening og helse i yrket →</a></div>`;

/* ---------- Forklaringstegning – egen SVG ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gronn:'#1f8a4c', gronnL:'#e3f3e8', brun:'#8a5a2b', brunL:'#f3e8dc' };
const etikett = (x, farge, lys, navn, tekst) => `<rect x="${x}" y="40" width="170" height="130" rx="10" fill="${lys}" stroke="${farge}" stroke-width="3"/><rect x="${x}" y="40" width="170" height="36" rx="10" fill="${farge}"/><text x="${x + 85}" y="64" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${navn}</text>${tekst.map((t, i) => `<text x="${x + 85}" y="${102 + i * 20}" text-anchor="middle" font-size="12.5" fill="${F.ink}">${t}</text>`).join('')}`;
const FIGUR = {
  t2: { tekst: 'Fargen på etiketten viser materialet i surringsbåndet. Velg bånd som tåler godset du skal sikre. Alle bånd skal ha etikett med LC, standarden og «Not for lifting».',
    svg: `<svg viewBox="0 0 600 200" ${S} role="img" aria-label="Tre etiketter: grønn polyamid, blå polyester og brun polypropylen, med hva de tåler"><rect width="600" height="200" fill="#fff"/>
      ${etikett(15, F.gronn, F.gronnL, 'Polyamid – grønn', ['Tåler baser (lut)', 'Tåler ikke', 'mineralsyrer'])}
      ${etikett(215, F.bla, F.blaL, 'Polyester – blå', ['Tåler mineralsyrer', 'Tåler ikke', 'baser (lut)'])}
      ${etikett(415, F.brun, F.brunL, 'Polypropylen – brun', ['Tåler både', 'syrer og baser', ''])}
      <text x="300" y="192" text-anchor="middle" font-size="12" fill="${F.gra}">Ingen surringsbånd skal brukes til løft.</text></svg>` }
};

TLL.registrer({
  id: 'kap7',
  fag: 'Transport, logistikk og løfteoperasjoner',
  nr: 7,
  tittel: 'Bruk og vedlikehold av arbeidsutstyr',
  kortTittel: 'Arbeidsutstyr',
  oppsett: 'fokus',
  ingress: 'Utstyret du jobber med hver dag: surringsbånd og kjettinger, utstyr for veggrep om vinteren, traller, bakløfter og krokløfter, hjelpemidler for passasjerer – og digitalt utstyr som fartsskriver og flåtestyring. Du lærer å bruke det riktig, kontrollere det og si fra når noe er galt.',
  kompetansemal: [
    { kode: 'TOL02-01 · KV427', tekst: 'bruke og vedlikeholde manuelt, teknisk og digitalt arbeidsutstyr' },
    { kode: 'TOL02-01 · KV427', tekst: 'velge ut og bruke ulike teknisk- og servicerelaterte hjelpemidler ved person- og godstransport og ved logistikk og løfteoperasjoner' }
  ],
  visKapittelkilder: true,
  filmLenker: [
    { type: 'Fagfilm · NDLA', tittel: 'Daglig kontroll', url: N.daglig[1] },
    { type: 'Fagfilm · NDLA', tittel: 'Hvordan fungerer en fartsskriver?', url: N.fartsHv[1] }
  ],
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Lysark, avatarvideo og spill kommer. */
  fastePoster: { spill: '/spill/kjapt/?k=kap7',},
  exitTicket: [
    'Nevn tre ting som gjør at et surringsbånd skal tas ut av bruk.',
    'Hvor mange kjettinger skal et vogntog med tvillinghjul på drivakselen ha med om vinteren?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    presentasjon: '',
    laerebok: 'Læreboka, kapittel 7 (s. 173–200)',
    arbeidsbok: 'Arbeidsboka, kapittel 7 (oppgave 7.1 og utover)',
    ndlaEmne: NDLA_E,
    ndlaEmneNavn: 'Emnet «Kjøretøy og arbeidsutstyr» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Ansvar, standarder og kontroll før bruk',
    kort: 'Hvem som har ansvar for utstyret, hvorfor vi har standarder, og hvordan du kontrollerer kjøretøy og utstyr før du kjører.',
    bok: 'Læreboka 7.1 (s. 174–176) og NDLA «Daglig kontroll»',
    mal: ['forklare hvem som har ansvar for at arbeidsutstyret er godkjent og i orden','forklare hva en standard er og hvorfor vi følger europeiske standarder','gjennomføre en daglig kontroll av kjøretøy og utstyr'],
    punkter: [
      '<b>Arbeidsgiveren</b> skal skaffe <b>godkjent utstyr</b>, sørge for vedlikehold og gi deg <b>opplæring</b>. <b>Du</b> har ansvar for å bruke utstyret riktig og <b>melde fra om feil</b>.',
      'Er du selvstendig næringsdrivende, har du ansvaret for begge deler selv.',
      'En <b>standard</b> er et felles sett med krav til et produkt. <b>NS</b> = norsk standard, <b>EN</b> = europeisk standard, <b>ISO</b> = internasjonal standard. «NS-EN 12195-2» betyr en europeisk standard som også gjelder i Norge.',
      'Gjennom <b>EØS-avtalen</b> følger Norge EUs regler og standarder. Da kan utstyr brukes på tvers av landegrensene.',
      'Vegtrafikkloven sier at <b>føreren</b> skal sørge for at kjøretøyet er i forsvarlig stand og forsvarlig lastet – <b>før og under</b> kjøringen.',
      '<b>Daglig kontroll</b> før kjøring: lys, dekk, bremser, speil, væsker, lekkasjer, lastsikringsutstyr og at påbudt utstyr er med.',
      'Finner du feil: Ikke kjør. <b>Meld fra</b> og få det rettet.'
    ],
    ndla: [N.daglig, N.brems, N.bussKtr],
    arbeidsbok: 'Flervalgsoppgavene 7.1–7.6',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Fem minutter', tekst:['Daglig kontroll tar fem minutter. Mange hopper over den når de har dårlig tid.','Men det er på de stressede dagene feilene ikke blir oppdaget.','Fem minutter om morgenen kan spare deg for et døgn i grøfta – eller noe verre.'], sporsmal:['Hvilke rutiner hopper du over når du har dårlig tid?','Hvordan kan du gjøre en rutine til en vane?'], handling:'Lag din egen sjekkliste for daglig kontroll og bruk den neste gang du er i en bil eller på en truck.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: ansvar og standarder', kort:[
        ['Arbeidsutstyr','Alt du bruker i jobben: maskiner, kjøretøy, verktøy, traller og digitale verktøy.'],
        ['Standard','Felles krav til et produkt eller en metode.'],
        ['NS','Norsk standard.'],
        ['EN','Europeisk standard.'],
        ['ISO','Internasjonal standard.'],
        ['EØS-avtalen','Avtale som gjør at Norge følger EUs regler for det indre markedet.'],
        ['Daglig kontroll','Kontrollen føreren gjør før kjøring.'],
        ['Avvik','Noe som ikke er som det skal være.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Ansvar og standarder', sp:[
        { q:'Hvem skal skaffe godkjent arbeidsutstyr?', a:['Arbeidsgiveren','Kunden','Kollegaen din','Staten'], r:0, f:'Arbeidsgiveren har hovedansvaret for utstyret.' },
        { q:'Hva er ditt ansvar som arbeidstaker?', a:['Å bruke utstyret riktig og melde fra om feil','Å kjøpe utstyret selv','Å reparere alt selv','Ingenting'], r:0, f:'Du skal bruke utstyret slik du har lært.' },
        { q:'Hva betyr EN i «NS-EN 12195-2»?', a:['Europeisk standard','Eneste nummer','Engelsk norm','Ekstra nyttig'], r:0, f:'EN = European Norm.' },
        { q:'Hvorfor følger Norge europeiske standarder?', a:['Fordi vi er med i EØS-avtalen','Fordi vi er med i EU','Fordi det er billigst','Det gjør vi ikke'], r:0, f:'EØS-avtalen forplikter oss.' },
        { q:'Hvem har ansvar for at kjøretøyet er i forsvarlig stand under kjøring?', a:['Føreren','Passasjerene','Verkstedet','Kunden'], r:0, f:'Vegtrafikkloven gir føreren dette ansvaret.' },
        { q:'Hva gjør du hvis du finner en alvorlig feil under daglig kontroll?', a:['Lar være å kjøre og melder fra','Kjører forsiktig','Kjører og sier fra i morgen','Ignorerer den'], r:0, f:'Feil skal rettes før kjøring.' }
      ]},
      { type:'order', id:'t1-o1', nivaa:2, tittel:'Daglig kontroll', instr:'Sett stegene i en fornuftig rekkefølge for en daglig kontroll av en lastebil.', steg:[
        'Gå rundt bilen og se etter skader og lekkasjer',
        'Kontroller dekk og mønsterdybde',
        'Sjekk lys, blinklys og refleks',
        'Kontroller væsker og varsellamper i dashbordet',
        'Test bremsene før du kjører ut',
        'Sjekk at lastsikringsutstyr og påbudt utstyr er med'
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Ansvar i praksis', sp:[
        { q:'Du får utlevert en lastestropp uten etikett. Hva gjør du?', a:['Ber om en godkjent stropp og melder fra','Bruker den forsiktig','Lager en egen etikett','Bruker den til lett last'], r:0, f:'Uten etikett vet du ikke om den er godkjent.' },
        { q:'Under daglig kontroll ser du at et bremselys ikke virker. Hva gjør du?', a:['Skifter pæren eller får den fikset før du kjører','Kjører uten å si noe','Kjører fort for å bli ferdig','Venter til neste uke'], r:0, f:'Bilen skal være i forsvarlig stand.' },
        { q:'Du har startet eget transportfirma. Hvem må sørge for godkjent utstyr nå?', a:['Du selv','Kunden','Statens vegvesen','Leverandøren'], r:0, f:'Selvstendig næringsdrivende har ansvaret selv.' },
        { q:'Hvorfor er det nyttig at en stropp er laget etter en europeisk standard?', a:['Du vet hva den tåler, og den godtas i flere land','Den er alltid gratis','Den varer evig','Den er penere'], r:0, f:'Felles krav gir trygghet på tvers av grenser.' },
        { q:'En kollega sier: «Daglig kontroll er bare papirarbeid.» Hva svarer du?', a:['At den finner feil før de gir ulykker, og at føreren har ansvaret','At han har rett','At du heller ikke gjør den','Ingenting'], r:0, f:'Kontrollen er et sikkerhetstiltak.' },
        { q:'Hva bør du gjøre etter at du har funnet og meldt en feil?', a:['Sjekke at den er rettet før du bruker utstyret igjen','Glemme den','Bruke utstyret uansett','Melde den på nytt hver dag'], r:0, f:'Følg opp til feilen er rettet.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder ansvaret', sp:[
        { q:'Hvorfor er det delt ansvar mellom arbeidsgiver og arbeidstaker for utstyr?', a:['Arbeidsgiveren styrer innkjøp og vedlikehold, men det er du som ser feilene i det daglige','Fordi ingen vil ha ansvar','Fordi loven er uklar','Det er ikke delt'], r:0, f:'Begge trengs for at utstyret skal være trygt.' },
        { q:'Hva kan skje hvis en sjåfør kjører med en feil hun visste om?', a:['Hun kan få ansvar for ulykken, og bilen kan bli stanset i kontroll','Ingenting','Bare arbeidsgiveren får ansvaret','Hun får bonus'], r:0, f:'Føreren har selvstendig ansvar.' },
        { q:'Hvorfor er felles standarder viktige for en bransje som krysser grenser hver dag?', a:['Utstyr og krav blir like, så sjåfører og kunder kan stole på det overalt','Fordi alle land er like','Fordi det er pent','Det er ikke viktig'], r:0, f:'Standarder gjør handel og transport enklere og tryggere.' },
        { q:'En bedrift sparer penger ved å kjøpe billige stropper uten merking. Hva er den beste vurderingen?', a:['Det er ulovlig og farlig, og kan bli mye dyrere ved en ulykke','Det er smart','Det er greit hvis sjåførene er forsiktige','Det har ingen betydning'], r:0, f:'Godkjent utstyr er et krav.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Lag en sjekkliste', q:'Lag en sjekkliste for daglig kontroll av en lastebil, buss eller truck. Test den i praksis eller sammen med en medelev, og forbedre den.', punkter:[
        'Hva sjekker du utvendig?',
        'Hva sjekker du innvendig og i førerhuset?',
        'Hvilket utstyr skal være med?',
        'Hva gjør du hvis du finner en feil?',
        'Hva endret du etter testen?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Utstyr for lastsikring',
    figur: FIGUR.t2,
    kort: 'Surringsbånd og kjettinger: merking, kontroll og kassering. Surringsfester, mellomlegg, kantbeskyttere, sperrebommer og konteinerlås.',
    bok: 'Læreboka 7.1 (s. 176–183)',
    mal: ['lese merkingen på et surringsbånd og en surringskjetting','kontrollere surringsutstyr og vite når det skal kasseres','velge riktig hjelpemiddel for blokkering og beskyttelse av last'],
    punkter: [
      'Et godkjent <b>surringsbånd</b> har etikett med: <b>LC</b> (surringskapasitet), <b>S<sub>HF</sub></b> (håndkraft), <b>S<sub>TF</sub></b> (strammekraft), materiale, lengde, standarden <b>NS-EN 12195-2</b>, produsent og <b>«Not for lifting»</b>.',
      'Fargen på etiketten viser materialet: <b>grønn = polyamid</b>, <b>blå = polyester</b>, <b>brun = polypropylen</b>. Se tegningen.',
      '<b>Ta båndet ut av bruk</b> hvis det mangler etikett, har kutt, rifter eller hakk, er skadet av varme, eller har vært i kontakt med kjemikalier.',
      '<b>Kjettinger</b> merkes med klasse (for eksempel Grade 8 eller 10). Ved løft er sikkerhetsfaktoren 4, ved surring 2. Bruksanvisningen viser hva kjettingen tåler. Kjettinger til løft skal ha årlig sakkyndig kontroll.',
      '<b>Surringsfestene</b> på bilen har en kapasitet som avhenger av bilens tillatte totalvekt. Sjekk merkingen før du bruker dem.',
      '<b>Mellomlegg</b> sprer kreftene over en større flate. <b>Kantbeskyttere</b> hindrer at båndet skjærer inn i lasten og at båndet ødelegges.',
      '<b>Sperrebommer, veggskinner, takbommer og luftputer</b> brukes til blokkering. Veggene i lasterommet tåler bare begrensede krefter, så blokkering må ofte kombineres med surring.',
      '<b>Konteinerlåser</b> låser konteineren til chassiset, så bil og konteiner blir én enhet.'
    ],
    ekstra: LAST,
    ndla: [N.surreband, N.kjetting, N.treStropp, N.forspenn, N.begreper, N.hjorne],
    arbeidsbok: '7.25 og 7.26, og oppgavene om merking av surringsutstyr',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Etiketten forteller', tekst:['Et surringsbånd ser likt ut enten det tåler et halvt tonn eller fem.','Det eneste som forteller sannheten, er etiketten.','En proff sjåfør leser etiketten før båndet strammes – hver gang.'], sporsmal:['Hva annet i livet ser trygt ut, men er det ikke?','Hvorfor er det lett å stole på at noe er i orden?'], handling:'Finn et surringsbånd og les etiketten. Hva er LC? Hva er materialet?' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: lastsikringsutstyr', kort:[
        ['LC','Lashing Capacity – hvor stor kraft båndet er laget for i surring.'],
        ['daN','Dekanewton. 1 daN er omtrent kraften fra 1 kg.'],
        ['S<sub>HF</sub>','Standard håndkraft – kraften du bruker på strammeren.'],
        ['S<sub>TF</sub>','Standard strammekraft – kraften i båndet når det er strammet.'],
        ['Polyamid','Grønn etikett. Tåler baser, ikke mineralsyrer.'],
        ['Polyester','Blå etikett. Tåler mineralsyrer, ikke baser.'],
        ['Polypropylen','Brun etikett. Tåler både syrer og baser.'],
        ['Surringsfeste','Festepunkt på bilen der båndet eller kjettingen festes.'],
        ['Mellomlegg','Plate som sprer surringskreftene over en større flate.'],
        ['Konteinerlås','Lås som fester konteineren til chassiset.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Merking og materialer', sp:[
        { q:'Hva betyr LC på et surringsbånd?', a:['Surringskapasitet','Lengde i centimeter','Leverandørens kode','Lastbærerens farge'], r:0, f:'Lashing Capacity, oppgitt i daN.' },
        { q:'Hvilken farge har etiketten på et polyesterbånd?', a:['Blå','Grønn','Brun','Rød'], r:0, f:'Blå = polyester.' },
        { q:'Hva betyr «Not for lifting»?', a:['Båndet skal ikke brukes til løft','Båndet er for lett','Båndet er bare for løft','Båndet er gammelt'], r:0, f:'Surringsbånd er ikke løfteredskap.' },
        { q:'Hva gjør du med et bånd som har et kutt?', a:['Tar det ut av bruk','Bruker det med forsiktighet','Teiper over kuttet','Bruker det på lett last'], r:0, f:'Kutt svekker båndet.' },
        { q:'Hva brukes kantbeskyttere til?', a:['Å hindre at båndet skjærer inn i lasten og selv blir skadet','Å pynte lasten','Å telle kolli','Å holde lasten kald'], r:0, f:'Skarpe kanter kan ødelegge båndet.' },
        { q:'Hva gjør en konteinerlås?', a:['Låser konteineren fast til chassiset','Låser døra på konteineren','Holder konteineren kald','Teller konteinere'], r:0, f:'Bil og konteiner blir én enhet.' }
      ]},
      { type:'match', id:'t2-m1', nivaa:2, tittel:'Velg riktig bånd og utstyr', instr:'Koble situasjonen med riktig valg.', par:[
        ['Last med syre (for eksempel batterisyre)','Polyester (blå) eller polypropylen (brun)'],
        ['Last med lut eller andre baser','Polyamid (grønn) eller polypropylen (brun)'],
        ['Last med både syrer og baser','Polypropylen (brun)'],
        ['Skarpe kanter på stålprofiler','Kantbeskyttere'],
        ['Tomrom mellom paller i et skapbil','Luftpute eller sperrebom']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Kontroll i praksis', sp:[
        { q:'Et bånd har vært i kontakt med en lekkasje fra en kanne med ukjent væske. Hva gjør du?', a:['Tar det ut av bruk','Skyller det med vann og bruker det','Lar det tørke og bruker det','Bruker det på lett last'], r:0, f:'Kjemikalier kan svekke båndet uten at det synes.' },
        { q:'Båndet har blanke, harde flekker etter å ha ligget mot eksosrøret. Hva betyr det?', a:['Varmeskade – båndet skal kasseres','At det er nytt','At det er ekstra sterkt','Ingenting'], r:0, f:'Varme ødelegger fibrene.' },
        { q:'Du skal sikre en tung stålmaskin med kjetting. Hva må du kjenne til?', a:['Styrken på kjettingen, krokene og surringsfestene, og hvor hardt du skal stramme','Bare fargen på kjettingen','Bare vekten av kjettingen','Ingenting'], r:0, f:'Hele kjeden er ikke sterkere enn det svakeste leddet.' },
        { q:'Hvorfor kan en kjetting tåle mer i surring enn i løft?', a:['Sikkerhetsfaktoren er 2 ved surring og 4 ved løft','Fordi den blir lettere','Fordi den blir lengre','Den kan ikke det'], r:0, f:'Løft krever større sikkerhetsmargin.' },
        { q:'Lasterommet er fullt og godset står tett mot veggene. Er lasten sikret nok?', a:['Ikke alltid – veggene tåler bare begrensede krefter, så du må ofte i tillegg surre','Ja, alltid','Nei, blokkering virker aldri','Bare om vinteren'], r:0, f:'Kombiner blokkering og surring.' },
        { q:'Du skal surre over en sekk med sement. Hvorfor bruker du mellomlegg?', a:['For å spre kreftene og hindre at båndet trykker hull','For å gjøre sekken tyngre','For å holde den tørr','Det trengs ikke'], r:0, f:'Mellomlegg sprer trykket.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder utstyret', sp:[
        { q:'Hvorfor er det farlig å bruke et surringsbånd til løft?', a:['Det er ikke laget eller testet for løft, og kan ryke uten forvarsel','Fordi det er for langt','Fordi det er for dyrt','Det er ikke farlig'], r:0, f:'Løfteredskap har egne krav og større sikkerhetsfaktor.' },
        { q:'En sjåfør bruker alltid grønne bånd fordi «de er sterkest». Hva er problemet?', a:['Fargen viser materialet, ikke styrken – og grønne bånd tåler ikke mineralsyrer','Ingen problemer','Grønne bånd er ulovlige','Grønne bånd er for svake'], r:0, f:'Styrken står på etiketten som LC.' },
        { q:'Hva er det svakeste leddet i en surring?', a:['Den delen som tåler minst – bånd, krok, strammer eller surringsfeste','Alltid båndet','Alltid lasten','Det finnes ikke'], r:0, f:'Sjekk alle delene.' },
        { q:'Hvorfor er det lurt å kontrollere surringsutstyret både før og etter bruk?', a:['Før: for å bruke trygt utstyr. Etter: for å oppdage skader før neste person bruker det','Det er ikke lurt','Bare før','Bare etter'], r:0, f:'Kontroll etter bruk beskytter neste bruker.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:2, tittel:'Les etiketten', q:'Finn et surringsbånd (på skolen, i praksis eller på et bilde) og forklar alt som står på etiketten.', punkter:[
        'Hva er LC, S<sub>HF</sub> og S<sub>TF</sub>?',
        'Hvilket materiale er båndet av, og hva tåler det?',
        'Hvilken standard står det?',
        'Er båndet i god stand?',
        'Ville du brukt det? Hvorfor?'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Veggrep og vinterutstyr',
    kort: 'Statisk friksjon og glidefriksjon, føreforhold som gir glatt veg, krav til kjetting og vinterdekk, automatkjetting og sandspreder.',
    bok: 'Læreboka 7.2 (s. 184–191)',
    mal: ['forklare forskjellen på statisk friksjon og glidefriksjon','kjenne igjen vær- og føreforhold som gir dårlig veggrep','forklare kravene til kjetting og vinterdekk på tunge kjøretøy'],
    punkter: [
      '<b>Statisk friksjon</b> gir veggrep. Mister hjulet grepet, går det over til <b>glidefriksjon</b>, som er mye mindre. Da øker bremselengden kraftig.',
      'Friksjonen oppgis som et tall mellom 0 og 1. <b>Tørr asfalt</b> ligger nær 1. På <b>is</b> kan den gå helt ned mot 0,05.',
      'Du trenger veggrep når du <b>akselererer, bremser og svinger</b>. Du styrer veggrepet med ratt, gass, brems og gir – mykt og i god tid.',
      'Ekstra farlig: <b>vannplaning</b>, <b>underkjølt regn</b>, <b>mildvær etter kulde</b>, <b>skygge i kurver</b> når sola har tint resten av vegen – og <b>sterk sidevind</b> for høye kjøretøy.',
      'Tunge kjøretøy (over 3500 kg) skal ha med <b>kjetting</b> på snø- og isføre, og alltid i perioden med krav om <b>5 mm mønsterdybde</b> (fra 1. november, i Nord-Norge fra 16. oktober). <b>Vinterdekk</b> er påbudt fra 15. november til 31. mars.',
      'Antall kjettinger: <b>Motorvogn minst 3</b>. <b>Vogntog minst 7</b> når motorvognen har tvillinghjul på drivakselen, og <b>minst 5</b> med enkle hjul eller dobbeltkjetting.',
      'Kjettingene skal <b>passe hjulene</b> og <b>etterstrammes</b>. Har bilen <b>automatkjetting</b> eller <b>sandspreder</b>, sjekk at de virker og at det er sand før du kjører.'
    ],
    ekstra: TRAFIKK,
    ndla: [N.friksjon, N.svvKjett, N.svvDekk],
    arbeidsbok: '7.23, 7.24, 7.31 og 7.33',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Plussgrader og blank is', tekst:['Termometeret viser to plussgrader. Vegen ser våt ut.','Men i skyggen av fjellet er asfalten fortsatt frossen, og vannet ligger som en hinne av is.','Erfarne sjåfører stoler ikke på hva vegen ser ut som. De kjører etter hva den kan være.'], sporsmal:['Når har du blitt overrasket av glatt føre?','Hva gjør en klok sjåfør når hun er usikker på føret?'], handling:'Sjekk vegmeldingene og værvarselet for en strekning du kjenner, og vurder hvordan føret kan være i dag.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: veggrep', kort:[
        ['Statisk friksjon','Friksjonen som holder hjulet i grep med vegen.'],
        ['Glidefriksjon','Den mindre friksjonen når hjulet sklir.'],
        ['Friksjonskoeffisient','Tall mellom 0 og 1 som viser hvor godt veggrep du har.'],
        ['Vannplaning','Når dekket flyter på et vannlag og mister kontakt med vegen.'],
        ['Underkjølt regn','Regn som fryser til is i det det treffer bakken.'],
        ['Sentripetalkraft','Kraften som trengs for å holde kjøretøyet i en sving.'],
        ['Automatkjetting','Kjettinger som slynges inn under hjulene når sjåføren slår dem på.'],
        ['Sandspreder','Utstyr som strør sand foran drivhjulene.'],
        ['Mønsterdybde','Hvor dype sporene i dekket er.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Veggrep', sp:[
        { q:'Hva skjer når hjulet sklir?', a:['Statisk friksjon går over til glidefriksjon, og veggrepet blir mye mindre','Veggrepet blir bedre','Ingenting','Bilen stopper med en gang'], r:0, f:'Derfor øker bremselengden.' },
        { q:'Hvor er friksjonen best?', a:['Tørr asfalt','Is','Våt is','Snø med vann på'], r:0, f:'Tørr asfalt ligger nær 1.' },
        { q:'Hva er underkjølt regn?', a:['Regn som fryser til is i det det treffer bakken','Kaldt regn om sommeren','Snø som smelter','Hagl'], r:0, f:'Vegen blir glatt nesten momentant.' },
        { q:'Hvor mange kjettinger skal en motorvogn over 3500 kg minst ha med?', a:['Tre','Én','To','Ti'], r:0, f:'Én til forhjul og to til drivhjul.' },
        { q:'Når er vinterdekk påbudt på tunge kjøretøy?', a:['15. november–31. mars','Hele året','Bare i januar','Aldri'], r:0, f:'Statens vegvesen.' },
        { q:'Hva er vannplaning?', a:['Når dekket flyter på vann og mister kontakt med vegen','En type vaskehall','Når det er hull i vegen','Når bilen er for tung'], r:0, f:'Du mister styringen til farten går ned.' }
      ]},
      { type:'tf', id:'t3-tf', nivaa:2, tittel:'Sant eller usant: vinterkjøring', ps:[
        ['Et vogntog med tvillinghjul på drivakselen skal ha med minst sju kjettinger.', true, 'Én til forhjul, fire til drivhjul og to til hengeren.'],
        ['Du kan regne med at vegen alltid er strødd når du kjører.', false, 'Brøyting og strøing tar tid.'],
        ['Skygge i en kurve kan være glatt selv om resten av vegen er tørr.', true, 'Sola har ikke tint isen der.'],
        ['Å gire ned brått i en motbakke på glatt føre kan få hjulene til å slippe.', true, 'Velg riktig gir før bakken.'],
        ['Kjettinger trenger ikke etterstrammes.', false, 'De skal sitte tett mot dekket.'],
        ['Tunge kjøretøy skal ha med kjetting i perioden med krav om 5 mm mønsterdybde, uansett føre.', true, 'Det er kravet fra Statens vegvesen.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Vinterkjøring i praksis', sp:[
        { q:'Du kjører ned en svingete bakke på snøføre og kjenner at hjulene glipper når du bremser. Hva gjør du?', a:['Letter på bremsen, gir ned i god tid og kjører saktere – og legger på kjetting','Bremser hardere','Svinger skarpere','Gir mer gass'], r:0, f:'Brems og sving samtidig krever mye veggrep.' },
        { q:'En lenke på kjettingen har røket og slår mot hjulkassa. Hva gjør du?', a:['Stopper trygt og fjerner eller reparerer lenken','Kjører videre','Kjører fortere','Ringer kunden'], r:0, f:'Lenken kan skade hjulkassa og dekket.' },
        { q:'Bussen har sandspreder. Hva sjekker du før du kjører ut?', a:['At det er sand i beholderen og at den virker','Ingenting','At den er ren','At den er av'], r:0, f:'Sanden hjelper deg i gang på glatte holdeplasser.' },
        { q:'Varselet sier sterk vind over en bru, og du kjører en tom, høy skapbil. Hva er riktig vurdering?', a:['Høy, lett bil er ekstra utsatt for velt – vurder å vente eller kjøre en annen vei','Tom bil er tryggest','Kjør fort over','Vind har ingen betydning'], r:0, f:'Sidevind tar tak i store flater.' },
        { q:'Før vintersesongen får du utdelt kjettinger. Hva kontrollerer du?', a:['At de passer dekkene på din bil og er hele','At de er blanke','At de er nye','Ingenting'], r:0, f:'Kjettinger kan bli byttet mellom biler.' },
        { q:'Hvorfor skal du velge gir før en motbakke på glatt føre?', a:['Et brått girskifte i bakken kan få hjulene til å spinne og bilen til å stoppe eller gli bakover','For å spare drivstoff','For å kjøre fortere','Det har ingen betydning'], r:0, f:'Jevn kraft gir best veggrep.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder veggrepet', sp:[
        { q:'Hvorfor er det farlig å bremse hardt i en sving på glatt føre?', a:['Dekkene må ta både bremsekraft og svingkraft, og mister lett grepet','Fordi bremsene blir varme','Det er ikke farlig','Fordi lasten blir tyngre'], r:0, f:'Veggrepet deles mellom bremsing og svinging.' },
        { q:'Hvordan kan dårlig lastsikring påvirke veggrepet?', a:['Last som flytter seg, endrer vektfordelingen og kan få bilen til å skli eller velte','Det påvirker ikke veggrepet','Det gir bedre veggrep','Bare om sommeren'], r:0, f:'Sikret last er en del av kjøresikkerheten.' },
        { q:'Et busselskap får 15 cm nysnø om natta, og ingen busser har kjetting på. Hva er det beste tiltaket?', a:['En beredskapsplan: varsle sjåfører om tidlig oppmøte, få hjelp til å legge på kjetting og informere passasjerene','Kjøre som vanlig','Avlyse alle ruter','La sjåførene løse det selv'], r:0, f:'Planlegging gir sikker og forutsigbar drift.' },
        { q:'Hvorfor er sentripetalkraft viktig å forstå for en sjåfør?', a:['Jo fortere og krappere du svinger, desto mer veggrep trengs for å holde bilen i svingen','Den har ingen betydning','Den gjør bilen lettere','Den gjelder bare fly'], r:0, f:'Tilpass farten før svingen.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Tidlig start over Lysefjorden', intro:'Du skal kjøre et vogntog med tvillinghjul på drivakselen fra Stavanger tidlig en morgen i november. Termometeret viser +1 grad. Ruta har noen bratte, skyggefulle bakker.', steg:[
        { q:'Hva gjør du før du kjører?', valg:[
          { t:'Sjekker vær og føre, og at du har med minst sju kjettinger som passer', ok:true, f:'Kravet gjelder fra 1. november, uansett føre.' },
          { t:'Kjører – det er jo plussgrader', ok:false, f:'Vegen kan være kaldere enn lufta.' },
          { t:'Tar med to kjettinger for sikkerhets skyld', ok:false, f:'Et vogntog med tvillinghjul skal ha minst sju.' }
        ]},
        { q:'I en skyggefull nedoverbakke kjenner du at hengeren begynner å skli. Hva gjør du?', valg:[
          { t:'Letter på bremsen, retter opp rolig og reduserer farten forsiktig', ok:true, f:'Hard bremsing kan få vogntoget til å folde seg.' },
          { t:'Bremser så hardt du kan', ok:false, f:'Låste hjul gir glidefriksjon og mindre kontroll.' },
          { t:'Gir gass for å komme fort ned', ok:false, f:'Mer fart gir mindre kontroll.' }
        ]},
        { q:'Hva gjør du før neste bratte bakke?', valg:[
          { t:'Stopper på et trygt sted og legger på kjetting', ok:true, f:'Kjetting gir økt statisk friksjon.' },
          { t:'Satser på at det går bra', ok:false, f:'Det gikk nesten galt én gang.' },
          { t:'Kjører bak en annen bil og håper den strør', ok:false, f:'Du har selv ansvaret for veggrepet.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Traller, bakløfter, krokløfter og kran',
    kort: 'Manuelt og teknisk utstyr for lasting og lossing: hvordan du bruker det trygt, og hvordan det vedlikeholdes.',
    bok: 'Læreboka 7.5 (s. 196–200)',
    mal: ['bruke sekketralle, jekketralle og bakløfter trygt','beskrive forebyggende vedlikehold av traller og bakløfter','forklare hvorfor kran og krokløfter krever egen opplæring og prosedyre'],
    punkter: [
      '<b>Sekketralle:</b> Sjekk lufttrykk i hjulene, bolter og fester. Smør bevegelige deler.',
      '<b>Jekketralle:</b> Smør i smørepunktene, kontroller at gaflene er rette, og se etter <b>lekkasje av hydraulikkolje</b>. Meld fra om feil.',
      '<b>Bakløfter:</b> Plasser lasten <b>midt mellom kantene</b> på lemmen, så vekten fordeles på begge hydraulikkarmene. Står lasten ytterst på den ene siden, kan kapasiteten i praksis bli halvert.',
      '<b>Forlat aldri en bakløfter i hevet stilling.</b> Folk kan gå inn i den og skade seg.',
      'Bakløfteren skal vedlikeholdes etter bedriftens kontrollskjema og instruksjonsboka, og kontrollene skal kunne dokumenteres.',
      '<b>Krokløfter</b> brukes til å kroke på og av konteinere, flak og dumperkasser. Følg bedriftens prosedyre – finnes den ikke, be om den.',
      '<b>Lastebilkran</b> og andre kraner krever <b>sertifisert sikkerhetsopplæring</b> og kompetansebevis. Det samme gjelder truck med permanent førerplass.'
    ],
    ekstra: KRO,
    ndla: [N.jekk, N.baklofter, N.bakOppg, N.krokPaa, N.krokTest, N.kranbil],
    arbeidsbok: '7.22 og oppgavene om bakløfter og krokløfter',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Lemmen som ble stående oppe', tekst:['Sjåføren skulle bare inn med en pakke. Bakløfteren ble stående oppe i brysthøyde.','En eldre mann på fortauet så den ikke – og gikk rett inn i kanten.','Gode vaner gjelder også når du «bare skal et lite øyeblikk».'], sporsmal:['Hvilke snarveier tar du når du tror det bare tar et øyeblikk?','Hvem andre enn deg kan bli skadet av utstyret ditt?'], handling:'Gjør det til en vane: Lemmen ned eller lukket hver gang du forlater bilen.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: laste- og løfteutstyr', kort:[
        ['Bakløfter','Lastelem bak på bilen som kan heve og senke last.'],
        ['Krokløfter','Arm på bilen som kroker konteinere og flak av og på.'],
        ['Lastebilkran','Kran montert på en lastebil.'],
        ['Smørepunkt','Sted på utstyret der det skal fylles fett.'],
        ['Hydraulikkarm','Sylinder med olje som løfter lemmen.'],
        ['Instruksjonsbok','Produsentens bruks- og vedlikeholdsanvisning.'],
        ['Flak','Lastbærer uten vegger som kan krokes av og på.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Bruk av utstyret', sp:[
        { q:'Hvor skal lasten stå på en bakløfter?', a:['Midt mellom kantene på lemmen','Helt ytterst på den ene siden','Helt bakerst','Hvor som helst'], r:0, f:'Da deles vekten på begge hydraulikkarmene.' },
        { q:'Hva skal du aldri gjøre med en bakløfter?', a:['Forlate den i hevet stilling','Senke den','Lukke den','Bruke den med jekketralle'], r:0, f:'Folk kan gå inn i den.' },
        { q:'Hva ser du etter på en jekketralle?', a:['Hydraulikklekkasje og at gaflene er rette','Fargen','Merket','Om den er ny'], r:0, f:'Lekkasje og skjeve gafler er farlig.' },
        { q:'Hva sjekker du på en sekketralle?', a:['Lufttrykk, bolter og fester','Bare fargen','Ingenting','Om den er pen'], r:0, f:'Og smør bevegelige deler.' },
        { q:'Hva brukes en krokløfter til?', a:['Å laste og losse konteinere, flak og dumperkasser','Å løfte personer','Å filme paller','Å trekke tilhenger'], r:0, f:'Krokbilen tar hele lastbæreren.' },
        { q:'Hva trenger du før du bruker en lastebilkran?', a:['Dokumentert sikkerhetsopplæring','Bare førerkort','Ingenting','Tillatelse fra kunden'], r:0, f:'Kran krever egen opplæring.' }
      ]},
      { type:'order', id:'t4-o1', nivaa:2, tittel:'Lossing med bakløfter', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Parker på flatt, fast underlag og sett på parkeringsbremsen',
        'Senk lemmen til lasteplanhøyde',
        'Kjør pallen ut på lemmen og plasser den midt mellom kantene',
        'Hold deg selv og andre unna kanten mens lemmen senkes',
        'Trill pallen av lemmen',
        'Hev og lukk lemmen før du forlater bilen'
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Utstyr i praksis', sp:[
        { q:'Pallen står helt ute til venstre på bakløfteren. Hva er faren?', a:['Én hydraulikkarm må ta nesten hele vekten og kan bli overbelastet','Pallen blir for lett','Lemmen går fortere','Ingen fare'], r:0, f:'Flytt pallen til midten.' },
        { q:'Jekketralla synker sakte når den står med last. Hva gjør du?', a:['Tar den ut av bruk og melder fra','Pumper den opp oftere','Bruker den bare til korte turer','Ignorerer det'], r:0, f:'Den lekker sannsynligvis hydraulikkolje.' },
        { q:'Bedriften har ingen prosedyre for vedlikehold av krokløfteren. Hva kan du gjøre?', a:['Be om en prosedyre, eller lage et forslag ut fra instruksjonsboka','Ingenting','Lage egne regler uten å si fra','Slutte å bruke den uten å si noe'], r:0, f:'Du kan bidra til bedre rutiner.' },
        { q:'Du skal levere 12 kartonger i tredje etasje uten heis. Hvilket hjelpemiddel er best?', a:['En trappegående sekketralle eller å fordele lasten og bære to sammen','Bære alt på én gang','Kaste dem opp','Jekketralle'], r:0, f:'Velg hjelpemiddel som passer jobben.' },
        { q:'En kunde vil hjelpe til med å senke bakløfteren mens du er inne i bilen. Hva sier du?', a:['Takk, men jeg betjener lemmen selv – det krever opplæring','Ja, gjerne','Bare trykk på alle knappene','Det går fint'], r:0, f:'Bare opplærte personer skal betjene bakløfteren.' },
        { q:'Hvorfor skal bakløfteren vedlikeholdes etter et kontrollskjema?', a:['Så alle kontroller blir gjort og kan dokumenteres for myndighetene','Fordi det er pent','For å bruke tid','Det trengs ikke'], r:0, f:'Dokumentasjon viser at utstyret er i orden.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder bruken', sp:[
        { q:'Hvorfor er bakløfteren også en del av lastsikringen?', a:['Lukket lem fungerer som bakvegg og kan blokkere lasten bakover','Det er den ikke','Fordi den er tung','Fordi den har lys'], r:0, f:'Men den tåler bare begrensede krefter.' },
        { q:'Hva er den beste begrunnelsen for at arbeidsgiveren skal betale for gode traller og bakløftere?', a:['De forebygger belastningsskader og ulykker, som koster mye mer','De ser bra ut','Kundene liker dem','Det er ingen god grunn'], r:0, f:'Forebygging lønner seg.' },
        { q:'Hva er risikoen hvis utstyr bare repareres når det går i stykker?', a:['Feilen kan skje midt i et løft og gi skader på folk og gods','Ingen risiko','Det blir billigere uansett','Det blir mer effektivt'], r:0, f:'Derfor forebyggende vedlikehold.' },
        { q:'Hvorfor er det riktig å si nei når du blir bedt om å bruke en kran du ikke har opplæring i?', a:['Feil bruk kan gi alvorlige ulykker, og du har plikt til å bare bruke utstyr du har opplæring i','Det er ikke riktig','Fordi du er lat','Fordi kranen er dyr'], r:0, f:'Si nei, og be om opplæring.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:3, tittel:'Lag en vedlikeholdsplan', q:'Velg én type utstyr: sekketralle, jekketralle, bakløfter eller krokløfter. Lag en enkel vedlikeholdsplan.', punkter:[
        'Hva skal sjekkes før hver bruk?',
        'Hva skal gjøres hver uke eller måned?',
        'Hvem har ansvar for hva?',
        'Hvordan dokumenteres kontrollene?',
        'Hva gjør du hvis du finner en feil?'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Hjelpemidler i persontransport',
    kort: 'Setebelter, rullestolsikring, bagasje, rullestolrampe, kneling og holdeplassannonsering – service og sikkerhet for alle passasjerer.',
    bok: 'Læreboka 7.3 og 7.4 (s. 191–196)',
    mal: ['forklare reglene for setebelte og sikring av bagasje i buss','sikre en rullestol og bruke rullestolrampe og kneling','forklare hvordan universell utforming gjør bussen tilgjengelig for alle'],
    punkter: [
      '<b>Setebelte</b> er personlig verneutstyr. Der bussen har setebelte, skal passasjerene bruke det. Busselskapet skal <b>informere</b> om påbudet – med skilt, skjerm eller muntlig fra sjåføren.',
      'Sjåføren bør sjekke at <b>beltene virker</b>.',
      '<b>Rullestol</b> skal sikres med festepunkter og stropper, og passasjeren skal ha <b>setebelte</b>. Bruk rampen eller heisen slik du har lært.',
      '<b>Bagasje</b> skal sikres. Midtgangen skal være <b>fri</b>. Tung bagasje i bagasjerommet. På skoleruter kan sekken stå mellom beina, så setet foran stopper den ved bråbrems.',
      '<b>Kneling</b> senker bussen ved inngangen. Bruk den for eldre, barnevogner og rullestol, særlig der fortauskanten er lav.',
      'Bussen kan ikke kjøres når <b>rullestolrampen</b> er i bruk.',
      'Innvendige og utvendige <b>høyttalere</b> annonserer holdeplasser og hvilken buss som kommer. Det hjelper blinde og svaksynte. Dette er <b>universell utforming</b>.',
      'God <b>temperatur</b> og et rent førerområde er også service.'
    ],
    ndla: [N.bussTur, N.rullestol, N.bussKtr],
    arbeidsbok: 'Oppgavene om persontransport i kapittel 7',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Bussen er for alle', tekst:['For mange er bussen den eneste måten å komme seg til jobb, skole eller lege.','En sjåfør som tar seg tid til å knele bussen og legge ut rampen, gir noen friheten tilbake.','Service er ikke ekstra. Det er jobben.'], sporsmal:['Hvem kan ha det vanskelig med å reise kollektivt?','Hva kan du som sjåfør gjøre for at alle skal føle seg velkomne?'], handling:'Se på en buss du reiser med: Hvilke hjelpemidler for universell utforming finnes?' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: persontransport', kort:[
        ['Setebelte','Personlig verneutstyr for passasjerer som sitter.'],
        ['Personlig verneutstyr','Utstyr som beskytter den som bruker det.'],
        ['Rullestolsikring','Fester og stropper som holder rullestolen på plass.'],
        ['Kneling','Bussen senkes ved inngangen så det blir lettere å gå på.'],
        ['Rullestolrampe','Rampe som legges ut så rullestolen kan rulle inn.'],
        ['Universell utforming','Å lage løsninger som alle kan bruke, uansett funksjonsevne.'],
        ['Holdeplassannonsering','Opplesing og visning av neste holdeplass.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Passasjerer og bagasje', sp:[
        { q:'Hva skal passasjerer gjøre når bussen har setebelte?', a:['Bruke det','Bruke det bare på motorveien','Bruke det hvis de vil','Sitte på det'], r:0, f:'Setebelte er påbudt der det finnes.' },
        { q:'Hvordan kan busselskapet informere om setebeltepåbudet?', a:['Med skilt, skjerm eller muntlig fra sjåføren','Det trenger det ikke','Bare på nettsiden','Bare på billetten'], r:0, f:'Informasjonen skal nå passasjerene.' },
        { q:'Hvor skal tung bagasje stå på en langrute?', a:['I bagasjerommet','I midtgangen','På setet ved siden av','Ved døra'], r:0, f:'Midtgangen skal være fri.' },
        { q:'Hva er kneling?', a:['At bussen senkes ved inngangen','At sjåføren bøyer seg','En type brems','En type rampe'], r:0, f:'Det gjør det lettere å gå på.' },
        { q:'Hva skal en rullestolbruker ha i tillegg til at rullestolen er sikret?', a:['Setebelte','Hjelm','Refleksvest','Ingenting'], r:0, f:'Både stolen og personen skal sikres.' },
        { q:'Hvem hjelper utvendige høyttalere på bussen?', a:['Blinde og svaksynte som venter på holdeplassen','Sjåføren','Bare turister','Ingen'], r:0, f:'De hører hvilken buss som kommer.' }
      ]},
      { type:'match', id:'t5-m1', nivaa:2, tittel:'Behov og hjelpemiddel', instr:'Koble passasjerens behov med riktig hjelpemiddel.', par:[
        ['Rullestolbruker skal på bussen','Rullestolrampe og rullestolsikring'],
        ['Eldre med rullator og lav fortauskant','Kneling'],
        ['Blind passasjer på holdeplassen','Utvendig annonsering av linje'],
        ['Turist som ikke kjenner byen','Holdeplassannonsering og skjerm inne i bussen'],
        ['Passasjer med stor koffert på flybuss','Bagasjerom eller bagasjehylle']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Service i praksis', sp:[
        { q:'En passasjer har satt en stor koffert i midtgangen. Hva gjør du?', a:['Ber vennlig om at kofferten flyttes til bagasjerommet eller hyllen','Ignorerer det','Kjører forsiktig','Flytter den selv mens du kjører'], r:0, f:'Midtgangen må være fri ved nødsituasjoner.' },
        { q:'Et setebelte på bussen er ødelagt. Hva gjør du?', a:['Melder fra så det blir reparert, og ber passasjeren bruke et annet sete','Ingenting','Knyter det sammen','Sier at belte ikke trengs'], r:0, f:'Beltene skal virke.' },
        { q:'En mann med barnevogn står ved en holdeplass med høy fortauskant. Hva gjør du?', a:['Stopper nær kanten og bruker kneling hvis det trengs','Kjører forbi','Ber ham vente på neste buss','Stopper langt fra kanten'], r:0, f:'Gjør påstigningen enklest mulig.' },
        { q:'Rullestolrampen er ute, og du er sen. Hva gjelder?', a:['Bussen skal ikke kjøres før rampen er tatt inn','Du kan kjøre sakte','Du kan kjøre hvis passasjeren er inne','Det spiller ingen rolle'], r:0, f:'Rampen må inn før du kjører.' },
        { q:'Elevene på skolebussen har sekker i setet ved siden av. Hva er tryggest?', a:['Sekkene på golvet mellom beina','Sekkene i hattehylla uten lokk','Sekkene i midtgangen','Sekkene på fanget løst'], r:0, f:'Setet foran stopper sekken ved bråbrems.' },
        { q:'En passasjer i rullestol vil sitte uten å feste stolen. Hva sier du?', a:['Forklarer vennlig at stolen må sikres for passasjerens egen sikkerhet','Lar det være','Nekter passasjeren å reise uten forklaring','Kjører ekstra fort'], r:0, f:'Vær vennlig og tydelig.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder servicen', sp:[
        { q:'Hvorfor er universell utforming viktig for kollektivtransporten?', a:['Den gjør at flest mulig kan reise selvstendig, og det er et krav i anbudene','Den er bare pynt','Den gjør bussen tregere','Den er ikke viktig'], r:0, f:'Alle skal kunne bruke kollektivtransport.' },
        { q:'Hvorfor er det sjåførens oppgave å sjekke at hjelpemidlene virker?', a:['Sjåføren har ansvar for at kjøretøyet er i forsvarlig stand, og passasjerene er avhengige av utstyret','Det er ikke sjåførens oppgave','Bare verkstedet sjekker','Passasjerene skal sjekke'], r:0, f:'Hjelpemidlene er en del av kjøretøyets stand.' },
        { q:'Hva er sammenhengen mellom service og sikkerhet i en buss?', a:['Mange hjelpemidler gir både bedre service og tryggere reise, for eksempel kneling og sikring av rullestol','Ingen sammenheng','Service gjør reisen farligere','Sikkerhet er bare for sjåføren'], r:0, f:'Godt utstyr gjør begge deler.' },
        { q:'Hvorfor bør bussjåføren informere om setebelte underveis og ikke bare ved start?', a:['Nye passasjerer går på ved hver holdeplass','Fordi det er hyggelig','Fordi sjåføren kjeder seg','Det trengs ikke'], r:0, f:'Alle skal få informasjonen.' }
      ]},
      { type:'case', id:'t5-case', nivaa:3, tittel:'Case: Siste avgang fra sentrum', intro:'Du kjører siste avgang fra Stavanger sentrum en fredagskveld. Bussen er nesten full. På holdeplassen står en kvinne i rullestol og en ungdomsgjeng med store bagger.', steg:[
        { q:'Hva gjør du først?', valg:[
          { t:'Stopper slik at rampen kan legges ut, kneler bussen og hjelper kvinnen inn', ok:true, f:'Universell utforming handler om å bruke hjelpemidlene.' },
          { t:'Sier at bussen er full og kjører', ok:false, f:'Rullestolplassen skal brukes til rullestol.' },
          { t:'Lar ungdommene gå på først fordi det går raskere', ok:false, f:'Rullestolbrukeren trenger rullestolplassen og tid.' }
        ]},
        { q:'Rullestolplassen er opptatt av baggene til ungdommene. Hva gjør du?', valg:[
          { t:'Ber vennlig om at baggene flyttes til bagasjeplass eller fanget, så plassen blir ledig', ok:true, f:'Vær tydelig og høflig.' },
          { t:'Lar kvinnen stå i midtgangen', ok:false, f:'Midtgangen skal være fri, og rullestolen må sikres.' },
          { t:'Kaster baggene ut', ok:false, f:'Det er ikke god service.' }
        ]},
        { q:'Hva gjør du før du kjører?', valg:[
          { t:'Tar inn rampen, sikrer rullestolen og sjekker at kvinnen har setebelte', ok:true, f:'Både stol og passasjer skal sikres.' },
          { t:'Kjører med en gang for å holde ruta', ok:false, f:'Sikkerheten går foran tidsskjemaet.' },
          { t:'Ber en passasjer holde rullestolen', ok:false, f:'Det er ikke forsvarlig sikring.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Digitalt arbeidsutstyr',
    kort: 'Fartsskriver og sjåførkort, alkolås, flåtestyring og håndterminaler – hva de gjør, hvordan du bruker dem, og personvern.',
    bok: 'NDLA «Digitalt arbeidsutstyr» (læreboka har lite om dette)',
    mal: ['forklare hva en fartsskriver registrerer og hvordan sjåførkortet brukes','forklare hva alkolås og flåtestyring er, og hvorfor de brukes','bruke digitalt arbeidsutstyr riktig og med respekt for personvernet'],
    punkter: [
      '<b>Fartsskriveren</b> registrerer kjøretid, pauser, hviletid, fart og kjørt distanse. Den brukes i tunge kjøretøy for å kontrollere at <b>kjøre- og hviletidsreglene</b> blir fulgt.',
      'Hver sjåfør har sitt eget <b>sjåførkort</b>. Kortet skal i fartsskriveren når du kjører. Du skal aldri bruke andres kort.',
      'Nye <b>smarte fartsskrivere</b> registrerer også posisjon og kan leses av på avstand av kontrollmyndighetene.',
      '<b>Alkolås:</b> Sjåføren blåser før start. Er det alkohol i pusten, starter ikke kjøretøyet.',
      '<b>Flåtestyring:</b> Bedriften ser hvor kjøretøyene er, kjørestil, drivstofforbruk og feilkoder. Det gir bedre planlegging, lavere utslipp og raskere hjelp ved uhell.',
      '<b>Håndterminaler og skannere</b> registrerer gods, signaturer og avvik. Riktig skanning gir sporbarhet for kunden.',
      'Digitalt utstyr må også <b>vedlikeholdes</b>: lades, oppdateres og meldes fra om når det ikke virker.',
      '<b>Personvern:</b> Data om hvor og hvordan du kjører er personopplysninger. Bedriften skal fortelle hva som samles inn og hvorfor.'
    ],
    ndla: [N.farts, N.fartsHv, N.alkolas, N.flate, N.flateBuss],
    arbeidsbok: 'Bruk NDLA-oppgavene om digitalt arbeidsutstyr',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Noen ser deg', tekst:['Fartsskriveren vet når du kjørte. Flåtesystemet vet hvor du er.','Noen opplever det som overvåking. Andre opplever det som trygghet: Hvis noe skjer, vet noen hvor du er.','Det viktigste er å vite hva som registreres, og hvorfor.'], sporsmal:['Hva synes du om at arbeidsgiveren kan se hvor du kjører?','Hvor går grensen mellom trygghet og overvåking?'], handling:'Finn ut hvilke data et kjøretøy eller en truck i praksisbedriften din registrerer.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: digitalt utstyr', kort:[
        ['Fartsskriver','Utstyr som registrerer kjøretid, hvile og fart.'],
        ['Sjåførkort','Personlig kort som settes i fartsskriveren.'],
        ['Kjøre- og hviletid','Regler for hvor lenge du kan kjøre og hvor lenge du må hvile.'],
        ['Smart fartsskriver','Ny fartsskriver som også registrerer posisjon.'],
        ['Alkolås','Hindrer start hvis føreren har alkohol i pusten.'],
        ['Flåtestyring','System som viser posisjon, kjørestil og tilstand for kjøretøyene.'],
        ['Håndterminal','Skanner som registrerer gods og signaturer.'],
        ['Sporbarhet','At du kan følge godset gjennom hele transporten.'],
        ['Personopplysninger','Opplysninger som kan knyttes til en person.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Digitalt utstyr', sp:[
        { q:'Hva registrerer en fartsskriver?', a:['Kjøretid, pauser, hvile og fart','Bare musikken du hører på','Bare drivstoffprisen','Hvem som sitter på'], r:0, f:'Den kontrollerer kjøre- og hviletid.' },
        { q:'Hvem sitt sjåførkort skal du bruke?', a:['Bare ditt eget','Kollegaens hvis du har glemt ditt','Sjefens','Hvem som helst'], r:0, f:'Kortet er personlig.' },
        { q:'Hva gjør en alkolås?', a:['Hindrer at kjøretøyet starter hvis det er alkohol i pusten','Låser døra','Måler drivstoff','Teller passasjerer'], r:0, f:'Sjåføren blåser før start.' },
        { q:'Hva kan flåtestyring vise?', a:['Hvor kjøretøyene er, kjørestil og drivstofforbruk','Bare været','Bare kundens adresse','Ingenting'], r:0, f:'Det gir bedre planlegging.' },
        { q:'Hva brukes en håndterminal til?', a:['Å skanne gods og registrere signaturer og avvik','Å ringe venner','Å spille','Å styre bilen'], r:0, f:'Det gir sporbarhet.' },
        { q:'Hva er personopplysninger?', a:['Opplysninger som kan knyttes til en person','Bare navnet ditt','Bare passordet ditt','Opplysninger om godset'], r:0, f:'Også posisjon og kjørestil.' }
      ]},
      { type:'sort', id:'t6-s1', nivaa:2, tittel:'Riktig eller feil bruk?', instr:'Sorter handlingene.', kat:['Riktig bruk','Feil bruk'], items:[
        ['Sette inn eget sjåførkort før du kjører',0,'Kortet registrerer din kjøretid.'],
        ['Skanne alle kolli ved levering',0,'Gir sporbarhet.'],
        ['Lade håndterminalen ved arbeidsslutt',0,'Utstyret skal være klart neste dag.'],
        ['Melde fra når fartsskriveren viser feil',0,'Feil skal rettes.'],
        ['Kjøre med kollegaens sjåførkort',1,'Ulovlig og gir feil registrering.'],
        ['Be en kollega blåse i alkolåsen for deg',1,'Juks som kan koste liv.'],
        ['Skanne alle kolli på én gang uten å se på dem',1,'Gir feil og mangler.'],
        ['Slå av flåtesystemet for å slippe å bli sett',1,'Ødelegger sikkerhet og planlegging.']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Digitalt i praksis', sp:[
        { q:'Du har glemt sjåførkortet hjemme. Hva gjør du?', a:['Følger bedriftens rutine for glemt kort og bruker aldri en annens kort','Låner kollegaens kort','Kjører uten å si noe','Lager et nytt kort selv'], r:0, f:'Kortet er personlig.' },
        { q:'Håndterminalen sier at et kolli mangler når du leverer. Hva gjør du?', a:['Teller og sjekker, og registrerer et avvik hvis kolliet mangler','Signerer at alt er levert','Ignorerer det','Skanner et annet kolli to ganger'], r:0, f:'Riktig registrering beskytter både deg og kunden.' },
        { q:'Alkolåsen hindrer start dagen etter en fest. Hva betyr det?', a:['Du har fortsatt alkohol i kroppen og skal ikke kjøre','At låsen er ødelagt','At du må blåse hardere','At du kan kjøre forsiktig'], r:0, f:'Alkohol forsvinner sakte fra kroppen.' },
        { q:'Flåtesystemet viser at du ofte bremser hardt. Hvordan kan du bruke det?', a:['Som tilbakemelding for å kjøre jevnere og tryggere','Ignorere det','Slå av systemet','Klage på systemet'], r:0, f:'Jevn kjøring sparer drivstoff og er tryggere.' },
        { q:'Hvorfor er det viktig at fartsskriveren viser riktig tid for pauser?', a:['Den viser at du har hvilt nok, og beskytter deg ved kontroll','Det er ikke viktig','For at sjefen skal se deg','For å få bonus'], r:0, f:'Hvile er sikkerhet.' },
        { q:'Skjermen på håndterminalen har sprukket. Hva gjør du?', a:['Melder fra og får en ny eller reparert','Bruker den til den slutter å virke','Teiper den og sier ingenting','Kaster den'], r:0, f:'Digitalt utstyr skal også vedlikeholdes.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder teknologien', sp:[
        { q:'Hvorfor har vi regler for kjøre- og hviletid?', a:['Trøtte sjåfører gir ulykker, og reglene sikrer like vilkår mellom bedrifter','For å gjøre det vanskelig','For å tjene penger på bøter','Det har vi ikke'], r:0, f:'Både trafikksikkerhet og rettferdig konkurranse.' },
        { q:'Hvordan kan flåtestyring bidra til lavere klimautslipp?', a:['Bedre ruteplanlegging, mindre tomkjøring og jevnere kjørestil gir lavere forbruk','Det kan det ikke','Ved å kjøre fortere','Ved å bruke større biler'], r:0, f:'Data gir bedre beslutninger.' },
        { q:'Hva er en god balanse mellom sporing og personvern?', a:['Bedriften forteller hva som samles inn og hvorfor, og bruker data bare til det formålet','Bedriften kan bruke all data til hva som helst','Ingen data skal samles inn','Sjåførene bestemmer alt selv'], r:0, f:'Åpenhet og formål er nøkkelen.' },
        { q:'Hvorfor er det alvorlig å jukse med fartsskriver eller alkolås?', a:['Det skjuler farlig kjøring, er ulovlig og kan koste liv','Det er ikke alvorlig','Fordi utstyret er dyrt','Fordi det tar tid'], r:0, f:'Utstyret er der for å beskytte.' }
      ]},
      { type:'reflect', id:'t6-r1', nivaa:2, tittel:'Kartlegg det digitale utstyret', q:'Velg en bedrift du kjenner (praksisbedriften, ungdomsbedriften eller en bedrift fra NDLA). Kartlegg hvilket digitalt arbeidsutstyr de bruker.', punkter:[
        'Hvilket digitalt utstyr brukes?',
        'Hva registrerer det?',
        'Hvordan vedlikeholdes og lades det?',
        'Hva gjør du når det ikke virker?',
        'Hvordan blir personvernet ivaretatt?'
      ]}
    ]
  }
  ]
});
})();
