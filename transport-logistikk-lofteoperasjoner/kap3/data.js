/* =====================================================================
   KAPITTELDATA – Kap 3 Service og kundebehandling
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Transport, logistikk og løfteoperasjoner (Vg2),
   kontrollert mot lærerens løsningsforslag, og NDLA-emnet «Kundeservice» (CC BY-SA – lenket til,
   ikke kopiert). Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift, samme som i Bransjelære).
   Tverrfaglig kobling: Norsk → Kommunikasjon i yrket (/fellesfag/norsk/kommunikasjon/).
   Faglige presiseringer:
   - Førstehjelp ved sykdomstilfeller på bussen er holdt på et overordnet nivå (ring 113, sideleie).
     Fullstendig førstehjelp hører til kap 8.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
const NDLA_E = 'https://ndla.no/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/kundeservice/bbd98aea3b';
const N = {
  uforutsett: ['Persontransport med uforutsette hendelser', NDLA_R + 'persontransport-med-uforutsette-hendelser/52e40b3dd8', 'Fagstoff'],
  gods:       ['Service og kundebehandling ved godstransport', NDLA_R + 'service-og-kundebehandling-ved-godstransport/dfa356c6c0', 'Fagstoff'],
  terminal:   ['Service og kundebehandling ved terminaltjenester', NDLA_R + 'service-og-kundebehandling-ved-terminaltjenester/81a9e2cb4c', 'Fagstoff'],
  personterm: ['Kundeservice på personterminal', NDLA_R + 'kundeservice-pa-personterminal/6fa23db1c4', 'Oppgave'],
  godssjafor: ['Kundeservice for godstransportsjåfør', NDLA_R + 'kundeservice-for-godstransportsjafor/c508c3c5a5', 'Fagstoff'],
  kvalitet:   ['Kvalitetskrav for transporttjenester', NDLA_R + 'kvalitetskrav-for-transporttjenester/e83814472e', 'Fagstoff'],
  test:       ['Kundeservice – hva har du lært?', NDLA_R + 'kundeservice---hva-har-du-lart/da1ed924b6', 'Oppgave'],
  emne:       ['Kundeservice (emne)', NDLA_E, 'Emne'],
  ekstern:    ['Norsk: Skriftlig kommunikasjon – ekstern', 'https://ndla.no/r/norsk-yf/skriftlig-kommunikasjon---ekstern/a1209a6121', 'Norsk · Fagstoff'],
  epost:      ['Norsk: Digital kommunikasjon i arbeidslivet – e-post', 'https://ndla.no/r/norsk-yf/digital-kommunikasjon-i-arbeidslivet-e-post/6b4f041c05', 'Norsk · Film'],
  norskTLL:   ['Norsk på TLLfluenseren: Kommunikasjon i yrket', '/fellesfag/norsk/kommunikasjon/', 'Fellesfag']
};

/* ---------- Tverrfaglig kobling til Norsk ---------- */
const NOR = (tekst, tema) => `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Norsk.</b> ${tekst} <a href="/fellesfag/norsk/kommunikasjon/${tema ? '#/' + tema : ''}">Gå til Norsk → Kommunikasjon i yrket →</a></div>`;

/* ---------- Forklaringstegninger (tema.figur) – egne SVG-er laget for TLLfluenseren ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const fSvg = (w, h, label, innhold) => `<svg viewBox="0 0 ${w} ${h}" ${S} role="img" aria-label="${label}"><rect width="${w}" height="${h}" fill="#ffffff"/>${innhold}</svg>`;
const boks = (x, y, w, h, fill, stroke, tekst, fs = 14, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;

const FIGUR = {
  t1: { tekst: 'En tjeneste har en kjerne (selve transporten, sorteringen eller plukket) og tilleggstjenester rundt. Støttetjenestene i bedriften gjør at alt fungerer. Kunden ser mest de to innerste lagene.',
    svg: fSvg(600, 300, 'Tre ringer: kjernetjeneste i midten, tilleggstjenester rundt og støttetjenester ytterst',
      `<ellipse cx="300" cy="150" rx="280" ry="135" fill="${F.gulL}" stroke="${F.gul}" stroke-width="2"/>
       <ellipse cx="300" cy="160" rx="190" ry="95" fill="${F.blaL}" stroke="${F.bla}" stroke-width="2"/>
       <ellipse cx="300" cy="170" rx="95" ry="50" fill="${F.gronnL}" stroke="${F.gronn}" stroke-width="2"/>
       <text x="300" y="168" text-anchor="middle" font-size="15" font-weight="800" fill="${F.ink}">Kjernetjeneste</text>
       <text x="300" y="187" text-anchor="middle" font-size="12" fill="${F.gra}">fra A til B</text>
       <text x="300" y="96" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Tilleggstjenester</text>
       <text x="160" y="170" text-anchor="middle" font-size="12" fill="${F.ink}">teknisk del</text>
       <text x="440" y="170" text-anchor="middle" font-size="12" fill="${F.ink}">utførende del</text>
       <text x="300" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Støttetjenester</text>
       <text x="300" y="276" text-anchor="middle" font-size="12" fill="${F.gra}">planlegging · verksted · opplæring · kundeservice</text>`) },
  t6: { tekst: 'En perfekt ordre er levert til riktig tid, komplett, uten skader og med riktige papirer. Mangler én av de fire, er ordren ikke perfekt.',
    svg: fSvg(600, 230, 'Fire bokser: riktig tid, komplett, skadefri og riktig dokumentasjon, som til sammen gir perfekt ordre',
      `${boks(20, 30, 130, 60, F.gronnL, F.gronn, '✓ Riktig tid', 14)}
       ${boks(165, 30, 130, 60, F.gronnL, F.gronn, '✓ Komplett', 14)}
       ${boks(310, 30, 130, 60, F.gronnL, F.gronn, '✓ Skadefri', 14)}
       ${boks(455, 30, 130, 60, F.gronnL, F.gronn, '✓ Riktige papirer', 13)}
       <path d="M85 90V130H520V90M302 130V150" fill="none" stroke="${F.ink}" stroke-width="2.5"/>
       ${boks(190, 150, 220, 56, F.gulL, F.gul, 'Perfekt ordre', 17, 800)}`) }
};

TLL.registrer({
  id: 'kap3',
  fag: 'Transport, logistikk og løfteoperasjoner',
  nr: 3,
  tittel: 'Service og kundebehandling',
  kortTittel: 'Kundebehandling',
  oppsett: 'fokus',
  ingress: 'Hva service er, hvordan du møter kunder og passasjerer på en profesjonell måte, hvordan du finner ut hva kunden trenger, og hvordan du gir god service på bussen, i lastebilen, på terminalen og på lageret – også når noe går galt.',
  kompetansemal: { kode: 'TOL02-01 · KV427', tekst: 'yte service og gi kundebehandling ved ulike typer oppdrag og kartlegge kundens behov og krav til utførelse' },
  visKapittelkilder: true,
  filmLenker: [
    { type: 'Film · NDLA Norsk', tittel: 'Digital kommunikasjon i arbeidslivet (ca. 2 minutter)', url: N.epost[1] },
    { type: '3D', tittel: 'Følg laksen gjennom forsyningskjeden i 3D', url: '../3d/forsyningskjede/' }
  ],
  /* Faste poster (se felles/README.md): lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer».
     Lysark, avatarvideo og spill kommer. Kapitlet er mest begreper og situasjoner, så det får ikke øvelsesbank. */
  fastePoster: {
    spill: '/spill/kjapt/?k=kap3',
    ovelsesbank: false
  },
  exitTicket: [
    'Hva er forskjellen på kjernetjenesten og tilleggstjenestene? Gi ett eksempel fra godstransport.',
    'Nevn fire ting som må være på plass for at en ordre skal være «perfekt».',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    presentasjon: '',
    laerebok: 'Læreboka, kapittel 3 (s. 73–96)',
    arbeidsbok: 'Arbeidsboka, kapittel 3 (oppgave 3.1–3.33)',
    ndlaEmne: NDLA_E,
    ndlaEmneNavn: 'Emnet «Kundeservice» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Hva er service?',
    figur: FIGUR.t1,
    kort: 'Kjernetjeneste og tilleggstjenester, teknisk og utførende del, støttetjenester – og hvordan du finner ut hva kunden faktisk trenger.',
    bok: 'Læreboka 3.1 (s. 74–77)',
    mal: ['forklare hva kjernetjeneste, tilleggstjenester og støttetjenester er','skille mellom den tekniske og den utførende delen av en tjeneste','kartlegge hva en kunde trenger ved å spørre, lytte og bekrefte'],
    punkter: [
      '<b>Service</b> betyr å levere en <b>tjeneste</b>. En tjeneste består av en <b>kjernetjeneste</b> og <b>tilleggstjenester</b>.',
      'Kjernetjenesten er det kunden betaler for: <b>transporten fra A til B</b>, <b>sorteringen</b> på terminalen eller <b>ordreplukket</b> på lageret.',
      'Tilleggstjenestene gjør tjenesten bedre, for eksempel sporing, informasjon om forsinkelser, god plass i bussen og myk kjøring.',
      'Tilleggstjenestene har en <b>teknisk del</b> (utstyret: rent kjøretøy, WiFi, sporingssystem) og en <b>utførende del</b> (hvordan du oppfører deg og gjør jobben).',
      '<b>Støttetjenester</b> er alt som skjer bak kulissene: ruteplanlegging, verksted, opplæring, kundesenter og regnskap. Til sammen blir dette et <b>tjenesteleveransesystem</b>.',
      'Kunden blir fornøyd når tjenesten minst svarer til <b>forventningene</b>. Blir de ikke oppfylt, blir kunden misfornøyd – selv om transporten gikk som den skulle.',
      'For å <b>kartlegge kundens behov</b> spør du (åpne spørsmål: «Hva trenger du?»), lytter, gjentar det kunden har sagt, og bekrefter hva dere er enige om – gjerne skriftlig.',
      'Kundens <b>krav til utførelse</b> kan være levering innen et tidspunkt, bæring inn, at varen ikke må stå kaldt, eller at sjåføren ringer før levering.'
    ],
    ndla: [N.emne, N.kvalitet, N.test],
    arbeidsbok: '3.1–3.10 (flervalg)',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Det kunden husker', tekst:['Kunden husker sjelden at pakken kom fram. Det er jo det de har betalt for.','Kunden husker at sjåføren smilte, bar pakken inn og sa fra at han ville bli ti minutter forsinket.','Det er de små tingene du gjør, som gjør bedriften din annerledes enn konkurrenten.'], sporsmal:['Når fikk du sist veldig god service? Hva gjorde personen?','Når fikk du dårlig service, og hva burde vært gjort annerledes?'], handling:'Legg merke til én person som gir deg god service denne uka, og skriv ned hva hen gjorde.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: service', kort:[
        ['Service','Å levere en tjeneste til en kunde.'],
        ['Tjeneste','Noe du gjør for en kunde, for eksempel transport, sortering eller lagring.'],
        ['Kjernetjeneste','Det kunden først og fremst betaler for, for eksempel transporten fra A til B.'],
        ['Tilleggstjeneste','Noe ekstra som gjør tjenesten bedre, for eksempel sporing eller informasjon.'],
        ['Teknisk del','Utstyret og de fysiske forholdene i tjenesten, for eksempel et rent kjøretøy.'],
        ['Utførende del','Hvordan du som ansatt oppfører deg og gjør jobben.'],
        ['Støttetjeneste','Arbeid bak kulissene, for eksempel ruteplanlegging og verksted.'],
        ['Tjenesteleveransesystem','Kjernetjeneste, tilleggstjenester og støttetjenester til sammen.'],
        ['Forventning','Det kunden regner med å få.'],
        ['Kartlegge behov','Å finne ut hva kunden trenger ved å spørre, lytte og bekrefte.'],
        ['Åpent spørsmål','Spørsmål som ikke kan besvares med ja eller nei, for eksempel «Hva trenger du?».'],
        ['Krav til utførelse','Hvordan kunden vil at jobben skal gjøres, for eksempel tidspunkt eller bæring inn.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Kjerne og tillegg', sp:[
        { q:'Hva er kjernetjenesten ved godstransport?', a:['Sporing på nett','Transporten av godset fra A til B','Kaffe i bilen','En hyggelig sjåfør'], r:1, f:'Kjernetjenesten er det kunden først og fremst betaler for.' },
        { q:'Hva er kjernetjenesten på et lager?', a:['Ordreplukk etter bestillingen','Parkering','Lunsj til de ansatte','Reklame'], r:0, f:'På et lager er plukk av riktige varer kjernen i tjenesten.' },
        { q:'Hvilken er en tilleggstjeneste?', a:['Sporingsinformasjon til mottakeren','Selve transporten','Selve sorteringen','Selve plukket'], r:0, f:'Sporing gjør tjenesten bedre, men er ikke kjernen.' },
        { q:'Hva er et eksempel på den utførende delen av en tjeneste?', a:['WiFi i bussen','At sjåføren er høflig og kjører mykt','Leselys','Toalett om bord'], r:1, f:'Den utførende delen handler om hvordan du oppfører deg og gjør jobben.' },
        { q:'Hva er en støttetjeneste?', a:['Ruteplanlegging','Myk kjøring','Smil','Bærehjelp'], r:0, f:'Støttetjenester skjer bak kulissene.' },
        { q:'Hva er et åpent spørsmål?', a:['«Vil du ha kvittering?»','«Hva trenger du hjelp til?»','«Er det denne pakken?»','«Skal den til Sandnes?»'], r:1, f:'Åpne spørsmål kan ikke besvares med ja eller nei, og gir mer informasjon.' }
      ]},
      { type:'sort', id:'t1-s1', nivaa:1, tittel:'Teknisk eller utførende?', instr:'Sorter tilleggstjenestene.', kat:['Teknisk del','Utførende del'], items:[
        ['Rent og ryddig førerhus',0,'Fysiske forhold.'],
        ['Sporingssystem på nett',0,'Teknisk utstyr.'],
        ['Bakløfter som virker',0,'Utstyret fungerer.'],
        ['Varme i bussen',0,'Fysisk komfort.'],
        ['Sjåføren hilser og smiler',1,'Hvordan du oppfører deg.'],
        ['Sjåføren ringer og sier fra om forsinkelse',1,'Hvordan du gjør jobben.'],
        ['Myk kjøring',1,'Kjørestilen din.'],
        ['Hjelp til å bære pakken inn',1,'Det du gjør for kunden.']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Service i praksis', sp:[
        { q:'Pakken kommer fram til riktig tid, men sjåføren kaster den på trappa og går. Hva har sviktet?', a:['Kjernetjenesten','Den utførende delen av tilleggstjenestene','Støttetjenestene','Ingenting'], r:1, f:'Transporten gikk som den skulle, men oppførselen ga dårlig service.' },
        { q:'En kunde ringer Ryfylke Nærfrakt og vil sende en pall. Hvilket spørsmål kartlegger behovet best?', a:['«Når må pallen være framme, og er det noe spesielt vi må ta hensyn til?»','«Vil du sende den?»','«Har du penger?»','«Er det en stor pall?»'], r:0, f:'Åpne og konkrete spørsmål gir deg informasjonen du trenger.' },
        { q:'En kunde sier: «Varene må ikke fryse.» Hva er dette?', a:['Et krav til utførelse','En støttetjeneste','En klage','En kjernetjeneste'], r:0, f:'Kunden sier hvordan jobben skal gjøres.' },
        { q:'Bussen er ren og ny, men sjåføren er sur og kjører rykkete. Hva skjer med passasjerenes opplevelse?', a:['Den blir dårlig, fordi den utførende delen svikter','Den blir god, fordi bussen er ny','Den påvirkes ikke','Den blir god, fordi bussen kom fram'], r:0, f:'Den tekniske delen kan ikke veie opp for dårlig oppførsel.' },
        { q:'Hvorfor bør du gjenta det kunden har bestilt?', a:['For å vise at du har forstått, og for å unngå misforståelser','For å kaste bort tid','Fordi kunden ikke hører','Det bør du ikke'], r:0, f:'Å bekrefte er en del av å kartlegge behovet.' },
        { q:'Verkstedet på terminalen sørger for at alle biler har gyldig EU-kontroll. Hva slags tjeneste er det?', a:['Støttetjeneste','Kjernetjeneste','Utførende del','Ingen tjeneste'], r:0, f:'Verkstedet jobber bak kulissene slik at kjernetjenesten kan leveres.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder servicen', sp:[
        { q:'To transportfirma har samme pris og samme leveringstid. Hva avgjør trolig hvem kunden velger neste gang?', a:['Tilleggstjenestene – særlig hvordan sjåførene og kundeservicen oppfører seg','Fargen på bilene','Hvem som har flest biler','Ingenting, det er tilfeldig'], r:0, f:'Når kjernetjenesten er lik, blir tilleggstjenestene det som skiller.' },
        { q:'Hvorfor kan en kunde være misfornøyd selv om alt gikk etter avtalen?', a:['Fordi forventningene var høyere enn det avtalen sa, for eksempel om informasjon og oppførsel','Fordi kunder alltid er misfornøyde','Fordi avtalen var ugyldig','Det kan ikke skje'], r:0, f:'Tilfredshet handler om forventninger, ikke bare om avtalen.' },
        { q:'Hva er den beste måten å finne ut hvilke tilleggstjenester kundene ønsker?', a:['Spørre kundene og følge med på tilbakemeldinger og klager','Gjette','Kopiere en konkurrent uten å spørre','Tilby alt gratis'], r:0, f:'Kundene vet best hva de trenger. Klager er gratis informasjon.' },
        { q:'Hvorfor er støttetjenestene viktige for kunden, selv om kunden ikke ser dem?', a:['Fordi feil i planlegging, verksted eller opplæring fører til forsinkelser og feil som kunden merker','Fordi de er billige','Fordi de er synlige','De er ikke viktige'], r:0, f:'Hele systemet må fungere for at kunden skal bli fornøyd.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Lag en tjenestetabell', q:'Velg en jobb: godssjåfør, terminalarbeider eller lagermedarbeider. Lag en tabell over tjenesten med kjernetjeneste, teknisk del, utførende del og støttetjenester.', punkter:[
        'Kjernetjenesten i jobben',
        'Minst tre eksempler på den tekniske delen',
        'Minst tre eksempler på den utførende delen',
        'Minst tre støttetjenester',
        'Hvilket punkt du tror betyr mest for kunden, og hvorfor'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Regler for god kundebehandling',
    kort: 'Kroppsspråk, blikk, stemme og utseende – og hvordan du kommuniserer med kunder på telefon, e-post og SMS.',
    bok: 'Læreboka 3.2 (s. 77–78)',
    mal: ['bruke kroppsspråk, blikk og stemme bevisst i møte med kunder','forklare hvorfor førsteinntrykket betyr mye','skrive korte, høflige og tydelige meldinger til kunder'],
    punkter: [
      'Når vi møter noen ansikt til ansikt, legger vi mest merke til <b>kroppsspråket</b> og det vi ser. Det du sier, betyr mindre enn du tror.',
      '<b>Ren arbeidsklær og god hygiene</b> regner kundene som en selvfølge. Det motsatte legger de merke til med en gang.',
      'Se kunden i øynene, vis at du er oppmerksom, og ha en <b>åpen kroppsholdning</b> – ikke armene i kors.',
      'Tilpass deg kunden: Har kunden det travelt, er du rask. Er kunden usikker, tar du deg tid.',
      'Snakk <b>tydelig</b>. Et lyst og vennlig stemmeleie oppfattes som blidere enn et mørkt og flatt.',
      'På <b>telefon</b> forsvinner kroppsspråket. Da må stemmen gjøre jobben. Si hvem du er og hvor du ringer fra.',
      'I <b>e-post og SMS</b> er du bedriftens ansikt. Skriv kort og høflig, med hilsen og navn. Vær forsiktig med emojier og forkortelser – de kan misforstås.',
      'Hold deg <b>profesjonell</b> også når kunden er sint: lytt, beklag at det har skjedd, og si hva du skal gjøre.'
    ],
    ekstra: NOR('I norsk øver du på å skrive e-post og meldinger til kunder og på å tilpasse språket til mottakeren.', 't1'),
    ndla: [N.godssjafor, N.ekstern, N.epost, N.norskTLL],
    arbeidsbok: 'Begrepstestingsoppgavene i kapittel 3',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Sju sekunder', tekst:['Mange sier at vi danner oss et førsteinntrykk av et annet menneske på noen få sekunder.','Det er ikke rettferdig, men det er slik det er. Kunden vet ikke at du har hatt en lang dag.','Den gode nyheten: Et smil, et blikk og et «hei» koster ingenting og virker hver gang.'], sporsmal:['Hvilket inntrykk tror du at du gir når du kommer inn i et rom?','Hva kan du gjøre annerledes når du er sliten eller i dårlig humør?'], handling:'Øv på å hilse med blikk, smil og et tydelig «hei» til tre personer i dag.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: kundebehandling', kort:[
        ['Kroppsspråk','Det du «sier» med kroppen: holdning, ansikt, hender og blikk.'],
        ['Åpen kroppsholdning','Rett rygg, armene ned og vendt mot den du snakker med.'],
        ['Blikkontakt','Å se den andre i øynene og vise at du følger med.'],
        ['Førsteinntrykk','Det første inntrykket en kunde får av deg og bedriften.'],
        ['Stemmeleie','Hvor lyst eller mørkt du snakker.'],
        ['Ikke-verbal kommunikasjon','Kommunikasjon uten ord, for eksempel kroppsspråk og utseende.'],
        ['Profesjonell','Saklig, høflig og pålitelig i jobben, også når det er vanskelig.'],
        ['Ekstern kommunikasjon','Kommunikasjon med folk utenfor bedriften, som kunder og leverandører.'],
        ['Intern kommunikasjon','Kommunikasjon med kolleger i bedriften.'],
        ['Emoji','Lite bilde i en melding som viser følelser. Kan misforstås i jobbsammenheng.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Kroppsspråk og stemme', sp:[
        { q:'Hva legger kunder mest merke til når de står ansikt til ansikt med deg?', a:['Kroppsspråket og det de ser','Bare ordene du bruker','Hvilken bil du kjører','Hvor gammel du er'], r:0, f:'Det ikke-verbale betyr mye for inntrykket.' },
        { q:'Hva er en åpen kroppsholdning?', a:['Armene i kors','Rett rygg, armene ned og vendt mot kunden','Ryggen til kunden','Hendene i lommene'], r:1, f:'En åpen holdning viser at du er interessert.' },
        { q:'Hva bør du gjøre med blikket når du snakker med en kunde?', a:['Se ned i bakken','Se kunden i øynene','Se på mobilen','Se på klokka'], r:1, f:'Blikkontakt viser at du er oppmerksom.' },
        { q:'Hva forsvinner når du snakker med en kunde på telefon?', a:['Kroppsspråket','Stemmen','Ordene','Navnet ditt'], r:0, f:'Da må stemmen og ordene gjøre jobben.' },
        { q:'Hvorfor bør du være forsiktig med emojier i e-post til kunder?', a:['De kan misforstås og virke uprofesjonelle','De er ulovlige','De koster penger','De blir slettet'], r:0, f:'Det som er morsomt for deg, kan virke rart eller frekt for kunden.' },
        { q:'Hva regner kundene som en selvfølge?', a:['Rene arbeidsklær og god hygiene','Gratis kaffe','Rabatt','At du synger'], r:0, f:'Kundene legger merke til det hvis det mangler.' }
      ]},
      { type:'match', id:'t2-m1', nivaa:2, tittel:'Bedre måte å si det på', instr:'Koble den uheldige setningen med en mer profesjonell versjon.', par:[
        ['«Det er ikke min jobb.»','«Det kan jeg ikke svare på, men jeg skal finne ut hvem som kan.»'],
        ['«Du må bare vente.»','«Det tar dessverre rundt 20 minutter til. Jeg sier fra når vi er klare.»'],
        ['«Den har du bestilt feil.»','«Her står det en annen vare. Skal vi se på bestillingen sammen?»'],
        ['«Ikke mas, vi gjør så godt vi kan.»','«Jeg forstår at det er irriterende. Vi gjør alt vi kan for å løse det.»'],
        ['«Hei! Pakka kommer kanskje i morra ;)»','«Hei! Pakken din kommer i morgen mellom 10 og 14. Hilsen Ryfylke Nærfrakt»']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Kundemøter i praksis', sp:[
        { q:'En kunde kommer stresset inn på terminalen og skal bare hente en pakke. Hva gjør du?', a:['Ekspederer kunden raskt og effektivt','Forteller om alle tilbudene dere har','Ber kunden vente til du er ferdig med kaffen','Snakker lenge om været'], r:0, f:'Tilpass deg kunden. Har kunden det travelt, er du rask.' },
        { q:'Du leverer gods og står med armene i kors mens kunden sjekker pallen. Hvilket signal gir du?', a:['At du er utålmodig eller avvisende','At du er interessert','At du er glad','Ingenting'], r:0, f:'Lukket kroppsholdning kan oppfattes negativt.' },
        { q:'Du ringer en kunde for å avtale levering. Hva sier du først?', a:['Navnet ditt og hvilket firma du ringer fra','«Hvem er dette?»','«Når er du hjemme?»','Ingenting, du venter'], r:0, f:'Kunden må vite hvem som ringer.' },
        { q:'En kunde er sint fordi leveransen er forsinket. Hva er riktig rekkefølge?', a:['Lytte, beklage at det har skjedd, og fortelle hva du gjør nå','Forklare at det ikke er din feil','Avbryte og gå','Bli sint tilbake'], r:0, f:'Lytt først. En sint kunde vil bli hørt.' },
        { q:'Hvilken SMS til en kunde er mest profesjonell?', a:['«Hei! Leveringen din kommer i dag mellom 12 og 14. Hilsen Lars, Ryfylke Nærfrakt»','«kommer snart»','«Hei!! ;) pakka di kommer kanskje»','«Er du hjemme eller?»'], r:0, f:'Kort, tydelig, høflig – og med navn og firma.' },
        { q:'Hvorfor bør du ha rene arbeidsklær når du leverer gods?', a:['Fordi du representerer bedriften, og kunden legger merke til det','Fordi det er pent på bilder','Fordi det er påbudt i vegtrafikkloven','Det spiller ingen rolle'], r:0, f:'Du er bedriftens ansikt utad.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder kommunikasjonen', sp:[
        { q:'Hvorfor kan en e-post bli oppfattet som mer negativ enn det du mente?', a:['Fordi mottakeren ikke ser ansiktet eller hører stemmen din, og leser ut fra sitt eget humør','Fordi e-post alltid er negativ','Fordi tekst er dyrt','Det kan ikke skje'], r:0, f:'Uten kroppsspråk blir ordvalget ekstra viktig.' },
        { q:'En kollega sier: «Det viktigste er at jobben blir gjort, ikke hvordan jeg ser ut.» Hva er den beste motforestillingen?', a:['Kunden bedømmer bedriften ut fra det de ser, og et dårlig inntrykk kan gjøre at de velger en konkurrent neste gang','Han har helt rett','Utseende er ulovlig å vurdere','Bare sjefer må se ordentlige ut'], r:0, f:'Jobben er både kjernetjenesten og hvordan du opptrer.' },
        { q:'Hva er den beste måten å avslutte en samtale med en misfornøyd kunde på?', a:['Oppsummere hva dere har avtalt, og si når kunden hører fra dere igjen','Si «ha det» og legge på','Love alt kunden vil ha','Be kunden ringe en annen gang'], r:0, f:'Tydelige avtaler gir trygghet og viser profesjonalitet.' },
        { q:'Hvorfor er det lurt å skrive mer formelt til en ny kunde enn til en kollega?', a:['Fordi du ikke kjenner kunden, og du representerer bedriften overfor folk utenfor','Fordi kolleger ikke kan lese','Fordi formelt språk er raskere','Det er ikke lurt'], r:0, f:'Språket skal tilpasses mottakeren og situasjonen.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:2, tittel:'Skriv til kunden', q:'Leveransen til en fast kunde av Ryfylke Nærfrakt blir to timer forsinket på grunn av stengt veg. Skriv en kort e-post eller SMS til kunden.', punkter:[
        'Hilsen og hvem som skriver',
        'Hva som har skjedd, kort og tydelig',
        'Ny forventet leveringstid',
        'En beklagelse uten å skylde på andre',
        'Hvordan kunden kan ta kontakt'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Service i forsyningskjeden og ved godstransport',
    kort: 'Hvordan hvert ledd i forsyningskjeden gir service til neste ledd, hva en transportavtale er, og hva godskunden forventer.',
    bok: 'Læreboka 3.3 og 3.7 (s. 78–80 og 91–93)',
    mal: ['forklare hvordan hvert ledd i forsyningskjeden gir service til neste ledd','forklare hva en transportavtale er, og hvem som er partene','beskrive hva en godskunde forventer, og hva du gjør når noe går galt'],
    punkter: [
      'En pakke fra en nettbutikk går gjennom mange hender: <b>distribusjonssjåfør</b> henter, <b>logistikkoperatør</b> sorterer på avsenderterminalen, <b>linjesjåfør</b> kjører til mottakerterminalen, ny sortering, og til slutt leverer en distribusjonssjåfør hjem til kunden.',
      'Hvert ledd må gi god service til <b>neste ledd</b>. Kollegene dine er dine <b>internkunder</b>.',
      'En <b>transportavtale</b> er en avtale mellom <b>avsender</b> og <b>fraktfører</b> om å frakte gods til en <b>mottaker</b>. Når godset er levert, overtar mottakeren og kvitterer.',
      'Godskunden blir fornøyd når <b>kjernetjenesten</b> følger avtalen, kjøretøy og terminaler fungerer, og alle som møter kunden, opptrer <b>profesjonelt</b>.',
      'Mange kunder kjøper et <b>transportprodukt</b> med ekstra tjenester, for eksempel levering over natta med tidsgaranti, forsikring, levering på døra og sporing.',
      'Ofte er det bare når <b>sjåføren leverer</b> at kunden møter transportfirmaet. Da er du hele bedriftens ansikt.',
      'Skjer det noe som gjør at godset ikke kommer fram som avtalt, er <b>informasjon så tidlig som mulig</b> den viktigste servicen du kan gi.'
    ],
    ekstra: NOR('I norsk lærer du å skrive avviksmelding og rapport, slik at andre i kjeden forstår hva som har skjedd.', 't2'),
    ndla: [N.gods, N.godssjafor, N.kvalitet],
    arbeidsbok: '3.12 og 3.33',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Du er ett ledd i en lang kjede', tekst:['En pakke til Hammerfest kan gå gjennom ti par hender før den kommer fram.','Gjør ett ledd en feil, merker kunden det – selv om alle de andre gjorde jobben perfekt.','Derfor er det ingen jobb i kjeden som er uviktig. Heller ikke din.'], sporsmal:['Hvem er neste ledd etter deg i jobben eller i praksis?','Hva trenger de fra deg for å gjøre en god jobb?'], handling:'Spør en kollega i neste ledd hva du kan gjøre for å gjøre jobben deres lettere.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: kjeden', kort:[
        ['Forsyningskjede','Alle leddene en vare går gjennom fra råvare til kunde.'],
        ['Internkunde','En kollega som tar over arbeidet etter deg.'],
        ['Sluttkunde','Den som til slutt mottar og bruker varen.'],
        ['Avsender','Den som sender godset.'],
        ['Mottaker','Den som skal ha godset.'],
        ['Fraktfører','Den som påtar seg å frakte godset mot betaling.'],
        ['Transportavtale','Avtale mellom avsender og fraktfører om frakt av gods til en mottaker.'],
        ['Distribusjonssjåfør','Sjåfør som henter og leverer gods lokalt.'],
        ['Linjetransport','Transport mellom terminaler, ofte om natta.'],
        ['Tidsgaranti','Løfte om at godset kommer fram innen et bestemt tidspunkt.'],
        ['Avvik','Noe som ikke går som planlagt, for eksempel forsinkelse eller skade.']
      ]},
      { type:'order', id:'t3-o1', nivaa:1, tittel:'Pakkens reise', instr:'Sett leddene i riktig rekkefølge for en pakke fra en nettbutikk i Oslo til en kunde i Stavanger.', steg:[
        'Nettbutikken pakker varen og bestiller frakt',
        'Distribusjonssjåfør henter pakken i Oslo',
        'Pakken sorteres på avsenderterminalen',
        'Linjebil kjører pakken til terminalen i Stavanger',
        'Pakken sorteres på mottakerterminalen',
        'Distribusjonssjåfør leverer pakken til kunden'
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Transportavtalen', sp:[
        { q:'Hvem inngår en transportavtale?', a:['Avsender og fraktfører','Mottaker og politiet','Sjåfør og verksted','Kunde og bank'], r:0, f:'Avtalen gjelder frakt av gods til en mottaker.' },
        { q:'Hva er en fraktfører?', a:['Den som påtar seg å frakte gods mot betaling','Den som kjøper varen','Den som lager varen','En type pall'], r:0, f:'Fraktføreren har ansvar for godset under transporten.' },
        { q:'Hva er en internkunde?', a:['En kollega som tar over arbeidet etter deg','En kunde som bor i nærheten','En sjef','En leverandør'], r:0, f:'Du gir service til kollegene i neste ledd.' },
        { q:'Hva er den viktigste servicen når godset blir forsinket?', a:['Å informere kunden så tidlig som mulig','Å vente og se','Å gi kunden rabatt uten å si noe','Å skylde på vegvesenet'], r:0, f:'Tidlig informasjon gjør at kunden kan planlegge.' },
        { q:'Når er kunden ofte i direkte kontakt med transportfirmaet?', a:['Når sjåføren leverer godset','Når bilen står på terminalen','Når regnskapet føres','Når bilen er på verkstedet'], r:0, f:'Da er sjåføren bedriftens ansikt.' },
        { q:'Hva skjer med avsenderen når godset er levert til mottakeren?', a:['Avsenderen trer ut, og mottakeren overtar og kvitterer','Avsenderen må hente godset','Ingenting','Avsenderen må betale på nytt'], r:0, f:'Mottakeren tar over når godset er framme.' }
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Godskunden', sp:[
        { q:'En kunde har kjøpt levering over natta med tidsgaranti. Linjebilen blir sperret av et ras. Hva gjør du som sjåfør?', a:['Melder fra til terminalen med en gang, slik at kunden kan få beskjed tidlig','Venter til raset er ryddet før du sier noe','Kjører en farlig omvei for å rekke det','Slår av telefonen'], r:0, f:'Tidlig informasjon er viktigst. Sikkerheten kommer alltid først.' },
        { q:'Du oppdager at en pall er skadet når du laster bilen. Hva er god service til internkunden og sluttkunden?', a:['Melde avvik og sette pallen til side i stedet for å sende den videre','Snu pallen så skaden ikke synes','Sende den og håpe kunden ikke ser det','Kaste pallen'], r:0, f:'Skadet gods skal stoppes og meldes, ikke skjules.' },
        { q:'Hvilken tilleggstjeneste gjør at mottakeren kan følge pakken underveis?', a:['Sporing med sendingsnummer','Forsikring','Bæring','Kvittering'], r:0, f:'Sporing gir kunden informasjon om hvor pakken er.' },
        { q:'En kunde kvitterer for en pakke, men sier at esken ser bulket ut. Hva gjør du?', a:['Noterer skaden på kvitteringen sammen med kunden','Sier at det ikke er din feil','Tar pakken med tilbake uten å si noe','Ber kunden klage til nettbutikken'], r:0, f:'Skader skal dokumenteres ved levering.' },
        { q:'Hvorfor er det viktig at terminalarbeideren sorterer riktig, selv om hen aldri møter kunden?', a:['Feil sortering gjør at pakken havner feil sted, og kunden blir misfornøyd','Det spiller ingen rolle','Fordi sjåføren retter opp alt','Fordi kunden aldri merker det'], r:0, f:'Alle ledd påvirker hva kunden opplever.' },
        { q:'Ryfylke Nærfrakt har avtalt levering kl. 08 hos en byggevarehandel. Sjåføren kommer kl. 09:30 uten å ha sagt fra. Hva har sviktet mest?', a:['Informasjonen til kunden','Kjøretøyet','Støttetjenestene','Fraktbrevet'], r:0, f:'Selv om forsinkelsen kan ha en god grunn, burde kunden fått beskjed.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder kjeden', sp:[
        { q:'Hvorfor er det lurt å behandle kolleger som internkunder?', a:['Fordi feil som sendes videre i kjeden, til slutt rammer sluttkunden','Fordi kolleger betaler deg','Fordi det er påbudt i loven','Det er ikke lurt'], r:0, f:'Kvaliteten i hvert ledd bestemmer kvaliteten kunden får.' },
        { q:'En nettbutikk klager på mange skadde pakker. Hvordan finner Ryfylke Nærfrakt ut hvor feilen skjer?', a:['Ved å se på avviksmeldinger fra hvert ledd i kjeden','Ved å skylde på nettbutikken','Ved å bytte alle sjåførene','Ved å slutte å kjøre for nettbutikken'], r:0, f:'Gode avviksmeldinger gjør det mulig å finne og rette feilen.' },
        { q:'Hva er den beste vurderingen av å love en kunde «alt kommer i morgen» uten å vite det sikkert?', a:['Det er dårlig service, fordi brutte løfter gir mer misnøye enn ærlig informasjon','Det er god service, fordi kunden blir glad','Det har ingen betydning','Det er påbudt'], r:0, f:'Det er bedre å love litt mindre og holde det.' },
        { q:'Hvorfor kan det være fornuftig for en godskunde å betale ekstra for tidsgaranti?', a:['Fordi kunden får større sikkerhet for at godset kommer i tide når det er viktig','Fordi godset blir lettere','Fordi da trengs ingen fraktbrev','Det er aldri fornuftig'], r:0, f:'Kunden kjøper trygghet når tid er avgjørende.' }
      ]},
      { type: 'quiz', id: 't3-q4', nivaa: 2, tittel: '3D-oppdrag: Fra merd til middag', vis: `<p style="margin:0 0 10px">Åpne forsyningskjeden i 3D og se på alle fire strømmene før du svarer.</p><a class="btn yellow" href="../3d/forsyningskjede/">Åpne forsyningskjeden i 3D →</a>`,
      sp: [
        { q: "Hvilken veg går pengestrømmen i en forsyningskjede?", a: ["Fra leverandøren til kunden", "Fra kunden og bakover til leverandørene", "Bare mellom butikk og grossist", "Samme veg som varene"], r: 1, f: "Kunden betaler i butikken. Derfra går pengene bakover, ledd for ledd." },
        { q: "En butikk er nesten tom for fersk laks. Hvilken strøm setter påfyllingen i gang?", a: ["Varestrømmen", "Pengestrømmen", "Informasjonsstrømmen", "Returstrømmen"], r: 2, f: "Butikken sender en bestilling. Først da settes varer og biler i bevegelse." },
        { q: "Hva hører til returstrømmen?", a: ["Tomme paller og bur som skal brukes igjen", "Fraktbrevet til neste sending", "Betaling med faktura", "Fersk laks til butikken"], r: 0, f: "Lastbærere, emballasje og feilvarer går tilbake i kjeden." },
        { q: "Det er feil på et parti laks. Hva gjør at butikken kan finne ut hvilke kasser det gjelder?", a: ["Prisen på varen", "Fargen på kassa", "Navnet på sjåføren", "Partinummeret på etiketten"], r: 3, f: "Med partinummeret kan varen spores ett ledd tilbake og ett ledd fram." }
      ] },
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Pallen som manglet', intro:'Du er sjåfør i Ryfylke Nærfrakt og skal levere seks paller til en byggevarehandel i Sandnes. På terminalen ser du at bare fem paller står klare. Kunden venter på alle seks i dag.', steg:[
        { q:'Hva gjør du først?', valg:[
          { t:'Sjekker fraktbrevet og spør terminalen hvor den sjette pallen er', ok:true, f:'Riktig. Finn ut hva som har skjedd før du gjør noe annet.' },
          { t:'Kjører med fem og sier ingenting', ok:false, f:'Da får kunden en overraskelse, og avviket blir større.' },
          { t:'Venter til i morgen', ok:false, f:'Da blir alle seks forsinket.' }
        ]},
        { q:'Den sjette pallen kommer først med kveldsbilen. Hva gjør du nå?', valg:[
          { t:'Gir kunden beskjed før du kjører, og avtaler når den siste pallen kommer', ok:true, f:'Riktig. Tidlig informasjon gjør at kunden kan planlegge.' },
          { t:'Sier fra når du står på kundens tomt', ok:false, f:'Det er for sent for kunden å planlegge.' },
          { t:'Lar kundeservice ta det neste uke', ok:false, f:'Kunden trenger beskjed i dag.' }
        ]},
        { q:'Hva gjør du ved levering?', valg:[
          { t:'Leverer fem paller, noterer avviket på fraktbrevet og bekrefter avtalen om den siste', ok:true, f:'Riktig. Avviket blir dokumentert og avtalen bekreftet.' },
          { t:'Får kunden til å kvittere for seks', ok:false, f:'Da blir dokumentasjonen feil.' },
          { t:'Leverer uten å si noe om den siste pallen', ok:false, f:'Det skaper usikkerhet og misnøye.' }
        ]},
        { q:'Hva gjør du etterpå?', valg:[
          { t:'Melder avviket internt, slik at terminalen kan finne ut hvorfor pallen ble liggende', ok:true, f:'Riktig. Slik unngår bedriften at det skjer igjen.' },
          { t:'Ingenting, det er ikke din feil', ok:false, f:'Du er en del av kjeden og kan bidra til forbedring.' },
          { t:'Klager på kollegene i lunsjen', ok:false, f:'Det løser ingenting.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Persontransport og uforutsette hendelser',
    kort: 'Hvordan en bussjåfør forbereder seg, gir god service på turen, og hva du gjør ved forsinkelser, sykdom og berusede passasjerer.',
    bok: 'Læreboka 3.4 og 3.5 og «berusede passasjerer» i 3.6 (s. 80–85 og 91)',
    mal: ['beskrive hvordan en sjåfør forbereder kjøretøyet og seg selv før en tur','forklare hvorfor informasjon er den viktigste servicen ved forsinkelser','vurdere hva du gjør ved sykdom eller berusede passasjerer om bord'],
    punkter: [
      'Hver passasjer har sitt eget <b>transportbehov</b>. En god sjåfør prøver å dekke behovene til så mange som mulig.',
      'En profesjonell sjåfør bruker en <b>sjekkliste</b> før turen: Bussen er ren, ingen gjenglemte ting, toalett og utstyr er i orden, rutetider er tilgjengelige, billettmaskinen virker – og kjøretøyet er i forsvarlig teknisk stand.',
      'Møt opp i god tid, i ren uniform, og møt hver passasjer med et smil. Legg merke til hvem som trenger ekstra hjelp, for eksempel en som ikke snakker norsk.',
      'Under kjøringen er du konsentrert, holder god avstand og kjører mykt. Gi informasjon når trafikken tillater det.',
      '<b>Uforutsette hendelser</b> kan være stengte veger, innstilte ferjer, kø, uvær og ulykker. Da er <b>informasjon</b> den viktigste tilleggstjenesten du kan gi. Kjenn til alternative ruter.',
      'Ved <b>akutt sykdom</b> om bord: Stopp på et trygt sted, ring <b>113</b> og følg rådene. Er personen bevisstløs og puster, legges hen i <b>sideleie</b>. Mer om førstehjelp i kap 8.',
      'Et transportselskap kan <b>avvise</b> sterkt berusede passasjerer som kan være til fare eller ulempe. Det er bedre å avvise ved påstigning enn å sette noen av underveis.',
      'Må en passasjer settes av, har selskapet ansvar for at personen kan ta vare på seg selv. Ellers må politiet varsles.'
    ],
    ndla: [N.uforutsett, N.personterm],
    arbeidsbok: 'Forklarings- og problemløsningsoppgavene i kapittel 3',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Rolig når andre ikke er det', tekst:['Når bussen står fast i en kø uten at noe skjer, blir passasjerene urolige. Alle ser på sjåføren.','En sjåfør som tar mikrofonen og forklarer hva som skjer, gjør hele bussen roligere.','Å vise ro og kontroll er en ferdighet du kan øve på.'], sporsmal:['Hvordan reagerer du når du ikke vet hva som skjer?','Hva hjelper deg å holde deg rolig?'], handling:'Tenk gjennom hva du ville sagt i mikrofonen hvis bussen sto fast i en tunnel i 20 minutter.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: persontransport', kort:[
        ['Transportbehov','Behovet for å komme seg fra ett sted til et annet.'],
        ['Sjekkliste','Liste over ting du kontrollerer før turen.'],
        ['Forsvarlig stand','At kjøretøyet er trygt og oppfyller kravene.'],
        ['Alkolås','Utstyr som hindrer at kjøretøyet starter hvis føreren har alkohol i blodet.'],
        ['Uforutsett hendelse','Noe som skjer uten forvarsel, for eksempel ras eller ulykke.'],
        ['Alternativ rute','En annen vei til målet når den vanlige er stengt.'],
        ['Sideleie','Stilling for en bevisstløs person som puster, slik at luftveiene holdes frie.'],
        ['113','Nødnummeret til ambulanse og medisinsk nødhjelp.'],
        ['Avvise','Å nekte en passasjer å bli med.'],
        ['Utvise','Å sette av en passasjer underveis.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Bussturen', sp:[
        { q:'Hva er den viktigste tilleggstjenesten når bussen blir forsinket?', a:['Informasjon til passasjerene','Gratis kaffe','Musikk','Raskere kjøring'], r:0, f:'Passasjerene vil vite hva som skjer og hvor lenge det varer.' },
        { q:'Hvilket nummer ringer du ved akutt sykdom om bord?', a:['110','112','113','1881'], r:2, f:'113 er nødnummeret for medisinsk nødhjelp.' },
        { q:'Hva bruker en profesjonell sjåfør før turen?', a:['En sjekkliste','Ingenting, han husker alt','Bare GPS','En kalender'], r:0, f:'Sjekklisten gjør at ingenting blir glemt.' },
        { q:'Når er det best å gi informasjon i mikrofonen?', a:['Når trafikken er oversiktlig og det er trygt','I tett bytrafikk','Når du kjører forbi','Aldri'], r:0, f:'Sikker kjøring kommer først.' },
        { q:'Hva kan et transportselskap gjøre med en sterkt beruset passasjer ved påstigning?', a:['Avvise passasjeren','Ingenting, alle må få bli med','Kreve dobbel pris','Ringe brannvesenet'], r:0, f:'Det er bedre å avvise ved påstigning enn å sette av underveis.' },
        { q:'Hva er et eksempel på en uforutsett hendelse?', a:['Stengt fjellovergang på grunn av snøfall','Fast avgangstid','Rutetabellen','Billettprisen'], r:0, f:'Uforutsette hendelser skjer uten forvarsel.' }
      ]},
      { type:'order', id:'t4-o1', nivaa:2, tittel:'Sjåførens morgen', instr:'Sett stegene i en fornuftig rekkefølge før og under en busstur.', steg:[
        'Kontrollerer at bussen er ren og at utstyret om bord er på plass',
        'Sjekker at kjøretøyet er i forsvarlig teknisk stand',
        'Møter opp på holdeplassen i god tid før avgang',
        'Hilser på passasjerene og tar seg av billettering',
        'Kontrollerer at bagasjen er trygt plassert og gir beskjed om setebelte',
        'Kjører ut og gir informasjon når trafikken er oversiktlig'
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Når noe skjer', sp:[
        { q:'Ferja er innstilt på grunn av uvær, og bussen må vente to timer. Hva gjør du?', a:['Informerer passasjerene om hva som skjer, hvor lenge det kan ta, og om det finnes alternativer','Sier ingenting og venter','Kjører hjem igjen uten å si noe','Ber passasjerene finne ut av det selv'], r:0, f:'Informasjon og kunnskap om alternativer er god service.' },
        { q:'En passasjer faller sammen og puster, men svarer ikke. Hva gjør du?', a:['Stopper trygt, ringer 113 og legger personen i sideleie','Kjører videre til neste holdeplass','Gir personen noe å drikke','Venter til personen våkner'], r:0, f:'Frie luftveier og nødhjelp er det viktigste.' },
        { q:'En passasjer virker skjelven og rotete, og forteller at han har diabetes. Han er våken. Hva kan du gjøre mens du venter på råd fra 113?', a:['Gi ham noe søtt å spise eller drikke','Gi ham ingenting','Si at han er full','Sette ham av'], r:0, f:'Ved føling (lavt blodsukker) hjelper sukker hvis personen er våken. Føling kan forveksles med beruselse.' },
        { q:'En beruset passasjer plager de andre på bussen. Snakking hjelper ikke. Hva er riktig?', a:['Utvise ham bare der han kan ta vare på seg selv, eller varsle politiet','Sette ham av midt på fjellet','La ham holde på','Kaste ham ut i fart'], r:0, f:'Selskapet har ansvar for at den som settes av, er trygg.' },
        { q:'Hvorfor møter en god sjåfør opp i god tid før avgang?', a:['Så passasjerene kan sette seg i ro, og billetteringen er ferdig før avgang','For å få lengre pause','For å slippe å kjøre','Det er ikke viktig'], r:0, f:'Det gir punktlig avgang og en roligere start.' },
        { q:'En passasjer forstår ikke norsk, men litt engelsk. Hva er god service?', a:['Gi viktig informasjon også på enkel engelsk, særlig hvis noe uventet skjer','Ignorere passasjeren','Snakke høyere norsk','Be passasjeren gå av'], r:0, f:'Tilpass kommunikasjonen til passasjeren.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder situasjonen', sp:[
        { q:'Hvorfor er det bedre å avvise en sterkt beruset passasjer ved påstigning enn å sette ham av underveis?', a:['Når passasjeren har løst billett, har selskapet påtatt seg ansvaret for å få ham fram','Fordi det er morsommere','Fordi billetten er ugyldig','Det er ikke bedre'], r:0, f:'Med en inngått transportavtale har passasjeren samme rettigheter som andre.' },
        { q:'Busselskapet har ikke plikt til å betale hotell når fjellovergangen er stengt. Hvorfor gjør noen selskaper det likevel?', a:['For å få fornøyde kunder som reiser med dem igjen','Fordi loven krever det','Fordi hotell er gratis','For å slippe å kjøre'], r:0, f:'God service ut over plikten kan gi lojale kunder.' },
        { q:'Hva er den største risikoen hvis sjåføren gir informasjon i mikrofonen i tett bytrafikk?', a:['Han mister konsentrasjonen, og det kan føre til en ulykke','Passasjerene hører ikke','Mikrofonen blir ødelagt','Det er ingen risiko'], r:0, f:'Trafikksikkerheten går foran informasjonen.' },
        { q:'Hvorfor bør en sjåfør kjenne til alternative ruter?', a:['For å kunne hjelpe passasjerene videre og gi riktig informasjon når vegen er stengt','For å kjøre raskere enn fartsgrensen','For å slippe bompenger','Det er ikke nødvendig'], r:0, f:'Kunnskap om alternativer er en del av god service.' }
      ]},
      { type:'case', id:'t4-case', nivaa:3, tittel:'Case: Stengt veg i Ryfylke', intro:'Du kjører ekspressbussen fra Stavanger mot Sauda. Det er fullt i bussen. Ved Hjelmeland får du melding om at vegen videre er stengt på grunn av et steinras. Ingen vet hvor lenge.', steg:[
        { q:'Hva gjør du først?', valg:[
          { t:'Stopper på et trygt sted og informerer passasjerene om det du vet', ok:true, f:'Riktig. Passasjerene trenger informasjon med en gang.' },
          { t:'Kjører videre for å se selv', ok:false, f:'Det kan være farlig og ulovlig.' },
          { t:'Venter med å si noe til du vet mer', ok:false, f:'Da blir passasjerene urolige og misfornøyde.' }
        ]},
        { q:'Hvem kontakter du?', valg:[
          { t:'Trafikkledelsen i selskapet for å få vite om alternativer og videre plan', ok:true, f:'Riktig. Støtteapparatet hjelper deg å løse situasjonen.' },
          { t:'Ingen', ok:false, f:'Du trenger hjelp fra støtteapparatet.' },
          { t:'Bare kona di', ok:false, f:'Trafikkledelsen må vite hva som skjer.' }
        ]},
        { q:'En eldre passasjer blir urolig fordi hun skal rekke en legetime. Hva gjør du?', valg:[
          { t:'Tar deg tid til å snakke med henne, og hjelper henne å ringe legekontoret', ok:true, f:'Riktig. Ekstra tid og omtanke er god service.' },
          { t:'Sier at hun må ordne det selv', ok:false, f:'Det er dårlig service.' },
          { t:'Lover at dere rekker det', ok:false, f:'Ikke lov noe du ikke kan holde.' }
        ]},
        { q:'Hvordan bør du gi ny informasjon?', valg:[
          { t:'Jevnlig, også når det ikke er noe nytt, slik at passasjerene vet at du følger med', ok:true, f:'Riktig. Jevnlig informasjon skaper trygghet.' },
          { t:'Bare når vegen åpner', ok:false, f:'Lange perioder uten informasjon gjør folk urolige.' },
          { t:'Bare til dem som spør', ok:false, f:'Alle trenger informasjonen.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Passasjerer og kunder med spesielle behov',
    kort: 'Hvordan du hjelper passasjerer med funksjonsnedsettelser, eldre, barn som reiser alene og andre som trenger ekstra hjelp.',
    bok: 'Læreboka 3.6 (s. 85–91)',
    mal: ['nevne grupper som kan ha spesielle behov under transport','beskrive konkret hvordan du hjelper blinde, døve, rullestolbrukere, eldre og barn som reiser alene','spørre om noen trenger hjelp på en respektfull måte'],
    punkter: [
      'Mange grupper kan trenge ekstra hjelp: passasjerer med <b>fysisk funksjonsnedsettelse</b>, stokk, krykker, rullator eller <b>rullestol</b>, <b>blinde og svaksynte</b>, <b>døve og hørselshemmede</b>, personer med <b>utviklingshemning</b>, <b>eldre</b>, <b>barn som reiser alene</b> og foreldre med barnevogn.',
      '<b>Spør</b> om personen vil ha hjelp. Ikke ta for gitt at alle med stokk eller rullestol trenger hjelp – mange klarer seg selv og vil helst gjøre det.',
      '<b>Blinde og svaksynte</b> kjennes ofte igjen på hvit stokk. Gi beskjed om holdeplasser i god tid. Når du hjelper, er det <b>den blinde som tar deg i armen</b>. Legg vekslepenger og billett rett i hånda.',
      '<b>Døve</b> leser ofte på munnen. Stå 1–1,5 meter unna, i godt lys, se på personen og snakk tydelig uten å overdrive. Skriv på en lapp hvis det trengs. Teleslynge hjelper noen med høreapparat.',
      '<b>Rullestolbrukere</b> trenger ofte hjelp ved på- og avstigning, særlig der holdeplassen ikke er universelt utformet.',
      '<b>Eldre</b> trenger ofte mest av alt <b>tid</b> – og tydelig informasjon i god tid.',
      '<b>Barn som reiser alene</b> er sjåførens ansvar underveis. Sørg for at barnet blir hentet av riktig voksen, og ha telefonnummer til foresatte i begge ender.',
      'Personer med <b>utviklingshemning</b> trenger trygghet. Vær rolig, hold litt øye og hjelp når det trengs – og vær et godt eksempel for de andre passasjerene.'
    ],
    ndla: [N.personterm, N.uforutsett],
    arbeidsbok: '3.13',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Spør – ikke anta', tekst:['En mann med krykker kommer mot bussen. Du løper bort og tar ham i armen. Han blir irritert.','Han har gått med krykker i tjue år og klarer seg fint. Han ville bare blitt spurt.','Respekt er å la folk bestemme selv over sin egen kropp.'], sporsmal:['Hvordan føles det når noen hjelper deg uten at du har bedt om det?','Hvordan kan du spørre om noen trenger hjelp uten at det blir flaut?'], handling:'Øv på å formulere ett vennlig spørsmål du kan stille hvis du tror noen trenger hjelp.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: spesielle behov', kort:[
        ['Funksjonsnedsettelse','At en kroppsfunksjon ikke fungerer fullt ut, for eksempel syn, hørsel eller bevegelse.'],
        ['Universell utforming','At omgivelsene kan brukes av alle, for eksempel trinnfrie holdeplasser.'],
        ['Hvit stokk','Hjelpemiddel som viser at personen er blind eller svaksynt.'],
        ['Førerhund','Hund som hjelper en blind person å ta seg fram.'],
        ['Munnavlesing','Å forstå tale ved å se på munnen til den som snakker.'],
        ['Teleslynge','Anlegg som sender lyd direkte til høreapparater.'],
        ['Rullator','Gåstol med hjul.'],
        ['Utviklingshemning','Nedsatt evne til å lære og klare seg alene i samfunnet.'],
        ['Foresatt','Voksen som har ansvar for et barn.'],
        ['Selvhjulpen','At man klarer seg selv uten hjelp.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Hvem trenger hva?', sp:[
        { q:'Hva viser en hvit stokk?', a:['At personen er blind eller svaksynt','At personen er døv','At personen er turist','At personen er sjåfør'], r:0, f:'Hvit stokk er kjennetegnet for blinde og svaksynte.' },
        { q:'Hvem tar hvem i armen når du hjelper en blind person?', a:['Den blinde tar deg i armen','Du tar den blinde i armen','Ingen','Du bærer personen'], r:0, f:'Slik kjenner den blinde om dere går opp, ned eller svinger.' },
        { q:'Hva er den viktigste tilleggstjenesten for eldre passasjerer?', a:['Ekstra tid','Raskere kjøring','Høyere musikk','Billigere billett'], r:0, f:'Eldre trenger ofte mer tid til alt.' },
        { q:'Hva gjør du før du hjelper en passasjer med krykker?', a:['Spør om personen vil ha hjelp','Tar krykkene','Bærer personen','Ingenting'], r:0, f:'Mange er selvhjulpne. Spør først.' },
        { q:'Hvordan kan du gjøre det lettere for en døv å forstå deg?', a:['Stå i godt lys, se på personen og snakk tydelig','Rope høyt','Snu deg bort','Snakke veldig fort'], r:0, f:'Mange døve leser på munnen.' },
        { q:'Hvem har ansvar for et barn som reiser alene på bussen?', a:['Sjåføren','Barnet selv','De andre passasjerene','Ingen'], r:0, f:'Sjåføren må passe på at barnet kommer fram og blir hentet.' }
      ]},
      { type:'match', id:'t5-m1', nivaa:2, tittel:'Riktig hjelp', instr:'Koble passasjeren med god hjelp.', par:[
        ['Blind passasjer','Si fra om holdeplassen i god tid og legg billetten i hånda'],
        ['Døv passasjer','Se på personen i godt lys og skriv på lapp om nødvendig'],
        ['Rullestolbruker','Hjelp ved avstigning der holdeplassen ikke er tilrettelagt'],
        ['Eldre passasjer','Gi god tid og tydelig informasjon'],
        ['Barn som reiser alene','Sjekk at riktig voksen henter barnet'],
        ['Foreldre med barnevogn','Hjelp til å få vogna trygt inn og ut']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Spesielle behov i praksis', sp:[
        { q:'Et barn som reiser alene er framme, men ingen møter opp. Hva gjør du?', a:['Ringer foresatte på nummeret du har fått, og lar ikke barnet gå alene','Lar barnet gå hjem selv','Kjører videre med barnet uten å si noe','Ber en tilfeldig voksen ta seg av barnet'], r:0, f:'Barnet skal overleveres til riktig voksen.' },
        { q:'En rullestolbruker skal av på en holdeplass med høy kant. Hva gjør du?', a:['Spør hvordan hen vil ha hjelp, og hjelper trygt – eventuelt med hjelp fra andre','Sier at hen må gå av et annet sted','Lar hen klare seg selv','Kjører forbi'], r:0, f:'Spør og tilpass hjelpen til personen.' },
        { q:'En blind passasjer skal av på Jernbanetorget. Hva gjør du?', a:['Gir beskjed i god tid før holdeplassen','Sier ingenting','Stopper bare hvis hen ringer på','Sier det etter at dere har kjørt forbi'], r:0, f:'Blinde ser ikke skiltene og trenger informasjon.' },
        { q:'En døv passasjer spør deg om noe, og du forstår ikke svaret. Hva er best?', a:['Skrive på en lapp eller telefonen','Late som du forstår','Si «glem det»','Rope høyere'], r:0, f:'Skriftlig kommunikasjon er en god løsning.' },
        { q:'En passasjer med utviklingshemning blir urolig. Andre passasjerer ser irritert ut. Hva gjør du?', a:['Er rolig og vennlig mot personen, og viser de andre at det er greit','Ber personen gå av','Ber de andre si fra hvis det blir verre','Ignorerer situasjonen'], r:0, f:'Sjåføren skaper trygghet og kan påvirke holdningen til de andre.' },
        { q:'Hvorfor bør du ikke ta for gitt at en person med stokk trenger hjelp?', a:['Fordi mange er selvhjulpne og vil helst klare seg selv','Fordi det er forbudt å hjelpe','Fordi stokker er farlige','Fordi det tar tid'], r:0, f:'Respekt er å spørre først.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder hjelpen', sp:[
        { q:'Hvorfor er universell utforming av busser og holdeplasser god service for alle, ikke bare for rullestolbrukere?', a:['Det gjør det lettere for eldre, barnevogner, folk med bagasje og alle andre','Det hjelper bare rullestolbrukere','Det gjør bussene tregere','Det er ikke god service'], r:0, f:'Løsninger for noen blir ofte bedre for alle.' },
        { q:'En passasjer har en førerhund. En annen passasjer sier hun er redd for hunder. Hva er den beste løsningen?', a:['Hjelpe dem til plasser et stykke fra hverandre, slik at begge kan reise','Avvise den blinde','Avvise den redde passasjeren','Ignorere det'], r:0, f:'Førerhunden er et nødvendig hjelpemiddel. Prøv å finne en løsning for begge.' },
        { q:'Hva er den beste begrunnelsen for at sjåførens holdning påvirker de andre passasjerene?', a:['Passasjerene ser på sjåføren som en autoritet og tar ofte etter hvordan han behandler andre','Fordi sjåføren bestemmer alt','Fordi passasjerer ikke har egne meninger','Det påvirker ikke'], r:0, f:'Sjåføren er en rollemodell om bord.' },
        { q:'Hvorfor bør du hjelpe en rullestolbruker over i et vanlig sete på lange turer, hvis personen ønsker det?', a:['Det er ofte mer komfortabelt og tryggere enn å sitte i rullestolen hele turen','Fordi rullestoler er ulovlige','Fordi det sparer plass','Det bør du aldri'], r:0, f:'Spør alltid først – og hjelp på en trygg måte.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Lag en huskeliste', q:'Lag din egen huskeliste for sjåfører med minst fem grupper som kan ha spesielle behov, og hva du gjør for hver av dem. Avslutt med hvordan du spør om noen trenger hjelp.', punkter:[
        'Minst fem grupper',
        'Konkret hjelp for hver gruppe',
        'Hvordan du spør på en respektfull måte',
        'Én situasjon der du ikke skal hjelpe uten å spørre',
        'Hvordan du kan bruke universell utforming'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Leveringsservice og perfekt ordre',
    figur: FIGUR.t6,
    kort: 'Hva leveringsservice består av, hva en perfekt ordre er, hvordan samlastspeditører organiserer godset, og hvordan du bidrar på lager og terminal.',
    bok: 'Læreboka 3.8 (s. 93–96)',
    mal: ['forklare de sju delene av leveringsservice','forklare hva en perfekt ordre er','beskrive hvordan logistikkoperatører på lager og terminal bidrar til fornøyde kunder'],
    punkter: [
      '<b>Leveringsservice</b> er summen av sju egenskaper: <b>servicegrad</b> (varen er på lager), <b>leveringstid</b>, <b>leveringspålitelighet</b> (til riktig tid), <b>leveringssikkerhet</b> (riktig vare, riktig mengde, uten skade), <b>informasjonsutveksling</b>, <b>kundetilpasning</b> og <b>fleksibilitet</b>.',
      'Kundene forventer en <b>perfekt ordre</b>: levert til <b>riktig tid</b>, <b>komplett</b>, <b>skadefri</b> og med <b>riktig dokumentasjon</b> (faktura, pakkseddel, fraktbrev, eventuelt tollpapirer).',
      '<b>Samlastspeditører</b> har en sentralterminal og regionterminaler. Godset samles i regionen, kjøres om natta til sentralterminalen, sorteres og sendes videre til mottakerregionen.',
      'Den som påtar seg å frakte gods mot betaling, er <b>fraktfører</b> og har ansvar etter <b>vegfraktloven</b>, blant annet erstatning hvis godset blir skadet. Avtalen dokumenteres i et <b>fraktbrev</b>.',
      'På lageret håndterer du varene <b>skånsomt</b>. Blir en vare skadet, sender du den <b>ikke</b> videre – du setter den til side og melder avvik.',
      'Du ser kanskje aldri sluttkunden, men du leverer til <b>internkunder</b> – sjåføren og kollegene. Overlever varene som om det var til sluttkunden.'
    ],
    ndla: [N.terminal, N.kvalitet, N.test],
    arbeidsbok: '3.11 og 3.12',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Ingen ser det – men alle merker det', tekst:['På lageret er det ingen kunde som ser deg. Det er lett å tenke at det ikke spiller noen rolle om en eske blir litt bulket.','Men eska havner hos en kunde som har ventet på den. Og kunden ser bulken.','Fagstolthet er å gjøre jobben riktig også når ingen ser deg.'], sporsmal:['Hva betyr fagstolthet for deg?','Når har du gjort noe ekstra godt uten at noen så det?'], handling:'Neste gang du plukker eller pakker noe, gjør det som om kunden står og ser på.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: leveringsservice', kort:[
        ['Leveringsservice','Summen av egenskapene som gjør at kunden får riktig vare til riktig tid.'],
        ['Servicegrad','Sannsynligheten for at varen er på lager når kunden vil ha den.'],
        ['Leveringstid','Tiden fra kunden bestiller til varen er mottatt.'],
        ['Leveringspålitelighet','Levering til avtalt tid.'],
        ['Leveringssikkerhet','Riktig vare i riktig mengde, uten skade.'],
        ['Informasjonsutveksling','At leverandør og kunde gir hverandre informasjon.'],
        ['Kundetilpasning','Vilje og mulighet til å oppfylle spesielle ønsker fra kunden.'],
        ['Fleksibilitet','Vilje og mulighet til å tilpasse seg nye krav.'],
        ['Perfekt ordre','Ordre levert til riktig tid, komplett, skadefri og med riktig dokumentasjon.'],
        ['Samlastspeditør','Firma som samler gods fra mange kunder og frakter det sammen.'],
        ['Fraktbrev','Dokument som viser avtalen om frakt av gods.'],
        ['Vegfraktloven','Loven om fraktførerens plikter og ansvar ved godstransport på vei.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Perfekt ordre', sp:[
        { q:'Hva er en perfekt ordre?', a:['Levert til riktig tid, komplett, skadefri og med riktig dokumentasjon','Levert så raskt som mulig, uansett feil','Levert billigst mulig','Levert med fin innpakning'], r:0, f:'Alle fire kravene må være oppfylt.' },
        { q:'Hva betyr leveringspålitelighet?', a:['Levering til avtalt tid','At varen er på lager','At varen er billig','At sjåføren er pålitelig som person'], r:0, f:'Kunden må kunne stole på at varen kommer når avtalt.' },
        { q:'Hva betyr servicegrad?', a:['Sannsynligheten for at varen er på lager når kunden vil ha den','Hvor hyggelig sjåføren er','Hvor mange biler firmaet har','Prisen på frakten'], r:0, f:'Høy servicegrad betyr at kunden sjelden får «utsolgt».' },
        { q:'Hva gjør du med en vare som blir skadet på lageret?', a:['Setter den til side og melder avvik','Sender den likevel','Gjemmer den','Selger den selv'], r:0, f:'Skadet vare skal ikke sendes til kunden.' },
        { q:'Hva heter dokumentet som viser fraktavtalen?', a:['Fraktbrev','Lønnsslipp','Kjørebok','Timeliste'], r:0, f:'Fraktbrevet dokumenterer avtalen mellom avsender og fraktfører.' },
        { q:'Hvilken lov gir regler om fraktførerens ansvar på vei?', a:['Vegfraktloven','Ferieloven','Opplæringsloven','Tolloven'], r:0, f:'Vegfraktloven sier blant annet at fraktføreren må erstatte skadet gods.' }
      ]},
      { type:'match', id:'t6-m1', nivaa:2, tittel:'Hvilken del av leveringsservicen?', instr:'Koble situasjonen med den delen av leveringsservice den handler om.', par:[
        ['Varen er utsolgt når kunden bestiller','Servicegrad'],
        ['Det tar fem dager fra bestilling til levering','Leveringstid'],
        ['Pakken kommer to dager etter avtalt dag','Leveringspålitelighet'],
        ['Kunden får 9 esker i stedet for 10','Leveringssikkerhet'],
        ['Kunden får SMS med sporingsnummer','Informasjonsutveksling'],
        ['Kunden vil ha levering på bakdøra, og det ordnes','Kundetilpasning'],
        ['Lageret takler en plutselig dobling av ordrer før jul','Fleksibilitet']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Perfekt ordre i praksis', sp:[
        { q:'En ordre kommer til riktig tid og uten skader, men pakkseddelen mangler. Er ordren perfekt?', a:['Nei, dokumentasjonen er en del av kravet','Ja, varene kom jo fram','Ja, hvis kunden ikke klager','Bare hvis det er en liten ordre'], r:0, f:'Alle fire kravene må være oppfylt.' },
        { q:'Du plukker en ordre og ser at én vare mangler på hyllen. Hva er god service?', a:['Melder fra slik at kunden kan få beskjed og restordren følges opp','Sender ordren uten å si noe','Erstatter med en tilfeldig vare','Venter en uke'], r:0, f:'Kunden må få vite at ordren ikke er komplett.' },
        { q:'En pall med glassvarer blir pakket med lite strekkfilm og mye luft. Hvilket krav i en perfekt ordre er mest i fare?', a:['Skadefri','Riktig tid','Riktig dokumentasjon','Riktig pris'], r:0, f:'Dårlig sikring øker risikoen for skade.' },
        { q:'Godset fra Sandnes til Tromsø går via sentralterminalen i Oslo-området. Hvorfor?', a:['Fordi samlastspeditøren samler gods fra hele landet der og sorterer det videre','Fordi det er kortest','Fordi Tromsø ikke har terminal','Tilfeldig'], r:0, f:'Sentralterminalen er knutepunktet i nettverket.' },
        { q:'En kunde vil ha levering mellom kl. 06 og 07 fordi butikken åpner kl. 08. Ryfylke Nærfrakt ordner det. Hva viser dette?', a:['Kundetilpasning','Servicegrad','Leveringssikkerhet','Fraktføreransvar'], r:0, f:'Bedriften oppfyller et spesielt ønske fra kunden.' },
        { q:'Hvorfor bør lagermedarbeideren se på sjåføren som en kunde?', a:['Fordi sjåføren er neste ledd, og feil på lageret blir sjåførens problem hos sluttkunden','Fordi sjåføren betaler lageret','Fordi sjåføren er sjefen','Det bør han ikke'], r:0, f:'Internkunden fortjener samme kvalitet som sluttkunden.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder leveringsservicen', sp:[
        { q:'Hva er den beste vurderingen av en terminal som leverer raskt, men ofte sender feil antall kolli?', a:['Leveringstiden er god, men leveringssikkerheten er dårlig, og kundene får sjelden en perfekt ordre','Terminalen er perfekt fordi den er rask','Antall kolli spiller ingen rolle','Kundene foretrekker alltid fart'], r:0, f:'Leveringsservice er summen av flere egenskaper.' },
        { q:'Hvorfor kan det koste mer enn det smaker å ha 100 % servicegrad på alle varer?', a:['Fordi det krever store lagre som binder mye penger og plass','Fordi kundene ikke vil ha varer','Fordi det er ulovlig','Det koster ingenting'], r:0, f:'Høy servicegrad må veies mot lagerkostnader.' },
        { q:'En fraktfører må betale erstatning for en skadet pall. Hvordan kunne logistikkoperatørene på terminalen bidratt til å unngå det?', a:['Ved skånsom håndtering, god sikring og å stoppe og melde skadet gods før det sendes videre','Ved å kjøre fortere','Ved å fjerne fraktbrevet','De kan ikke bidra'], r:0, f:'Alle ledd påvirker om godset kommer fram uten skade.' },
        { q:'Hvorfor er informasjonsutveksling ekstra viktig ved netthandel?', a:['Fordi kunden ikke ser varen eller lageret, og trenger sporing og beskjed for å planlegge','Fordi netthandel er gratis','Fordi kundene aldri er hjemme','Det er ikke viktig'], r:0, f:'Informasjon skaper trygghet når kunden ikke kan se selv.' }
      ]},
      { type:'case', id:'t6-case', nivaa:3, tittel:'Case: Ordren før jul', intro:'Du jobber på lageret til en nettbutikk som Ryfylke Nærfrakt kjører for. Det er to dager til jul, og en kunde har bestilt fire gaver. Én av gavene er knust når du plukker den.', steg:[
        { q:'Hva gjør du med den knuste varen?', valg:[
          { t:'Setter den til side, melder avvik og sjekker om det finnes en ny på lager', ok:true, f:'Riktig. Skadet vare skal ikke sendes.' },
          { t:'Pakker den godt inn så kunden ikke ser det med en gang', ok:false, f:'Da får kunden en ødelagt gave.' },
          { t:'Kaster den uten å si noe', ok:false, f:'Da mangler ordren, og ingen vet hvorfor.' }
        ]},
        { q:'Det finnes ingen flere på lager. Hva er god service?', valg:[
          { t:'Sørge for at kunden får beskjed straks, med tilbud om alternativ eller refusjon', ok:true, f:'Riktig. Tidlig beskjed gir kunden mulighet til å finne en annen gave før jul.' },
          { t:'Sende de tre andre uten forklaring', ok:false, f:'Kunden blir overrasket og misfornøyd.' },
          { t:'Vente til etter jul', ok:false, f:'Da er det for sent for kunden.' }
        ]},
        { q:'Kunden vil ha de tre andre gavene før jul. Hva sjekker du før pakken sendes?', valg:[
          { t:'At antall stemmer, at varene er godt pakket, og at pakkseddel og fraktbrev er riktige', ok:true, f:'Riktig. Da er resten av ordren så nær perfekt som mulig.' },
          { t:'Bare at esken er fin', ok:false, f:'Innhold og dokumenter er viktigere.' },
          { t:'Ingenting, det er travelt', ok:false, f:'Det er nettopp i travle perioder feil skjer.' }
        ]},
        { q:'Hvilken del av leveringsservicen sviktet, og hva kan bedriften lære?', valg:[
          { t:'Servicegraden og leveringssikkerheten – bedriften bør vurdere bedre emballasje og større lager av populære varer før jul', ok:true, f:'Riktig. Slik bruker bedriften avviket til å bli bedre.' },
          { t:'Ingenting sviktet', ok:false, f:'Kunden fikk ikke en perfekt ordre.' },
          { t:'Bare sjåføren', ok:false, f:'Feilen skjedde før sjåføren fikk pakken.' }
        ]}
      ]}
    ]
  }
  ]
});
})();
