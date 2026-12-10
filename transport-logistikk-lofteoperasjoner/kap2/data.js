/* =====================================================================
   KAPITTELDATA – Kap 2 Planlegging av oppdrag
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Transport, logistikk og løfteoperasjoner (Vg2),
   NDLA-emnet «Planlegging av oppdrag» (lenket til, ikke kopiert) og Statens vegvesen
   (kjøre- og hviletid, sjekket desember 2026). Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift).
   Presiseringer i forhold til læreboka:
   - Normal ukehvil (45 timer eller mer) skal ikke tas i kjøretøyet (mobilitetspakken). Redusert
     døgnhvil (9 t) kan tas høyst tre ganger mellom to ukehviler.
   - Kjøre- og hviletidsreglene gjelder kjøretøy over 3500 kg og kjøretøy med mer enn ni sitteplasser
     medregnet føreren (Statens vegvesen).
   - Regneeksemplene er våre egne.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
const NDLA_E = 'https://ndla.no/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/planlegging-av-oppdrag/a464941bd0';
const N = {
  regelverk: ['Regelverket rundt kjøre- og hviletid', NDLA_R + 'regelverket-rundt-kjore--og-hviletid/9ddc0e1274', 'Fagstoff'],
  krav:      ['Krav til kjøre- og hviletid', NDLA_R + 'krav-til-kjore--og-hviletid/e8c03a00ad', 'Fagstoff'],
  khTest:    ['Test deg selv i grunnleggende regler for kjøre- og hviletid', NDLA_R + 'test-deg-selv-i-grunnleggende-regler-for-kjore--og-hviletid/ba11430cb0', 'Oppgave'],
  dag:       ['En dag på veien med varer', NDLA_R + 'en-dag-pa-veien-med-varer/7bfbc10ae8', 'Film'],
  fartsHv:   ['Hvordan fungerer en fartsskriver?', NDLA_R + 'hvordan-fungerer-en-fartsskriver/b7f078bc14', 'Film'],
  nedlast:   ['Nedlasting av data fra fartsskriver', NDLA_R + 'nedlasting-av-data-fra-fartsskriver/86a6f85daf', 'Film'],
  khKunne:   ['Hva må du som yrkessjåfør kunne om kjøre- og hviletid?', NDLA_R + 'hva-ma-du-som-yrkessjafor-kunne-om-kjore--og-hviletid/896c6d34ba', 'Oppgave'],
  fraktbrev: ['Innenlandsfraktbrev', NDLA_R + 'innenlandsfraktbrev/96ea7d387c', 'Fagstoff'],
  merFrakt:  ['Mer om innenlandsfraktbrevet', NDLA_R + 'mer-om-innenlandsfraktbrevet/2d510eec07', 'Fagstoff'],
  spesial:   ['Dokumenter ved spesialtransport', NDLA_R + 'dokumenter-ved-spesialtransport/831fc9b7a1', 'Fagstoff'],
  adrDok:    ['ADR-dokumenter ved vegtransport', NDLA_R + 'adr-dokumenter-ved-vegtransport/425315357f', 'Fagstoff'],
  atp:       ['ATP-godkjenningsbevis', NDLA_R + 'atp-godkjenningsbevis/ab4a0bdc15', 'Fagstoff'],
  fraktDok:  ['Fraktdokumentasjon', NDLA_R + 'fraktdokumentasjon/cc0d65d12d', 'Fagstoff'],
  skrivFrakt:['Skriv fraktbrev og lag reiserute', NDLA_R + 'skriv-fraktbrev-og-lag-reiserute/1d8f26587d', 'Oppgave'],
  fraktTest: ['Fraktdokumentasjon: Hva har du lært?', NDLA_R + 'fraktdokumentasjon-hva-har-du-lart/193d439ec1', 'Oppgave'],
  svvKH:     ['Statens vegvesen: Kjøre- og hviletid', 'https://www.vegvesen.no/kjoretoy/yrkestransport/kjore-og-hviletid/regelverk/', 'Kilde'],
  svvVeg:    ['Statens vegvesen: Veglister', 'https://www.vegvesen.no/kjoretoy/yrkestransport/veglister/', 'Kilde']
};

/* ---------- Koblinger til andre sider ---------- */
const KAP7 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Mer om fartsskriveren:</b> Hvordan fartsskriveren og sjåførkortet virker som digitalt arbeidsutstyr, lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap7/">kapittel 7 Arbeidsutstyr →</a></div>`;
const NOR = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Norsk.</b> En god avviksmelding er kort, tydelig og saklig. Øv på å skrive en i <a href="/fellesfag/norsk/kommunikasjon/">Norsk → Kommunikasjon i yrket →</a></div>`;
const TRUCK = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Løfteoppdrag:</b> Løfteoppdrag krever dokumentert opplæring. Se <a href="/truck/">truckopplæringen</a> og <a href="/transport-logistikk-lofteoperasjoner/kap6/">kapittel 6 Laste- og løfteoperasjoner</a>.</div>`;

/* ---------- Forklaringstegning – egen SVG ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8' };
const blokk = (x, w, fill, stroke, t1, t2) => `<rect x="${x}" y="70" width="${w}" height="56" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="94" text-anchor="middle" font-size="12.5" font-weight="800" fill="${F.ink}">${t1}</text><text x="${x + w / 2}" y="113" text-anchor="middle" font-size="11.5" fill="${F.ink}">${t2}</text>`;
const FIGUR = {
  t3: { tekst: 'En lang dag innenfor reglene: 4,5 timer kjøring, 45 minutter pause, 4,5 timer kjøring. Da er de 9 timene brukt. To ganger i uka kan du kjøre én time til etter en ny pause. Etterpå: døgnhvil.',
    svg: `<svg viewBox="0 0 600 190" ${S} role="img" aria-label="Tidslinje: 4,5 timer kjøring, 45 minutters pause, 4,5 timer kjøring, og deretter døgnhvil på minst 11 timer"><rect width="600" height="190" fill="#fff"/>
      <text x="300" y="32" text-anchor="middle" font-size="15" font-weight="800" fill="${F.ink}">Én kjøredag (EØS-reglene)</text>
      ${blokk(20, 190, F.blaL, F.bla, 'Kjøring', '4,5 timer')}
      ${blokk(214, 52, F.gulL, F.gul, 'Pause', '45 min')}
      ${blokk(270, 190, F.blaL, F.bla, 'Kjøring', '4,5 timer')}
      ${blokk(464, 116, F.gronnL, F.gronn, 'Døgnhvil', 'minst 11 t')}
      <text x="240" y="150" text-anchor="middle" font-size="12" fill="${F.gra}">Pausen kan deles: først 15 min, så 30 min</text>
      <text x="300" y="174" text-anchor="middle" font-size="12" fill="${F.gra}">Maks 9 t kjøring per dag (10 t to ganger i uka) · 56 t per uke · 90 t på to uker</text></svg>` }
};

TLL.registrer({
  id: 'kap2',
  fag: 'Transport, logistikk og løfteoperasjoner',
  nr: 2,
  tittel: 'Planlegging av oppdrag',
  kortTittel: 'Planlegging av oppdrag',
  oppsett: 'fokus',
  ingress: 'Hvordan du planlegger, gjennomfører og dokumenterer et oppdrag etter regelverket. Du lærer om ulike typer oppdrag, vekt og veg, kjøre- og hviletid, fartsskriver og arbeidstid, regler for person- og godstransport og hva du skal levere når oppdraget er ferdig.',
  kompetansemal: { kode: 'TOL02-01 · KV427', tekst: 'planlegge, gjennomføre og dokumentere logistikk-, transport- og løfteoppdrag etter gjeldende regelverk' },
  visKapittelkilder: true,
  filmLenker: [
    { type: 'Fagfilm · NDLA', tittel: 'En dag på veien med varer', url: N.dag[1] },
    { type: 'Fagfilm · NDLA', tittel: 'Hvordan fungerer en fartsskriver?', url: N.fartsHv[1] }
  ],
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Øvelsesbanken (t7) vises automatisk. */
  fastePoster: { spill: '/spill/kjapt/?k=kap2',},
  exitTicket: [
    'Hvor lenge kan du kjøre før du må ta pause, og hvor lang skal pausen være?',
    'Nevn tre ting du skal levere eller gjøre når et godsoppdrag er ferdig.',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    // KUN egenprodusert materiell her (f.eks. egne lysark). IKKE last opp forlagets presentasjon eller PDF-er.
    presentasjon: 'https://gamma.app/docs/Kapittel-2-Planlegging-av-oppdrag-0qe4kkhh9cv3uzp',
    laerebok: 'Læreboka, kapittel 2 (s. 39–72)',
    arbeidsbok: 'Arbeidsboka, kapittel 2',
    ndlaEmne: NDLA_E,
    ndlaEmneNavn: 'Emnet «Planlegging av oppdrag» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Ulike oppdrag og regelverk',
    kort: 'Logistikk-, transport- og løfteoppdrag, hvilke regler som gjelder hvor – og hva som skiller partigods fra samlastgods.',
    bok: 'Læreboka 2.1–2.3 (s. 40–45)',
    mal: ['skille mellom logistikk-, transport- og løfteoppdrag','forklare hvilket regelverk som gjelder på lukket område og på offentlig veg','forklare forskjellen på partigods og samlastgods'],
    punkter: [
      'Et <b>logistikkoppdrag</b> foregår på lager eller terminal: varemottak, innlagring, plukk og sortering. Mye er faste rutiner som er planlagt av andre.',
      'Et <b>transportoppdrag</b> er kjøring med buss eller godsbil, i Norge eller til utlandet. Her må du selv planlegge mer.',
      'Et <b>løfteoppdrag</b> er bruk av truck, kran eller annet løfteutstyr. Det krever dokumentert opplæring.',
      'På et <b>lukket område</b> (inngjerdet lager eller terminal) gjelder bedriftens <b>internkontroll for HMS</b>. På <b>offentlig veg</b> gjelder vegtrafikkloven og – for farlig gods – <b>ADR</b>.',
      'Farlig gods har egne regler for hver transportform: <b>ADR</b> (veg), <b>RID</b> (bane), <b>IMDG</b> (sjø) og egne regler for luft.',
      '<b>Partigods</b> går direkte fra avsender til mottaker uten terminal. <b>Samlastgods</b> er mindre sendinger som går via en terminal.',
      'Før et transportoppdrag må du tenke på: <b>kjøretøyet</b>, <b>vekt og veg</b>, <b>kjøre- og hviletid</b>, <b>godset</b> (temperatur, farlig gods, toll) og <b>hva som kan gå galt</b>.'
    ],
    ekstra: TRUCK,
    ndla: [N.dag, N.fraktDok],
    arbeidsbok: 'Flervalgsoppgavene i kapittel 2',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Erfaring er gull', tekst:['En erfaren sjåfør forteller om gangen ferja var innstilt og hun måtte finne en ny rute med 20 tonn fisk.','Du kan ikke planlegge for alt. Men du kan lære av dem som har opplevd det.','De beste lærlingene stiller spørsmål – og lytter til svarene.'], sporsmal:['Hvem kan du lære av i praksis?','Hvilket spørsmål vil du stille en erfaren sjåfør?'], handling:'Spør en erfaren sjåfør eller lagerarbeider om én uforutsett hendelse og hvordan de løste den.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: oppdrag', kort:[
        ['Logistikkoppdrag','Arbeid på lager eller terminal: mottak, lagring, plukk og sortering.'],
        ['Transportoppdrag','Kjøring av personer eller gods.'],
        ['Løfteoppdrag','Bruk av truck, kran eller annet løfteutstyr.'],
        ['Internkontroll','Bedriftens system for å følge HMS-regelverket.'],
        ['ADR','Regler for transport av farlig gods på veg.'],
        ['Partigods','Gods som går direkte fra avsender til mottaker uten terminal.'],
        ['Samlastgods','Mindre sendinger som går via en terminal.'],
        ['Oppdragsgiver','Den som bestiller oppdraget.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Oppdrag og regler', sp:[
        { q:'Hva er et logistikkoppdrag?', a:['Arbeid på lager eller terminal','Kjøring med buss','Bruk av kran','Salg i butikk'], r:0, f:'Mottak, lagring, plukk og sortering.' },
        { q:'Hva er partigods?', a:['Gods som går direkte fra avsender til mottaker uten terminal','Små pakker via terminal','Gods til en fest','Farlig gods'], r:0, f:'Samlastgods går via terminal.' },
        { q:'Hvilke regler gjelder for farlig gods på veg?', a:['ADR','RID','IMDG','EØS'], r:0, f:'RID er bane, IMDG er sjø.' },
        { q:'Hva gjelder på et inngjerdet lagerområde?', a:['Bedriftens internkontroll for HMS','Bare vegtrafikkloven','Ingen regler','Bare reglene for fly'], r:0, f:'Lukket område er ikke offentlig veg.' },
        { q:'Hva krever et løfteoppdrag?', a:['Dokumentert opplæring på utstyret','Bare førerkort for bil','Ingenting','Tillatelse fra kunden'], r:0, f:'Truck og kran krever opplæring.' },
        { q:'Hvilken av disse må du tenke på før et transportoppdrag?', a:['Kjøre- og hviletid','Hva du skal ha på deg i helgen','Fotballresultater','Ingenting'], r:0, f:'I tillegg kjøretøy, vekt, veg og gods.' }
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Hva slags oppdrag?', instr:'Sorter oppdragene.', kat:['Logistikk','Transport','Løft'], items:[
        ['Plukke 40 ordrer til butikker',0,'Arbeid på lager.'],
        ['Sortere innkommende gods på terminalen',0,'Terminalarbeid.'],
        ['Kjøre fersk fisk fra Egersund til Danmark',1,'Godstransport.'],
        ['Kjøre skolebuss om morgenen',1,'Persontransport.'],
        ['Løfte en båt på land med lastebilkran',2,'Løfteoppdrag.'],
        ['Sette paller i øverste reolhylle med skyvemasttruck',2,'Løfteoppdrag.']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Planlegg oppdraget', sp:[
        { q:'Ryfylke Nærfrakt skal kjøre fersk fisk til Frankrike. Hva må sjåføren tenke ekstra på?', a:['Temperatur, toll og kjøre- og hviletid','Bare drivstoff','Bare radioen','Ingenting'], r:0, f:'Fersk fisk krever kjølekjede, og grensepassering krever tolldokumenter.' },
        { q:'En pakke skal fra en nettbutikk i Oslo til en kunde i Sauda. Hva er det mest sannsynlig?', a:['Samlastgods via terminal','Partigods direkte','Løfteoppdrag','Logistikkoppdrag i Sauda'], r:0, f:'Små sendinger samles på terminal.' },
        { q:'En tankbil kjører fra et inngjerdet anlegg ut på E39. Hva endrer seg?', a:['Nå gjelder vegtrafikkloven og ADR, ikke bare bedriftens internkontroll','Ingenting','Bare fartsgrensen','Sjåføren trenger ikke førerkort'], r:0, f:'Offentlig veg har egne regler.' },
        { q:'Hvorfor er det mindre planlegging for en lagerarbeider enn for en langtransportsjåfør?', a:['Lagerarbeid er faste rutiner som andre har planlagt','Fordi lagerarbeid er lett','Fordi sjåføren er sjef','Det er ikke slik'], r:0, f:'Sjåføren møter nye veger, vær og regler.' },
        { q:'Hva bør du tenke gjennom selv om du ikke kan planlegge for uforutsette hendelser?', a:['Hva du vil gjøre hvis vegen stenges, bilen får feil eller noen blir skadd','Ingenting','Bare hva du skal spise','Hvem som skal få skylda'], r:0, f:'En plan B gjør deg trygg.' },
        { q:'Hvilken regel gjelder for farlig gods på tog?', a:['RID','ADR','IMDG','AETR'], r:0, f:'RID = jernbane.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder planleggingen', sp:[
        { q:'Hvorfor må en sjåfør med farlig gods kunne både ADR og bedriftens HMS-regler?', a:['Oppdraget går både på offentlig veg og på lukkede områder hos kunden eller bedriften','Fordi det er morsomt','Det trenger hun ikke','Fordi ADR gjelder overalt'], r:0, f:'Ulike regler gjelder på ulike steder.' },
        { q:'Hva er en fordel med samlastgods for kunden?', a:['Små sendinger blir rimeligere fordi de deler bil med andre','Det går alltid raskest','Det er alltid billigst for store sendinger','Ingen fordel'], r:0, f:'Men det tar ofte litt lengre tid.' },
        { q:'Hvorfor er god planlegging også et sikkerhetstiltak?', a:['Den hindrer tidspress, overlast og farlige improvisasjoner','Den gjør jobben tregere','Den er bare papirarbeid','Den har ingenting med sikkerhet å gjøre'], r:0, f:'De fleste ulykker har en planleggingsfeil bak seg.' },
        { q:'En kunde vil ha fisken levert i Paris på en tid som bare går hvis sjåføren bryter hviletidsreglene. Hva er riktig?', a:['Si nei til tiden og foreslå en tid som er lovlig – eller to sjåfører','Kjøre likevel','Jukse med fartsskriveren','Ikke si noe'], r:0, f:'Oppdragsgiver har også ansvar for at reglene følges.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Hva må planlegges?', q:'Velg ett oppdrag: skolebuss, distribusjon av dagligvarer eller fisk til Europa. Lag en liste over alt som må planlegges.', punkter:[
        'Hvilket kjøretøy og hvilken sjåfør trengs?',
        'Hvilke regler gjelder?',
        'Hva krever godset eller passasjerene?',
        'Hva kan gå galt, og hva gjør du da?',
        'Hva skal dokumenteres?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Kjøretøy, vekt og veg',
    kort: 'Førerens ansvar for kjøretøyet, nyttelast og aksellast, bruksklasser og veglister – og når du trenger dispensasjon.',
    bok: 'Læreboka 2.3 og 2.8 (s. 45–48 og 62–63)',
    mal: ['forklare førerens ansvar for at kjøretøyet er i forsvarlig stand og forsvarlig lastet','regne ut nyttelast og vurdere om en last er lovlig','bruke veglister og bruksklasser for å planlegge en rute'],
    punkter: [
      '<b>Vegtrafikkloven § 23:</b> Føreren skal før og under kjøring passe på at kjøretøyet er i <b>forsvarlig stand</b> og <b>forsvarlig lastet</b>. Eieren skal sørge for at et kjøretøy som ikke er i orden, ikke blir brukt.',
      'I <b>vognkortet</b> finner du tillatt totalvekt, tillatt aksellast og antall passasjerplasser.',
      '<b>Nyttelast = tillatt totalvekt − kjøretøyets egenvekt.</b> Passasjerer og bagasje teller også.',
      'Vegene har en <b>bruksklasse</b> (Bk). Bk 10 betyr at største tillatte aksellast er 10 tonn. Eldre kommunale veger kan være Bk 8 eller Bk 6. Veglista oppgir også største tillatte totalvekt og vogntoglengde.',
      'Statens vegvesen gir ut <b>veglister</b> for riksveger og for hvert fylke, for normaltransport, tømmertransport, modulvogntog og spesialtransport.',
      '<b>Spesialtransport</b> er transport som er bredere, lengre, høyere eller tyngre enn tillatt. Da må du søke <b>dispensasjon</b>.',
      'Godset lastes i <b>omvendt leveringsrekkefølge</b>: det som skal leveres sist, lastes først. Pass på at etikettene synes.'
    ],
    ndla: [N.spesial, N.skrivFrakt, N.svvVeg],
    arbeidsbok: 'Oppgavene om nyttelast, aksellast og veglister i kapittel 2',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Bare litt over', tekst:['«Det er bare 500 kilo over. Ingen merker det.»','Men bremsene, dekkene og brua under deg merker det.','En proff sjåfør kjenner vekten av lasten – og står for den.'], sporsmal:['Hvorfor er det fristende å laste litt for mye?','Hvem tar ansvaret hvis noe går galt?'], handling:'Finn vognkortet til en bil (for eksempel familiebilen) og les av tillatt totalvekt og egenvekt.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: vekt og veg', kort:[
        ['Vognkort','Dokument med de tekniske opplysningene om kjøretøyet.'],
        ['Egenvekt','Vekten av kjøretøyet uten last.'],
        ['Tillatt totalvekt','Hvor mye kjøretøyet med last kan veie.'],
        ['Nyttelast','Tillatt totalvekt minus egenvekt.'],
        ['Aksellast','Hvor mye av vekten som hviler på én aksel.'],
        ['Boggi','To aksler tett sammen som deler vekten.'],
        ['Bruksklasse (Bk)','Hva en veg tåler. Bk 10 = 10 tonn aksellast.'],
        ['Vegliste','Oversikt over bruksklasse og tillatt lengde for vegene.'],
        ['Dispensasjon','Særskilt tillatelse til å kjøre utenfor de vanlige grensene.'],
        ['Omvendt leveringsrekkefølge','Det som skal leveres sist, lastes først.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Vekt og veg', sp:[
        { q:'Hvordan regner du ut nyttelast?', a:['Tillatt totalvekt minus egenvekt','Egenvekt pluss last','Aksellast ganger to','Totalvekt delt på to'], r:0, f:'Det er det du lovlig kan laste.' },
        { q:'Hvor finner du tillatt totalvekt for kjøretøyet?', a:['I vognkortet','På fartsskriveren','I veglista','På dekket'], r:0, f:'Vognkortet har kjøretøyets data.' },
        { q:'Hva betyr Bk 10?', a:['Største tillatte aksellast er 10 tonn','Fartsgrensen er 10 km/t','Vegen er 10 meter bred','Totalvekten er 10 tonn'], r:0, f:'Bruksklasse viser hva vegen tåler.' },
        { q:'Hva er spesialtransport?', a:['Transport som er større eller tyngre enn det som er tillatt','Transport av spesielle kunder','Transport med buss','Ekspresspakker'], r:0, f:'Det krever dispensasjon.' },
        { q:'I hvilken rekkefølge lastes distribusjonsgods?', a:['Det som skal leveres sist, lastes først','Det som skal leveres først, lastes først','Tilfeldig','Tyngst først alltid'], r:0, f:'Da ligger det du trenger først, ytterst.' },
        { q:'Hvem har ansvaret for at kjøretøyet er forsvarlig lastet under kjøring?', a:['Føreren','Kunden','Lagerarbeideren alene','Politiet'], r:0, f:'Vegtrafikkloven § 23.' }
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Regn og vurder', sp:[
        { q:'En lastebil har tillatt totalvekt 26 000 kg og egenvekt 11 500 kg. Hva er nyttelasten?', a:['14 500 kg','37 500 kg','11 500 kg','26 000 kg'], r:0, f:'26 000 − 11 500 = 14 500 kg.' },
        { q:'En buss har nyttelast 3000 kg. 35 passasjerer veier i snitt 75 kg og har 15 kg bagasje hver. Er det innenfor?', a:['Nei, de veier 3150 kg til sammen','Ja, de veier 2625 kg','Ja, bagasjen teller ikke','Det kan ikke regnes ut'], r:0, f:'35 × (75 + 15) = 3150 kg. Det er 150 kg for mye.' },
        { q:'Ruta di går over en kommunal veg merket Bk 8. Bilen din har 9,5 tonn på bakakselen. Hva gjør du?', a:['Finner en annen rute eller fordeler lasten så aksellasten blir lovlig','Kjører fort over','Kjører om natta','Ingenting'], r:0, f:'Bk 8 tillater høyst 8 tonn aksellast.' },
        { q:'Du har 12 leveranser. Kunde nr. 12 skal ha varene sist. Hvor legger du dem?', a:['Innerst i lasterommet','Ytterst ved døra','Oppå alt','Det spiller ingen rolle'], r:0, f:'Det som leveres sist, lastes først.' },
        { q:'Du skal frakte et maskinhus som er 3,5 meter bredt. Hva må du gjøre?', a:['Søke dispensasjon for spesialtransport og sjekke veglista','Kjøre forsiktig','Ta av speilene','Ingenting'], r:0, f:'Bredere enn tillatt krever dispensasjon.' },
        { q:'Hvorfor kan to like tunge laster gi ulik aksellast?', a:['Det avhenger av hvor på lasteplanet lasten står','Det kan de ikke','Fordi vekten endrer seg underveis','Fordi aksellast er det samme som totalvekt'], r:0, f:'Plassering avgjør fordelingen mellom akslene.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder lasten', sp:[
        { q:'Hvorfor kan for høy aksellast være farlig selv om totalvekten er lovlig?', a:['Bremser, dekk og veg blir overbelastet på den akselen, og styringen kan bli dårligere','Det er aldri farlig','Fordi bilen blir for lett','Fordi fartsskriveren stopper'], r:0, f:'Vekten må også være riktig fordelt.' },
        { q:'Hva er en god løsning når en buss med to aksler blir for tung for en tur?', a:['Bytte til en buss med boggi eller flere aksler','Ta med mer bagasje','Kjøre fortere','La passasjerene stå'], r:0, f:'Flere aksler fordeler vekten.' },
        { q:'Hvorfor gir Statens vegvesen ut egne veglister for tømmer og modulvogntog?', a:['Disse transportene er tunge eller lange og tåles bare på enkelte veger','For å lage mer papir','Fordi de er hemmelige','De gjør ikke det'], r:0, f:'Vegene er bygget for ulike belastninger.' },
        { q:'En lagerarbeider har lastet bilen i feil rekkefølge. Hva er den beste reaksjonen fra sjåføren?', a:['Laste om nå og gi en vennlig beskjed, så det blir riktig neste gang','Kjøre og grave i lasten ved hver kunde','Klage til sjefen uten å si noe til kollegaen','Ingenting'], r:0, f:'Det sparer tid og hindrer skader underveis.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Planlegg en rute', q:'Planlegg en rute for et vogntog fra Forus til et sted i Ryfylke. Bruk veglistene eller et kart.', punkter:[
        'Hvilke veger kjører du på?',
        'Hvilken bruksklasse har vegene?',
        'Er det bruer, tunneler eller ferjer som begrenser vekt, høyde eller lengde?',
        'Hva er en alternativ rute hvis vegen stenges?',
        'Hvor kan du ta pause?'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Kjøre- og hviletid',
    figur: FIGUR.t3,
    kort: 'EØS-reglene for pauser, daglig og ukentlig kjøretid, døgnhvil og ukehvil – og når AETR gjelder.',
    bok: 'Læreboka 2.4 og 2.6 (s. 48–54 og 59)',
    mal: ['forklare reglene for pause, daglig kjøretid og døgnhvil','forklare reglene for ukentlig kjøretid og ukehvil','planlegge en tur innenfor kjøre- og hviletidsreglene'],
    punkter: [
      'Reglene gjelder for kjøretøy over <b>3500 kg</b> og kjøretøy med <b>mer enn ni sitteplasser</b> medregnet føreren.',
      '<b>Pause:</b> Etter høyst <b>4,5 timer</b> kjøring skal du ha <b>45 minutters</b> pause. Pausen kan deles i <b>15 + 30 minutter</b> (i den rekkefølgen). Pausen er hvile, ikke annet arbeid.',
      '<b>Daglig kjøretid:</b> høyst <b>9 timer</b>, men <b>10 timer to ganger i uka</b>.',
      '<b>Ukentlig kjøretid:</b> høyst <b>56 timer</b>, og høyst <b>90 timer på to uker</b> på rad.',
      '<b>Døgnhvil:</b> minst <b>11 timer</b>, eller delt i <b>3 + 9 timer</b>. Den kan reduseres til <b>9 timer</b> høyst tre ganger mellom to ukehviler. Døgnhvil kan tas i bilen hvis den står stille og har køye.',
      '<b>Ukehvil:</b> minst <b>45 timer</b> senest etter seks døgn. Annenhver uke kan den reduseres til 24 timer, men det må tas igjen innen utgangen av tredje uke. En normal ukehvil skal <b>ikke tas i bilen</b>.',
      '<b>To sjåfører:</b> minst 9 timers døgnhvil innenfor 30 timer. <b>Ferjeregelen:</b> Døgnhvilen kan avbrytes høyst to ganger, til sammen én time, for å kjøre av eller på ferje eller tog.',
      '<b>EØS-reglene</b> gjelder i EØS og Sveits. Kjører du helt eller delvis utenfor (for eksempel til Storbritannia eller Tyrkia), gjelder <b>AETR</b> for hele turen.'
    ],
    ndla: [N.regelverk, N.krav, N.khTest, N.khKunne, N.svvKH],
    arbeidsbok: 'Oppgavene om kjøre- og hviletid i kapittel 2',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Trøtt er farlig', tekst:['Å kjøre trøtt kan være like farlig som å kjøre med alkohol i blodet.','Reglene for kjøre- og hviletid er ikke laget for å plage sjåfører. De er laget for at du og de du møter, skal komme hjem.','En god sjåfør planlegger hvilen like nøye som kjøringen.'], sporsmal:['Hvordan merker du at du er trøtt?','Hva gjør du hvis du blir trøtt før pausen er planlagt?'], handling:'Tegn en tidslinje for en lang kjøredag med pauser og hvile etter reglene.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: kjøre- og hviletid', kort:[
        ['Kjøretid','Tiden du sitter bak rattet og kjører.'],
        ['Pause','Tid med hvile, ikke annet arbeid. 45 min etter 4,5 t.'],
        ['Daglig kjøretid','Høyst 9 timer, 10 timer to ganger i uka.'],
        ['Døgnhvil','Minst 11 timer, eller 3 + 9 timer.'],
        ['Redusert døgnhvil','9 timer, høyst tre ganger mellom to ukehviler.'],
        ['Ukehvil','Minst 45 timer etter høyst seks døgn.'],
        ['Redusert ukehvil','24–45 timer. Må tas igjen innen tre uker.'],
        ['Flerbemanning','To eller flere sjåfører i samme bil.'],
        ['AETR','Avtale om kjøre- og hviletid for turer utenfor EØS.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Reglene', sp:[
        { q:'Hvor lenge kan du kjøre før du må ta pause?', a:['4,5 timer','3 timer','6 timer','9 timer'], r:0, f:'Deretter 45 minutters pause.' },
        { q:'Hvor lang skal pausen være?', a:['45 minutter','15 minutter','30 minutter','2 timer'], r:0, f:'Den kan deles i 15 + 30 minutter.' },
        { q:'Hva er vanlig største daglige kjøretid?', a:['9 timer','8 timer','12 timer','15 timer'], r:0, f:'10 timer to ganger i uka.' },
        { q:'Hvor mange timer kan du kjøre på en uke?', a:['56 timer','40 timer','90 timer','70 timer'], r:0, f:'Og høyst 90 timer på to uker.' },
        { q:'Hvor lang skal en vanlig døgnhvil være?', a:['Minst 11 timer','Minst 6 timer','Minst 45 timer','Minst 24 timer'], r:0, f:'Eller 3 + 9 timer.' },
        { q:'Hvilke regler gjelder hvis turen går til Tyrkia?', a:['AETR for hele turen','EØS-reglene','Ingen regler','Tyrkiske regler bare'], r:0, f:'AETR gjelder ved kjøring utenfor EØS.' }
      ]},
      { type:'tf', id:'t3-tf', nivaa:2, tittel:'Sant eller usant', ps:[
        ['Du kan dele pausen i 30 minutter først og så 15 minutter.', false, 'Første del må være minst 15, og siste minst 30 minutter.'],
        ['Du kan bruke pausen til å laste av varer.', false, 'Pausen skal være hvile.'],
        ['Kjører du 56 timer én uke, kan du kjøre høyst 34 timer uka etter.', true, '56 + 34 = 90 timer på to uker.'],
        ['En normal ukehvil på 45 timer kan tas i førerhuset.', false, 'Normal ukehvil skal tas utenfor kjøretøyet.'],
        ['Døgnhvilen kan avbrytes for å kjøre av og på ferja.', true, 'Høyst to ganger, til sammen én time.'],
        ['Med to sjåfører skal det være minst 9 timers døgnhvil innenfor 30 timer.', true, 'Det gjelder ved flerbemanning.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Planlegg turen', sp:[
        { q:'Du starter kl. 06.00 og kjører uten stopp. Når må du senest ta pause?', a:['Kl. 10.30','Kl. 09.00','Kl. 12.00','Kl. 14.00'], r:0, f:'06.00 + 4,5 timer = 10.30.' },
        { q:'Du har kjørt 10 timer to dager denne uka. Hvor lenge kan du kjøre i morgen?', a:['Høyst 9 timer','10 timer','11 timer','Ubegrenset'], r:0, f:'10 timer er bare lov to ganger i uka.' },
        { q:'Du har tatt redusert døgnhvil (9 t) tre ganger siden forrige ukehvil. Hva gjelder for neste døgnhvil?', a:['Den må være minst 11 timer (eller 3 + 9)','Den kan være 9 timer igjen','Den kan være 6 timer','Du trenger ingen'], r:0, f:'Redusert døgnhvil er lov høyst tre ganger.' },
        { q:'Du tok bare 30 timers ukehvil denne uka. Hvor mye må du ta igjen?', a:['15 timer, innen utgangen av tredje uke','30 timer neste dag','Ingenting','45 timer'], r:0, f:'45 − 30 = 15 timer, sammen med en annen hvile på minst 9 timer.' },
        { q:'Du kjører 2 timer, tar 15 minutter pause og kjører 2,5 timer til. Hva må du gjøre nå?', a:['Ta minst 30 minutter pause','Kjøre videre','Ta 15 minutter pause','Ta døgnhvil'], r:0, f:'Delt pause: 15 + 30 minutter.' },
        { q:'Det er tett tåke, og du rekker ikke trygg rasteplass innenfor kjøretiden. Hva sier reglene?', a:['Du kan kjøre til nærmeste egnede stoppested hvis sikkerheten krever det, og skrive årsaken på en utskrift','Du må stoppe midt i vegen','Du kan kjøre så lenge du vil','Du må ringe politiet'], r:0, f:'Avviket må være nødvendig for sikkerheten og dokumenteres.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder reglene', sp:[
        { q:'Hvorfor er det regler for både daglig, ukentlig og to-ukers kjøretid?', a:['For å hindre at trøtthet bygger seg opp over flere dager','For å lage mer arbeid','Det er bare én regel','For å tjene penger på bøter'], r:0, f:'Trøtthet kan bygge seg opp over tid.' },
        { q:'Hvorfor skal ikke en normal ukehvil tas i førerhuset?', a:['Sjåføren trenger ordentlig hvile med seng og sanitære forhold','Fordi bilen må vaskes','Fordi det er kaldt','Det er ingen grunn'], r:0, f:'Det er en del av bedre arbeidsvilkår for sjåfører.' },
        { q:'Hvem har ansvar for at kjøre- og hviletidsreglene følges?', a:['Sjåføren, arbeidsgiveren og oppdragsgiveren','Bare sjåføren','Bare politiet','Ingen'], r:0, f:'Alle i kjeden har ansvar.' },
        { q:'En tur Stavanger–Oslo–Stavanger tar 18 timer kjøring. Hva er den beste løsningen?', a:['To sjåfører eller en overnatting med døgnhvil','Kjøre alt på én dag alene','Kjøre fortere','Ta korte pauser hver time'], r:0, f:'18 timer er langt mer enn én sjåfør kan kjøre på et døgn.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Fisk til Hirtshals', intro:'Du skal kjøre fersk fisk fra Egersund til Kristiansand og ta ferja til Hirtshals. Du starter kl. 05.00. Ferja går kl. 12.15, og kjøringen til Kristiansand tar 3,5 timer.', steg:[
        { q:'Hvordan legger du opp pausene før ferja?', valg:[
          { t:'Kjører i 3,5 timer, og bruker ventetiden før ferja til pause', ok:true, f:'Du er godt innenfor 4,5 timer, og ventetiden kan brukes som pause hvis du hviler.' },
          { t:'Hopper over pausen fordi du er tidlig ute', ok:false, f:'Pausen må tas senest etter 4,5 timer kjøring.' },
          { t:'Bruker pausen til å vaske bilen', ok:false, f:'Pausen skal være hvile.' }
        ]},
        { q:'På ferja har du køye. Kan du starte døgnhvilen der?', valg:[
          { t:'Ja, døgnhvil kan tas om bord når du har køye, og den kan avbrytes for å kjøre av og på', ok:true, f:'Ferjeregelen: høyst to avbrudd, til sammen én time.' },
          { t:'Nei, aldri', ok:false, f:'Ferjeregelen tillater det.' },
          { t:'Ja, og du kan kjøre så lenge du vil etterpå', ok:false, f:'Daglig kjøretid gjelder fortsatt.' }
        ]},
        { q:'Kunden i Danmark vil ha fisken kl. 16 samme dag, men det går bare hvis du bryter reglene. Hva gjør du?', valg:[
          { t:'Gir beskjed til disponenten og kunden om realistisk leveringstid', ok:true, f:'Oppdragsgiver har også ansvar for at reglene følges.' },
          { t:'Kjører uten pause', ok:false, f:'Ulovlig og farlig.' },
          { t:'Tar ut sjåførkortet', ok:false, f:'Det er juks med fartsskriveren.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Fartsskriver, sjåførkort og arbeidstid',
    kort: 'Hva du skal registrere, hva du gjør når kortet eller fartsskriveren svikter, aktivitetserklæring – og reglene om arbeidstid.',
    bok: 'Læreboka 2.5 og 2.7 (s. 54–62)',
    mal: ['registrere riktig aktivitet på fartsskriveren','vite hva du gjør når fartsskriveren eller sjåførkortet ikke virker','forklare forskjellen på kjøretid og arbeidstid'],
    punkter: [
      'Kjøretøy som omfattes av reglene, skal ha <b>digital fartsskriver</b>. Unntak: busser i rute der ruta er <b>høyst 50 km</b>. Da skal sjåføren ha med <b>arbeidsplanen</b> (skiftplanen).',
      'Hver sjåfør har sitt eget <b>sjåførkort</b>, utstedt av Statens vegvesen og gyldig i fem år.',
      'Du skal registrere <b>kjøretid</b>, <b>annet arbeid</b>, <b>tilgjengelighetstid</b> og <b>pause/hvile</b>, og hvilket <b>land</b> du starter og slutter i. Ved to sjåfører står kortet til den som kjører, i spor 1.',
      'Ved kontroll skal du kunne vise sjåførkortet og eventuelle utskrifter og notater.',
      '<b>Fartsskriveren virker ikke:</b> Skriv alle aktiviteter på et ark med navn, førerkortnummer og sjåførkortnummer, og signer.',
      '<b>Kortet virker ikke, er tapt eller stjålet:</b> Ta utskrift fra fartsskriveren ved start og slutt, skriv på navn og nummer og signer. Meld tap til Statens vegvesen.',
      '<b>Aktivitetserklæring</b> fra arbeidsgiveren dokumenterer perioder du ikke har kjørt, for eksempel ferie eller sykdom.',
      '<b>Arbeidstid</b> er mer enn kjøretid: lasting, lossing, rengjøring, vedlikehold, hjelp til passasjerer og papirarbeid er også arbeid. Egne regler for arbeidstid gjelder i tillegg til kjøre- og hviletid.'
    ],
    ekstra: KAP7,
    ndla: [N.fartsHv, N.nedlast, N.khKunne],
    arbeidsbok: 'Oppgavene om fartsskriver og arbeidstid i kapittel 2',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Ærlig registrering', tekst:['Fartsskriveren ser bare det du registrerer.','Det er lett å trykke «pause» mens du egentlig laster varer. Men da jobber du gratis – og hviler ikke.','Ærlig registrering beskytter både helsen og lønna di.'], sporsmal:['Hvorfor kan noen bli fristet til å registrere feil?','Hva taper sjåføren på det?'], handling:'Finn de fire aktivitetssymbolene på en fartsskriver (kjøring, annet arbeid, tilgjengelighet, hvile).' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: fartsskriver og arbeidstid', kort:[
        ['Digital fartsskriver','Registrerer kjøretid, fart og aktivitet elektronisk.'],
        ['Sjåførkort','Personlig kort til fartsskriveren, gyldig i fem år.'],
        ['Annet arbeid','Arbeid som ikke er kjøring, for eksempel lasting.'],
        ['Tilgjengelighetstid','Tid der du må være klar, men ikke jobber, for eksempel som andresjåfør.'],
        ['Utskrift','Papirutskrift fra fartsskriveren.'],
        ['Aktivitetserklæring','Skjema som dokumenterer ferie, sykdom eller annen kjøring.'],
        ['Arbeidsplan','Skiftplan som bussjåfører på korte ruter har med i stedet for fartsskriver.'],
        ['Arbeidstid','All tid du står til disposisjon for arbeidsgiveren.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Fartsskriver', sp:[
        { q:'Hvor lenge er et sjåførkort gyldig?', a:['Fem år','Ett år','Ti år','Hele livet'], r:0, f:'Du må fornye det.' },
        { q:'Hvilke busser kan være unntatt fra fartsskriver?', a:['Busser i rute der ruta er høyst 50 km','Alle turbusser','Alle busser','Ingen'], r:0, f:'Da har sjåføren med arbeidsplanen.' },
        { q:'Hva gjør du hvis fartsskriveren ikke virker?', a:['Skriver aktivitetene på et ark med navn og kortnummer og signerer','Kjører uten å skrive noe','Låner en annens kort','Ringer kunden'], r:0, f:'Du må fortsatt dokumentere tiden.' },
        { q:'Hva registrerer du når du laster av varer?', a:['Annet arbeid','Pause','Kjøring','Hvile'], r:0, f:'Lasting er arbeid.' },
        { q:'Hva er en aktivitetserklæring?', a:['Dokumentasjon på perioder du ikke har kjørt, for eksempel ferie','En søknad om ferie','En treningsplan','En fartsbot'], r:0, f:'Den fylles ut av arbeidsgiveren.' },
        { q:'Hvem skal ha kortet sitt i spor 1 når to sjåfører kjører sammen?', a:['Den som kjører','Den eldste','Den som eier bilen','Den som sover'], r:0, f:'Byttes ved førerbytte.' }
      ]},
      { type:'match', id:'t4-m1', nivaa:2, tittel:'Hva skal registreres?', instr:'Koble aktiviteten med riktig registrering.', par:[
        ['Kjører fra Forus til Sandnes','Kjøretid'],
        ['Laster paller på terminalen','Annet arbeid'],
        ['Sitter på passasjersetet mens kollegaen kjører','Tilgjengelighetstid'],
        ['Spiser lunsj og hviler','Pause/hvile'],
        ['Vasker bussen før uttak','Annet arbeid']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Fartsskriver i praksis', sp:[
        { q:'Sjåførkortet ditt blir stjålet i Tyskland. Hva gjør du?', a:['Melder tyveriet der, tar utskrifter fra fartsskriveren og skriver på navn og nummer – og søker om nytt kort hjemme','Kjører uten å dokumentere','Låner en kollegas kort','Kjører hjem uten å si noe'], r:0, f:'Du må kunne dokumentere tiden din.' },
        { q:'Du har vært syk i to uker og skal kjøre turbuss i dag. Hva må du ha med?', a:['Aktivitetserklæring fra arbeidsgiveren','Ingenting','Legeerklæring','Lønnsslippen'], r:0, f:'Den forklarer hvorfor det mangler registreringer.' },
        { q:'Du står 40 minutter og venter på å bli lastet, men kan ikke gå fra bilen. Hva er det?', a:['Det kan være tilgjengelighetstid eller annet arbeid, men ikke pause','Pause','Kjøretid','Fritid'], r:0, f:'En pause skal være fri hvile.' },
        { q:'Du kjører buss tre timer om morgenen og jobber i butikk fem timer om kvelden. Hva er arbeidstiden din?', a:['Åtte timer – tiden hos alle arbeidsgivere legges sammen','Tre timer','Fem timer','Arbeidstid telles ikke'], r:0, f:'Arbeidstid hos flere arbeidsgivere skal summeres.' },
        { q:'Hvorfor skal du registrere land ved start og slutt av arbeidsdagen?', a:['Det viser hvor du har arbeidet, og brukes ved kontroll','For å samle poeng','Det er ikke nødvendig','For å finne ferja'], r:0, f:'Det kreves ved digital fartsskriver.' },
        { q:'Fartsskriveren gir feilmelding midt på turen. Hva gjør du først?', a:['Tar utskrift hvis mulig og noterer aktivitetene for hånd fra da av','Slår av bilen og venter en uke','Kjører videre uten å gjøre noe','Ringer en venn'], r:0, f:'Dokumenter, og meld fra til arbeidsgiver så den blir reparert.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder kontrollen', sp:[
        { q:'Hvorfor ble analoge fartsskrivere byttet ut med digitale?', a:['De gamle var lette å manipulere, for eksempel ved å bytte skive','Fordi de var for billige','Fordi de var for nøyaktige','De ble ikke byttet'], r:0, f:'Digitale fartsskrivere og personlige kort gir bedre kontroll.' },
        { q:'Hvorfor finnes det regler om arbeidstid i tillegg til kjøre- og hviletid?', a:['Lasting, venting og annet arbeid sliter også, og lange arbeidsdager gir trøtte sjåfører','Det er unødvendig','For å gi mer lønn','Fordi kjøretid ikke teller'], r:0, f:'Arbeidstidsreglene ser på hele arbeidsdagen.' },
        { q:'En sjåfør registrerer lasting som «pause» for å få kjøre lenger. Hva er konsekvensen?', a:['Han hviler ikke, bryter reglene og kan få bot – og trafikksikkerheten svekkes','Ingenting','Han får mer fri','Han tjener mer'], r:0, f:'Juks rammer sjåføren selv.' },
        { q:'Hvordan kan en bedrift gjøre det lett for sjåførene å følge reglene?', a:['Realistiske ruter, god opplæring og jevnlig nedlasting og gjennomgang av data','Ved å presse på tider','Ved å ikke sjekke','Ved å betale per tur'], r:0, f:'Gode systemer gir gode valg.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:2, tittel:'Sjekkliste: når noe svikter', q:'Lag en sjekkliste du kan ha i førerhuset for hva du gjør når fartsskriveren eller sjåførkortet ikke virker.', punkter:[
        'Hva gjør du når fartsskriveren svikter?',
        'Hva gjør du når kortet er skadet?',
        'Hva gjør du når kortet er tapt eller stjålet?',
        'Hvem melder du fra til?',
        'Hva skal du ha med deg ved kontroll?'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Nasjonal person- og godstransport',
    kort: 'Rutetransport og turbilkjøring, pakkereiser og reisegaranti, vegfraktloven, temperaturkjeden og hva som kan samlastes.',
    bok: 'Læreboka 2.9 (s. 63–70)',
    mal: ['skille mellom transport i rute og utenom rute','forklare hva en pakkereise er og hvorfor arrangøren må ha reisegaranti','planlegge transport av matvarer med riktig temperatur'],
    punkter: [
      '<b>Yrkestransportloven</b> skiller mellom person- og godstransport, i rute og utenom rute, nasjonalt og internasjonalt.',
      '<b>Rutetransport:</b> faste ruter, åpne for alle, med faste stopp. Kontroll av vogna ved uttak, setebelte der det finnes, og sjekk etter hittegods.',
      '<b>Turbilkjøring:</b> Lengre turer må planlegges godt: veger, høyde- og vektgrenser, regler i andre land og tid til pauser.',
      'En <b>pakkereise</b> er minst to typer reisetjenester solgt samlet, for eksempel transport og hotell. Arrangøren må ha <b>reisegaranti</b>.',
      'Nasjonal godstransport på veg følger <b>vegfraktloven</b>. I tillegg gjelder egne regler for levende dyr, farlig gods, tømmer, spesialtransport og matvarer.',
      '<b>Temperaturkjeden</b> skal ikke brytes. Dypfryste varer skal holde <b>−18 °C eller kaldere</b> under lagring og transport.',
      'Frukt og grønt har ulike temperaturer, og noen arter avgir <b>etylen</b> som får andre til å modne for fort. Tomat og agurk bør derfor ikke lastes sammen, selv om temperaturen er nesten lik.'
    ],
    ndla: [N.fraktbrev, N.merFrakt, N.atp, N.adrDok],
    arbeidsbok: 'Oppgavene om nasjonale oppdrag i kapittel 2',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Kald hele veien', tekst:['En pall med iskrem står 20 minutter på rampa i sola mens du tar en telefon.','Kunden ser ingen forskjell. Men iskremen har tint og frosset igjen – og kan være ødelagt.','Kvalitet er det du gjør når ingen ser det.'], sporsmal:['Hvor i en transportkjede er det lettest å bryte temperaturkjeden?','Hvordan kan du hindre det?'], handling:'Se på temperaturen i kjøledisken neste gang du handler.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: nasjonale oppdrag', kort:[
        ['Rutetransport','Faste ruter for personer, åpne for alle.'],
        ['Turbilkjøring','Persontransport utenom rute, for eksempel turbuss.'],
        ['Pakkereise','Minst to reisetjenester solgt samlet.'],
        ['Reisegaranti','Sikrer de reisende hvis arrangøren går konkurs.'],
        ['Vegfraktloven','Loven for nasjonal godstransport på veg.'],
        ['Temperaturkjede','At varen holder riktig temperatur hele veien.'],
        ['Termotransport','Transport med regulert temperatur.'],
        ['Etylen','Gass som får frukt og grønt til å modne.'],
        ['Hittegods','Ting passasjerer har glemt.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Person- og godstransport', sp:[
        { q:'Hva er en pakkereise?', a:['Minst to typer reisetjenester solgt samlet, for eksempel buss og hotell','En pakke i posten','En reise med mye bagasje','En flytur'], r:0, f:'Arrangøren må ha reisegaranti.' },
        { q:'Hvilken temperatur skal dypfryste varer ha?', a:['−18 °C eller kaldere','0 °C','+4 °C','−5 °C'], r:0, f:'Under hele lagringen og transporten.' },
        { q:'Hvilken lov gjelder for nasjonal godstransport på veg?', a:['Vegfraktloven','Arbeidsmiljøloven','Opplæringsloven','Matloven'], r:0, f:'Den regulerer forholdet mellom avsender, fraktfører og mottaker.' },
        { q:'Hva er etylen?', a:['En gass som får frukt og grønt til å modne','En type drivstoff','En kjølevæske','En emballasje'], r:0, f:'Noen arter avgir mye etylen.' },
        { q:'Hva gjør du med hittegods på bussen?', a:['Leverer det etter selskapets rutiner','Tar det med hjem','Kaster det','Selger det'], r:0, f:'Gjenglemte ting skal leveres inn.' },
        { q:'Hva er rutetransport?', a:['Faste ruter for personer, åpne for alle','Turer for en lukket gruppe','Godstransport','Flytting'], r:0, f:'Med faste stoppesteder.' }
      ]},
      { type:'sort', id:'t5-s1', nivaa:2, tittel:'Kan lastes sammen?', instr:'Sorter: kan lastes sammen, eller bør holdes adskilt?', kat:['Kan lastes sammen','Hold adskilt'], items:[
        ['Fryst fisk og iskrem i fryserom',0,'Begge skal være dypfryst.'],
        ['Epler og pærer',0,'Begge avgir etylen og tåler det.'],
        ['Appelsiner og sitroner',0,'Sitrusfrukt har lik temperatur og lite etylen.'],
        ['Tomater og agurk',1,'Tomat avgir etylen, agurk tåler det dårlig.'],
        ['Epler og bananer',1,'Bananene modner for fort.'],
        ['Fryste varer og ferske grønnsaker',1,'Helt ulike temperaturer.']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Planlegg transporten', sp:[
        { q:'Et busselskap selger en tur med buss og to hotellnetter til Bergen. Hva må selskapet ha?', a:['Reisegaranti','Ingenting ekstra','ADR-bevis','Fiskerilisens'], r:0, f:'Det er en pakkereise.' },
        { q:'Kjølebilen viser −14 °C med dypfryst fisk. Hva gjør du?', a:['Stopper, sjekker aggregatet, melder avvik og følger bedriftens rutine','Kjører videre','Slår av aggregatet','Sier ingenting'], r:0, f:'Temperaturkjeden er brutt.' },
        { q:'Du skal kjøre en turbuss på en ukjent fjellveg. Hva sjekker du først?', a:['Høyde, vekt og lengdebegrensninger på vegen','Fargen på bussen','Hvilken radio passasjerene liker','Ingenting'], r:0, f:'Lave bruer og smale veger kan stoppe deg.' },
        { q:'En kunde vil ha bananer og epler i samme kjølerom på bilen. Hva foreslår du?', a:['Å holde dem adskilt fordi eplene får bananene til å modne for fort','At det er helt greit','Å fryse dem','Å kaste eplene'], r:0, f:'Etylen fra eplene påvirker bananene.' },
        { q:'Du kjører rutebuss og finner en mobiltelefon i et sete. Hva gjør du?', a:['Leverer den som hittegods etter selskapets rutine','Legger den på dashbordet og glemmer den','Beholder den','Gir den til neste passasjer'], r:0, f:'Følg rutinen for hittegods.' },
        { q:'Hva må sjåføren sjekke før han kjører levende dyr?', a:['At han kjenner reglene for dyretransport og har fått opplæring','Ingenting spesielt','Bare at det er lys','At dyrene er sultne'], r:0, f:'Dyretransport har egne regler.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder oppdraget', sp:[
        { q:'Hvorfor er det ikke nok å se på temperaturen når du samlaster frukt og grønt?', a:['Noen arter avgir etylen som får andre til å modne og bli dårlige','Det er nok','Fordi frukt ikke trenger kjøling','Fordi alle har samme temperatur'], r:0, f:'Både temperatur og etylen må vurderes.' },
        { q:'Hvorfor krever loven reisegaranti for pakkereiser?', a:['De reisende har betalt på forhånd og skal ikke tape pengene eller bli stående hvis arrangøren går konkurs','For å gjøre reiser dyrere','Det krever den ikke','For å hjelpe hotellene'], r:0, f:'Det beskytter forbrukerne.' },
        { q:'Hva kan skje hvis temperaturkjeden brytes for kjøtt eller fisk?', a:['Bakterier kan vokse, og maten kan bli farlig å spise','Ingenting','Maten blir bedre','Den blir lettere'], r:0, f:'Derfor er det strenge krav.' },
        { q:'Hvorfor trenger en turbilsjåfør mer planlegging enn en bybussjåfør?', a:['Turen går på ukjente veger, kanskje i andre land, med pauser og overnatting','Det gjør hun ikke','Fordi turbussen er mindre','Fordi passasjerene kjører'], r:0, f:'Mer ukjent = mer planlegging.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:2, tittel:'Planlegg en turbiltur', q:'Planlegg en dagstur med turbuss fra skolen til et reisemål i Rogaland eller Vestland.', punkter:[
        'Rute og veger – er det begrensninger?',
        'Hvor tar dere pauser?',
        'Hva må sjekkes på bussen før avreise?',
        'Er det en pakkereise? Hvorfor eller hvorfor ikke?',
        'Hva gjør du hvis vegen stenges?'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Avslutte og dokumentere oppdraget',
    kort: 'Fraktbrev og kvittering, avvik og havari, hittegods og oppgjør, kvitteringer for utlegg og skademelding etter uhell.',
    bok: 'Læreboka 2.10 og 2.11 (s. 70–72)',
    mal: ['avslutte et godsoppdrag med riktig dokumentasjon','melde avvik og varsle riktige instanser ved skade på gods','avslutte et persontransportoppdrag med oppgjør, kvitteringer og hittegods'],
    punkter: [
      '<b>Fraktbrevet</b> er avtalen om transporten. Mottakeren kvitterer for godset på fraktbrevet eller digitalt på en håndterminal. Kvitteringen er beviset på at godset er levert.',
      'Er godset <b>skadet eller mangler</b> noe, skal det skrives på fraktbrevet eller registreres som <b>avvik</b> før mottakeren kvitterer.',
      'Ved <b>havari</b> av lasten skal arbeidsgiveren og <b>forsikringsselskapet</b> varsles. Gjelder det mat, skal også <b>Mattilsynet</b> ha beskjed.',
      '<b>Utlegg</b> for ferje, bom eller drivstoff: Ta vare på kvitteringene. De er bilag i bedriftens regnskap.',
      'Etter et <b>trafikkuhell</b> fyller du ut <b>europeisk skademelding</b> sammen med den andre parten, og leverer den til arbeidsgiveren.',
      'Etter persontransport: lever <b>hittegods</b> og en signert <b>oppgjørsrapport</b> hvis du har solgt billetter.',
      'God dokumentasjon er bevis hvis noen er uenige i etterkant. <b>Det som ikke er skrevet ned, har ikke skjedd.</b>'
    ],
    ekstra: NOR,
    ndla: [N.fraktbrev, N.merFrakt, N.fraktTest, N.skrivFrakt],
    arbeidsbok: 'Oppgavene om avslutning og dokumentasjon i kapittel 2',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Det som ikke er skrevet ned', tekst:['Kunden ringer to dager senere: «Tre kartonger var knust da dere leverte.»','Sjåføren husker at én var skadet. Men det står ingenting på fraktbrevet.','Nå er det ord mot ord. Gode notater er din beste venn.'], sporsmal:['Hvorfor glemmer vi å dokumentere når vi har det travelt?','Hvordan kan det bli en vane?'], handling:'Øv på å skrive en kort, saklig merknad om skadet gods: hva, hvor mange og hvordan.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: dokumentasjon', kort:[
        ['Fraktbrev','Dokument som viser avtalen om transporten og hva som er sendt.'],
        ['Kvittering','Mottakerens bekreftelse på at godset er levert.'],
        ['Avvik','Noe som ikke er som det skal, for eksempel skadet eller manglende gods.'],
        ['Havari','At lasten blir skadet eller ødelagt.'],
        ['Bilag','Dokument som viser en utgift eller inntekt i regnskapet.'],
        ['Europeisk skademelding','Skjema som fylles ut etter et trafikkuhell.'],
        ['Oppgjørsrapport','Oversikt over billettsalget på et skift.'],
        ['Mattilsynet','Myndigheten som har ansvar for trygg mat.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Dokumentasjon', sp:[
        { q:'Hva viser mottakerens kvittering?', a:['At godset er levert','Prisen på godset','Hvem som eier bilen','Været'], r:0, f:'Den er beviset på levering.' },
        { q:'Hva gjør du med kvitteringen for bompenger?', a:['Tar vare på den og leverer den til arbeidsgiveren','Kaster den','Gir den til kunden','Beholder den hjemme'], r:0, f:'Den er et bilag i regnskapet.' },
        { q:'Hva fyller du ut etter et trafikkuhell?', a:['Europeisk skademelding','Fraktbrev','Aktivitetserklæring','Vognkort'], r:0, f:'Sammen med den andre parten.' },
        { q:'Hvem skal varsles hvis en last med fisk blir ødelagt?', a:['Arbeidsgiveren, forsikringsselskapet og Mattilsynet','Bare kunden','Ingen','Bare politiet'], r:0, f:'Mattilsynet når det gjelder mat.' },
        { q:'Når skal en skade på godset skrives ned?', a:['Før mottakeren kvitterer','En uke senere','Aldri','Når kunden klager'], r:0, f:'Ellers er det vanskelig å bevise.' },
        { q:'Hva leverer en bussjåfør etter skiftet hvis hun har solgt billetter?', a:['En signert oppgjørsrapport','Ingenting','Bare nøklene','Et fraktbrev'], r:0, f:'Kontantsalget skal stemme.' }
      ]},
      { type:'order', id:'t6-o1', nivaa:2, tittel:'Levering hos kunde', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Kontroller at kunden er riktig mottaker',
        'Tell kolliene og se etter skader',
        'Skriv eventuelle skader eller mangler på fraktbrevet eller i håndterminalen',
        'La mottakeren kvittere',
        'Gi mottakeren sin kopi',
        'Lever eller overfør dokumentasjonen til arbeidsgiveren'
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Dokumentasjon i praksis', sp:[
        { q:'Ved levering ser du at en kartong er våt og myk. Hva gjør du?', a:['Viser kunden skaden og skriver den på fraktbrevet før kunden kvitterer','Snur kartongen så skaden ikke synes','Leverer uten å si noe','Kaster kartongen'], r:0, f:'Ærlig dokumentasjon beskytter alle parter.' },
        { q:'Kunden er ikke til stede, og det er ingen avtale om å sette godset igjen. Hva gjør du?', a:['Følger bedriftens rutine, for eksempel ta godset med tilbake og registrere forsøket','Setter det ved døra','Gir det til naboen uten avtale','Kaster det'], r:0, f:'Godset er ditt ansvar til det er levert riktig.' },
        { q:'Du rygger inn i en stolpe hos kunden. Hva gjør du?', a:['Sikrer stedet, dokumenterer med bilder og melder fra til arbeidsgiver og kunden','Kjører videre','Sier ingenting','Venter til neste uke'], r:0, f:'Skader skal meldes med en gang.' },
        { q:'Kjøleaggregatet har stoppet og fisken holder +8 °C. Hvem varsler du?', a:['Arbeidsgiveren først, som varsler forsikring og Mattilsynet','Bare kunden','Ingen','Bare en venn'], r:0, f:'Mat som har vært for varm kan være farlig.' },
        { q:'Hvorfor er det viktig å skrive avvik saklig og konkret?', a:['Andre skal forstå hva som skjedde uten at du er til stede','For at det skal være langt','For å finne en syndebukk','Det er ikke viktig'], r:0, f:'Hva, hvor, når og hvor mye.' },
        { q:'Du har lagt ut for ferjebillett med eget kort. Hva gjør du?', a:['Leverer kvitteringen til arbeidsgiveren for å få refusjon','Ingenting','Kaster kvitteringen','Trekker det fra lønna selv'], r:0, f:'Kvitteringen er bilaget.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder dokumentasjonen', sp:[
        { q:'Hvorfor er en kvittering fra mottakeren så viktig for transportfirmaet?', a:['Den viser at oppdraget er utført, og at ansvaret for godset er overført','Den er ikke viktig','Den er bare for statistikk','Den gir sjåføren bonus'], r:0, f:'Uten kvittering kan firmaet bli holdt ansvarlig.' },
        { q:'Hva er fordelen med digital kvittering på håndterminal?', a:['Informasjonen kommer raskt inn i systemet og kunden kan spore leveransen','Den er alltid gratis','Den kan ikke bli feil','Ingen fordel'], r:0, f:'Raskere og mer sporbart.' },
        { q:'Hvorfor kan avviksmeldinger gjøre bedriften bedre?', a:['De viser hvor feilene skjer, så man kan rette årsaken','De gjør ingenting','For å straffe ansatte','For å fylle arkivet'], r:0, f:'Avvik = læring.' },
        { q:'En kollega pleier å kvittere for kunden for å spare tid. Hva er problemet?', a:['Kvitteringen er ikke gyldig bevis, og det kan være dokumentfalsk','Det er ikke noe problem','Det sparer tid','Kunden blir glad'], r:0, f:'Bare mottakeren kan kvittere.' }
      ]},
      { type:'case', id:'t6-case', nivaa:3, tittel:'Case: Siste stopp fredag', intro:'Det er fredag ettermiddag. Siste levering er 8 paller dagligvarer til en butikk i Sandnes. Du ser at én pall er knust i bunnen og at noen melkekartonger lekker.', steg:[
        { q:'Hva gjør du før du lever?', valg:[
          { t:'Tar bilder og viser skaden til butikksjefen', ok:true, f:'Dokumentasjon før kvittering.' },
          { t:'Setter den skadde pallen bakerst så den ikke synes', ok:false, f:'Det er uærlig og flytter problemet.' },
          { t:'Kaster de lekke kartongene i en container', ok:false, f:'Det er ikke ditt valg alene, og det må dokumenteres.' }
        ]},
        { q:'Butikksjefen vil bare kvittere for 7 paller. Hva gjør du?', valg:[
          { t:'Skriver avviket på fraktbrevet eller i terminalen, og lar butikksjefen kvittere med merknaden', ok:true, f:'Da stemmer dokumentasjonen med virkeligheten.' },
          { t:'Krangler til hun kvitterer for 8', ok:false, f:'Kvitteringen skal være sann.' },
          { t:'Kvitterer selv', ok:false, f:'Bare mottakeren kan kvittere.' }
        ]},
        { q:'Hva gjør du når du kommer tilbake til terminalen?', valg:[
          { t:'Melder avviket i systemet og leverer dokumentasjonen', ok:true, f:'Da kan bedriften finne årsaken og håndtere kravet.' },
          { t:'Går rett hjem – det er fredag', ok:false, f:'Saken blir vanskeligere å løse på mandag.' },
          { t:'Sier fra muntlig til en tilfeldig kollega', ok:false, f:'Avvik skal meldes skriftlig.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T7 – ØVELSESBANK */
  {
    id: 't7', lok: 'ØB-01', ovelsesbank: true, tittel: 'Øvelsesbank: kjøre- og hviletid',
    kort: '102 oppgaver om pauser, døgnhvil, ukehvil og planlegging – fra reglene til ekspertnivå. Jobb med dem gjennom hele skoleåret.',
    bok: 'Læreboka 2.4–2.6 (s. 48–59) og Statens vegvesen',
    mal: ['huske tallene i kjøre- og hviletidsreglene','regne ut når du må ta pause og hvile, og hvor mye du kan kjøre','finne feil i en skiftplan og lage en lovlig kjøreplan'],
    punkter: [
      'Banken har <b>fire deler</b>: reglene, klokka og pausene, dag og uke, og ekspert. Start i Del 1, men hopp gjerne dit du trenger å øve.',
      'Skriv bare tallet, uten benevning. Bruk komma eller punktum, for eksempel 4,5.',
      'Tips: Regn i <b>minutter</b>. 4,5 timer = 270 minutter.',
      'Sjekk alltid <b>alle grensene</b>: 4,5 t før pause, 9 (10) t per dag, 56 t per uke og 90 t på to uker. Det minste tallet gjelder.',
      'Står du fast, trykk <b>Hint</b>. Etter to feil kan du se riktig svar.'
    ],
    ekstra: `<h3 style="font-size:22px;margin-top:0">Det du trenger</h3>
      <ul class="reslist">
        <li><span class="tag">Tema</span><span><a href="#/t3">B-01 Kjøre- og hviletid</a><br><span class="small muted">Tegningen av en kjøredag og alle reglene i «Kort fortalt».</span></span></li>
        <li><span class="tag">Kilde</span><span><a href="${N.svvKH[1]}" target="_blank" rel="noopener">Statens vegvesen: Kjøre- og hviletid</a></span></li>
      </ul>`,
    ndla: [N.regelverk, N.krav, N.khTest, N.svvKH],
    aktiviteter: [
      {"type": "bank", "id": "t7-del1", "lenker": true, "nivaa": 1, "kilde": "Kilde", "rundOpp": false, "tittel": "Del 1 – Reglene", "intro": "Lær tallene og reglene. Her øver du på å huske – ikke på å regne.", "oppg": [{"k": "num", "q": "Hvor mange timer kan du kjøre før du må ta pause?", "ans": 4.5, "f": "4,5 timer (4 timer og 30 minutter).", "h": "Halvveis mellom 4 og 5.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "timer", "tol": 0.01}, {"k": "num", "q": "Hvor mange minutter skal pausen etter 4,5 timers kjøring vare?", "ans": 45, "f": "45 minutter.", "h": "Tre kvarter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Pausen kan deles. Hvor mange minutter skal første del minst vare?", "ans": 15, "f": "Første del minst 15 minutter.", "h": "Et kvarter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Pausen kan deles. Hvor mange minutter skal andre del minst vare?", "ans": 30, "f": "Andre del minst 30 minutter.", "h": "En halvtime.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Hvor mange timer er vanlig største daglige kjøretid?", "ans": 9, "f": "9 timer.", "h": "Under 10.", "s": "Statens vegvesen / Kort fortalt", "tema": "Dag", "u": "timer"}, {"k": "num", "q": "Hvor mange ganger i uka kan du kjøre 10 timer på en dag?", "ans": 2, "f": "To ganger i uka.", "h": "Færre enn tre.", "s": "Statens vegvesen / Kort fortalt", "tema": "Dag"}, {"k": "num", "q": "Hvor mange timer kan du høyst kjøre på én uke?", "ans": 56, "f": "56 timer.", "h": "Seks dager à 9 timer pluss 2 ekstra timer.", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Hvor mange timer kan du høyst kjøre på to uker på rad?", "ans": 90, "f": "90 timer.", "h": "Mer enn 56, mindre enn 100.", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Hvor mange timer skal en vanlig døgnhvil minst vare?", "ans": 11, "f": "Minst 11 sammenhengende timer.", "h": "Mer enn 10.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil", "u": "timer"}, {"k": "num", "q": "En redusert døgnhvil skal minst vare hvor mange timer?", "ans": 9, "f": "9 timer.", "h": "To timer mindre enn vanlig døgnhvil.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil", "u": "timer"}, {"k": "num", "q": "Hvor mange ganger mellom to ukehviler kan du ta redusert døgnhvil?", "ans": 3, "f": "Høyst tre ganger.", "h": "Færre enn fire.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil"}, {"k": "num", "q": "Hvor mange timer skal en vanlig ukehvil minst vare?", "ans": 45, "f": "45 timer.", "h": "Nesten to døgn.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "timer"}, {"k": "num", "q": "Hvor kort kan en redusert ukehvil være?", "ans": 24, "f": "Minst 24 timer.", "h": "Ett døgn.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "timer"}, {"k": "num", "q": "Senest etter hvor mange døgn skal ukehvilen starte?", "ans": 6, "f": "Senest etter seks døgn (144 timer).", "h": "Én uke minus én dag.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "døgn"}, {"k": "num", "q": "Ved to sjåfører: Hvor mange timer døgnhvil skal dere ha innenfor 30 timer?", "ans": 9, "f": "Minst 9 timer innenfor 30 timer.", "h": "Samme som redusert døgnhvil.", "s": "Statens vegvesen / Kort fortalt", "tema": "Flerbemanning", "u": "timer"}, {"k": "num", "q": "Ferjeregelen: Hvor mange ganger kan døgnhvilen avbrytes for å kjøre av eller på ferja?", "ans": 2, "f": "Høyst to ganger, til sammen høyst én time.", "h": "Færre enn tre.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ferje"}, {"k": "num", "q": "Ferjeregelen: Hvor lenge kan avbruddene vare til sammen?", "ans": 60, "f": "Til sammen høyst én time.", "h": "En time.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ferje", "u": "min"}, {"k": "mc", "q": "Reglene gjelder for godsbiler over …", "o": ["12 000 kg", "1500 kg", "3500 kg", "7500 kg"], "r": 2, "f": "Over 3500 kg tillatt totalvekt.", "h": "Grensen for tungt kjøretøy.", "s": "Statens vegvesen / Kort fortalt", "tema": "Hvem"}, {"k": "mc", "q": "Reglene gjelder for persontransport med …", "o": ["mer enn 50 sitteplasser", "alle personbiler", "bare turbusser", "mer enn ni sitteplasser medregnet føreren"], "r": 3, "f": "Mer enn ni sitteplasser medregnet føreren.", "h": "Mer enn en vanlig minibuss.", "s": "Statens vegvesen / Kort fortalt", "tema": "Hvem"}, {"k": "mc", "q": "Hva kan du IKKE gjøre i pausen?", "o": ["Spise", "Laste av varer", "Gå en tur", "Sove"], "r": 1, "f": "Pausen skal være hvile – lasting er arbeid.", "h": "Pause = hvile.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause"}, {"k": "mc", "q": "Hvilken rekkefølge er lov for en delt pause?", "o": ["5 × 10 min", "3 × 15 min", "15 min først, så 30 min", "30 min først, så 15 min"], "r": 2, "f": "Først minst 15, så minst 30 minutter.", "h": "Den korte først.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause"}, {"k": "mc", "q": "Hvor kan du IKKE ta en normal ukehvil på 45 timer?", "o": ["Hjemme", "I førerhuset", "På et hotell", "På et overnattingssted med seng"], "r": 1, "f": "Normal ukehvil skal ikke tas i kjøretøyet.", "h": "Mobilitetspakken.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil"}, {"k": "mc", "q": "Hvilke regler gjelder på en tur til Tyrkia?", "o": ["Ingen regler", "EØS i Norge og AETR i Tyrkia", "AETR for hele turen", "EØS-reglene"], "r": 2, "f": "Kjører du helt eller delvis utenfor EØS, gjelder AETR hele turen.", "h": "Utenfor EØS.", "s": "Statens vegvesen / Kort fortalt", "tema": "AETR"}, {"k": "mc", "q": "Hvem har ansvar for at reglene følges?", "o": ["Bare sjåføren", "Bare kunden", "Bare politiet", "Sjåfør, arbeidsgiver og oppdragsgiver"], "r": 3, "f": "Alle i kjeden har ansvar.", "h": "Flere enn én.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ansvar"}, {"k": "mc", "q": "En døgnhvil delt i to: hvordan skal den være?", "o": ["6 + 6", "Først minst 3 timer, så minst 9 timer", "2 + 9", "Først 9, så 3"], "r": 1, "f": "3 + 9 timer, i den rekkefølgen.", "h": "Den korte først.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil"}, {"k": "mc", "q": "Når må en redusert ukehvil tas igjen?", "o": ["Samme uke", "Innen ett år", "Innen utgangen av tredje uke etter", "Aldri"], "r": 2, "f": "Innen utgangen av den tredje uka etter uka den ble redusert.", "h": "Tre uker.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil"}]},
      {"type": "bank", "id": "t7-del2", "lenker": true, "nivaa": 1, "kilde": "Kilde", "rundOpp": false, "tittel": "Del 2 – Klokka og pausene", "intro": "Regn ut når du må ta pause og hvor lenge du kan kjøre. Tips: regn i minutter.", "oppg": [{"k": "mc", "q": "Du starter å kjøre kl. 05.00 og kjører uten stopp. Når må du senest ta pause?", "o": ["09.00", "14.00", "10.00", "09.30"], "r": 3, "f": "05.00 + 4 t 30 min = 09.30.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 05.30 og kjører uten stopp. Når må du senest ta pause?", "o": ["14.30", "10.00", "09.30", "10.30"], "r": 1, "f": "05.30 + 4 t 30 min = 10.00.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 06.00 og kjører uten stopp. Når må du senest ta pause?", "o": ["15.00", "10.00", "11.00", "10.30"], "r": 3, "f": "06.00 + 4 t 30 min = 10.30.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 06.15 og kjører uten stopp. Når må du senest ta pause?", "o": ["15.15", "11.15", "10.45", "10.15"], "r": 2, "f": "06.15 + 4 t 30 min = 10.45.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 07.00 og kjører uten stopp. Når må du senest ta pause?", "o": ["11.00", "16.00", "11.30", "12.00"], "r": 2, "f": "07.00 + 4 t 30 min = 11.30.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 04.45 og kjører uten stopp. Når må du senest ta pause?", "o": ["08.45", "13.45", "09.45", "09.15"], "r": 3, "f": "04.45 + 4 t 30 min = 09.15.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 08.30 og kjører uten stopp. Når må du senest ta pause?", "o": ["13.00", "12.30", "13.30", "17.30"], "r": 0, "f": "08.30 + 4 t 30 min = 13.00.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 13.00 og kjører uten stopp. Når må du senest ta pause?", "o": ["17.30", "22.00", "17.00", "18.00"], "r": 0, "f": "13.00 + 4 t 30 min = 17.30.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 14.20 og kjører uten stopp. Når må du senest ta pause?", "o": ["23.20", "18.50", "18.20", "19.20"], "r": 1, "f": "14.20 + 4 t 30 min = 18.50.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter å kjøre kl. 22.00 og kjører uten stopp. Når må du senest ta pause?", "o": ["07.00", "02.30", "03.00", "02.00"], "r": 1, "f": "22.00 + 4 t 30 min = 02.30.", "h": "Legg til 4 timer og 30 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "num", "q": "Du har kjørt 1 t 0 min uten pause. Hvor mange minutter kan du kjøre før du må ta pause?", "ans": 210, "f": "270 − 60 = 210 minutter.", "h": "4,5 timer = 270 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Du har kjørt 1 t 35 min uten pause. Hvor mange minutter kan du kjøre før du må ta pause?", "ans": 175, "f": "270 − 95 = 175 minutter.", "h": "4,5 timer = 270 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Du har kjørt 2 t 10 min uten pause. Hvor mange minutter kan du kjøre før du må ta pause?", "ans": 140, "f": "270 − 130 = 140 minutter.", "h": "4,5 timer = 270 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Du har kjørt 3 t 5 min uten pause. Hvor mange minutter kan du kjøre før du må ta pause?", "ans": 85, "f": "270 − 185 = 85 minutter.", "h": "4,5 timer = 270 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Du har kjørt 3 t 20 min uten pause. Hvor mange minutter kan du kjøre før du må ta pause?", "ans": 70, "f": "270 − 200 = 70 minutter.", "h": "4,5 timer = 270 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Du har kjørt 3 t 45 min uten pause. Hvor mange minutter kan du kjøre før du må ta pause?", "ans": 45, "f": "270 − 225 = 45 minutter.", "h": "4,5 timer = 270 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Du har kjørt 4 t 10 min uten pause. Hvor mange minutter kan du kjøre før du må ta pause?", "ans": 20, "f": "270 − 250 = 20 minutter.", "h": "4,5 timer = 270 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Du har kjørt 4 t 25 min uten pause. Hvor mange minutter kan du kjøre før du må ta pause?", "ans": 5, "f": "270 − 265 = 5 minutter.", "h": "4,5 timer = 270 minutter.", "s": "Statens vegvesen / Kort fortalt", "tema": "Pause", "u": "min"}, {"k": "num", "q": "Du kjører 2 t 0 min, tar 15 min pause, og kjører 0 t 30 min til. Hvor mange minutter kan du kjøre før du må ta en pause på minst 30 min?", "ans": 120, "f": "Kjøretiden før full pause teller sammen: 120 + 30 = 150 min. 270 − 150 = 120 min.", "h": "15-minutterspausen nullstiller ikke klokka.", "s": "Statens vegvesen / Kort fortalt", "tema": "Delt pause", "u": "min"}, {"k": "num", "q": "Du kjører 2 t 30 min, tar 15 min pause, og kjører 0 t 45 min til. Hvor mange minutter kan du kjøre før du må ta en pause på minst 30 min?", "ans": 75, "f": "Kjøretiden før full pause teller sammen: 150 + 45 = 195 min. 270 − 195 = 75 min.", "h": "15-minutterspausen nullstiller ikke klokka.", "s": "Statens vegvesen / Kort fortalt", "tema": "Delt pause", "u": "min"}, {"k": "num", "q": "Du kjører 1 t 30 min, tar 15 min pause, og kjører 2 t 0 min til. Hvor mange minutter kan du kjøre før du må ta en pause på minst 30 min?", "ans": 60, "f": "Kjøretiden før full pause teller sammen: 90 + 120 = 210 min. 270 − 210 = 60 min.", "h": "15-minutterspausen nullstiller ikke klokka.", "s": "Statens vegvesen / Kort fortalt", "tema": "Delt pause", "u": "min"}, {"k": "num", "q": "Du kjører 3 t 0 min, tar 15 min pause, og kjører 1 t 0 min til. Hvor mange minutter kan du kjøre før du må ta en pause på minst 30 min?", "ans": 30, "f": "Kjøretiden før full pause teller sammen: 180 + 60 = 240 min. 270 − 240 = 30 min.", "h": "15-minutterspausen nullstiller ikke klokka.", "s": "Statens vegvesen / Kort fortalt", "tema": "Delt pause", "u": "min"}, {"k": "num", "q": "Du kjører 1 t 0 min, tar 15 min pause, og kjører 2 t 30 min til. Hvor mange minutter kan du kjøre før du må ta en pause på minst 30 min?", "ans": 60, "f": "Kjøretiden før full pause teller sammen: 60 + 150 = 210 min. 270 − 210 = 60 min.", "h": "15-minutterspausen nullstiller ikke klokka.", "s": "Statens vegvesen / Kort fortalt", "tema": "Delt pause", "u": "min"}, {"k": "mc", "q": "Du starter kl. 06.00, kjører 4,5 timer, tar 45 min pause og kjører 4,5 timer til. Når er du ferdig med kjøringen?", "o": ["15.00", "15.00", "16.45", "15.45"], "r": 3, "f": "06.00 + 4.30 = 10.30. + 0.45 = 11.15. + 4.30 = 15.45.", "h": "Legg sammen kjøring, pause og kjøring.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter kl. 05.30, kjører 4,5 timer, tar 45 min pause og kjører 4,5 timer til. Når er du ferdig med kjøringen?", "o": ["15.15", "16.15", "14.30", "14.30"], "r": 0, "f": "05.30 + 4.30 = 10.00. + 0.45 = 10.45. + 4.30 = 15.15.", "h": "Legg sammen kjøring, pause og kjøring.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Du starter kl. 07.15, kjører 4,5 timer, tar 45 min pause og kjører 4,5 timer til. Når er du ferdig med kjøringen?", "o": ["16.15", "17.00", "16.15", "18.00"], "r": 1, "f": "07.15 + 4.30 = 11.45. + 0.45 = 12.30. + 4.30 = 17.00.", "h": "Legg sammen kjøring, pause og kjøring.", "s": "Statens vegvesen / Kort fortalt", "tema": "Klokka"}, {"k": "mc", "q": "Arbeidsdagen din startet kl. 06.00. Du skal ha 11 timers døgnhvil innenfor 24 timer. Når må døgnhvilen senest starte?", "o": ["15.00", "17.00", "21.00", "19.00"], "r": 3, "f": "24 − 11 = 13 timer. 06.00 + 13 t = 19.00.", "h": "24 timer minus 11 timer hvile.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil"}, {"k": "mc", "q": "Arbeidsdagen din startet kl. 04.00. Du skal ha 11 timers døgnhvil innenfor 24 timer. Når må døgnhvilen senest starte?", "o": ["19.00", "17.00", "13.00", "15.00"], "r": 1, "f": "24 − 11 = 13 timer. 04.00 + 13 t = 17.00.", "h": "24 timer minus 11 timer hvile.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil"}, {"k": "mc", "q": "Arbeidsdagen din startet kl. 07.30. Du skal ha 11 timers døgnhvil innenfor 24 timer. Når må døgnhvilen senest starte?", "o": ["22.30", "20.30", "18.30", "16.30"], "r": 1, "f": "24 − 11 = 13 timer. 07.30 + 13 t = 20.30.", "h": "24 timer minus 11 timer hvile.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil"}]},
      {"type": "bank", "id": "t7-del3", "lenker": true, "nivaa": 2, "kilde": "Kilde", "rundOpp": false, "tittel": "Del 3 – Dag og uke", "intro": "Sjekk dagsgrensen, ukegrensen og to-ukers grensen. Det minste tallet gjelder.", "oppg": [{"k": "num", "q": "Du kjørte 9, 10, 9, 10, 9 timer mandag til fredag. Hvor mange timer har du kjørt denne uka?", "ans": 47, "f": "9 + 10 + 9 + 10 + 9 = 47 timer.", "h": "Legg sammen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 9, 10, 9, 10, 9 timer mandag til fredag. Du har ikke tatt ukehvil ennå. Hvor mange timer kan du høyst kjøre lørdag?", "ans": 9, "f": "Du har brukt 10-timersdagen 2 gang(er), så dagsgrensen er 9 t. Ukegrensen gir 56 − 47 = 9 t. Det minste tallet gjelder: 9 t.", "h": "Sjekk både dagsgrensen (9/10 t) og ukegrensen (56 t).", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 9, 9, 9, 9, 9 timer mandag til fredag. Hvor mange timer har du kjørt denne uka?", "ans": 45, "f": "9 + 9 + 9 + 9 + 9 = 45 timer.", "h": "Legg sammen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 9, 9, 9, 9, 9 timer mandag til fredag. Du har ikke tatt ukehvil ennå. Hvor mange timer kan du høyst kjøre lørdag?", "ans": 10, "f": "Du har brukt 10-timersdagen 0 gang(er), så dagsgrensen er 10 t. Ukegrensen gir 56 − 45 = 11 t. Det minste tallet gjelder: 10 t.", "h": "Sjekk både dagsgrensen (9/10 t) og ukegrensen (56 t).", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 10, 9, 10, 8, 9 timer mandag til fredag. Hvor mange timer har du kjørt denne uka?", "ans": 46, "f": "10 + 9 + 10 + 8 + 9 = 46 timer.", "h": "Legg sammen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 10, 9, 10, 8, 9 timer mandag til fredag. Du har ikke tatt ukehvil ennå. Hvor mange timer kan du høyst kjøre lørdag?", "ans": 9, "f": "Du har brukt 10-timersdagen 2 gang(er), så dagsgrensen er 9 t. Ukegrensen gir 56 − 46 = 10 t. Det minste tallet gjelder: 9 t.", "h": "Sjekk både dagsgrensen (9/10 t) og ukegrensen (56 t).", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 8, 8, 9, 9, 8 timer mandag til fredag. Hvor mange timer har du kjørt denne uka?", "ans": 42, "f": "8 + 8 + 9 + 9 + 8 = 42 timer.", "h": "Legg sammen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 8, 8, 9, 9, 8 timer mandag til fredag. Du har ikke tatt ukehvil ennå. Hvor mange timer kan du høyst kjøre lørdag?", "ans": 10, "f": "Du har brukt 10-timersdagen 0 gang(er), så dagsgrensen er 10 t. Ukegrensen gir 56 − 42 = 14 t. Det minste tallet gjelder: 10 t.", "h": "Sjekk både dagsgrensen (9/10 t) og ukegrensen (56 t).", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 10, 10, 9, 9, 9 timer mandag til fredag. Hvor mange timer har du kjørt denne uka?", "ans": 47, "f": "10 + 10 + 9 + 9 + 9 = 47 timer.", "h": "Legg sammen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 10, 10, 9, 9, 9 timer mandag til fredag. Du har ikke tatt ukehvil ennå. Hvor mange timer kan du høyst kjøre lørdag?", "ans": 9, "f": "Du har brukt 10-timersdagen 2 gang(er), så dagsgrensen er 9 t. Ukegrensen gir 56 − 47 = 9 t. Det minste tallet gjelder: 9 t.", "h": "Sjekk både dagsgrensen (9/10 t) og ukegrensen (56 t).", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 9, 9, 10, 9, 9 timer mandag til fredag. Hvor mange timer har du kjørt denne uka?", "ans": 46, "f": "9 + 9 + 10 + 9 + 9 = 46 timer.", "h": "Legg sammen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Du kjørte 9, 9, 10, 9, 9 timer mandag til fredag. Du har ikke tatt ukehvil ennå. Hvor mange timer kan du høyst kjøre lørdag?", "ans": 10, "f": "Du har brukt 10-timersdagen 1 gang(er), så dagsgrensen er 10 t. Ukegrensen gir 56 − 46 = 10 t. Det minste tallet gjelder: 10 t.", "h": "Sjekk både dagsgrensen (9/10 t) og ukegrensen (56 t).", "s": "Statens vegvesen / Kort fortalt", "tema": "Uke", "u": "timer"}, {"k": "num", "q": "Forrige uke kjørte du 56 timer. Hvor mange timer kan du høyst kjøre denne uka?", "ans": 34, "f": "90 − 56 = 34. Men ukegrensen er 56, så svaret er 34 timer.", "h": "Både 56 t per uke og 90 t på to uker gjelder.", "s": "Statens vegvesen / Kort fortalt", "tema": "To uker", "u": "timer"}, {"k": "num", "q": "Forrige uke kjørte du 50 timer. Hvor mange timer kan du høyst kjøre denne uka?", "ans": 40, "f": "90 − 50 = 40. Men ukegrensen er 56, så svaret er 40 timer.", "h": "Både 56 t per uke og 90 t på to uker gjelder.", "s": "Statens vegvesen / Kort fortalt", "tema": "To uker", "u": "timer"}, {"k": "num", "q": "Forrige uke kjørte du 44 timer. Hvor mange timer kan du høyst kjøre denne uka?", "ans": 46, "f": "90 − 44 = 46. Men ukegrensen er 56, så svaret er 46 timer.", "h": "Både 56 t per uke og 90 t på to uker gjelder.", "s": "Statens vegvesen / Kort fortalt", "tema": "To uker", "u": "timer"}, {"k": "num", "q": "Forrige uke kjørte du 38 timer. Hvor mange timer kan du høyst kjøre denne uka?", "ans": 52, "f": "90 − 38 = 52. Men ukegrensen er 56, så svaret er 52 timer.", "h": "Både 56 t per uke og 90 t på to uker gjelder.", "s": "Statens vegvesen / Kort fortalt", "tema": "To uker", "u": "timer"}, {"k": "num", "q": "Forrige uke kjørte du 30 timer. Hvor mange timer kan du høyst kjøre denne uka?", "ans": 56, "f": "90 − 30 = 60. Men ukegrensen er 56, så svaret er 56 timer.", "h": "Både 56 t per uke og 90 t på to uker gjelder.", "s": "Statens vegvesen / Kort fortalt", "tema": "To uker", "u": "timer"}, {"k": "num", "q": "Forrige uke kjørte du 47 timer. Hvor mange timer kan du høyst kjøre denne uka?", "ans": 43, "f": "90 − 47 = 43. Men ukegrensen er 56, så svaret er 43 timer.", "h": "Både 56 t per uke og 90 t på to uker gjelder.", "s": "Statens vegvesen / Kort fortalt", "tema": "To uker", "u": "timer"}, {"k": "num", "q": "Du tok en redusert ukehvil på 24 timer. Hvor mange timer må du ta igjen?", "ans": 21, "f": "45 − 24 = 21 timer, tatt samlet sammen med en hvile på minst 9 timer.", "h": "Normal ukehvil er 45 timer.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "timer"}, {"k": "num", "q": "Du tok en redusert ukehvil på 30 timer. Hvor mange timer må du ta igjen?", "ans": 15, "f": "45 − 30 = 15 timer, tatt samlet sammen med en hvile på minst 9 timer.", "h": "Normal ukehvil er 45 timer.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "timer"}, {"k": "num", "q": "Du tok en redusert ukehvil på 36 timer. Hvor mange timer må du ta igjen?", "ans": 9, "f": "45 − 36 = 9 timer, tatt samlet sammen med en hvile på minst 9 timer.", "h": "Normal ukehvil er 45 timer.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "timer"}, {"k": "num", "q": "Du tok en redusert ukehvil på 40 timer. Hvor mange timer må du ta igjen?", "ans": 5, "f": "45 − 40 = 5 timer, tatt samlet sammen med en hvile på minst 9 timer.", "h": "Normal ukehvil er 45 timer.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "timer"}, {"k": "num", "q": "Du tok en redusert ukehvil på 33 timer. Hvor mange timer må du ta igjen?", "ans": 12, "f": "45 − 33 = 12 timer, tatt samlet sammen med en hvile på minst 9 timer.", "h": "Normal ukehvil er 45 timer.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "timer"}, {"k": "num", "q": "Du har kjørt 10 timer mandag og tirsdag. Hvor lenge kan du kjøre onsdag?", "ans": 9, "f": "10-timersdagene er brukt opp. Grensen er 9 timer.", "h": "10 t er bare lov to ganger i uka.", "s": "Statens vegvesen / Kort fortalt", "tema": "Dag", "u": "timer"}, {"k": "num", "q": "Du har tatt redusert døgnhvil mandag og tirsdag. Hvor mange flere reduserte døgnhviler kan du ta før neste ukehvil?", "ans": 1, "f": "Høyst tre ganger: 3 − 2 = 1.", "h": "Tre er maks.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil"}, {"k": "mc", "q": "Du har tatt tre reduserte døgnhviler siden forrige ukehvil. Hva gjelder for neste døgnhvil?", "o": ["Du trenger ingen", "Den kan være 9 timer", "Den kan være 7 timer", "Den må være minst 11 timer (eller 3 + 9)"], "r": 3, "f": "Redusert døgnhvil er brukt opp.", "h": "Tre ganger er maks.", "s": "Statens vegvesen / Kort fortalt", "tema": "Døgnhvil"}, {"k": "num", "q": "To sjåfører veksler på å kjøre. Hver kjører 9 timer. Hvor mange timer har bilen kjørt totalt?", "ans": 18, "f": "9 + 9 = 18 timer.", "h": "Legg sammen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Flerbemanning", "u": "timer"}, {"k": "num", "q": "Uke 1: 56 timer. Uke 2: ? Uke 3: 56 timer. Hvor mange timer kan du høyst kjøre i uke 2?", "ans": 34, "f": "90 − 56 = 34 timer. Det gjelder både uke 1+2 og uke 2+3.", "h": "Hver to-ukers periode høyst 90 t.", "s": "Statens vegvesen / Kort fortalt", "tema": "To uker", "u": "timer"}, {"k": "mc", "q": "Du kjører en tur Stavanger–Trondheim som tar 11 timers kjøring. Hva er en lovlig plan alene?", "o": ["Kjøre 4,5 t, pause 45 min, kjøre 4,5 t, døgnhvil, og kjøre resten neste dag", "Kjøre 11 t med to pauser", "Kjøre alt uten pause om natta", "Kjøre 10 t og 1 t uten å si noe"], "r": 0, "f": "11 t er mer enn én dags kjøretid.", "h": "Største daglige kjøretid er 9 (10) t.", "s": "Statens vegvesen / Kort fortalt", "tema": "Planlegging"}]},
      {"type": "bank", "id": "t7-del4", "lenker": true, "nivaa": 3, "kilde": "Kilde", "rundOpp": false, "tittel": "Del 4 – Ekspert: feilsøk og planlegg", "intro": "Finn feil i skiftplaner, vurder situasjoner og lag egne planer.", "oppg": [{"k": "mc", "q": "Skiftplan: kjøring 06.00–11.00 uten pause. Hva er feil?", "o": ["Det er 5 timer kjøring uten pause – mer enn 4,5 timer", "Ingenting", "Starten er for tidlig", "Det er for kort"], "r": 0, "f": "Pausen må komme senest etter 4,5 timer.", "h": "Regn ut kjøretiden.", "s": "Statens vegvesen / Kort fortalt", "tema": "Feilsøk"}, {"k": "mc", "q": "Skiftplan: kjøring 07.00–09.30, pause 30 min, kjøring 10.00–12.00, pause 15 min. Hva er feil?", "o": ["Kjøretiden er for lang", "Ingenting", "Pausene er for lange", "Første pause er 30 min, så den andre må også være minst 30 min – her er den bare 15"], "r": 3, "f": "Er første del 30 min, må siste del også være minst 30 min.", "h": "Rekkefølgen på delt pause.", "s": "Statens vegvesen / Kort fortalt", "tema": "Feilsøk"}, {"k": "mc", "q": "En sjåfør registrerer «pause» mens han laster av varer i 45 minutter. Hva er problemet?", "o": ["Ingenting", "Lasting er annet arbeid, så han har ikke hatt pause", "Han burde registrert kjøring", "Han burde registrert hvile"], "r": 1, "f": "Pausen skal være hvile. Han må ta en ny pause.", "h": "Hva er en pause?", "s": "Statens vegvesen / Kort fortalt", "tema": "Feilsøk"}, {"k": "mc", "q": "Sjåføren tok normal ukehvil i køya på en rasteplass i Tyskland. Hva er feil?", "o": ["Ukehvil kan ikke tas i Tyskland", "Ingenting", "Han skulle sovet i Norge", "Normal ukehvil skal ikke tas i kjøretøyet"], "r": 3, "f": "Normal ukehvil (45 t eller mer) skal tas utenfor kjøretøyet.", "h": "Mobilitetspakken.", "s": "Statens vegvesen / Kort fortalt", "tema": "Feilsøk"}, {"k": "mc", "q": "En tur går Oslo–London via Danmark og Nederland. Hvilke regler gjelder?", "o": ["AETR for hele turen, fordi Storbritannia er utenfor EØS", "Norske regler", "EØS-reglene", "Ingen"], "r": 0, "f": "Kjøring delvis utenfor EØS gir AETR for hele turen.", "h": "Er Storbritannia med i EØS?", "s": "Statens vegvesen / Kort fortalt", "tema": "AETR"}, {"k": "mc", "q": "En kunde krever levering som bare går hvis sjåføren kjører 12 timer. Hvem kan få ansvar hvis reglene brytes?", "o": ["Ingen", "Bare sjåføren", "Både sjåføren, arbeidsgiveren og oppdragsgiveren", "Bare kunden"], "r": 2, "f": "Alle i transportkjeden har ansvar.", "h": "Ansvar i kjeden.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ansvar"}, {"k": "mc", "q": "Tett tåke gjør at du ikke rekker rasteplassen før kjøretiden er over. Hva er riktig?", "o": ["Stoppe på vegskulderen midt i en sving", "Slå av fartsskriveren", "Kjøre til nærmeste egnede stoppested og skrive årsaken på en utskrift fra fartsskriveren", "Kjøre videre til målet uten å notere noe"], "r": 2, "f": "Avvik er lov bare når sikkerheten krever det, og må dokumenteres.", "h": "Sikkerhet og dokumentasjon.", "s": "Statens vegvesen / Kort fortalt", "tema": "Avvik"}, {"k": "mc", "q": "Bussjåfør på en rute på 30 km har ikke fartsskriver. Hva må hun ha med?", "o": ["Ingenting", "Sjåførkort", "Arbeidsplanen (skiftplanen)", "En aktivitetserklæring hver dag"], "r": 2, "f": "Ruter på høyst 50 km er unntatt fartsskriver, men skiftplanen skal være med.", "h": "Kollektiv nærtrafikk.", "s": "Statens vegvesen / Kort fortalt", "tema": "Kontroll"}, {"k": "mc", "q": "Du skal kjøre fisk Egersund–Hirtshals–Hamburg. Hva er den beste måten å bruke ferjeturen på?", "o": ["Kjøre så fort som mulig etterpå", "Ikke registrere noe", "Ta pause eller døgnhvil om bord når du har køye", "Registrere ferja som kjøretid"], "r": 2, "f": "Ferjetid med køye kan brukes til hvile.", "h": "Ferjeregelen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Planlegging"}, {"k": "mc", "q": "Uke 1: 56 t kjøring. Uke 2: 40 t. Er det lov?", "o": ["Nei, 56 + 40 = 96 timer er over 90", "Ja, hvis du tok ukehvil", "Ja", "Ja, fordi hver uke er under 56"], "r": 0, "f": "To uker på rad: høyst 90 timer.", "h": "Sjekk to-ukers grensen.", "s": "Statens vegvesen / Kort fortalt", "tema": "To uker"}, {"k": "mc", "q": "En sjåfør har kjørt 10 timer tre dager denne uka. Hva er galt?", "o": ["Han har kjørt for lite", "Ingenting", "Det er lov hvis han tar pause", "10-timersdagen er bare lov to ganger i uka"], "r": 3, "f": "Høyst to ganger 10 timer per uke.", "h": "Dagsgrensen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Feilsøk"}, {"k": "mc", "q": "Hvorfor kan det være lurt å planlegge turen med marginer, selv om reglene tillater mer?", "o": ["Kø, vær og lossing tar ofte lengre tid enn planlagt", "Det er ikke lurt", "Fordi kunden liker det", "Fordi bilen går saktere"], "r": 0, "f": "Marginer hindrer at du blir presset til å bryte reglene.", "h": "Uforutsette hendelser.", "s": "Statens vegvesen / Kort fortalt", "tema": "Planlegging"}, {"k": "mc", "q": "To sjåfører kjører sammen. Den ene sitter på passasjersetet. Hva registrerer hun?", "o": ["Tilgjengelighetstid", "Pause", "Hvile", "Kjøretid"], "r": 0, "f": "Ved flerbemanning er tid på passasjersetet tilgjengelighetstid.", "h": "Hun må være klar.", "s": "Statens vegvesen / Kort fortalt", "tema": "Flerbemanning"}, {"k": "num", "q": "Med to sjåfører kjører hver 4,5 t, bytter, og så videre, til begge har kjørt 10 t. Hvor mange timer har bilen kjørt?", "ans": 20, "f": "10 + 10 = 20 timer. Deretter må de ha minst 9 timers døgnhvil.", "h": "Begge kan kjøre 10 t (hvis det er en av de to 10-timersdagene).", "s": "Statens vegvesen / Kort fortalt", "tema": "Flerbemanning", "u": "timer"}, {"k": "num", "q": "En sjåfør tok redusert ukehvil på 27 timer i uke 10. Hvor mange timer må tas igjen, og senest i hvilken uke? Skriv antall timer.", "ans": 18, "f": "45 − 27 = 18 timer, senest innen utgangen av uke 13.", "h": "Tre uker etter uke 10.", "s": "Statens vegvesen / Kort fortalt", "tema": "Ukehvil", "u": "timer"}, {"k": "open", "q": "Lag en kjøreplan for en tur fra Stavanger til Oslo (ca. 8 timer kjøring) med lasting i 1 time før start og lossing i 1 time etter ankomst. Vis kjøring, pauser og annet arbeid med klokkeslett.", "f": "Eksempel: 05.00–06.00 lasting (annet arbeid). 06.00–10.30 kjøring. 10.30–11.15 pause. 11.15–14.45 kjøring (8 t totalt). 14.45–15.45 lossing. Total kjøretid 8 t, innenfor 9 t. Deretter døgnhvil på minst 11 timer innen 05.00 neste dag + 13 t = 18.00.", "s": "Statens vegvesen / Kort fortalt", "tema": "Planlegging"}, {"k": "open", "q": "Forklar med egne ord hvorfor reglene for kjøre- og hviletid gjør vegene tryggere – og hvorfor de også er rettferdige mellom transportbedrifter.", "f": "Trøtte sjåfører gir ulykker. Faste grenser gir hvile. Like regler for alle hindrer at bedrifter konkurrerer ved å presse sjåførene til å kjøre lenger.", "s": "Statens vegvesen / Kort fortalt", "tema": "Refleksjon"}, {"k": "open", "q": "Du er disponent i Ryfylke Nærfrakt. En sjåfør har kjørt 52 timer denne uka og blir bedt om en ekstra tur på 6 timer lørdag. Hva gjør du? Begrunn.", "f": "56 − 52 = 4 timer igjen denne uka. 6 timer er ulovlig. Finn en annen sjåfør, del turen eller flytt den til etter ukehvilen.", "s": "Statens vegvesen / Kort fortalt", "tema": "Disponering"}]}
    ]
  }
  ]
});
})();
