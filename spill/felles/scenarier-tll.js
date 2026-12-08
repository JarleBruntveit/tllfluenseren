/* TLLfluenseren – case-spill til TLL-kapitlene 2, 4, 6, 7 og 8.
   Samme format som scenarier.js (se forklaringen øverst der). Lastes etter scenarier.js.
   Alt innhold er egenprodusert. Læreboka er brukt som faglig grunnlag, ikke kopiert.
   Fakta er kontrollert mot Statens vegvesen (kjøre- og hviletid, dekk), Arbeidstilsynet (løfteredskap, truck)
   og Norsk førstehjelpsråd/Norsk Resuscitasjonsråd (HLR og førstehjelp). */
(function () {
  const S = window.SCENARIER;
  const KM = window.SPILL_KM;
  const r = (a, b, s = 1) => Math.round((a + Math.random() * (b - a)) / s) * s;
  const tt = n => n.toLocaleString('nb-NO');
  const hm = min => `${Math.floor(min / 60)} t ${String(min % 60).padStart(2, '0')} min`;
  const km = {
    oppdrag: { kode: 'TOL02-01 · KV427', tekst: 'planlegge, gjennomføre og dokumentere logistikk-, transport- og løfteoppdrag etter gjeldende regelverk' },
    emballering: { kode: 'TOL02-01 · KV427', tekst: 'utføre emballering, merking og klargjøring av gods for forsendelse på en forsvarlig måte i henhold til godsets egenart og gjeldende bestemmelser' },
    loft: { kode: 'TOL02-01 · KV427', tekst: 'bruke ulike metoder og utstyr for å utføre sikre laste-, losse- og løfteoperasjoner' },
    forstehjelp: { kode: 'TOL02-01 · KV427', tekst: 'sikre skadested og utføre livreddende førstehjelp' }
  };

  /* =============== TLL kap 2: Disponenten =============== */
  S['disponenten'] = {
    id: 'disponenten', tittel: 'Disponenten', fag: 'Transport, logistikk og løfteoperasjoner', fase: 'Øv', niva: 'Trygg', minutter: 15,
    kort: 'Du fordeler oppdrag i et transportfirma. Regn på kjøretid og vekt, og ta valg som er lovlige og trygge – også når kunden maser.',
    rolle: 'Du er disponent i Ryfylke Nærfrakt AS. Telefonen ringer, sjåførene trenger svar, og kundene vil ha alt i går.',
    kompetansemal: [km.oppdrag],
    laeringsmal: ['Etter spillet kan jeg regne ut hvor lenge en sjåfør kan kjøre før pause og hvile.', 'Etter spillet kan jeg regne ut hvor mye last et kjøretøy kan ta.', 'Etter spillet kan jeg si nei til kunder på en ryddig måte når et oppdrag ikke er lovlig.'],
    bok: 'TLL kap. 2 (planlegging av oppdrag, kjøre- og hviletid, vekt og veg)',
    omrader: { regler: 'Regelverk', beregning: 'Beregninger', kommunikasjon: 'Kommunikasjon' },
    delNavn: 'Oppdrag', antall: 3,
    refleksjon: 'Hvilket av oppdragene var vanskeligst å planlegge, og hvorfor? Hva ville du gjort annerledes neste gang en kunde maser?',
    get pool() {
      const kjort = r(150, 250, 5), dag = r(400, 500, 5), egen = r(16500, 19500, 100);
      return [
        {
          tittel: 'Sjåføren ringer fra E39', etikett: 'Kjøre- og hviletid',
          funn: `Sjåføren Ali ringer. Han har kjørt <b>${hm(kjort)}</b> uten pause, og har mer enn én time igjen til kunden.`,
          steg: [
            { type: 'regn', kort: 'Før pause', sporsmal: 'Hvor mange minutter kan Ali kjøre til før han må ta pause?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Du kan kjøre høyst 4,5 timer (270 minutter) før du må ta pause.</p>', svar: 270 - kjort, tol: 0, enhet: 'min',
                forklaring: ` 270 − ${kjort} = <b>${270 - kjort} minutter</b>.` }) },
            { type: 'valg', kort: 'Pausen', sporsmal: 'Hvordan kan Ali ta pausen?', omrade: 'regler', alternativer: [
              { t: '45 minutter samlet, eller først minst 15 minutter og senere minst 30 minutter.', s: 3, fb: 'Riktig. Pausen kan deles, men den korte delen kommer først.' },
              { t: 'Tre pauser på 15 minutter.', s: 0, fb: 'Pausen kan bare deles i 15 + 30 minutter.' },
              { t: '30 minutter først og 15 minutter senere.', s: 1, fb: 'Feil rekkefølge. Den første delen er minst 15, den andre minst 30 minutter.' }] },
            { type: 'dialog', kort: 'Kunden', hvem: 'Kunden', sier: '«Kan ikke sjåføren bare kjøre videre? Vi stenger om en time!»', omrade: 'kommunikasjon', alternativer: [
              { t: 'Jeg skjønner at det er kjedelig. Sjåføren må ta pause etter reglene, men han er hos dere ca. kl. 15.20. Kan noen ta imot da?', s: 3, fb: 'Du er ærlig om regelverket og kommer med en løsning.' },
              { t: 'Greit, jeg sier han skal droppe pausen i dag.', s: 0, fb: 'Brudd på kjøre- og hviletidsreglene gir trøtte sjåfører, ulykkesfare og gebyr til både sjåfør og firma.' },
              { t: 'Det er ikke mitt problem.', s: 0, fb: 'Avvisende. Kunden blir sint, og du har ikke løst noe.' }] }
          ]
        },
        {
          tittel: 'Hvor mye kan han kjøre i dag?', etikett: 'Dagens kjøretid',
          funn: `Sjåføren Mona har kjørt <b>${hm(dag)}</b> i dag. Hun har ikke brukt noen av de to 10-timersdagene denne uka.`,
          steg: [
            { type: 'regn', kort: 'Vanlig dag', sporsmal: 'Hvor mange minutter kan hun kjøre til hvis dette skal være en vanlig 9-timersdag?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Vanlig største daglige kjøretid er 9 timer (540 minutter).</p>', svar: 540 - dag, tol: 0, enhet: 'min',
                forklaring: ` 540 − ${dag} = <b>${540 - dag} minutter</b>.` }) },
            { type: 'valg', kort: 'Lang dag', sporsmal: 'Oppdraget krever 1,5 time ekstra kjøring. Hva er lovlig?', omrade: 'regler', alternativer: [
              { t: 'Hun kan bruke én av de to dagene i uka med inntil 10 timer – hvis det holder. Ellers må noen andre ta resten.', s: 3, fb: 'Riktig. To ganger i uka kan dagen utvides til 10 timer. Sjekk at det faktisk rekker.' },
              { t: 'Hun kan kjøre så lenge hun føler seg opplagt.', s: 0, fb: 'Kjøretiden er regulert, uansett hvordan sjåføren føler seg.' },
              { t: 'Hun kan kjøre 12 timer hvis hun tar to pauser.', s: 0, fb: 'Nei. Grensen er 9 timer, eller 10 timer to ganger i uka.' }] },
            { type: 'valg', kort: 'Hvile', sporsmal: 'Hva er minste vanlige døgnhvil etter arbeidsdagen?', omrade: 'regler', alternativer: [
              { t: '11 timer sammenhengende (kan reduseres til 9 timer høyst tre ganger mellom to ukehviler).', s: 3, fb: 'Riktig.' },
              { t: '8 timer.', s: 0, fb: 'For lite. Vanlig døgnhvil er 11 timer.' },
              { t: '6 timer hvis hun sover i bilen.', s: 0, fb: 'Nei. Det er ingen slik regel.' }] }
          ]
        },
        {
          tittel: 'Full last til byggeplassen', etikett: 'Vekt og veg',
          funn: `Et vogntog skal laste armeringsstål. Vognkortene og vegen gir <b>50 000 kg</b> tillatt totalvekt. Vogntoget veier <b>${tt(egen)} kg</b> uten last.`,
          steg: [
            { type: 'regn', kort: 'Nyttelast', sporsmal: 'Hvor mye last kan vogntoget ta?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Nyttelast = tillatt totalvekt − egenvekt.</p>', svar: 50000 - egen, tol: 0, enhet: 'kg',
                forklaring: ` 50 000 − ${tt(egen)} = <b>${tt(50000 - egen)} kg</b>.` }) },
            { type: 'valg', kort: 'Vegen', sporsmal: 'Den siste kilometeren er en kommunal veg med skilt «Største tillatte aksellast 8 tonn». Hva gjør du?', omrade: 'regler', alternativer: [
              { t: 'Sjekker om vogntoget holder seg under 8 tonn på hver aksel med lasten – ellers fordeler jeg lasten på flere turer eller finner en annen veg.', s: 3, fb: 'Riktig. Skiltet gjelder aksellast, og vegen kan bli ødelagt av for tung last.' },
              { t: 'Kjører, det er bare en kilometer.', s: 0, fb: 'Aksellastgrensen gjelder hele vegen. Overlast kan gi gebyr og skade vegen.' },
              { t: 'Ber sjåføren kjøre sakte.', s: 0, fb: 'Farten endrer ikke aksellasten.' }] },
            { type: 'dialog', kort: 'Kunden', hvem: 'Byggeleder', sier: '«Kan dere ikke bare ta litt ekstra? Vi trenger alt i dag.»', omrade: 'kommunikasjon', alternativer: [
              { t: 'Vi kan ikke laste mer enn det som er lovlig. Jeg kan sende en ekstra bil i ettermiddag med resten.', s: 3, fb: 'Ryddig nei – og et alternativ.' },
              { t: 'Ok, et par tonn ekstra går nok bra.', s: 0, fb: 'Overlast gir dårligere bremser, gebyr og kan stoppe bilen ved kontroll.' },
              { t: 'Da får dere vente til neste uke.', s: 1, fb: 'Lovlig, men du har ikke prøvd å finne en løsning.' }] }
          ]
        },
        {
          tittel: 'Ferja går om natta', etikett: 'Døgnhvil og ferje',
          funn: 'En sjåfør skal ta nattferja fra Hirtshals til Kristiansand og vil bruke overfarten som døgnhvil. Han må kjøre av og på ferja.',
          steg: [
            { type: 'valg', kort: 'Ferjeregelen', sporsmal: 'Kan døgnhvilen avbrytes for å kjøre om bord og i land?', omrade: 'regler', alternativer: [
              { t: 'Ja, høyst to ganger og til sammen høyst én time – og han må ha tilgang til sovekabin eller køye.', s: 3, fb: 'Riktig. Det er ferjeregelen.' },
              { t: 'Ja, så mange ganger han vil.', s: 0, fb: 'Nei. Høyst to avbrudd på til sammen én time.' },
              { t: 'Nei, aldri.', s: 1, fb: 'Det finnes en egen ferjeregel som tillater korte avbrudd.' }] },
            { type: 'valg', kort: 'Dokumentasjon', sporsmal: 'Hvordan dokumenteres kjøringen på ferja?', omrade: 'regler', alternativer: [
              { t: 'Fartsskriveren registrerer aktivitetene, og sjåføren setter riktig modus (hvile/annet arbeid) og registrerer ferjeoverfarten.', s: 3, fb: 'Riktig. Sjåførkortet og fartsskriveren er dokumentasjonen.' },
              { t: 'Sjåføren skriver det på en lapp.', s: 0, fb: 'Kjøre- og hviletid dokumenteres med fartsskriveren.' },
              { t: 'Det trengs ikke på ferje.', s: 0, fb: 'Alt skal dokumenteres.' }] },
            { type: 'dialog', kort: 'Sjåføren', hvem: 'Sjåføren', sier: '«Jeg er så trøtt etter ferja at jeg sovner nesten. Men kunden venter.»', omrade: 'kommunikasjon', alternativer: [
              { t: 'Ta en pause og en kopp kaffe først. Jeg ringer kunden og forklarer. Sikkerheten går først.', s: 3, fb: 'Riktig. Trøtthet er en av de farligste risikoene i trafikken.' },
              { t: 'Skru opp musikken og kjør forsiktig.', s: 0, fb: 'Musikk hjelper ikke mot trøtthet. Mikrosøvn kan gi alvorlige ulykker.' },
              { t: 'Du får bestemme selv.', s: 1, fb: 'Disponenten har også et ansvar for at oppdraget kan gjøres trygt.' }] }
          ]
        },
        {
          tittel: 'Leveransen er ferdig', etikett: 'Dokumentasjon',
          funn: 'Sjåføren har levert 18 paller i Sandnes. Mottakeren sier at én pall har en knust kartong.',
          steg: [
            { type: 'valg', kort: 'Kvittering', sporsmal: 'Hva skal skje før sjåføren kjører?', omrade: 'regler', alternativer: [
              { t: 'Mottakeren kvitterer, skaden skrives som merknad i fraktbrevet eller på skanneren, og sjåføren tar bilde.', s: 3, fb: 'Riktig. Merknaden dokumenterer hva som ble levert, og i hvilken stand.' },
              { t: 'Sjåføren tar pallen med tilbake uten å si noe.', s: 0, fb: 'Da mangler dokumentasjonen, og kunden mangler varer.' },
              { t: 'Mottakeren kvitterer uten merknad for å spare tid.', s: 0, fb: 'Uten merknad er det vanskelig å reklamere senere.' }] },
            { type: 'dialog', kort: 'Rapport', hvem: 'Sjåføren', sier: '«Skal jeg si fra til deg eller bare glemme det?»', omrade: 'kommunikasjon', alternativer: [
              { t: 'Skriv en kort avviksmelding med bilde, så ser vi om det skjedde ved lasting eller under transport.', s: 3, fb: 'Avvik gir grunnlag for å forbedre seg.' },
              { t: 'Glem det, det var bare én kartong.', s: 0, fb: 'Små avvik som ikke meldes, kommer igjen.' },
              { t: 'Ring kunden og be om unnskyldning.', s: 1, fb: 'Høflig, men uten avvik lærer ikke firmaet noe.' }] }
          ]
        }
      ];
    }
  };

  /* =============== TLL kap 4: Pakkeriet =============== */
  S['pakkeriet'] = {
    id: 'pakkeriet', tittel: 'Pakkeriet', fag: 'Transport, logistikk og løfteoperasjoner', fase: 'Øv', niva: 'Nybegynner', minutter: 12,
    kort: 'Ordrene skal pakkes, merkes og gjøres klare for sending. Velg riktig emballasje, regn vekt og merk riktig.',
    rolle: 'Du jobber i pakkeriet på et grossistlager. Ordrene kommer inn, og bilen går kl. 15.',
    kompetansemal: [km.emballering],
    laeringsmal: ['Etter spillet kan jeg velge emballasje ut fra hva godset tåler.', 'Etter spillet kan jeg regne ut vekten av en pall.', 'Etter spillet kan jeg merke en sending riktig for transport.'],
    bok: 'TLL kap. 4 (emballering, merking og klargjøring av gods)',
    omrader: { emballasje: 'Emballasje', beregning: 'Beregninger', merking: 'Merking' },
    delNavn: 'Ordre', antall: 3,
    refleksjon: 'Hvilken feil i pakkingen kunne gitt størst skade eller kostnad – og hvordan ville du oppdaget den før bilen gikk?',
    get pool() {
      const ant = r(30, 48), kg = r(9, 18), pall = 25, tot = ant * kg + pall;
      const ant2 = r(20, 36), kg2 = r(25, 45);
      return [
        {
          tittel: 'Glass til restauranten', etikett: 'Skjørt gods',
          funn: '24 vinglass og 6 karafler skal til en restaurant i Bergen med samlast.',
          steg: [
            { type: 'valg', kort: 'Emballasje', sporsmal: 'Hvordan pakker du glassene?', omrade: 'emballasje', alternativer: [
              { t: 'I esker med skillevegger og støtdemping, og eskene fylles helt så ingenting kan flytte seg.', s: 3, fb: 'Riktig. Glass må holdes fast og beskyttes mot støt.' },
              { t: 'Løst i en stor eske med litt avispapir.', s: 0, fb: 'Glassene vil slå mot hverandre og knuse.' },
              { t: 'I plastfolie rundt hvert glass, i en pose.', s: 1, fb: 'Bedre enn ingenting, men en pose gir ingen støtbeskyttelse.' }] },
            { type: 'valg', kort: 'Merking', sporsmal: 'Hvilke håndteringsmerker setter du på esken?', omrade: 'merking', alternativer: [
              { t: '«Skjørt» (glass) og «Denne side opp» (piler).', s: 3, fb: 'Riktig. De forteller hvordan esken skal behandles.' },
              { t: '«Holdes tørt» (paraply) bare.', s: 1, fb: 'Kan være riktig i tillegg, men den viktigste faren er knusing.' },
              { t: 'Ingen merker – sjåføren vet det.', s: 0, fb: 'Mange håndterer esken på terminalen. Merkingen er språket de forstår.' }] },
            { type: 'valg', kort: 'Etikett', sporsmal: 'Hva må stå på transportetiketten?', omrade: 'merking', alternativer: [
              { t: 'Mottaker, avsender, antall kolli (for eksempel 1/2 og 2/2) og en strekkode (SSCC) som kan skannes.', s: 3, fb: 'Riktig. Da kan sendingen sorteres og spores.' },
              { t: 'Bare mottakerens navn.', s: 0, fb: 'Uten adresse, kollinummer og strekkode kan sendingen bli borte på terminalen.' },
              { t: 'Prisen på glassene.', s: 0, fb: 'Prisen hører ikke hjemme på etiketten – det kan friste til tyveri.' }] }
          ]
        },
        {
          tittel: 'Pall med kartonger', etikett: 'Palletering',
          funn: `En ordre består av <b>${ant} kartonger</b> som veier <b>${kg} kg</b> hver. De stables på en europall som veier ca. <b>${pall} kg</b>.`,
          steg: [
            { type: 'regn', kort: 'Vekt', sporsmal: 'Hva er bruttovekten på pallen?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Bruttovekt = vekten av alle kartongene + pallen.</p>', svar: tot, tol: 0, enhet: 'kg',
                forklaring: ` ${ant} × ${kg} + ${pall} = <b>${tt(tot)} kg</b>.` }) },
            { type: 'valg', kort: 'Stabling', sporsmal: 'Hvordan stabler du kartongene?', omrade: 'emballasje', alternativer: [
              { t: 'Tunge kartonger nederst, i forband (forskjøvet som murstein), uten at noe stikker utenfor pallkanten.', s: 3, fb: 'Riktig. Forband og tungt nederst gir en stabil pall.' },
              { t: 'Lette kartonger nederst så de ikke knuses.', s: 0, fb: 'Da blir tyngdepunktet høyt og de nederste kartongene knuses.' },
              { t: 'Rett opp i søyler, så det går fort.', s: 1, fb: 'Søyler kan velte. Forband binder lagene sammen.' }] },
            { type: 'valg', kort: 'Sikring', sporsmal: 'Hvordan sikrer du pallen?', omrade: 'emballasje', alternativer: [
              { t: 'Strekkfilm rundt pallen, festet til selve pallen nederst, og kantbeskyttere på hjørnene.', s: 3, fb: 'Riktig. Filmen må fange pallen også, ellers glir lasten av.' },
              { t: 'Tape rundt øverste lag.', s: 0, fb: 'Tape holder ikke pallen sammen under transport.' },
              { t: 'Ingenting – pallen står fast med vekten.', s: 0, fb: 'Ved bremsing og svinger vil kartongene forskyve seg.' }] }
          ]
        },
        {
          tittel: 'Tung pall til Stavanger', etikett: 'Europall',
          funn: `En pall skal ha <b>${ant2} sekker</b> à <b>${kg2} kg</b>. Pallen er en vanlig europall.`,
          steg: [
            { type: 'regn', kort: 'Vekt', sporsmal: 'Hvor mange kilo veier sekkene til sammen?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Gang antall sekker med vekten på hver sekk.</p>', svar: ant2 * kg2, tol: 0, enhet: 'kg',
                forklaring: ` ${ant2} × ${kg2} = <b>${tt(ant2 * kg2)} kg</b>.` }) },
            { type: 'valg', kort: 'Lastevne', sporsmal: `Lasten er ${tt(ant2 * kg2)} kg. Hva sier du om pallen?`, omrade: 'emballasje', alternativer: ant2 * kg2 > 1500 ? [
              { t: 'Lasten er for tung for én europall (inntil 1500 kg jevnt fordelt). Jeg fordeler den på to paller.', s: 3, fb: 'Riktig. En europall tåler inntil 1500 kg med jevnt fordelt last.' },
              { t: 'Det går fint, europaller tåler alt.', s: 0, fb: 'Nei. Pallen kan knekke under truck eller i reolen.' },
              { t: 'Legger en ekstra pall oppå.', s: 1, fb: 'Løser ikke at bunnpallen bærer alt.' }] : [
              { t: 'Det er innenfor – en europall tåler inntil 1500 kg når lasten er jevnt fordelt.', s: 3, fb: 'Riktig. Jevn fordeling er viktig.' },
              { t: 'Den tåler bare 500 kg, så jeg deler den.', s: 0, fb: 'En europall tåler langt mer enn 500 kg.' },
              { t: 'Den tåler hva som helst.', s: 1, fb: 'Riktig svar her, men begrunnelsen er feil. Det finnes en grense.' }] },
            { type: 'valg', kort: 'Etikett', sporsmal: 'Hvor plasserer du pallelappen?', omrade: 'merking', alternativer: [
              { t: 'På minst én av sidene som truckføreren og skanneren ser, ikke under filmen der den blir uleselig.', s: 3, fb: 'Riktig. Etiketten må kunne leses og skannes.' },
              { t: 'Oppå pallen.', s: 1, fb: 'Den kan bli dekket av en annen pall ved stabling.' },
              { t: 'Under strekkfilmen så den ikke faller av.', s: 0, fb: 'Film over strekkoden kan gjøre den uleselig for skanneren.' }] }
          ]
        },
        {
          tittel: 'Matvarer til butikken', etikett: 'Merking av mat',
          funn: 'Lageret pakker om nøtteblanding i mindre poser for en butikk. Posene må merkes.',
          steg: [
            { type: 'valg', kort: 'Allergener', sporsmal: 'Hvordan skal allergenene merkes?', omrade: 'merking', alternativer: [
              { t: 'De skal stå i ingredienslisten og være framhevet, for eksempel med fet skrift.', s: 3, fb: 'Riktig. Allergener skal utheves i ingredienslisten.' },
              { t: 'Det holder å skrive «kan inneholde nøtter» på baksiden.', s: 0, fb: 'Nøtter er hovedingrediensen. Allergenene skal utheves i ingredienslisten.' },
              { t: 'Det trengs ikke når det er nøtter.', s: 0, fb: 'Allergimerking er påbudt.' }] },
            { type: 'valg', kort: 'Datomerking', sporsmal: 'Nøttene holder lenge, men kan bli harske. Hvilken datomerking passer?', omrade: 'merking', alternativer: [
              { t: '«Best før» – varen er ofte god også etter datoen.', s: 3, fb: 'Riktig. «Siste forbruksdag» brukes for varer som kan bli helsefarlige, som ferskt kjøtt.' },
              { t: '«Siste forbruksdag».', s: 1, fb: 'Den brukes for lett bedervelige varer der det kan være helsefare etter datoen.' },
              { t: 'Ingen dato.', s: 0, fb: 'Ferdigpakkede matvarer skal datomerkes.' }] },
            { type: 'valg', kort: 'Emballasje', sporsmal: 'Hvilken emballasje til transport?', omrade: 'emballasje', alternativer: [
              { t: 'Posene i en salgsklar eske (D-pak), eskene på pall med strekkfilm.', s: 3, fb: 'Riktig. Forbrukerpakning – detaljistpakning – transportpakning.' },
              { t: 'Løse poser rett på pallen.', s: 0, fb: 'Posene kan revne og blir vanskelige å håndtere.' },
              { t: 'Én stor sekk med alle posene.', s: 1, fb: 'Vanskelig å telle og plassere i butikken.' }] }
          ]
        },
        {
          tittel: 'Returemballasje og avfall', etikett: 'Miljø',
          funn: 'Etter dagens pakking står det igjen tom strekkfilm, papp, ødelagte paller og plastkasser fra en kunde.',
          steg: [
            { type: 'valg', kort: 'Plastkassene', sporsmal: 'Hva gjør du med kundens plastkasser?', omrade: 'emballasje', alternativer: [
              { t: 'Returnerer dem til kunden eller kasseordningen – de er ombruksemballasje.', s: 3, fb: 'Riktig. Ombruk er bedre enn å kaste.' },
              { t: 'Kaster dem i restavfallet.', s: 0, fb: 'Kassene kan brukes mange ganger, og de tilhører noen.' },
              { t: 'Tar dem med hjem.', s: 0, fb: 'De tilhører kunden eller en returordning.' }] },
            { type: 'valg', kort: 'Sortering', sporsmal: 'Hvor går pappen og strekkfilmen?', omrade: 'emballasje', alternativer: [
              { t: 'Papp i pappcontaineren, ren plastfolie i plastfraksjonen.', s: 3, fb: 'Riktig. Ren papp og plast kan materialgjenvinnes.' },
              { t: 'Alt i restavfallet.', s: 0, fb: 'Da går ressursene tapt, og det koster mer å levere.' },
              { t: 'Pappen brennes på stedet.', s: 0, fb: 'Ulovlig og farlig.' }] }
          ]
        }
      ];
    }
  };

  /* =============== TLL kap 6: Løfteoperasjonen =============== */
  S['lofteoperasjonen'] = {
    id: 'lofteoperasjonen', tittel: 'Løfteoperasjonen', fag: 'Transport, logistikk og løfteoperasjoner', fase: 'Tenk', niva: 'Trygg', minutter: 15,
    kort: 'Du skal planlegge og lede løft og lasting. Velg utstyr, regn vekt og stopp det som er farlig.',
    rolle: 'Du er lærling i et firma med lastebilkran og truck. I dag skal det løftes og lastes på en byggeplass og ved en rampe.',
    kompetansemal: [km.loft],
    laeringsmal: ['Etter spillet kan jeg kontrollere løfteredskap før bruk.', 'Etter spillet kan jeg regne ut vekten i et løft og sammenligne med arbeidslasten (WLL).', 'Etter spillet kan jeg si stopp når et løft eller en lasting er farlig.'],
    bok: 'TLL kap. 6 (metoder for sikre laste-, losse- og løfteoperasjoner)',
    omrader: { kontroll: 'Kontroll og utstyr', beregning: 'Beregninger', sikkerhet: 'Sikkerhet' },
    delNavn: 'Løft', antall: 3,
    refleksjon: 'Hvilket av løftene hadde størst risiko? Hva var det viktigste du gjorde for å gjøre det tryggere?',
    get pool() {
      const kasser = r(2, 4), kv = r(250, 450, 10), aak = r(40, 90, 10), wll = 1000, totl = kasser * kv + aak;
      return [
        {
          tittel: 'Stroppen i kassa', etikett: 'Løfteredskap',
          funn: 'Du henter en rundsling (rundstropp) fra kassa. Den har et kutt i trekket, og merkelappen er nesten borte.',
          steg: [
            { type: 'valg', kort: 'Kontroll', sporsmal: 'Hva gjør du med stroppen?', omrade: 'kontroll', alternativer: [
              { t: 'Tar den ut av bruk, merker den som kassert og melder fra. Henter en annen som er hel og merket.', s: 3, fb: 'Riktig. Uten lesbar merking vet du ikke hva den tåler, og et kutt kan få den til å ryke.' },
              { t: 'Bruker den på lette løft.', s: 0, fb: 'Du vet ikke hva den tåler. Skadde stropper skal ikke brukes.' },
              { t: 'Teiper over kuttet.', s: 0, fb: 'Teip reparerer ikke styrken. Den er fortsatt farlig.' }] },
            { type: 'valg', kort: 'Merking', sporsmal: 'Hva viser merkingen på en løftestropp?', omrade: 'kontroll', alternativer: [
              { t: 'Blant annet arbeidslast (WLL) for ulike stroppemåter, produsent og sporbarhet.', s: 3, fb: 'Riktig. WLL er det stroppen er laget for å løfte.' },
              { t: 'Prisen og hvor den ble kjøpt.', s: 0, fb: 'Det står ikke på merkingen.' },
              { t: 'Hvor lenge den kan brukes per dag.', s: 0, fb: 'Nei, merkingen handler om styrke og sporbarhet.' }] },
            { type: 'dialog', kort: 'Kollega', hvem: 'Kollega', sier: '«Vi har dårlig tid. Bare bruk den – den har holdt før.»', omrade: 'sikkerhet', alternativer: [
              { t: 'Nei, den er skadet. Jeg henter en ny – det tar to minutter.', s: 3, fb: 'Rolig og bestemt. Sikkerheten går foran tiden.' },
              { t: 'Ok, du bestemmer.', s: 0, fb: 'Du har like stort ansvar for å si fra.' },
              { t: 'Gjør det selv da.', s: 1, fb: 'Du sier nei, men faren er fortsatt der for kollegaen.' }] }
          ]
        },
        {
          tittel: 'Kasser med løfteåk', etikett: 'Vekt i løftet',
          funn: `Du skal løfte <b>${kasser} kasser</b> à <b>${kv} kg</b> med et løfteåk som veier <b>${aak} kg</b>. Stroppene har WLL <b>${tt(wll)} kg</b> i den stroppemåten dere bruker.`,
          steg: [
            { type: 'regn', kort: 'Totalvekt', sporsmal: 'Hvor mye veier hele løftet?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Alt som henger i kranen teller: lasten og løfteåket.</p>', svar: totl, tol: 0, enhet: 'kg',
                forklaring: ` ${kasser} × ${kv} + ${aak} = <b>${tt(totl)} kg</b>.` }) },
            { type: 'valg', kort: 'Vurdering', sporsmal: `Løftet veier ${tt(totl)} kg. Hva gjør du?`, omrade: 'sikkerhet', alternativer: totl > wll ? [
              { t: 'Løftet er tyngre enn WLL. Vi deler det opp eller bruker kraftigere stropper.', s: 3, fb: 'Riktig. Du skal aldri overstige arbeidslasten.' },
              { t: 'Det er bare litt over, det holder.', s: 0, fb: 'WLL er grensen. Overlast kan få stroppen til å ryke.' },
              { t: 'Løfter sakte.', s: 0, fb: 'Farten endrer ikke vekten.' }] : [
              { t: 'Løftet er under WLL. Vi kan løfte, men sjekker vinkler, tyngdepunkt og at ingen står under lasten.', s: 3, fb: 'Riktig. Vekten er bare én del av vurderingen.' },
              { t: 'Under WLL, så vi trenger ikke tenke mer.', s: 1, fb: 'Vekten er ok, men vinkel, tyngdepunkt og fareområde må også vurderes.' },
              { t: 'Vi deler løftet for sikkerhets skyld.', s: 1, fb: 'Kan være greit, men ikke nødvendig når vekten er innenfor.' }] },
            { type: 'valg', kort: 'Fareområdet', sporsmal: 'Hvor skal folk stå under løftet?', omrade: 'sikkerhet', alternativer: [
              { t: 'Utenfor fareområdet – aldri under hengende last. Området sperres av.', s: 3, fb: 'Riktig. Hengende last kan falle.' },
              { t: 'Under lasten for å styre den inn.', s: 0, fb: 'Aldri under hengende last. Bruk styretau.' },
              { t: 'Hvor de vil, så lenge de har hjelm.', s: 0, fb: 'Hjelm beskytter ikke mot en kasse på flere hundre kilo.' }] }
          ]
        },
        {
          tittel: 'Signalgiveren', etikett: 'Kommunikasjon',
          funn: 'Kranføreren ser ikke lasten når den skal ned bak et stillas. Du er signalgiver.',
          steg: [
            { type: 'valg', kort: 'Avtale', sporsmal: 'Hva avtaler dere før løftet?', omrade: 'sikkerhet', alternativer: [
              { t: 'Hvilke håndsignaler eller radioord som brukes, hvem som gir signal, og at «stopp» kan gis av alle.', s: 3, fb: 'Riktig. Én signalgiver, kjente signaler, og alle kan stoppe.' },
              { t: 'At kranføreren gjetter når han ikke ser.', s: 0, fb: 'Farlig. Kranføreren skal ikke løfte i blinde uten signalgiver.' },
              { t: 'At alle som ser lasten, gir signaler.', s: 0, fb: 'Mange signalgivere skaper forvirring.' }] },
            { type: 'valg', kort: 'Radioen faller ut', sporsmal: 'Midt i løftet blir det stille på radioen. Hva skal kranføreren gjøre?', omrade: 'sikkerhet', alternativer: [
              { t: 'Stoppe all bevegelse til kontakten er tilbake.', s: 3, fb: 'Riktig. Ingen signal betyr stopp.' },
              { t: 'Fortsette sakte.', s: 0, fb: 'Uten signal vet han ikke om noen er i fareområdet.' },
              { t: 'Senke lasten raskt.', s: 0, fb: 'Det kan treffe noen som står under.' }] },
            { type: 'dialog', kort: 'Etterpå', hvem: 'Kranføreren', sier: '«Bra jobba! Du var litt sein med stoppsignalet da.»', omrade: 'sikkerhet', alternativer: [
              { t: 'Takk for at du sier det. Jeg står litt nærmere neste gang, så jeg ser bedre.', s: 3, fb: 'God holdning – tilbakemelding gjør deg bedre.' },
              { t: 'Det var din feil.', s: 0, fb: 'Forsvar hjelper ikke. Lær av det.' },
              { t: 'Sier ingenting.', s: 1, fb: 'Greit, men et kort svar viser at du har tatt det inn.' }] }
          ]
        },
        {
          tittel: 'Lasting ved rampen', etikett: 'Truck og rampe',
          funn: 'En semitrailer står ved rampen. Du skal kjøre inn med truck og laste paller.',
          steg: [
            { type: 'valg', kort: 'Før du kjører inn', sporsmal: 'Hva sjekker du først?', omrade: 'kontroll', alternativer: [
              { t: 'At traileren er sikret mot å rulle (bremset, klosser eller lås), at landingsbeina er nede og at rampebrua ligger stødig.', s: 3, fb: 'Riktig. Traileren kan skli fra rampen når trucken kjører inn.' },
              { t: 'At sjåføren har gått for å drikke kaffe.', s: 0, fb: 'Det sier ingenting om traileren står trygt.' },
              { t: 'Ingenting – rampen er fast.', s: 0, fb: 'Traileren og rampebrua kan bevege seg.' }] },
            { type: 'valg', kort: 'Rekkefølge', sporsmal: 'Pallene skal til tre kunder. Hvordan laster du?', omrade: 'sikkerhet', alternativer: [
              { t: 'Siste kunde innerst, første kunde ytterst – og tunge paller jevnt fordelt over akslene.', s: 3, fb: 'Riktig. Da slipper sjåføren å flytte paller underveis, og vektfordelingen blir riktig.' },
              { t: 'Første kunde innerst.', s: 0, fb: 'Da må alt flyttes ved første stopp.' },
              { t: 'Tilfeldig, sjåføren finner ut av det.', s: 0, fb: 'Gir ekstra arbeid og feil vektfordeling.' }] },
            { type: 'valg', kort: 'Sikring', sporsmal: 'Det blir en luke foran de siste pallene. Hva gjør du?', omrade: 'sikkerhet', alternativer: [
              { t: 'Fyller luka eller sikrer lasten med stopplanke eller stropper, så den ikke kan skli fram ved bremsing.', s: 3, fb: 'Riktig. Lasten må sikres mot forskyvning.' },
              { t: 'Ingenting – pallene er tunge.', s: 0, fb: 'Ved oppbremsing kan pallene skli fram og skade førerhuset.' },
              { t: 'Ber sjåføren bremse forsiktig.', s: 0, fb: 'En nødbremsing kan alltid skje.' }] }
          ]
        }
      ];
    }
  };

  /* =============== TLL kap 7: Verkstedet =============== */
  S['verkstedet'] = {
    id: 'verkstedet', tittel: 'Verkstedet', fag: 'Transport, logistikk og løfteoperasjoner', fase: 'Øv', niva: 'Trygg', minutter: 12,
    kort: 'Bilene og utstyret skal være klare til bruk. Gjør kontroller, finn feil og velg mellom vedlikehold og havari.',
    rolle: 'Du har ansvar for kontroll og vedlikehold av bilene og truckene i Ryfylke Nærfrakt AS.',
    kompetansemal: [KM.utstyr],
    laeringsmal: ['Etter spillet kan jeg gjennomføre en daglig kontroll og finne feil.', 'Etter spillet kan jeg forklare hvorfor forebyggende vedlikehold lønner seg.', 'Etter spillet kan jeg bruke kontrollbok og avviksmelding.'],
    bok: 'TLL kap. 7 (bruk og vedlikehold av arbeidsutstyr)',
    omrader: { kontroll: 'Kontroll', vedlikehold: 'Vedlikehold', beregning: 'Beregninger' },
    delNavn: 'Sak', antall: 3,
    refleksjon: 'Hvorfor tror du noen hopper over den daglige kontrollen? Hva kan en bedrift gjøre for at den alltid blir gjort?',
    get pool() {
      const dag = r(6000, 12000, 500), dager = r(2, 4), rep = r(12000, 30000, 1000), serv = r(4000, 9000, 500);
      const havari = dag * dager + rep;
      return [
        {
          tittel: 'Morgenkontrollen', etikett: 'Daglig kontroll',
          funn: 'Det er november. Under den daglige kontrollen av lastebilen ser du at mønsterdybden på et av dekkene bak er rundt 4 mm.',
          steg: [
            { type: 'valg', kort: 'Dekkene', sporsmal: 'Hva gjør du?', omrade: 'kontroll', alternativer: [
              { t: 'Bilen går ikke ut før dekket er byttet. Tunge kjøretøy skal ha minst 5 mm mønster om vinteren.', s: 3, fb: 'Riktig. Kravet for kjøretøy over 3500 kg i vintersesongen er 5 mm.' },
              { t: 'Det er over 1,6 mm, så det er lovlig.', s: 0, fb: '1,6 mm er sommerkravet. Om vinteren er kravet 5 mm for tunge kjøretøy.' },
              { t: 'Kjører i dag og bytter neste uke.', s: 0, fb: 'Dårlig veggrep kan gi ulykker – og gebyr ved kontroll.' }] },
            { type: 'valg', kort: 'Rekkefølge', sporsmal: 'Hva hører med i en daglig kontroll?', omrade: 'kontroll', alternativer: [
              { t: 'Lys, dekk, bremser, styring, lekkasjer, kopling og at sikringsutstyr og papirer er med.', s: 3, fb: 'Riktig. Kontrollen skal fange feil før de gir ulykker.' },
              { t: 'Bare at bilen starter.', s: 0, fb: 'Mange alvorlige feil merkes ikke på at bilen starter.' },
              { t: 'At radioen virker.', s: 0, fb: 'Ikke en sikkerhetskontroll.' }] },
            { type: 'valg', kort: 'Dokumentasjon', sporsmal: 'Hvordan dokumenterer du feilen?', omrade: 'vedlikehold', alternativer: [
              { t: 'Skriver avvik i kontrollboka eller appen, og melder fra til verkstedet.', s: 3, fb: 'Riktig. Da følges feilen opp og blir ikke glemt.' },
              { t: 'Sier det til en kollega.', s: 1, fb: 'Bedre enn ingenting, men muntlige beskjeder glemmes.' },
              { t: 'Trenger ikke dokumentere.', s: 0, fb: 'Uten dokumentasjon kan ingen følge opp.' }] }
          ]
        },
        {
          tittel: 'Service eller havari?', etikett: 'Forebyggende vedlikehold',
          funn: `Bilen har passert serviceintervallet. Service koster ca. <b>${tt(serv)} kr</b>. Et havari på vegen gir trolig <b>${dager} dager</b> stillstand à <b>${tt(dag)} kr</b> i tapt inntekt, pluss reparasjon på <b>${tt(rep)} kr</b>.`,
          steg: [
            { type: 'regn', kort: 'Havari', sporsmal: 'Hva koster et havari totalt?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Tapt inntekt for alle dagene + reparasjon.</p>', svar: havari, tol: 0, enhet: 'kr',
                forklaring: ` ${dager} × ${tt(dag)} + ${tt(rep)} = <b>${tt(havari)} kr</b>.` }) },
            { type: 'regn', kort: 'Forskjell', sporsmal: 'Hvor mye dyrere er havariet enn servicen?', omrade: 'beregning',
              lag: () => ({ tekst: '<p>Havari − service.</p>', svar: havari - serv, tol: 0, enhet: 'kr',
                forklaring: ` ${tt(havari)} − ${tt(serv)} = <b>${tt(havari - serv)} kr</b>.` }) },
            { type: 'valg', kort: 'Valget', sporsmal: 'Hva anbefaler du daglig leder?', omrade: 'vedlikehold', alternativer: [
              { t: 'Ta servicen nå. Forebyggende vedlikehold er billigere og tryggere enn havari.', s: 3, fb: 'Riktig. Havari koster mer – og kan skje på et farlig sted.' },
              { t: 'Vent til noe går i stykker.', s: 0, fb: 'Det blir dyrere og mindre trygt.' },
              { t: 'Selg bilen.', s: 0, fb: 'Løser ikke vedlikeholdet.' }] }
          ]
        },
        {
          tittel: 'Trucken lekker', etikett: 'Truck',
          funn: 'Under den daglige kontrollen av trucken ser du en oljepøl under masten, og en av gaffelarmene ser bøyd ut.',
          steg: [
            { type: 'valg', kort: 'Bruk', sporsmal: 'Kan trucken brukes i dag?', omrade: 'kontroll', alternativer: [
              { t: 'Nei. Den merkes «ute av drift», nøkkelen tas ut, og feilen meldes.', s: 3, fb: 'Riktig. Lekkasje og bøyd gaffel kan gi fallende last.' },
              { t: 'Ja, hvis jeg kjører forsiktig.', s: 0, fb: 'Feilene kan gi alvorlige ulykker uansett hvor forsiktig du er.' },
              { t: 'Ja, bare med lette paller.', s: 0, fb: 'En bøyd gaffel har ukjent styrke.' }] },
            { type: 'valg', kort: 'Årskontroll', sporsmal: 'Hvor ofte skal trucken ha sakkyndig kontroll?', omrade: 'vedlikehold', alternativer: [
              { t: 'Minst én gang i året, av en sakkyndig virksomhet.', s: 3, fb: 'Riktig. I tillegg kommer daglig og ukentlig kontroll.' },
              { t: 'Hvert femte år.', s: 0, fb: 'For sjelden. Kravet er årlig.' },
              { t: 'Bare når den er ødelagt.', s: 0, fb: 'Kontrollen skal hindre at den blir ødelagt.' }] },
            { type: 'valg', kort: 'Oljen', sporsmal: 'Hva gjør du med oljesølet?', omrade: 'vedlikehold', alternativer: [
              { t: 'Bruker absorbent, legger det i beholder for farlig avfall og vasker ikke oljen ned i sluket.', s: 3, fb: 'Riktig. Spillolje er farlig avfall.' },
              { t: 'Spyler det ned i sluket.', s: 0, fb: 'Forurensning – og ulovlig.' },
              { t: 'Lar det ligge.', s: 0, fb: 'Glatt gulv og forurensning.' }] }
          ]
        },
        {
          tittel: 'Sjåførkortet', etikett: 'Digitalt utstyr',
          funn: 'En sjåfør oppdager om morgenen at sjåførkortet hans er borte.',
          steg: [
            { type: 'valg', kort: 'Kjøre?', sporsmal: 'Hva gjelder?', omrade: 'kontroll', alternativer: [
              { t: 'Han melder tapet straks, og kan kjøre en kort periode med utskrifter fra fartsskriveren der han fører opp opplysningene – etter reglene.', s: 3, fb: 'Riktig. Det finnes regler for kjøring uten kort i en kort periode, med utskrift og notater.' },
              { t: 'Han bruker kortet til en kollega.', s: 0, fb: 'Ulovlig. Kortet er personlig.' },
              { t: 'Han kjører uten å registrere noe.', s: 0, fb: 'Kjøringen må alltid dokumenteres.' }] },
            { type: 'valg', kort: 'Nedlasting', sporsmal: 'Hvorfor laster firmaet ned data fra fartsskriver og sjåførkort jevnlig?', omrade: 'vedlikehold', alternativer: [
              { t: 'Firmaet skal oppbevare dataene og kontrollere at kjøre- og hviletidsreglene følges.', s: 3, fb: 'Riktig.' },
              { t: 'For å se hvor raskt sjåførene kjører, så de kan få bonus.', s: 0, fb: 'Nei. Det handler om regelverket og sikkerheten.' },
              { t: 'Det er frivillig.', s: 0, fb: 'Det er et krav.' }] }
          ]
        }
      ];
    }
  };

  /* =============== TLL kap 8: Førstehjelp på oppdrag =============== */
  S['forstehjelp'] = {
    id: 'forstehjelp', tittel: 'Ulykken på vegen', fag: 'Transport, logistikk og løfteoperasjoner', fase: 'Tenk', niva: 'Trygg', minutter: 12,
    kort: 'Du kommer først til en ulykke eller et uhell på jobben. Sikre stedet, varsle og gi livreddende førstehjelp.',
    rolle: 'Du er yrkessjåfør eller lagerarbeider. Plutselig er du den første som kommer til et skadested.',
    kompetansemal: [km.forstehjelp],
    laeringsmal: ['Etter spillet kan jeg sikre et skadested før jeg hjelper.', 'Etter spillet kan jeg varsle riktig nødnummer med riktige opplysninger.', 'Etter spillet kan jeg velge riktig livreddende førstehjelp.'],
    bok: 'TLL kap. 8 (sikring av skadested og førstehjelp)',
    omrader: { sikring: 'Sikre skadestedet', varsling: 'Varsling', forstehjelp: 'Førstehjelp' },
    delNavn: 'Hendelse', antall: 3,
    refleksjon: 'Hva var vanskeligst å huske i spillet? Hva vil du øve mer på før du får førerkort og truckbevis?',
    pool: [
      {
        tittel: 'Bilen i grøfta', etikett: 'Trafikkulykke',
        funn: 'Det er mørkt. Du kjører vogntog og ser en personbil i grøfta etter en sving. Føreren sitter i bilen og svarer ikke.',
        steg: [
          { type: 'valg', kort: 'Først', sporsmal: 'Hva gjør du først?', omrade: 'sikring', alternativer: [
            { t: 'Stopper trygt med nødblink, tar på refleksvest og setter ut varseltrekant i god avstand før svingen.', s: 3, fb: 'Riktig. Sikre stedet først, så ingen flere blir skadet.' },
            { t: 'Løper rett bort til bilen.', s: 0, fb: 'Du kan bli påkjørt. Sikre stedet først.' },
            { t: 'Kjører videre og ringer fra neste rasteplass.', s: 0, fb: 'Du har plikt til å hjelpe, og hvert minutt teller.' }] },
          { type: 'valg', kort: 'Varsle', sporsmal: 'Hvilket nummer ringer du?', omrade: 'varsling', alternativer: [
            { t: '113 – medisinsk nødhjelp. Jeg sier hvor jeg er, hva som har skjedd og hvor mange som er skadet.', s: 3, fb: 'Riktig. 113 sender ambulanse og varsler politi og brann ved behov.' },
            { t: '110.', s: 1, fb: '110 er brann. Ved personskade er 113 riktig.' },
            { t: 'Firmaet mitt.', s: 0, fb: 'Nødetatene først.' }] },
          { type: 'valg', kort: 'Pasienten', sporsmal: 'Føreren puster, men reagerer ikke. Hva gjør du?', omrade: 'forstehjelp', alternativer: [
            { t: 'Sørger for frie luftveier. Kan bilen ikke brukes trygt, legger jeg ham i stabilt sideleie, og holder ham varm til ambulansen kommer.', s: 3, fb: 'Riktig. Bevisstløse med pust skal ha frie luftveier, og de må ikke bli nedkjølt.' },
            { t: 'Gir ham vann.', s: 0, fb: 'Aldri gi bevisstløse noe å drikke.' },
            { t: 'Starter hjerte-lunge-redning.', s: 1, fb: 'Han puster. HLR er for den som ikke puster normalt.' }] }
        ]
      },
      {
        tittel: 'Kollegaen faller om', etikett: 'Hjertestans',
        funn: 'En kollega faller om ved pakkebordet. Han reagerer ikke og puster ikke normalt.',
        steg: [
          { type: 'valg', kort: 'Varsle', sporsmal: 'Hva gjør du først?', omrade: 'varsling', alternativer: [
            { t: 'Roper om hjelp, ringer 113 på høyttaler og ber noen hente hjertestarteren.', s: 3, fb: 'Riktig. Varsle tidlig og få tak i hjertestarter.' },
            { t: 'Venter og ser om han våkner.', s: 0, fb: 'Ved hjertestans teller hvert sekund.' },
            { t: 'Ringer sjefen.', s: 0, fb: 'Nødnummeret først.' }] },
          { type: 'valg', kort: 'HLR', sporsmal: 'Hvordan gir du hjerte-lunge-redning?', omrade: 'forstehjelp', alternativer: [
            { t: '30 brystkompresjoner (5–6 cm dypt, 100–120 i minuttet) og 2 innblåsninger, og fortsetter til hjelpen kommer.', s: 3, fb: 'Riktig. Kompresjonene er det viktigste.' },
            { t: '5 kompresjoner og 5 innblåsninger.', s: 0, fb: 'Feil rytme. Det er 30:2.' },
            { t: 'Bare innblåsninger.', s: 0, fb: 'Brystkompresjoner er det viktigste.' }] },
          { type: 'valg', kort: 'Hjertestarter', sporsmal: 'Hjertestarteren kommer. Hva gjør du?', omrade: 'forstehjelp', alternativer: [
            { t: 'Slår den på og følger stemmen, mens kompresjonene fortsetter til den sier at den analyserer.', s: 3, fb: 'Riktig. Hjertestarteren forteller hva du skal gjøre.' },
            { t: 'Venter på ambulansen før den brukes.', s: 0, fb: 'Tidlig støt øker sjansen for å overleve.' },
            { t: 'Bruker den bare hvis du har kurs.', s: 0, fb: 'Alle kan bruke en hjertestarter – den guider deg.' }] }
        ]
      },
      {
        tittel: 'Brannskade ved varmepistolen', etikett: 'Brannskade',
        funn: 'En kollega brenner hånden på en varmekrympepistol ved pakkelinja. Huden er rød og det har kommet blemmer.',
        steg: [
          { type: 'valg', kort: 'Kjøle', sporsmal: 'Hva gjør du?', omrade: 'forstehjelp', alternativer: [
            { t: 'Kjøler med lunkent vann (ca. 20 grader) i minst 20 minutter.', s: 3, fb: 'Riktig. Lunkent vann lenge – ikke iskaldt.' },
            { t: 'Legger på is.', s: 0, fb: 'Is kan gi frostskader på skadet hud.' },
            { t: 'Smører på smør eller krem.', s: 0, fb: 'Det holder på varmen og kan gi infeksjon.' }] },
          { type: 'valg', kort: 'Blemmene', sporsmal: 'Hva gjør du med blemmene?', omrade: 'forstehjelp', alternativer: [
            { t: 'Lar dem være, dekker til løst med ren kompress og sørger for legevurdering.', s: 3, fb: 'Riktig. Blemmene beskytter mot infeksjon.' },
            { t: 'Stikker hull på dem.', s: 0, fb: 'Øker faren for infeksjon.' },
            { t: 'Teiper over med gaffateip.', s: 0, fb: 'Skader huden mer.' }] },
          { type: 'valg', kort: 'Etterpå', sporsmal: 'Hva skjer på arbeidsplassen etterpå?', omrade: 'varsling', alternativer: [
            { t: 'Skaden meldes som avvik, og verneombud og leder ser på hvordan det kan hindres.', s: 3, fb: 'Riktig. Lær av skaden.' },
            { t: 'Ingenting – det var et uhell.', s: 0, fb: 'Uhell som ikke meldes, gjentar seg.' },
            { t: 'Kollegaen må betale for plasteret.', s: 0, fb: 'Nei. Arbeidsgiveren har ansvar for førstehjelpsutstyr.' }] }
        ]
      },
      {
        tittel: 'Kuttskade i lageret', etikett: 'Blødning',
        funn: 'En kollega kutter seg dypt i underarmen på en metallkant. Det blør kraftig.',
        steg: [
          { type: 'valg', kort: 'Stoppe blødningen', sporsmal: 'Hva gjør du?', omrade: 'forstehjelp', alternativer: [
            { t: 'Trykker direkte på såret med kompress eller ren tekstil, holder armen høyt og legger trykkbandasje.', s: 3, fb: 'Riktig. Direkte trykk stopper de fleste blødninger.' },
            { t: 'Vasker såret godt først.', s: 0, fb: 'Ved kraftig blødning stopper du blødningen først.' },
            { t: 'Ber ham vente til blødningen stopper av seg selv.', s: 0, fb: 'Stort blodtap kan bli livsfarlig.' }] },
          { type: 'valg', kort: 'Varsle', sporsmal: 'Blødningen er vanskelig å stoppe, og han blir blek og kald. Hva nå?', omrade: 'varsling', alternativer: [
            { t: 'Ringer 113, holder trykket, legger ham ned og holder ham varm.', s: 3, fb: 'Riktig. Blek og kald kan være tegn på sjokk.' },
            { t: 'Kjører ham selv til legevakta i bil.', s: 1, fb: 'Ved tegn på sjokk skal du ringe 113.' },
            { t: 'Gir ham kaffe.', s: 0, fb: 'Ikke gi drikke ved fare for sjokk.' }] }
        ]
      },
      {
        tittel: 'Vogntog i tunnelen', etikett: 'Brann',
        funn: 'Det kommer røyk fra hjulene på en tilhenger foran deg i en tunnel.',
        steg: [
          { type: 'valg', kort: 'Handling', sporsmal: 'Hva gjør du?', omrade: 'sikring', alternativer: [
            { t: 'Stopper med god avstand, slår på nødblink, ringer 110 fra nødtelefonen eller mobilen og går til nærmeste nødutgang mot frisk luft.', s: 3, fb: 'Riktig. Røyk i tunnel er livsfarlig – kom deg ut.' },
            { t: 'Kjører forbi så fort du kan.', s: 0, fb: 'Du kan bli fanget i røyken.' },
            { t: 'Blir sittende i bilen og venter.', s: 0, fb: 'Røyken kan fylle tunnelen raskt.' }] },
          { type: 'valg', kort: 'Slukke?', sporsmal: 'Brannen er liten og helt i starten. Hva er riktig?', omrade: 'sikring', alternativer: [
            { t: 'Bruke slukkeapparat bare hvis det er trygt, med ryggen mot rømningsveien – ellers evakuere.', s: 3, fb: 'Riktig. Liv går foran materiell.' },
            { t: 'Alltid prøve å slukke uansett.', s: 0, fb: 'Ikke hvis det setter deg i fare.' },
            { t: 'Åpne døra til tilhengeren for å se.', s: 0, fb: 'Oksygen kan få brannen til å blusse opp.' }] }
        ]
      }
    ]
  };
  /* Lenke videre til kapitlets spillside */
  [['disponenten', 'kap2', 2], ['pakkeriet', 'kap4', 4], ['lofteoperasjonen', 'kap6', 6], ['verkstedet', 'kap7', 7], ['forstehjelp', 'kap8', 8]].forEach(([id, k, n]) => {
    S[id].videre = { tekst: `Vil du øve mer? Kapittel ${n} har også kjappe spill som vendespill, lynrunde og sorteringsbånd.`, url: `/spill/kjapt/?k=${k}`, knapp: `Til spillene i kapittel ${n} →` };
  });
})();
