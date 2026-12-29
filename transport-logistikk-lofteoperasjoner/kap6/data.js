/* =====================================================================
   KAPITTELDATA – Kap 6 Metoder for sikre laste-, losse- og løfteoperasjoner
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Transport, logistikk og løfteoperasjoner (Vg2),
   NDLA-emnene «Lasting og lossing» og «Løfteoperasjoner» (lenket til, ikke kopiert),
   Arbeidstilsynet (løfteutstyr, manuell håndtering) og forskrift om utførelse av arbeid.
   Ingenting er kopiert fra bøkene.
   Presiseringer i forhold til læreboka:
   - Sakkyndig kontroll av løfteinnretninger og løfteredskap: minst hver 12. måned (forskrift om
     utførelse av arbeid). I tillegg kontrollerer brukeren utstyret før bruk.
   - Vi gir ingen faste kilogrenser for manuelle løft. Arbeidstilsynet vurderer risiko ut fra vekt,
     avstand fra kroppen, høyde, vridning og hvor ofte du løfter.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
const NDLA_E = 'https://ndla.no/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/lofteoperasjoner/ff4ff33698';
const N = {
  samme:     ['Sikker lasting og lossing i samme plan', NDLA_R + 'sikker-lasting-og-lossing-i-samme-plan/93defe94c3', 'Fagstoff'],
  ulike:     ['Sikker lasting og lossing mellom ulike plan', NDLA_R + 'sikker-lasting-og-lossing-mellom-ulike-plan/9ee48417f0', 'Fagstoff'],
  skraa:     ['Lasting og lossing ved bruk av skråplan', NDLA_R + 'lasting-og-lossing-ved-bruk-av-skraplan/2d976cd8d9', 'Fagstoff'],
  vedlLL:    ['Vedlikehold av laste- og losseutstyr', NDLA_R + 'vedlikehold-av-laste--og-losseutstyr/74b85c6101', 'Fagstoff'],
  typer:     ['Lasting av ulike typer gods', NDLA_R + 'lasting-av-ulike-typer-gods/ae6dde321a', 'Fagstoff'],
  skade:     ['Forebygging av skade på gods under transport', NDLA_R + 'forebygging-av-skade-pa-gods-under-transport/a15389d298', 'Fagstoff'],
  merking:   ['Lasting i tråd med transportmerking', NDLA_R + 'lasting-i-trad-med-transportmerking/99918bd409', 'Fagstoff'],
  llTest:    ['Lasting og lossing – hva har du lært?', NDLA_R + 'lasting-og-lossing---hva-har-du-lart/1372f4b937', 'Oppgave'],
  tekniske:  ['Tekniske hjelpemidler', NDLA_R + 'tekniske-hjelpemidler/14bfa0c7a3', 'Fagstoff'],
  klasser:   ['Hvilke klasser finnes for kraner og løfteutstyr?', NDLA_R + 'hvilke-klasser-finnes-for-kraner-og-lofteutstyr/35acea654e', 'Fagstoff'],
  riktig:    ['Riktig bruk og vedlikehold av løfteutstyr', NDLA_R + 'riktig-bruk-og-vedlikehold-av-lofteutstyr/ba49f59481', 'Fagstoff'],
  merkKtr:   ['Merking og kontroll av løfteutstyr', NDLA_R + 'merking-og-kontroll-av-lofteutstyr/3a6712cbbe', 'Fagstoff'],
  g11:       ['Løfteredskaper (klasse G11)', NDLA_R + 'lofteredskaper-klasse-g11/46031a554b', 'Fagstoff'],
  loftTest:  ['Hva har du lært om løfteutstyr?', NDLA_R + 'hva-har-du-lart-om-lofteutstyr/19d5ca4137', 'Oppgave'],
  truckLast: ['Riktig truckkjøring med last', NDLA_R + 'riktig-truckkjoring-med-last/eb4b3ef0ae', 'Film'],
  operator:  ['Kran- og løfteoperatør', NDLA_R + 'kran--og-lofteoperator/c0d0978feb', 'Yrke'],
  atManuell: ['Arbeidstilsynet: Tunge løft og manuell håndtering', 'https://www.arbeidstilsynet.no/arbeidsmiljo/ergonomi/', 'Kilde'],
  g11side:   ['G11 Løfteredskap på TLLfluenseren', '/bransjeteknikk/g11/', 'Bransjeteknikk']
};

/* ---------- Koblinger til andre sider ---------- */
const KRO = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Kroppsøving.</b> God løfteteknikk og en sterk kropp beskytter ryggen gjennom et langt yrkesliv. I kroppsøving trener du styrke og lærer hvordan kroppen tåler arbeidet. <a href="/fellesfag/kroppsoving/helse/">Gå til Kroppsøving → Trening og helse i yrket →</a></div>`;
const LOFT = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Truck og løfteredskap lærer du mer om her:</b> <a href="/truck/">Truckopplæringen</a> og <a href="/bransjeteknikk/g11/">G11 Løfteredskap</a> i Bransjeteknikk. Husk: Du skal ha dokumentert opplæring før du bruker truck, kran eller løfteredskap.</div>`;

/* ---------- Forklaringstegninger – egne SVG-er ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const pilDef = `<defs><marker id="pil6" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${F.ink}"/></marker></defs>`;

const FIGUR = {
  t1: { tekst: 'Tre lastesituasjoner: i samme plan (traller og jekketralle), mellom ulike plan (truck, kran, bakløfter) og på skråplan (lastelem eller rampe med helning).',
    svg: `<svg viewBox="0 0 600 210" ${S} role="img" aria-label="Tre små tegninger: lasting i samme plan, mellom ulike plan og på skråplan"><rect width="600" height="210" fill="#fff"/>${pilDef}
      <text x="100" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Samme plan</text>
      <rect x="20" y="110" width="80" height="60" fill="${F.blaL}" stroke="${F.bla}" stroke-width="2"/><rect x="100" y="110" width="80" height="60" fill="${F.gulL}" stroke="${F.gul}" stroke-width="2"/>
      <rect x="85" y="86" width="30" height="24" fill="${F.gronnL}" stroke="${F.gronn}" stroke-width="2"/><path d="M60 98H150" stroke="${F.ink}" stroke-width="2.5" marker-end="url(#pil6)"/>
      <text x="100" y="192" text-anchor="middle" font-size="12" fill="${F.gra}">bil til bil / bil til rampe</text>
      <text x="300" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Ulike plan</text>
      <rect x="220" y="80" width="70" height="90" fill="${F.blaL}" stroke="${F.bla}" stroke-width="2"/><path d="M300 170H380" stroke="${F.ink}" stroke-width="3"/>
      <rect x="330" y="140" width="30" height="24" fill="${F.gronnL}" stroke="${F.gronn}" stroke-width="2"/><path d="M345 136V92" stroke="${F.ink}" stroke-width="2.5" marker-end="url(#pil6)"/>
      <text x="300" y="192" text-anchor="middle" font-size="12" fill="${F.gra}">truck, kran, bakløfter</text>
      <text x="500" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Skråplan</text>
      <rect x="420" y="80" width="70" height="60" fill="${F.blaL}" stroke="${F.bla}" stroke-width="2"/><path d="M490 140L585 170" stroke="${F.ink}" stroke-width="4"/>
      <rect x="520" y="128" width="28" height="22" fill="${F.gronnL}" stroke="${F.gronn}" stroke-width="2" transform="rotate(17 534 139)"/>
      <text x="500" y="192" text-anchor="middle" font-size="12" fill="${F.gra}">lastelem, rampe, ferjelem</text></svg>` },
  t4: { tekst: 'Tyngdekraften virker alltid rett ned fra tyngdepunktet. Så lenge den treffer innenfor kanten av pallen, står pallen. Treffer den utenfor kanten, velter pallen. Tunge varer øverst gir høyt tyngdepunkt og mindre margin.',
    svg: `<svg viewBox="0 0 600 255" ${S} role="img" aria-label="To paller på samme skråplan: én med lavt tyngdepunkt som står, og én med høyt tyngdepunkt der kraften treffer utenfor kanten, så den velter"><rect width="600" height="255" fill="#fff"/>${pilDef}
      <path d="M30 223.5L280 132.5" stroke="${F.ink}" stroke-width="3"/><path d="M320 223.5L570 132.5" stroke="${F.ink}" stroke-width="3"/>
      <g transform="rotate(-20 155 178)"><rect x="110" y="95" width="90" height="75" fill="${F.gronnL}" stroke="${F.gronn}" stroke-width="2"/><rect x="110" y="170" width="90" height="8" fill="${F.gulL}" stroke="${F.gul}"/></g>
      <circle cx="139" cy="135" r="5" fill="${F.ink}"/><path d="M139 135V178" stroke="${F.rod}" stroke-width="2.5" marker-end="url(#pil6)"/>
      <text x="110" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="${F.gronn}">Lavt tyngdepunkt</text>
      <text x="110" y="46" text-anchor="middle" font-size="12" fill="${F.gra}">kraften treffer innenfor pallen – står</text>
      <g transform="rotate(-20 445 178)"><rect x="410" y="20" width="70" height="150" fill="${F.rodL}" stroke="${F.rod}" stroke-width="2"/><rect x="410" y="170" width="70" height="8" fill="${F.gulL}" stroke="${F.gul}"/></g>
      <circle cx="404" cy="65" r="5" fill="${F.ink}"/><path d="M404 65V186" stroke="${F.rod}" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#pil6)"/>
      <text x="520" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="${F.rod}">Høyt tyngdepunkt</text>
      <text x="520" y="46" text-anchor="middle" font-size="12" fill="${F.gra}">tunge varer øverst</text>
      <text x="420" y="245" text-anchor="middle" font-size="12" fill="${F.gra}">kraften treffer utenfor kanten – pallen velter</text></svg>` }
};

TLL.registrer({
  id: 'kap6',
  fag: 'Transport, logistikk og løfteoperasjoner',
  nr: 6,
  tittel: 'Metoder for sikre laste-, losse- og løfteoperasjoner',
  kortTittel: 'Laste- og løfteoperasjoner',
  oppsett: 'fokus',
  ingress: 'Hvordan du flytter gods trygt – i samme plan, mellom ulike plan og på skråplan. Du lærer om tyngdepunkt og stabilitet, gode arbeidsstillinger, å bygge stabile enhetslaster, å hindre skader på godset og å kontrollere og vedlikeholde laste- og løfteutstyret.',
  kompetansemal: { kode: 'TOL02-01 · KV427', tekst: 'bruke ulike metoder og utstyr for å utføre sikre laste-, losse- og løfteoperasjoner' },
  visKapittelkilder: true,
  filmLenker: [
    { type: 'Fagfilm · NDLA', tittel: 'Riktig truckkjøring med last', url: N.truckLast[1] },
    { type: '3D', tittel: 'Last bilen i riktig rekkefølge i 3D', url: '../3d/lasterekkefolge/' }
  ],
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Lysark, avatarvideo og spill kommer. */
  fastePoster: { spill: '/spill/kjapt/?k=kap6',},
  exitTicket: [
    'Nevn de tre lastesituasjonene, og ett hjelpemiddel du bruker i hver av dem.',
    'Hvorfor velter en pall med høyt tyngdepunkt lettere på et skråplan?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    presentasjon: '',
    laerebok: 'Læreboka, kapittel 6 (s. 159–172)',
    arbeidsbok: 'Arbeidsboka, kapittel 6 (oppgave 6.1 og utover)',
    ndlaEmne: NDLA_E,
    ndlaEmneNavn: 'Emnet «Løfteoperasjoner» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Tre lastesituasjoner og krefter',
    figur: FIGUR.t1,
    kort: 'Samme plan, ulike plan og skråplan – og kreftene som virker: tyngdekraft, friksjon og rullemotstand.',
    bok: 'Læreboka 6.1 (s. 160–161)',
    mal: ['kjenne igjen de tre lastesituasjonene','velge riktig hjelpemiddel ut fra høydeforskjell og vekt','forklare hva tyngdekraft, friksjon og rullemotstand betyr for lasting og lossing'],
    punkter: [
      'Gods lastes og losses i <b>samme plan</b>, <b>mellom ulike plan</b> eller ved hjelp av et <b>skråplan</b>.',
      '<b>Samme plan:</b> Rullemotstanden på et plant golv er liten. Da holder det med sekketralle, jekketralle eller støttebeinstruck.',
      '<b>Ulike plan:</b> Når høydeforskjellen er stor, trenger du løfteutstyr: truck, kran eller bakløfter.',
      '<b>Skråplan:</b> En lastelem, rampe eller ferjelem med svak helning. Opp trenger du kraft – ned trenger du å bremse.',
      'Løfteutstyr bruker <b>hydraulikk</b> (væsketrykk), <b>pneumatikk</b> (lufttrykk) eller <b>mekanikk</b> (kjeder, tannhjul, aksler). Energien kommer fra batteri, drivstoff eller hydrogen.',
      '<b>Tyngdekraften</b> virker alltid rett ned gjennom lastens <b>tyngdepunkt</b>.',
      '<b>Friksjon</b> holder igjen last som står på et underlag. Hjul har nesten ingen friksjon mot underlaget – derfor ruller en jekketralle lett, og derfor må den bremses i en nedoverbakke.'
    ],
    ndla: [N.samme, N.ulike, N.skraa],
    arbeidsbok: '6.1 og flervalgsoppgavene i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Kroppen er ikke en truck', tekst:['Det er fristende å ta «bare den ene pallen» for hånd fordi trucken står i andre enden av lageret.','Men ryggen din skal vare i førti år til. En jekketralle tar to minutter å hente.','Proffe arbeidere velger riktig utstyr – også når det tar litt lengre tid.'], sporsmal:['Når har du tatt en snarvei som kunne gått galt?','Hva får folk til å droppe hjelpemidlene?'], handling:'Se deg rundt på skolen eller i praksis: Hvilke hjelpemidler for lasting finnes, og hvor står de?' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: lastesituasjoner', kort:[
        ['Samme plan','Lasting der gods flyttes uten høydeforskjell, for eksempel fra bil til rampe.'],
        ['Ulike plan','Lasting der gods må løftes eller senkes, for eksempel fra bakken til lasteplanet.'],
        ['Skråplan','En flate med helning, for eksempel en lastelem eller rampe.'],
        ['Tyngdepunkt','Punktet der hele vekten til lasten kan tenkes samlet.'],
        ['Tyngdekraft','Kraften som trekker lasten rett ned mot jorda.'],
        ['Friksjon','Motstanden mellom to flater som ligger mot hverandre.'],
        ['Rullemotstand','Den lille motstanden når et hjul ruller mot underlaget.'],
        ['Hydraulikk','Teknikk der væsketrykk gir kraft, for eksempel i en jekketralle.'],
        ['Pneumatikk','Teknikk der lufttrykk gir kraft.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Lastesituasjoner', sp:[
        { q:'Du skal flytte en pall fra lasteplanet til en rampe i samme høyde. Hva slags lastesituasjon er det?', a:['Samme plan','Ulike plan','Skråplan','Løft med kran'], r:0, f:'Det er ingen høydeforskjell.' },
        { q:'Hva trenger du når høydeforskjellen er stor?', a:['Løfteutstyr som truck, kran eller bakløfter','Bare en sekketralle','Ingenting','Mer strekkfilm'], r:0, f:'Store høydeforskjeller krever løfteutstyr.' },
        { q:'Hva er et eksempel på et skråplan?', a:['En lastelem som ligger på skrå ned mot bakken','En europall','En reol','En strekkfilmrull'], r:0, f:'Lastelemmen får en helning.' },
        { q:'Hvilken vei virker tyngdekraften?', a:['Alltid rett ned','Alltid fremover','Mot nærmeste vegg','Opp'], r:0, f:'Tyngdekraften virker loddrett nedover gjennom tyngdepunktet.' },
        { q:'Hva betyr hydraulikk?', a:['At væsketrykk gir kraft','At lufttrykk gir kraft','At strøm gir lys','At kjettinger gir kraft'], r:0, f:'Jekketraller og bakløftere bruker ofte hydraulikk.' },
        { q:'Hvorfor er det lett å trille en jekketralle på et plant golv?', a:['Rullemotstanden er liten','Friksjonen er veldig stor','Lasten er lett','Golvet er skrått'], r:0, f:'Hjul har lite motstand mot et plant underlag.' }
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Riktig hjelpemiddel', instr:'Koble situasjonen med det beste hjelpemiddelet.', par:[
        ['Pall fra bil til rampe i samme høyde','Jekketralle'],
        ['Tunge kartonger fra lastebil til butikk uten rampe','Bakløfter og jekketralle'],
        ['Pall til øverste reolhylle','Skyvemasttruck'],
        ['Noen få pakker fra bil til dør','Sekketralle'],
        ['Stor maskin fra lastebil til tomt','Kranbil med sertifisert operatør']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Velg metode', sp:[
        { q:'Du skal losse fire tunge paller fra en distribusjonsbil der det ikke er rampe. Hva velger du?', a:['Bakløfteren og en jekketralle','Bære kassene én og én','Skyve pallene av lasteplanet','Be kunden hente dem'], r:0, f:'Bakløfteren tar høydeforskjellen, jekketralla flytter pallen.' },
        { q:'Du skal trille en tung pall ned en bratt lastelem med manuell jekketralle. Hva er den største faren?', a:['At pallen ruller fortere enn du klarer å bremse','At pallen blir for lett','At lemmen blir våt','At det tar lang tid'], r:0, f:'Hjul har lite friksjon. Tyngdekraften drar pallen nedover.' },
        { q:'Hvorfor bruker mange en motordrevet støttebeinstruck på skråplan med tungt gods?', a:['Den kan både trekke og bremse med motorkraft','Den er billigst','Den trenger ikke opplæring','Den er lettest å bære'], r:0, f:'Motoren tar kreftene, ikke kroppen din.' },
        { q:'Hvilken lastesituasjon gir minst belastning på kroppen?', a:['Samme plan med traller på jevnt golv','Skråplan uten hjelpemidler','Løfte for hånd fra bakken','Bære opp en trapp'], r:0, f:'Liten rullemotstand gjør jobben lett.' },
        { q:'En kollega vil rulle en full pall opp en bratt rampe med manuell jekketralle. Hva sier du?', a:['At dere bør finne en motordrevet tralle eller truck','At han bare må ta sats','At det går fint om han løper','At han kan dra den baklengs uten hjelp'], r:0, f:'Brattere plan krever mer kraft enn en person trygt har.' },
        { q:'Hva skjer med kraften du trenger når skråplanet blir brattere?', a:['Den blir større','Den blir mindre','Den er alltid lik','Den forsvinner'], r:0, f:'Jo brattere, desto større del av tyngdekraften drar langs planet.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder lastesituasjonen', sp:[
        { q:'Hvorfor skal du planlegge lastesituasjonen før bilen kommer?', a:['Da har du riktig utstyr klart, og ingen må improvisere med tunge løft','Fordi sjåføren krever det','Fordi det er morsomt','Det trenger du ikke'], r:0, f:'Planlegging hindrer farlige snarveier.' },
        { q:'Et lager vurderer å bytte manuelle jekketraller med motordrevne. Hva er det beste argumentet?', a:['Færre belastningsskader og tryggere lasting på skråplan','Det ser bedre ut','Det blir mindre å gjøre','Ingen trenger opplæring'], r:0, f:'Investering i hjelpemidler beskytter helsen.' },
        { q:'Hva er sammenhengen mellom friksjon og sikkerhet på et skråplan?', a:['Lite friksjon gjør at lasten lett glir eller ruller, så du må bremse eller sikre den','Mer friksjon gjør alltid alt farligere','Friksjon har ingenting å si','Friksjon gjør lasten lettere'], r:0, f:'Hjul og glatte flater gir lite friksjon.' },
        { q:'Hva bør styre valget av hjelpemiddel?', a:['Vekt, høydeforskjell, underlag og hva du har opplæring i','Hva som står nærmest','Hva kollegaen bruker','Hva som går raskest'], r:0, f:'Du skal bare bruke utstyr du har opplæring i.' }
      ]},
      { type: 'spill3d', id: 't1-3d1', nivaa: 2, tittel: 'Last bilen i riktig rekkefølge', url: '/transport-logistikk-lofteoperasjoner/3d/lasterekkefolge/',
        intro: 'Last åtte paller til tre butikker, kjør ruta i 3D og se hvor mange ekstra løft det blir. Bilen har bare dør bak.',
        q: 'Forklar hvordan du tenkte da du bestemte rekkefølgen.',
        poeng: 'Ingen ekstra løft gir 100 %, opptil fire gir 70 %, og flere gir 40 %. Det beste resultatet teller.' },
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Kartlegg lastesituasjonene', q:'Se på en lasteplass på skolen, i praksis eller på et bilde. Beskriv hvilke lastesituasjoner som finnes der, og hvilke hjelpemidler som brukes.', punkter:[
        'Hvor lastes det i samme plan, mellom ulike plan og på skråplan?',
        'Hvilke hjelpemidler finnes?',
        'Hvor ser du en risiko?',
        'Hva ville du forbedret?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Lasting og lossing i samme plan',
    kort: 'Overføring mellom biler og mellom bil og rampe – lastelemmer, traller og riktig plassering av lasten.',
    bok: 'Læreboka 6.2 (s. 161–162)',
    mal: ['overføre gods trygt mellom to biler og mellom bil og rampe','plassere lasten midt mellom gaflene på tralla','forklare hvorfor lastelemmer ikke skal skjøtes'],
    punkter: [
      'Mellom to biler: Lastelemmen på den ene bilen skal <b>hvile på lasteplanet</b> til den andre bilen. <b>Ikke skjøt to lastelemmer</b> – det kan gi overbelastning.',
      'Begge bilene skal stå bremset, med <b>hjulklosser</b> på riktig side, så de ikke glir fra hverandre.',
      'Mellom bil og rampe: Lastelemmen skal hvile <b>støtt på rampen</b>. Når bilen blir lettere under lossing, hever den seg. Da må du senke lemmen igjen. Mange nye ramper kan justeres i høyden.',
      'En <b>vanlig lastelem tåler ikke truck</b>. Skal du kjøre over med truck, må lemmen være forsterket og godkjent for det.',
      'Til korte avstander bruker du <b>sekketralle</b> (to hjul), <b>jekketralle</b> og <b>støttebeinstruck</b>.',
      'Plasser lasten slik at <b>tyngdepunktet er midt mellom gaflene</b>. Da er tralla stabil og lett å styre.',
      'Vær ekstra varsom når du går baklengs eller over skjøter, terskler og dørkarmer.'
    ],
    ndla: [N.samme, N.tekniske, N.typer],
    arbeidsbok: 'Oppgavene om lasting i samme plan i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Den lille sprekken', tekst:['Mellom en bil og en rampe er det ofte bare noen få centimeter.','Men et lite hull eller en lem som ikke ligger støtt, er nok til at et hjul setter seg fast og en pall på 800 kilo velter.','De som jobber trygt, ser etter de små tingene.'], sporsmal:['Hvilke «små ting» kan gjøre lasting farlig?','Hvordan kan du bli flinkere til å legge merke til dem?'], handling:'Neste gang du laster: Se på overgangen mellom bil og rampe før du kjører over.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: samme plan', kort:[
        ['Lastelem','Plate bak på bilen som kan heves, senkes eller legges ut som bro.'],
        ['Rampe','Lasteplattform i samme høyde som lasteplanet på en bil.'],
        ['Sekketralle','Tralle med to hjul for å flytte kolli og mindre gods.'],
        ['Jekketralle','Tralle med gafler som løfter en pall litt fra golvet.'],
        ['Støttebeinstruck','Truck med støtteben under gaflene, ofte motordrevet.'],
        ['Hjulkloss','Kile som legges inntil hjulet så bilen ikke ruller.'],
        ['Overbelastning','Når utstyr får mer last enn det er laget for.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Samme plan', sp:[
        { q:'Hvordan skal lastelemmen ligge når du flytter gods fra én bil til en annen?', a:['Hvile på lasteplanet til den andre bilen','Skjøtes sammen med den andre lemmen','Henge fritt i lufta','Ligge på bakken'], r:0, f:'Lemmen må ha støtte på den andre bilen.' },
        { q:'Hvorfor skal du ikke skjøte to lastelemmer?', a:['Det kan gi overbelastning og brudd','Det ser rotete ut','Det tar for lang tid','Det er ulovlig å ha to biler'], r:0, f:'Lange, skjøtede lemmer kan ikke ta lasten.' },
        { q:'Hvor mange hjul har en sekketralle?', a:['To','Tre','Fire','Seks'], r:0, f:'Sekketralla vippes og går på to hjul.' },
        { q:'Hvor skal tyngdepunktet til lasten være på en jekketralle?', a:['Midt mellom gaflene','Helt ytterst på gaflene','Helt på den ene siden','Det spiller ingen rolle'], r:0, f:'Midt gir best stabilitet.' },
        { q:'Hva gjør bilen når den blir lettere under lossing?', a:['Den hever seg litt','Den synker','Den står helt stille i høyden','Den ruller bakover'], r:0, f:'Fjæringen løfter bilen når vekten blir mindre.' },
        { q:'Tåler en vanlig lastelem kjøring med truck?', a:['Nei, den må være forsterket og godkjent for det','Ja, alltid','Bare om vinteren','Bare med tom truck'], r:0, f:'En truck med last er mye tyngre enn en jekketralle.' }
      ]},
      { type:'order', id:'t2-o1', nivaa:2, tittel:'Overføring mellom to biler', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Still bilene rett bak hverandre og sett på bremsene',
        'Legg hjulklosser på riktig side av hjulene',
        'Legg lastelemmen slik at den hviler på den andre bilens lasteplan',
        'Kontroller at lemmen ligger støtt',
        'Flytt pallen over med jekketralle',
        'Hev lemmen og rydd bort klossene når du er ferdig'
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Samme plan i praksis', sp:[
        { q:'Du losser til rampe, og lemmen begynner å henge i lufta etter noen paller. Hva gjør du?', a:['Stopper og senker lemmen til den ligger støtt igjen','Fortsetter forsiktig','Kjører fortere over','Legger en pappeske under'], r:0, f:'Bilen har hevet seg. Lemmen må ligge støtt.' },
        { q:'Pallen på jekketralla heller mot venstre. Hva gjør du?', a:['Setter den ned og plasserer den på nytt så vekten er midt mellom gaflene','Kjører fort så den ikke rekker å velte','Holder igjen med hånda','Ignorerer det'], r:0, f:'Feil plassering gir ustabil tralle.' },
        { q:'En kollega vil kjøre motvektstrucken over lastelemmen inn i bilen. Lemmen er en vanlig standardlem. Hva sier du?', a:['Stopp – lemmen er ikke laget for truck','Kjør sakte, så går det','Det er greit uten last','Bare kjør'], r:0, f:'Standardlemmen kan knekke.' },
        { q:'Hvorfor skal begge bilene være bremset med hjulklosser ved overføring?', a:['Så de ikke glir fra hverandre mens pallen er på lemmen','For at sjåføren skal få pause','Fordi det er pent','Det trengs ikke'], r:0, f:'Glir bilene fra hverandre, faller lasten.' },
        { q:'Du skal flytte 20 kartonger fra bilen til et lager på samme nivå 15 meter unna. Hva er smartest?', a:['Sette dem på en pall og bruke jekketralle','Bære én og én','Kaste dem bort','Dra dem på golvet'], r:0, f:'Én tur med tralle sparer kroppen og tid.' },
        { q:'Hva bør du sjekke før du kjører en full pall over overgangen mellom bil og rampe?', a:['At det ikke er hull, glipe eller høydeforskjell der hjulene kan sette seg fast','At vinduene er rene','At radioen er av','At sjåføren har hatt lunsj'], r:0, f:'Små høydeforskjeller kan stoppe hjulene brått.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder overføringen', sp:[
        { q:'Hvorfor er det tryggere med justerbare ramper på nye terminaler?', a:['Rampen kan følge bilen når den hever seg, så overgangen blir jevn hele tiden','Fordi de er billigere','Fordi de er raskere å vaske','Det er ikke tryggere'], r:0, f:'Jevn overgang hindrer fastkjøring og velt.' },
        { q:'Du har dårlig tid, og det er bare én pall igjen. Lemmen ligger skjevt. Hva er riktig vurdering?', a:['Rette opp lemmen – en ulykke koster mer tid enn et minutt med kontroll','Ta sjansen','Bære pallen','Vente til i morgen'], r:0, f:'Tidspress er en vanlig årsak til ulykker.' },
        { q:'Hva er den største risikoen ved overføring av tungt gods mellom to biler?', a:['At lemmen glir, knekker eller at bilene beveger seg','At godset blir vått','At det blir mørkt','At pallen er blå'], r:0, f:'Derfor: støtte, bremser og klosser.' },
        { q:'Hvorfor er riktig plassering på jekketralla både sikkerhet og effektivitet?', a:['Stabil last er lettere å styre og velter ikke, så du jobber både trygt og raskt','Det er bare sikkerhet','Det er bare effektivitet','Ingen av delene'], r:0, f:'God teknikk sparer både kropp og tid.' }
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Omlasting på Forus', intro:'Du jobber for Ryfylke Nærfrakt. En bil har fått motorstopp på Forus, og lasten (seks paller drikke) skal flyttes over i en annen distribusjonsbil. Det er ingen rampe i nærheten.', steg:[
        { q:'Hva gjør du først?', valg:[
          { t:'Plasserer bilene rett bak hverandre, setter på bremsene og legger hjulklosser', ok:true, f:'Bilene må stå stødig før dere starter.' },
          { t:'Begynner å bære kasser for å spare tid', ok:false, f:'Seks paller for hånd gir stor risiko for belastningsskade.' },
          { t:'Skjøter begge lastelemmene for å få en lengre bro', ok:false, f:'Skjøtede lemmer kan bli overbelastet.' }
        ]},
        { q:'Lastelemmene er i ulik høyde. Hvordan lager dere en trygg overgang?', valg:[
          { t:'Den ene lemmen legges slik at den hviler på den andre bilens lasteplan', ok:true, f:'Riktig – lemmen skal ha støtte.' },
          { t:'Begge lemmene senkes til bakken', ok:false, f:'Da må pallene løftes på nytt.' },
          { t:'Dere legger en planke mellom', ok:false, f:'Improvisert utstyr er ikke godkjent.' }
        ]},
        { q:'En av pallene er ujevnt lastet med de tyngste kassene på den ene siden. Hva gjør du?', valg:[
          { t:'Flytter om kassene så tyngdepunktet havner midt på pallen før dere flytter den', ok:true, f:'Midt mellom gaflene gir stabil tralle.' },
          { t:'Kjører den raskt over', ok:false, f:'Fart gjør velt mer sannsynlig.' },
          { t:'Holder igjen med hånda på den tunge siden', ok:false, f:'Hånda di kan bli klemt.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Mellom ulike plan: truck, kran og enhetslaster',
    kort: 'Løft med truck og kran, krav til opplæring, stabile enhetslaster på pall – og hva merkingen på løfteutstyret betyr.',
    bok: 'Læreboka 6.3 (s. 163)',
    mal: ['forklare hvorfor gods må være en stabil enhet før det løftes','beskrive hvordan du tar opp og setter ned en pall med truck','forklare kravene til opplæring og merking av løfteutstyr'],
    punkter: [
      'Når gods skal løftes mellom to plan, trenger du <b>truck eller kran</b>. Hver type krever <b>egen dokumentert opplæring</b>. Du skal bare bruke utstyr du har opplæring i.',
      'Godset må være en <b>stabil enhet</b> før det løftes. Vi lager <b>enhetslaster</b> ved å sette kolli på en lastbærer, vanligvis en <b>europall</b>, og stabilisere med strekk- eller krympefilm.',
      'Med <b>motvektstruck</b>: Kjør gaflene horisontalt inn under pallen, løft litt, <b>tilt masten bakover</b>, og kjør med lasten lavt. Ved levering: tilt gaflene til vannrett og sett ned lasten.',
      'Les <b>lastdiagrammet</b>: Jo høyere opp og jo lengre ut på gaflene lasten er, desto mindre tåler trucken.',
      'Ved kranløft brukes <b>løfteredskap</b> som stropper, kjettinger og sjakler. Disse skal være merket med <b>største tillatte arbeidsbelastning</b> (WLL/SWL).',
      'Ingen skal gå eller stå <b>under hengende last</b>.',
      'Kranfører og stroppere bruker <b>faste håndsignaler</b> eller samband. Det skal være én som gir signaler.'
    ],
    ekstra: LOFT,
    ndla: [N.ulike, N.klasser, N.merkKtr, N.g11, N.truckLast, N.operator],
    arbeidsbok: 'Oppgavene om lasting mellom ulike plan i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Én som signaliserer', tekst:['Ved et kranløft kan fem personer ha fem meninger om hvor lasten skal.','Hvis alle vinker samtidig, vet ikke kranføreren hvem han skal følge.','Derfor er det én som gir signaler. Å la være å blande seg inn er også å ta ansvar.'], sporsmal:['Når er det vanskelig for deg å la andre lede?','Hvorfor er tydelige roller viktige i farlig arbeid?'], handling:'Lær deg tre håndsignaler for kran: heis opp, senk og stopp.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: løft mellom plan', kort:[
        ['Enhetslast','Mange kolli samlet til én enhet, for eksempel på en pall.'],
        ['Lastbærer','Det godset står på eller i: pall, bur, konteiner.'],
        ['Europall','Standardpall på 80 × 120 cm.'],
        ['Motvektstruck','Truck med tung motvekt bak og gafler foran.'],
        ['Tilte','Vippe masten og gaflene fremover eller bakover.'],
        ['Lastdiagram','Skilt på trucken som viser hvor mye den tåler i ulike høyder og avstander.'],
        ['Løfteredskap','Utstyr mellom kroken og lasten: stropp, kjetting, sjakkel.'],
        ['WLL','Working Load Limit – største tillatte arbeidsbelastning.'],
        ['Stropper','Person som fester lasten til kranen.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Truck, kran og enhetslaster', sp:[
        { q:'Hva er en enhetslast?', a:['Mange kolli samlet til én enhet, for eksempel på en pall','Én enkelt pakke','En tom pall','En truck'], r:0, f:'En enhetslast kan løftes i ett løft.' },
        { q:'Hva er den vanligste lastbæreren?', a:['Europallen','Handlenetten','Sekketralla','Lastebilen'], r:0, f:'Europallen er standard i hele Europa.' },
        { q:'Hva må du ha før du kjører truck?', a:['Dokumentert opplæring i den trucktypen','Bare førerkort for bil','Ingenting','Godkjenning fra en kollega'], r:0, f:'Hver type løfteutstyr krever egen opplæring.' },
        { q:'Hva betyr WLL på en løftestropp?', a:['Største tillatte arbeidsbelastning','Vekten av stroppen','Lengden på stroppen','Produksjonsåret'], r:0, f:'Working Load Limit.' },
        { q:'Hvor skal du aldri stå under et kranløft?', a:['Under hengende last','Ved siden av kranføreren','Bak sperringen','I god avstand'], r:0, f:'Faller lasten, er det livsfarlig.' },
        { q:'Hva viser lastdiagrammet på en truck?', a:['Hvor mye trucken tåler i ulike høyder og avstander','Hvor mye strøm batteriet har','Hvem som eier trucken','Fartsgrensen'], r:0, f:'Kapasiteten synker med høyden og lastsenteret.' }
      ]},
      { type:'order', id:'t3-o1', nivaa:2, tittel:'Hente en pall med motvektstruck', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Sjekk at pallen er stabil og ikke for tung for trucken',
        'Kjør inn med gaflene vannrett og godt inn under pallen',
        'Løft pallen litt fra underlaget',
        'Tilt masten bakover',
        'Kjør med lasten lavt og rolig',
        'Ved målet: tilt til vannrett og senk lasten forsiktig'
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Løft i praksis', sp:[
        { q:'Du skal løfte en pall med løse kartonger opp i en reol. Hva gjør du først?', a:['Stabiliserer pallen med strekkfilm','Løfter forsiktig','Løfter fort så kartongene ikke rekker å falle','Ber en kollega holde kartongene'], r:0, f:'Godset må være en stabil enhet før løftet.' },
        { q:'Lasten skal opp i 6 meters høyde. Hva sjekker du på lastdiagrammet?', a:['At trucken tåler vekten i den høyden og med det lastsenteret','At trucken er grønn','At dekkene er rene','Ingenting'], r:0, f:'Kapasiteten blir mindre jo høyere du løfter.' },
        { q:'Hvorfor kjører du med lasten lavt?', a:['Lavt tyngdepunkt gjør trucken mer stabil','Fordi du ser bedre over lasten','Fordi det går fortere','Det er ikke viktig'], r:0, f:'Høy last gjør at trucken lettere velter.' },
        { q:'Under et kranløft vinker to personer med ulike signaler. Hva skal kranføreren gjøre?', a:['Stoppe og avklare hvem som gir signaler','Følge den som vinker mest','Fortsette','Senke lasten fort'], r:0, f:'Det skal være én som signaliserer.' },
        { q:'En løftestropp har ingen merking. Hva gjør du?', a:['Tar den ut av bruk og sier fra','Bruker den til lette løft','Skriver på den selv','Bruker den hvis den ser fin ut'], r:0, f:'Uten merking vet du ikke hva den tåler.' },
        { q:'Hvorfor skal gaflene inn hele veien under pallen?', a:['Så pallen hviler på hele gaffellengden og ikke vipper','For at det skal se proft ut','Fordi det går raskere','Det trengs ikke'], r:0, f:'Korte gaffeltak gir ustabil last og kan skade pallen.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder løftet', sp:[
        { q:'Hvorfor krever hver type løfteutstyr egen opplæring?', a:['Utstyret oppfører seg ulikt, og feil bruk kan gi alvorlige ulykker','Fordi noen tjener penger på kurs','Fordi loven er gammel','Det gjør det ikke'], r:0, f:'Truck, kran og løfteredskap har ulike farer.' },
        { q:'Du ser at pallen du skal løfte, er skadet i en av klossene. Hva er beste valg?', a:['Flytte lasten over på en hel pall før løftet','Løfte forsiktig','Løfte fort','Løfte den skjevt'], r:0, f:'En skadet pall kan knekke i løftet.' },
        { q:'Hvorfor er det farlig å løfte nær grensen i lastdiagrammet med et høyt tyngdepunkt?', a:['Små bevegelser eller bremsing kan få trucken til å tippe forover','Det er ikke farlig','Fordi batteriet går tomt','Fordi lasten blir lettere'], r:0, f:'Høyt og tungt gir liten sikkerhetsmargin.' },
        { q:'Hva sier det om sikkerhetskulturen hvis folk ofte går under hengende last?', a:['At farene er blitt «normale», og at noen må si fra og stoppe det','At alt er i orden','At kranen er god','At de er effektive'], r:0, f:'Farlige vaner må brytes av noen som tør å si fra.' }
      ]},
      { type:'reflect', id:'t3-r1', nivaa:3, tittel:'Sjekk et løfteredskap', q:'Se på en løftestropp, kjetting eller sjakkel (på skolen, i praksis eller på et bilde fra NDLA). Beskriv merkingen og vurder om den kan brukes.', punkter:[
        'Hva står det på merkelappen eller lenken?',
        'Hva er WLL?',
        'Er det tegn til slitasje eller skade?',
        'Når ble den sist kontrollert?',
        'Ville du brukt den? Hvorfor eller hvorfor ikke?'
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Skråplan, tyngdepunkt og manuelle løft',
    figur: FIGUR.t4,
    kort: 'Hvorfor paller med høyt tyngdepunkt velter, hvordan du bruker sekketralle riktig – og hvordan du løfter så ryggen tåler det.',
    bok: 'Læreboka 6.4 (s. 164–168)',
    mal: ['forklare hvorfor en pall med høyt tyngdepunkt velter lettere på et skråplan','bruke sekketralle riktig i plan og på skråplan','løfte og bære gods med god arbeidsteknikk'],
    punkter: [
      'På et skråplan virker tyngdekraften fortsatt rett ned, men en del av kraften drar lasten <b>langs planet</b>. Blir den større enn friksjonen, glir eller ruller lasten.',
      'En pall velter når tyngdekraften fra tyngdepunktet treffer <b>utenfor kanten</b> av pallen. Se tegningen.',
      '<b>Tungt nederst, lett øverst.</b> Stabler du tunge varer øverst, får pallen høyt tyngdepunkt og velter lettere.',
      '<b>Sekketralle:</b> Vipp tralla mot deg til nesten all vekt hviler på hjulene. Da trenger du nesten ingen kraft for å holde og trille den.',
      'Opp et skråplan med sekketralle: Gå <b>baklengs</b> og dra tralla etter deg. Ned: Gå foran og hold igjen.',
      '<b>Manuelle løft:</b> Ha lasten <b>tett inntil kroppen</b>, stå stødig med føttene litt fra hverandre, <b>bøy i knærne</b>, hold ryggen rett og <b>unngå å vri</b> deg. Snu med føttene.',
      'Bransjen setter grenser for hvor tunge kolli som skal håndteres manuelt. Er det tungt eller klumpete: <b>bruk hjelpemiddel eller løft to sammen</b>.'
    ],
    ekstra: KRO,
    ndla: [N.skraa, N.atManuell, N.llTest],
    arbeidsbok: 'Oppgavene om skråplan, tyngdepunkt og sekketralle i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Melkekartongen', tekst:['Ta en melkekartong og vipp den sakte på kanten. Den står – og står – og plutselig faller den.','Det er ingen advarsel. Punktet der den velter, kommer brått.','Slik er det med paller og trucker også. Derfor holder vi god avstand til grensen.'], sporsmal:['Hvor ellers i livet går det fint helt til det plutselig ikke gjør det?','Hvordan kan du bygge inn margin?'], handling:'Gjør melkekartongforsøket: Fest en tråd med et lite lodd i tyngdepunktet og se når loddet passerer kanten.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: stabilitet og løft', kort:[
        ['Stabilitet','Hvor godt noe står uten å velte.'],
        ['Likevektspunkt','Punktet der lasten akkurat kan stå før den velter.'],
        ['Høyt tyngdepunkt','Når tyngden sitter høyt oppe – gir dårligere stabilitet.'],
        ['Glidning','Når lasten sklir fordi friksjonen ikke holder.'],
        ['Belastningsskade','Skade som kommer av tunge eller ensidige løft over tid.'],
        ['Løfteteknikk','Måten du løfter på: nær kroppen, bøyde knær, rett rygg.'],
        ['Ergonomi','Å tilpasse arbeidet til kroppen.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Skråplan og løft', sp:[
        { q:'Når velter en pall?', a:['Når tyngdekraften fra tyngdepunktet treffer utenfor kanten av pallen','Når den er blå','Når den står helt plant','Når den er tom'], r:0, f:'Se tegningen i Kort fortalt.' },
        { q:'Hvor bør de tyngste varene stå på en pall?', a:['Nederst','Øverst','På den ene siden','Det spiller ingen rolle'], r:0, f:'Tungt nederst gir lavt tyngdepunkt.' },
        { q:'Hvordan holder du en sekketralle så den blir lett å trille?', a:['Vipper den mot deg til nesten all vekt er på hjulene','Holder den helt loddrett','Legger den ned','Løfter den opp'], r:0, f:'Da tar hjulene vekten.' },
        { q:'Hvordan går du når du drar en sekketralle opp et skråplan?', a:['Baklengs, og drar tralla etter deg','Forlengs og skyver','Sidelengs','Du løper'], r:0, f:'Det gir minst belastning på kroppen.' },
        { q:'Hvor skal lasten være når du løfter for hånd?', a:['Tett inntil kroppen','Så langt ut som mulig','Over hodet','Bak ryggen'], r:0, f:'Lang arm gir stor belastning på ryggen.' },
        { q:'Hva skal du unngå når du løfter?', a:['Å vri på overkroppen','Å bøye knærne','Å stå stødig','Å holde ryggen rett'], r:0, f:'Snu med føttene i stedet.' }
      ]},
      { type:'tf', id:'t4-tf', nivaa:2, tittel:'Sant eller usant: skråplan og løft', ps:[
        ['Et høyt tyngdepunkt gjør en pall mer stabil.', false, 'Lavt tyngdepunkt gir best stabilitet.'],
        ['Jo brattere skråplanet er, desto mer kraft trenger du for å holde igjen en tung tralle.', true, 'En større del av tyngdekraften drar langs planet.'],
        ['Det er lurt å løfte med strake bein og bøyd rygg.', false, 'Bøy i knærne og hold ryggen rett.'],
        ['To personer bør løfte sammen når kolliet er tungt eller klumpete og det ikke finnes hjelpemiddel.', true, 'Eller bruk tralle, løftebord eller truck.'],
        ['Hjul har stor friksjon mot underlaget.', false, 'Hjul ruller lett. Derfor må du bremse i nedoverbakke.'],
        ['Når du snur deg med et tungt kolli, skal du snu med føttene.', true, 'Ikke vri ryggen.']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'I praksis', sp:[
        { q:'Du plukker en ordre og har bare plass til en tung kartong øverst på pallen. Hva gjør du?', a:['Bygger om pallen så det tunge kommer nederst','Setter den øverst og filmer godt','Lar den ligge løst','Setter den på hjørnet'], r:0, f:'Tunge varer øverst gir høyt tyngdepunkt.' },
        { q:'Du skal ned en lastelem med en full sekketralle. Hva gjør du?', a:['Går foran tralla og holder igjen','Slipper tralla ned først','Løper ned','Går baklengs og skyver'], r:0, f:'Du må bremse tralla ned planet.' },
        { q:'En kartong på 25 kilo står på golvet. Hvordan løfter du?', a:['Står nær, bøyer i knærne, holder ryggen rett og løfter med beina','Bøyer ryggen og løfter med armene','Rykker den opp fort','Løfter med strake bein'], r:0, f:'Beina er sterkere enn ryggen.' },
        { q:'Det er glatt på lastelemmen, og du skal trille en pall ned. Hva er riktig?', a:['Bruke motordrevet tralle eller vente til lemmen er ryddet og strødd','Ta fart','Gå sidelengs','Dra pallen uten tralle'], r:0, f:'Glatt underlag og skråplan er en farlig kombinasjon.' },
        { q:'Du kjenner at ryggen blir sliten etter mange løft. Hva bør du gjøre?', a:['Ta en pause, bytte oppgave og si fra hvis løftene er for tunge','Fortsette til du er ferdig','Løfte fortere','Ta smertestillende og fortsette'], r:0, f:'Belastningsskader bygger seg opp over tid.' },
        { q:'Hvorfor skal kolliet være tett inntil kroppen?', a:['Jo lenger ut lasten er, desto større belastning blir det på ryggen','Så du ser bedre','Fordi det er pent','Det trengs ikke'], r:0, f:'Avstanden fra kroppen øker belastningen mye.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder stabiliteten', sp:[
        { q:'To like tunge paller står på samme skråplan. Den ene er lav og bred, den andre høy og smal. Hvilken velter først?', a:['Den høye og smale','Den lave og brede','Begge samtidig','Ingen'], r:0, f:'Høyt tyngdepunkt og smal base gir minst margin.' },
        { q:'Hvorfor er det ikke nok å bare «være sterk» for å unngå ryggskader?', a:['Skader kommer også av dårlig teknikk, vridning og mange gjentatte løft over tid','Fordi sterke folk aldri løfter','Det er nok','Fordi ryggen ikke har muskler'], r:0, f:'Teknikk og hjelpemidler betyr mest.' },
        { q:'Hvorfor velter en pall «plutselig» på et skråplan?', a:['Fordi den står stabilt helt til kraften passerer kanten – så går det fort','Fordi pallen blir tyngre','Fordi friksjonen øker','Det skjer aldri plutselig'], r:0, f:'Likevektspunktet gir ingen advarsel.' },
        { q:'Hva er det beste tiltaket mot belastningsskader på et lager?', a:['Gode hjelpemidler, riktig arbeidshøyde og variasjon i arbeidet','Å ansette sterke folk','Å løfte fortere','Å ha lengre arbeidsdager'], r:0, f:'Tilpass arbeidet til kroppen.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:2, tittel:'Løfteteknikk i par', q:'Jobb i par med en tom eller lett kartong. Den ene løfter, den andre observerer og gir tilbakemelding. Bytt roller.', punkter:[
        'Sto løfteren stødig?',
        'Var lasten tett inntil kroppen?',
        'Bøyde løfteren i knærne og holdt ryggen rett?',
        'Ble det vridning i ryggen?',
        'Hva vil dere gjøre annerledes neste gang?'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Stabile paller og skadefritt gods',
    kort: 'Strekkfilm, tyverisikring, stablestyrke, kantbeskyttere, blokkering i lasterom – og å følge transportmerkingen.',
    bok: 'Læreboka 6.5, 6.7 og 6.8 (s. 168–172)',
    mal: ['surre en pall med strekkfilm så den blir stabil','vurdere stablestyrke og bruke kantbeskyttere og blokkering','håndtere kolli i tråd med transportmerkingen'],
    punkter: [
      '<b>Strekkfilm</b> holder kolliene på pallen og samlet. Den gjør det også vanskeligere å stjele fra pallen.',
      'Manuell filming: Start med en <b>festerunde rundt en hjørnekloss</b>, surr én runde rundt hele pallen nederst, og surr deretter <b>skrått oppover med god overlapp</b>.',
      'Ingen kolli skal stikke <b>utenfor pallens mål</b>. Da får du ikke utnyttet golvet i bil og konteiner.',
      '<b>Stablestyrke:</b> Det som står nederst, må tåle vekten av det over. Svak emballasje trenger ekstra beskyttelse, for eksempel kartong rundt.',
      '<b>Kantbeskyttere</b> beskytter ømfintlige produkter mot støt og hindrer at stropper skjærer inn.',
      '<b>Blokkering:</b> Gods som står tett mot hverandre og mot veggene, kan ikke forskyve seg. Fyll tomrom før kjøring.',
      '<b>Transportmerking</b> forteller hvordan kolliet skal håndteres: denne siden opp, ømfintlig, holdes tørt, ikke stable, tyngdepunkt, løftepunkt og hvor hardt kolliet kan klemmes.'
    ],
    ndla: [N.skade, N.merking, N.typer],
    arbeidsbok: 'Oppgavene om strekkfilm, skade på gods og transportmerking i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Pallen bærer navnet ditt', tekst:['Når en pall kommer fram skadet, spør ingen om hvem som var stresset den dagen.','De spør hvem som pakket den.','Godt arbeid synes ikke alltid – men dårlig arbeid synes alltid.'], sporsmal:['Hva betyr det for deg å gjøre en jobb du er stolt av?','Hvordan kan du sjekke ditt eget arbeid?'], handling:'Se på en ferdig pall og vurder: Ville du vært fornøyd om du var kunden?' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: stabile paller', kort:[
        ['Strekkfilm','Tynn plastfilm som strekkes rundt pallen og holder kolliene samlet.'],
        ['Krympefilm','Plastfilm som krymper rundt lasten når den varmes.'],
        ['Festerunde','Første runde rundt en hjørnekloss for å feste filmen.'],
        ['Overlapp','At hver runde dekker en del av forrige runde.'],
        ['Stablestyrke','Hvor mye vekt emballasjen tåler oppå seg.'],
        ['Kantbeskytter','Hjørnelist som beskytter kanter mot støt og stropper.'],
        ['Blokkering','Å sikre gods ved at det står tett mot hverandre eller veggene.'],
        ['Transportmerking','Symboler på kolliet som forteller hvordan det skal håndteres.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Stabile paller', sp:[
        { q:'Hvor starter du når du filmer en pall manuelt?', a:['Med en festerunde rundt en hjørnekloss','Øverst på pallen','Midt på en kartong','Hvor som helst'], r:0, f:'Da sitter filmen fast i pallen.' },
        { q:'Hvorfor skal det være overlapp mellom rundene?', a:['Så filmen holder godt og ikke har svake punkter','For å bruke opp filmen','For at det skal se pent ut','Det trengs ikke'], r:0, f:'Overlapp gir styrke.' },
        { q:'Hva gjør strekkfilmen i tillegg til å holde lasten samlet?', a:['Gjør det vanskeligere å stjele fra pallen','Gjør pallen lettere','Holder varene kalde','Gir pallen farge'], r:0, f:'Strekkfilm virker også som tyverisikring.' },
        { q:'Hva betyr stablestyrke?', a:['Hvor mye vekt emballasjen tåler oppå seg','Hvor høy pallen er','Hvor sterk du er','Hvor mange paller som får plass'], r:0, f:'Det nederste må tåle det som står over.' },
        { q:'Hva brukes kantbeskyttere til?', a:['Å beskytte kanter mot støt og hindre at stropper skjærer inn','Å pynte pallen','Å gjøre pallen lettere','Å telle kolli'], r:0, f:'Spesielt viktig for møbler og ømfintlig gods.' },
        { q:'Hva betyr symbolet med to piler som peker opp?', a:['Denne siden opp','Kan stables høyt','Tungt gods','Holdes kaldt'], r:0, f:'Kolliet skal stå med pilene opp.' }
      ]},
      { type:'sort', id:'t5-s1', nivaa:2, tittel:'Riktig eller feil pakking?', instr:'Sorter tiltakene.', kat:['Riktig','Feil'], items:[
        ['Tunge kartonger nederst, lette øverst',0,'Gir lavt tyngdepunkt.'],
        ['Film med god overlapp skrått oppover',0,'Gir en stabil enhet.'],
        ['Kantbeskyttere på møbler før stropping',0,'Hindrer skader.'],
        ['Fylle tomrom i konteineren før kjøring',0,'Blokkering hindrer forskyvning.'],
        ['La en kartong stikke 10 cm utenfor pallen',1,'Gir dårlig plassutnyttelse og skader.'],
        ['Stable tunge kartonger oppå potetgull',1,'Svak emballasje tåler ikke vekten.'],
        ['Legge et kolli merket «denne siden opp» på siden',1,'Følg transportmerkingen.'],
        ['Én runde film rundt toppen og ferdig',1,'Pallen blir ikke stabil.']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Pakking i praksis', sp:[
        { q:'Du skal laste en pall med esker potetgull og en pall med vaskemaskiner. Hvilken kan stables oppå den andre?', a:['Ingen av dem oppå potetgullet – vaskemaskiner tåler mer stabling enn potetgull','Vaskemaskinene oppå potetgullet','Det spiller ingen rolle','Begge kan stables hvor som helst'], r:0, f:'Potetgull har svært svak stablestyrke.' },
        { q:'En kartong er merket med et glass-symbol. Hva gjør du?', a:['Håndterer den forsiktig, setter den ikke nederst og unngår støt','Kaster den forsiktig','Stabler den nederst','Ignorerer symbolet'], r:0, f:'Glasset betyr ømfintlig gods.' },
        { q:'Det er et tomrom på en meter bak i en konteiner. Hva gjør du?', a:['Fyller det med luftpute, sperrebom eller annet blokkeringsutstyr','Lar det være','Legger løse kartonger der','Kjører forsiktig'], r:0, f:'Tomrom gjør at lasten kan forskyve seg.' },
        { q:'Et kolli har et merke som viser hvor hardt det kan klemmes. Når er det viktig?', a:['Når du bruker klemmeaggregat på trucken','Når du bærer det','Når det regner','Aldri'], r:0, f:'For hard klemming kan knuse innholdet.' },
        { q:'En kunde klager over at pallene kommer fram med skjeve stabler. Hva er sannsynlig årsak?', a:['For lite film, dårlig overlapp eller feil stabling','For mye film','For lite strøm i trucken','Feil farge på pallen'], r:0, f:'Sjekk filmingen og stablingen.' },
        { q:'Hvorfor er emballasjen på butikkvarer ekstra viktig å beskytte?', a:['Den brukes til å selge varen i butikken','Den er dyr å kaste','Den veier mye','Den er ikke viktig'], r:0, f:'Skadet emballasje kan gjøre varen usalgbar.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder pakkingen', sp:[
        { q:'Hvorfor er en godt pakket enhetslast både sikkerhet og økonomi?', a:['Mindre skade på gods og folk, og raskere lasting og lossing','Bare økonomi','Bare sikkerhet','Ingen av delene'], r:0, f:'Mange kolli i ett løft er effektivt – og trygt når det er stabilt.' },
        { q:'Når er det riktig å bruke mer emballasje, selv om det koster?', a:['Når skaderisikoen ellers er stor, fordi skadet gods koster mer','Alltid','Aldri','Bare om sommeren'], r:0, f:'Vurder kostnaden mot risikoen.' },
        { q:'Hvordan henger blokkering og lastsikring sammen?', a:['Blokkering hindrer forskyvning, men må ofte kombineres med surring','Blokkering erstatter alltid surring','De har ingenting med hverandre å gjøre','Surring er alltid unødvendig'], r:0, f:'Veggene tåler bare begrensede krefter.' },
        { q:'Hvorfor er transportmerkingen viktig også for deg som ikke vet hva som er i kolliet?', a:['Den forteller hvordan du skal håndtere det, selv uten å kjenne innholdet','Den er bare reklame','Den er bare for tollen','Den er ikke viktig'], r:0, f:'Symbolene er et felles språk i logistikk.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Film en pall – og vurder den', q:'Film en pall (på skolen eller i praksis), eller studer et bilde av en pall. Vurder resultatet.', punkter:[
        'Startet du med festerunde rundt en hjørnekloss?',
        'Var det god overlapp hele veien?',
        'Står noe utenfor pallens mål?',
        'Er tunge kolli nederst?',
        'Ville pallen tålt en bråbrems? Begrunn.'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Kontroll og vedlikehold av laste- og løfteutstyr',
    kort: 'Kontroll før bruk, sakkyndig kontroll, forebyggende vedlikehold og å melde fra om feil.',
    bok: 'Læreboka 6.6 (s. 169)',
    mal: ['gjennomføre kontroll av laste- og løfteutstyr før bruk','forklare forskjellen på brukerkontroll og sakkyndig kontroll','melde fra om feil og ta skadet utstyr ut av bruk'],
    punkter: [
      '<b>Forebyggende vedlikehold</b> betyr å holde utstyret i orden før det blir feil. Det er billigere og tryggere enn å reparere etter en ulykke.',
      '<b>Hydraulisk og pneumatisk utstyr</b> må ha tette pakninger. Se etter oljelekkasjer og at utstyret holder lasten oppe.',
      '<b>Kjeder, vaiere, stropper og aksler</b> kan få tretthetsbrudd over tid eller brudd ved overbelastning. Se etter slitasje, kutt, rust og deformasjoner.',
      '<b>Elektrisk utstyr</b> må lades jevnlig. Lad på anvist sted med god lufting.',
      '<b>Brukerkontroll:</b> Du sjekker utstyret <b>før hver bruk</b>, etter sjekkliste eller instruksjonsboka.',
      '<b>Sakkyndig kontroll:</b> Løfteinnretninger og løfteredskap skal kontrolleres av en sakkyndig virksomhet <b>minst hver 12. måned</b>. Kontrollen dokumenteres, ofte med <b>fargemerking</b> for året.',
      'Finner du feil: <b>Ta utstyret ut av bruk, merk det og meld fra.</b> Arbeidsgiveren har ansvaret for vedlikeholdet, du har ansvaret for å si fra.'
    ],
    ekstra: LOFT,
    ndla: [N.vedlLL, N.riktig, N.merkKtr, N.loftTest],
    arbeidsbok: 'Oppgavene om vedlikehold og kontroll i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Den som sier fra', tekst:['En jekketralle lekker litt olje. Alle har sett det. Ingen har sagt noe.','En dag synker gaflene midt i lossingen, og en fot havner under pallen.','Å si fra om en feil er ikke å sladre. Det er å passe på kollegaene dine.'], sporsmal:['Hvorfor tror du folk lar være å melde fra om feil?','Hva kan gjøre det lettere å si fra?'], handling:'Finn ut hvordan du melder avvik på skolen eller i praksisbedriften.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: kontroll og vedlikehold', kort:[
        ['Forebyggende vedlikehold','Vedlikehold som gjøres før feil oppstår.'],
        ['Brukerkontroll','Kontrollen du gjør før du bruker utstyret.'],
        ['Sakkyndig kontroll','Kontroll utført av en godkjent virksomhet, minst hver 12. måned for løfteutstyr.'],
        ['Tretthetsbrudd','Brudd som kommer etter mange belastninger over tid.'],
        ['Pakning','Tetning som hindrer at olje eller luft lekker ut.'],
        ['Kassere','Ta utstyr permanent ut av bruk.'],
        ['Avvik','Noe som ikke er som det skal være, og som skal meldes.'],
        ['Fargemerking','Fargekode som viser hvilket år utstyret er kontrollert.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Kontroll og vedlikehold', sp:[
        { q:'Hva er forebyggende vedlikehold?', a:['Vedlikehold før feil oppstår','Reparasjon etter en ulykke','Å kjøpe nytt utstyr','Å vaske utstyret en gang i året'], r:0, f:'Forebygging er tryggere og billigere.' },
        { q:'Når skal du kontrollere løfteutstyr selv?', a:['Før hver bruk','En gang i året','Aldri','Bare når det er nytt'], r:0, f:'Brukerkontroll før bruk.' },
        { q:'Hvor ofte skal løfteredskap ha sakkyndig kontroll?', a:['Minst hver 12. måned','Hvert femte år','Hver uke','Aldri'], r:0, f:'Forskrift om utførelse av arbeid krever minst årlig kontroll.' },
        { q:'Hva ser du etter på hydraulisk utstyr?', a:['Oljelekkasjer og at utstyret holder lasten oppe','Farge og merke','Om det er pent','Om det lager lyd'], r:0, f:'Lekkasje betyr at pakningene kan være dårlige.' },
        { q:'Hva gjør du hvis du finner en skadet stropp?', a:['Tar den ut av bruk, merker den og melder fra','Bruker den til lette løft','Legger den tilbake','Reparerer den med teip'], r:0, f:'Skadet utstyr skal ikke brukes.' },
        { q:'Hvem har hovedansvaret for at utstyret blir vedlikeholdt?', a:['Arbeidsgiveren','Kunden','Leverandøren av godset','Ingen'], r:0, f:'Arbeidstakeren har plikt til å melde fra om feil.' }
      ]},
      { type:'sort', id:'t6-s1', nivaa:2, tittel:'Bruk eller ta ut av bruk?', instr:'Sorter funnene.', kat:['Kan brukes','Ta ut av bruk'], items:[
        ['Jekketralle med rette gafler og ingen lekkasje',0,'Ser i orden ut.'],
        ['Løftestropp med tydelig merking og gyldig kontrollfarge',0,'Kan brukes etter brukerkontroll.'],
        ['Sjakkel med riktig WLL og uten skader',0,'Kan brukes.'],
        ['Stropp med kutt i kanten',1,'Kutt svekker stroppen.'],
        ['Kjetting med en strukket lenke',1,'Forlengelse betyr overbelastning.'],
        ['Jekketralle der gaflene synker sakte med last',1,'Hydraulikken lekker.'],
        ['Stropp uten merkelapp',1,'Du vet ikke hva den tåler.'],
        ['Kroken på kjettingen mangler sikkerhetslås',1,'Lasten kan hekte seg av.']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Kontroll i praksis', sp:[
        { q:'Du ser oljeflekker under jekketralla etter helgen. Hva gjør du?', a:['Tar den ut av bruk og melder fra','Tørker opp og bruker den','Bruker den til lette paller','Venter og ser'], r:0, f:'Lekkasje kan bety at den ikke holder lasten.' },
        { q:'Kontrollfargen på en kjetting er fra for to år siden. Hva betyr det?', a:['Den har ikke gyldig sakkyndig kontroll og skal ikke brukes','Den er ekstra god','Den kan brukes til lette løft','Det betyr ingenting'], r:0, f:'Kontrollen skal være minst hver 12. måned.' },
        { q:'Det er mye å gjøre, og sjefen sier at dere ikke har tid til kontroll før bruk. Hva sier du?', a:['At kontrollen tar kort tid og er påbudt, og at du vil gjøre den','At det er greit','At du hopper over den neste gang også','Ingenting'], r:0, f:'Kontrollen er en del av jobben.' },
        { q:'Batteriet på el-jekketralla er nesten tomt midt på dagen. Hva bør endres?', a:['Rutinene for lading, så den lades fullt på anvist sted','Ingenting','Kjøre til den stopper','Lade den i et lukket skap'], r:0, f:'Lading er en del av vedlikeholdet.' },
        { q:'Du finner en sjakkel der bolten er bøyd. Hva gjør du?', a:['Tar den ut av bruk og leverer den til kassering','Retter den med hammer','Bruker den hvis lasten er lett','Legger den tilbake i kassen'], r:0, f:'Deformert løfteredskap skal kasseres.' },
        { q:'Hvorfor er det lurt å merke skadet utstyr tydelig?', a:['Så ingen andre tar det i bruk ved en feil','Så det ser pent ut','For å vise at du har jobbet','Det er ikke lurt'], r:0, f:'Merking stopper farlig bruk.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder vedlikeholdet', sp:[
        { q:'Hvorfor er tretthetsbrudd ekstra farlige?', a:['De kommer etter mange belastninger og kan skje uten tydelig forvarsel','Fordi de alltid synes godt','Fordi de bare skjer på nytt utstyr','De er ikke farlige'], r:0, f:'Derfor er jevnlig kontroll viktig.' },
        { q:'Hva er forskjellen på brukerkontroll og sakkyndig kontroll?', a:['Brukerkontroll gjør du før hver bruk; sakkyndig kontroll er en grundig årlig kontroll av godkjent virksomhet','Det er det samme','Sakkyndig kontroll gjør du selv hver dag','Brukerkontroll er bare for nytt utstyr'], r:0, f:'Begge trengs.' },
        { q:'Et lager har mange små uhell med jekketraller. Hva er det beste tiltaket?', a:['Faste rutiner for kontroll, vedlikehold og avviksmelding','Kjøpe flere traller','Skylde på de ansatte','Slutte å bruke traller'], r:0, f:'Systematisk arbeid fjerner årsakene.' },
        { q:'Hvorfor er det viktig å melde fra om feil, selv om du har reparert det selv?', a:['Så bedriften kan se mønstre og hindre at det skjer igjen','Det er ikke viktig','For å få skryt','For å slippe ansvar'], r:0, f:'Avviksmeldinger gir læring.' }
      ]},
      { type:'case', id:'t6-case', nivaa:3, tittel:'Case: Mandagsmorgen på terminalen', intro:'Det er mandag morgen på terminalen til Ryfylke Nærfrakt. Tre biler venter på lasting, og en av de to el-jekketrallene står med lite strøm. På den andre ser du en liten oljeflekk under gaflene.', steg:[
        { q:'Hva gjør du med tralla som lekker?', valg:[
          { t:'Tar den ut av bruk, merker den og melder avvik', ok:true, f:'Lekkasje kan bety at gaflene synker med last.' },
          { t:'Bruker den forsiktig med lette paller', ok:false, f:'Du vet ikke hvor mye den tåler.' },
          { t:'Tørker opp flekken og sier ingenting', ok:false, f:'Neste person vet ikke om feilen.' }
        ]},
        { q:'Hvordan løser dere lastingen med bare én tralle med lite strøm?', valg:[
          { t:'Prioriterer de viktigste bilene, setter i gang lading i pauser og sier fra til leder', ok:true, f:'Da holder dere det trygt og gir leder mulighet til å hente erstatning.' },
          { t:'Bærer pallene med håndmakt', ok:false, f:'Stor risiko for belastningsskader.' },
          { t:'Låner en truck uten å ha opplæring på den', ok:false, f:'Du skal bare bruke utstyr du har opplæring i.' }
        ]},
        { q:'Hva bør bedriften endre etter denne morgenen?', valg:[
          { t:'Faste rutiner for lading og kontroll ved arbeidsslutt fredag', ok:true, f:'Forebyggende vedlikehold hindrer stress mandag morgen.' },
          { t:'Ingenting – det gikk jo bra', ok:false, f:'Uhell som nesten skjer, er en mulighet til å lære.' },
          { t:'Kjøpe flere traller og ikke gjøre noe mer', ok:false, f:'Uten rutiner blir problemet med de nye også.' }
        ]}
      ]}
    ]
  }
  ]
});
})();
