/* =====================================================================
   KAPITTELDATA – Kap 8 Sikring av skadested og førstehjelp
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Transport, logistikk og løfteoperasjoner (Vg2),
   NDLA-emnet «Førstehjelp og skadestedsledelse» (CC BY-SA / CC BY-ND – lenket til, ikke kopiert),
   Norsk Resuscitasjonsråd (NRR) sine retningslinjer for grunnleggende HLR til voksne (2021), helsenorge.no
   og vegtrafikkloven § 12. Ingenting er kopiert fra bøkene.
   Faglige presiseringer i forhold til læreboka (som bygger på 2015-retningslinjene):
   - Lekfolk skal ikke bruke tid på å kjenne etter puls. Start HLR når personen er bevisstløs
     og ikke puster normalt (NRR 2021).
   - Trykkdybde 5–6 cm og takt 100–120 i minuttet (NRR 2021).
   - Boka beskriver et improvisert turniké som løsnes med jevne mellomrom. Det lærer vi ikke bort:
     Elevene lærer direkte trykk og trykkbandasje (som NDLA), og at et turniké som er lagt på,
     ikke skal løsnes av førstehjelperen.
   - Ved sjokk legges personen flatt og holdes varm. Ikke gi drikke.
   - Ring 113 ved epilepsianfall som varer lenger enn 5 minutter (helsenorge.no).
   - Retningslinjene oppdateres. NRR har nye retningslinjer for barn på høring (2026).
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
const NDLA_E = 'https://ndla.no/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/forstehjelp-og-skadestedsledelse/8ca1c7a041';
const N = {
  skadested:  ['Skadested', NDLA_R + 'skadested/1e44d5f9b5', 'Fagstoff · film'],
  sikring:    ['Sikring og varsling', NDLA_R + 'sikring-og-varsling/e19661379f', 'Fagstoff · film'],
  sikrOppg:   ['Sikrings- og varslingstiltak', NDLA_R + 'sikrings--og-varslingstiltak/fab7ff2aca', 'Oppgave'],
  forste:     ['Den første undersøkelsen', NDLA_R + 'den-forste-undersokelsen/db2333e03d', 'Fagstoff · film'],
  blas:       ['Huskeregel for den første undersøkelsen', NDLA_R + 'huskeregel-for-den-forste-undersokelsen/e76c30383a', 'Oppgave'],
  sideleie:   ['Sideleie', NDLA_R + 'sideleie/f01704b5d6', 'Fagstoff · film'],
  hlr:        ['Hjerte- og lungeredning, HLR', NDLA_R + 'hjerte--og-lungeredning-hlr/a9b1944427', 'Fagstoff · film'],
  hlrTren:    ['Trening på hjerte- og lungeredning', NDLA_R + 'trening-pa-hjerte--og-lungeredning-hlr/277df04c79', 'Oppgave'],
  blodning:   ['Alvorlig blødning', NDLA_R + 'alvorlig-blodning/025e9f7674', 'Fagstoff · film'],
  stansBlod:  ['Stans av blødninger', NDLA_R + 'stans-av-blodninger/39dd67c2df', 'Oppgave'],
  forbrenn:   ['Forbrenninger', NDLA_R + 'forbrenninger/132fa7b55d', 'Fagstoff · film'],
  brudd:      ['Brudd', NDLA_R + 'brudd/e0f57d923f', 'Fagstoff · film'],
  hode:       ['Hodeskade', NDLA_R + 'hodeskade/b021fa7354', 'Fagstoff · film'],
  forgift:    ['Forgiftninger', NDLA_R + 'forgiftninger/75968e12df', 'Fagstoff · film'],
  emosjon:    ['Emosjonell førstehjelp', NDLA_R + 'emosjonell-forstehjelp/eb45d5569a', 'Fagstoff · film'],
  slag:       ['Mistanke om hjerneslag', NDLA_R + 'mistanke-om-hjerneslag/a1aa04e29b', 'Fagstoff · film'],
  bryst:      ['Brystsmerter', NDLA_R + 'brystsmerter/9a91563fb5', 'Fagstoff · film'],
  test:       ['Førstehjelp – hva har du lært?', NDLA_R + 'forstehjelp---hva-har-du-lart/324ba6f853', 'Oppgave'],
  nrr:        ['Norsk Resuscitasjonsråd (NRR)', 'https://nrr.org/', 'Kilde'],
  hjertestarter:['Hjertestarterregisteret', 'https://hjertestarterregister.113.no/', 'Kilde'],
  kropp:      ['Kroppsøving på TLLfluenseren', '/fellesfag/kroppsoving/', 'Fellesfag']
};

/* ---------- Viktig melding som vises i HLR-temaet ---------- */
const OVING = `<div class="panel" style="border-left:5px solid #c0392b"><b>Øv med instruktør.</b> Her lærer du teorien. HLR og sideleie må øves praktisk på dukke sammen med en instruktør – og repeteres jevnlig. Retningslinjene på denne siden følger Norsk Resuscitasjonsråd (NRR). Ved en ekte nødsituasjon: ring 113 og følg rådene du får.</div>`;
const KRO = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Kroppsøving.</b> God kondisjon og styrke gjør det lettere å holde på med HLR til hjelpen kommer – det er tungt arbeid. <a href="/fellesfag/kroppsoving/">Gå til Kroppsøving →</a></div>`;

/* ---------- Forklaringstegninger – egne SVG-er ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const boks = (x, y, w, h, fill, stroke, tekst, fs = 14, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;
const pilDef = `<defs><marker id="pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${F.ink}"/></marker></defs>`;
const pil = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${F.ink}" stroke-width="2.5" marker-end="url(#pil)"/>`;

const FIGUR = {
  t1: { tekst: 'Varseltrekanten settes ut i god avstand før ulykkesstedet – om mulig minst 150 meter – slik at andre rekker å stoppe. Ta på refleksvesten før du går ut av bilen.',
    svg: `<svg viewBox="0 0 600 200" ${S} role="img" aria-label="Veg med varseltrekant 150 meter før en bil med nødblink og et ulykkessted"><rect width="600" height="200" fill="#fff"/>${pilDef}
      <rect x="20" y="90" width="560" height="60" fill="#e9ecef"/><path d="M20 120H580" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/>
      <path d="M90 118l18-30l18 30z" fill="${F.rodL}" stroke="${F.rod}" stroke-width="3"/>
      <text x="108" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="${F.ink}">Varseltrekant</text>
      ${boks(400, 96, 80, 34, F.gulL, F.gul, 'Din bil', 13)}
      ${boks(495, 96, 80, 34, F.rodL, F.rod, 'Ulykke', 13)}
      <path d="M108 170H400" stroke="${F.ink}" stroke-width="2"/><path d="M108 162v16M400 162v16" stroke="${F.ink}" stroke-width="2"/>
      <text x="254" y="190" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">om mulig minst 150 m</text>
      ${pil(560, 60, 240, 60)}<text x="400" y="50" text-anchor="middle" font-size="12" fill="${F.gra}">trafikken kommer herfra</text></svg>` },
  t3: { tekst: 'BLÅS er huskeregelen for den første undersøkelsen. Er personen bevisstløs og puster normalt: sideleie. Puster personen ikke normalt: start HLR.',
    svg: `<svg viewBox="0 0 600 250" ${S} role="img" aria-label="Flytskjema: Bevissthet, luftveier, åndedrett og sirkulasjon, med valg mellom sideleie og HLR"><rect width="600" height="250" fill="#fff"/>${pilDef}
      ${boks(20, 20, 125, 50, F.blaL, F.bla, 'B – Bevissthet', 13)}
      ${boks(165, 20, 125, 50, F.blaL, F.bla, 'L – Luftveier', 13)}
      ${boks(310, 20, 125, 50, F.blaL, F.bla, 'Å – Åndedrett', 13)}
      ${boks(455, 20, 125, 50, F.blaL, F.bla, 'S – Sirkulasjon', 13)}
      ${pil(145, 45, 163, 45)}${pil(290, 45, 308, 45)}${pil(435, 45, 453, 45)}
      ${pil(372, 70, 220, 140)}${pil(372, 70, 480, 140)}
      <text x="250" y="110" text-anchor="middle" font-size="12" fill="${F.ink}">puster normalt</text>
      <text x="480" y="110" text-anchor="middle" font-size="12" fill="${F.ink}">puster ikke normalt</text>
      ${boks(130, 145, 180, 50, F.gronnL, F.gronn, 'Sideleie + 113', 14, 800)}
      ${boks(400, 145, 180, 50, F.rodL, F.rod, 'Ring 113 + HLR', 14, 800)}
      <text x="300" y="232" text-anchor="middle" font-size="12" fill="${F.gra}">Ikke bruk tid på å kjenne etter puls hvis du ikke er trent i det.</text></svg>` }
};

TLL.registrer({
  id: 'kap8',
  fag: 'Transport, logistikk og løfteoperasjoner',
  nr: 8,
  tittel: 'Sikring av skadested og førstehjelp',
  kortTittel: 'Førstehjelp',
  oppsett: 'fokus',
  ingress: 'Hva du gjør når du kommer først til en ulykke: sikre stedet, varsle, lede til hjelpen kommer – og gi livreddende førstehjelp med BLÅS, sideleie, HLR, hjertestarter og stans av blødninger. Til slutt lærer du å kjenne igjen akutt sykdom.',
  kompetansemal: { kode: 'TOL02-01 · KV427', tekst: 'sikre skadested og utføre livreddende førstehjelp' },
  visKapittelkilder: true,
  filmLenker: [
    { type: 'Fagfilm · NDLA', tittel: 'Hjerte- og lungeredning (ca. 3 minutter)', url: N.hlr[1] },
    { type: 'Fagfilm · NDLA', tittel: 'Sikring og varsling (ca. 1 minutt)', url: N.sikring[1] }
  ],
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Lysark, avatarvideo og spill kommer.
     Øvelsesbank: «Kommer» – praktiske førstehjelpsøvelser med instruktør kan legges inn senere. */
  fastePoster: { spill: '/spill/kjapt/?k=kap8',},
  exitTicket: [
    'Du kommer først til en trafikkulykke. Hva gjør du de tre første minuttene? Nevn stegene i rekkefølge.',
    'En person er bevisstløs og puster ikke normalt. Forklar hvordan du gjør HLR.',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    presentasjon: '',
    laerebok: 'Læreboka, kapittel 8 (s. 201–214)',
    arbeidsbok: 'Arbeidsboka, kapittel 8 (oppgave 8.1 og utover)',
    ndlaEmne: NDLA_E,
    ndlaEmneNavn: 'Emnet «Førstehjelp og skadestedsledelse» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Hjelpeplikt og sikring av skadested',
    figur: FIGUR.t1,
    kort: 'Plikten til å stoppe og hjelpe, egen sikkerhet først, varseltrekant og refleksvest – og sikring ved ulykker på lager og terminal.',
    bok: 'Læreboka 8.1 og 8.2 (s. 202–203)',
    mal: ['forklare hvem som har plikt til å stoppe og hjelpe ved en trafikkulykke','sikre et skadested med refleksvest, nødblink og varseltrekant','vurdere farer for deg selv før du går inn på et skadested'],
    punkter: [
      '<b>Vegtrafikkloven § 12</b>: Alle som er innblandet i et trafikkuhell, skal <b>stanse og hjelpe</b> skadde personer og dyr. Plikten gjelder også andre i nærheten når det trengs.',
      '<b>Egen sikkerhet først.</b> Blir du selv skadet, kan du ikke hjelpe. Se etter trafikk, brann, lekkasjer, strøm og farlig gods før du går inn.',
      'Sett på <b>nødblinken</b> og ta på <b>refleksvesten</b> før du går ut av bilen.',
      'Sett ut <b>varseltrekanten</b> i god avstand – <b>om mulig minst 150 meter</b> før ulykkesstedet, og før en kurve eller bakketopp hvis vegen er uoversiktlig.',
      'Alle biler skal ha <b>varseltrekant</b> og <b>refleksvest</b>. Vit hvor de ligger – også i firmabilen.',
      'Ved ulykker med <b>farlig gods</b>: Hold avstand, vær på vindsiden, og les av farenummer og UN-nummer på de oransje skiltene hvis du kan gjøre det trygt.',
      'På <b>lager og terminal</b>: Stopp truck og maskiner, sperr av området, og vit hvor førstehjelpsutstyr, hjertestarter og nødutganger er.',
      'Et <b>førstehjelpskurs</b> er en del av trafikalt grunnkurs. Førstehjelp må øves og repeteres jevnlig.'
    ],
    ndla: [N.skadested, N.sikring, N.sikrOppg],
    arbeidsbok: '8.1–8.8 (flervalg), 8.16, 8.17',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Den som stopper', tekst:['Mange kjører forbi en ulykke og tenker at noen andre sikkert har ringt.','Men alle tenker det samme. Derfor går det noen ganger for lang tid før noen gjør noe.','Den som stopper, er ofte den som redder et liv – selv uten å kunne alt.'], sporsmal:['Hva tror du gjør at folk ikke stopper?','Hva trenger du for å tørre å hjelpe?'], handling:'Finn varseltrekanten og refleksvesten i en bil du kjører eller sitter i ofte.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: sikring', kort:[
        ['Skadested','Stedet der en ulykke, skade eller akutt sykdom har skjedd.'],
        ['Hjelpeplikt','Plikten til å stoppe og hjelpe ved en trafikkulykke (vegtrafikkloven § 12).'],
        ['Sikring','Tiltak som hindrer nye ulykker på skadestedet.'],
        ['Varseltrekant','Trekant som settes ut for å varsle andre trafikanter.'],
        ['Refleksvest','Vest som gjør deg synlig når du er utenfor bilen.'],
        ['Nødblink','Alle blinklysene samtidig, for å varsle fare.'],
        ['Farlig gods','Stoffer som kan skade mennesker, dyr eller miljø ved uhell.'],
        ['Vindsiden','Siden vinden kommer fra. Der er du tryggest ved gasslekkasje.'],
        ['Førstehjelp','Den første hjelpen til en skadet eller syk person før helsepersonell kommer.'],
        ['Trafikalt grunnkurs','Kurs før øvelseskjøring, med blant annet førstehjelp.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Sikring av skadested', sp:[
        { q:'Hvilken lov sier at du skal stanse og hjelpe ved en trafikkulykke?', a:['Vegtrafikkloven','Arbeidsmiljøloven','Ferieloven','Vegfraktloven'], r:0, f:'Vegtrafikkloven § 12 gir hjelpeplikt.' },
        { q:'Hva gjør du først når du kommer til en ulykke?', a:['Tenker på egen sikkerhet og sikrer stedet','Løper rett bort til bilen','Tar bilder','Kjører videre'], r:0, f:'Du kan ikke hjelpe hvis du selv blir skadet.' },
        { q:'Hvor langt unna bør varseltrekanten settes ut?', a:['Om mulig minst 150 meter','5 meter','Rett ved siden av bilen','1 kilometer'], r:0, f:'Andre trafikanter må rekke å stoppe.' },
        { q:'Hva tar du på deg før du går ut av bilen ved en ulykke?', a:['Refleksvest','Solbriller','Hjelm','Ingenting'], r:0, f:'Refleksvesten gjør deg synlig.' },
        { q:'Hva skal alle biler ha med?', a:['Varseltrekant og refleksvest','Brannslukker og stige','Kjettinger hele året','Ekstra hjul og jekk'], r:0, f:'Det er påbudt utstyr.' },
        { q:'Hvem har hjelpeplikt ved en trafikkulykke?', a:['De som er innblandet, og andre i nærheten når det trengs','Bare politiet','Bare den som har skyld','Ingen'], r:0, f:'Plikten gjelder også andre som er i nærheten.' }
      ]},
      { type:'order', id:'t1-o1', nivaa:2, tittel:'Når du kommer først', instr:'Sett stegene i riktig rekkefølge når du kommer først til en trafikkulykke.', steg:[
        'Stopp på et trygt sted og sett på nødblink',
        'Ta på refleksvesten',
        'Se etter farer for deg selv: trafikk, brann, lekkasjer',
        'Sett ut varseltrekanten i god avstand',
        'Ring 113 og si hvor du er og hva som har skjedd',
        'Start førstehjelp der det trengs mest'
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Sikring i praksis', sp:[
        { q:'Ulykken har skjedd rett etter en skarp sving. Hvor setter du varseltrekanten?', a:['Før svingen, så trafikken som kommer, ser den i tide','Rett ved bilen','Etter ulykkesstedet','Du trenger ikke trekant'], r:0, f:'På uoversiktlig veg må trekanten stå før svingen.' },
        { q:'En tankbil med oransje skilt har veltet, og det lukter sterkt. Hva gjør du?', a:['Holder god avstand, stiller deg på vindsiden og ringer 110 og 113','Løper bort for å hjelpe sjåføren uten å tenke','Tenner en sigarett mens du venter','Kjører helt inntil'], r:0, f:'Farlig gods kan skade deg. Varsle og hold avstand.' },
        { q:'En truck har kjørt på en reol på lageret, og varer har falt ned. Hva gjør du først?', a:['Stopper trafikken i området og sjekker at det ikke kan falle ned mer','Rydder varene med en gang','Fortsetter å jobbe','Tar bilder til sosiale medier'], r:0, f:'Sikre stedet før du går inn.' },
        { q:'Hvorfor skal du vite hvor varseltrekanten ligger i firmabilen?', a:['Fordi du må finne den raskt ved en ulykke','Fordi den er dyr','Fordi politiet spør','Det er ikke viktig'], r:0, f:'I en nødsituasjon teller sekundene.' },
        { q:'En ulykke skjer på motorveien i mørket. Hva er viktigst for din sikkerhet?', a:['Refleksvest, nødblink og å holde deg utenfor kjørebanen når du kan','Mørke klær','Å stå midt i vegen','Å gå baklengs'], r:0, f:'Synlighet redder liv.' },
        { q:'Hvem bør du varsle hvis det brenner i en bil?', a:['110 (brann) og 113 (medisinsk) hvis noen er skadet','Bare 112','Ingen','Forsikringsselskapet'], r:0, f:'110 er brann, 112 politi og 113 medisinsk nødhjelp.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder sikringen', sp:[
        { q:'Hvorfor er egen sikkerhet viktigst, selv om noen er alvorlig skadet?', a:['Hvis du blir skadet, blir det én pasient til, og ingen får hjelp av deg','Fordi du er viktigere enn andre','Fordi loven sier at du ikke skal hjelpe','Det er ikke viktigst'], r:0, f:'En skadet hjelper kan ikke hjelpe.' },
        { q:'Hva kan skje hvis varseltrekanten settes for nær ulykkesstedet?', a:['Andre trafikanter rekker ikke å stoppe, og det kan bli en ny ulykke','Ingenting','Politiet kommer raskere','Trekanten blir skadet'], r:0, f:'Avstanden gir andre tid til å bremse.' },
        { q:'Hvorfor er det lurt å repetere førstehjelp jevnlig, selv om du har tatt kurs?', a:['Fordi ferdighetene glemmes, og i en stresset situasjon gjør du det du har øvd mest på','Fordi kurset utløper etter en måned','Fordi det er påbudt hver uke','Det er ikke lurt'], r:0, f:'Øving gir handlingsberedskap.' },
        { q:'Hva er den beste vurderingen ved en ulykke der du er usikker på om det er farlig å gå inn?', a:['Holde avstand, varsle nødetatene og la dem vurdere','Gå inn uansett','Kjøre videre','Vente uten å varsle'], r:0, f:'Du hjelper også ved å varsle raskt og riktig.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Sjekk firmabilen', q:'Lag en sjekkliste for sikringsutstyr i en lastebil eller varebil. Bruk listen på en bil i praksis eller på skolen, og skriv hva du fant.', punkter:[
        'Utstyr som er påbudt (varseltrekant, refleksvest)',
        'Annet nyttig utstyr (førstehjelpsskrin, lommelykt, brannslukker)',
        'Hvor utstyret ligger i bilen',
        'Hva som manglet eller var i dårlig stand',
        'Hvem du sa fra til'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Varsling og skadestedsledelse',
    kort: 'Hvordan du ringer 113 og hva du sier, hvordan du leder til hjelpen kommer, hvem du hjelper først, og hvordan du tar vare på dem som er redde.',
    bok: 'Læreboka 8.2 (s. 204–205)',
    mal: ['varsle 113 med riktig informasjon','fordele oppgaver og prioritere skadde som midlertidig skadestedsleder','gi trygghet og omsorg til skadde og redde (emosjonell førstehjelp)'],
    punkter: [
      'Nødnumrene i Norge: <b>110</b> brann, <b>112</b> politi, <b>113</b> medisinsk nødhjelp. I resten av Europa ringer du <b>112</b>.',
      'Når du ringer 113, kommer du til en <b>AMK-sentral</b>. Sett telefonen på <b>høyttaler</b>, så har du hendene fri og kan få veiledning mens du hjelper.',
      'Fortell <b>hvem</b> du er, <b>hva</b> som har skjedd, <b>hvor</b> du er, <b>hvor mange</b> som er skadet, og om de er <b>våkne</b>. Svar på spørsmålene og la operatøren styre.',
      'Appen <b>«Hjelp 113»</b> kan sende posisjonen din til AMK-sentralen.',
      'Den som kommer først, blir <b>midlertidig skadestedsleder</b> til politi eller helsepersonell tar over. Fordel oppgaver: én ringer, én henter hjertestarter, én dirigerer trafikk.',
      'Er det flere skadde: <b>Prioriter de som er stille</b>. De som roper og klager, puster og er ved bevissthet. De som ikke gir lyd, kan være livstruende skadet.',
      '<b>Emosjonell førstehjelp</b>: Mange blir redde eller i sjokk. Snakk rolig, hold en hånd, fortell at hjelpen er på vei, og ikke la dem være alene.'
    ],
    ndla: [N.sikring, N.emosjon, N.skadested],
    arbeidsbok: '8.18',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Stemmen som roer', tekst:['På et ulykkessted er det ofte kaos. Folk roper, gråter og vet ikke hva de skal gjøre.','Én rolig stemme som sier «Du ringer 113. Du henter hjertestarteren» kan endre alt.','Du trenger ikke være lege for å lede. Du trenger å være rolig og tydelig.'], sporsmal:['Hvordan reagerer du når noe uventet skjer?','Hva kan du gjøre for å holde deg rolig?'], handling:'Øv på å si de fem tingene du forteller 113, høyt for deg selv: hvem, hva, hvor, hvor mange, våken.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: varsling', kort:[
        ['110','Nødnummer til brannvesenet.'],
        ['112','Nødnummer til politiet. Felles nødnummer i Europa.'],
        ['113','Nødnummer for medisinsk nødhjelp (ambulanse).'],
        ['AMK-sentral','Akuttmedisinsk kommunikasjonssentral som svarer når du ringer 113.'],
        ['Hjelp 113','App som sender posisjonen din til AMK-sentralen.'],
        ['Skadestedsleder','Den som leder arbeidet på skadestedet.'],
        ['Prioritering','Å bestemme hvem som skal få hjelp først.'],
        ['Emosjonell førstehjelp','Å gi trygghet, ro og omsorg til dem som er redde eller i sjokk.'],
        ['Høyttaler','Telefonfunksjon som gir deg frie hender mens du får veiledning.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Nødnummer og varsling', sp:[
        { q:'Hvilket nummer ringer du for ambulanse i Norge?', a:['113','110','112','1881'], r:0, f:'113 er medisinsk nødhjelp.' },
        { q:'Hvilket nummer gjelder for brann?', a:['110','113','112','911'], r:0, f:'110 er brannvesenet.' },
        { q:'Hvilket nødnummer bruker du i resten av Europa?', a:['112','113','110','999'], r:0, f:'112 er felles nødnummer i EU.' },
        { q:'Hvorfor skal du sette telefonen på høyttaler?', a:['For å ha hendene fri og få veiledning mens du hjelper','For at alle skal høre','For å spare batteri','Det skal du ikke'], r:0, f:'AMK kan veilede deg gjennom førstehjelpen.' },
        { q:'Hvem prioriterer du først når flere er skadet?', a:['De som er stille og ikke gir lyd fra seg','De som roper høyest','De som er nærmest bilen din','De som er yngst'], r:0, f:'De som er stille, kan være livstruende skadet.' },
        { q:'Hva er emosjonell førstehjelp?', a:['Å gi trygghet og omsorg til dem som er redde','Å gi medisiner','Å stoppe blødninger','Å dirigere trafikk'], r:0, f:'Ro og nærhet hjelper mye.' }
      ]},
      { type:'match', id:'t2-m1', nivaa:2, tittel:'Hva sier du til 113?', instr:'Koble spørsmålet fra AMK-sentralen med et godt svar.', par:[
        ['Hvem ringer?','«Jeg heter Sara Lie, jeg er sjåfør og kom først til stedet.»'],
        ['Hva har skjedd?','«En personbil har kjørt i grøfta.»'],
        ['Hvor er du?','«På fylkesvei 13, rett sør for Hjelmeland ferjekai.»'],
        ['Hvor mange er skadet?','«Det er to personer i bilen.»'],
        ['Er de våkne?','«Føreren svarer, passasjeren svarer ikke.»']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Lede på skadestedet', sp:[
        { q:'Flere har stoppet ved ulykken, men alle står og ser på. Hva gjør du som midlertidig skadestedsleder?', a:['Gir hver person en konkret oppgave','Venter på at noen andre tar ansvar','Ber alle kjøre videre','Filmer det hele'], r:0, f:'Konkrete oppgaver får folk i gang.' },
        { q:'En person roper og har vondt i armen. En annen ligger helt stille. Hvem sjekker du først?', a:['Den som ligger stille','Den som roper','Den som er nærmest','Ingen av dem'], r:0, f:'Den stille kan ha problemer med pust eller bevissthet.' },
        { q:'Du vet ikke nøyaktig hvor du er. Hva kan hjelpe AMK-sentralen?', a:['Hjelp 113-appen, eller å fortelle hvor du kom fra og hva du ser','Å gjette en adresse','Å legge på','Ingenting'], r:0, f:'AMK stiller spørsmål for å finne deg.' },
        { q:'En pårørende er i panikk og vil løpe ut i vegen. Hva gjør du?', a:['Tar henne bort fra vegen, snakker rolig og ber noen være sammen med henne','Ignorerer henne','Kjefter på henne','Lar henne løpe'], r:0, f:'Emosjonell førstehjelp og sikring henger sammen.' },
        { q:'Når slutter rollen din som midlertidig skadestedsleder?', a:['Når politi eller helsepersonell kommer og tar over','Når du blir lei','Etter fem minutter','Aldri'], r:0, f:'Overlever informasjon om hva du har gjort.' },
        { q:'En ansatt faller ned fra en rampe på terminalen og blir liggende. Hva gjør du?', a:['Ringer 113, sikrer området og starter førstehjelp','Venter på at han reiser seg','Fortsetter å jobbe','Ringer sjefen først og venter'], r:0, f:'113 gjelder også ulykker på jobb.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder ledelsen', sp:[
        { q:'Hvorfor er det lurt å la AMK-operatøren styre samtalen?', a:['Operatøren er trent i å stille de riktige spørsmålene og sende riktig hjelp','Fordi du ikke vet noe','Fordi det går raskere å legge på','Det er ikke lurt'], r:0, f:'Svar så godt du kan, og følg rådene.' },
        { q:'Hvorfor kan det være feil å prioritere den som roper mest?', a:['Fordi den som roper, puster og er bevisst, mens den stille kan holde på å dø','Fordi ropene er falske','Fordi ropende er uskadde','Det er alltid riktig'], r:0, f:'Lyd betyr ofte at luftveier og pust fungerer.' },
        { q:'Hvorfor er det viktig å fortelle nødetatene hva du har gjort når de kommer?', a:['De trenger å vite hvilken hjelp personen har fått og hvordan tilstanden har endret seg','For å få ros','Fordi de skal skrive rapport om deg','Det er ikke viktig'], r:0, f:'God overlevering gir bedre behandling.' },
        { q:'Hva er den beste grunnen til å gi emosjonell førstehjelp også til dem som ikke er fysisk skadet?', a:['Sterke reaksjoner er normale, og trygghet kan hindre panikk og nye ulykker','Det er ikke viktig','Fordi de kan betale deg','Fordi politiet krever det'], r:0, f:'Mennesker i sjokk kan gjøre farlige ting.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:2, tittel:'Rollespill: Ring 113', q:'Jobb i par. Den ene spiller AMK-operatør, den andre er første person på en ulykke ved terminalen der en truck har kjørt over foten til en kollega. Spill samtalen og bytt roller. Skriv etterpå hva som var vanskelig.', punkter:[
        'Hva du sa først',
        'Om du fikk med hvem, hva, hvor, hvor mange og våken',
        'Hvilke råd operatøren ga',
        'Hva du ville gjort annerledes',
        'Hvor nærmeste førstehjelpsutstyr og hjertestarter er på skolen'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Den første undersøkelsen og sideleie',
    figur: FIGUR.t3,
    kort: 'Huskeregelen BLÅS, hvordan du sjekker bevissthet og pust, når personen skal i sideleie – og ABCDE.',
    bok: 'Læreboka 8.3 (s. 206–209)',
    mal: ['bruke huskeregelen BLÅS til å undersøke en skadet eller syk person','avgjøre om personen skal i sideleie eller ha HLR','forklare hvorfor en bevisstløs person som puster, legges i sideleie'],
    punkter: [
      '<b>BLÅS</b> er huskeregelen for den første undersøkelsen: <b>B</b>evissthet, <b>L</b>uftveier, <b>Å</b>ndedrett, <b>S</b>irkulasjon.',
      '<b>Bevissthet</b>: Rist forsiktig i skuldrene og rop «Hei, hører du meg?». Svarer ikke personen, ring <b>113</b> og sett på høyttaler.',
      '<b>Luftveier</b>: Bøy hodet forsiktig bakover og løft haken. Se om det er noe i munnen, og fjern det.',
      '<b>Åndedrett</b>: Se, lytt og kjenn etter <b>normal pust</b> i inntil 10 sekunder. Snappende, ujevn pust er <b>ikke</b> normal pust.',
      '<b>Sirkulasjon</b>: Se etter store blødninger og hudfarge. <b>Ikke bruk tid på å kjenne etter puls</b> hvis du ikke er trent i det.',
      'Er personen <b>bevisstløs, men puster normalt</b>: Legg hen i <b>sideleie</b>. Da holder tungen seg unna luftveiene, og oppkast renner ut i stedet for ned i lungene. Følg med på pusten hele tiden.',
      'Puster personen <b>ikke normalt</b>: Start <b>HLR</b> med en gang (neste tema).',
      'Helsepersonell bruker ofte <b>ABCDE</b> (Airway, Breathing, Circulation, Disability, Exposure). Prinsippet er det samme: Ta det viktigste først.'
    ],
    ndla: [N.forste, N.blas, N.sideleie],
    arbeidsbok: '8.19, 8.20, 8.26, 8.27, 8.29',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Ti sekunder', tekst:['Ti sekunder høres kort ut. Men når du står over et menneske som kanskje ikke puster, føles det som en evighet.','Huskeregelen BLÅS er laget for slike øyeblikk. Den tenker for deg når hodet er fullt av stress.','Det er derfor vi øver – så hendene vet hva de skal gjøre.'], sporsmal:['Hva tror du skjer med kroppen din i en akutt situasjon?','Hvorfor kan en huskeregel hjelpe?'], handling:'Lær deg BLÅS utenat, og forklar det for noen hjemme.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: den første undersøkelsen', kort:[
        ['BLÅS','Bevissthet, luftveier, åndedrett, sirkulasjon.'],
        ['Bevissthet','Om personen er våken og reagerer.'],
        ['Frie luftveier','At luften kan gå fritt inn og ut gjennom munn og nese.'],
        ['Normal pust','Jevn og rolig pust. Snappende pust er ikke normal.'],
        ['Snappende pust','Sjeldne, ujevne gisp. Kan være tegn på hjertestans.'],
        ['Sideleie','Stilling for en bevisstløs person som puster normalt.'],
        ['ABCDE','Airway, Breathing, Circulation, Disability, Exposure – helsepersonells huskeregel.'],
        ['Hakeløft','Å løfte haken og bøye hodet bakover for å åpne luftveiene.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'BLÅS', sp:[
        { q:'Hva står B-en i BLÅS for?', a:['Bevissthet','Blødning','Bandasje','Brudd'], r:0, f:'Du starter med å sjekke om personen er våken.' },
        { q:'Hva står Å-en i BLÅS for?', a:['Åndedrett','Årsak','Åpen skade','Årvåkenhet'], r:0, f:'Åndedrett er pusten.' },
        { q:'Hvor lenge sjekker du pusten?', a:['Inntil 10 sekunder','1 minutt','5 minutter','1 sekund'], r:0, f:'Ikke bruk lengre tid. Er du i tvil, start HLR.' },
        { q:'Når legger du en person i sideleie?', a:['Når personen er bevisstløs, men puster normalt','Når personen ikke puster','Når personen er våken og snakker','Aldri'], r:0, f:'Sideleie holder luftveiene frie.' },
        { q:'Hvordan åpner du luftveiene?', a:['Bøyer hodet forsiktig bakover og løfter haken','Legger personen på magen','Gir vann','Rister hardt'], r:0, f:'Hakeløftet trekker tungen bort fra svelget.' },
        { q:'Skal du som lekmann kjenne etter puls?', a:['Nei, ikke bruk tid på det hvis du ikke er trent','Ja, alltid i ett minutt','Ja, før du ringer 113','Bare på barn'], r:0, f:'Det tar tid og er vanskelig. Se etter normal pust i stedet.' }
      ]},
      { type:'tf', id:'t3-tf', nivaa:2, tittel:'Sant eller usant: den første undersøkelsen', ps:[
        ['Snappende, ujevn pust regnes som normal pust.', false, 'Snappende pust kan være tegn på hjertestans. Start HLR.'],
        ['En bevisstløs person som puster normalt, skal ligge på ryggen.', false, 'Personen skal i sideleie, så luftveiene holdes frie.'],
        ['Du bør ringe 113 med en gang hvis personen ikke reagerer.', true, 'Tidlig varsling gir raskere hjelp og veiledning.'],
        ['I sideleie må du fortsatt følge med på pusten.', true, 'Pusten kan endre seg.'],
        ['Helsepersonell bruker ofte huskeregelen ABCDE.', true, 'Prinsippet er det samme som BLÅS.'],
        ['Du skal starte med å se etter brukne bein.', false, 'Bevissthet og pust kommer først.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Undersøkelsen i praksis', sp:[
        { q:'En kollega har falt om på lageret. Han svarer ikke når du roper. Hva gjør du nå?', a:['Ringer 113 på høyttaler og sjekker luftveier og pust','Venter på at han våkner','Gir ham vann','Henter sjefen og venter'], r:0, f:'Ingen respons = varsle og gå videre i BLÅS.' },
        { q:'Personen er bevisstløs og puster jevnt og rolig. Hva gjør du?', a:['Legger personen i sideleie og følger med på pusten','Starter HLR','Setter personen opp','Går fra personen'], r:0, f:'Normal pust + bevisstløs = sideleie.' },
        { q:'Personen er bevisstløs og gisper av og til. Hva gjør du?', a:['Starter HLR','Legger personen i sideleie','Venter og ser','Gir noe å drikke'], r:0, f:'Snappende pust er ikke normal pust.' },
        { q:'Du ser oppkast i munnen til en bevisstløs person. Hva gjør du?', a:['Snur hodet til siden og fjerner det','Lar det være','Heller vann i munnen','Holder hodet bakover uten å fjerne det'], r:0, f:'Luftveiene må være frie.' },
        { q:'Hvorfor er sideleie bedre enn ryggleie for en bevisstløs som puster?', a:['Tungen faller ikke bakover, og oppkast renner ut av munnen','Det er mer komfortabelt','Det er lettere å bære','Det er ikke bedre'], r:0, f:'En bevisstløs kan ikke selv holde luftveiene frie.' },
        { q:'Personen er våken, men forvirret og blek. Hva er neste steg?', a:['Ringe 113, holde personen varm og følge med','Gå videre','Gi personen en energidrikk','La personen kjøre hjem'], r:0, f:'Forvirring og blekhet kan være alvorlige tegn.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder undersøkelsen', sp:[
        { q:'Hvorfor kommer bevissthet og pust før blødninger i BLÅS?', a:['Uten frie luftveier og pust dør man i løpet av minutter','Fordi blødninger aldri er farlige','Fordi det er lettere','Tilfeldig rekkefølge'], r:0, f:'Men store blødninger må stoppes så fort som mulig – gjerne av en annen hjelper samtidig.' },
        { q:'Hvorfor anbefales det ikke at lekfolk kjenner etter puls?', a:['Det tar tid og er vanskelig å gjøre riktig, og verdifull tid kan gå tapt','Fordi puls er uviktig','Fordi det er ulovlig','Fordi det gjør vondt'], r:0, f:'Se etter normal pust i stedet.' },
        { q:'Du er usikker på om personen puster normalt. Hva er riktig valg?', a:['Starte HLR – det er bedre enn å vente','Vente til du er sikker','Legge personen i sideleie og gå','Ikke gjøre noe'], r:0, f:'Ved tvil: start HLR. AMK kan veilede deg.' },
        { q:'Hvorfor er det viktig å følge med på en person i sideleie til ambulansen kommer?', a:['Pusten kan stoppe, og da må du starte HLR','Fordi personen kan stjele noe','Det er ikke viktig','Fordi personen alltid våkner'], r:0, f:'Tilstanden kan endre seg raskt.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Sjåføren i førerhuset', intro:'Du kommer inn på terminalen og ser en sjåfør sitte sammensunket i førerhuset på en lastebil. Motoren går. Han reagerer ikke når du banker på ruta.', steg:[
        { q:'Hva gjør du først?', valg:[
          { t:'Sikrer bilen: åpner døra, slår av motoren og drar inn parkeringsbremsen', ok:true, f:'Riktig. Sikre stedet før du begynner.' },
          { t:'Klatrer inn og rister ham hardt', ok:false, f:'Først må du sikre at bilen ikke kan rulle.' },
          { t:'Går og henter kaffe og ser om han våkner', ok:false, f:'Han kan trenge hjelp med en gang.' }
        ]},
        { q:'Han svarer ikke når du roper. Hva gjør du nå?', valg:[
          { t:'Ringer 113 på høyttaler og ber en kollega hente hjertestarteren', ok:true, f:'Riktig. Tidlig varsling og hjertestarter redder liv.' },
          { t:'Venter fem minutter', ok:false, f:'Hvert minutt teller.' },
          { t:'Ringer sjefen hans', ok:false, f:'113 først.' }
        ]},
        { q:'Han puster jevnt og rolig. Hva gjør du?', valg:[
          { t:'Får ham trygt ned på bakken med hjelp, legger ham i sideleie og følger med på pusten', ok:true, f:'Riktig. Bevisstløs med normal pust = sideleie.' },
          { t:'Starter HLR', ok:false, f:'HLR gis når personen ikke puster normalt.' },
          { t:'Lar ham sitte og går', ok:false, f:'En bevisstløs må overvåkes.' }
        ]},
        { q:'Etter noen minutter slutter han å puste normalt. Hva gjør du?', valg:[
          { t:'Snur ham på ryggen og starter HLR, og bruker hjertestarteren når den kommer', ok:true, f:'Riktig. Det er nå hjertestans.' },
          { t:'Lar ham ligge i sideleie', ok:false, f:'Uten normal pust trenger han HLR.' },
          { t:'Venter på ambulansen', ok:false, f:'HLR mens du venter øker sjansen for å overleve.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'HLR og hjertestarter',
    kort: 'Hvordan du gir hjerte-lunge-redning til voksne og barn, og hvordan du bruker en hjertestarter.',
    bok: 'Læreboka 8.4 (s. 209–213) – kontrollert mot NRR 2021',
    mal: ['gjennomføre HLR 30:2 på en voksen med riktig plassering, dybde og takt','bruke en hjertestarter og følge instruksjonene','forklare hva som er annerledes ved HLR på barn'],
    punkter: [
      'Ved <b>hjertestans</b> pumper ikke hjertet blod. Hjernen tåler bare noen få minutter uten oksygen. Rask HLR og hjertestarter kan <b>doble eller tredoble</b> sjansen for å overleve.',
      'Start HLR når personen er <b>bevisstløs og ikke puster normalt</b>. Ring 113 og sett på høyttaler – AMK hjelper deg.',
      'Legg personen på ryggen på et <b>hardt underlag</b>. Plasser hendene <b>midt på brystet</b>, med strake armer.',
      'Trykk <b>5–6 cm</b> ned i en takt på <b>100–120 ganger i minuttet</b>. Slipp helt opp mellom hvert trykk.',
      'Gi <b>30 brystkompresjoner</b> og deretter <b>2 innblåsinger</b> (30:2). Kan eller vil du ikke blåse, gi <b>kontinuerlige kompresjoner</b> – det er mye bedre enn ingenting.',
      'Be noen hente <b>hjertestarter</b>. Slå den på og følg stemmen. Fest elektrodene på bar hud slik tegningen viser. Ingen skal røre personen når den analyserer eller gir støt.',
      'Fortsett til <b>ambulansepersonell tar over</b>, eller personen begynner å puste normalt. Bytt på med andre hvert par minutter – det er tungt.',
      'Hos <b>barn</b> skyldes hjertestans oftest pustestopp. Start med <b>5 innblåsinger</b>, deretter 30:2. Trykk omtrent en tredjedel av brystkassens dybde.'
    ],
    ekstra: OVING + KRO,
    ndla: [N.hlr, N.hlrTren, N.nrr, N.hjertestarter],
    arbeidsbok: 'Forklaringsoppgavene om HLR i kapittel 8',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Du kan ikke gjøre det verre', tekst:['Mange er redde for å gjøre noe feil når de skal gi HLR.','Men en person med hjertestans er i praksis død. Det eneste som kan gjøre det verre, er å ikke gjøre noe.','Ribbein gror. Hjerneceller uten oksygen gjør ikke det.'], sporsmal:['Hva er du mest redd for når det gjelder å gi HLR?','Hva ville gjort deg tryggere?'], handling:'Finn den nærmeste hjertestarteren til skolen og hjemmet ditt i hjertestarterregisteret.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: HLR', kort:[
        ['Hjertestans','Når hjertet slutter å pumpe blod.'],
        ['HLR','Hjerte-lunge-redning: brystkompresjoner og innblåsinger.'],
        ['Brystkompresjon','Å trykke ned midt på brystet for å pumpe blod rundt.'],
        ['30:2','30 brystkompresjoner, deretter 2 innblåsinger.'],
        ['Innblåsing','Å blåse luft inn i lungene til personen.'],
        ['Hjertestarter','Apparat som analyserer hjerterytmen og kan gi strømstøt.'],
        ['Elektrode','Klistrelapp fra hjertestarteren som festes på huden.'],
        ['NRR','Norsk Resuscitasjonsråd, som lager de norske retningslinjene for HLR.'],
        ['Kontinuerlige kompresjoner','Brystkompresjoner uten pause for innblåsinger.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'HLR på voksne', sp:[
        { q:'Hva er forholdet mellom kompresjoner og innblåsinger på en voksen?', a:['30:2','15:1','5:5','100:1'], r:0, f:'30 kompresjoner og 2 innblåsinger.' },
        { q:'Hvor dypt skal du trykke på en voksen?', a:['5–6 cm','1–2 cm','10–12 cm','Så lett som mulig'], r:0, f:'NRR anbefaler 5–6 cm.' },
        { q:'Hvilken takt skal du trykke i?', a:['100–120 i minuttet','30 i minuttet','200 i minuttet','10 i minuttet'], r:0, f:'Omtrent to trykk i sekundet.' },
        { q:'Hvor plasserer du hendene?', a:['Midt på brystet','På magen','På venstre side av halsen','På skulderen'], r:0, f:'Midt på brystbeinet.' },
        { q:'Hva gjør en hjertestarter?', a:['Analyserer hjerterytmen og gir strømstøt hvis det trengs','Måler blodtrykket','Gir medisin','Gir oksygen'], r:0, f:'Den forteller deg hva du skal gjøre.' },
        { q:'Hvor lenge fortsetter du HLR?', a:['Til ambulansepersonell tar over eller personen puster normalt','I ett minutt','Til du blir sliten','I 30 sekunder'], r:0, f:'Bytt med andre hvis dere er flere.' }
      ]},
      { type:'order', id:'t4-o1', nivaa:1, tittel:'Fra funn til HLR', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Sjekk om personen reagerer når du roper og rister forsiktig',
        'Rop om hjelp og ring 113 på høyttaler',
        'Åpne luftveiene og se, lytt og kjenn etter normal pust',
        'Be noen hente hjertestarter',
        'Start HLR 30:2',
        'Slå på hjertestarteren og følg instruksjonene'
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'HLR i praksis', sp:[
        { q:'Du vil ikke gi innblåsinger til en fremmed. Hva gjør du?', a:['Gir kontinuerlige brystkompresjoner','Gjør ingenting','Venter på ambulansen','Gir bare innblåsinger'], r:0, f:'Kompresjoner alene er mye bedre enn ingenting.' },
        { q:'Hjertestarteren sier «Analyserer – ikke berør pasienten». Hva gjør du?', a:['Slutter å trykke og sørger for at ingen rører personen','Fortsetter å trykke','Tar av elektrodene','Slår av hjertestarteren'], r:0, f:'Berøring kan forstyrre analysen og er farlig ved støt.' },
        { q:'Personen ligger i en myk seng. Hva gjør du før du starter HLR?', a:['Får personen ned på gulvet','Starter i senga','Legger en pute under ryggen','Setter personen opp'], r:0, f:'Kompresjonene må gjøres mot et hardt underlag.' },
        { q:'Dere er to hjelpere. Hvordan fordeler dere jobben best?', a:['Bytter på å gi kompresjoner hvert par minutter','Den ene gir HLR i en time','Begge trykker samtidig','Den ene ser på'], r:0, f:'Kvaliteten på kompresjonene faller når du blir sliten.' },
        { q:'En treåring er funnet livløs i et basseng. Hvordan starter du?', a:['Med 5 innblåsinger, deretter 30:2','Med 30 kompresjoner uten innblåsinger','Med sideleie','Med å kjenne etter puls i ett minutt'], r:0, f:'Hos barn er pustestopp oftest årsaken, derfor innblåsinger først.' },
        { q:'Etter et støt fra hjertestarteren sier den at du skal fortsette HLR. Hva gjør du?', a:['Starter brystkompresjoner igjen med en gang','Venter på at hjertet starter','Tar av elektrodene','Legger personen i sideleie'], r:0, f:'Følg hjertestarteren – den analyserer på nytt etter en stund.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder HLR', sp:[
        { q:'Hvorfor er det så viktig å starte HLR med en gang?', a:['Hjernen får skader etter få minutter uten oksygen, og ambulansen bruker ofte lengre tid enn det','Fordi ambulansen alltid er der på ett minutt','Fordi det er påbudt','Det er ikke viktig'], r:0, f:'Du er den viktigste delen av overlevelseskjeden.' },
        { q:'Hvorfor skal du slippe helt opp mellom hver kompresjon?', a:['Så hjertet fylles med blod igjen før neste trykk','For å hvile','Fordi det er mindre slitsomt','Det skal du ikke'], r:0, f:'Uten full avlastning pumper du mindre blod.' },
        { q:'En kollega sier: «Jeg tør ikke bruke hjertestarteren, jeg kan jo gi støt til feil person.» Hva er det beste svaret?', a:['Hjertestarteren analyserer selv og gir bare støt når det trengs – den forteller deg hva du skal gjøre','Han har rett, la være','Bare leger får bruke den','Den gir alltid støt'], r:0, f:'Hjertestartere er laget for lekfolk.' },
        { q:'Hvorfor kan god kondisjon og styrke ha betydning når du gir HLR?', a:['HLR er tungt, og du må klare å holde kvaliteten til hjelpen kommer','Det har ingen betydning','Fordi du må løfte personen','Fordi du må løpe til sykehuset'], r:0, f:'Bytt på når dere er flere.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:2, tittel:'Etter øvelsen på dukke', q:'Når dere har øvd HLR på dukke med instruktør: Skriv hva som gikk bra, hva som var vanskelig, og hva du vil øve mer på.', punkter:[
        'Plassering av hendene',
        'Dybde og takt',
        'Innblåsinger (eller hvorfor du valgte kontinuerlige kompresjoner)',
        'Bruk av hjertestarter',
        'Hvordan det kjentes etter to minutter'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Blødninger, sjokk og andre skader',
    kort: 'Hvordan du stopper store blødninger og forebygger sjokk, og hva du gjør ved brannskader, brudd, hodeskader og forgiftninger.',
    bok: 'Læreboka 8.4, stans av blødninger (s. 213–214) · NDLA',
    mal: ['stoppe en stor ytre blødning med direkte trykk og trykkbandasje','kjenne igjen tegn på sjokk og forklare hva du gjør','gi førstehjelp ved brannskader, brudd og hodeskader'],
    punkter: [
      'En stor blødning kan bli livstruende på få minutter. Ring <b>113</b> og stopp blødningen så raskt du kan.',
      '<b>Trykk hardt direkte på såret</b> – med hånden, en knyttneve eller et kne hvis såret er stort. Bruk gjerne en bandasje eller et tøystykke mellom.',
      'Legg på en <b>trykkbandasje</b> og stram godt. <b>Ikke fjern</b> bandasjen selv om det blør gjennom – legg mer utenpå og fortsett å trykke.',
      'Sitter det en gjenstand i såret, skal den <b>ikke trekkes ut</b>. Trykk rundt den.',
      'Et <b>turniké</b> brukes av opplærte personer ved livstruende blødning fra arm eller bein. Er det lagt på, skal det <b>ikke løsnes</b> av deg. Noter klokkeslettet.',
      '<b>Sjokk</b>: Personen blir blek, kald, svett, rastløs og får rask puls. Legg personen <b>flatt</b>, hold hen <b>varm</b>, og <b>ikke gi drikke</b>. Følg med på bevissthet og pust.',
      '<b>Brannskader</b>: Kjøl straks med <b>lunkent vann</b> i omtrent <b>20 minutter</b>. Ikke bruk is. Ring 113 ved store skader eller skader i ansiktet.',
      '<b>Brudd</b>: Støtt bruddstedet i den stillingen det ligger. <b>Hodeskade</b>: Følg med på bevissthet, oppkast og forvirring, og ring 113 ved tvil. <b>Forgiftning</b>: Ring Giftinformasjonen (22 59 13 00) eller 113.'
    ],
    ndla: [N.blodning, N.stansBlod, N.forbrenn, N.brudd, N.hode, N.forgift],
    arbeidsbok: '8.28 (merk: vi lærer ikke å løsne et turniké – se «Kort fortalt»)',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Trykk – og hold', tekst:['Blod ser alltid verre ut enn det er. Men noen ganger er det like ille som det ser ut.','Det viktigste du kan gjøre, er enkelt: Trykk hardt, og ikke slipp.','Mange liv er reddet av folk som bare holdt trykket til ambulansen kom.'], sporsmal:['Hvordan reagerer du når du ser blod?','Hva kan du gjøre hvis du blir uvel?'], handling:'Finn førstehjelpsskrinet på skolen eller i praksis, og se hva det inneholder.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: skader', kort:[
        ['Ytre blødning','Blødning du kan se.'],
        ['Indre blødning','Blødning inne i kroppen som ikke synes.'],
        ['Direkte trykk','Å trykke hardt rett på såret.'],
        ['Trykkbandasje','Stram bandasje som holder trykket på såret.'],
        ['Turniké','Stramt bånd rundt en arm eller et bein som stopper blodtilførselen.'],
        ['Sjokk','Livstruende tilstand der kroppen ikke får nok blod og oksygen.'],
        ['Brannskade','Skade på huden fra varme, kjemikalier eller strøm.'],
        ['Brudd','Når et bein i kroppen knekker.'],
        ['Hodeskade','Skade etter slag mot hodet, for eksempel hjernerystelse.'],
        ['Giftinformasjonen','Råd ved forgiftning, telefon 22 59 13 00.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Blødninger og skader', sp:[
        { q:'Hva er det første du gjør ved en stor ytre blødning?', a:['Trykker hardt direkte på såret','Vasker såret','Gir personen vann','Venter på ambulansen'], r:0, f:'Direkte trykk stopper de fleste blødninger.' },
        { q:'Det blør gjennom trykkbandasjen. Hva gjør du?', a:['Legger mer bandasje utenpå og trykker videre','Fjerner bandasjen','Slutter å trykke','Vasker såret'], r:0, f:'Ikke fjern det som ligger på.' },
        { q:'Hvordan kjøler du en brannskade?', a:['Med lunkent vann i omtrent 20 minutter','Med is','Med smør','Med kaldt øl'], r:0, f:'Lunkent vann kjøler uten å skade mer.' },
        { q:'Hva gjør du med en kniv som sitter i et sår?', a:['Lar den sitte og trykker rundt','Trekker den ut','Vrir på den','Kaster den'], r:0, f:'Gjenstanden kan stoppe blødningen – trekk den ikke ut.' },
        { q:'Hva er tegn på sjokk?', a:['Blek, kald og svett hud og rask puls','Rød og varm hud','God appetitt','Sterk og rolig puls'], r:0, f:'Sjokk er livstruende.' },
        { q:'Skal en person i sjokk få noe å drikke?', a:['Nei','Ja, mye vann','Ja, kaffe','Ja, brus'], r:0, f:'Personen kan trenge operasjon, og kan kaste opp.' }
      ]},
      { type:'sort', id:'t5-s1', nivaa:2, tittel:'Gjør eller ikke gjør?', instr:'Sorter tiltakene.', kat:['Gjør','Ikke gjør'], items:[
        ['Trykk hardt på et blødende sår',0,'Direkte trykk.'],
        ['Hold en person i sjokk varm',0,'Kulde gjør sjokket verre.'],
        ['Kjøl en brannskade med lunkent vann',0,'I omtrent 20 minutter.'],
        ['Støtt et brudd i den stillingen det ligger',0,'Unngå bevegelse.'],
        ['Fjern bandasjen for å se om det fortsatt blør',1,'Da kan blødningen starte igjen.'],
        ['Gi vann til en person i sjokk',1,'Ikke gi drikke.'],
        ['Legg is direkte på en brannskade',1,'Is kan skade huden mer.'],
        ['Trekk ut en gjenstand som sitter i et sår',1,'Da kan det blø mer.']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Skader på jobb', sp:[
        { q:'En kollega kutter seg dypt i underarmen på et stålbånd. Det blør kraftig. Hva gjør du?', a:['Trykker hardt på såret, ber noen ringe 113 og legger på trykkbandasje','Vasker såret med vann først','Ber ham holde armen ned','Gir ham et plaster og går'], r:0, f:'Trykk først, så bandasje.' },
        { q:'En lagerarbeider får foten klemt under en pall og blir blek, kald og svett. Hva gjør du i tillegg til å ringe 113?', a:['Legger ham flatt og holder ham varm','Gir ham noe å drikke','Ber ham gå rundt','Setter ham på en stol'], r:0, f:'Det kan være sjokk.' },
        { q:'En sjåfør søler varm olje på hånden. Hva gjør du?', a:['Kjøler med lunkent vann i omtrent 20 minutter','Legger is på','Smører på krem med en gang','Gjør ingenting'], r:0, f:'Rask kjøling begrenser skaden.' },
        { q:'En kollega slår hodet i en bjelke, er litt forvirret og kaster opp. Hva gjør du?', a:['Ringer 113 og følger med på bevissthet og pust','Gir ham en hodepinetablett','Lar ham kjøre hjem','Ber ham legge seg og sove alene'], r:0, f:'Oppkast og forvirring etter hodeskade kan være alvorlig.' },
        { q:'En kollega har fått rengjøringsmiddel i øyet. Hva gjør du?', a:['Skyller øyet med mye rent vann og ringer Giftinformasjonen eller 113','Gnir øyet','Venter','Legger på en bandasje uten å skylle'], r:0, f:'Skylling er det viktigste.' },
        { q:'Du ser at armen til en kollega står i en unaturlig vinkel etter et fall. Hva gjør du?', a:['Støtter armen i den stillingen den ligger, og ringer 113','Retter armen ut','Ber ham bevege den','Drar i armen'], r:0, f:'Ikke prøv å rette et brudd.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder skadene', sp:[
        { q:'Hvorfor skal du ikke fjerne en blodig bandasje for å se på såret?', a:['Du kan løsne blodlevret som har begynt å stoppe blødningen','Fordi det er ekkelt','Fordi bandasjen er dyr','Det er ikke viktig'], r:0, f:'Legg heller mer utenpå.' },
        { q:'Hvorfor kan indre blødninger være ekstra farlige?', a:['De synes ikke, og personen kan få sjokk uten at du skjønner hvorfor','De er aldri farlige','De stopper alltid av seg selv','De er lette å se'], r:0, f:'Se etter tegn på sjokk etter slag og klemskader.' },
        { q:'Læreboka beskriver et hjemmelaget turniké som løsnes med jevne mellomrom. Hvorfor lærer vi ikke det?', a:['Dagens råd er direkte trykk og trykkbandasje, og et turniké skal ikke løsnes av førstehjelperen','Fordi turniké er ulovlig','Fordi det er for enkelt','Fordi boka alltid har rett'], r:0, f:'Førstehjelpsråd oppdateres. Følg gjeldende råd fra NDLA, helsenorge og 113.' },
        { q:'Hvorfor skal en person i sjokk ligge flatt?', a:['Det gjør det lettere for hjertet å få blod til hjernen','Fordi det er mer komfortabelt','For å sove','Det skal hen ikke'], r:0, f:'Hold personen varm og følg med.' }
      ]},
      { type:'case', id:'t5-case', nivaa:3, tittel:'Case: Ulykken ved rampa', intro:'På terminalen til Ryfylke Nærfrakt rygger en truck inn i en reol. En kollega blir truffet av en pall og får et dypt kutt på låret som blør kraftig. Du og en annen kollega er nærmest.', steg:[
        { q:'Hva gjør dere først?', valg:[
          { t:'Den ene stopper trucken og sikrer området, den andre går til den skadde', ok:true, f:'Riktig. Sikring og hjelp samtidig når dere er to.' },
          { t:'Begge løper til den skadde uten å stoppe trucken', ok:false, f:'Da kan det skje flere ulykker.' },
          { t:'Henter lederen', ok:false, f:'Det tar for lang tid.' }
        ]},
        { q:'Det blør kraftig fra låret. Hva gjør du?', valg:[
          { t:'Trykker hardt direkte på såret og ber kollegaen ringe 113', ok:true, f:'Riktig. Direkte trykk og varsling.' },
          { t:'Leter etter et belte til turniké', ok:false, f:'Direkte trykk er første tiltak og virker oftest.' },
          { t:'Ser etter om noe annet er skadet først', ok:false, f:'Store blødninger må stoppes med en gang.' }
        ]},
        { q:'Den skadde blir blek og svett. Hva gjør dere?', valg:[
          { t:'Legger ham flatt, holder ham varm og fortsetter trykket', ok:true, f:'Riktig. Det kan være begynnende sjokk.' },
          { t:'Gir ham vann', ok:false, f:'Ikke gi drikke ved sjokk.' },
          { t:'Hjelper ham opp så han kan gå', ok:false, f:'Det gjør sjokket verre.' }
        ]},
        { q:'Ambulansen kommer. Hva gjør du?', valg:[
          { t:'Forteller hva som skjedde, hvor lenge du har trykket og hvordan han har endret seg', ok:true, f:'Riktig. God overlevering.' },
          { t:'Går tilbake på jobb uten å si noe', ok:false, f:'Ambulansepersonellet trenger informasjonen din.' },
          { t:'Skriver avvik først', ok:false, f:'Avviket skrives etterpå.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Akutt sykdom',
    kort: 'Hvordan du kjenner igjen og hjelper ved hjerneslag, brystsmerter, føling og epilepsi – på veien, i bussen eller på lageret.',
    bok: 'Læreboka 3.5 (sykdomstilfeller) og kapittel 8 · NDLA',
    mal: ['kjenne igjen tegn på hjerneslag med huskeregelen PRATE – SMILE – LØFTE','vite hva du gjør ved brystsmerter, føling og epilepsianfall','forklare hvorfor rask varsling til 113 er avgjørende'],
    punkter: [
      '<b>Hjerneslag</b>: Bruk <b>PRATE – SMILE – LØFTE</b>. Be personen si en enkel setning, smile og løfte begge armene. Klarer hen ikke én av dem, <b>ring 113 med en gang</b>. Her teller hvert minutt.',
      '<b>Brystsmerter</b> kan være hjerteinfarkt, særlig hvis smerten er trykkende, varer mer enn noen minutter eller stråler ut i arm, kjeve eller rygg. <b>Ring 113</b>. La personen hvile, gjerne halvt sittende.',
      '<b>Føling</b> (lavt blodsukker) hos en med diabetes: skjelving, svetting, forvirring og rar oppførsel – kan ligne beruselse. Er personen våken og kan svelge, <b>gi noe søtt</b>. Blir hen ikke bedre, ring 113.',
      '<b>Epilepsianfall</b> med kramper: Beskytt hodet, fjern farlige ting, <b>ikke hold fast</b> og ikke stikk noe i munnen. Legg personen i <b>sideleie</b> når krampene er over. Ring 113 hvis anfallet varer lenger enn <b>5 minutter</b>, gjentar seg, eller personen er skadet.',
      'Uansett sykdom: Er personen <b>bevisstløs og puster normalt</b> – sideleie. Puster hen <b>ikke normalt</b> – HLR.',
      'Ved tvil: <b>Ring 113</b>. Det er bedre å ringe én gang for mye enn én gang for lite.'
    ],
    ndla: [N.slag, N.bryst, N.test],
    arbeidsbok: 'Problemløsningsoppgavene i kapittel 8',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Heller én gang for mye', tekst:['Mange venter med å ringe 113 fordi de ikke vil være til bry.','En mann med brystsmerter sier: «Det går over.» En kvinne med skjev munn sier: «Jeg er bare trøtt.»','Det er ikke din jobb å stille diagnose. Det er din jobb å ringe.'], sporsmal:['Hvorfor tror du folk venter med å ringe etter hjelp?','Hva ville fått deg til å ringe med en gang?'], handling:'Lær deg PRATE – SMILE – LØFTE og fortell det til noen i familien.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: akutt sykdom', kort:[
        ['Hjerneslag','Når en del av hjernen ikke får blod, eller det blør i hjernen.'],
        ['PRATE – SMILE – LØFTE','Huskeregel for å oppdage hjerneslag.'],
        ['Hjerteinfarkt','Når en del av hjertemuskelen ikke får blod.'],
        ['Brystsmerter','Smerter i brystet som kan være tegn på hjerteinfarkt.'],
        ['Føling','Lavt blodsukker hos en person med diabetes.'],
        ['Epilepsi','Sykdom som kan gi anfall med kramper eller fravær.'],
        ['Kramper','Ufrivillige rykninger i kroppen.'],
        ['Halvt sittende','Stilling med overkroppen hevet, som letter pusten.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Kjenn igjen sykdommen', sp:[
        { q:'Hva står PRATE – SMILE – LØFTE for?', a:['En huskeregel for å oppdage hjerneslag','En treningsøvelse','En måte å hilse på kunder','En HLR-metode'], r:0, f:'Problemer med en av dem kan bety hjerneslag.' },
        { q:'Hva gjør du hvis du mistenker hjerneslag?', a:['Ringer 113 med en gang','Venter til i morgen','Gir personen en tablett','Ber personen kjøre til legen'], r:0, f:'Rask behandling kan redusere skadene.' },
        { q:'Hva kan brystsmerter som stråler ut i armen være tegn på?', a:['Hjerteinfarkt','Forkjølelse','Sult','Muskelstrekk alltid'], r:0, f:'Ring 113.' },
        { q:'Hva gir du en våken person med føling?', a:['Noe søtt','Vann','Ingenting','Kaffe'], r:0, f:'Sukker hever blodsukkeret raskt.' },
        { q:'Hva skal du ikke gjøre under et krampeanfall?', a:['Holde personen fast','Beskytte hodet','Fjerne farlige ting','Ta tiden'], r:0, f:'Å holde fast kan gi skader.' },
        { q:'Når ringer du 113 ved et epilepsianfall?', a:['Hvis anfallet varer lenger enn 5 minutter, gjentar seg eller personen er skadet','Alltid etter 30 sekunder','Aldri','Bare hvis personen ber om det'], r:0, f:'De fleste anfall går over av seg selv.' }
      ]},
      { type:'match', id:'t6-m1', nivaa:2, tittel:'Tegn og tiltak', instr:'Koble tegnene med riktig tiltak.', par:[
        ['Skjev munn og svak arm','Ring 113 med en gang – mistanke om hjerneslag'],
        ['Trykkende smerte i brystet i ti minutter','Ring 113 og la personen hvile halvt sittende'],
        ['Skjelving og forvirring hos en med diabetes','Gi noe søtt hvis personen er våken'],
        ['Kramper i hele kroppen','Beskytt hodet og ikke hold fast'],
        ['Bevisstløs og puster normalt','Sideleie og følg med på pusten'],
        ['Bevisstløs og puster ikke normalt','Start HLR']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Sykdom på jobben', sp:[
        { q:'En passasjer på bussen snakker plutselig utydelig og kan ikke løfte høyre arm. Hva gjør du?', a:['Stopper trygt og ringer 113','Kjører videre til endeholdeplassen','Gir passasjeren vann','Ber passasjeren gå av'], r:0, f:'Det kan være hjerneslag.' },
        { q:'En kollega med diabetes oppfører seg rart og virker beruset. Hva tenker du først?', a:['Det kan være føling – spør, og gi noe søtt hvis han er våken','Han er full','Det er ikke ditt problem','Han tuller'], r:0, f:'Føling kan forveksles med beruselse.' },
        { q:'En sjåfør har hatt vondt i brystet i 15 minutter, men sier at det går over. Hva gjør du?', a:['Ringer 113 og lar ham hvile','Lar ham kjøre videre','Gir ham en energidrikk','Ber ham trene det bort'], r:0, f:'Brystsmerter skal alltid tas på alvor.' },
        { q:'En person får krampeanfall på terminalen. Hva gjør du?', a:['Fjerner farlige ting, beskytter hodet og tar tiden','Holder armene fast','Stikker noe i munnen','Heller vann i ansiktet'], r:0, f:'Ta tiden – det avgjør om du må ringe 113.' },
        { q:'Krampene har stoppet, og personen er bevisstløs, men puster normalt. Hva gjør du?', a:['Legger personen i sideleie','Setter personen opp','Gir noe å drikke','Starter HLR'], r:0, f:'Sideleie og følg med.' },
        { q:'Du er usikker på om det er alvorlig. Hva er riktig?', a:['Ringe 113 og la dem vurdere','Vente og se','Google symptomene først','Spørre kollegaene i lunsjen'], r:0, f:'Heller én gang for mye enn én gang for lite.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder situasjonen', sp:[
        { q:'Hvorfor er det så viktig å ringe raskt ved hjerneslag?', a:['Behandling på sykehus virker best tidlig, og hvert minutt teller for hjernen','Fordi det går over av seg selv','Fordi det ikke finnes behandling','Det er ikke viktig'], r:0, f:'Rask behandling kan redusere varige skader.' },
        { q:'Hvorfor kan føling være farlig å forveksle med beruselse?', a:['Personen kan bli bevisstløs hvis hen ikke får sukker, og kan bli avvist i stedet for hjulpet','Fordi det er det samme','Det er ikke farlig','Fordi alkohol hjelper'], r:0, f:'Spør og se etter diabetes-ID eller utstyr.' },
        { q:'Hvorfor skal du ikke stikke noe i munnen på en som har krampeanfall?', a:['Det kan skade tenner og munn og hindre pusten','Fordi tungen alltid blir svelget','Det skal du','Fordi det er uhøflig'], r:0, f:'Beskytt hodet og hold avstand.' },
        { q:'Hva er det felles prinsippet ved all akutt sykdom?', a:['Varsle 113 tidlig, sikre frie luftveier og pust, og være klar til HLR','Vente til personen blir bedre','Gi medisiner','Kjøre personen til sykehuset selv'], r:0, f:'BLÅS gjelder også ved sykdom.' }
      ]},
      { type:'reflect', id:'t6-r1', nivaa:3, tittel:'Lag en førstehjelpsplan for jobben', q:'Lag en enkel førstehjelpsplan for en bussjåfør eller en lagermedarbeider. Hva bør hen vite, ha med og gjøre ved akutt sykdom eller skade?', punkter:[
        'Utstyr som bør finnes og hvor det er',
        'Hvem som skal varsles og hvordan',
        'Tegn på hjerneslag og hjerteinfarkt',
        'Hva hen gjør ved bevisstløshet',
        'Hvor ofte førstehjelp bør øves'
      ]}
    ]
  }
  ]
});
})();
