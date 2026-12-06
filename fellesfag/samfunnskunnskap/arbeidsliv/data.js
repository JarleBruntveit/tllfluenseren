/* =====================================================================
   SAMFUNNSKUNNSKAP – Arbeidslivet i Norge (fellesfag, yrkesfag Vg2 TLL)
   Alle tekster, oppgaver og eksempler er egenprodusert for TLLfluenseren.
   Faglig grunnlag: NDLA Samfunnskunnskap og NDLA Bransjelære TP-TOL (CC BY-SA – lenket til, ikke kopiert),
   Utdanningsdirektoratet (SAK01-01) og Bransjelære kap 10 på TLLfluenseren.
   Personer og firma i oppgavene er oppdiktet (Ryfylke Nærfrakt AS går igjen fra Bransjelære).
   Bruker den felles motoren i /transport-logistikk-lofteoperasjoner/felles/.
   Tverrfaglig kobling: Bransjelære kap 10 (/bransjelaere/kap10/).
   ===================================================================== */
(function(){
TLL.FAG = TLL.FAG || { id: 'samfunnskunnskap', navn: 'Samfunnskunnskap' };
const N = {
  emne:      ['Økonomi, arbeids- og samfunnsliv', 'https://ndla.no/e/samfunnskunnskap/okonomi-arbeids--og-samfunnsliv/aa49c16d7b', 'Emne'],
  organisering:['Organisering av samfunns- og arbeidslivet', 'https://ndla.no/e/samfunnskunnskap/organisering-av-samfunns--og-arbeidslivet/a11bff7d43', 'Fagstoff'],
  nordisk:   ['Den nordiske samfunnsmodellen', 'https://ndla.no/e/samfunnskunnskap/den-nordiske-samfunnsmodellen/861a4e0561', 'Fagstoff'],
  naering:   ['Næringsgrunnlag, innovasjon og teknologi', 'https://ndla.no/e/samfunnskunnskap/naringsgrunnlag-innovasjon-og-teknologi/5807cf6827', 'Emne'],
  trepart:   ['Trepartssamarbeidet', 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/trepartssamarbeidet/622638a8b7', 'Fagstoff'],
  fagforening:['Hvilken fagforening passer for meg?', 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/hvilken-fagforening-passer-for-meg/e64a9a8573', 'Film'],
  stedAVaere:['Jobben – et sted å være', 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/jobben---et-sted-a-vare/b74a5d4e17', 'Fagstoff'],
  ulikhet:   ['Ulikheter og utenforskap', 'https://ndla.no/e/samfunnskunnskap/ulikheter-og-utenforskap/2de933d7cc', 'Emne'],
  ekNaering: ['Elevkanalen: Næringer (Samfunnskunnskap VGO)', 'https://www.elevkanalen.no/fag/989/produkt/2077/del/18379/underkapittel/13908', 'Elevkanalen · Feide'],
  ekTeknologi:['Elevkanalen: Teknologi og innovasjon («Robotene kommer»)', 'https://www.elevkanalen.no/fag/989/produkt/2077/del/18379/underkapittel/13901', 'Elevkanalen · Feide'],
  ekOkonomi: ['Elevkanalen: Norsk økonomi', 'https://www.elevkanalen.no/fag/989/produkt/2077/del/18379/underkapittel/26081', 'Elevkanalen · Feide'],
  bl10:      ['Bransjelære kap 10 på TLLfluenseren', '/bransjelaere/kap10/', 'Bransjelære']
};

/* ---------- Tverrfaglig kobling til Bransjelære ---------- */
const BL = (tekst, tema) => `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med Bransjelære.</b> ${tekst} <a href="/bransjelaere/kap10/${tema ? '#/' + tema : ''}">Gå til Bransjelære kap 10 →</a></div>`;
const EK = `<p class="small muted" style="margin-top:6px">Lenker merket «Elevkanalen» krever at du logger inn med Feide fra skolen din.</p>`;

TLL.registrer({
  id: 'sak-arbeidsliv',
  fag: 'Samfunnskunnskap',
  nr: 1,
  kortnavn: 'Arbeidsliv',
  prove: false,
  ressursomrade: false,
  tittel: 'Arbeidslivet i Norge',
  ingress: 'Hvordan arbeidslivet i Norge har endret seg, hvem partene i arbeidslivet er, hva den nordiske modellen er – og hvilke utfordringer den møter. Med eksempler fra lager, terminal og transport.',
  kompetansemal: [
    { kode: 'SAK01-01 · Samfunnskunnskap', tekst: 'utforske og beskrive hvordan organiseringen av samfunnet og arbeidslivet i Norge har endret seg, og drøfte hvordan den nordiske samfunnsmodellen møter utfordringer enkeltpersoner og samfunnet står overfor' },
    { kode: 'SAK01-01 · Samfunnskunnskap', tekst: 'utforske og drøfte hvordan næringsgrunnlag, innovasjon og teknologi former og påvirker arbeidsliv og lokalsamfunn i Norge' }
  ],
  fotnote: 'Samfunnskunnskap · Arbeidsliv. Tekster, oppgaver og eksempler er egenprodusert. Personer og firma i oppgavene er oppdiktet. Fagstoff fra NDLA er lenket til, ikke kopiert. Elevkanalen krever Feide-innlogging. Kompetansemål fra Utdanningsdirektoratet (NLOD). Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a>.',
  ressurser: {
    presentasjon: '',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Økonomi, arbeids- og samfunnsliv» på NDLA (Samfunnskunnskap)'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Arbeidslivet før og nå',
    kort: 'Hvordan arbeidslivet i Norge har endret seg – fra gårdsbruk og fabrikker til tjenester, teknologi og netthandel.',
    bok: 'NDLA: «Organisering av samfunns- og arbeidslivet»',
    mal: ['beskrive store endringer i arbeidslivet i Norge de siste hundre årene','forklare hvordan teknologi og innovasjon endrer jobbene i transport og logistikk','gi eksempler på hvordan næringsgrunnlaget former lokalsamfunnet ditt'],
    punkter: [
      'For hundre år siden jobbet mange i <b>primærnæringene</b>: jordbruk, fiske og skogbruk. Senere vokste <b>industrien</b>. I dag jobber de fleste i <b>tjenesteytende næringer</b>, som handel, helse, undervisning og transport.',
      'Arbeidstakerne organiserte seg i fagforeninger for å få bedre vilkår. Viktige seire var lovfestet <b>åttetimersdag i 1919</b> og <b>Hovedavtalen i 1935</b> mellom LO og arbeidsgiverne.',
      'Etter krigen bygde Norge ut <b>velferdsstaten</b>, og flere fikk utdanning. Fra 1970-tallet kom flere kvinner ut i arbeidslivet, og <b>oljen</b> ga nye jobber og store inntekter.',
      '<b>Næringsgrunnlaget</b> er det et sted lever av. I Rogaland er olje og gass, havbruk, landbruk og industri viktig – og alt dette trenger transport og logistikk.',
      '<b>Teknologi</b> endrer jobbene: Lagre får robotplukk og automatiske høylagre, sjåfører bruker digitale fraktbrev og ruteplanlegging, og batteri- og hydrogenbiler kommer.',
      '<b>Netthandel</b> gir flere små pakker, flere leveringer hjem til folk og nye jobber på terminaler og i distribusjon.',
      'Noen jobber forsvinner, andre kommer til. Derfor blir <b>livslang læring</b> og fagbrev stadig viktigere.'
    ],
    ekstra: EK,
    ndla: [N.organisering, N.naering, N.ekNaering, N.ekTeknologi],
    arbeidsbok: 'Ingen arbeidsbok – bruk NDLA og Elevkanalen',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Jobben din om 20 år', tekst:['Farfar til en av dagens sjåfører kjørte kanskje lastebil uten servostyring, radio og GPS.','Om 20 år kjører kanskje du en lastebil som nesten styrer seg selv. Men noen må fortsatt planlegge, kontrollere, sikre lasten og møte kunden.','De som er nysgjerrige på ny teknologi, blir de som får de beste jobbene.'], sporsmal:['Hvilken del av yrket ditt tror du blir automatisert først?','Hva tror du aldri kan erstattes av en maskin?'], handling:'Spør en voksen som har jobbet i mange år: Hva er den største endringen i jobben deres?' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: arbeidslivet endrer seg', kort:[
        ['Primærnæring','Næringer som henter ressurser fra naturen: jordbruk, fiske og skogbruk.'],
        ['Sekundærnæring','Industri og bygg – næringer som lager varer av råvarer.'],
        ['Tertiærnæring','Tjenesteytende næringer, som handel, transport, helse og undervisning.'],
        ['Næringsgrunnlag','Det et sted lever av, for eksempel olje, fiske eller industri.'],
        ['Innovasjon','En ny idé, et nytt produkt eller en ny måte å jobbe på som tas i bruk.'],
        ['Automatisering','At maskiner eller datasystemer gjør arbeid som mennesker gjorde før.'],
        ['Arbeiderbevegelsen','Arbeidstakere som organiserte seg i fagforeninger og partier for bedre vilkår.'],
        ['Åttetimersdagen','Lovfestet i 1919: normal arbeidsdag på åtte timer.'],
        ['Hovedavtalen','Avtale fra 1935 mellom LO og arbeidsgiverne om samarbeid og spilleregler.'],
        ['Livslang læring','Å fortsette å lære nytt gjennom hele arbeidslivet.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Fra før til nå', sp:[
        { q:'Hvor jobber de fleste i Norge i dag?', a:['I jordbruket','I tjenesteytende næringer','I fiskeriene','I gruvene'], r:1, f:'De fleste jobber i dag med tjenester som handel, helse, undervisning og transport.' },
        { q:'Hvilket år ble åttetimersdagen lovfestet i Norge?', a:['1814','1919','1945','2005'], r:1, f:'Åttetimersdagen kom i 1919 etter krav fra arbeiderbevegelsen.' },
        { q:'Hva er en primærnæring?', a:['Transport','Fiske','Bank','Butikk'], r:1, f:'Primærnæringer henter ressurser direkte fra naturen.' },
        { q:'Hva betyr automatisering?', a:['At maskiner gjør arbeid som mennesker gjorde før','At alle får bil','At alle jobber hjemme','At lønna går opp automatisk'], r:0, f:'Robotplukk på lager er et eksempel.' },
        { q:'Hvilken næring er spesielt viktig i Rogaland?', a:['Olje og gass','Gruvedrift i store kullgruver','Reindrift','Bilproduksjon'], r:0, f:'Rogaland har mange arbeidsplasser knyttet til olje og gass.' },
        { q:'Hva har netthandel ført til for transportbransjen?', a:['Flere små pakker og flere hjemleveringer','Færre pakker','Ingen endringer','At all transport går med fly'], r:0, f:'Netthandel gir mer pakkedistribusjon og nye jobber på terminaler.' }
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Hvilken næring?', instr:'Sorter jobbene etter næring.', kat:['Primærnæring','Sekundærnæring','Tertiærnæring'], items:[
        ['Fiskeoppdrett',0,'Henter ressurser fra naturen.'],
        ['Gårdsbruk med melkekyr',0,'Jordbruk er en primærnæring.'],
        ['Skogsarbeid',0,'Skogbruk er en primærnæring.'],
        ['Verft som bygger båter',1,'Industri lager varer.'],
        ['Fabrikk som lager fiskemel',1,'Foredling er industri.'],
        ['Lastebilsjåfør',2,'Transport er en tjeneste.'],
        ['Lagerarbeider på et tredjepartslager',2,'Logistikk er tjenesteyting.'],
        ['Sykepleier',2,'Helse er tjenesteyting.']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Endringer i praksis', sp:[
        { q:'Et lager i Sandnes innfører robotplukk. Hva er en sannsynlig følge for de ansatte?', a:['Noen oppgaver forsvinner, mens nye oppgaver med drift og vedlikehold av robotene kommer','Alle mister jobben','Ingenting endres','Lønna halveres automatisk'], r:0, f:'Teknologi fjerner noen oppgaver og skaper andre. Kompetanse blir viktig.' },
        { q:'Hvorfor trenger fiskeoppdrett i Ryfylke transport og logistikk?', a:['Fôr må fraktes inn og fisk må fraktes ut til kunder i hele verden','Det trenger det ikke','Fordi fisken svømmer selv til kundene','Bare for turister'], r:0, f:'Næringene i et lokalsamfunn skaper behov for transport.' },
        { q:'Hva har vært den viktigste årsaken til at færre jobber i jordbruket i dag enn før?', a:['Maskiner og ny teknologi gjør at færre folk produserer mer','At folk har sluttet å spise mat','At jordbruk er forbudt','At alle gårder er solgt til utlandet'], r:0, f:'Mekanisering gjorde at hver bonde kunne produsere mye mer.' },
        { q:'Ryfylke Nærfrakt tar i bruk digitale fraktbrev. Hva må sjåførene lære?', a:['Å bruke nettbrett eller app for kvittering og avvik','Ingenting','Å skrive på maskin','Å kjøre fortere'], r:0, f:'Ny teknologi krever ny kompetanse.' },
        { q:'Hvorfor ble fagforeningene viktige på 1900-tallet?', a:['Arbeidstakerne sto sterkere sammen og fikk bedre lønn, kortere arbeidsdag og tryggere arbeid','De skulle stoppe all industri','De skulle bestemme over staten','De hadde ingen betydning'], r:0, f:'Organisering ga makt til å forhandle fram bedre vilkår.' },
        { q:'Hvorfor blir fagbrev og videre læring viktigere i dag?', a:['Fordi jobbene endrer seg og krever mer kunnskap om utstyr, regler og teknologi','Fordi ingen jobber krever kunnskap lenger','Fordi alle må bli ingeniører','Fordi skolen sier det'], r:0, f:'Arbeidslivet etterspør folk som kan lære nytt.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Drøft endringene', sp:[
        { q:'Hva er den beste vurderingen av selvkjørende lastebiler for sjåføryrket?', a:['Noen kjøreoppgaver kan forsvinne på sikt, men det vil fortsatt trengs folk til lastesikring, kundekontakt, kontroll og vanskelige forhold','Alle sjåfører blir borte neste år','Teknologien vil aldri komme','Det har ingen betydning for yrket'], r:0, f:'Endringer skjer gradvis, og mange oppgaver krever menneskelig vurdering.' },
        { q:'Hvorfor kan en nedgang i oljenæringen få følger for en transportbedrift i Rogaland?', a:['Fordi mange transportoppdrag kommer fra olje- og leverandørindustrien','Fordi lastebiler bare går på olje fra Nordsjøen','Det har ingen følger','Fordi oljen er gratis'], r:0, f:'Næringene i en region henger sammen. Færre oppdrag ett sted gir færre oppdrag for transportørene.' },
        { q:'Hva er et argument for at teknologi kan gi et bedre arbeidsliv?', a:['Tunge og farlige løft kan overtas av maskiner, slik at færre blir skadet','Det blir ingen jobber','Alle får lavere lønn','Det blir flere arbeidsulykker'], r:0, f:'Teknologi kan gi tryggere og mindre slitsomme jobber.' },
        { q:'Hva er et argument for at teknologi kan gi utfordringer?', a:['Noen kan falle utenfor arbeidslivet hvis de ikke får mulighet til å lære det nye','Teknologi er alltid gratis','Det blir for lite arbeid for robotene','Ingen utfordringer finnes'], r:0, f:'Derfor er etter- og videreutdanning viktig for samfunnet.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Lokalsamfunnet mitt', q:'Velg kommunen du bor i eller går på skole i. Beskriv hva den lever av (næringsgrunnlaget), og drøft hvordan teknologi og innovasjon kan endre arbeidslivet der de neste 20 årene. Hvilke jobber i transport og logistikk tror du blir viktige?', punkter:[
        'Minst to næringer som er viktige i kommunen',
        'Hvordan næringene trenger transport og logistikk',
        'Minst ett eksempel på ny teknologi eller innovasjon',
        'Minst én fordel og én utfordring med endringene',
        'Din egen vurdering av hvilke fagarbeidere det blir behov for'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Partene i arbeidslivet',
    kort: 'Hvem arbeidstakernes og arbeidsgivernes organisasjoner er, hva lønnsoppgjøret er, og hvordan staten er med i trepartssamarbeidet.',
    bok: 'Bransjelære kap 10.6–10.7 · NDLA: «Trepartssamarbeidet»',
    mal: ['nevne de viktigste organisasjonene for arbeidstakere og arbeidsgivere','forklare hva som skjer i et lønnsoppgjør','forklare hva trepartssamarbeidet er'],
    punkter: [
      'Arbeidstakere organiserer seg i <b>fagforeninger</b>. Fagforeningene er samlet i fire <b>hovedorganisasjoner</b>: LO, YS, Unio og Akademikerne. Omtrent halvparten av arbeidstakerne i Norge er fagorganisert.',
      'Bedriftene organiserer seg i <b>arbeidsgiverorganisasjoner</b>, for eksempel NHO, Virke, Spekter og KS (kommunene).',
      'Hvert år er det <b>lønnsoppgjør</b>. Partene forhandler om lønn, arbeidstid, pensjon og andre vilkår i <b>tariffavtalene</b>.',
      'Blir partene ikke enige, går saken til <b>Riksmekleren</b>. Fører heller ikke meklingen fram, kan arbeidstakerne <b>streike</b> eller arbeidsgiverne gå til <b>lockout</b>.',
      'I <b>trepartssamarbeidet</b> møtes arbeidstakerne, arbeidsgiverne og <b>staten</b>. Staten bidrar med lover, skatter og velferdsordninger, og kan i noen tilfeller stoppe en streik med <b>tvungen lønnsnemnd</b>.',
      'Ofte går industrien først i lønnsoppgjøret (<b>frontfagsmodellen</b>). Lønnsveksten der blir en norm for resten av arbeidslivet, slik at bedriftene som konkurrerer med utlandet, ikke taper.',
      'På arbeidsplassen møtes partene gjennom <b>tillitsvalgte</b> og ledelsen. Det lærer du mer om i Bransjelære kap 10.'
    ],
    ekstra: BL('I Bransjelære kap 10 lærer du hva tillitsvalgte, tariffavtaler og fagforeninger betyr for deg på arbeidsplassen.', 't5'),
    ndla: [N.trepart, N.fagforening, N.organisering, N.bl10],
    arbeidsbok: 'Ingen arbeidsbok – se Bransjelære arbeidsbok 10.16–10.17',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Forhandling er en ferdighet', tekst:['Et lønnsoppgjør er en forhandling: Begge parter vil noe, og ingen får alt.','Det samme skjer i hverdagen – når du forhandler om vakter, ferie eller arbeidsoppgaver.','Den som lytter, forstår den andre siden og kommer med forslag, får ofte mest igjen.'], sporsmal:['Når har du sist forhandlet om noe – hjemme, på jobb eller i klassen?','Hva gjorde at dere ble enige?'], handling:'Neste gang du er uenig med noen, prøv å si hva den andre vil oppnå før du sier hva du selv vil.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: partene', kort:[
        ['Partene i arbeidslivet','Arbeidstakernes og arbeidsgivernes organisasjoner.'],
        ['LO','Landsorganisasjonen i Norge – den største hovedorganisasjonen for arbeidstakere.'],
        ['NHO','Næringslivets Hovedorganisasjon – den største organisasjonen for arbeidsgivere.'],
        ['Lønnsoppgjør','De årlige forhandlingene om lønn og vilkår.'],
        ['Tariffavtale','Avtale mellom partene om lønn og arbeidsvilkår.'],
        ['Riksmekleren','Statlig mekler som hjelper partene å bli enige.'],
        ['Streik','Arbeidstakere legger ned arbeidet for å presse fram en avtale.'],
        ['Lockout','Arbeidsgiverne stenger arbeidstakerne ute fra arbeidet i en konflikt.'],
        ['Tvungen lønnsnemnd','Staten stopper en streik og lar en nemnd bestemme, for eksempel når liv og helse er i fare.'],
        ['Frontfagsmodellen','Industrien forhandler først, og resultatet blir en ramme for de andre.'],
        ['Trepartssamarbeidet','Samarbeid mellom arbeidstakerne, arbeidsgiverne og staten.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Hvem er partene?', sp:[
        { q:'Hvilken organisasjon er for arbeidstakere?', a:['NHO','LO','Virke','Spekter'], r:1, f:'LO samler mange fagforeninger. NHO, Virke og Spekter er arbeidsgiverorganisasjoner.' },
        { q:'Hva er et lønnsoppgjør?', a:['Forhandlinger om lønn og vilkår','At sjefen betaler lønn','En skattemelding','Et kurs i økonomi'], r:0, f:'Lønnsoppgjøret skjer hvert år.' },
        { q:'Hvem er den tredje parten i trepartssamarbeidet?', a:['Staten','Kundene','EU','Bankene'], r:0, f:'Arbeidstakerne, arbeidsgiverne og staten samarbeider.' },
        { q:'Hvem hjelper partene hvis forhandlingene stopper opp?', a:['Riksmekleren','Statsministeren','Høyesterett','NAV'], r:0, f:'Riksmekleren mekler før en eventuell streik.' },
        { q:'Hva er streik?', a:['At arbeidstakere legger ned arbeidet for å presse fram en avtale','At bedriften stenger for alltid','At alle tar ferie','At sjefen sier opp alle'], r:0, f:'Streik er et lovlig virkemiddel etter mekling.' },
        { q:'Omtrent hvor stor del av arbeidstakerne i Norge er fagorganisert?', a:['Nesten ingen','Omtrent halvparten','Alle','Bare én av ti'], r:1, f:'Organisasjonsgraden i Norge er rundt halvparten.' }
      ]},
      { type:'order', id:'t2-o1', nivaa:2, tittel:'Lønnsoppgjøret steg for steg', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Partene legger fram krav og tilbud',
        'Partene forhandler om lønn og vilkår',
        'Forhandlingene bryter sammen',
        'Riksmekleren leder mekling',
        'Meklingen fører ikke fram, og det blir streik',
        'Staten kan gripe inn med tvungen lønnsnemnd hvis liv og helse er i fare'
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Partene i praksis', sp:[
        { q:'Sjåførene i et stort transportfirma streiker. Hvem er partene i konflikten?', a:['Sjåførenes fagforening og arbeidsgiverorganisasjonen','Sjåførene og kundene','Politiet og sjåførene','Kommunen og kundene'], r:0, f:'Lønnsoppgjør og streik er en sak mellom arbeidstakernes og arbeidsgivernes organisasjoner.' },
        { q:'En streik på et lager fører til at butikkene går tomme for medisiner. Hva kan staten gjøre?', a:['Stoppe streiken med tvungen lønnsnemnd fordi liv og helse kan være i fare','Ingenting','Avskjedige alle streikende','Bestemme at butikkene skal stenge'], r:0, f:'Tvungen lønnsnemnd brukes når en konflikt truer liv, helse eller viktige samfunnsinteresser.' },
        { q:'Hvorfor går industrien ofte først i lønnsoppgjøret?', a:['For at lønnsveksten skal tilpasses det bedrifter som konkurrerer med utlandet, tåler','Fordi industrien er størst i Norge','Fordi industrien bestemmer alt','Tilfeldig'], r:0, f:'Det kalles frontfagsmodellen og skal sikre konkurransekraften.' },
        { q:'Hvilken rolle har staten i trepartssamarbeidet?', a:['Lager lover, skatter og velferdsordninger og legger til rette for samarbeid','Bestemmer lønna til alle','Eier alle bedrifter','Ingen rolle'], r:0, f:'Staten er med, men partene forhandler selv om lønna.' },
        { q:'Ryfylke Nærfrakt er medlem av en arbeidsgiverorganisasjon. Hva får bedriften igjen for det?', a:['Råd, hjelp i forhandlinger og en felles stemme overfor staten og fagforeningene','Gratis lastebiler','Fritak fra arbeidsmiljøloven','Lavere fartsgrenser'], r:0, f:'Arbeidsgivere står også sterkere sammen.' },
        { q:'Hva er lockout?', a:['At arbeidsgiverne stenger arbeidstakerne ute i en konflikt','At en sjåfør låser bilen','At lageret er stengt om natta','At noen blir sagt opp'], r:0, f:'Lockout er arbeidsgivernes kampmiddel, men brukes sjelden i Norge.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Drøft partene', sp:[
        { q:'Hvorfor har Norge få streiker sammenlignet med mange andre land?', a:['Fordi partene har lang tradisjon for å forhandle, og det finnes faste regler og mekling','Fordi streik er forbudt','Fordi alle har samme lønn','Fordi ingen er fagorganisert'], r:0, f:'Tillit og faste spilleregler gjør at konflikter ofte løses før streik.' },
        { q:'Hva kan være en ulempe ved tvungen lønnsnemnd?', a:['Den svekker streikeretten, og arbeidstakerne kan oppleve at de mister makt','Den gir alltid høyere lønn','Den gjør at alle må streike','Det finnes ingen ulemper'], r:0, f:'Derfor skal tvungen lønnsnemnd bare brukes når det er helt nødvendig.' },
        { q:'Hvorfor er det i arbeidsgivernes interesse at mange er fagorganisert?', a:['Da kan de forhandle med få organisasjoner og få ryddige avtaler som gjelder mange','Det er aldri i deres interesse','Da slipper de å betale lønn','Da forsvinner arbeidsmiljøloven'], r:0, f:'Organiserte parter gjør forhandlingene enklere og mer forutsigbare.' },
        { q:'Hva viser trepartssamarbeidet om makt i samfunnet?', a:['At makt deles og balanseres mellom flere parter, i stedet for at én part bestemmer alt','At staten har all makt','At bedriftene har all makt','At makt ikke finnes'], r:0, f:'Maktbalanse er et viktig trekk ved den nordiske modellen.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:2, tittel:'Undersøk en aktuell sak', q:'Finn en nyhetssak om et lønnsoppgjør eller en streik det siste året (gjerne i transport, logistikk eller handel). Beskriv saken og hvem partene var.', punkter:[
        'Hva saken handlet om, og når den skjedde',
        'Hvem partene var (fagforening og arbeidsgiverorganisasjon)',
        'Hva de var uenige om',
        'Hvordan saken endte (avtale, mekling, streik eller lønnsnemnd)',
        'Kilden din (avis, nettside eller Elevkanalen)'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Den nordiske modellen',
    kort: 'De tre beina i den nordiske samfunnsmodellen: trepartssamarbeid, velferdsstat og blandingsøkonomi – og hva de betyr for deg.',
    bok: 'NDLA: «Den nordiske samfunnsmodellen»',
    mal: ['forklare de tre beina i den nordiske modellen','forklare hvordan velferdsstaten finansieres','gi eksempler på hvordan modellen påvirker livet ditt som arbeidstaker'],
    punkter: [
      'Den <b>nordiske modellen</b> er måten Norge, Sverige, Danmark, Finland og Island har organisert samfunnet på. Den står ofte på tre bein.',
      '<b>1. Organisert arbeidsliv:</b> Sterke organisasjoner på begge sider og trepartssamarbeid med staten.',
      '<b>2. Velferdsstaten:</b> Staten sørger for gratis skole, helsetjenester, sykepenger, dagpenger ved arbeidsledighet, pensjon og annen trygd. Det betales med <b>skatt</b>.',
      '<b>3. Blandingsøkonomi:</b> Markedet og private bedrifter står for mye av produksjonen, men staten styrer, regulerer og eier en del, for eksempel i Equinor.',
      'Modellen bygger på at <b>flest mulig er i jobb</b> og betaler skatt. Da har staten råd til velferden.',
      'Kjennetegn er <b>høy tillit</b>, <b>små lønnsforskjeller</b> sammenlignet med mange land, og høy sysselsetting – også blant kvinner.',
      'For deg som lærling betyr modellen blant annet gratis videregående, lærlingelønn i tariffavtalen, sykepenger hvis du blir syk og en arbeidsplass der du kan si fra.'
    ],
    ekstra: EK,
    ndla: [N.nordisk, N.trepart, N.ekOkonomi],
    arbeidsbok: 'Ingen arbeidsbok – bruk NDLA',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Du er en del av spleiselaget', tekst:['Velferdsstaten er et spleiselag. Alle som jobber, betaler inn. Alle som trenger det, får hjelp.','Som lærling og fagarbeider betaler du skatt – og du får mye tilbake: skole, helse og trygghet hvis noe skjer.','Spleiselaget fungerer bare hvis vi stoler på hverandre og bidrar.'], sporsmal:['Hvilken velferdsordning har du eller familien din hatt nytte av?','Hva skjer med spleiselaget hvis mange slutter å jobbe eller jobber svart?'], handling:'Finn ut hvor mye skatt du ville betalt av en lærlingelønn, for eksempel med skattekalkulatoren til Skatteetaten.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: den nordiske modellen', kort:[
        ['Den nordiske modellen','Samfunnsmodellen i Norden med organisert arbeidsliv, velferdsstat og blandingsøkonomi.'],
        ['Velferdsstat','Stat som sørger for utdanning, helse og økonomisk trygghet for innbyggerne.'],
        ['Blandingsøkonomi','Økonomi der både marked og stat har viktige roller.'],
        ['Skatt','Penger innbyggere og bedrifter betaler til fellesskapet.'],
        ['Sysselsetting','Hvor mange som er i arbeid.'],
        ['Sykepenger','Penger du får når du er syk og ikke kan jobbe.'],
        ['Dagpenger','Penger du kan få fra NAV hvis du blir arbeidsledig.'],
        ['Folketrygden','Den offentlige trygdeordningen som gir pensjon, sykepenger og andre ytelser.'],
        ['Tillit','Å stole på andre mennesker og på samfunnets institusjoner.'],
        ['Svart arbeid','Arbeid der det ikke betales skatt og avgifter.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Modellens tre bein', sp:[
        { q:'Hvilke tre bein står den nordiske modellen ofte på?', a:['Organisert arbeidsliv, velferdsstat og blandingsøkonomi','Olje, fisk og skog','Skole, kirke og hær','Bil, båt og tog'], r:0, f:'De tre beina støtter hverandre.' },
        { q:'Hvordan betales velferdsstaten?', a:['Med skatt','Med gaver fra utlandet','Med bompenger alene','Den er gratis å drive'], r:0, f:'Skatter og avgifter finansierer velferden.' },
        { q:'Hva er blandingsøkonomi?', a:['At både marked og stat har viktige roller i økonomien','At alle bedrifter eier hverandre','At alle betaler i kontanter','At staten eier alt'], r:0, f:'Private bedrifter og staten deler roller.' },
        { q:'Hva er et eksempel på en velferdsordning?', a:['Sykepenger','Fartsgrenser','Bompenger','Strekkoder'], r:0, f:'Sykepenger gir deg inntekt når du er syk.' },
        { q:'Hvorfor er det viktig at flest mulig er i jobb i den nordiske modellen?', a:['Fordi det gir skatteinntekter som betaler for velferden','Fordi det gir flere biler på veien','Fordi staten liker travelhet','Det er ikke viktig'], r:0, f:'Høy sysselsetting er grunnmuren i modellen.' },
        { q:'Hvilket land er ikke en del av Norden?', a:['Danmark','Finland','Tyskland','Island'], r:2, f:'Norden er Norge, Sverige, Danmark, Finland og Island.' }
      ]},
      { type:'sort', id:'t3-s1', nivaa:2, tittel:'Hvilket bein?', instr:'Sorter eksemplene etter hvilket bein i modellen de hører til.', kat:['Organisert arbeidsliv','Velferdsstat','Blandingsøkonomi'], items:[
        ['Lønnsoppgjør mellom LO og NHO',0,'Partene forhandler.'],
        ['Tillitsvalgt på terminalen',0,'Partene møtes på arbeidsplassen.'],
        ['Riksmekleren',0,'En del av spillereglene i arbeidslivet.'],
        ['Gratis videregående skole',1,'Utdanning betalt av fellesskapet.'],
        ['Sykepenger når du er syk',1,'Økonomisk trygghet ved sykdom.'],
        ['Dagpenger ved arbeidsledighet',1,'Trygd fra NAV.'],
        ['Staten eier store aksjer i Equinor',2,'Staten er eier i næringslivet.'],
        ['Private transportfirma konkurrerer om oppdrag',2,'Markedet i blandingsøkonomien.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Modellen i livet ditt', sp:[
        { q:'Amir blir sykemeldt i to uker etter en ulykke på fritiden. Hva sikrer at han likevel får inntekt?', a:['Sykepenger fra arbeidsgiveren og folketrygden','Lojalitetsplikten','Bompenger','Ingenting'], r:0, f:'Sykepenger er en del av velferdsstaten.' },
        { q:'Ryfylke Nærfrakt mister en stor kunde og må si opp to sjåfører. Hva kan de få mens de leter etter ny jobb?', a:['Dagpenger fra NAV','Feriepenger hver måned','Gratis lastebil','Ingenting'], r:0, f:'Dagpenger gir inntekt i en periode ved arbeidsledighet.' },
        { q:'Hvorfor er svart arbeid et problem for den nordiske modellen?', a:['Det gir mindre skatt til velferden og dårligere rettigheter for den som jobber','Det gir mer skatt','Det gir mer trygghet','Det er ikke et problem'], r:0, f:'Den som jobber svart, mangler også rettigheter som sykepenger og pensjon.' },
        { q:'Hva viser at Norge har en blandingsøkonomi?', a:['Staten eier deler av store selskaper, samtidig som de fleste bedrifter er private','Alle butikker er statlige','Det finnes ingen private bedrifter','Staten har ingen rolle'], r:0, f:'Både staten og private aktører har viktige roller.' },
        { q:'Hvordan henger tillit sammen med modellen?', a:['Når folk stoler på hverandre og på staten, betaler de skatt og samarbeider','Tillit har ingen betydning','Tillit betyr at ingen trenger regler','Tillit gir høyere skatt'], r:0, f:'Høy tillit gjør spleiselaget mulig.' },
        { q:'Hvilken ordning hjelper deg som lærling direkte?', a:['Lærlingelønn fastsatt i tariffavtalen','Riksmekleren','Statens eierskap i Equinor','Bompenger'], r:0, f:'Lønna i læretiden følger ofte tariffavtalen.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Drøft modellen', sp:[
        { q:'Hvorfor sies det at de tre beina er avhengige av hverandre?', a:['Velferden trenger skatt fra folk i jobb, og et organisert arbeidsliv med små forskjeller holder folk i jobb','De har ingenting med hverandre å gjøre','Fordi staten eier alt','Fordi markedet bestemmer alt'], r:0, f:'Faller ett bein, svekkes de andre.' },
        { q:'Hva er et argument for at små lønnsforskjeller er bra for samfunnet?', a:['Det kan gi høyere tillit og mindre utenforskap','Det gjør at ingen vil jobbe','Det gir alltid høyere priser','Det finnes ingen argumenter'], r:0, f:'Mange forskere peker på sammenhengen mellom små forskjeller og høy tillit.' },
        { q:'Hva er et argument noen bruker mot en stor velferdsstat?', a:['Høye skatter kan gjøre det mindre lønnsomt å jobbe mer og drive bedrift','Velferdsstaten er gratis','Den gir for lite skatt','Den har ingen kostnader'], r:0, f:'Det finnes politisk uenighet om hvor stor velferdsstaten bør være.' },
        { q:'Hvorfor er det viktig at unge fullfører videregående for at modellen skal fungere?', a:['Fordi arbeidslivet krever kompetanse, og de som faller ut av skolen, har større risiko for å havne utenfor arbeidslivet','Det har ingen betydning','Fordi skolen tjener penger','Fordi alle må bli lærere'], r:0, f:'Utdanning og fagbrev gir arbeid, skatteinntekter og mindre utenforskap.' }
      ]},
      { type:'case', id:'t3-case', nivaa:2, tittel:'Case: Et år i Amirs liv', intro:'Amir (19) går ut i lære som logistikkoperatør i Ryfylke Nærfrakt. I løpet av året skjer det mye. Hvilken del av den nordiske modellen hjelper ham?', steg:[
        { q:'Amir får lønn etter avtalen mellom fagforeningen og arbeidsgiverorganisasjonen.', valg:[
          { t:'Organisert arbeidsliv (tariffavtale)', ok:true, f:'Riktig. Tariffavtalen er resultatet av forhandlinger mellom partene.' },
          { t:'Velferdsstaten', ok:false, f:'Lønna kommer fra arbeidsgiveren etter avtalen, ikke fra staten.' },
          { t:'Blandingsøkonomi', ok:false, f:'Det handler om forholdet mellom stat og marked.' }
        ]},
        { q:'Amir brekker armen på fotballtrening og er borte fra jobb i tre uker, men får inntekt.', valg:[
          { t:'Velferdsstaten (sykepenger)', ok:true, f:'Riktig. Sykepenger er en velferdsordning.' },
          { t:'Organisert arbeidsliv', ok:false, f:'Det er folketrygden som sikrer sykepengene.' },
          { t:'Blandingsøkonomi', ok:false, f:'Det handler ikke om eierskap eller marked.' }
        ]},
        { q:'Ryfylke Nærfrakt konkurrerer med andre transportfirma om et anbud fra et statlig selskap.', valg:[
          { t:'Blandingsøkonomi', ok:true, f:'Riktig. Private bedrifter konkurrerer i et marked der staten også er med.' },
          { t:'Velferdsstaten', ok:false, f:'Det er ikke en velferdsordning.' },
          { t:'Ingen av dem', ok:false, f:'Det er et typisk trekk ved blandingsøkonomien.' }
        ]},
        { q:'Amir er uenig i en ny vaktordning og tar det opp med den tillitsvalgte.', valg:[
          { t:'Organisert arbeidsliv', ok:true, f:'Riktig. Tillitsvalgte er en del av samarbeidet på arbeidsplassen.' },
          { t:'Velferdsstaten', ok:false, f:'Det handler om samarbeid mellom partene.' },
          { t:'Blandingsøkonomi', ok:false, f:'Det handler om arbeidslivet på arbeidsplassen.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'C-01', tittel: 'Utfordringer for modellen',
    kort: 'Hva som kan true den nordiske modellen: sosial dumping, færre fagorganiserte, automatisering, flere eldre og utenforskap – med eksempler fra transport.',
    bok: 'NDLA: «Den nordiske samfunnsmodellen» og «Ulikheter og utenforskap»',
    mal: ['gi eksempler på utfordringer den nordiske modellen møter','forklare hva sosial dumping og kabotasje er, og hvorfor det angår transportbransjen','drøfte tiltak som kan styrke modellen'],
    punkter: [
      '<b>Sosial dumping</b> er når arbeidstakere, ofte fra andre land, får mye dårligere lønn og arbeidsforhold enn det som er vanlig i Norge.',
      'I godstransport har utenlandske lastebiler lov til å gjøre noen få innenlandsoppdrag (<b>kabotasje</b>) etter en internasjonal tur. Dårlige lønninger kan gi urettferdig konkurranse og presse norske sjåfører.',
      'Derfor er tariffavtalen for godstransport på vei <b>allmenngjort</b>: Minstelønna gjelder alle som kjører gods i Norge, uansett hvor de kommer fra.',
      'Hvis <b>færre er fagorganisert</b>, dekker tariffavtalene færre, og partene får mindre makt til å forhandle.',
      '<b>Automatisering og kunstig intelligens</b> kan gjøre noen jobber overflødige. Samfunnet må sørge for at folk kan lære nytt og få nye jobber.',
      '<b>Flere eldre</b> og færre i arbeidsfør alder betyr at færre skal betale for velferden til flere.',
      '<b>Utenforskap</b>: Unge som ikke fullfører skolen eller ikke får jobb, kan havne utenfor arbeidslivet over lang tid. Det er dyrt for samfunnet og vanskelig for den det gjelder.',
      'Tiltak kan være allmenngjøring og kontroll, inkludering og tilrettelegging, satsing på fagbrev, og å få flere til å stå lenger i jobb.'
    ],
    ekstra: BL('I Bransjelære kap 10 lærer du om likeverd, inkludering og diskriminering på arbeidsplassen – en viktig del av å hindre utenforskap.', 't1'),
    ndla: [N.nordisk, N.ulikhet, N.ekTeknologi, N.bl10],
    arbeidsbok: 'Ingen arbeidsbok – bruk NDLA og Elevkanalen',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Lik lønn for likt arbeid', tekst:['Tenk deg at du og en annen sjåfør kjører samme rute, med samme last, samme dag. Den ene får halvparten så mye betalt.','Det er ikke bare urettferdig for ham. Det presser også lønna og sikkerheten for deg.','Å stå opp for andres rettigheter er ofte å stå opp for dine egne.'], sporsmal:['Hvorfor tror du noen godtar dårlig lønn og dårlige forhold?','Hva kan du som sjåfør eller lagerarbeider gjøre hvis du ser sosial dumping?'], handling:'Finn ut hva minstelønna i godstransport på vei er i dag (søk på «allmenngjort tariffavtale godstransport»).' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: utfordringer', kort:[
        ['Sosial dumping','Når arbeidstakere får mye dårligere lønn og vilkår enn det som er vanlig i Norge.'],
        ['Kabotasje','Når en utenlandsk transportør kjører innenlandsoppdrag i et annet land.'],
        ['Allmenngjøring','Når minstelønna i en tariffavtale gjøres gjeldende for alle i en bransje.'],
        ['Arbeidsinnvandring','Når folk flytter til et land for å jobbe.'],
        ['Organisasjonsgrad','Hvor stor del av arbeidstakerne som er fagorganisert.'],
        ['Eldrebølgen','At det blir mange flere eldre i befolkningen.'],
        ['Utenforskap','Å stå utenfor arbeidsliv, utdanning eller sosiale fellesskap.'],
        ['Kunstig intelligens (KI)','Datasystemer som kan løse oppgaver som før krevde mennesker.'],
        ['Midlertidig ansettelse','Ansettelse for en begrenset periode.'],
        ['Plattformarbeid','Arbeid som formidles gjennom en app, ofte uten fast ansettelse, for eksempel matlevering.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Hva truer modellen?', sp:[
        { q:'Hva er sosial dumping?', a:['Når arbeidstakere får mye dårligere lønn og vilkår enn vanlig i Norge','Når noen dumper avfall','Når bedrifter gir bort varer','Når staten senker skatten'], r:0, f:'Sosial dumping undergraver lønns- og arbeidsvilkårene.' },
        { q:'Hva er kabotasje?', a:['Når en utenlandsk transportør kjører innenlandsoppdrag i et annet land','En type lastsikring','En sjøreise','Et fraktbrev'], r:0, f:'Kabotasje er begrenset av regler i EU og Norge.' },
        { q:'Hva betyr allmenngjøring av en tariffavtale?', a:['At minstelønna gjelder alle i bransjen, også de som ikke er organisert','At avtalen forsvinner','At alle må bli medlem av LO','At lønna blir fri'], r:0, f:'Allmenngjøring er et viktig tiltak mot sosial dumping.' },
        { q:'Hvorfor er flere eldre en utfordring for velferdsstaten?', a:['Færre i arbeid skal betale for velferden til flere','Eldre betaler for mye skatt','Eldre trenger ingen tjenester','Det er ingen utfordring'], r:0, f:'Forholdet mellom yrkesaktive og pensjonister endrer seg.' },
        { q:'Hva er utenforskap?', a:['Å stå utenfor arbeidsliv, utdanning eller fellesskap','Å jobbe utendørs','Å bo i utlandet','Å være på ferie'], r:0, f:'Utenforskap kan gi dårligere helse og økonomi.' },
        { q:'Hva kan skje hvis færre er fagorganisert?', a:['Tariffavtalene dekker færre, og fagforeningene får mindre makt','Alle får høyere lønn','Det blir flere tillitsvalgte','Ingenting'], r:0, f:'Høy organisering er viktig for at modellen skal fungere.' }
      ]},
      { type:'match', id:'t4-m1', nivaa:2, tittel:'Utfordring og tiltak', instr:'Koble utfordringen med et tiltak som kan møte den.', par:[
        ['Utenlandske sjåfører med svært lav lønn','Allmenngjort minstelønn og kontroller på veien'],
        ['Robotplukk erstatter manuelle oppgaver','Etter- og videreutdanning for de ansatte'],
        ['Mange unge dropper ut av skolen','Flere læreplasser og tett oppfølging'],
        ['Flere eldre og færre i arbeid','Tiltak for at folk står lenger i jobb'],
        ['Folk med funksjonsnedsettelse står utenfor','Tilrettelegging og inkluderende arbeidsplasser'],
        ['Færre er fagorganisert','Informasjon om rettigheter og medlemskap til unge']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Utfordringer i transport', sp:[
        { q:'Ryfylke Nærfrakt taper anbud til et firma som bruker sjåfører med mye lavere lønn enn tariffen. Hva kan dette være et tegn på?', a:['Sosial dumping','God konkurranse uten problemer','Blandingsøkonomi','Frontfagsmodellen'], r:0, f:'Konkurranse basert på svært dårlige lønninger kan være sosial dumping.' },
        { q:'Statens vegvesen kontrollerer en utenlandsk lastebil som har gjort mange innenlandsturer på rad. Hvilke regler sjekker de?', a:['Kabotasjereglene','Ferieloven','Hovedavtalen','Skolereglene'], r:0, f:'Det er strenge grenser for hvor mange innenlandsoppdrag utenlandske transportører kan gjøre.' },
        { q:'Hvorfor er sosial dumping også et sikkerhetsproblem på vegen?', a:['Lav lønn og press kan føre til slitne sjåfører, brudd på kjøre- og hviletid og dårlig utstyr','Det er ikke et sikkerhetsproblem','Fordi utenlandske biler er større','Fordi de kjører på høyre side'], r:0, f:'Dårlige arbeidsforhold kan gi farlige situasjoner for alle på vegen.' },
        { q:'Et matleveringsfirma bruker bud som ikke er ansatt, men får betalt per levering. Hvilken utfordring kan dette gi?', a:['Budene kan mangle rettigheter som sykepenger, feriepenger og stillingsvern','De får alltid bedre lønn','Ingen utfordring','De må være medlem av NHO'], r:0, f:'Plattformarbeid kan gjøre at folk står uten vanlige rettigheter.' },
        { q:'En 55 år gammel lagerarbeider vil gjerne fortsette, men har vondt i ryggen. Hva kan styrke modellen her?', a:['Tilrettelegging med hjelpemidler og andre oppgaver, slik at han kan stå lenger i jobb','At han sies opp','At han går over på trygd med en gang','Ingenting'], r:0, f:'At flere står lenger i jobb, er viktig når det blir flere eldre.' },
        { q:'Hvorfor er det et samfunnsproblem at noen unge havner utenfor arbeidslivet?', a:['Det koster samfunnet mye, og den det gjelder, får ofte dårligere helse og økonomi','Det har ingen betydning','Det gir mer skatt','Det gir flere jobber til andre'], r:0, f:'Utenforskap rammer både enkeltpersonen og fellesskapet.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Drøft utfordringene', sp:[
        { q:'Hva er det beste argumentet for allmenngjøring i godstransport?', a:['Det gir like konkurransevilkår og hindrer at lønningene presses ned, samtidig som sjåførene får en rettferdig lønn','Det gjør transport gratis','Det stopper all import','Det fjerner behovet for fagforeninger'], r:0, f:'Allmenngjøring beskytter både sjåfører og seriøse bedrifter.' },
        { q:'Hva kan være et argument mot strenge regler for utenlandske transportører?', a:['Transporten kan bli dyrere, og det kan bli vanskeligere å skaffe nok sjåfører','Det gir tryggere veier','Det gir like lønninger','Det finnes ingen argumenter mot'], r:0, f:'I en drøfting må du se flere sider av saken.' },
        { q:'Hvordan kan arbeidsinnvandring både styrke og utfordre den nordiske modellen?', a:['Den gir arbeidskraft og skatteinntekter, men kan gi sosial dumping hvis vilkårene ikke følges opp','Den har bare fordeler','Den har bare ulemper','Den har ingen betydning'], r:0, f:'Arbeidsinnvandring har mange sider. Gode regler og kontroll avgjør mye.' },
        { q:'Hva er den beste vurderingen av hvordan automatisering påvirker modellen?', a:['Den kan gi økt verdiskaping, men modellen må sørge for at de som mister jobben, får ny kompetanse og ikke havner utenfor','Den ødelegger modellen helt','Den har ingen betydning','Den gir automatisk høyere skatt'], r:0, f:'Utfallet avhenger av hvordan samfunnet møter endringene.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:3, tittel:'Drøft: Klarer modellen seg i framtida?', q:'Drøft hvordan den nordiske samfunnsmodellen møter én utfordring som angår transport og logistikk (for eksempel sosial dumping, automatisering eller mangel på fagarbeidere). Bruk minst én kilde fra NDLA eller Elevkanalen.', punkter:[
        'Beskriv utfordringen og hvem den rammer',
        'Forklar hvordan den henger sammen med modellens tre bein',
        'Minst to argumenter fra ulike sider',
        'Minst ett tiltak og hvem som har ansvar for det',
        'En konklusjon med din egen mening og kildehenvisning'
      ]}
    ]
  }
  ]
});
})();
