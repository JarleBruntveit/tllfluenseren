/* =====================================================================
   TVERRFAGLIG – Hvem bestemmer over arbeidsdagen din? (fellesfag, yrkesfag Vg2 TLL)
   Alle tekster, oppgaver og eksempler er egenprodusert for TLLfluenseren.
   NRK-seriene «Ideologier» og «Om alt på 5 minutter» er lenket til, ikke kopiert.
   Tverrfaglig tema i overordnet del: Demokrati og medborgerskap.
   Kobling: Samfunnskunnskap, Bransjelære kap 2 (lover og regler), kap 4 (HMS) og kap 10 (yrkesfellesskap).
   Personer og firma i oppgavene er oppdiktet. Ideologidelen skal være nøytral: elevene forklarer, de velger ikke side.
   ===================================================================== */
(function(){
TLL.FAG = TLL.FAG || { id: 'tverrfaglig', navn: 'Tverrfaglig' };
const N = {
  nrkIdeo:   ['NRK TV: Ideologier (fire korte filmer)', 'https://tv.nrk.no/serie/ideologier', 'NRK · Serie'],
  nrkDemo:   ['NRK Skole: Alt om demokrati på 5 minutter', 'https://tv.nrk.no/serie/om-alt-paa-5-minutter/episode/IBOT12011011', 'NRK · Film'],
  nrkDemSam: ['NRK Skole forklarer: Demokrati og samfunnsutvikling', 'https://tv.nrk.no/serie/nrk-skole-forklarer-demokrati-og-samfunnsutvikling', 'NRK · Serie'],
  bl2:       ['Bransjelære kap 2: Lover og regler på TLLfluenseren', '/bransjelaere/kap2/', 'Bransjelære'],
  bl4:       ['Bransjelære kap 4: HMS på TLLfluenseren', '/bransjelaere/kap4/', 'Bransjelære'],
  sak:       ['Samfunnskunnskap på TLLfluenseren: Arbeidslivet i Norge', '/fellesfag/samfunnskunnskap/arbeidsliv/', 'Fellesfag']
};
const KOBLING = (tekst, href, navn) => `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med programfagene.</b> ${tekst} <a href="${href}">${navn} →</a></div>`;

TLL.registrer({
  id: 'tv-hvem-bestemmer',
  fag: 'Tverrfaglig',
  nr: 4,
  kortnavn: 'Hvem bestemmer?',
  prove: false,
  ressursomrade: false,
  tittel: 'Hvem bestemmer over arbeidsdagen din?',
  ingress: 'Hvem bestemmer hvor lenge en sjåfør kan kjøre, hvor mye en lagerarbeider tjener og hvordan trucken skal sjekkes? Følg reglene fra EU og Stortinget ned til verneombudet på arbeidsplassen – og se hvorfor partiene er uenige om arbeidslivet. Tverrfaglig tema: demokrati og medborgerskap.',
  kompetansemal: [
    { kode: 'SAK01-01 · Samfunnskunnskap', tekst: 'vurdere hvordan utøvelse av makt påvirker enkeltpersoner og samfunn' },
    { kode: 'SAK01-01 · Samfunnskunnskap', tekst: 'utforske hvordan interesser og ideologisk ståsted påvirker våre argumenter og valg av kilder, og reflektere over hvordan det gir seg utslag i forskjellige meninger' },
    { kode: 'TOL02-01 · Bransjelære', tekst: 'gjøre rede for sentrale lover og regler innenfor person- og godstransport, logistikk og løfteoperasjoner og beskrive forsikringsordninger i faget' }
  ],
  fotnote: 'Tverrfaglig · Hvem bestemmer? Tekster, oppgaver og eksempler er egenprodusert. Personer og firma i oppgavene er oppdiktet. NRK-filmer er lenket til, ikke kopiert. Kompetansemål fra Utdanningsdirektoratet (NLOD). Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a> · <a href="/laererrom/tverrfaglig/#hvem-bestemmer">For lærere: lærerveiledning</a>.',
  ressurser: {
    presentasjon: '',
    ndlaEmne: N.nrkDemSam[1],
    ndlaEmneTag: 'NRK Skole',
    ndlaEmneNavn: 'NRK Skole forklarer: Demokrati og samfunnsutvikling'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Maktstigen: fra EU til verneombudet',
    kort: 'Hvem som lager reglene for kjøre- og hviletid, arbeidsmiljø, lønn og ferie – EU/EØS, Stortinget, etatene, partene i arbeidslivet og arbeidsplassen.',
    bok: 'Bransjelære kap 2 (lover og regler) og kap 4 (HMS) · NRK Skole: Alt om demokrati på 5 minutter',
    mal: ['forklare hvem som lager regler for kjøre- og hviletid, lastsikring og HMS','forklare hva partssamarbeid og verneombud er','forklare hvordan jeg kan påvirke reglene som gjelder meg'],
    punkter: [
      'Norge er med i <b>EØS</b>. Mange regler for transport kommer fra <b>EU</b> og gjelder i hele Europa – for eksempel reglene om <b>kjøre- og hviletid</b> og mange standarder for lastsikringsutstyr.',
      '<b>Stortinget</b> vedtar lovene, for eksempel <b>arbeidsmiljøloven</b>, <b>vegtrafikkloven</b> og <b>ferieloven</b>. Stortinget velges av folket hvert fjerde år.',
      '<b>Etatene</b> lager forskrifter og kontrollerer at reglene følges. <b>Statens vegvesen</b> kontrollerer kjøretøy og sjåfører på veien. <b>Arbeidstilsynet</b> kontrollerer arbeidsmiljøet.',
      'Lønn og mange arbeidsvilkår bestemmes i <b>tariffavtaler</b> mellom fagforeninger og arbeidsgiverorganisasjoner. Dette er en del av <b>partssamarbeidet</b>.',
      'På arbeidsplassen har <b>arbeidsgiveren</b> ansvar for at HMS-reglene følges. <b>Verneombudet</b> passer på arbeidsmiljøet på vegne av de ansatte, og <b>tillitsvalgte</b> representerer fagforeningens medlemmer.',
      'Du har både <b>plikter</b> (følge rutiner, bruke verneutstyr, melde avvik) og <b>rettigheter</b> (trygt arbeidsmiljø, lønn etter avtale, si fra uten å bli straffet).',
      'Du kan påvirke reglene: Stem ved valg, meld deg inn i en fagforening, still som verneombud eller tillitsvalgt, og si fra når noe er utrygt.'
    ],
    ekstra: KOBLING('Lovene du møter i jobben er tema i Bransjelære kap 2. Verneombud og HMS-arbeid lærer du mer om i kap 4.', '/bransjelaere/kap2/', 'Gå til Bransjelære kap 2'),
    ndla: [N.nrkDemo, N.nrkDemSam, N.bl2, N.bl4, N.sak],
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Regler er laget av folk', tekst:['Kjøre- og hviletidsreglene finnes fordi trøtte sjåfører har kjørt i grøfta – og noen har mistet livet.','Bak nesten hver regel på arbeidsplassen ligger en ulykke, en konflikt eller noen som sa fra.','Du er ikke bare en som følger regler. Som fagarbeider, verneombud eller velger kan du være med og lage dem.'], sporsmal:['Hvilken regel på verkstedet eller lageret synes du er unødvendig? Hvorfor tror du den finnes?','Hvem ville du snakket med hvis du mente en regel burde endres?'], handling:'Finn ut hvem som er verneombud der du har praksis eller jobb.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: makt og regler', kort:[
        ['EØS','Avtalen som gjør at Norge er med i EUs indre marked og følger mange av EUs regler.'],
        ['Lov','Regel vedtatt av Stortinget.'],
        ['Forskrift','Mer detaljerte regler laget av regjeringen eller en etat med hjemmel i en lov.'],
        ['Arbeidsmiljøloven','Loven om arbeidstid, arbeidsmiljø, HMS og rettighetene dine på jobb.'],
        ['Arbeidstilsynet','Etaten som kontrollerer arbeidsmiljøet i bedriftene.'],
        ['Statens vegvesen','Etaten som blant annet kontrollerer kjøretøy og sjåfører på veien.'],
        ['Tariffavtale','Avtale mellom partene om lønn og arbeidsvilkår.'],
        ['Partssamarbeid','Arbeidsgivere, arbeidstakere og staten samarbeider og forhandler.'],
        ['Verneombud','De ansattes representant for HMS og arbeidsmiljø.'],
        ['Tillitsvalgt','Representerer fagforeningens medlemmer overfor ledelsen.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Hvem gjør hva?', sp:[
        { q:'Hvem vedtar lovene i Norge?', a:['Statens vegvesen','Stortinget','Verneombudet','NHO'], r:1, f:'Stortinget er den lovgivende makten.' },
        { q:'Hvem kontrollerer sjåfører og kjøretøy på veien?', a:['Arbeidstilsynet','Statens vegvesen','LO','Kommunen'], r:1, f:'Statens vegvesen har utekontroller.' },
        { q:'Hvem passer på arbeidsmiljøet på vegne av de ansatte?', a:['Verneombudet','Kunden','Sjefen alene','Statsministeren'], r:0, f:'Verneombudet kan til og med stanse farlig arbeid.' },
        { q:'Hvor bestemmes lønna til en lagerarbeider ofte?', a:['I en tariffavtale','I vegtrafikkloven','I EU','I skoleregler'], r:0, f:'Lønn forhandles mellom partene i arbeidslivet.' },
        { q:'Hvorfor gjelder mange EU-regler for transport også i Norge?', a:['Fordi Norge er med i EØS','Fordi Norge er medlem av EU','Fordi lastebilene er laget i EU','Det gjør de ikke'], r:0, f:'Norge er ikke EU-medlem, men følger mange regler gjennom EØS-avtalen.' }
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Maktstigen', instr:'Hvor bestemmes regelen først og fremst?', kat:['EU/EØS','Stortinget og etatene','Partene i arbeidslivet','Arbeidsplassen'], items:[
        ['Hvor lenge en lastebilsjåfør kan kjøre før pause',0,'Kjøre- og hviletidsreglene kommer fra EU og gjelder i hele EØS.'],
        ['Felles europeiske standarder for stropper og kjetting',0,'Produktstandardene gjelder i hele EØS (Bransjelære kap 2 og TLL kap 7).'],
        ['At alle bedrifter skal drive systematisk HMS-arbeid',1,'Arbeidsmiljøloven og internkontrollforskriften.'],
        ['At du har rett til minst 25 virkedager ferie',1,'Ferieloven er vedtatt av Stortinget.'],
        ['Minstelønn og tillegg for en lagerarbeider',2,'Lønn forhandles i tariffavtalen.'],
        ['Tillegg for nattarbeid på terminalen',2,'Slike tillegg avtales ofte mellom partene.'],
        ['Rutine for daglig sjekk av trucken før bruk',3,'Bedriften lager rutinen ut fra regelverket. Du har plikt til å følge den.'],
        ['Hvem som rydder pauserommet på fredager',3,'Det bestemmes lokalt.']
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Hvem kontakter du?', instr:'Koble problemet med den du bør kontakte først.', par:[
        ['Pallreolen på lageret er skadet og kan falle','Verneombudet og arbeidsleder'],
        ['Du mener lønna di er feil etter tariffavtalen','Den tillitsvalgte'],
        ['Bedriften ignorerer gjentatte meldinger om farlig arbeid','Arbeidstilsynet'],
        ['Du vil endre en lov om kjøre- og hviletid','Politikere og fagforeningen din'],
        ['Du er usikker på om lasten er sikret riktig','Arbeidsleder eller en erfaren kollega']
      ]},
      { type:'case', id:'t1-case', nivaa:3, tittel:'Case: Press på terminalen', intro:'Jonas (19) er lærling på en godsterminal i Sandnes. Det er travelt før jul, og arbeidslederen presser på.', steg:[
        { q:'Arbeidslederen sier at Jonas kan droppe den daglige sjekken av trucken i dag, fordi det haster. Hva gjør han?', valg:[
          { t:'Sjekker trucken likevel og sier rolig at det er en del av rutinen', ok:true, f:'Riktig. Daglig kontroll er en plikt, og den er der for å hindre ulykker.' },
          { t:'Hopper over sjekken fordi sjefen sa det', ok:false, f:'Sjefen kan ikke frita deg fra sikkerhetsrutiner. Ulykker skjer ofte når det haster.' },
          { t:'Går hjem', ok:false, f:'Det løser ikke problemet. Si fra og gjør jobben trygt.' }
        ]},
        { q:'En sjåfør forteller at han har kjørt over tillatt kjøretid flere dager på rad fordi firmaet krever det. Hva er riktig?', valg:[
          { t:'Det er brudd på kjøre- og hviletidsreglene. Han bør si fra til tillitsvalgt eller verneombud, og bedriften har ansvar for å planlegge lovlig', ok:true, f:'Riktig. Både sjåfør og bedrift kan få straff, og trøtte sjåfører er farlige.' },
          { t:'Det er greit hvis kunden betaler ekstra', ok:false, f:'Reglene gjelder uansett hva kunden betaler.' },
          { t:'Det er bare sjåførens problem', ok:false, f:'Bedriften har ansvar for å planlegge oppdragene lovlig.' }
        ]},
        { q:'Jonas synes rutinene for julestresset kunne vært mye bedre. Hva er den beste måten å påvirke på?', valg:[
          { t:'Ta det opp med verneombudet og foreslå konkrete endringer til neste år', ok:true, f:'Riktig. Sånn fungerer medvirkning på arbeidsplassen.' },
          { t:'Klage på sosiale medier', ok:false, f:'Det kan skade bedriften og deg, og løser sjelden noe.' },
          { t:'Ikke si noe, han er bare lærling', ok:false, f:'Lærlinger har også rett og plikt til å si fra om arbeidsmiljøet.' }
        ]}
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Vurder makten', q:'Velg én regel du møter i transport eller logistikk (for eksempel kjøre- og hviletid, lastsikring eller arbeidstid). Vurder hvem som har makt over regelen, og hvordan den påvirker deg og samfunnet.', punkter:[
        'Hvilken regel du har valgt, og hva den sier',
        'Hvem som har laget den (EU/EØS, Stortinget, etat, partene eller arbeidsplassen)',
        'Hvordan regelen påvirker sjåføren eller lagerarbeideren',
        'Hvordan regelen påvirker samfunnet (for eksempel trafikksikkerhet eller konkurranse)',
        'Hvordan du selv kunne påvirket regelen'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'B-01', tittel: 'Ideologier og arbeidsliv',
    kort: 'Hvordan liberalisme, konservatisme og sosialisme ser ulikt på statens rolle, markedet og rettighetene til de som jobber – og hvorfor det gir ulike meninger om transportbransjen.',
    bok: 'NRK TV: Ideologier (liberalisme, konservatisme, sosialisme, kommunisme)',
    mal: ['forklare hovedtrekkene i liberalisme, konservatisme og sosialisme','forklare hvordan ideologi påvirker synet på statens rolle i arbeidslivet','vise at jeg forstår argumentene til flere sider i en sak om arbeidsliv'],
    punkter: [
      'En <b>ideologi</b> er et sett med ideer om hvordan samfunnet bør være. Ideologiene gir ulike svar på hvor mye staten skal bestemme, og hvor mye som skal styres av markedet og den enkelte.',
      '<b>Liberalisme</b> legger vekt på den enkeltes frihet, fritt marked og at staten ikke skal blande seg mer inn enn nødvendig.',
      '<b>Konservatisme</b> legger vekt på tradisjoner, trygghet og at endringer bør skje gradvis.',
      '<b>Sosialisme</b> legger vekt på likhet, at fellesskapet skal ta ansvar og at staten skal regulere markedet for å beskytte arbeidstakerne.',
      '<b>Kommunisme</b> vil at fellesskapet skal eie alt og at det ikke skal finnes klasser. I praksis har kommunistiske stater ofte vært diktaturer.',
      'De norske partiene bygger på ulike ideologier, men de fleste støtter den nordiske modellen. Uenigheten handler ofte om <b>hvor mye</b> staten skal regulere – for eksempel hvor strenge reglene for utenlandske transportører skal være.',
      'I samfunnskunnskap skal du kunne <b>forklare</b> ulike syn og <b>vurdere argumentene</b>. Du trenger ikke si hva du selv stemmer.'
    ],
    ekstra: KOBLING('Partene i arbeidslivet og den nordiske modellen er tema i Samfunnskunnskap → Arbeidslivet i Norge.', '/fellesfag/samfunnskunnskap/arbeidsliv/', 'Gå til Samfunnskunnskap: Arbeidsliv'),
    ndla: [N.nrkIdeo, N.nrkDemSam, N.sak],
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Forstå før du er uenig', tekst:['Det er lett å tro at de som mener noe annet enn deg, er dumme eller onde.','Oftest har de bare andre verdier: Noen setter frihet høyest, andre trygghet, andre likhet.','På en arbeidsplass jobber folk med alle slags meninger. Den som forstår andre, blir en god kollega – og en god tillitsvalgt.'], sporsmal:['Hva er viktigst for deg: frihet, trygghet eller likhet?','Kjenner du noen som mener noe helt annet enn deg i politikken? Hva tror du er grunnen?'], handling:'Spør en voksen hva de mener staten bør bestemme i arbeidslivet – og lytt uten å argumentere imot.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: ideologier', kort:[
        ['Ideologi','Et sett med ideer om hvordan samfunnet bør være.'],
        ['Liberalisme','Vekt på den enkeltes frihet og fritt marked.'],
        ['Konservatisme','Vekt på tradisjon, trygghet og gradvis endring.'],
        ['Sosialisme','Vekt på likhet, fellesskap og at staten regulerer markedet.'],
        ['Kommunisme','Fellesskapet eier alt, og det skal ikke finnes klasser.'],
        ['Marked','Der kjøpere og selgere møtes, og prisen bestemmes av tilbud og etterspørsel.'],
        ['Regulering','Regler fra staten som styrer markedet.'],
        ['Sosial dumping','Når arbeidstakere får mye dårligere lønn og vilkår enn det som er vanlig i Norge.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Kjenn igjen ideologien', sp:[
        { q:'Hvilken ideologi legger mest vekt på den enkeltes frihet og fritt marked?', a:['Sosialisme','Liberalisme','Kommunisme','Konservatisme'], r:1, f:'Liberalismen vil at staten skal blande seg minst mulig inn.' },
        { q:'Hvilken ideologi legger mest vekt på likhet og at staten skal regulere markedet?', a:['Liberalisme','Konservatisme','Sosialisme','Ingen'], r:2, f:'Sosialismen vil beskytte arbeidstakerne gjennom fellesskapet.' },
        { q:'Hvilken ideologi legger vekt på tradisjon og gradvis endring?', a:['Konservatisme','Kommunisme','Liberalisme','Sosialisme'], r:0, f:'Konservatismen er skeptisk til raske og store endringer.' },
        { q:'Hva er en ideologi?', a:['Et sett med ideer om hvordan samfunnet bør være','En lov','Et parti','En fagforening'], r:0, f:'Partier bygger på ideologier, men er ikke det samme.' }
      ]},
      { type:'sort', id:'t2-s1', nivaa:2, tittel:'Hvilket syn?', instr:'Sorter utsagnene etter ideologien de passer best med.', kat:['Liberalisme','Konservatisme','Sosialisme'], items:[
        ['Bedriftene bør selv få bestemme mer om arbeidstida til de ansatte',0,'Vekt på frihet og mindre statlig regulering.'],
        ['Det bør være lettere å starte og drive et transportfirma med færre skjemaer',0,'Vekt på fritt marked.'],
        ['Vi bør ta vare på ordninger som har fungert lenge, og endre dem forsiktig',1,'Vekt på tradisjon og gradvis endring.'],
        ['Familiebedrifter og lokalsamfunn er viktige å beskytte',1,'Vekt på trygghet og fellesskap i det nære.'],
        ['Staten må kontrollere utenlandske transportører strengt for å hindre sosial dumping',2,'Vekt på regulering for å beskytte arbeidstakerne.'],
        ['Alle i bransjen bør ha samme minstelønn, også de som ikke er fagorganisert',2,'Vekt på likhet og felles regler.']
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Drøft ideologiene i praksis', sp:[
        { q:'Noen vil fjerne begrensningene på hvor mange oppdrag utenlandske lastebiler kan kjøre i Norge. Hvilken begrunnelse passer best med liberalismen?', a:['Fri konkurranse gir lavere priser for kundene','Det gir mer statlig kontroll','Det beskytter tradisjonene','Det gir like lønninger'], r:0, f:'Liberalismen legger vekt på fritt marked og konkurranse.' },
        { q:'Hvilken begrunnelse mot det samme forslaget passer best med sosialismen?', a:['Det kan gi sosial dumping og dårligere vilkår for sjåførene','Det gir for lite konkurranse','Det er for nytt','Det gir for høye lønninger'], r:0, f:'Sosialismen legger vekt på å beskytte arbeidstakerne.' },
        { q:'Hvorfor er det viktig å forstå argumentene til flere sider i en sak?', a:['For å kunne vurdere saken selv og diskutere med respekt','For å vinne alle diskusjoner','For å slippe å mene noe','Det er ikke viktig'], r:0, f:'Et demokrati trenger folk som kan lytte og vurdere.' },
        { q:'En nyhetsartikkel om sosial dumping er skrevet av en interesseorganisasjon. Hva er det lurt å tenke på?', a:['At avsenderen kan ha interesser som påvirker hva som blir lagt vekt på','At artikkelen alltid er feil','At den alltid er nøytral','At den ikke kan brukes'], r:0, f:'Kildekritikk: Hvem står bak, og hva vil de oppnå?' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Én sak – tre syn', q:'Velg en aktuell sak i transport eller arbeidsliv (for eksempel vegbompenger, regler for utenlandske lastebiler eller arbeidstid). Forklar hvordan en liberalist, en konservativ og en sosialist kunne sett på saken. Bruk minst én kilde.', punkter:[
        'Beskriv saken kort, med kilde',
        'Liberalismens syn og argument',
        'Konservatismens syn og argument',
        'Sosialismens syn og argument',
        'Hvilket argument du synes er sterkest, og hvorfor (du trenger ikke si hva du stemmer)'
      ]}
    ]
  }
  ]
});
})();
