/* TLLfluenseren – case-spill til Bransjelære-kapitlene 3, 5, 6, 7, 8 og 10.
   Samme format som scenarier.js. Lastes etter scenarier.js.
   Alt innhold er egenprodusert. Læreboka er brukt som faglig grunnlag, ikke kopiert.
   Fakta er kontrollert mot arbeidsmiljøloven og ferieloven (Lovdata), Statens vegvesen, Tolletaten,
   ICC (Incoterms 2020) og Helsedirektoratet. */
(function () {
  const S = window.SCENARIER;
  const r = (a, b, s = 1) => Math.round((a + Math.random() * (b - a)) / s) * s;
  const tt = n => n.toLocaleString('nb-NO');
  const kr = n => Math.round(n).toLocaleString('nb-NO') + ' kr';
  const BL = 'TOL02-01 · bransjelære';
  const km = {
    baerekraft: { kode: BL, tekst: 'gjøre rede for begrepene og forklare sammenhengen mellom bærekraftig utvikling, miljøvennlig drift og grønn logistikk' },
    helse: { kode: BL, tekst: 'forklare sammenhengen mellom kosthold, fysisk helse og livsstilssykdommer og reflektere over betydningen av å ivareta egen helse' },
    samferdsel: { kode: BL, tekst: 'forklare hovedtrekkene i norsk samferdselspolitikk' },
    grense: { kode: BL, tekst: 'forklare prosedyrer ved transport over landegrenser' },
    verdikjede: { kode: BL, tekst: 'beskrive verdikjeder fra produksjon til sluttbruker og gjenvinning' },
    arbeidsliv: { kode: BL, tekst: 'drøfte hvilke krav og forventninger som stilles til et likeverdig og inkluderende yrkesfellesskap, og beskrive hvilke plikter og rettigheter arbeidsgiver og arbeidstaker har i arbeidslivet' }
  };

  /* =============== BL kap 3: Den grønne bedriften =============== */
  S['gronn-bedrift'] = {
    id: 'gronn-bedrift', tittel: 'Den grønne bedriften', fag: 'Bransjelære', fase: 'Tenk', niva: 'Trygg', minutter: 15,
    kort: 'Du er miljøansvarlig og har et budsjett. Velg tiltak som kutter utslipp og sparer penger – og svar ærlig når kundene spør.',
    rolle: 'Du er nyansatt miljøansvarlig i Ryfylke Nærfrakt AS. Ledelsen vil kutte utslippene, men pengene er begrenset.',
    kompetansemal: [km.baerekraft],
    laeringsmal: ['Etter spillet kan jeg velge miljøtiltak som virker, og forklare hvorfor.', 'Etter spillet kan jeg regne ut hvor mye CO₂ et tiltak sparer.', 'Etter spillet kan jeg skille ærlig miljøkommunikasjon fra grønnvasking.'],
    bok: 'Bransjelære kap. 3 (bærekraftig utvikling, miljøvennlig drift og grønn logistikk)',
    omrader: { tiltak: 'Valg av tiltak', beregning: 'Beregninger', kommunikasjon: 'Kommunikasjon' },
    delNavn: 'Sak', antall: 3, budsjett: 60000,
    refleksjon: 'Hvilket tiltak ga mest miljø for pengene? Hva er forskjellen på å være miljøvennlig og å bare si at man er det?',
    get pool() {
      const liter = r(800, 1600, 50), pst = r(5, 12);
      const spart = Math.round(liter * pst / 100 * 2.7);
      const turer = r(30, 50), fyll = r(50, 65);
      const nyeTurer = Math.ceil(turer * fyll / 90);
      return [
        {
          tittel: 'Kjørestil og tomgang', etikett: 'Drivstoff',
          funn: `En bil bruker ca. <b>${tt(liter)} liter diesel</b> i måneden. Et kurs i økonomisk kjøring kan kutte forbruket med rundt <b>${pst} %</b>. Regn med at én liter diesel gir omtrent <b>2,7 kg CO₂</b>.`,
          steg: [
            { type: 'regn', kort: 'CO₂', sporsmal: 'Hvor mange kg CO₂ sparer bilen per måned?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Liter spart = liter × prosent. CO₂ spart = liter spart × 2,7.</p>', svar: spart, tol: Math.max(2, spart * 0.02), enhet: 'kg',
                forklaring: ` ${tt(liter)} × ${pst} % = ${tt(Math.round(liter * pst / 100))} liter. × 2,7 = <b>ca. ${tt(spart)} kg CO₂</b>.` }) },
            { type: 'valg', kort: 'Tiltak', sporsmal: 'Hva gjør du?', omrade: 'tiltak', alternativer: [
              { t: 'Kurs i økonomisk kjøring for alle sjåfører og en regel om at motoren ikke skal gå på tomgang.', s: 3, kost: 15000, fb: 'Billig, virker raskt og sparer både penger og utslipp.' },
              { t: 'Henger opp en plakat om å kjøre pent.', s: 1, kost: 500, fb: 'Billig, men gir lite effekt alene.' },
              { t: 'Kjøper nye biler til alle.', s: 1, kost: 55000, fb: 'Kan være riktig på sikt, men bruker hele budsjettet på én sak.' }] }
          ]
        },
        {
          tittel: 'Halvfulle biler', etikett: 'Fyllingsgrad',
          funn: `Bedriften kjører <b>${turer} turer</b> i uka til samme region. Bilene er i snitt bare <b>${fyll} %</b> fulle.`,
          steg: [
            { type: 'regn', kort: 'Færre turer', sporsmal: 'Hvor mange turer trengs hvis bilene fylles til 90 %? (Rund opp.)', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Godsmengden er den samme. Turer = turer i dag × fyllingsgrad i dag ÷ ny fyllingsgrad. Rund opp til hel tur.</p>', svar: nyeTurer, tol: 0, enhet: 'turer',
                forklaring: ` ${turer} × ${fyll} ÷ 90 = ${(turer * fyll / 90).toFixed(1).replace('.', ',')} → <b>${nyeTurer} turer</b>.` }) },
            { type: 'valg', kort: 'Tiltak', sporsmal: 'Hvordan får dere fullere biler?', omrade: 'tiltak', alternativer: [
              { t: 'Samlaster gods fra flere kunder og planlegger rutene bedre, gjerne med returlast.', s: 3, kost: 8000, fb: 'Riktig. Høyere fyllingsgrad gir færre turer og mindre utslipp per kg.' },
              { t: 'Kjører fortere for å rekke flere turer.', s: 0, kost: 0, fb: 'Øker forbruket og risikoen.' },
              { t: 'Kjøper større biler.', s: 1, kost: 45000, fb: 'Større biler hjelper ikke hvis de fortsatt kjører halvfulle.' }] }
          ]
        },
        {
          tittel: 'Bybudet', etikett: 'Kjøretøyvalg',
          funn: 'En kunde vil ha korte leveranser i sentrum hver dag. Ruta er under 80 km per dag.',
          steg: [
            { type: 'valg', kort: 'Kjøretøy', sporsmal: 'Hvilket kjøretøy velger du?', omrade: 'tiltak', alternativer: [
              { t: 'Elektrisk varebil eller lastesykkel – korte, faste ruter passer godt for strøm.', s: 3, kost: 20000, fb: 'Riktig. Ingen utslipp fra eksosrøret og mindre støy i sentrum.' },
              { t: 'Den største dieselbilen vi har.', s: 0, kost: 0, fb: 'Unødvendig stor og forurensende i sentrum.' },
              { t: 'Diesel, men vi kjøper klimakvoter.', s: 1, kost: 5000, fb: 'Bedre enn ingenting, men kutter ikke utslippene i byen.' }] },
            { type: 'dialog', kort: 'Kunden', hvem: 'Kunden', sier: '«Kan vi skrive at leveransene våre er 100 % klimanøytrale?»', omrade: 'kommunikasjon', alternativer: [
              { t: 'Vi kan si at bybilen er elektrisk og at resten av kjeden fortsatt har utslipp. Da er vi ærlige.', s: 3, fb: 'Riktig. Påstander må stemme – ellers er det grønnvasking.' },
              { t: 'Ja, skriv det.', s: 0, fb: 'Påstanden stemmer ikke for hele kjeden. Det er grønnvasking og kan være ulovlig markedsføring.' },
              { t: 'Vi vil ikke snakke om miljø.', s: 1, fb: 'Trygt, men dere går glipp av å fortelle om det dere faktisk har gjort.' }] }
          ]
        },
        {
          tittel: 'Søppelet på terminalen', etikett: 'Avfall',
          funn: 'All papp, plast og restavfall går i samme container. Avfallsregningen er høy.',
          steg: [
            { type: 'valg', kort: 'Tiltak', sporsmal: 'Hva gjør du?', omrade: 'tiltak', alternativer: [
              { t: 'Innfører kildesortering med egne containere for papp og plast, og opplæring av de ansatte.', s: 3, kost: 6000, fb: 'Riktig. Sortert avfall kan gjenvinnes og koster mindre.' },
              { t: 'Kjøper en større container.', s: 0, kost: 4000, fb: 'Løser ikke problemet.' },
              { t: 'Brenner pappen bak lageret.', s: 0, kost: 0, fb: 'Ulovlig og farlig.' }] },
            { type: 'valg', kort: 'Bærekraft', sporsmal: 'Hvilke tre sider av bærekraft treffer tiltaket?', omrade: 'kommunikasjon', alternativer: [
              { t: 'Miljø (gjenvinning), økonomi (lavere regning) og det sosiale (bedre arbeidsmiljø og stolthet).', s: 3, fb: 'Riktig. Bærekraft har en miljømessig, en økonomisk og en sosial side.' },
              { t: 'Bare miljø.', s: 1, fb: 'Også økonomi og det sosiale henger med.' },
              { t: 'Ingen – det er bare søppel.', s: 0, fb: 'Avfall er en ressurs.' }] }
          ]
        }
      ];
    }
  };

  /* =============== BL kap 5: Sjåførens helse =============== */
  S['sjaforens-helse'] = {
    id: 'sjaforens-helse', tittel: 'En uke på vegen', fag: 'Bransjelære', fase: 'Voks', niva: 'Nybegynner', minutter: 12,
    kort: 'Lange dager, lite søvn og bensinstasjonsmat. Ta valg for en uke som yrkessjåfør – og se hva de betyr for helsa di.',
    rolle: 'Du er ny yrkessjåfør og kjører langtur hele uka. Du vil holde deg frisk og opplagt.',
    kompetansemal: [km.helse],
    laeringsmal: ['Etter spillet kan jeg velge mat som gir jevn energi på lange arbeidsdager.', 'Etter spillet kan jeg forklare hvordan søvn, aktivitet og kosthold påvirker helse og sikkerhet.', 'Etter spillet kan jeg nevne vaner som øker risikoen for livsstilssykdommer.'],
    bok: 'Bransjelære kap. 5 (kosthold, fysisk helse og livsstilssykdommer)',
    omrader: { kosthold: 'Kosthold', aktivitet: 'Søvn og aktivitet', helse: 'Helse og sikkerhet' },
    delNavn: 'Dag', antall: 3,
    refleksjon: 'Hvilken vane fra spillet vil du ta med deg i livet ditt allerede nå? Hvorfor er det viktig for en som kjører eller jobber med truck?',
    get pool() {
      const brus = r(3, 6) / 2, sukker = 10;
      const g = Math.round(brus * 10 * sukker);
      return [
        {
          tittel: 'Mandag: frokost før avgang', etikett: 'Kl. 05.30',
          funn: 'Du skal kjøre fra Stavanger til Oslo. Du har dårlig tid før avgang.',
          steg: [
            { type: 'valg', kort: 'Frokost', sporsmal: 'Hva spiser du?', omrade: 'kosthold', alternativer: [
              { t: 'Grovbrød med pålegg, et glass melk og en frukt – og en matpakke til senere.', s: 3, fb: 'Gir jevn energi i flere timer og sparer deg for dyr bensinstasjonsmat.' },
              { t: 'Ingenting, bare kaffe.', s: 0, fb: 'Du blir sulten og ukonsentrert etter et par timer.' },
              { t: 'En sjokolade og en energidrikk.', s: 1, fb: 'Rask energi som faller like raskt. Da blir du trøtt bak rattet.' }] },
            { type: 'valg', kort: 'Drikke', sporsmal: 'Hva har du med deg å drikke?', omrade: 'kosthold', alternativer: [
              { t: 'En stor flaske vann.', s: 3, fb: 'Nok væske hjelper konsentrasjonen.' },
              { t: 'Seks bokser energidrikk.', s: 0, fb: 'Mye koffein og sukker kan gi hjertebank, uro og dårlig søvn.' },
              { t: 'Ingenting – da slipper jeg å stoppe.', s: 0, fb: 'Lite væske gir hodepine og dårligere konsentrasjon.' }] }
          ]
        },
        {
          tittel: 'Tirsdag: brus i bilen', etikett: 'Sukker',
          funn: `Du drikker <b>${String(brus).replace('.', ',')} liter</b> vanlig brus i løpet av dagen. Brusen har ca. <b>10 g sukker per desiliter</b>.`,
          steg: [
            { type: 'regn', kort: 'Sukker', sporsmal: 'Hvor mange gram sukker får du i deg fra brusen?', omrade: 'kosthold',
              lag: () => ({ tekst: '<p>1 liter = 10 desiliter.</p>', svar: g, tol: 0, enhet: 'g',
                forklaring: ` ${String(brus).replace('.', ',')} × 10 × 10 = <b>${g} g sukker</b>. Helsedirektoratet anbefaler at tilsatt sukker utgjør under 10 % av energien. For en voksen er det omtrent 50–60 g om dagen – fra all mat og drikke.` }) },
            { type: 'valg', kort: 'Bytte', sporsmal: 'Hva er et godt bytte?', omrade: 'kosthold', alternativer: [
              { t: 'Vann eller sukkerfri drikke.', s: 3, fb: 'Mindre sukker gir lavere risiko for overvekt, type 2-diabetes og tannråte.' },
              { t: 'Juice – den er sunn.', s: 1, fb: 'Juice inneholder også mye sukker.' },
              { t: 'Mer kaffe med sukker.', s: 0, fb: 'Fortsatt mye sukker.' }] }
          ]
        },
        {
          tittel: 'Onsdag: lang dag i setet', etikett: 'Aktivitet',
          funn: 'Du har sittet stille i nesten ni timer. Ryggen er stiv og du er sliten.',
          steg: [
            { type: 'valg', kort: 'Pausen', sporsmal: 'Hva gjør du i pausen?', omrade: 'aktivitet', alternativer: [
              { t: 'Går en rask tur rundt rasteplassen og strekker ut rygg og bein.', s: 3, fb: 'Bevegelse gir bedre blodsirkulasjon og mindre stivhet.' },
              { t: 'Blir sittende og ser på mobilen.', s: 1, fb: 'Pause er bra, men kroppen trenger bevegelse.' },
              { t: 'Hopper over pausen for å komme fram.', s: 0, fb: 'Ulovlig og farlig. Pausen er for sikkerheten din.' }] },
            { type: 'valg', kort: 'Løfting', sporsmal: 'Du skal løfte en tung kartong ut av bilen. Hvordan?', omrade: 'helse', alternativer: [
              { t: 'Nært kroppen, med rett rygg og bøyde knær – eller bruker jekketralle eller bakløfter.', s: 3, fb: 'Riktig. Hjelpemidler og god teknikk skåner ryggen.' },
              { t: 'Med strake bein og vridd rygg.', s: 0, fb: 'Stor fare for ryggskade.' },
              { t: 'Fort, så det er gjort.', s: 0, fb: 'Fart gir ofte dårlig løfteteknikk.' }] }
          ]
        },
        {
          tittel: 'Torsdag: kvelden på overnattingsstedet', etikett: 'Søvn',
          funn: 'Du er framme kl. 21. Neste dag starter kl. 06.',
          steg: [
            { type: 'valg', kort: 'Kvelden', sporsmal: 'Hva gjør du?', omrade: 'aktivitet', alternativer: [
              { t: 'Spiser et skikkelig måltid, legger bort skjermen og sover i god tid.', s: 3, fb: 'Søvn er det viktigste du kan gjøre for sikkerheten neste dag.' },
              { t: 'Spiller på mobilen til kl. 01.', s: 0, fb: 'For lite søvn gir like dårlige reaksjoner som alkohol i blodet.' },
              { t: 'Tar noen øl for å sove bedre.', s: 0, fb: 'Alkohol gir dårligere søvn – og du kan ha promille om morgenen.' }] },
            { type: 'valg', kort: 'Morgenen', sporsmal: 'Du sov dårlig og føler deg uopplagt. Hva gjør du?', omrade: 'helse', alternativer: [
              { t: 'Sier fra til disponenten. Er du for trøtt til å kjøre trygt, skal du ikke kjøre.', s: 3, fb: 'Riktig. Du har plikt til å si fra om du ikke er i stand til å kjøre trygt.' },
              { t: 'Kjører og håper det går over.', s: 0, fb: 'Mikrosøvn kan gi alvorlige ulykker.' },
              { t: 'Drikker tre energidrikker.', s: 1, fb: 'Kan holde deg våken en stund, men løser ikke søvnmangelen.' }] }
          ]
        },
        {
          tittel: 'Fredag: helsesjekken', etikett: 'Livsstil',
          funn: 'Bedriftshelsetjenesten tilbyr helsesjekk. Blodtrykket ditt er litt høyt, og du har gått opp i vekt siden du begynte som sjåfør.',
          steg: [
            { type: 'valg', kort: 'Risiko', sporsmal: 'Hvilke livsstilssykdommer øker risikoen for med lite aktivitet og mye sukker og fett?', omrade: 'helse', alternativer: [
              { t: 'Hjerte- og karsykdommer og type 2-diabetes.', s: 3, fb: 'Riktig. Begge henger sammen med kosthold, aktivitet og vekt.' },
              { t: 'Forkjølelse.', s: 0, fb: 'Forkjølelse skyldes virus.' },
              { t: 'Brukket arm.', s: 0, fb: 'Det er en skade, ikke en livsstilssykdom.' }] },
            { type: 'valg', kort: 'Plan', sporsmal: 'Hva er en realistisk plan?', omrade: 'aktivitet', alternativer: [
              { t: 'Små endringer: matpakke og vann i bilen, 20–30 minutter gåtur hver dag og nok søvn.', s: 3, fb: 'Små vaner som holder over tid, virker best.' },
              { t: 'Slanke meg hardt i to uker.', s: 0, fb: 'Harde kurer holder sjelden, og du får for lite energi til jobben.' },
              { t: 'Ingenting, jeg er ung.', s: 0, fb: 'Vanene du lager nå, følger deg.' }] }
          ]
        }
      ];
    }
  };

  /* =============== BL kap 6: Trafikksikkerhetsutvalget =============== */
  S['trafikksikkerhet'] = {
    id: 'trafikksikkerhet', tittel: 'Trafikksikkerhetsutvalget', fag: 'Bransjelære', fase: 'Tenk', niva: 'Trygg', minutter: 12,
    kort: 'Du representerer transportbransjen i kommunens trafikksikkerhetsutvalg. Finn ut hvem som har ansvaret, og foreslå tiltak som virker.',
    rolle: 'Du er sjåfør i Ryfylke Nærfrakt AS og sitter i kommunens trafikksikkerhetsutvalg. Innbyggerne melder om farlige steder.',
    kompetansemal: [km.samferdsel],
    laeringsmal: ['Etter spillet kan jeg forklare hvem som har ansvaret for riksveger, fylkesveger og kommunale veger.', 'Etter spillet kan jeg regne ut hvordan farten påvirker bevegelsesenergien.', 'Etter spillet kan jeg foreslå tiltak ut fra nullvisjonen.'],
    bok: 'Bransjelære kap. 6 (samferdselspolitikk og trafikksikkerhet)',
    omrader: { ansvar: 'Ansvar og politikk', beregning: 'Beregninger', tiltak: 'Tiltak' },
    delNavn: 'Sak', antall: 3,
    refleksjon: 'Hva betyr nullvisjonen for deg som skal bli yrkessjåfør? Hvilket tiltak i spillet tror du redder flest liv?',
    get pool() {
      const par = [[30, 60], [40, 80], [50, 100], [30, 90], [40, 60]][r(0, 4)];
      const fak = Math.round((par[1] / par[0]) ** 2 * 100) / 100;
      return [
        {
          tittel: 'Skolevegen uten fortau', etikett: 'Fylkesveg',
          funn: 'Barn går langs en smal fylkesveg uten fortau til skolen. Vogntog kjører der hver morgen.',
          steg: [
            { type: 'valg', kort: 'Ansvar', sporsmal: 'Hvem eier og har ansvar for en fylkesveg?', omrade: 'ansvar', alternativer: [
              { t: 'Fylkeskommunen.', s: 3, fb: 'Riktig. Staten har riksvegene, fylkeskommunen fylkesvegene og kommunen de kommunale vegene.' },
              { t: 'Kommunen.', s: 1, fb: 'Kommunen har de kommunale vegene og ansvar for skoleskyss, men ikke fylkesvegen.' },
              { t: 'Politiet.', s: 0, fb: 'Politiet kontrollerer trafikken, men eier ikke vegen.' }] },
            { type: 'valg', kort: 'Tiltak', sporsmal: 'Hva foreslår du?', omrade: 'tiltak', alternativer: [
              { t: 'Gang- og sykkelveg eller fortau på sikt – og redusert fart og bedre belysning nå.', s: 3, fb: 'Kombinasjonen gir rask effekt og varig løsning.' },
              { t: 'Be foreldrene kjøre barna.', s: 1, fb: 'Kan hjelpe noen, men gir mer trafikk ved skolen.' },
              { t: 'Ingenting – det har gått bra til nå.', s: 0, fb: 'Nullvisjonen sier at vi skal hindre ulykker før de skjer.' }] }
          ]
        },
        {
          tittel: 'Farten forbi butikken', etikett: 'Fart og energi',
          funn: `Folk kjører i ${par[1]} km/t forbi butikken der fartsgrensen er ${par[0]} km/t.`,
          steg: [
            { type: 'regn', kort: 'Energi', sporsmal: `Hvor mange ganger større er bevegelsesenergien i ${par[1]} km/t enn i ${par[0]} km/t?`, omrade: 'beregning',
              lag: () => ({ tekst: '<p>Bevegelsesenergien øker med farten i andre potens: (ny fart ÷ gammel fart)².</p>', svar: fak, tol: 0.05, enhet: 'ganger',
                forklaring: ` (${par[1]} ÷ ${par[0]})² = <b>${String(fak).replace('.', ',')} ganger</b>. Derfor blir ulykker i høy fart så mye mer alvorlige.` }) },
            { type: 'valg', kort: 'Tiltak', sporsmal: 'Hvilket tiltak virker best på farten?', omrade: 'tiltak', alternativer: [
              { t: 'Fysiske tiltak som fartsdumper eller innsnevring, kombinert med kontroll.', s: 3, fb: 'Fysiske tiltak virker hver dag, også når politiet ikke er der.' },
              { t: 'Et skilt med «Kjør pent».', s: 1, fb: 'Skilt alene har liten effekt.' },
              { t: 'Høyere fartsgrense, så færre bryter den.', s: 0, fb: 'Høyere fart gir flere og mer alvorlige ulykker.' }] }
          ]
        },
        {
          tittel: 'Riksvegen trenger midtrekkverk', etikett: 'Riksveg',
          funn: 'Det har vært flere møteulykker på en riksveg gjennom kommunen.',
          steg: [
            { type: 'valg', kort: 'Ansvar', sporsmal: 'Hvem har ansvaret for riksvegen?', omrade: 'ansvar', alternativer: [
              { t: 'Staten – Statens vegvesen (eller Nye Veier på enkelte strekninger).', s: 3, fb: 'Riktig. Store tiltak på riksveg prioriteres i Nasjonal transportplan.' },
              { t: 'Fylkeskommunen.', s: 1, fb: 'Fylkeskommunen har fylkesvegene.' },
              { t: 'Kommunen.', s: 0, fb: 'Kommunen har bare de kommunale vegene.' }] },
            { type: 'valg', kort: 'Påvirke', sporsmal: 'Hvordan kan utvalget få tiltaket prioritert?', omrade: 'ansvar', alternativer: [
              { t: 'Sende innspill til Statens vegvesen og til arbeidet med Nasjonal transportplan, med tall på ulykkene.', s: 3, fb: 'Riktig. Dokumenterte innspill har størst sjanse.' },
              { t: 'Klage på sosiale medier.', s: 1, fb: 'Kan skape oppmerksomhet, men når ikke alltid riktig instans.' },
              { t: 'Vente på at noen andre gjør noe.', s: 0, fb: 'Da skjer det lite.' }] },
            { type: 'valg', kort: 'Effekt', sporsmal: 'Hvorfor virker midtrekkverk?', omrade: 'tiltak', alternativer: [
              { t: 'Det hindrer møteulykker, som ofte er de mest alvorlige.', s: 3, fb: 'Riktig. Midtrekkverk reduserer konsekvensen kraftig.' },
              { t: 'Det får folk til å kjøre fortere.', s: 0, fb: 'Det er ikke hensikten.' },
              { t: 'Det er pent.', s: 0, fb: 'Det handler om sikkerhet.' }] }
          ]
        },
        {
          tittel: 'Nullvisjonen i bedriften', etikett: 'Holdninger',
          funn: 'En kollega sier at «ulykker skjer uansett – det er bare uflaks».',
          steg: [
            { type: 'dialog', kort: 'Svar', hvem: 'Kollega', sier: '«Nullvisjon? Det er bare tull. Ulykker vil alltid skje.»', omrade: 'tiltak', alternativer: [
              { t: 'Uhell skjer, men målet er at ingen skal bli drept eller hardt skadet. Vegen, bilen og vi som kjører kan gjøre mye for det.', s: 3, fb: 'Riktig. Nullvisjonen handler om å hindre de alvorlige følgene.' },
              { t: 'Du har rett.', s: 0, fb: 'Da gir vi opp å forebygge.' },
              { t: 'Det er politikernes problem.', s: 1, fb: 'Alle har et ansvar – også sjåførene.' }] },
            { type: 'valg', kort: 'Bedriften', sporsmal: 'Hva kan bedriften gjøre?', omrade: 'tiltak', alternativer: [
              { t: 'Følge kjøre- og hviletid, unngå tidspress, gi opplæring og ha en kultur der man melder fra om farlige forhold.', s: 3, fb: 'Riktig. Mange ulykker har sammenheng med tidspress og trøtthet.' },
              { t: 'Belønne den som leverer raskest.', s: 0, fb: 'Kan gi tidspress og farlig kjøring.' },
              { t: 'Kjøpe dyrere forsikring.', s: 1, fb: 'Dekker skaden, men hindrer ikke ulykken.' }] }
          ]
        }
      ];
    }
  };

  /* =============== BL kap 7: Over grensen =============== */
  S['over-grensen'] = {
    id: 'over-grensen', tittel: 'Over grensen', fag: 'Bransjelære', fase: 'Øv', niva: 'Trygg', minutter: 15,
    kort: 'Du planlegger en tur til Europa. Velg leveringsbetingelse, få tollen riktig, følg kabotasjereglene og håndter et uhell i utlandet.',
    rolle: 'Du jobber som speditør og disponent i Ryfylke Nærfrakt AS. Firmaet har fått sine første oppdrag til Europa.',
    kompetansemal: [km.grense],
    laeringsmal: ['Etter spillet kan jeg velge riktig leveringsbetingelse (Incoterms 2020).', 'Etter spillet kan jeg forklare hva som trengs for at en sending skal komme gjennom tollen.', 'Etter spillet kan jeg følge reglene for kabotasje.'],
    bok: 'Bransjelære kap. 7 (prosedyrer ved internasjonale transportoppdrag)',
    omrader: { inco: 'Leveringsbetingelser', toll: 'Toll og papirer', regler: 'Tillatelser og regler' },
    delNavn: 'Oppdrag', antall: 3,
    refleksjon: 'Hvilken del av en internasjonal transport synes du er vanskeligst, og hvordan ville du sørget for at ingenting blir glemt?',
    get pool() {
      const dagLosset = r(1, 4);
      const ukedag = ['mandag', 'tirsdag', 'onsdag', 'torsdag'][dagLosset - 1];
      return [
        {
          tittel: 'Maskiner til Tyskland', etikett: 'Incoterms',
          funn: 'En kunde i Sandnes selger en maskin til Hamburg. Kjøperen vil at selgeren ordner transporten helt fram, men kjøperen vil selv fortolle og losse.',
          steg: [
            { type: 'valg', kort: 'Betingelse', sporsmal: 'Hvilken Incoterm passer?', omrade: 'inco', alternativer: [
              { t: 'DAP – selger leverer fram, klar til lossing. Kjøper losser og fortoller.', s: 3, fb: 'Riktig.' },
              { t: 'DDP – selger betaler også tollen.', s: 0, fb: 'Kjøperen ville fortolle selv.' },
              { t: 'EXW – kjøper henter.', s: 0, fb: 'Kjøperen ville at selger ordnet transporten.' }] },
            { type: 'valg', kort: 'Risiko', sporsmal: 'Hvem bærer risikoen hvis maskinen skades på ferja?', omrade: 'inco', alternativer: [
              { t: 'Selgeren – ved D-vilkår følger risikoen varen helt fram.', s: 3, fb: 'Riktig.' },
              { t: 'Kjøperen.', s: 0, fb: 'Det ville vært riktig ved C-vilkår.' },
              { t: 'Ferjeselskapet alltid.', s: 0, fb: 'Risikoen mellom partene avgjøres av leveringsbetingelsen.' }] },
            { type: 'valg', kort: 'Forsikring', sporsmal: 'Maskinen er verdt 1,5 millioner. Hva anbefaler du selgeren?', omrade: 'inco', alternativer: [
              { t: 'Vareforsikring – transportørens ansvar er begrenset til 8,33 SDR per kg.', s: 3, fb: 'Riktig. CMR-ansvaret dekker langt mindre enn verdien.' },
              { t: 'Ingenting – transportøren betaler alt.', s: 0, fb: 'Erstatningen er begrenset per kilo.' },
              { t: 'Kjøperen skal forsikre.', s: 0, fb: 'Ved DAP har selger risikoen fram til leveringsstedet.' }] }
          ]
        },
        {
          tittel: 'Fisk inn i Sverige – og tilbake', etikett: 'Toll og Digitoll',
          funn: 'Bilen skal kjøre fersk laks fra Rogaland til Göteborg og hente byggevarer til Norge på vei hjem.',
          steg: [
            { type: 'valg', kort: 'Toll', sporsmal: 'Hvorfor må varene tollbehandles, selv om både Norge og Sverige er med i EØS og Schengen?', omrade: 'toll', alternativer: [
              { t: 'Norge er ikke med i EUs tollunion, så varer må deklareres ved grensen.', s: 3, fb: 'Riktig. Schengen gjelder personer, ikke varer.' },
              { t: 'Fordi sjåføren mangler pass.', s: 0, fb: 'Pass handler om personer, ikke varer.' },
              { t: 'De må ikke tollbehandles.', s: 0, fb: 'Varer som krysser grensen, skal deklareres.' }] },
            { type: 'valg', kort: 'Digitoll', sporsmal: 'Hva krever Digitoll fra 15. september 2026 for turen inn til Norge?', omrade: 'toll', alternativer: [
              { t: 'Opplysninger om transportmiddel, ankomst og varer sendes digitalt til Tolletaten før eller senest ved grensen.', s: 3, fb: 'Riktig. Da kan passeringen gå raskere.' },
              { t: 'At sjåføren møter opp i tollboden med papirer, som før.', s: 1, fb: 'Papirene skal fortsatt være med, men meldingen skal sendes digitalt.' },
              { t: 'Ingenting nytt.', s: 0, fb: 'Digital melding er nå obligatorisk.' }] },
            { type: 'valg', kort: 'Kjøling', sporsmal: 'Hva må bilen ha for å frakte fersk laks internasjonalt?', omrade: 'regler', alternativer: [
              { t: 'Godkjent kjøleutstyr med gyldig ATP-sertifikat.', s: 3, fb: 'Riktig. ATP gjelder lett bedervelige matvarer.' },
              { t: 'Bare en kjølebag.', s: 0, fb: 'Kjøretøyet må være godkjent.' },
              { t: 'CEMT-tillatelse.', s: 0, fb: 'CEMT gjelder transport utenfor EØS.' }] }
          ]
        },
        {
          tittel: 'Returlast i Danmark', etikett: 'Kabotasje',
          funn: `Bilen losset internasjonal last i Danmark på <b>${ukedag}</b>. En dansk kunde vil ha flere oppdrag innenfor Danmark.`,
          steg: [
            { type: 'regn', kort: 'Antall turer', sporsmal: 'Hvor mange kabotasjeturer kan bilen kjøre i Danmark før den må ut av landet?', omrade: 'regler',
              lag: () => ({ tekst: '<p>Etter en internasjonal transport inn i landet kan bilen kjøre et begrenset antall innenlandske turer innen sju dager.</p>', svar: 3, tol: 0, enhet: 'turer',
                forklaring: ' Høyst <b>3 kabotasjeturer</b> innen sju dager etter at den internasjonale lasten er losset.' }) },
            { type: 'valg', kort: 'Etterpå', sporsmal: 'Den siste turen er kjørt. Hva gjelder nå?', omrade: 'regler', alternativer: [
              { t: 'Bilen må ut av Danmark og kan ikke kjøre ny kabotasje der før det har gått fire dager.', s: 3, fb: 'Riktig. Det kalles karenstid eller «cooling-off».' },
              { t: 'Den kan fortsette med nye turer.', s: 0, fb: 'Kabotasje skal være midlertidig.' },
              { t: 'Den kan fortsette hvis sjåføren er dansk.', s: 0, fb: 'Reglene gjelder kjøretøyet og firmaet.' }] },
            { type: 'dialog', kort: 'Kunden', hvem: 'Dansk kunde', sier: '«Kan dere ikke bare ta to turer til? Ingen sjekker det.»', omrade: 'regler', alternativer: [
              { t: 'Nei, det er ulovlig, og fartsskriveren registrerer grensepasseringer. Vi kan ta det neste gang vi har last inn til Danmark.', s: 3, fb: 'Riktig. Brudd kan gi overtredelsesgebyr.' },
              { t: 'Ok, men ikke si det til noen.', s: 0, fb: 'Ulovlig og risikabelt.' },
              { t: 'Hvis dere betaler dobbelt.', s: 0, fb: 'Prisen endrer ikke regelverket.' }] }
          ]
        },
        {
          tittel: 'Uhell i Nederland', etikett: 'Uhell i utlandet',
          funn: 'Sjåføren rygger inn i en personbil på en parkeringsplass i Nederland. Ingen er skadet.',
          steg: [
            { type: 'valg', kort: 'Skjema', sporsmal: 'Hva skal sjåføren gjøre?', omrade: 'regler', alternativer: [
              { t: 'Fylle ut europeisk skademeldingsskjema sammen med den andre føreren, ta bilder og varsle firmaet og forsikringsselskapet.', s: 3, fb: 'Riktig. Skjemaet er likt i mange land og gjør oppgjøret enklere.' },
              { t: 'Kjøre videre.', s: 0, fb: 'Ulovlig. Du skal stanse og bidra til å ordne opp.' },
              { t: 'Betale kontant på stedet.', s: 1, fb: 'Kan virke enkelt, men uten skjema blir det lett uenighet etterpå.' }] },
            { type: 'valg', kort: 'Nødnummer', sporsmal: 'Hvis noen hadde blitt skadet, hvilket nummer gjelder i hele EU?', omrade: 'regler', alternativer: [
              { t: '112.', s: 3, fb: 'Riktig.' },
              { t: '113.', s: 1, fb: '113 er det norske nummeret for medisinsk nødhjelp.' },
              { t: '911.', s: 0, fb: 'Det er det amerikanske nødnummeret.' }] }
          ]
        }
      ];
    }
  };

  /* =============== BL kap 8: Returlogistikken =============== */
  S['returlogistikk'] = {
    id: 'returlogistikk', tittel: 'Varene som kom tilbake', fag: 'Bransjelære', fase: 'Tenk', niva: 'Trygg', minutter: 12,
    kort: 'Varer, emballasje og avfall skal tilbake i kretsløpet. Velg riktig vei for returene og hold kjeden i gang.',
    rolle: 'Du har ansvar for retur og avfall på et regionlager. Hver dag kommer det varer og avfall tilbake fra butikkene.',
    kompetansemal: [km.verdikjede],
    laeringsmal: ['Etter spillet kan jeg bruke avfallshierarkiet til å velge hva som skal skje med en retur.', 'Etter spillet kan jeg skille vanlig avfall fra farlig avfall og EE-avfall.', 'Etter spillet kan jeg forklare hvorfor en forsinkelse i ett ledd påvirker hele verdikjeden.'],
    bok: 'Bransjelære kap. 8 (verdikjeder fra produksjon til sluttbruker – og gjenvinning)',
    omrader: { hierarki: 'Avfallshierarkiet', avfall: 'Sortering og regler', kjede: 'Verdikjeden' },
    delNavn: 'Retur', antall: 3,
    refleksjon: 'Hvilket ledd i verdikjeden synes du betyr mest for miljøet – og hvorfor?',
    pool: [
      {
        tittel: 'Hele, men returnerte jakker', etikett: 'Netthandel',
        funn: 'Kunder har sendt tilbake 40 jakker de har angret på. De er ubrukt og i original emballasje.',
        steg: [
          { type: 'valg', kort: 'Hva nå?', sporsmal: 'Hva er best å gjøre med jakkene?', omrade: 'hierarki', alternativer: [
            { t: 'Kontrollere dem og selge dem igjen.', s: 3, fb: 'Riktig. Å bruke varen er høyest opp i avfallshierarkiet etter å unngå avfall.' },
            { t: 'Kaste dem – det er billigere.', s: 0, fb: 'Sløsing med ressurser og penger.' },
            { t: 'Sende dem til forbrenning.', s: 0, fb: 'Energiutnyttelse er langt ned i hierarkiet.' }] },
          { type: 'valg', kort: 'Begrep', sporsmal: 'Hva kalles vareflyten tilbake fra kunden?', omrade: 'kjede', alternativer: [
            { t: 'Returlogistikk.', s: 3, fb: 'Riktig. Den går oppstrøms.' },
            { t: 'Tredjepartslogistikk.', s: 0, fb: 'Det er når andre utfører logistikken for deg.' },
            { t: 'Just in time.', s: 0, fb: 'JIT handler om levering akkurat når det trengs.' }] }
        ]
      },
      {
        tittel: 'Lysrør og batterier', etikett: 'Farlig avfall',
        funn: 'En butikk sender tilbake en kasse med brukte lysrør og noen gamle truckbatterier.',
        steg: [
          { type: 'valg', kort: 'Sortering', sporsmal: 'Hvor skal dette?', omrade: 'avfall', alternativer: [
            { t: 'Til godkjent mottak for farlig avfall, med avfallsdeklarasjon.', s: 3, fb: 'Riktig. Lysrør har kvikksølv, og batteriene har bly og syre.' },
            { t: 'I restavfallet.', s: 0, fb: 'Farlig avfall skal aldri i vanlig avfall.' },
            { t: 'I glassavfallet.', s: 0, fb: 'Lysrør er farlig avfall, ikke glassemballasje.' }] },
          { type: 'valg', kort: 'Transport', sporsmal: 'Et av batteriene lekker. Hva må du tenke på før det kjøres bort?', omrade: 'avfall', alternativer: [
            { t: 'Skadde batterier kan være farlig gods, og må pakkes og fraktes etter ADR-reglene.', s: 3, fb: 'Riktig.' },
            { t: 'Ingenting spesielt.', s: 0, fb: 'Syre kan lekke og skade folk og bil.' },
            { t: 'Legge det i førerhuset.', s: 0, fb: 'Aldri farlig gods i førerhuset.' }] }
        ]
      },
      {
        tittel: 'Pallene som hoper seg opp', etikett: 'Ombruk',
        funn: 'Det står over hundre europaller og plastkasser bak lageret. Noen paller er knekt.',
        steg: [
          { type: 'valg', kort: 'Hele', sporsmal: 'Hva gjør dere med de hele pallene og kassene?', omrade: 'hierarki', alternativer: [
            { t: 'Sender dem tilbake i pallebyttet og kassesystemet, så de brukes igjen.', s: 3, fb: 'Riktig. Ombruk er nest øverst i hierarkiet.' },
            { t: 'Hogger dem opp til ved.', s: 0, fb: 'Hele paller har verdi som paller.' },
            { t: 'Lar dem stå.', s: 0, fb: 'De tar plass og blir ødelagt av vær.' }] },
          { type: 'valg', kort: 'Ødelagte', sporsmal: 'Hva gjør dere med de knekte pallene?', omrade: 'hierarki', alternativer: [
            { t: 'Får dem reparert hvis det går – ellers leveres de som trevirke til gjenvinning.', s: 3, fb: 'Riktig. Reparasjon først, så materialgjenvinning eller energiutnyttelse.' },
            { t: 'Bruker dem videre som de er.', s: 0, fb: 'Knekte paller kan svikte under last.' },
            { t: 'Legger dem på fylling.', s: 0, fb: 'Deponering er siste utvei.' }] }
        ]
      },
      {
        tittel: 'Delene kom ikke', etikett: 'Just in time',
        funn: 'En bilfabrikk kjører just in time. Dere skulle levert deler kl. 08, men bilen står fast etter et ras.',
        steg: [
          { type: 'valg', kort: 'Konsekvens', sporsmal: 'Hva skjer hos fabrikken?', omrade: 'kjede', alternativer: [
            { t: 'Produksjonen kan stoppe, fordi de nesten ikke har lager av deler.', s: 3, fb: 'Riktig. JIT er effektivt, men sårbart.' },
            { t: 'Ingenting – de har stort lager.', s: 0, fb: 'Poenget med JIT er lite lager.' },
            { t: 'De produserer fortere.', s: 0, fb: 'Uten deler kan de ikke produsere.' }] },
          { type: 'valg', kort: 'Handling', sporsmal: 'Hva gjør du?', omrade: 'kjede', alternativer: [
            { t: 'Varsler fabrikken straks, finner alternativ rute eller bil, og gir ny leveringstid.', s: 3, fb: 'Riktig. Tidlig beskjed gjør at fabrikken kan planlegge.' },
            { t: 'Venter til raset er ryddet før du sier noe.', s: 0, fb: 'Fabrikken trenger å vite det nå.' },
            { t: 'Ber sjåføren kjøre over raset.', s: 0, fb: 'Livsfarlig.' }] }
        ]
      },
      {
        tittel: 'Gamle PC-er fra kontoret', etikett: 'EE-avfall',
        funn: 'Kontoret skal kaste 15 gamle PC-er og skjermer.',
        steg: [
          { type: 'valg', kort: 'Hva nå?', sporsmal: 'Hva er best?', omrade: 'hierarki', alternativer: [
            { t: 'Slette dataene trygt og gi bort eller selge de som virker – resten leveres som EE-avfall.', s: 3, fb: 'Riktig. Ombruk først, så gjenvinning.' },
            { t: 'Kaste alt i restavfallet.', s: 0, fb: 'EE-avfall har egne regler og inneholder både verdifulle metaller og miljøgifter.' },
            { t: 'Sende dem til et fattig land uten å sjekke om de virker.', s: 0, fb: 'Det kan være ulovlig eksport av avfall.' }] },
          { type: 'valg', kort: 'Mottak', sporsmal: 'Hvor kan EE-avfall leveres?', omrade: 'avfall', alternativer: [
            { t: 'Hos forhandlere som selger samme type produkter, eller på godkjent mottak.', s: 3, fb: 'Riktig. Forhandlerne har mottaksplikt.' },
            { t: 'Bare på fyllinga.', s: 0, fb: 'Feil.' },
            { t: 'I papiravfallet.', s: 0, fb: 'Feil fraksjon.' }] }
        ]
      }
    ]
  };

  /* =============== BL kap 10: Første år i jobben =============== */
  S['forste-jobb'] = {
    id: 'forste-jobb', tittel: 'Første år i jobben', fag: 'Bransjelære', fase: 'Tenk', niva: 'Trygg', minutter: 15,
    kort: 'Du er ny lærling. Les arbeidsavtalen, regn på overtid og feriepenger, og si fra når noe ikke er greit.',
    rolle: 'Du har akkurat begynt som lærling på et lager. Alt er nytt – både jobben, kollegene og reglene.',
    kompetansemal: [km.arbeidsliv],
    laeringsmal: ['Etter spillet kan jeg sjekke at en arbeidsavtale inneholder det den skal.', 'Etter spillet kan jeg regne ut overtidsbetaling og feriepenger.', 'Etter spillet kan jeg si fra om diskriminering og kritikkverdige forhold på en trygg måte.'],
    bok: 'Bransjelære kap. 10 (et likeverdig og inkluderende yrkesfellesskap)',
    omrader: { rettigheter: 'Rettigheter og plikter', beregning: 'Beregninger', fellesskap: 'Fellesskap og varsling' },
    delNavn: 'Situasjon', antall: 3,
    refleksjon: 'Hva betyr et inkluderende arbeidsmiljø for deg? Hva kan du selv gjøre for at nye kolleger føler seg velkomne?',
    get pool() {
      const lonn = r(190, 240), timer = r(3, 8), opptjent = r(180000, 320000, 1000);
      const ot = Math.round(lonn * 1.4 * timer);
      const fp = Math.round(opptjent * 0.102);
      return [
        {
          tittel: 'Arbeidsavtalen', etikett: 'Første dag',
          funn: 'Lederen sier: «Vi trenger ikke papirer. Vi har et muntlig avtale – det holder.»',
          steg: [
            { type: 'valg', kort: 'Avtale', sporsmal: 'Hva sier arbeidsmiljøloven?', omrade: 'rettigheter', alternativer: [
              { t: 'Alle arbeidsforhold skal ha skriftlig arbeidsavtale.', s: 3, fb: 'Riktig. Lærlinger har i tillegg en lærekontrakt.' },
              { t: 'Muntlig avtale holder for lærlinger.', s: 0, fb: 'Nei. Arbeidsavtalen skal være skriftlig.' },
              { t: 'Det er bare nødvendig for faste ansatte over 25 år.', s: 0, fb: 'Gjelder alle arbeidstakere.' }] },
            { type: 'valg', kort: 'Innhold', sporsmal: 'Hva skal blant annet stå i arbeidsavtalen?', omrade: 'rettigheter', alternativer: [
              { t: 'Arbeidssted, stilling og arbeidsoppgaver, arbeidstid, lønn, ferie og oppsigelsesfrister.', s: 3, fb: 'Riktig.' },
              { t: 'Bare lønna.', s: 0, fb: 'Avtalen skal inneholde mye mer.' },
              { t: 'Hva du gjør på fritiden.', s: 0, fb: 'Det hører ikke hjemme der.' }] }
          ]
        },
        {
          tittel: 'Overtid før jul', etikett: 'Overtid',
          funn: `Det er travelt før jul, og du jobber <b>${timer} timer overtid</b>. Timelønna di er <b>${lonn} kr</b>. Arbeidsmiljøloven gir minst <b>40 % tillegg</b> for overtid.`,
          steg: [
            { type: 'regn', kort: 'Overtid', sporsmal: 'Hvor mye skal du minst ha for overtiden?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Overtidsbetaling = timelønn × 1,4 × antall timer.</p>', svar: ot, tol: 1, enhet: 'kr',
                forklaring: ` ${lonn} × 1,4 × ${timer} = <b>${kr(ot)}</b>.` }) },
            { type: 'valg', kort: 'Kan de kreve det?', sporsmal: 'Kan arbeidsgiveren pålegge deg overtid?', omrade: 'rettigheter', alternativer: [
              { t: 'Ja, ved særlig og tidsavgrenset behov og innenfor lovens grenser – men du kan be om fritak av helsemessige eller vesentlige sosiale grunner.', s: 3, fb: 'Riktig. Det er grenser for hvor mye overtid som er lov.' },
              { t: 'Ja, så mye de vil.', s: 0, fb: 'Nei, det er grenser i arbeidsmiljøloven.' },
              { t: 'Aldri.', s: 1, fb: 'Overtid kan pålegges ved særlig behov.' }] }
          ]
        },
        {
          tittel: 'Feriepenger', etikett: 'Ferie',
          funn: `I fjor tjente du <b>${kr(opptjent)}</b> i feriepengegrunnlag. Bedriften har ingen tariffavtale om ekstra ferie, så den vanlige satsen i ferieloven gjelder: <b>10,2 %</b>.`,
          steg: [
            { type: 'regn', kort: 'Feriepenger', sporsmal: 'Hvor mye får du i feriepenger?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Feriepenger = grunnlaget × 10,2 %.</p>', svar: fp, tol: 2, enhet: 'kr',
                forklaring: ` ${kr(opptjent)} × 0,102 = <b>${kr(fp)}</b>.` }) },
            { type: 'valg', kort: 'Ferie', sporsmal: 'Hvor mye ferie har du rett til etter ferieloven?', omrade: 'rettigheter', alternativer: [
              { t: '25 virkedager (fire uker og én dag). Mange tariffavtaler gir fem uker.', s: 3, fb: 'Riktig.' },
              { t: '10 dager.', s: 0, fb: 'For lite.' },
              { t: 'Så mye du vil uten lønn.', s: 0, fb: 'Det er avtaler og regler for ferie.' }] }
          ]
        },
        {
          tittel: 'Kommentarene i pauserommet', etikett: 'Diskriminering',
          funn: 'Noen kolleger lager stadig «vitser» om en ny kollegas hudfarge og religion. Hun blir stille og trekker seg unna.',
          steg: [
            { type: 'valg', kort: 'Hva er dette?', sporsmal: 'Hva er dette?', omrade: 'fellesskap', alternativer: [
              { t: 'Trakassering, som er forbudt etter likestillings- og diskrimineringsloven og bryter med kravet til et forsvarlig arbeidsmiljø.', s: 3, fb: 'Riktig. Arbeidsgiveren har plikt til å forebygge og stoppe det.' },
              { t: 'Bare tull og tøys.', s: 0, fb: 'Den som blir rammet, bestemmer ikke selv om det er «tøys».' },
              { t: 'Ytringsfrihet.', s: 0, fb: 'Ytringsfrihet gir ikke rett til å trakassere kolleger.' }] },
            { type: 'dialog', kort: 'Si fra', hvem: 'Kollega', sier: '«Slapp av, hun tåler litt humor.»', omrade: 'fellesskap', alternativer: [
              { t: '«Jeg synes ikke det er morsomt, og jeg tror ikke hun gjør det heller. Kan vi droppe det?»', s: 3, fb: 'Rolig og tydelig. Det krever mot.' },
              { t: 'Ler med for å passe inn.', s: 0, fb: 'Da forsterker du det.' },
              { t: 'Sier ingenting.', s: 1, fb: 'Forståelig, men tausheten kan oppfattes som støtte.' }] },
            { type: 'valg', kort: 'Videre', sporsmal: 'Det fortsetter. Hva gjør du?', omrade: 'fellesskap', alternativer: [
              { t: 'Sier fra til nærmeste leder, verneombud eller tillitsvalgt – det er en forsvarlig måte å varsle på.', s: 3, fb: 'Riktig. Du har rett til å varsle, og arbeidsgiveren kan ikke straffe deg for det.' },
              { t: 'Legger ut på sosiale medier.', s: 1, fb: 'Kan skade både deg og kollegaen. Varsle internt først.' },
              { t: 'Slutter i jobben.', s: 0, fb: 'Det løser ikke problemet for kollegaen.' }] }
          ]
        },
        {
          tittel: 'Sikkerheten på lageret', etikett: 'Varsling',
          funn: 'Du ser at lederen ber vikarer kjøre motvektstruck uten truckførerbevis for å bli ferdig fortere.',
          steg: [
            { type: 'valg', kort: 'Kritikkverdig?', sporsmal: 'Er dette et kritikkverdig forhold du kan varsle om?', omrade: 'rettigheter', alternativer: [
              { t: 'Ja – det bryter med reglene om opplæring og er en fare for liv og helse.', s: 3, fb: 'Riktig. Motvektstruck krever sertifisert opplæring.' },
              { t: 'Nei, det er lederens sak.', s: 0, fb: 'Fare for liv og helse angår alle.' },
              { t: 'Bare hvis noen blir skadet.', s: 0, fb: 'Varsling skal forebygge skader.' }] },
            { type: 'valg', kort: 'Hvordan?', sporsmal: 'Hvem kan du varsle til?', omrade: 'fellesskap', alternativer: [
              { t: 'Verneombudet, tillitsvalgt eller en leder over – eller Arbeidstilsynet.', s: 3, fb: 'Riktig. Det er forsvarlige veier å varsle.' },
              { t: 'Lokalavisa først.', s: 1, fb: 'Kan være lov i noen tilfeller, men intern varsling eller tilsynet er normalt bedre først.' },
              { t: 'Ingen – du er bare lærling.', s: 0, fb: 'Lærlinger har samme rett til å varsle.' }] }
          ]
        }
      ];
    }
  };

  /* Lenke videre til kapitlets spillside */
  [['gronn-bedrift', 3], ['sjaforens-helse', 5], ['trafikksikkerhet', 6], ['over-grensen', 7], ['returlogistikk', 8], ['forste-jobb', 10]].forEach(([id, n]) => {
    S[id].videre = { tekst: `Vil du øve mer? Bransjelære kapittel ${n} har også kjappe spill som vendespill, lynrunde og sorteringsbånd.`, url: `/spill/kjapt/?k=bl-kap${n}`, knapp: `Til spillene i kapittel ${n} →` };
  });
})();
