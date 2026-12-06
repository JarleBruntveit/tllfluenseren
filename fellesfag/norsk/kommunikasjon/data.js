/* =====================================================================
   NORSK – Kommunikasjon i yrket (Vg2 yrkesfag, TLL)
   Alle tekster, oppgaver og eksempler er egenprodusert for TLLfluenseren.
   Faglig grunnlag: NDLA Norsk (YF), «Yrkesretta sjangrer» (CC BY-SA – lenket til, ikke kopiert),
   Utdanningsdirektoratet (NOR01-07) og TLL kap 3 Service og kundebehandling på TLLfluenseren.
   Personer og firma i oppgavene er oppdiktet (Ryfylke Nærfrakt AS går igjen fra TLL og Bransjelære).
   Bruker den felles motoren i /transport-logistikk-lofteoperasjoner/felles/.
   ===================================================================== */
(function(){
TLL.FAG = TLL.FAG || { id: 'norsk', navn: 'Norsk' };
const NYF = 'https://ndla.no/r/norsk-yf/';
const N = {
  emne:      ['Yrkesretta sjangrer', 'https://ndla.no/e/norsk-yf/yrkesretta-sjangrer/0a7cd1664d', 'Emne'],
  muntlig:   ['Muntlig kommunikasjon', 'https://ndla.no/e/norsk-yf/muntlig-kommunikasjon/aaf5d33458', 'Emne'],
  fagsamtale:['Diskusjon, dialog og fagsamtaler', 'https://ndla.no/e/norsk-yf/diskusjon-dialog-og-fagsamtaler/417aba9984', 'Emne'],
  presentasjon:['Presentasjoner og foredrag', 'https://ndla.no/e/norsk-yf/presentasjoner-og-foredrag/97d69ab27f', 'Emne'],
  intern:    ['Skriftlig kommunikasjon – intern', NYF + 'skriftlig-kommunikasjon---intern/90ff6a7691', 'Fagstoff'],
  ekstern:   ['Skriftlig kommunikasjon – ekstern', NYF + 'skriftlig-kommunikasjon---ekstern/a1209a6121', 'Fagstoff'],
  epost:     ['Digital kommunikasjon i arbeidslivet: e-post', NYF + 'digital-kommunikasjon-i-arbeidslivet-e-post/6b4f041c05', 'Film'],
  formelt:   ['Å skrive formelt og lett forståelig', NYF + 'a-skrive-formelt-og-lett-forstaelig/1c9e1bef0c', 'Oppgave'],
  rapport:   ['Slik skriver du en rapport', NYF + 'slik-skriver-du-en-rapport/b111657c6d', 'Fagstoff · film'],
  beskriv:   ['Beskriv en arbeidsoppgave i programfaget ditt', NYF + 'beskriv-en-arbeidsoppgave-i-programfaget-ditt/8d666737e6', 'Oppgave'],
  sies:      ['Hvordan kan det sies bedre?', NYF + 'hvordan-kan-det-sies-bedre/5d93c20826', 'Oppgave'],
  mote:      ['Møteinnkalling og møtereferat', NYF + 'moteinnkalling-og-motereferat/d40bd60767', 'Fagstoff'],
  tll3:      ['TLL kap 3 Service og kundebehandling', '/transport-logistikk-lofteoperasjoner/kap3/', 'TLL']
};

/* ---------- Tverrfaglig kobling til TLL ---------- */
const TLL3 = (tekst, tema) => `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med TLL.</b> ${tekst} <a href="/transport-logistikk-lofteoperasjoner/kap3/${tema ? '#/' + tema : ''}">Gå til TLL kap 3 →</a></div>`;

/* ---------- Eksempel på avviksmelding (oppdiktet) ---------- */
const AVVIK = `<div class="small muted" style="margin-bottom:6px">EKSEMPEL · avviksmelding · personer og firma er oppdiktet</div>
<p><b>Avviksmelding – Ryfylke Nærfrakt AS</b></p>
<p><b>Dato og tid:</b> 3. desember kl. 07.40<br><b>Sted:</b> Terminalen i Forus, port 4<br><b>Meldt av:</b> Sara Lie, lærling</p>
<p><b>Hva skjedde:</b> Da jeg skulle laste bil 12, oppdaget jeg at én pall med fliser (kolli 3 av 6, sending 4471) hadde knust hjørne. Fem esker var knust.</p>
<p><b>Strakstiltak:</b> Jeg satte pallen i karanteneområdet, tok bilder og ga beskjed til skiftleder Ole Berg kl. 07.45. Bilen kjørte med fem paller.</p>
<p><b>Forslag til tiltak:</b> Sjekke om pallen ble skadet ved lossing i går, og minne om at paller med tungt gods ikke skal stables.</p>`;

TLL.registrer({
  id: 'norsk-kommunikasjon',
  fag: 'Norsk',
  nr: 2,
  kortnavn: 'Kommunikasjon i yrket',
  prove: false,
  ressursomrade: false,
  tittel: 'Kommunikasjon i yrket',
  ingress: 'Lær å snakke og skrive slik at kunder og kolleger forstår deg – på telefon, i e-post og SMS, i avviksmeldinger og når du forklarer en arbeidsoppgave med fagspråk.',
  kompetansemal: [
    { kode: 'NOR01-07 · Vg2 yrkesfag', tekst: 'kommunisere klart og forståelig muntlig og skriftlig i yrkesrelevante sjangre' },
    { kode: 'NOR01-07 · Vg2 yrkesfag', tekst: 'bruke relevant fagspråk til å presentere, gjøre rede for og dokumentere faglige emner og arbeidsprosesser fra eget utdanningsprogram' },
    { kode: 'NOR01-07 · Vg2 yrkesfag', tekst: 'vurdere og bearbeide egne tekster ut fra tilbakemeldinger og faglige kriterier' }
  ],
  fotnote: 'Norsk · Kommunikasjon i yrket. Tekster, oppgaver og eksempler er egenprodusert. Personer og firma i oppgavene er oppdiktet. Fagstoff fra NDLA er lenket til, ikke kopiert. Kompetansemål fra Utdanningsdirektoratet (NLOD). Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a>.',
  ressurser: {
    presentasjon: '',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: '«Yrkesretta sjangrer» på NDLA (Norsk YF)'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Snakke med kunder og kolleger',
    kort: 'Kroppsspråk, aktiv lytting, telefonsamtaler og hvordan du møter en misfornøyd kunde.',
    bok: 'NDLA: «Muntlig kommunikasjon» · TLL kap 3.2',
    mal: ['tilpasse språket og tonen til hvem du snakker med','bruke aktiv lytting når en kunde eller kollega forklarer noe','håndtere en misfornøyd kunde på en rolig og profesjonell måte'],
    punkter: [
      'Når du snakker med andre, sender du også signaler med <b>kroppsspråk, blikk og stemme</b>. Ofte legger folk mer merke til det enn til ordene.',
      'Tilpass språket til <b>mottakeren</b>: Med kolleger kan du bruke fagord. Med kunder bruker du vanlige ord og forklarer fagord.',
      '<b>Aktiv lytting</b> betyr å vise at du hører etter: se på personen, nikk, ikke avbryt, still oppfølgingsspørsmål og <b>gjenta med egne ord</b> det du har forstått.',
      'På <b>telefon</b> sier du hvem du er og hvor du ringer fra. Snakk tydelig, og avslutt med å oppsummere det dere har avtalt.',
      'Møter du en <b>misfornøyd kunde</b>: lytt ferdig, vis forståelse («Jeg skjønner at det er irriterende»), si hva du kan gjøre, og hold det du lover.',
      'Unngå å skylde på andre («Det er ikke min feil»). Kunden vil ha en løsning, ikke en forklaring på hvem som har skylda.',
      'Med <b>kolleger</b> er kort og tydelig best, særlig når det gjelder sikkerhet: «Stopp! Pallen henger skjevt.»'
    ],
    ekstra: TLL3('I TLL kap 3 lærer du reglene for god kundebehandling og øver på kundemøter på terminal, lager og i bilen.', 't2'),
    ndla: [N.muntlig, N.fagsamtale, N.sies, N.tll3],
    arbeidsbok: 'Ingen arbeidsbok – bruk NDLA og TLL kap 3',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Lytt for å forstå', tekst:['De fleste lytter for å svare. De venter bare på at den andre skal bli ferdig, så de kan si sitt.','Den som lytter for å forstå, stiller spørsmål og husker hva den andre sa.','Kunder og kolleger merker forskjellen med en gang.'], sporsmal:['Når følte du deg sist virkelig hørt av noen?','Hva gjorde personen som fikk deg til å føle det?'], handling:'I neste samtale: Gjenta med egne ord det den andre sa, før du svarer.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: muntlig kommunikasjon', kort:[
        ['Mottaker','Den du snakker eller skriver til.'],
        ['Aktiv lytting','Å vise at du hører etter, stille spørsmål og gjenta det du har forstått.'],
        ['Oppfølgingsspørsmål','Et spørsmål som bygger på det den andre nettopp sa.'],
        ['Kroppsspråk','Signalene du sender med kroppen, ansiktet og blikket.'],
        ['Tone','Måten du sier noe på – vennlig, sur, formell eller uformell.'],
        ['Fagspråk','Ord og uttrykk som brukes i et bestemt yrke.'],
        ['Hverdagsspråk','Vanlige ord som de fleste forstår.'],
        ['Oppsummere','Å si kort det viktigste dere har snakket om eller avtalt.'],
        ['Profesjonell','Saklig og høflig, også når situasjonen er vanskelig.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Snakke i jobben', sp:[
        { q:'Hva er aktiv lytting?', a:['Å vise at du hører etter og gjenta det du har forstått','Å snakke mens den andre snakker','Å høre på musikk mens du jobber','Å lytte uten å se på den som snakker'], r:0, f:'Aktiv lytting viser at du bryr deg om å forstå.' },
        { q:'Hvem kan du bruke mye fagspråk med?', a:['Kolleger med samme fag','Alle kunder','Barn','Turister'], r:0, f:'Kolleger forstår fagordene. Kunder trenger ofte forklaring.' },
        { q:'Hva sier du først når du ringer en kunde?', a:['Hvem du er og hvor du ringer fra','«Hvem er dette?»','«Hei, det er meg»','Ingenting'], r:0, f:'Kunden må vite hvem som ringer.' },
        { q:'Hva er en god måte å avslutte en telefonsamtale med en kunde på?', a:['Oppsummere det dere har avtalt','Legge på midt i en setning','Si «ok» og legge på','Spørre om kunden har flere klager'], r:0, f:'Oppsummering hindrer misforståelser.' },
        { q:'Hva bør du unngå når en kunde er misfornøyd?', a:['Å skylde på andre','Å lytte','Å vise forståelse','Å foreslå en løsning'], r:0, f:'Kunden vil ha en løsning, ikke en syndebukk.' },
        { q:'Hva er et oppfølgingsspørsmål?', a:['Et spørsmål som bygger på det den andre nettopp sa','Et spørsmål om været','Et spørsmål du stiller neste uke','Et ja/nei-spørsmål'], r:0, f:'Oppfølgingsspørsmål viser at du har fulgt med.' }
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Fagspråk eller hverdagsspråk?', instr:'Koble fagordet med en forklaring du kan bruke til en kunde.', par:[
        ['Kolli','Pakke eller enhet i sendingen'],
        ['Avsender','Den som sendte pakken'],
        ['Sendingsnummer','Nummeret du kan spore pakken med'],
        ['Restordre','Varer som kommer senere fordi de var utsolgt'],
        ['Fraktbrev','Papiret som viser hva som skal fraktes og hvor'],
        ['Avvik','Noe som ikke gikk som planlagt']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Samtaler i praksis', sp:[
        { q:'En kunde spør: «Hvor er kollien min?» Kunden forstår ikke svaret ditt om «linjebil til sentralterminal». Hva gjør du?', a:['Forklarer med vanlige ord: «Pakken er på vei med lastebil til terminalen i Oslo»','Gjentar det samme høyere','Sier at kunden må lære seg fagspråket','Legger på'], r:0, f:'Tilpass språket til mottakeren.' },
        { q:'En kollega forklarer en ny rutine for lasting. Hva er aktiv lytting her?', a:['Spørre om det du er usikker på, og gjenta rutinen med egne ord','Se på mobilen mens hun forklarer','Nikke og gå','Si at den gamle rutinen var bedre'], r:0, f:'Slik sikrer du at du har forstått riktig.' },
        { q:'En kunde kjefter fordi pakken er forsinket. Hva er den beste første setningen?', a:['«Jeg skjønner at det er irriterende. La meg se hva jeg kan gjøre.»','«Det er ikke min feil.»','«Rolig nå.»','«Det skjer hele tiden.»'], r:0, f:'Vis forståelse før du går over til løsningen.' },
        { q:'Du ser at en pall henger skjevt på gaflene til en kollega. Hvordan sier du fra?', a:['Kort og tydelig: «Stopp! Pallen henger skjevt.»','Med en lang forklaring om lastsikring','Du sier ingenting','Du venter til lunsj'], r:0, f:'I sikkerhetssituasjoner er kort og tydelig best.' },
        { q:'Hvorfor bør du gjenta en bestilling som en kunde gir deg på telefon?', a:['For å unngå misforståelser om antall, tid og sted','For å trekke ut samtalen','Fordi kunden ikke hører','Det bør du ikke'], r:0, f:'Det er lett å høre feil på telefon.' },
        { q:'Du lover kunden å ringe tilbake innen en time, men får ikke svar fra terminalen. Hva gjør du?', a:['Ringer kunden som avtalt og forteller hvor saken står','Venter til du har svar, uansett hvor lang tid det tar','Glemmer det','Sender en emoji'], r:0, f:'Hold det du lover – også når du ikke har hele svaret.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder samtalen', sp:[
        { q:'Hvorfor kan fagspråk både hjelpe og skade kommunikasjonen?', a:['Det gjør det raskt og presist mellom kolleger, men kan gjøre at kunder ikke forstår','Fagspråk skader alltid','Fagspråk hjelper alltid','Det har ingen betydning'], r:0, f:'Det avgjørende er hvem mottakeren er.' },
        { q:'En kunde klager urimelig mye. Hva er den mest profesjonelle holdningen?', a:['Holde deg rolig og saklig, uansett hvordan kunden oppfører seg','Klage tilbake','Le av kunden','Legge på med en gang'], r:0, f:'Du representerer bedriften. Ved trusler eller sjikane kan du avslutte og si fra til leder.' },
        { q:'Hva er den største fordelen med å oppsummere på slutten av en samtale?', a:['Begge vet hva som er avtalt, og misforståelser blir oppdaget før det er for sent','Samtalen blir lengre','Kunden blir imponert','Det er påbudt'], r:0, f:'Oppsummering er en enkel form for kvalitetssikring.' },
        { q:'Hvorfor er tonen ofte viktigere enn ordene når du snakker med en sint kunde?', a:['Fordi en rolig og vennlig tone kan dempe situasjonen, mens en irritert tone gjør den verre','Fordi ord ikke betyr noe','Fordi kunden ikke hører ordene','Det er den ikke'], r:0, f:'Folk reagerer sterkt på hvordan noe blir sagt.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Rollespill: Den forsinkede pallen', q:'Jobb i par. Den ene er kunde som har ventet på en pall i to dager. Den andre jobber i kundeservice i Ryfylke Nærfrakt. Spill samtalen, og bytt roller. Skriv etterpå ned hva som fungerte.', punkter:[
        'Hvordan dere åpnet samtalen',
        'Hvordan dere viste forståelse',
        'Hvilken løsning dere kom fram til',
        'Hvordan dere oppsummerte',
        'Én ting dere vil gjøre annerledes neste gang'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'E-post og SMS i jobben',
    kort: 'Hvordan du skriver korte, høflige og tydelige meldinger til kunder og kolleger – med emnefelt, hilsen og signatur.',
    bok: 'NDLA: «Skriftlig kommunikasjon – ekstern» og «– intern»',
    mal: ['skrive en profesjonell e-post med emnefelt, hilsen, kort innhold og signatur','tilpasse tone og ordvalg til en kunde eller en kollega','vurdere og forbedre en melding som er uklar eller uhøflig'],
    punkter: [
      'Når du skriver til en kunde eller leverandør, <b>representerer du bedriften</b>. Det du skriver, gir et inntrykk av hele firmaet.',
      'En god e-post har <b>emnefelt</b> som sier hva det gjelder, en <b>hilsen</b> («Hei, Kari»), <b>kort innhold</b> med det viktigste først, en <b>avslutning</b> og <b>signatur</b> med navn og firma.',
      'Skriv <b>kort og tydelig</b>. Ett tema per e-post. Bruk avsnitt.',
      'I <b>SMS</b> til kunder er du like profesjonell: hilsen, tydelig beskjed (for eksempel tid for levering) og navn eller firma.',
      'Vær forsiktig med <b>emojier, forkortelser og store bokstaver</b>. STORE BOKSTAVER oppfattes som roping.',
      '<b>Interne</b> meldinger til kolleger kan være kortere og bruke fagord. De skal likevel være høflige og presise.',
      'Les gjennom før du sender: Er det <b>riktig mottaker</b>? Er det <b>skrivefeil</b>? Kan meldingen misforstås?',
      'Det du skriver, kan bli lagret og videresendt. Skriv aldri noe du ikke ville sagt til personen ansikt til ansikt.'
    ],
    ekstra: TLL3('I TLL kap 3 ser du hvorfor informasjon er den viktigste servicen når noe går galt i en leveranse.', 't3'),
    ndla: [N.ekstern, N.intern, N.epost, N.formelt],
    arbeidsbok: 'Ingen arbeidsbok – bruk NDLA',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Les før du sender', tekst:['En melding sendt i sinne kan ikke hentes tilbake.','Mange har angret på en e-post de skrev raskt mens de var irritert.','Fem sekunder ekstra før du trykker «send» er ofte det smarteste du gjør den dagen.'], sporsmal:['Har du sendt en melding du angret på? Hva skjedde?','Hva kan du gjøre når du er sint og skal svare på en melding?'], handling:'Les gjennom den neste meldingen du sender i dag én gang ekstra før du trykker «send».' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: e-post og SMS', kort:[
        ['Emnefelt','Kort tittel som sier hva e-posten handler om.'],
        ['Hilsen','Åpningen av meldingen, for eksempel «Hei, Kari».'],
        ['Signatur','Navn, stilling, firma og kontaktinfo nederst i e-posten.'],
        ['Ekstern kommunikasjon','Kommunikasjon med folk utenfor bedriften.'],
        ['Intern kommunikasjon','Kommunikasjon med kolleger.'],
        ['Kopi (kopi til)','Å sende e-posten til flere som skal være orientert.'],
        ['Vedlegg','En fil som sendes med e-posten.'],
        ['Formell tone','Høflig og saklig språk.'],
        ['Uformell tone','Mer avslappet språk, som mellom venner.'],
        ['Korrektur','Å lese gjennom og rette feil før du sender.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Den gode e-posten', sp:[
        { q:'Hva skal stå i emnefeltet?', a:['Kort hva e-posten handler om','Hele innholdet','Ingenting','Bare navnet ditt'], r:0, f:'Emnefeltet hjelper mottakeren å forstå og finne igjen e-posten.' },
        { q:'Hva er en signatur i en e-post?', a:['Navn, firma og kontaktinfo nederst','En håndskrevet underskrift','Et vedlegg','En emoji'], r:0, f:'Signaturen forteller hvem du er og hvordan du kan nås.' },
        { q:'Hva oppfattes STORE BOKSTAVER ofte som?', a:['Roping','Høflighet','Viktig informasjon som alle liker','Ingenting'], r:0, f:'Unngå store bokstaver i hele ord og setninger.' },
        { q:'Hvor bør det viktigste stå i en e-post til en travel kunde?', a:['Først','Sist','I et vedlegg','I emnefeltet bare'], r:0, f:'Det viktigste først – da får mottakeren med seg poenget selv om hen bare leser starten.' },
        { q:'Hva bør du gjøre før du trykker «send»?', a:['Lese gjennom og sjekke mottaker og skrivefeil','Ingenting','Legge til flest mulig emojier','Sende til alle i firmaet'], r:0, f:'Korrektur hindrer pinlige feil og misforståelser.' },
        { q:'Hvem representerer du når du skriver til en kunde i jobbsammenheng?', a:['Bedriften','Bare deg selv','Skolen','Ingen'], r:0, f:'Kunden ser meldingen din som en melding fra firmaet.' }
      ]},
      { type:'order', id:'t2-o1', nivaa:1, tittel:'Bygg opp e-posten', instr:'Sett delene i en e-post til en kunde i riktig rekkefølge.', steg:[
        'Emnefelt: «Levering av bestilling 4471»',
        'Hilsen: «Hei, Kari»',
        'Det viktigste først: når leveringen kommer',
        'Nødvendige detaljer: antall paller og hva kunden må gjøre',
        'Avslutning: «Ta gjerne kontakt hvis du har spørsmål.»',
        'Signatur: navn, firma og telefonnummer'
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Skriv bedre', sp:[
        { q:'Hvilken SMS til en kunde er best?', a:['«Hei! Pakken din leveres i dag mellom 12 og 14. Hilsen Ryfylke Nærfrakt»','«kommer snart :)»','«PAKKA KOMMER I DAG»','«Er du hjemme eller?»'], r:0, f:'Den er høflig, konkret og sier hvem den er fra.' },
        { q:'Hvilket emnefelt er best i en e-post om en skadet pall?', a:['«Skade på pall – sending 4471, 3. desember»','«Hei»','«Viktig!!!»','«Spørsmål»'], r:0, f:'Konkret emne gjør det lett å forstå og finne igjen saken.' },
        { q:'Du er irritert på en leverandør som har sendt feil vare for tredje gang. Hva gjør du?', a:['Venter litt, skriver saklig hva som er feil og hva du trenger, og leser gjennom før du sender','Skriver med en gang mens du er sint','Bruker store bokstaver for å vise at det er alvorlig','Sender en sint emoji'], r:0, f:'En saklig melding gir oftere en god løsning.' },
        { q:'En kollega spør i en melding om bil 12 er lastet. Hva er et godt internt svar?', a:['«Ja, bil 12 er lastet med seks paller og klar til avgang.»','«jepp»','«Hvorfor spør du?»','«Vet ikke, spør noen andre»'], r:0, f:'Kort, presist og med den informasjonen kollegaen trenger.' },
        { q:'Hva er problemet med denne e-posten til en ny kunde: «Yo! Bilen er sein pga. kø lol»?', a:['Tonen er for uformell, og forkortelsene kan virke uprofesjonelle','Den er for lang','Den er for formell','Ingenting'], r:0, f:'Til en kunde bør tonen være vennlig, men profesjonell.' },
        { q:'Når bør du sette en kollega på kopi i en e-post til en kunde?', a:['Når kollegaen må vite om saken eller skal følge den opp','Alltid, til alle kolleger','Aldri','Bare når du er sint'], r:0, f:'Kopi brukes når noen trenger informasjonen – ikke for å spamme.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder meldingen', sp:[
        { q:'Hvorfor bør du ikke skrive noe i en jobb-e-post som du ikke ville sagt ansikt til ansikt?', a:['Fordi e-post kan lagres, videresendes og leses av andre enn den du tenkte på','Fordi e-post blir slettet','Fordi ingen leser e-post','Det spiller ingen rolle'], r:0, f:'Skriftlig kommunikasjon er dokumentasjon.' },
        { q:'Hva er den beste begrunnelsen for å skrive det viktigste først?', a:['Mottakeren får med seg poenget selv om hen bare leser de første linjene','Det ser pent ut','Det er regel i alle språk','Det er tilfeldig'], r:0, f:'Mange leser e-post raskt, ofte på mobilen.' },
        { q:'Hvorfor kan en melding med «Ok.» bli oppfattet som sur?', a:['Fordi en veldig kort melding uten hilsen kan virke kald når mottakeren ikke ser ansiktet ditt','Fordi «ok» er et stygt ord','Fordi punktum er forbudt','Den kan ikke det'], r:0, f:'Uten kroppsspråk blir små detaljer i teksten viktige.' },
        { q:'Hva er det viktigste å sjekke før du sender en e-post med vedlegg til en kunde?', a:['At det er riktig mottaker og riktig vedlegg','At fonten er fin','At det er mange mottakere','At du har brukt emojier'], r:0, f:'Feil mottaker eller feil fil kan avsløre informasjon om andre kunder.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Skriv om e-posten', vis:'<div class="panel"><b>Originalen:</b><br>«emne: (tomt)<br>hei. bilen kom ikke fram i går pga. noe tull på terminalen. vet ikke når den kommer. sorry. mvh lars»</div>', q:'Skriv om e-posten over slik at den blir profesjonell. Lars jobber i Ryfylke Nærfrakt, og kunden er en byggevarehandel som ventet på en levering. Lag også emnefelt.', punkter:[
        'Et konkret emnefelt',
        'Hilsen og kort forklaring av hva som har skjedd',
        'Hva bedriften gjør nå, og når kunden får mer informasjon',
        'En saklig beklagelse uten å skylde på andre',
        'Signatur med navn, firma og telefonnummer'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Avviksmelding og rapport',
    kort: 'Hvordan du skriver en saklig avviksmelding eller kort rapport med tid, sted, hva som skjedde og hva som ble gjort.',
    bok: 'NDLA: «Slik skriver du en rapport»',
    mal: ['forklare hva en avviksmelding og en rapport skal inneholde','skrive saklig, presist og i første person','vurdere og forbedre en melding ut fra faglige kriterier'],
    punkter: [
      'En <b>rapport</b> gir saklig informasjon om noe som har skjedd eller et arbeid som er gjort. En <b>avviksmelding</b> er en kort rapport om noe som ikke gikk som planlagt.',
      'Leseren trenger <b>korrekt og nyttig informasjon</b>. Vær nøyaktig med <b>dato, tid, sted og navn</b>.',
      'Skriv i <b>første person</b> («jeg» eller «vi»), <b>saklig</b> og forholdsvis kort – men ta med alt som er viktig.',
      'En god avviksmelding svarer på: <b>Hva</b> skjedde? <b>Når</b> og <b>hvor</b>? <b>Hvem</b> var involvert? Hva ble gjort med en gang (<b>strakstiltak</b>)? Hva kan hindre at det skjer igjen (<b>forslag til tiltak</b>)?',
      'Skill mellom det du <b>så</b> (fakta) og det du <b>tror</b> (vurdering). Skriv «Jeg så at …», ikke «Han var sikkert uforsiktig».',
      'Mange bedrifter har faste <b>skjema</b> for avvik. Det gjør det enkelt å få med alt.',
      'En avviksmelding handler om å <b>lære og forbedre</b>, ikke om å finne syndebukker.'
    ],
    ekstra: AVVIK + TLL3('I TLL kap 3 lærer du hvorfor skadet gods skal stoppes og meldes, og hvordan avvik påvirker kunden.', 't6'),
    ndla: [N.rapport, N.intern, N.mote],
    arbeidsbok: 'Ingen arbeidsbok – bruk NDLA',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Feil er gull verdt', tekst:['På gode arbeidsplasser blir feil meldt – ikke gjemt.','Hver avviksmelding er en sjanse til å hindre at noen blir skadet neste gang.','Den som tør å skrive «jeg gjorde en feil», viser at hen er voksen og til å stole på.'], sporsmal:['Hvorfor tror du noen lar være å melde avvik?','Hva kan en leder gjøre for at folk tør å melde?'], handling:'Tenk på én ting som gikk galt i praksis eller på skolen, og skriv det som en avviksmelding med de seks spørsmålene.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: avvik og rapport', kort:[
        ['Rapport','Saklig tekst om noe som har skjedd eller et arbeid som er gjort.'],
        ['Avviksmelding','Kort rapport om noe som ikke gikk som planlagt.'],
        ['Avvik','Når noe ikke er som det skal, for eksempel skade, feil eller nesten-ulykke.'],
        ['Strakstiltak','Det du gjør med en gang for å hindre mer skade.'],
        ['Forebyggende tiltak','Det som kan hindre at det skjer igjen.'],
        ['Saklig','Holder seg til fakta, uten følelser og beskyldninger.'],
        ['Første person','Å skrive «jeg» eller «vi».'],
        ['Fakta','Det du faktisk har sett eller vet.'],
        ['Vurdering','Din mening eller tolkning av det som skjedde.'],
        ['Nesten-ulykke','En hendelse som kunne ført til skade, men ikke gjorde det.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Hva skal med?', sp:[
        { q:'Hva er en avviksmelding?', a:['En kort rapport om noe som ikke gikk som planlagt','En jobbsøknad','En reklame','En faktura'], r:0, f:'Avviksmeldinger brukes til å lære og forbedre.' },
        { q:'I hvilken person skrives en rapport?', a:['Første person – jeg eller vi','Tredje person – han eller hun','Andre person – du','Det spiller ingen rolle'], r:0, f:'Du skriver om det du selv har sett og gjort.' },
        { q:'Hva er et strakstiltak?', a:['Det du gjør med en gang for å hindre mer skade','Et tiltak neste år','En straff','En pause'], r:0, f:'For eksempel å sette en skadet pall til side.' },
        { q:'Hvilken opplysning må alltid med i en avviksmelding?', a:['Dato og tid','Favorittfargen din','Lønna di','Været i går'], r:0, f:'Tid, sted og hva som skjedde er grunnleggende.' },
        { q:'Hva betyr det å skrive saklig?', a:['Å holde seg til fakta uten beskyldninger','Å skrive langt','Å skrive morsomt','Å skrive med store bokstaver'], r:0, f:'Saklige meldinger er lettere å bruke til forbedring.' },
        { q:'Hva er hovedformålet med avviksmeldinger?', a:['Å lære og hindre at det skjer igjen','Å finne noen å straffe','Å fylle opp permer','Å gi lederen noe å gjøre'], r:0, f:'Avvik er en kilde til læring.' }
      ]},
      { type:'sort', id:'t3-s1', nivaa:2, tittel:'Fakta eller vurdering?', instr:'Sorter setningene. Hva er fakta du har sett, og hva er en vurdering?', kat:['Fakta','Vurdering'], items:[
        ['Pallen hadde knust hjørne da jeg kom kl. 07.40.',0,'Det du har sett, med tid.'],
        ['Fem esker var knust.',0,'Konkret og målbart.'],
        ['Jeg ga beskjed til skiftleder kl. 07.45.',0,'Det du gjorde.'],
        ['Pallen sto i port 4.',0,'Sted.'],
        ['Han som losset i går, var sikkert uforsiktig.',1,'En gjetning om noen andre.'],
        ['Rutinene på terminalen er elendige.',1,'En mening uten konkrete fakta.'],
        ['Det var nok for glatt.',1,'En antakelse.'],
        ['Dette skjer alltid på fredager.',1,'En generalisering.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Skriv avviket', sp:[
        { q:'Hvilken setning passer best i en avviksmelding?', a:['«Kl. 07.40 oppdaget jeg at pallen med fliser i port 4 hadde knust hjørne.»','«Noen har ødelagt en pall igjen.»','«Pallen var helt ødelagt, typisk!»','«Det skjedde noe med en pall.»'], r:0, f:'Den har tid, sted og konkret beskrivelse.' },
        { q:'Du kom nesten borti en kollega med trucken fordi det sto en pall i gangen. Skal du melde det?', a:['Ja, som nesten-ulykke, slik at gangen kan holdes fri','Nei, det skjedde jo ingenting','Bare hvis noen så det','Nei, det er pinlig'], r:0, f:'Nesten-ulykker er viktige å melde for å hindre ekte ulykker.' },
        { q:'Hva mangler i denne meldingen: «Fant knust pall. Satte den til side.»?', a:['Dato, tid, sted, hvilken sending og hvem som meldte','Ingenting','En emoji','Lønna di'], r:0, f:'Uten disse opplysningene er det vanskelig å følge opp.' },
        { q:'Hvilket forslag til tiltak er best?', a:['«Paller med tungt gods bør ikke stables, og vi bør minne om rutinen på morgenmøtet.»','«Folk må skjerpe seg.»','«Det er ledelsens problem.»','«Ingenting kan gjøres.»'], r:0, f:'Et godt tiltak er konkret og mulig å gjennomføre.' },
        { q:'Hvorfor er det lurt å ta bilder av skaden?', a:['Det dokumenterer hvordan skaden så ut, og hjelper med erstatning og oppfølging','Det er morsomt','For å legge det ut på sosiale medier','Det er ikke lurt'], r:0, f:'Bilder er god dokumentasjon. Del dem bare internt.' },
        { q:'Du gjorde selv en feil som førte til avviket. Hva skriver du?', a:['Hva som skjedde, saklig og ærlig, også din egen del','Ingenting om deg selv','At det var noen andre','At ingenting skjedde'], r:0, f:'Ærlighet gjør at bedriften kan lære. Avvik handler ikke om straff.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder rapporten', sp:[
        { q:'Hvorfor bør du skille mellom fakta og vurderinger i en avviksmelding?', a:['Fordi leseren må vite hva som faktisk skjedde før man vurderer årsaker og tiltak','Fordi vurderinger er forbudt','Fordi fakta er kjedelig','Det er ikke viktig'], r:0, f:'Blandes det sammen, kan man trekke feil konklusjoner.' },
        { q:'Hva kan skje på en arbeidsplass der folk ikke tør å melde avvik?', a:['Små feil gjentar seg og kan til slutt føre til alvorlige ulykker','Ingenting','Det blir tryggere','Det blir færre feil'], r:0, f:'Åpenhet om feil er grunnlaget for sikkerhet.' },
        { q:'En avviksmelding er skrevet slik: «Lastebilen kom for sent igjen. Sjåføren er alltid treg.» Hva er den beste tilbakemeldingen?', a:['Den mangler tid og fakta, og inneholder en beskyldning. Skriv hva som skjedde, når, og hvilke følger det fikk','Den er helt fin','Den er for lang','Den bør ha flere utropstegn'], r:0, f:'Tilbakemeldinger skal bygge på faglige kriterier.' },
        { q:'Hvorfor bruker mange bedrifter faste skjemaer for avvik?', a:['Så alle får med de samme viktige opplysningene, og meldingene blir lette å sammenligne','For å lage mer papirarbeid','Fordi ingen kan skrive','Fordi det er pent'], r:0, f:'Skjema sikrer kvalitet og gjør oppfølging enklere.' }
      ]},
      { type:'reflect', id:'t3-r1', nivaa:3, tittel:'Skriv en avviksmelding', q:'Skriv en avviksmelding om denne hendelsen: Under lasting på terminalen i Ryfylke Nærfrakt veltet en pall med malingsspann fordi strekkfilmen hadde løsnet. To spann sprakk, og maling rant ut på gulvet. Ingen ble skadet. Bruk eksemplet over som modell, men skriv med egne ord.', punkter:[
        'Dato, tid, sted og hvem som melder',
        'Saklig beskrivelse av hva som skjedde',
        'Strakstiltak (for eksempel sikring av området og opprydding)',
        'Forslag til tiltak som kan hindre at det skjer igjen',
        'Les gjennom og rett skrivefeil før du leverer'
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'C-01', tittel: 'Fagspråk: forklar en arbeidsoppgave',
    kort: 'Hvordan du bruker fagspråk til å forklare og dokumentere en arbeidsoppgave – muntlig i en fagsamtale og skriftlig i en arbeidsbeskrivelse.',
    bok: 'NDLA: «Beskriv en arbeidsoppgave i programfaget ditt»',
    mal: ['bruke riktige fagord når du forklarer en arbeidsoppgave','beskrive en arbeidsprosess steg for steg slik at andre kan gjøre den etter deg','forklare fagord for noen som ikke kan faget'],
    punkter: [
      '<b>Fagspråk</b> er ordene og uttrykkene i yrket ditt, for eksempel <i>kolli, plukkordre, surring, friksjon, fraktbrev</i>. Fagspråk gjør kommunikasjonen presis.',
      'Når du forklarer en <b>arbeidsprosess</b>, går du <b>steg for steg</b> i riktig rekkefølge. Bruk ord som <i>først, deretter, så, til slutt</i>.',
      'Fortell også <b>hvorfor</b> du gjør hvert steg – særlig når det handler om sikkerhet.',
      'Tilpass forklaringen: En sensor eller kollega forstår fagord. En kunde eller ny lærling trenger at du <b>forklarer</b> dem.',
      'I en <b>fagsamtale</b> (for eksempel til eksamen eller fagprøve) viser du hva du kan ved å bruke fagord riktig, forklare valgene dine og svare på spørsmål.',
      'En skriftlig <b>arbeidsbeskrivelse</b> har overskrift, utstyr/hjelpemidler, steg i nummerert rekkefølge, HMS og kontroll til slutt.',
      'Det gir god trening å forklare samme oppgave to ganger: én gang til en fagperson og én gang til noen som aldri har vært på et lager.'
    ],
    ndla: [N.beskriv, N.presentasjon, N.fagsamtale],
    arbeidsbok: 'Ingen arbeidsbok – bruk NDLA',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Du kan mer enn du tror', tekst:['Du vet allerede mye som andre ikke vet: hvordan en truck kontrolleres, hvordan en pall sikres, hva en plukkordre er.','Når du forklarer det for andre, merker du hvor mye du faktisk kan.','Å kunne forklare faget sitt er et tegn på at man er blitt fagarbeider.'], sporsmal:['Hvilken arbeidsoppgave kan du best?','Hvem i familien din ville blitt overrasket over hva du kan?'], handling:'Forklar én arbeidsoppgave for noen hjemme denne uka – uten å bruke fagord de ikke forstår.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: fagspråk', kort:[
        ['Fagspråk','Ord og uttrykk som brukes i et bestemt yrke.'],
        ['Arbeidsprosess','Stegene i en arbeidsoppgave fra start til slutt.'],
        ['Arbeidsbeskrivelse','Skriftlig forklaring av hvordan en arbeidsoppgave gjøres.'],
        ['Fagsamtale','Samtale der du viser fagkunnskap, for eksempel til eksamen.'],
        ['Rekkefølgeord','Ord som først, deretter, så og til slutt.'],
        ['Begrunnelse','Forklaring på hvorfor du gjør noe.'],
        ['Dokumentere','Å vise skriftlig, med bilder eller film hva du har gjort.'],
        ['Målgruppe','De du forklarer eller skriver for.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Fagspråk', sp:[
        { q:'Hva er fagspråk?', a:['Ord og uttrykk som brukes i et bestemt yrke','Slang blant venner','Et fremmedspråk','Dialekt'], r:0, f:'Fagspråk gjør kommunikasjonen presis mellom fagfolk.' },
        { q:'Hvilket ord er et fagord i TLL?', a:['Surring','Kos','Fredag','Bursdag'], r:0, f:'Surring er en metode for lastsikring.' },
        { q:'Hvilke ord hjelper deg å forklare i riktig rekkefølge?', a:['Først, deretter, så, til slutt','Kanskje, sikkert, nok','Og, eller, men','Ja, nei'], r:0, f:'Rekkefølgeord gjør forklaringen lett å følge.' },
        { q:'Hva er en fagsamtale?', a:['En samtale der du viser fagkunnskap','En samtale om fotball','En klage','En telefonsamtale med en venn'], r:0, f:'Fagsamtaler brukes blant annet til eksamen og fagprøve.' },
        { q:'Hvorfor bør du forklare hvorfor du gjør et steg?', a:['Det viser at du forstår, og det gjør arbeidet tryggere','Det tar lengre tid','Det er påbudt','Det bør du ikke'], r:0, f:'Begrunnelser viser kompetanse – særlig om sikkerhet.' },
        { q:'Hva bør du gjøre når du forklarer en arbeidsoppgave til noen som ikke kan faget?', a:['Forklare fagordene du bruker','Bruke flest mulig fagord','Snakke fort','Hoppe over sikkerheten'], r:0, f:'Tilpass forklaringen til målgruppen.' }
      ]},
      { type:'order', id:'t4-o1', nivaa:2, tittel:'Arbeidsbeskrivelse: daglig kontroll av truck', instr:'Sett stegene i en arbeidsbeskrivelse for daglig kontroll av en motvektstruck i riktig rekkefølge.', steg:[
        'Gå rundt trucken og se etter skader og lekkasjer',
        'Kontroller gafler, kjeder og mast',
        'Sjekk dekk, lys og varselsignaler',
        'Sett deg i førersetet, ta på setebeltet og test bremser og styring',
        'Test løft, senk og tilt uten last',
        'Fyll ut sjekklisten og meld fra om feil før bruk'
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Forklar for riktig mottaker', sp:[
        { q:'Du forklarer plukk for en ny lærling. Hvilken setning er best?', a:['«Først leser du plukkordren – det er lista over varene kunden har bestilt.»','«Ta ordren og kjør.»','«Bare plukk, det er lett.»','«Spør noen andre.»'], r:0, f:'Du bruker fagordet og forklarer det.' },
        { q:'Til en sensor i fagsamtalen: Hva er best?', a:['«Jeg valgte direktesurring fordi lasten har gode festepunkter, og friksjonen er lav.»','«Jeg surret den.»','«Det var bare sånn.»','«Læreren sa det.»'], r:0, f:'Fagord + begrunnelse viser kompetanse.' },
        { q:'Hva mangler i denne arbeidsbeskrivelsen: «Kjør pallen inn i bilen.»?', a:['Steg, utstyr, HMS og kontroll','Ingenting','En emoji','Navnet på sjefen'], r:0, f:'En arbeidsbeskrivelse skal kunne følges av andre.' },
        { q:'Hvorfor er det lurt å filme eller ta bilder når du dokumenterer en arbeidsoppgave?', a:['Det viser tydelig hva du har gjort og hvordan','For å legge det ut på nett','For å slippe å skrive','Det er ikke lurt'], r:0, f:'Bilder og film er god dokumentasjon. Pass på personvern.' },
        { q:'Du skal forklare lastsikring for en kunde som lurer på hvorfor pallen må festes. Hva sier du?', a:['«Vi fester lasten så den ikke flytter seg når bilen bremser eller svinger.»','«Det er pga. friksjonskoeffisient og lastsikringsforskrift.»','«Fordi vi må.»','«Det skjønner du ikke.»'], r:0, f:'Forklar med vanlige ord til en kunde.' },
        { q:'Hva viser best at du har forstått en arbeidsoppgave?', a:['At du kan forklare den steg for steg og begrunne valgene','At du kan ramse opp fagord','At du har gjort den én gang','At du har lest om den'], r:0, f:'Forståelse viser seg i forklaringen.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder forklaringen', sp:[
        { q:'Hvorfor kan for mye fagspråk gjøre en forklaring dårligere?', a:['Fordi mottakeren kan miste tråden hvis hen ikke kjenner ordene','Fordi fagspråk alltid er feil','Fordi fagspråk er ulovlig','Det kan det ikke'], r:0, f:'Fagspråk er et verktøy. Det må passe mottakeren.' },
        { q:'En elev forklarer en lasteoperasjon riktig, men hopper over HMS. Hva er den beste tilbakemeldingen?', a:['Forklaringen er god, men mangler sikkerhetstiltakene, som er en viktig del av arbeidsprosessen','Den er perfekt','Den er for kort','HMS er ikke viktig'], r:0, f:'I yrkesfag er HMS en del av faglig kvalitet.' },
        { q:'Hvorfor er det god trening å forklare samme oppgave både for en fagperson og en lekmann?', a:['Du må tenke gjennom både fagord og hverdagsspråk, og ser om du virkelig forstår oppgaven','Det er dobbelt så morsomt','Det tar mindre tid','Det er ingen fordel'], r:0, f:'Å kunne bytte mellom fagspråk og hverdagsspråk er en viktig ferdighet.' },
        { q:'Hva er den viktigste grunnen til at arbeidsbeskrivelser bruker nummererte steg?', a:['Andre skal kunne følge dem i riktig rekkefølge uten å gjette','De ser penere ut','Det er kortere','De trenger ikke tekst'], r:0, f:'Rekkefølgen er avgjørende i mange arbeidsprosesser.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:3, tittel:'Lag en arbeidsbeskrivelse', q:'Velg en arbeidsoppgave fra TLL (for eksempel ordreplukk, lasting av en pall eller daglig kontroll av truck). Skriv en arbeidsbeskrivelse som en ny lærling kan følge. Bytt med en medelev, gi hverandre tilbakemelding, og forbedre teksten din.', punkter:[
        'Overskrift og formål',
        'Utstyr og hjelpemidler',
        'Nummererte steg med begrunnelse der det trengs',
        'HMS og kontroll til slutt',
        'Hva du endret etter tilbakemeldingen'
      ]}
    ]
  }
  ]
});
})();
