/* =====================================================================
   KROPPSØVING – Trening og helse i yrket (fellesfag, Vg2 TLL)
   Alle tekster, oppgaver og eksempler er egenprodusert for TLLfluenseren.
   Faglig grunnlag: Utdanningsdirektoratet (KRO01-06), Helsedirektoratets råd om fysisk aktivitet,
   NDLA Kroppsøving (lenket til, ikke kopiert), Bransjelære kap 5 og TLL kap 8 på TLLfluenseren.
   Personer og firma er oppdiktet. Bruker den felles motoren i /transport-logistikk-lofteoperasjoner/felles/.
   Bevisst valg: Siden handler om helse, mestring og en kropp som tåler yrket – ikke om vekt eller utseende.
   ===================================================================== */
(function(){
TLL.FAG = TLL.FAG || { id: 'kroppsoving', navn: 'Kroppsøving' };
const N = {
  ndla:      ['Kroppsøving (vg2) på NDLA', 'https://ndla.no/f/kroppsoving-vg2/ef3ac9038dd8', 'Fag'],
  aktivitet: ['Helsedirektoratet: Råd om fysisk aktivitet', 'https://www.helsedirektoratet.no/faglige-rad/fysisk-aktivitet-i-forebygging-og-behandling', 'Kilde'],
  bl5:       ['Bransjelære kap 5 Kosthold og helse', '/bransjelaere/kap5/', 'Bransjelære'],
  tll8:      ['TLL kap 8 Førstehjelp', '/transport-logistikk-lofteoperasjoner/kap8/', 'TLL'],
  sovnTren:  ['Søvn, trening og kosthold (NDLA)', 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/sovn-trening-og-kosthold/c68c7e919b', 'Film'],
  arbtilsyn: ['Arbeidstilsynet: Ergonomisk arbeidsmiljø', 'https://www.arbeidstilsynet.no/arbeidsmiljo/ergonomi/', 'Kilde']
};
const BL5 = (tekst, tema) => `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med Bransjelære.</b> ${tekst} <a href="/bransjelaere/kap5/${tema ? '#/' + tema : ''}">Gå til Bransjelære kap 5 →</a></div>`;

TLL.registrer({
  id: 'kro-helse',
  fag: 'Kroppsøving',
  nr: 1,
  kortnavn: 'Trening og helse i yrket',
  prove: false,
  ressursomrade: false,
  tittel: 'Trening og helse i yrket',
  ingress: 'Hvordan du trener på egen hånd, hva ulike aktiviteter gjør med kroppen, hvordan du får en kropp som tåler løft, sitting og skift – og hvorfor aktivitet er bra for hodet også etter at skolen er over.',
  kompetansemal: [
    { kode: 'KRO01-06 · Vg2', tekst: 'gjennomføre leker, idrettsaktiviteter og andre bevegelsesaktiviteter og forstå hvordan ulike aktiviteter påvirker og utvikler koordinasjon, styrke, utholdenhet og bevegelighet' },
    { kode: 'KRO01-06 · Vg2', tekst: 'utføre trening på egen hånd og reflektere over hvordan fysisk aktivitet kan fremme god psykisk og fysisk helse og bidra til en helsefremmende livsstil etter avsluttet skolegang og i framtidig arbeidsliv' }
  ],
  fotnote: 'Kroppsøving · Trening og helse i yrket. Tekster, oppgaver og eksempler er egenprodusert. Personer og firma er oppdiktet. Fagstoff fra NDLA og Helsedirektoratet er lenket til, ikke kopiert. Kompetansemål fra Utdanningsdirektoratet (NLOD). Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a>.',
  ressurser: {
    presentasjon: '',
    ndlaEmne: N.ndla[1],
    ndlaEmneNavn: 'Kroppsøving (vg2) på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Trening på egen hånd',
    kort: 'Styrke, utholdenhet, bevegelighet og koordinasjon – og hvordan du lager en treningsøkt og en plan du faktisk klarer å følge.',
    bok: 'Helsedirektoratet: råd om fysisk aktivitet',
    mal: ['forklare hva styrke, utholdenhet, bevegelighet og koordinasjon er, og hvordan de trenes','sette opp en treningsøkt med oppvarming, hoveddel og avslutning','lage en realistisk treningsplan og følge den over tid'],
    punkter: [
      '<b>Utholdenhet</b> (kondisjon) er hvor lenge hjertet, lungene og musklene orker. Trenes med for eksempel løping, sykling, svømming og rask gange.',
      '<b>Styrke</b> er hvor mye kraft musklene kan gi. Trenes med egen kroppsvekt (knebøy, armhevinger, planke) eller vekter.',
      '<b>Bevegelighet</b> er hvor langt du kan bevege leddene. Trenes med tøying og rolige bevegelser.',
      '<b>Koordinasjon</b> er hvordan kroppen samarbeider – balanse, timing og teknikk. Trenes med ballspill, dans og balanseøvelser.',
      'En økt har <b>oppvarming</b> (5–10 minutter rolig), <b>hoveddel</b> og <b>avslutning</b> (rolig og tøying).',
      'Helsedirektoratet anbefaler minst <b>60 minutter aktivitet om dagen</b> for ungdom, og <b>styrketrening</b> flere ganger i uka.',
      '<b>Progresjon</b>: Øk litt om gangen – flere repetisjoner, litt lengre tur eller litt tyngre. Gi kroppen <b>hvile</b> mellom hardere økter.',
      'Den beste treningen er den du faktisk gjør. Velg noe du liker, sett <b>små mål</b> og skriv ned hva du har gjort.'
    ],
    ekstra: BL5('I Bransjelære kap 5 lærer du hvordan aktivitet og kosthold henger sammen med livsstilssykdommer.', 't4'),
    ndla: [N.ndla, N.aktivitet],
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Ti minutter teller', tekst:['Mange tror at trening må være lange, harde økter for å telle.','Men ti minutter med knebøy og armhevinger i stua er bedre enn den perfekte økta du aldri gjør.','Start der du er. Ikke der du tror du burde være.'], sporsmal:['Hvilken aktivitet kunne du tenkt deg å bli bedre i?','Hva er det minste du kan gjøre hver dag?'], handling:'Gjør 10 minutter med styrkeøvelser for egen kroppsvekt tre dager denne uka.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: trening', kort:[
        ['Utholdenhet','Hvor lenge du orker å holde på. Kalles også kondisjon.'],
        ['Styrke','Hvor mye kraft musklene kan gi.'],
        ['Bevegelighet','Hvor langt du kan bevege leddene.'],
        ['Koordinasjon','Hvordan kroppen samarbeider: balanse, timing og teknikk.'],
        ['Oppvarming','Rolig start som gjør kroppen klar for trening.'],
        ['Repetisjon','Én gjennomføring av en øvelse.'],
        ['Sett','En serie med repetisjoner, for eksempel 3 sett × 10 knebøy.'],
        ['Progresjon','Å øke belastningen litt etter litt.'],
        ['Restitusjon','Hvile og gjenoppbygging etter trening.'],
        ['Egen kroppsvekt','Trening uten utstyr, for eksempel armhevinger og planke.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Treningsformer', sp:[
        { q:'Hva trener du mest med løping?', a:['Utholdenhet','Bevegelighet','Koordinasjon alene','Ingenting'], r:0, f:'Løping er klassisk kondisjonstrening.' },
        { q:'Hvilken øvelse trener styrke?', a:['Knebøy','Tøying','Rolig gange','Balanse på én fot'], r:0, f:'Knebøy styrker bein og sete.' },
        { q:'Hva er bevegelighet?', a:['Hvor langt du kan bevege leddene','Hvor fort du løper','Hvor tungt du løfter','Hvor lenge du orker'], r:0, f:'Tøying bedrer bevegeligheten.' },
        { q:'Hvorfor varmer du opp?', a:['For å gjøre kroppen klar og redusere risikoen for skader','For å bli sliten','For å spare tid','Det trengs ikke'], r:0, f:'Musklene blir varmere og mer smidige.' },
        { q:'Hva betyr progresjon?', a:['Å øke belastningen litt etter litt','Å trene like mye hele livet','Å slutte å trene','Å trene hardt hver dag'], r:0, f:'Små økninger gir fremgang uten skader.' },
        { q:'Hvor mye aktivitet anbefales for ungdom?', a:['Minst 60 minutter om dagen','10 minutter i uka','Bare i gymtimene','To timer hver natt'], r:0, f:'Helsedirektoratets anbefaling.' }
      ]},
      { type:'order', id:'t1-o1', nivaa:2, tittel:'Bygg en treningsøkt', instr:'Sett delene av en styrkeøkt på 40 minutter i riktig rekkefølge.', steg:[
        'Rolig oppvarming i 5–10 minutter, for eksempel jogging eller sykling',
        'Lette versjoner av øvelsene du skal gjøre',
        'Hoveddel: knebøy, armhevinger og planke i 3 sett',
        'Kort pause mellom settene',
        'Rolig nedtrapping',
        'Tøying og notat i treningsdagboka'
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Planlegg treningen', sp:[
        { q:'Du har trent hard styrke på beina i dag. Hva er lurt i morgen?', a:['En rolig økt eller hvile for beina','Samme harde økt igjen','Ingenting resten av måneden','Løpe maraton'], r:0, f:'Musklene trenger restitusjon.' },
        { q:'Du klarer 10 armhevinger. Hvordan får du progresjon?', a:['Øke til 11–12 neste uke','Gjøre 50 i morgen','Slutte','Bare gjøre 10 for alltid'], r:0, f:'Små økninger over tid.' },
        { q:'Du har ikke tilgang til treningssenter. Hva kan du gjøre?', a:['Trene med egen kroppsvekt hjemme eller ute','Ingenting','Bare trene om sommeren','Kjøpe dyrt utstyr først'], r:0, f:'Egen kroppsvekt holder lenge.' },
        { q:'Hvilken plan er mest realistisk for en som ikke har trent på lenge?', a:['Tre korte økter i uka med noe du liker','To timer hver dag fra i morgen','Én hard økt i måneden','Ingen plan'], r:0, f:'Start lite og bygg opp.' },
        { q:'Hvorfor er det lurt å skrive treningsdagbok?', a:['Du ser fremgangen din og blir mer motivert','Fordi læreren krever det','For å få flere likes','Det er ikke lurt'], r:0, f:'Fremgang motiverer.' },
        { q:'Hvilken aktivitet trener koordinasjon best?', a:['Ballspill','Sitte på sykkel i ro','Ligge på sofaen','Stå stille'], r:0, f:'Ballspill krever balanse, timing og samspill.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder treningen', sp:[
        { q:'Hvorfor gir det ofte bedre resultat å trene litt flere ganger i uka enn én lang økt?', a:['Kroppen får jevnlige signaler om å bli sterkere, og du får tid til restitusjon','Fordi lange økter er farlige','Fordi kroppen bare tåler ti minutter','Det gir ikke bedre resultat'], r:0, f:'Regelmessighet er nøkkelen.' },
        { q:'Hvorfor er det lurt å kombinere styrke og utholdenhet?', a:['De påvirker helsa på ulike måter, og et fysisk yrke krever begge','Fordi det er kjedelig å gjøre én ting','Fordi utholdenhet er farlig','Det er ikke lurt'], r:0, f:'Allsidig trening gir en kropp som tåler mer.' },
        { q:'En venn vil trene hver dag med maks innsats. Hva er den beste tilbakemeldingen?', a:['Variasjon og hviledager gir bedre fremgang og færre skader','Det er perfekt','Han burde trene to ganger om dagen','Han bør slutte'], r:0, f:'Restitusjon er en del av treningen.' },
        { q:'Hva er det viktigste for at en treningsplan skal fungere over tid?', a:['At den passer hverdagen din og inneholder aktiviteter du liker','At den er så hard som mulig','At den er lik for alle','At den er dyr'], r:0, f:'Motivasjon og realisme slår perfeksjon.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Min treningsplan', q:'Lag en treningsplan for fire uker som passer hverdagen din. Prøv den ut, skriv ned hva du gjorde, og vurder etter fire uker.', punkter:[
        'Mål for perioden',
        'Når og hvor du trener, og hvilke øvelser',
        'Hvordan planen dekker styrke, utholdenhet og bevegelighet',
        'Hvordan du la inn progresjon',
        'Vurdering: Hva gikk bra, og hva vil du endre?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'En kropp som tåler yrket',
    kort: 'Hvordan styrke, gode løft, pauser og søvn hjelper deg å holde ut i et yrke med løft, mye sitting og skiftarbeid.',
    bok: 'Bransjelære kap 5 · Arbeidstilsynet',
    mal: ['forklare hvilke belastninger et yrke i transport og logistikk gir kroppen','vise og forklare gode løfteprinsipper','lage enkle pauseøvelser for en sjåfør eller lagerarbeider'],
    punkter: [
      'Jobber på lager og i transport gir mange belastninger: <b>tunge og gjentatte løft</b>, <b>mye sitting</b> bak rattet, <b>vibrasjoner</b> fra kjøretøy og truck, og <b>skiftarbeid</b>.',
      'Sterke <b>mage- og ryggmuskler</b> og sterke <b>bein</b> beskytter ryggen når du løfter.',
      'Gode løfteprinsipper: Stå nær godset, <b>bøy i knærne</b>, hold ryggen rett, løft med beina, hold godset <b>nær kroppen</b>, og <b>unngå å vri</b> deg mens du løfter. Bruk hjelpemidler når du kan.',
      'Er noe for tungt eller uhåndterlig: <b>Be om hjelp</b> eller bruk jekketralle eller truck. Det er ikke svakt – det er profesjonelt.',
      'Etter lange perioder med sitting: Gå ut av bilen i pausene, gå en tur og <b>strekk</b> på hofter, rygg og nakke.',
      '<b>Søvn og hvile</b> er en del av treningen. Kroppen bygger seg opp når du hviler.',
      'Mange skader kommer gradvis. Små plager som varer over tid, bør tas på alvor – si fra og få hjelp tidlig.'
    ],
    ekstra: BL5('I Bransjelære kap 5 lærer du hvorfor søvn og rusfrihet er avgjørende for sikkerheten i yrket.', 't5'),
    ndla: [N.arbtilsyn, N.sovnTren, N.bl5],
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'En lang karriere', tekst:['Du skal kanskje jobbe i 45 år. Det er mange tusen løft og mange tusen timer bak rattet.','De som holder ut lengst, er ikke alltid de sterkeste. Det er de som tar vare på kroppen hver dag.','Gode vaner i dag er en investering i deg som 60-åring.'], sporsmal:['Hvilke belastninger merker du allerede i kroppen etter en dag i praksis?','Hvem kjenner du som har jobbet fysisk i mange år? Hva gjør de for å holde seg i form?'], handling:'Øv på et riktig løft fem ganger med en tom eske – til det sitter.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: kropp og yrke', kort:[
        ['Ergonomi','Å tilpasse arbeidet til kroppen, slik at du unngår belastningsskader.'],
        ['Belastningsskade','Skade som kommer gradvis av gjentatt eller ensidig belastning.'],
        ['Løfteteknikk','Måten du løfter på for å skåne ryggen.'],
        ['Kjernemuskulatur','Musklene rundt mage og rygg som holder kroppen stabil.'],
        ['Vibrasjoner','Rystelser fra kjøretøy og maskiner som belaster kroppen.'],
        ['Statisk arbeid','Å holde samme stilling lenge, for eksempel å sitte bak rattet.'],
        ['Pauseøvelse','Kort øvelse for å bevege kroppen i en pause.'],
        ['Skiftarbeid','Arbeid til ulike tider på døgnet.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Kroppen i jobben', sp:[
        { q:'Hvor skal godset være når du løfter?', a:['Nær kroppen','Langt ut fra kroppen','Over hodet','Bak ryggen'], r:0, f:'Jo nærmere kroppen, jo mindre belastning på ryggen.' },
        { q:'Hva bør du unngå når du løfter?', a:['Å vri deg','Å bøye knærne','Å holde ryggen rett','Å stå nær godset'], r:0, f:'Vridning under løft belaster ryggen mye.' },
        { q:'Hvilke muskler beskytter ryggen mest?', a:['Mage og rygg (kjernemuskulaturen)','Armene','Fingrene','Kjeven'], r:0, f:'En sterk kjerne gir stabil rygg.' },
        { q:'Hva er en belastningsskade?', a:['En skade som kommer gradvis av gjentatt belastning','En skade fra en ulykke','En forkjølelse','En hjernerystelse'], r:0, f:'Den kommer sakte, ofte uten at man merker det.' },
        { q:'Hva gjør du med et løft som er for tungt?', a:['Ber om hjelp eller bruker hjelpemidler','Løfter likevel','Drar det over gulvet med ryggen','Lar det ligge og går hjem'], r:0, f:'Det er profesjonelt å be om hjelp.' },
        { q:'Hva er ergonomi?', a:['Å tilpasse arbeidet til kroppen','En type truck','En treningsform','Et fraktbrev'], r:0, f:'God ergonomi forebygger skader.' }
      ]},
      { type:'order', id:'t2-o1', nivaa:2, tittel:'Et riktig løft', instr:'Sett stegene i et riktig løft av en tung eske fra gulvet i rekkefølge.', steg:[
        'Vurder vekten, og om du trenger hjelp eller hjelpemiddel',
        'Stå nær esken med føttene litt fra hverandre',
        'Bøy i knærne og hold ryggen rett',
        'Ta et godt grep og hold esken nær kroppen',
        'Løft med beina uten å rykke',
        'Snu med føttene i stedet for å vri overkroppen'
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Belastninger i praksis', sp:[
        { q:'En sjåfør har kjørt i tre timer og skal laste av tunge kolli. Hva bør han gjøre først?', a:['Gå litt og varme opp kroppen før han løfter','Løfte med en gang','Sitte litt til','Spise en stor middag'], r:0, f:'Stive muskler etter sitting øker skaderisikoen.' },
        { q:'En lagermedarbeider plukker mange små varer fra gulvhøyde hele dagen. Hva kan redusere belastningen?', a:['Bytte på oppgaver og bruke riktig teknikk','Plukke fortere','Ta færre pauser','Bøye ryggen i stedet for knærne'], r:0, f:'Variasjon og teknikk reduserer ensidig belastning.' },
        { q:'Hvilken pauseøvelse passer for en sjåfør?', a:['Gå en tur og strekke hofter og rygg','Sitte i bilen og spille på mobilen','Ligge i senga','Løfte bilen'], r:0, f:'Bevegelse motvirker stivhet.' },
        { q:'Du får vondt i nakken etter mange timer med truckkjøring. Hva gjør du?', a:['Sier fra, får justert setet og gjør pauseøvelser','Tåler det','Slutter å bruke trucken uten å si noe','Tar smertestillende hver dag'], r:0, f:'Si fra tidlig, før det blir en skade.' },
        { q:'Hvordan kan styrketrening hjelpe en truckfører?', a:['Sterke kjernemuskler tåler vibrasjoner og stillesitting bedre','Det hjelper ikke','Det gjør trucken lettere','Fordi trucken krever store armer'], r:0, f:'En sterk kropp tåler belastninger bedre.' },
        { q:'Hvorfor er søvn viktig for en som jobber fysisk?', a:['Kroppen bygger seg opp når du sover, og du får bedre konsentrasjon','Fordi man ikke skal trene','Fordi søvn gir lavere lønn','Det er ikke viktig'], r:0, f:'Søvn er en del av restitusjonen.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder belastningen', sp:[
        { q:'Hvorfor kan belastningsskader være vanskelige å forebygge?', a:['De kommer gradvis, og mange tar ikke små plager på alvor før det er for sent','Fordi de alltid kommer av ulykker','Fordi de ikke finnes','Fordi de er lette å se'], r:0, f:'Si fra om plager tidlig.' },
        { q:'Hvem har ansvar for at arbeidet er ergonomisk riktig?', a:['Både arbeidsgiveren, som skal legge til rette, og arbeidstakeren, som skal bruke riktig teknikk og si fra','Bare arbeidstakeren','Bare legen','Ingen'], r:0, f:'Arbeidsmiljøloven gir plikter til begge.' },
        { q:'Hva er den beste begrunnelsen for at en bedrift kjøper løftehjelpemidler?', a:['Færre skader, mindre sykefravær og ansatte som holder ut lenger','For å få fine bilder','Fordi det er billig','Det er ingen grunn'], r:0, f:'Forebygging lønner seg.' },
        { q:'Hvorfor er trening ekstra viktig for sjåfører som sitter mye?', a:['Mye sitting gir svake muskler og stivhet, og øker risikoen for plager og livsstilssykdommer','Fordi de har god tid','Fordi bilen krever det','Det er ikke viktig'], r:0, f:'Aktivitet i fritiden veier opp for stillesitting i jobben.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Pauseprogram for sjåfører', q:'Lag et pauseprogram på fem minutter for en sjåfør eller truckfører. Prøv det selv, og forklar hvorfor du valgte øvelsene.', punkter:[
        'Minst fire øvelser',
        'Hvilke kroppsdeler hver øvelse hjelper',
        'Hvordan øvelsene kan gjøres ved bilen eller på lageret',
        'Hvor ofte de bør gjøres',
        'Hvordan det føltes da du prøvde'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Aktivitet for livet',
    kort: 'Hvordan fysisk aktivitet gir bedre psykisk og fysisk helse, og hvordan du kan holde deg aktiv etter skolen – også med lange arbeidsdager.',
    bok: 'Bransjelære kap 5 · Helsedirektoratet',
    mal: ['forklare hvordan fysisk aktivitet påvirker psykisk og fysisk helse','reflektere over hva som kan hindre deg i å være aktiv, og hvordan du kan løse det','lage en plan for en aktiv hverdag i arbeidslivet'],
    punkter: [
      'Fysisk aktivitet kan gi <b>bedre humør</b>, <b>mindre stress</b>, <b>bedre søvn</b> og <b>bedre konsentrasjon</b>.',
      'Aktivitet forebygger <b>livsstilssykdommer</b> som diabetes type 2, høyt blodtrykk og hjerte- og karsykdom.',
      '<b>Mestring</b> – å oppleve at du klarer noe – gir selvtillit, både i trening og i jobb.',
      'Etter skolen er det ingen gymtimer lenger. Da må du selv finne aktiviteter som passer: <b>idrettslag</b>, <b>bedriftsidrett</b>, <b>tur i naturen</b>, sykle til jobb.',
      '<b>Friluftsliv</b> er gratis og bra både for kropp og hode. Norge har allemannsretten.',
      'Vanlige hindringer er tid, energi og motivasjon. Løsningen er ofte å velge noe du liker, gjøre det sammen med andre og legge det inn i hverdagen.',
      'Er du lenge nedstemt eller sliten, er det lurt å <b>snakke med noen</b> – aktivitet kan hjelpe, men erstatter ikke hjelp når du trenger det.'
    ],
    ekstra: BL5('I Bransjelære kap 5 lærer du mer om stress, utbrenthet og hvordan trening kan virke inn på psykisk helse.', 't4'),
    ndla: [N.ndla, N.aktivitet, N.bl5, N.tll8],
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Ingen gymtimer etter skolen', tekst:['I dag har du kroppsøving på timeplanen. Om noen år har du ikke det.','Da er det bare deg som bestemmer om du beveger deg.','Det du lærer nå – å finne noe du liker – er det som holder deg i form senere.'], sporsmal:['Hvilken aktivitet tror du at du fortsatt gjør om ti år?','Hva skal til for at du holder på med den?'], handling:'Finn ut om det finnes et idrettslag, en bedriftsidrett eller en turgruppe nær deg som du kunne tenke deg å prøve.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: aktivitet for livet', kort:[
        ['Mestring','Følelsen av å klare noe.'],
        ['Motivasjon','Det som driver deg til å gjøre noe.'],
        ['Indre motivasjon','Når du gjør noe fordi du liker det.'],
        ['Ytre motivasjon','Når du gjør noe for å få en belønning eller unngå noe.'],
        ['Bedriftsidrett','Idrett og trening som arbeidsplassen organiserer.'],
        ['Friluftsliv','Aktivitet i naturen, som tur, fiske og telting.'],
        ['Allemannsretten','Retten alle har til å ferdes i norsk natur.'],
        ['Helsefremmende','Noe som gir bedre helse.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Aktivitet og helse', sp:[
        { q:'Hva kan fysisk aktivitet gjøre for psykisk helse?', a:['Gi bedre humør og mindre stress','Gjøre deg mer stresset','Ingenting','Gjøre deg mer trøtt hele tiden'], r:0, f:'Aktivitet er bra for hodet.' },
        { q:'Hva er mestring?', a:['Følelsen av å klare noe','Å vinne alltid','Å trene alene','Å være best'], r:0, f:'Mestring gir selvtillit.' },
        { q:'Hva er bedriftsidrett?', a:['Trening og idrett som arbeidsplassen organiserer','En type truck','Et lønnstillegg','En pause'], r:0, f:'Mange bedrifter har bedriftsidrettslag.' },
        { q:'Hva er indre motivasjon?', a:['Å gjøre noe fordi du liker det','Å gjøre noe for penger','Å gjøre noe fordi du må','Å ikke gjøre noe'], r:0, f:'Indre motivasjon varer ofte lengst.' },
        { q:'Hva gir allemannsretten deg rett til?', a:['Å ferdes i norsk natur','Å kjøre bil uten førerkort','Å fiske overalt uten regler','Å bygge hytte hvor du vil'], r:0, f:'Du kan gå tur og raste i naturen, med visse regler.' },
        { q:'Hvilken livsstilssykdom kan fysisk aktivitet forebygge?', a:['Diabetes type 2','Forkjølelse','Brukket arm','Allergi'], r:0, f:'Aktivitet bedrer blodsukkerreguleringen.' }
      ]},
      { type:'match', id:'t3-m1', nivaa:2, tittel:'Hindring og løsning', instr:'Koble hindringen med en mulig løsning.', par:[
        ['«Jeg har ikke tid.»','Sykle eller gå til jobb og bruk pausene'],
        ['«Jeg er for sliten etter jobb.»','Tren om morgenen eller i helgen, og sørg for nok søvn'],
        ['«Jeg liker ikke å trene alene.»','Bli med i idrettslag, bedriftsidrett eller tren med en venn'],
        ['«Treningssenter er for dyrt.»','Tren ute eller med egen kroppsvekt'],
        ['«Jeg vet ikke hva jeg liker.»','Prøv ulike aktiviteter i noen uker'],
        ['«Jeg jobber skift.»','Lag en fleksibel plan med korte økter når det passer']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Aktiv i arbeidslivet', sp:[
        { q:'Amir har begynt i fast jobb og kommer sliten hjem. Hva er det beste rådet?', a:['Start med korte, rolige økter og øk etter hvert','Tren hardt hver kveld fra i morgen','Slutt å bevege deg','Tren bare i ferien'], r:0, f:'Små steg gjør det lettere å komme i gang.' },
        { q:'Ryfylke Nærfrakt starter et bedriftsidrettslag. Hva kan det gi bedriften?', a:['Bedre helse, trivsel og samhold blant de ansatte','Mer sykefravær','Dårligere stemning','Ingenting'], r:0, f:'Mange bedrifter ser gode effekter av felles aktivitet.' },
        { q:'Du føler deg stresset etter en lang uke. Hva kan hjelpe?', a:['En tur i skogen eller ved sjøen','Sitte inne hele helgen med skjerm','Drikke energidrikk','Jobbe enda mer'], r:0, f:'Natur og bevegelse demper stress.' },
        { q:'Hvorfor varer indre motivasjon ofte lenger enn ytre?', a:['Fordi du gjør noe du liker, ikke bare for å få en belønning','Fordi belønninger alltid er dårlige','Det gjør den ikke','Fordi læreren krever det'], r:0, f:'Glede er en sterk drivkraft.' },
        { q:'En kollega sier at han «ikke er typen som trener». Hva kan du si?', a:['At all bevegelse teller, og at det handler om å finne noe som passer ham','At han er lat','At han må begynne på treningssenter','Ingenting'], r:0, f:'Aktivitet trenger ikke være idrett.' },
        { q:'Hvordan kan fysisk form være nyttig hvis du må gi HLR?', a:['HLR er tungt, og god form hjelper deg å holde det gående til hjelpen kommer','Det har ingen betydning','Fordi du må løpe til sykehuset','Fordi du må løfte personen'], r:0, f:'Les mer om HLR i TLL kap 8.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Reflekter over livsstil', sp:[
        { q:'Hvorfor er det viktig å finne en aktivitet du liker, i stedet for den «beste» treningen?', a:['Fordi det du liker, gjør du over tid – og det er regelmessighet som gir effekt','Fordi den beste treningen er farlig','Fordi det ikke finnes god trening','Det er ikke viktig'], r:0, f:'Den beste treningen er den som blir gjort.' },
        { q:'Hvorfor kan fysisk aktivitet være viktig for psykisk helse, men likevel ikke nok alene?', a:['Aktivitet kan hjelpe mye, men ved langvarige problemer trenger man ofte også å snakke med noen eller få behandling','Fordi aktivitet er skadelig','Fordi psykisk helse ikke påvirkes av kroppen','Den er alltid nok'], r:0, f:'Be om hjelp når du trenger det.' },
        { q:'Hvordan kan arbeidsgiveren gjøre det lettere for ansatte å være aktive?', a:['Med bedriftsidrett, garderobe og dusj, sykkelparkering og pauser','Med lengre arbeidsdager','Med brusautomat','Det er ikke arbeidsgivers sak'], r:0, f:'Omgivelsene påvirker valgene.' },
        { q:'Hva er den sterkeste grunnen til at kroppsøving er et fellesfag også på yrkesfag?', a:['Elevene skal få kunnskap og vaner som gir god helse i et langt arbeidsliv','For å finne de beste idrettsutøverne','For at elevene skal slippe teori','For å fylle timeplanen'], r:0, f:'Kroppsøving handler om helse for livet.' }
      ]},
      { type:'reflect', id:'t3-r1', nivaa:3, tittel:'Meg om ti år', q:'Skriv om hvordan du vil at hverdagen din skal se ut om ti år, når du jobber i transport eller logistikk. Hvordan skal du holde deg aktiv og frisk?', punkter:[
        'Hvordan arbeidsdagen din ser ut',
        'Hvilke aktiviteter du gjør, og når',
        'Hvordan du tar vare på søvn og kosthold',
        'Hva som kan stoppe deg, og hvordan du løser det',
        'Hva du kan begynne med allerede nå'
      ]}
    ]
  }
  ]
});
})();
