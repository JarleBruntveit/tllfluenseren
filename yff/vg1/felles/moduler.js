/* YFF Vg1 – Smak på logistikk: innholdet i de seks modulene.
   Kompetansemålene er ordrett fra Læreplan i Vg3 logistikkfaget (LOG03-02), udir.no/lk20/log03-02.
   Læringsmålene («Etter økten kan jeg …») er våre egne. */
window.VG1_KM = {
  5: 'klargjøre og håndtere gods i samsvar med bedriftens krav til kvalitet og lønnsomhet',
  6: 'velge emballasje og lastbærer for den enkelte vare- og godstypen og emballere for lagring og transport',
  10: 'velge og bruke sikringsutstyr til ulike logistikkoperasjoner og reflektere over konsekvensene av ulike valg',
  11: 'yte service og gi kundebehandling overfor kolleger, eksterne aktører og kunder i tråd med bedriftens mål',
  13: 'reflektere over og vurdere eget arbeid og foreslå mulige forbedringstiltak',
  14: 'beregne framføringstider og bestille transport i samsvar med kundens krav til levering',
  16: 'utføre arbeidsoppgaver på en helsemessig forsvarlig og ergonomisk riktig måte innenfor gjeldende regelverk og standarder og drøfte konsekvenser av lite søvn og dårlig kosthold og verdien av gode arbeidsrutiner',
  17: 'håndtere avfall i tråd med bedriftsinterne krav og reflektere over miljømessige konsekvenser av avfallshåndteringen'
};

window.VG1_MODULER = [
  {
    id: 'varemottaket', nr: 1, tittel: 'Varemottaket', slagord: 'Stemmer det vi fikk?',
    kort: 'Kontroller en leveranse mot følgeseddelen og finn feilene før sjåføren kjører.',
    mal: ['kontrollere en leveranse mot en følgeseddel', 'finne og melde avvik på riktig måte'],
    km: [5, 13],
    oppdrag: 'Lastebilen har nettopp levert ti kolli til lageret deres. Sjåføren vil videre om ti minutter og ber dere kvittere. Men stemmer det dere fikk, med det som står på papiret? Det dere ikke melder nå, må bedriften betale for selv.',
    utstyr: ['10 esker med varenummer på', 'følgeseddel fra læreren', 'avviksskjema (nedenfor eller på papir)', 'mobil til bilder'],
    steg: [
      'Les følgeseddelen sammen. Hvor mange kolli skal det være, og hvilke varenummer?',
      'Operatøren teller og leser varenummer høyt. Kontrolløren krysser av på følgeseddelen.',
      'Se etter skader: knust hjørne, fuktmerker, åpnet teip. Ta bilde av alt som ser feil ut.',
      'Skriv avvikene i loggen: hva er feil, hvilket kolli, og bilde-nummer.',
      'Bytt roller og kontroller den andre halvdelen av leveransen.',
      'Fortell læreren («sjåføren») hvilke avvik dere har funnet før dere kvitterer.'
    ],
    ord: [
      ['Følgeseddel', 'Papiret som følger varene og sier hva som skal være med.'],
      ['Kolli', 'Én pakke, eske eller pall i en sending. Flertall: kolli.'],
      ['Avvik', 'Noe som ikke er som det skal: feil antall, feil vare eller skade.'],
      ['Kvittere', 'Signere for at du har fått varene. Da overtar dere ansvaret.'],
      ['Varenummer', 'Den unike koden til en vare, ofte med strekkode.']
    ],
    sjekk: ['Hvor mange avvik fant dere, og hvilke?', 'Hvorfor må et avvik meldes før sjåføren kjører?', 'Hvem betaler for en skadet vare hvis dere kvitterer uten å si fra?'],
    utfordring: 'Lag et regneark der dere registrerer varene med QR-kode eller strekkode fra mobilen. Hvor mye raskere går det enn å skrive for hånd?',
    stotte: 'Bruk en linjal eller et ark under linjen du leser på følgeseddelen, så hopper du ikke over noe.',
    hms: 'Løft eskene med rett rygg og bøy i knærne. Ikke åpne esker med kniv mot kroppen.'
  },
  {
    id: 'plukklopet', nr: 2, tittel: 'Plukkløpet', slagord: 'Rett vare, rett sted, rett tid',
    kort: 'Finn varene på et lager teipet opp på gulvet, og plukk ordrene raskt og uten feil.',
    mal: ['finne en lagerplass ut fra en lokasjonskode', 'plukke en ordre uten feil', 'forklare hvorfor planlegging sparer tid'],
    km: [5, 13, 16],
    oppdrag: 'Nettbutikken har lovet kundene levering i morgen. Tre ordrer må plukkes før bilen går. Lageret har hyller merket med koder. Hvem i klassen plukker raskest – og med færrest feil?',
    utstyr: ['lager teipet på gulvet (reol A–C, plass 01–06, nivå 1–2)', 'esker med varenummer på hyllene', 'tre plukklister per par', 'stoppeklokke på mobilen'],
    steg: [
      'Lær koden: B-04-2 betyr reol B, plass 04, nivå 2. Finn tre plasser på lageret før dere starter.',
      'Runde 1: Operatøren plukker første liste fritt. Kontrolløren tar tiden og sjekker hver vare.',
      'Skriv tid og antall feil. Hver feil gir 30 sekunder straff.',
      'Runde 2: Planlegg ruta først. Sorter listen slik at dere går minst mulig, så plukk.',
      'Bytt roller og plukk liste 3 med den beste metoden.',
      'Sett plukkene tilbake på riktig plass. Et rotete lager gir feil neste gang.'
    ],
    ord: [
      ['Lokasjonskode', 'Adressen til en plass på lageret, f.eks. B-04-2.'],
      ['Plukkliste', 'Liste over varene som skal hentes til en ordre.'],
      ['Ordre', 'En bestilling fra en kunde.'],
      ['Feilplukk', 'Feil vare eller feil antall er plukket. Kostbart for bedriften.'],
      ['Plukkrute', 'Rekkefølgen du går i for å hente varene.']
    ],
    sjekk: ['Ble runde 2 raskere enn runde 1? Hvorfor?', 'Hva er dyrest for bedriften: et sakte plukk eller et feilplukk?', 'Hva gjorde den raskeste gruppa annerledes?'],
    utfordring: 'Tegn lageret og foreslå en ny plassering der de varene som plukkes oftest, står nærmest utgangen.',
    stotte: 'Marker hver vare på plukklisten med en strek når den ligger i kassen.',
    hms: 'Ikke løp mellom reolene. Tunge esker står på nivå 1 og løftes med to hender.'
  },
  {
    id: 'eggtesten', nr: 3, tittel: 'Eggtesten', slagord: 'Emballering og merking',
    kort: 'Pakk en skjør vare så den tåler transport, merk den riktig og sorter avfallet.',
    mal: ['velge emballasje ut fra hva slags vare det er', 'merke kolli med riktige håndteringssymboler', 'sortere emballasjeavfall'],
    km: [6, 17],
    oppdrag: 'En kunde har bestilt tre varer: noe skjørt, noe tungt og noe som ikke tåler fukt. Pakken skal gjennom en terminal der den kan bli sluppet, stablet og stå ute i regnet. Klarer dere å få alt frem helt?',
    utstyr: ['en skjør vare (rått egg eller glass)', 'en tung vare og en vare som ikke tåler fukt', 'esker, avispapir, bobleplast, eggekartong, teip', 'utskrevne håndteringssymboler'],
    steg: [
      'Se på de tre varene. Hva er farlig for hver av dem: støt, tyngde eller vann?',
      'Velg emballasje. Dere får bare bruke én eske og en begrenset mengde fyllmateriale.',
      'Pakk: det tunge nederst, det skjøre godt polstret, det fuktømfintlige i plast.',
      'Merk esken med riktige symboler: pil opp, skjørt og holdes tørt.',
      'Fallprøve: Læreren slipper esken fra 1 meter. Åpne og sjekk.',
      'Sorter emballasjen etterpå: papp, plast og restavfall hver for seg.'
    ],
    ord: [
      ['Emballasje', 'Det som beskytter varen: eske, plast, polstring.'],
      ['Polstring', 'Fyllmateriale som tar av for støt.'],
      ['Håndteringssymbol', 'Bilde på esken som sier hvordan den skal behandles.'],
      ['Lastbærer', 'Det godset står på eller i, f.eks. pall eller bur.'],
      ['Kildesortering', 'Å sortere avfallet etter type så det kan gjenvinnes.']
    ],
    sjekk: ['Overlevde varen? Hva ville dere gjort annerledes?', 'Hvilket symbol er viktigst på deres pakke, og hvorfor?', 'Hvorfor er for mye emballasje også et problem?'],
    utfordring: 'Pakk det samme egget med halvparten så mye materiale. Hva er minste mengde som holder?',
    stotte: 'Tenk på et egg i en eggekartong: varen skal ikke kunne bevege seg i esken.',
    hms: 'Vask hendene hvis egget knuser. Ikke slipp esker fra høyere enn 1 meter.'
  },
  {
    id: 'byggepallen', nr: 4, tittel: 'Byggepallen', slagord: 'Tyngst nederst',
    kort: 'Vei eskene og bygg en stabil pall som tåler transport. Lag pallekort.',
    mal: ['bygge en stabil pall', 'forklare hvorfor rekkefølgen på eskene betyr noe', 'løfte riktig og trygt'],
    km: [5, 6, 16],
    oppdrag: 'Femten esker skal sendes til en butikk på én pall. Sjåføren nekter å ta med paller som vipper eller har esker utenfor kanten. Bygg en pall som består bremsetesten.',
    utstyr: ['1 EUR-pall (1200 × 800 mm)', '12–15 esker i ulik vekt', 'badevekt og målebånd', 'strekkfilm'],
    steg: [
      'Vei hver eske og skriv vekten på en lapp på esken.',
      'Planlegg: tyngste esker nederst, ingen esker utenfor pallkanten.',
      'Bygg med kryssstabling: lagene legges på tvers av hverandre, slik som murstein.',
      'Vikle med strekkfilm. Start nederst rundt pallen og gå oppover.',
      'Lag et pallekort: totalvekt, høyde og antall kolli.',
      'Bremsetest: Læreren vipper pallen forsiktig. Står den?'
    ],
    ord: [
      ['EUR-pall', 'Standardpall på 1200 × 800 mm som brukes i hele Europa.'],
      ['Kryssstabling', 'Å legge lagene på tvers av hverandre så de binder.'],
      ['Overheng', 'Når en eske stikker ut over kanten av pallen.'],
      ['Strekkfilm', 'Plastfilm som holder kolliene samlet på pallen.'],
      ['Pallekort', 'Lapp med opplysninger om pallen: vekt, høyde, antall.']
    ],
    sjekk: ['Hva er totalvekten på pallen deres?', 'Hvorfor skal de tyngste eskene nederst?', 'Hva skjer med en pall med overheng i en lastebil?'],
    utfordring: 'Regn ut hvor mange paller som får plass i et lasterom på 2,4 × 13,6 m. Hvor mange flere får plass hvis du snur pallene?',
    stotte: 'Legg eskene i rekkefølge etter vekt på gulvet før dere begynner å bygge.',
    hms: 'Maks 15 kg per eske. Ikke klatre på pallen. Pallejekk brukes bare når læreren har vist hvordan.'
  },
  {
    id: 'lasteplanen', nr: 5, tittel: 'Lasteplanen', slagord: 'Lastebilen på gulvet',
    kort: 'Plasser pallene i et lasterom teipet på gulvet, og vis hvordan lasten sikres.',
    mal: ['plassere last slik at vekten fordeles riktig', 'forklare hvorfor lasten må sikres', 'vise én måte å sikre last på'],
    km: [10, 5],
    oppdrag: 'Pallene fra Byggepallen skal på bilen. Sjåføren må bråbremse på vei ut av byen. Hvordan står lasten da? Planlegg lastingen så ingenting flytter seg.',
    utstyr: ['lasterom teipet på gulvet (2,4 × 7 m)', 'pallene fra M4 eller esker', 'spennbånd med skralle', 'NDLA-film om stropping (vises først)'],
    steg: [
      'Se filmen om stropping sammen før dere starter.',
      'Tegn en lasteplan på papir: hvor skal hver pall stå?',
      'Plasser lasten tett mot frontveggen og fordel vekten jevnt på begge sider.',
      'Fyll tomrom. Last som har plass til å bevege seg, får fart før den stopper.',
      'Vis sikring med spennbånd på én pall sammen med læreren.',
      'Bytt roller: den andre forklarer læreren hvorfor lasten står slik.'
    ],
    ord: [
      ['Lastsikring', 'Å hindre at lasten flytter seg under transport.'],
      ['Frontvegg', 'Veggen i lasterommet bak førerhuset.'],
      ['Spennbånd', 'Stropp med skralle som strammer lasten fast.'],
      ['Vektfordeling', 'Hvordan vekten er spredt utover lasterommet.'],
      ['Tomrom', 'Ledig plass mellom kolli der lasten kan skli.']
    ],
    sjekk: ['Hvorfor skal lasten stå tett mot frontveggen?', 'Hva skjer med løs last når bilen bråbremser?', 'Hvem har ansvaret for at lasten er sikret?'],
    utfordring: 'Prøv lastsikringsoppgavene på TLLfluenseren (kapittel 5) og se hvordan lastsikring regnes ut på Vg2.',
    stotte: 'Tenk på deg selv i en bil uten bilbelte. Lasten oppfører seg på samme måte.',
    hms: 'Spennbånd strammes bare med læreren til stede. Skralla kan smelle tilbake.'
  },
  {
    id: 'kunden-ringer', nr: 6, tittel: 'Kunden ringer', slagord: 'Når kommer pakken?',
    kort: 'Svar en irritert kunde profesjonelt og regn ut når varene er fremme.',
    mal: ['svare en kunde høflig og løsningsorientert', 'regne ut en enkel framføringstid'],
    km: [11, 14],
    oppdrag: 'Telefonen ringer på kundesenteret. Kunden er sint: pakken er forsinket, og hun trenger varene før helgen. Hva sier du, og hva kan du faktisk love?',
    utstyr: ['situasjonskort (nedenfor)', 'kalkulator', 'logg'],
    steg: [
      'Les situasjonskortet. Elev A er kunde, elev B er kundebehandler.',
      'Kundebehandleren hilser, lytter ferdig og gjentar problemet med egne ord.',
      'Løs regneoppgaven sammen før dere lover noe til kunden.',
      'Kundebehandleren gir et konkret svar: når kommer varene, og hva skjer videre.',
      'Bytt roller og ta neste situasjonskort.',
      'Skriv i loggen: hva fikk kunden til å roe seg?'
    ],
    ord: [
      ['Framføringstid', 'Tiden fra varene sendes til de er hos kunden.'],
      ['Kundebehandling', 'Hvordan du møter og hjelper kunden.'],
      ['Reklamasjon', 'Når kunden klager på en feil ved varen eller leveransen.'],
      ['Leveringsbetingelse', 'Avtalen om når, hvor og hvordan varene leveres.'],
      ['Gjennomsnittsfart', 'Den farten bilen holder i snitt på hele turen.']
    ],
    sjekk: ['Hvilke ord fikk kunden til å roe seg?', 'Hvorfor skal du ikke love noe før du har regnet?', 'Hva er framføringstiden i regneoppgaven?'],
    utfordring: 'Hva skjer med leveringstiden hvis sjåføren må ta 45 minutters pause etter 4,5 timer kjøring, og turen er 360 km?',
    stotte: 'Regn i tre deler: kjøretid (km ÷ fart), lasting, ferje og venting. Legg sammen til slutt.',
    hms: 'God kundebehandling er også HMS: Ingen skal finne seg i trusler. Si fra til leder hvis en samtale går over streken.',
    ekstra: {
      tittel: 'Situasjonskort',
      liste: [
        'Forsinket: Pakken skulle kommet i går. Kunden skal åpne butikken lørdag.',
        'Skadet: Kunden har fått en eske der hjørnet er knust og innholdet ødelagt.',
        'Feil vare: Kunden har fått 20 kasser vann i stedet for 20 kasser brus.',
        'Regneoppgave: Kunden ligger 210 km unna. Bilen holder 70 km/t i snitt. Lasting tar 45 minutter, og ferjer og venting tar 1 time til sammen. Bilen skal gå kl. 07.00. Når er varene fremme?'
      ]
    }
  }
];
