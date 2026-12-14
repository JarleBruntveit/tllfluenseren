/* =====================================================================
   TVERRFAGLIG – Hvor reiser Temu-pakken din? (fellesfag, yrkesfag Vg2 TLL)
   Alle tekster, oppgaver og eksempler er egenprodusert for TLLfluenseren.
   Inspirert av NRK Skoles opplegg «Vært på Temu i det siste?» – filmene er lenket til, ikke kopiert.
   Tverrfaglig tema i overordnet del: Bærekraftig utvikling.
   Kobling: Samfunnskunnskap, Bransjelære kap 8 (verdikjeder), TLL kap 1 (sortering og postpakker).
   Personer og firma i oppgavene er oppdiktet.
   ===================================================================== */
(function(){
TLL.FAG = TLL.FAG || { id: 'tverrfaglig', navn: 'Tverrfaglig' };
const N = {
  nrkTemu:   ['NRK Skole: Vært på Temu i det siste? (filmer og opplegg)', 'https://www.nrk.no/skole/vaert-pa-temu-i-det-siste_-1.17127047', 'NRK Skole'],
  nrkBk:     ['NRK Skole forklarer: Hva er bærekraftig utvikling?', 'https://tv.nrk.no/serie/nrk-skole-forklarer-klima-og-energi/episode/IBOT12041415', 'NRK · Film'],
  nrkSkole:  ['NRK Skole på NRK TV', 'https://tv.nrk.no/programmer/nrk-skole', 'NRK Skole'],
  bl8:       ['Bransjelære kap 8: Verdikjeder på TLLfluenseren', '/bransjelaere/kap8/', 'Bransjelære'],
  tll1:      ['TLL kap 1: Sortering og postpakker på TLLfluenseren', '/transport-logistikk-lofteoperasjoner/kap1/', 'TLL'],
  bl3:       ['Bransjelære kap 3: Grønn logistikk på TLLfluenseren', '/bransjelaere/kap3/', 'Bransjelære']
};
const KOBLING = (tekst, href, navn) => `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med programfagene.</b> ${tekst} <a href="${href}">${navn} →</a></div>`;

TLL.registrer({
  id: 'tv-netthandel',
  fag: 'Tverrfaglig',
  nr: 1,
  kortnavn: 'Netthandel',
  prove: false,
  ressursomrade: false,
  tittel: 'Hvor reiser Temu-pakken din?',
  ingress: 'Følg en netthandelspakke fra fabrikken i Kina til postkassen din – og tilbake igjen som retur. Hva koster reisen, hvem gjør jobben underveis, og hva betyr det for miljøet? Tverrfaglig tema: bærekraftig utvikling.',
  kompetansemal: [
    { kode: 'SAK01-01 · Samfunnskunnskap', tekst: 'drøfte hvordan personlig økonomi, kommersiell påvirkning og forbruk påvirker enkeltpersoner, grupper og samfunnet' },
    { kode: 'TOL02-01 · Bransjelære', tekst: 'beskrive verdikjeder fra produksjon til sluttbruker og gjenvinning' },
    { kode: 'TOL02-01 · KV427', tekst: 'gjøre rede for grunnleggende prinsipper for effektiv drift av lager og terminal' }
  ],
  fotnote: 'Tverrfaglig · Netthandel. Tekster, oppgaver og eksempler er egenprodusert. Personer og firma i oppgavene er oppdiktet. Filmer fra NRK Skole er lenket til, ikke kopiert. Kompetansemål fra Utdanningsdirektoratet (NLOD). Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a> · <a href="/laererrom/tverrfaglig/#netthandel">For lærere: lærerveiledning</a>.',
  ressurser: {
    presentasjon: '',
    ndlaEmne: N.nrkTemu[1],
    ndlaEmneTag: 'NRK Skole',
    ndlaEmneNavn: 'NRK Skole: «Vært på Temu i det siste?»'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Pakkens reise',
    kort: 'Alle leddene en netthandelspakke går gjennom – fra fabrikk og eksportlager til toll, terminal, sortering og «siste mil».',
    bok: 'Bransjelære kap 8 (verdikjeder) · TLL kap 1 (sortering og postpakker) · NRK Skole: «Vært på Temu i det siste?»',
    mal: ['tegne verdikjeden til en netthandelspakke fra produsent til mottaker','forklare hva som skjer på en terminal og i et sorteringsanlegg','forklare hva «siste mil» er, og hvorfor den er dyr'],
    punkter: [
      'En <b>verdikjede</b> er alle leddene en vare går gjennom fra råvare og produksjon til den er hos kunden – og videre til gjenvinning.',
      'En pakke fra en netthandelsplattform i Kina blir produsert på en <b>fabrikk</b>, pakket på et <b>eksportlager</b> og sendt med <b>fly, skip eller tog</b> mot Europa.',
      'Når pakken kommer til Norge, går den gjennom <b>tollbehandling</b>. Siden 2020 skal det betales norsk merverdiavgift også på billige varer fra utenlandske nettbutikker.',
      'På en <b>pakketerminal</b> blir pakkene skannet og sortert etter postnummer. Strekkoden er pakkens «stemme».',
      'Den siste delen av reisen – fra terminalen til hentestedet, pakkeautomaten eller døra – kalles <b>siste mil</b>. Den er ofte den dyreste delen, fordi hver bil leverer mange små pakker til mange adresser.',
      'Hvert ledd i kjeden er en arbeidsplass: lagermedarbeidere, tolldeklarant, terminalarbeider, sjåfør og kundeservice.'
    ],
    ekstra: KOBLING('Vareflyt og verdikjeder er tema i Bransjelære kap 8, og sortering av postpakker er tema i TLL kap 1.', '/bransjelaere/kap8/', 'Gå til Bransjelære kap 8'),
    ndla: [N.nrkTemu, N.bl8, N.tll1],
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Du er en del av kjeden', tekst:['Hver gang noen trykker «kjøp», starter en kjede av folk som skal løfte, skanne, sortere og kjøre pakken.','Som logistikkoperatør eller sjåfør er du et av leddene. Gjør du jobben din nøyaktig, merker kunden det – men de ser deg sjelden.','Fagfolk som forstår hele kjeden, ser hvor feil oppstår og kan foreslå bedre løsninger.'], sporsmal:['Hvilket ledd i kjeden vil du helst jobbe i?','Hva tror du er den vanligste feilen som gjør at en pakke blir forsinket?'], handling:'Neste gang du får en pakke: Finn sporingen og se hvor mange steder pakken har vært innom.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: pakkens reise', kort:[
        ['Verdikjede','Alle leddene en vare går gjennom fra produksjon til sluttbruker – og gjenvinning.'],
        ['Netthandel','Å kjøpe varer på internett og få dem levert.'],
        ['Eksportlager','Lager der varer samles og pakkes før de sendes til utlandet.'],
        ['Tollbehandling','Kontroll og avgiftsberegning når varer kommer inn i landet.'],
        ['Merverdiavgift (mva.)','Avgift som legges på varer og tjenester. Betales også for netthandel fra utlandet.'],
        ['Pakketerminal','Anlegg der pakker blir tatt imot, sortert og sendt videre.'],
        ['Sporing','Skanning i hvert ledd som viser kunden hvor pakken er.'],
        ['Siste mil','Den siste delen av transporten, fra terminal til mottaker.'],
        ['Hentested','Butikk eller pakkeautomat der mottakeren henter pakken.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Hvor er pakken nå?', sp:[
        { q:'Hva er en verdikjede?', a:['En kjede med smykker','Alle leddene en vare går gjennom fra produksjon til sluttbruker','En butikkjede','En lastebil med henger'], r:1, f:'Verdikjeden viser hele veien varen går – og hvem som gjør jobben.' },
        { q:'Hva kalles den siste delen av reisen, fra terminalen til mottakeren?', a:['Første mil','Hovedtransport','Siste mil','Returlogistikk'], r:2, f:'Siste mil er ofte den dyreste delen av transporten.' },
        { q:'Hvor blir pakkene sortert etter postnummer?', a:['På en pakketerminal','På fabrikken','I tollen','Hos kunden'], r:0, f:'Terminalen sorterer pakkene videre til riktig rute.' },
        { q:'Hva gjør strekkoden på pakken?', a:['Pynter pakken','Gjør at pakken kan skannes og spores i hvert ledd','Viser hvor mye varen veier','Viser prisen'], r:1, f:'Uten lesbar strekkode stopper pakken i sorteringen.' },
        { q:'Hvilket transportmiddel er vanlig når billige pakker skal raskt fra Kina til Europa?', a:['Fly','Hest','Sykkel','Ferje over Nordsjøen'], r:0, f:'Mye netthandel går med fly. Skip og tog brukes også, men tar lengre tid.' }
      ]},
      { type:'order', id:'t1-o1', nivaa:2, tittel:'Pakkens reise steg for steg', instr:'Sett leddene i riktig rekkefølge.', steg:[
        'Jakken blir produsert på en fabrikk i Kina',
        'Jakken blir pakket og merket på et eksportlager',
        'Pakken flys til Europa sammen med tusenvis av andre pakker',
        'Pakken blir tollbehandlet, og avgiften blir beregnet',
        'Pakken blir skannet og sortert på en pakketerminal i Norge',
        'Sjåføren leverer pakken til et hentested eller en pakkeautomat'
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Hvilket ledd?', instr:'Sorter arbeidsoppgavene etter hvor i kjeden de skjer.', kat:['Lager i utlandet','Terminal i Norge','Siste mil'], items:[
        ['Plukke varen fra hylla og pakke den',0,'Plukk og pakking skjer på lageret før pakken sendes.'],
        ['Skrive ut og feste fraktetikett',0,'Etiketten festes før pakken forlater lageret.'],
        ['Skanne pakker inn fra flycontainere',1,'Inngående skanning skjer når pakkene kommer til terminalen.'],
        ['Sortere pakker etter postnummer',1,'Sorteringen fordeler pakkene på riktige ruter.'],
        ['Laste bilen etter kjørerekkefølgen',2,'Bilen lastes slik at første stopp ligger lettest til.'],
        ['Fylle pakkeautomaten',2,'Leveringen til automaten er siste ledd før kunden.']
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Drøft kjeden', sp:[
        { q:'Hvorfor er siste mil ofte den dyreste delen av transporten?', a:['Fordi bilene er større','Fordi hver bil kjører til mange adresser med få pakker per stopp','Fordi det er lengst avstand','Fordi det ikke finnes sjåfører'], r:1, f:'Mange stopp, kø og ventetid gir høy kostnad per pakke.' },
        { q:'Mottakeren er ikke hjemme, og pakken må kjøres ut på nytt. Hva er den beste vurderingen?', a:['Det koster ingenting','Det gir dobbel kjøring, mer utslipp og høyere kostnad for transportøren','Det er bare et problem for kunden','Det gir mer lønn til alle'], r:1, f:'Derfor bruker mange transportører pakkeautomater og hentesteder.' },
        { q:'Hvorfor kan billig frakt fra utlandet være et problem for norske butikker?', a:['Norske butikker får billigere varer','Konkurransen blir hard når utenlandske aktører har lave priser og lave fraktkostnader','Det har ingen betydning','Det gir flere norske butikker'], r:1, f:'Pris er bare én del av bildet. Miljø og arbeidsvilkår teller også.' },
        { q:'Hva er en grunn til at det ble innført mva. på billige varer fra utlandet?', a:['For å gjøre konkurransen likere for norske og utenlandske nettbutikker','For å stoppe all netthandel','For å gjøre frakten gratis','For å få færre terminaler'], r:0, f:'Før slapp mange småpakker avgift, mens norske butikker måtte betale.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Tegn og forklar verdikjeden', q:'Velg en vare du eller noen du kjenner har kjøpt på nett. Beskriv hele verdikjeden fra produksjon til den kom fram. Bruk sporingen hvis du har den.', punkter:[
        'Hvor varen ble produsert, og hvordan du vet det',
        'Alle leddene pakken var innom (minst fem)',
        'Hvilke transportmidler som ble brukt',
        'Minst tre yrker som var med på å få pakken fram',
        'Hvilket ledd du mener er mest sårbart for feil, og hvorfor'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'B-01', tittel: 'Returer, forbruk og bærekraft',
    kort: 'Hva en retur koster i transport, håndtering og miljø – og hva du og transportbedriftene kan gjøre for at netthandel blir mer bærekraftig.',
    bok: 'Bransjelære kap 3 (grønn logistikk) og kap 8 (gjenvinning) · NRK Skole: «Fast fashion – planetens siste skrik?»',
    mal: ['forklare hva returlogistikk er','regne ut hva en retur koster for en nettbutikk','foreslå tiltak som gjør netthandel mer bærekraftig, både for kunden og for transportbedriften'],
    punkter: [
      '<b>Returlogistikk</b> er alt som skjer når en vare sendes tilbake: ny frakt, mottak, kontroll, ompakking og innrydding – eller kassering.',
      'En retur kan koste butikken mer enn varen er verdt. Da lønner det seg noen ganger å kaste varen i stedet for å selge den igjen.',
      '<b>Fast fashion</b> betyr billige klær som produseres raskt og brukes kort tid. Klesindustrien har store utslipp og bruker mye vann og kjemikalier.',
      'Mange små pakker gir mange turer. Det gir <b>utslipp</b>, kø og slitasje på veiene.',
      'Kunden kan handle mer bevisst: samle bestillinger, sjekke størrelsen, kjøpe brukt og bruke ting lenger.',
      'Transportbedriften kan bruke <b>fullere biler</b>, elbiler og elsykler på siste mil, pakkeautomater og smart ruteplanlegging. Dette kalles <b>grønn logistikk</b>.'
    ],
    ekstra: KOBLING('Grønn logistikk og miljøvennlig drift er tema i Bransjelære kap 3.', '/bransjelaere/kap3/', 'Gå til Bransjelære kap 3'),
    ndla: [N.nrkTemu, N.nrkBk, N.bl3, N.bl8],
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Små valg, store kjeder', tekst:['Et klikk på «kjøp» tar to sekunder. Pakken som kommer, har reist tusenvis av kilometer og gått gjennom mange hender.','Du trenger ikke slutte å handle på nett. Men du kan tenke deg om før du klikker – særlig hvis du tror du kommer til å returnere.','Fagfolk i logistikk kan gjøre mye: En sjåfør som kjører smart og en terminal som fyller bilene godt, sparer miljøet hver eneste dag.'], sporsmal:['Hvor mange pakker har du fått den siste måneden?','Hvilket kjøp angrer du på, og hvorfor?'], handling:'Vent 24 timer før neste nettkjøp du ikke trenger med en gang. Kjøper du det fortsatt?' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: retur og bærekraft', kort:[
        ['Returlogistikk','Alt som skjer når en vare sendes tilbake fra kunden.'],
        ['Fast fashion','Billige klær som lages raskt og brukes kort tid.'],
        ['Haul','Video der noen viser fram mange ting de har kjøpt på én gang.'],
        ['Bærekraftig utvikling','Utvikling som dekker dagens behov uten å ødelegge for framtidige generasjoner.'],
        ['Grønn logistikk','Logistikk som gir minst mulig utslipp og avfall.'],
        ['Fyllingsgrad','Hvor full bilen eller lasterommet er. Høy fyllingsgrad gir færre turer.'],
        ['Gjenbruk','Å bruke en ting på nytt, for eksempel ved å kjøpe brukt.'],
        ['Kommersiell påvirkning','Reklame og markedsføring som skal få deg til å kjøpe.']
      ]},
      { type:'tf', id:'t2-tf', nivaa:1, tittel:'Sant eller usant: returer', ps:[
        ['En retur gir ny transport og mer håndtering.', true, 'Pakken må kjøres tilbake, tas imot og kontrolleres.'],
        ['Alle returvarer blir solgt på nytt.', false, 'Noen varer blir kastet fordi det koster for mye å håndtere dem.'],
        ['Høy fyllingsgrad i bilene gir færre turer og mindre utslipp.', true, 'Fulle biler er et viktig tiltak i grønn logistikk.'],
        ['Gratis frakt betyr at transporten ikke koster noe.', false, 'Noen betaler alltid – ofte er kostnaden lagt inn i varens pris.'],
        ['Pakkeautomater kan gi færre bomturer på siste mil.', true, 'Sjåføren leverer mange pakker på ett stopp.']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Regn ut returen', sp:[
        { q:'Jakken kostet 199 kr. Returen koster butikken 120 kr i frakt og 40 kr i håndtering. Hvor mye er igjen av salgssummen?', a:['79 kr','39 kr','160 kr','0 kr'], r:1, f:'199 − 120 − 40 = 39 kr. Da er ikke innkjøpet av jakken betalt ennå.' },
        { q:'En nettbutikk har 1 000 returer i måneden. Hver retur koster 160 kr. Hva koster returene totalt?', a:['16 000 kr','160 000 kr','1 600 kr','1 160 kr'], r:1, f:'1 000 × 160 kr = 160 000 kr i måneden.' },
        { q:'Hvorfor kaster noen nettbutikker returvarer?', a:['Fordi kontroll, ompakking og innrydding koster mer enn varen er verdt','Fordi det er påbudt','Fordi varene er farlige','Fordi kundene vil det'], r:0, f:'Billige varer tåler ikke kostnaden ved returlogistikk.' },
        { q:'En bil kan ta 200 pakker, men kjører ut med 80. Hva er fyllingsgraden?', a:['80 %','40 %','20 %','60 %'], r:1, f:'80 / 200 = 0,4 = 40 %. Lav fyllingsgrad gir flere turer for samme mengde pakker.' }
      ]},
      { type:'match', id:'t2-m1', nivaa:2, tittel:'Problem og tiltak', instr:'Koble problemet med et tiltak som kan løse det.', par:[
        ['Mange returer fordi klærne ikke passer','Bedre størrelsesguide og sjekk før kjøp'],
        ['Halvtomme biler på siste mil','Samle pakker og planlegge ruter bedre'],
        ['Mange bomturer når kunden ikke er hjemme','Pakkeautomater og hentesteder'],
        ['Store utslipp fra dieselbiler i byen','Elbiler og elsykler på siste mil'],
        ['Klær som bare brukes noen få ganger','Kjøpe brukt og bruke ting lenger']
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Terminalen før Black Week', intro:'Du er terminalarbeider hos Sørvest Pakke AS i Sandnes. Uka etter Black Week kommer det dobbelt så mange pakker som vanlig – og etterpå kommer returene.', steg:[
        { q:'Bilene går ut halvfulle fordi pakkene sorteres for sent. Hva foreslår du?', valg:[
          { t:'Starte sorteringen tidligere og samle pakker til faste ruter', ok:true, f:'Riktig. God planlegging gir fullere biler og færre turer.' },
          { t:'Sende ut flere biler med enda færre pakker', ok:false, f:'Det gir flere turer, mer utslipp og høyere kostnad.' },
          { t:'Vente med å kjøre til neste uke', ok:false, f:'Kundene forventer levering. Løsningen er bedre flyt, ikke stopp.' }
        ]},
        { q:'Mange kunder er ikke hjemme når sjåføren kommer. Hva er det beste tiltaket?', valg:[
          { t:'Tilby levering i pakkeautomat eller på hentested', ok:true, f:'Riktig. Da leveres mange pakker på ett stopp.' },
          { t:'Kjøre ut på nytt samme kveld', ok:false, f:'Det gir dobbel kjøring.' },
          { t:'Sette pakken utenfor døra uten beskjed', ok:false, f:'Pakken kan bli stjålet eller ødelagt, og kunden har ikke kvittert.' }
        ]},
        { q:'Returene hoper seg opp. Sjefen spør hva som kan gjøres på sikt. Hva svarer du?', valg:[
          { t:'Snakke med nettbutikkene om bedre produktinformasjon og samle returene på faste dager', ok:true, f:'Riktig. Færre returer og samlet transport gir lavere kostnad og mindre utslipp.' },
          { t:'Kaste alle returene', ok:false, f:'Det er sløsing og dårlig for miljøet.' },
          { t:'Ikke ta imot returer', ok:false, f:'Kunden har rett til å returnere etter angrerettloven.' }
        ]}
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Drøft: Er netthandel et problem?', q:'Se filmen «Fast fashion – planetens siste skrik?» i NRK Skoles opplegg. Drøft om økt netthandel er et problem for miljøet, eller om det kan løses med bedre logistikk.', punkter:[
        'Minst to argumenter for at netthandel er et miljøproblem',
        'Minst to argumenter for at logistikken kan gjøre netthandel bedre',
        'Ett tiltak for deg som kunde og ett for transportbedriften',
        'Hvem som har mest ansvar: kunden, butikken, transportøren eller politikerne',
        'Din egen konklusjon med begrunnelse'
      ]}
    ]
  }
  ]
});
})();
