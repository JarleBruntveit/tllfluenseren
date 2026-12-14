/* =====================================================================
   TVERRFAGLIG – Debatt: utslippsfrie lastebiler (fellesfag, yrkesfag Vg2 TLL)
   Alle tekster, oppgaver og eksempler er egenprodusert for TLLfluenseren.
   NRK Skoles debattpakke og «NRK Skole forklarer: Klima og energi» er lenket til, ikke kopiert.
   Tverrfaglige temaer i overordnet del: Bærekraftig utvikling, Demokrati og medborgerskap.
   Kobling: Norsk (muntlig), Samfunnskunnskap, Bransjelære kap 3 (grønn logistikk) og kap 6 (samferdsel).
   Personer og firma i oppgavene er oppdiktet.
   ===================================================================== */
(function(){
TLL.FAG = TLL.FAG || { id: 'tverrfaglig', navn: 'Tverrfaglig' };
const N = {
  nrkDebatt: ['NRK Skole: Debattpakke til videregående skole', 'https://www.nrk.no/skole/debattpakke-til-videregaende-skole-1.16782294', 'NRK Skole'],
  nrkGass:   ['NRK Skole forklarer: Hva er klimagasser?', 'https://tv.nrk.no/serie/nrk-skole-forklarer-klima-og-energi/episode/IBOT12040515', 'NRK · Film'],
  nrkCO2:    ['NRK Skole forklarer: Hva er CO₂?', 'https://tv.nrk.no/serie/nrk-skole-forklarer-klima-og-energi/episode/IBOT12040115', 'NRK · Film'],
  nrkKlima:  ['NRK Skole forklarer: Klima og energi (hele serien)', 'https://tv.nrk.no/serie/nrk-skole-forklarer-klima-og-energi', 'NRK · Serie'],
  bl3:       ['Bransjelære kap 3: Grønn logistikk på TLLfluenseren', '/bransjelaere/kap3/', 'Bransjelære'],
  bl6:       ['Bransjelære kap 6: Samferdselspolitikk på TLLfluenseren', '/bransjelaere/kap6/', 'Bransjelære'],
  norsk:     ['Norsk på TLLfluenseren: Kommunikasjon i yrket', '/fellesfag/norsk/kommunikasjon/', 'Fellesfag']
};
const KOBLING = (tekst, href, navn) => `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med programfagene.</b> ${tekst} <a href="${href}">${navn} →</a></div>`;

TLL.registrer({
  id: 'tv-gronn-transport',
  fag: 'Tverrfaglig',
  nr: 2,
  kortnavn: 'Grønn transport',
  prove: false,
  ressursomrade: false,
  tittel: 'Debatt: utslippsfrie lastebiler',
  ingress: 'Skal alle lastebiler i Rogaland være utslippsfrie innen 2035? Lær hva klimagasser er og hvilke nye drivstoff som finnes – og øv deg på å argumentere, svare på motargumenter og avsløre hersketeknikker. Tverrfaglige temaer: bærekraftig utvikling og demokrati og medborgerskap.',
  kompetansemal: [
    { kode: 'NOR01-07 · Vg2 yrkesfag', tekst: 'kommunisere klart og forståelig muntlig og skriftlig i yrkesrelevante sjangre' },
    { kode: 'SAK01-01 · Samfunnskunnskap', tekst: 'utforske og presentere dagsaktuelle temaer eller debatter ved å bruke samfunnsfaglige metoder, kilder og digitale ressurser, og argumentere for egne og andres meninger og verdier' },
    { kode: 'TOL02-01 · Bransjelære', tekst: 'gjøre rede for begrepene og forklare sammenhengen mellom bærekraftig utvikling, miljøvennlig drift og grønn logistikk' }
  ],
  fotnote: 'Tverrfaglig · Grønn transport. Tekster, oppgaver og eksempler er egenprodusert. Personer og firma i oppgavene er oppdiktet. Filmer fra NRK Skole er lenket til, ikke kopiert. Kompetansemål fra Utdanningsdirektoratet (NLOD). Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a> · <a href="/laererrom/tverrfaglig/#gronn-transport">For lærere: lærerveiledning</a>.',
  ressurser: {
    presentasjon: '',
    ndlaEmne: N.nrkDebatt[1],
    ndlaEmneTag: 'NRK Skole',
    ndlaEmneNavn: 'NRK Skole: Debattpakke til videregående skole'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Klimagasser og ny teknologi i tungtransport',
    kort: 'Hva klimagasser er, hvorfor tungtransporten slipper ut mye, og hva el-, hydrogen- og biogasslastebiler kan og ikke kan.',
    bok: 'Bransjelære kap 3 (energi og grønn logistikk) og kap 6 (samferdsel) · NRK Skole forklarer: Klima og energi',
    mal: ['forklare hva klimagasser er, og hvorfor de påvirker klimaet','sammenligne diesel, batteri, hydrogen og biogass som drivstoff for lastebiler','vurdere fordeler og ulemper med utslippsfrie lastebiler i en transportbedrift'],
    punkter: [
      '<b>Klimagasser</b>, som CO₂, holder på varmen i atmosfæren. Når det blir mer av dem, blir det varmere på jorda. Det kalles <b>drivhuseffekten</b>.',
      'Når en dieselmotor brenner drivstoff, slipper den ut CO₂. <b>Veitrafikken</b> er en av de store kildene til klimagassutslipp i Norge, og tunge kjøretøy står for en stor del av den.',
      '<b>Batterielektriske lastebiler</b> har ingen utslipp fra eksosrøret og er stille. Men batteriene er tunge, og lading tar tid.',
      '<b>Hydrogenlastebiler</b> fyller raskt og kan kjøre langt, men det finnes få fyllestasjoner, og hydrogen er dyrt å lage.',
      '<b>Biogass og biodiesel</b> lages av avfall og planter. De kan brukes i dag, men det er begrenset hvor mye som finnes.',
      'Det kalles <b>utslippsfritt</b> når det ikke er utslipp fra kjøretøyet. Produksjon av batterier og strøm kan likevel gi utslipp et annet sted.',
      'Hvor fort overgangen skjer, avhenger av <b>politikk</b> (krav, avgifter og støtte), <b>pris</b>, <b>teknologi</b> og <b>infrastruktur</b> som ladestasjoner langs veiene.'
    ],
    ekstra: KOBLING('Energi, energibærere og grønn logistikk er tema i Bransjelære kap 3. Hvem som har ansvar for veier og ladestasjoner, lærer du i kap 6.', '/bransjelaere/kap3/', 'Gå til Bransjelære kap 3'),
    ndla: [N.nrkGass, N.nrkCO2, N.nrkKlima, N.bl3, N.bl6],
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Du kjører framtida', tekst:['Mange sjåfører som er i jobb i dag, lærte å kjøre diesel. Du kommer kanskje til å kjøre el, hydrogen eller biogass i store deler av yrkeslivet ditt.','Ny teknologi krever nye ferdigheter: planlegge lading, kjøre energieffektivt og forstå systemene i bilen.','Den som er nysgjerrig og lærer fort, blir den sjefen helst vil ha.'], sporsmal:['Hvilket drivstoff tror du lastebilen din går på om ti år?','Hva må du lære for å kjøre en elektrisk lastebil?'], handling:'Spør en sjåfør eller sjekk en lastebilprodusents nettside: Hvor langt kan en elektrisk lastebil kjøre på én lading?' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: klima og drivstoff', kort:[
        ['Klimagass','Gass som holder på varmen i atmosfæren, for eksempel CO₂ og metan.'],
        ['CO₂','Karbondioksid. Dannes når fossilt drivstoff brennes.'],
        ['Drivhuseffekten','At klimagasser holder på varmen, slik at jorda blir varmere.'],
        ['Fossilt drivstoff','Drivstoff fra olje, gass eller kull, for eksempel diesel.'],
        ['Batterielektrisk','Kjøretøy som går på strøm fra et batteri.'],
        ['Hydrogen','Gass som kan brukes i brenselcelle for å lage strøm i kjøretøyet.'],
        ['Biogass','Gass laget av avfall, møkk eller matrester.'],
        ['Nullutslipp','Ingen utslipp fra selve kjøretøyet.'],
        ['Infrastruktur','Veier, ladestasjoner og fyllestasjoner som trengs for transporten.'],
        ['Rekkevidde','Hvor langt kjøretøyet kan kjøre før det må lade eller fylle.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Klima og drivstoff', sp:[
        { q:'Hva er CO₂?', a:['En klimagass','En type dekk','Et fraktbrev','En lastebilmodell'], r:0, f:'CO₂ dannes når diesel og bensin brennes.' },
        { q:'Hvilken lastebil har ingen utslipp fra eksosrøret?', a:['Diesellastebil','Batterielektrisk lastebil','Bensinbil','Alle har like mye utslipp'], r:1, f:'En batterielektrisk lastebil har ikke eksosrør.' },
        { q:'Hva er en fordel med hydrogenlastebiler?', a:['De fyller raskt og kan kjøre langt','Det finnes fyllestasjoner overalt','Hydrogen er gratis','De går på diesel'], r:0, f:'Ulempen er at det finnes få fyllestasjoner.' },
        { q:'Hva er biogass laget av?', a:['Olje fra Nordsjøen','Avfall, møkk og matrester','Kull','Vann'], r:1, f:'Biogass er fornybar og kan lages av avfall.' },
        { q:'Hva betyr infrastruktur i denne sammenhengen?', a:['Veier, ladestasjoner og fyllestasjoner','Lønna til sjåførene','Lasten på bilen','Kjøre- og hviletid'], r:0, f:'Uten ladestasjoner kan ikke elektriske lastebiler kjøre langt.' }
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Fordel eller ulempe?', instr:'Sorter påstandene om batterielektriske lastebiler.', kat:['Fordel','Ulempe'], items:[
        ['Ingen utslipp fra eksosrøret',0,'Bedre luft i byene og lavere klimautslipp.'],
        ['Stille motor',0,'Mindre støy for naboer, særlig ved nattlevering.'],
        ['Lavere kostnad per kilometer til «drivstoff»',0,'Strøm er ofte billigere enn diesel per kilometer.'],
        ['Tunge batterier gir mindre nyttelast',1,'Batteriet tar en del av vekten bilen kan ha.'],
        ['Lading tar lengre tid enn å fylle diesel',1,'Det må planlegges inn i kjøreruta, gjerne i pausen.'],
        ['Høy innkjøpspris',1,'En elektrisk lastebil koster mer å kjøpe enn en dieselbil.'],
        ['Få ladestasjoner for store biler langs veiene',1,'Infrastrukturen er ikke ferdig utbygd.']
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Hvilket drivstoff passer?', instr:'Koble oppdraget med drivstoffet som passer best i dag.', par:[
        ['Varelevering i sentrum av Stavanger med retur til terminalen hver kveld','Batterielektrisk'],
        ['Langtransport Stavanger–Oslo uten lange pauser','Diesel eller biodiesel'],
        ['Renovasjonsbil som henter matavfall som blir til gass','Biogass'],
        ['Tung transport på faste ruter der det finnes en fyllestasjon','Hydrogen']
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Drøft overgangen', sp:[
        { q:'Er en elektrisk lastebil helt utslippsfri?', a:['Ja, den har aldri noen utslipp','Den har ingen utslipp fra eksosrøret, men produksjon av batteri og strøm kan gi utslipp','Nei, den slipper ut mer enn diesel','Den slipper bare ut vann'], r:1, f:'Hele livsløpet må tas med i vurderingen.' },
        { q:'Hvorfor kan et lite transportfirma være skeptisk til et krav om utslippsfrie biler innen 2035?', a:['Høy innkjøpspris og usikkerhet om ladestasjoner kan gi økonomisk risiko','Fordi de ikke bryr seg om miljøet','Fordi elbiler er ulovlige','Fordi de ikke trenger biler'], r:0, f:'Et godt motargument bygger på reelle utfordringer, ikke på at motparten er dum.' },
        { q:'Hva kan politikerne gjøre for å få fart på overgangen?', a:['Gi støtte til innkjøp, bygge ladestasjoner og stille krav i offentlige anbud','Forby alle lastebiler','Senke farten på motorveien','Ingenting'], r:0, f:'Virkemidler kan være støtte, avgifter, krav og infrastruktur.' },
        { q:'En dagligvarekjede krever utslippsfri levering, men vil ikke betale mer for frakten. Hva er den beste vurderingen?', a:['Kravet er lett å oppfylle','Det er en konflikt mellom miljømål og pris, og transportøren må regne på om oppdraget lønner seg','Transportøren må bare godta','Det har ingenting med økonomi å gjøre'], r:1, f:'Grønn logistikk må henge sammen med økonomien i oppdraget (Bransjelære kap 9).' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Undersøk en transportbedrift', q:'Finn en transportbedrift i Rogaland eller nær deg som har tatt i bruk el-, hydrogen- eller biogasslastebiler. Beskriv hva de har gjort, og vurder om det kan fungere for andre.', punkter:[
        'Navnet på bedriften og hvor du fant informasjonen (kilde)',
        'Hvilken teknologi de bruker og til hvilke oppdrag',
        'Minst én fordel og én utfordring de har opplevd',
        'Om løsningen kan brukes i langtransport, ikke bare i byen',
        'Din vurdering av om kildene er pålitelige'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'B-01', tittel: 'Argumenter, debatt og hersketeknikker',
    kort: 'Bygg gode argumenter med påstand, begrunnelse og eksempel, svar på motargumenter, og avslør hersketeknikker – i klassedebatten og på arbeidsplassen.',
    bok: 'NRK Skole: Debattpakke til videregående (tips til god debatt og hersketeknikker)',
    mal: ['bygge et argument med påstand, begrunnelse og eksempel','svare saklig på et motargument','kjenne igjen og svare på en hersketeknikk'],
    punkter: [
      'Et godt <b>argument</b> har tre deler: en <b>påstand</b> (hva du mener), en <b>begrunnelse</b> (hvorfor) og et <b>eksempel</b> (fra virkeligheten, fagstoff eller statistikk).',
      'I en debatt må du lytte til motparten. Et <b>motargument</b> svarer du best på ved å vise at du har forstått det, og så forklare hvorfor du likevel mener noe annet.',
      'Saklige argumenter handler om saken. <b>Usaklige argumenter</b> angriper personen, overdriver eller sprer feil.',
      '<b>Hersketeknikker</b> er måter å få andre til å føle seg små på. Sosiologen Berit Ås beskrev fem: usynliggjøring, latterliggjøring, tilbakeholdelse av informasjon, dobbeltstraff og påføring av skyld og skam.',
      'Du kan svare på en hersketeknikk ved å <b>sette ord på den</b>, rolig og saklig: «Jeg ble avbrutt. Jeg vil gjerne snakke ferdig.»',
      'Hersketeknikker skjer også på arbeidsplassen – på lageret, i lunsjen og på telefonen med kunder. Å kjenne dem igjen er en del av et godt arbeidsmiljø.',
      'I klassedebatten har hver rolle sine interesser. Prøv å forstå hvorfor de mener det de mener – det gjør argumentene dine bedre.'
    ],
    ekstra: KOBLING('God kommunikasjon på jobben er tema i Norsk → Kommunikasjon i yrket. Et godt arbeidsmiljø uten hersketeknikker henger sammen med Bransjelære kap 10.', '/fellesfag/norsk/kommunikasjon/', 'Gå til Norsk: Kommunikasjon i yrket'),
    ndla: [N.nrkDebatt, N.norsk],
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Stemmen din teller', tekst:['Mange unge sier ikke hva de mener fordi de er redde for å si noe dumt eller bli latterliggjort.','På jobben trenger du stemmen din: når noe er utrygt, når du har en bedre idé, eller når en kollega blir behandlet urettferdig.','Å si fra saklig og rolig er en ferdighet. Den kan øves – og klasserommet er et trygt sted å starte.'], sporsmal:['Når har du latt være å si noe fordi du var usikker?','Hva hjelper deg å si fra?'], handling:'Si hva du mener minst én gang i neste diskusjon i klassen – og begrunn det.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: debatt', kort:[
        ['Påstand','Det du mener i saken.'],
        ['Begrunnelse','Hvorfor du mener det.'],
        ['Eksempel','Et konkret tilfelle som støtter begrunnelsen.'],
        ['Motargument','Et argument fra den andre siden.'],
        ['Saklig','Handler om saken, ikke om personen.'],
        ['Ordstyrer','Den som leder debatten og fordeler ordet.'],
        ['Hersketeknikk','En måte å få andre til å føle seg små eller oversett på.'],
        ['Usynliggjøring','Å overse noen, for eksempel ved å avbryte eller ikke svare.'],
        ['Latterliggjøring','Å gjøre narr av noen eller det de sier.'],
        ['Dobbeltstraff','Å kritisere noen uansett hva de gjør.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Hva er et godt argument?', sp:[
        { q:'Hvilke tre deler har et godt argument?', a:['Påstand, begrunnelse og eksempel','Innledning, hoveddel og avslutning','Spørsmål, svar og fasit','Hei, takk og ha det'], r:0, f:'Husk PBE: påstand – begrunnelse – eksempel.' },
        { q:'Hva er et motargument?', a:['Et argument fra den andre siden','Et argument som er feil','Et argument uten eksempel','Det siste argumentet i debatten'], r:0, f:'Gode debattanter forbereder seg på motargumentene.' },
        { q:'«Du kan ikke mene noe om lastebiler, du har jo ikke engang lappen.» Hva slags argument er dette?', a:['Saklig','Usaklig – det angriper personen i stedet for saken','Et godt eksempel','En begrunnelse'], r:1, f:'Det sier ingenting om saken, bare om personen.' },
        { q:'Hva gjør ordstyreren?', a:['Vinner debatten','Leder debatten og fordeler ordet','Skriver referat','Bestemmer hvem som har rett'], r:1, f:'Ordstyreren sørger for at alle slipper til.' },
        { q:'Hva er en hersketeknikk?', a:['En måte å få andre til å føle seg små på','En måte å kjøre lastebil på','Et argument med eksempel','En regel i debatten'], r:0, f:'Berit Ås beskrev fem hersketeknikker.' }
      ]},
      { type:'match', id:'t2-m1', nivaa:2, tittel:'Kjenn igjen hersketeknikken', instr:'Koble situasjonen med hersketeknikken.', par:[
        ['Lagerlederen ser bare på de andre når du snakker i møtet','Usynliggjøring'],
        ['En kollega ler og sier «haha, typisk lærling» når du kommer med et forslag','Latterliggjøring'],
        ['Du får ikke beskjed om at ruta er endret, men får kjeft når du kjører feil','Tilbakeholdelse av informasjon'],
        ['Du får kjeft når du spør om hjelp, og kjeft når du ikke spør','Dobbeltstraff'],
        ['Du blir fortalt at det er din skyld at de andre er stresset fordi du er ny','Påføring av skyld og skam']
      ]},
      { type:'order', id:'t2-o1', nivaa:2, tittel:'Bygg et argument', instr:'Sett delene av innlegget i riktig rekkefølge.', steg:[
        'Jeg mener at alle varebiler i Stavanger sentrum bør være elektriske innen 2030.',
        'Grunnen er at de kjører korte turer med mange stopp, og at elbiler ikke gir eksos der folk går.',
        'For eksempel kjører mange pakkebiler under 150 km om dagen og står på terminalen om natta, der de kan lade.',
        'Noen vil si at elbilene er for dyre, men lavere strømkostnad kan gjøre at bilen lønner seg over tid.',
        'Derfor mener jeg at et slikt krav både er mulig og fornuftig.'
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Midt i debatten', intro:'Du er eier av et lite transportfirma i Sandnes i klassedebatten «Alle lastebiler i Rogaland skal være utslippsfrie innen 2035». Velg det beste svaret i hver situasjon.', steg:[
        { q:'Miljøvernforbundet sier: «Transportbransjen bryr seg ikke om klimaet.» Hva svarer du?', valg:[
          { t:'«Det stemmer ikke for oss. Vi har allerede kjøpt én elbil. Problemet er at en ny lastebil koster mye, og vi er bare fem ansatte.»', ok:true, f:'Riktig. Du svarer saklig, gir et eksempel og forklarer din interesse.' },
          { t:'«Dere vet ingenting om transport, dere sitter bare på kontor.»', ok:false, f:'Det er et angrep på personen, ikke et svar på saken.' },
          { t:'Si ingenting og håpe at ordstyreren går videre.', ok:false, f:'Da står påstanden uimotsagt. Svar rolig og saklig.' }
        ]},
        { q:'Fylkespolitikeren avbryter deg for tredje gang. Hva gjør du?', valg:[
          { t:'«Jeg har blitt avbrutt flere ganger nå. Jeg vil gjerne snakke ferdig.»', ok:true, f:'Riktig. Du setter ord på hersketeknikken uten å bli sint.' },
          { t:'Roper høyere enn politikeren.', ok:false, f:'Da blir debatten en krangel, og publikum husker bråket, ikke argumentet.' },
          { t:'Gir opp og sier at du ikke har mer å si.', ok:false, f:'Da vinner hersketeknikken.' }
        ]},
        { q:'Debatten nærmer seg slutten. Hvordan avslutter du best?', valg:[
          { t:'Oppsummere det viktigste argumentet ditt og foreslå en løsning, for eksempel støtte til små firma', ok:true, f:'Riktig. En god avslutning er kort, tydelig og peker framover.' },
          { t:'Komme med et helt nytt argument som ingen har hørt før', ok:false, f:'Nye argumenter i siste innlegg rekker ingen å svare på, og det virker uryddig.' },
          { t:'Si at alle de andre tar feil', ok:false, f:'Det overbeviser ingen.' }
        ]}
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Skriv innlegget ditt', q:'Skriv åpningsinnlegget ditt til klassedebatten (ca. 1 minutt muntlig, 120–150 ord) fra rollen du har fått. Øv det høyt for makkeren din før debatten.', punkter:[
        'Hvem du er (rollen) og hva du mener (påstand)',
        'Minst to begrunnelser',
        'Minst ett konkret eksempel fra transport, logistikk eller Bransjelære kap 3',
        'Ett motargument du forventer, og hvordan du vil svare',
        'En kort avslutning'
      ]}
    ]
  }
  ]
});
})();
