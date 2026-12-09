/* ADR grunnkurs – egenprodusert læringsinnhold for Bransjeteknikk (Vg2 TLL).
   Faglig grunnlag: ADR/RID 2025 (gjelder fra 1.1.2025), forskrift om landtransport av farlig gods,
   DSBs «Læreplan ADR-kompetansebevis» og DSBs veiledning til godkjenningsordningene.
   Ingen tekst, oppgaver eller figurer er kopiert fra forlag. Sidetall i ADR-boka varierer – bruk avsnittsnummeret.
   OPPDATERING: Ny ADR-utgave kommer 1.1.2027 (overgang ut juni 2027). Kontroller da særlig: kolonne 7a/15 for
   UN 1202, 1203, 1978, 1830, 1090, 3082, tabellen i 1.1.3.6.3, 8.1.4 (slokkeapparater), 8.1.5 (utstyr), 5.3 og 7.5,
   og Statens vegvesens prøveformat (antall spørsmål, tid, tillatte feil).
   Alt ligger inne i en funksjon slik at prøvesiden kan laste flere ADR-deler samtidig uten navnekollisjon. */
(() => {
const DSB_ADR = 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/';
const DSB_PLAN = 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/lareplan-adr-kompetansebevis/';
const L = {
  adr: ['ADR/RID 2025 og skriftlige instruksjoner', DSB_ADR, 'DSB'],
  plan: ['Læreplan ADR-kompetansebevis', DSB_PLAN, 'DSB'],
  lemp: ['Lempelser og fravik fra ADR/RID', 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/lempelser-og-fravik-adrrid/', 'DSB'],
  forskrift: ['Forskrift om landtransport av farlig gods', 'https://lovdata.no/forskrift/2009-04-01-384', 'Lovdata'],
  veil: ['Veiledning til landtransportforskriften', 'https://www.dsb.no/lover/farlige-stoffer/transport-av-farlig-gods/veiledning-og-informasjon/veiledning-til-forskrift-om-landtransport-av-farlig-gods/', 'DSB'],
  godkj: ['Godkjenningsordninger ADR/RID (kurs, kompetansebevis, sikkerhetsrådgiver)', 'https://www.dsb.no/lover/farlige-stoffer/transport-av-farlig-gods/veiledning-og-informasjon/godkjenningsordninger-adr/', 'DSB'],
  prove: ['Teoriprøve ADR', 'https://www.vegvesen.no/forerkort/ta-forerkort/teoriprove/adr-teoriprove/', 'Statens vegvesen'],
  svv: ['Transport av farlig gods – kjøretøy', 'https://www.vegvesen.no/nn/koyretoy/yrkestransport/farlig-gods/', 'Statens vegvesen']
};
/* Hjelpere: riktig svar skrives først, men plasseres på ulike plasser (motoren stokker også alternativene). */
const Q = (q, ok, feil, f) => { const a = feil.slice(); const r = (q.length * 7 + ok.length) % (feil.length + 1); a.splice(r, 0, ok); return { q, a, r, f }; };
const quiz = (id, nivaa, tittel, sp) => ({ type: 'quiz', id, nivaa, tittel, sp });
const tf = (id, nivaa, tittel, ps) => ({ type: 'tf', id, nivaa, tittel, ps });
const MC = (q, ok, feil, f, s, tema, h) => { const o = feil.slice(); const r = (q.length * 5 + ok.length) % (feil.length + 1); o.splice(r, 0, ok); return { k: 'mc', q, o, r, f, s, tema, h }; };
const NUM = (q, ans, u, f, s, tema, h, tol) => ({ k: 'num', q, ans, u, f, s, tema, h, tol: tol == null ? 0.001 : tol });
const OPEN = (q, f, s, tema) => ({ k: 'open', q, f, s, tema });

/* Egne tegninger */
const S = 'font-family="Inter,system-ui,sans-serif"';
const SVG_SKILT = `<svg viewBox="0 0 520 220" ${S} role="img" aria-label="Oransje skilt med farenummer 33 øverst og UN-nummer 1203 nederst, og et tomt oransje skilt">
  <rect width="520" height="220" fill="#ffffff"/>
  <rect x="20" y="20" width="240" height="180" rx="6" fill="#f28c00" stroke="#111" stroke-width="8"/>
  <line x1="20" y1="110" x2="260" y2="110" stroke="#111" stroke-width="8"/>
  <text x="140" y="92" text-anchor="middle" font-size="64" font-weight="800" fill="#111">33</text>
  <text x="140" y="182" text-anchor="middle" font-size="64" font-weight="800" fill="#111">1203</text>
  <rect x="300" y="20" width="200" height="150" rx="6" fill="#f28c00" stroke="#111" stroke-width="8"/>
  <text x="400" y="200" text-anchor="middle" font-size="18" fill="#333">tomt skilt foran og bak</text>
  <text x="140" y="214" text-anchor="middle" font-size="16" fill="#333">farenummer / UN-nummer</text>
</svg>`;
const SVG_ENHET = `<svg viewBox="0 0 640 230" ${S} role="img" aria-label="Lastebil med tilhenger sett fra siden. Oransje skilt foran og bak på transportenheten, store faresedler på sidene ved tank eller klasse 1 og 7">
  <rect width="640" height="230" fill="#ffffff"/>
  <rect x="30" y="70" width="90" height="90" rx="10" fill="#dfe6ec" stroke="#333" stroke-width="3"/>
  <rect x="120" y="50" width="230" height="110" fill="#c9d3dc" stroke="#333" stroke-width="3"/>
  <rect x="370" y="50" width="240" height="110" fill="#c9d3dc" stroke="#333" stroke-width="3"/>
  <line x1="350" y1="140" x2="370" y2="140" stroke="#333" stroke-width="5"/>
  <circle cx="70" cy="170" r="18" fill="#333"/><circle cx="160" cy="170" r="18" fill="#333"/><circle cx="310" cy="170" r="18" fill="#333"/>
  <circle cx="430" cy="170" r="18" fill="#333"/><circle cx="560" cy="170" r="18" fill="#333"/>
  <rect x="14" y="120" width="26" height="20" fill="#f28c00" stroke="#111" stroke-width="2"/>
  <rect x="612" y="120" width="26" height="20" fill="#f28c00" stroke="#111" stroke-width="2"/>
  <g transform="translate(470 105) rotate(45)"><rect x="-20" y="-20" width="40" height="40" fill="#fff" stroke="#c00" stroke-width="3"/></g>
  <text x="25" y="210" font-size="15" fill="#333">Oransje skilt foran</text>
  <text x="520" y="210" font-size="15" fill="#333">og bak</text>
  <text x="400" y="38" font-size="15" fill="#333">Stor fareseddel på sidene og bak – ved tank, bulk og kolli i klasse 1 og 7</text>
  <text x="140" y="38" font-size="15" fill="#333">Bil + én tilhenger = én transportenhet</text>
</svg>`;

TLL.registrer({
  id: 'adr',
  fag: 'Bransjeteknikk',
  kortnavn: 'ADR grunnkurs',
  kortTittel: 'Farlig gods – grunnkurs',
  oppsett: 'fokus',
  nr: 'ADR',
  tittel: 'Transport av farlig gods – grunnkurs',
  ingress: 'Grunnkurset er det alle tar før ADR-prøven. Bruk ADR-boka som et arbeidsverktøy: finn regelen, forklar hva den betyr, og ta et trygt valg. Tank, klasse 1 og klasse 7 er valgfrie tillegg under temalista.',
  ressursomrade: 'bransjeteknikk',
  kompetansemal: [
    { kode: 'TOL02-01 · KV426', tekst: 'gjøre rede for innholdet i forskrift om landtransport av farlig gods og bruke dette til å planlegge transport av farlig gods i ulike klasser' },
    { kode: 'TOL02-01 · KV426', tekst: 'gjøre rede for rutiner og konsekvenser knyttet til uhell ved håndtering av farlig gods' }
  ],
  ressurser: {
    presentasjon: 'dokumenter/adr-grunnkurs-2025-lysark.pptx',
    laerebok: 'ADR/RID 2025 – bruk avsnittsnummeret i oppgaven, sidenummer kan variere',
    arbeidsbok: '',
    ndlaEmne: DSB_ADR,
    ndlaEmneTag: 'DSB',
    ndlaEmneNavn: 'ADR/RID 2025 og skriftlige instruksjoner hos DSB',
    ordliste: DSB_PLAN,
    ordlisteTag: 'DSB',
    ordlisteNavn: 'Læreplan ADR-kompetansebevis hos DSB'
  },
  fastePoster: { avatarvideo: 'kommer', spill: 'kommer' },
  ekstraProve: {
    merke: 'EKSAMEN',
    tittel: 'Eksamenstrening ADR grunnkurs',
    tekst: '25 tilfeldige spørsmål fra grunnkurset, som på teoriprøven hos Statens vegvesen. 20 riktige = bestått.',
    href: '../prove/?kap=adr&niva=0&antall=25&start=1&navn=Eksamenstrening%20ADR%20grunnkurs'
  },
  exitTicket: [
    'Hvilken ADR-bestemmelse slo du opp i dag, og hva betyr den for føreren?',
    'Nevn én ting du må kontrollere før du kjører med farlig gods.',
    'Hva har du lært i dag, og hva er du fortsatt usikker på?'
  ],
  tilleggsdeler: {
    overskrift: 'Spesialiseringer – valgfritt',
    undertekst: 'Ikke en del av grunnkurset',
    tekst: 'Prøven dere tar i klassen, gjelder <b>bare grunnkurset</b>. Vil du kjøre tankbil, eksplosiver eller radioaktivt materiale, trenger du i tillegg et spesialiseringskurs. Her kan du øve på det på egen hånd. Ta grunnkurset først.',
    kort: [
      { merke: 'TANK', tag: 'Valgfritt', tittel: 'ADR tank', tekst: 'Tankbil, tankkoder, fylling og tømming, overfylling og stabilitet med flytende last.', href: '../adr-tank/' },
      { merke: 'KL 1', tag: 'Valgfritt', tittel: 'ADR klasse 1 – eksplosiver', tekst: 'Faregrupper og forenlighetsgrupper, EX-kjøretøy, samlasting og sikringsplan.', href: '../adr-klasse1/' },
      { merke: 'KL 7', tag: 'Valgfritt', tittel: 'ADR klasse 7 – radioaktivt', tekst: 'Stråling, transportindeks, kategorier av kolli, tid–avstand–skjerming og varsling.', href: '../adr-klasse7/' }
    ]
  },
  fotnote: 'ADR grunnkurs · Innholdet er læringsstøtte bygget på ADR/RID 2025 og DSBs læreplan for ADR-kompetansebevis. Det er ikke et godkjent ADR-kurs. Gjeldende regelverk og kursarrangørens godkjente undervisningsplan har forrang. Ny ADR-utgave gjelder fra 1.1.2027. Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a>.',
  temaer: [
    /* ============================ A-01 REGELVERK ============================ */
    {
      id: 't1', lok: 'A-01', tittel: 'Regelverk, roller og ansvar',
      kort: 'Hvem bestemmer, hvem har ansvar for hva – og hva er førerens plikter?',
      bok: 'Landtransportforskriften §§ 1–6 og ADR 1.3, 1.4, 1.8.3 og 8.2',
      mal: ['forklare hva farlig gods er og hvorfor regelverket finnes', 'skille mellom pliktene til avsender, transportør, laster, losser og mottaker', 'forklare hva en sikkerhetsrådgiver kan hjelpe føreren med', 'vite at føreren kan avvise en transport med åpenbare feil'],
      punkter: [
        '<b>Farlig gods</b> er stoffer og gjenstander som kan skade mennesker, miljø eller verdier ved uhell – for eksempel bensin, propan, syre og eksplosiver. ADR sier hva som er farlig gods.',
        'I Norge gjelder <b>forskrift om landtransport av farlig gods</b> (landtransportforskriften). ADR og RID er en del av forskriften. <b>DSB</b> er myndighet. <b>DSA</b> er fagmyndighet for radioaktive stoffer.',
        'ADR kommer i ny utgave <b>1. januar hvert oddetallsår</b>. Dette innholdet bygger på <b>ADR 2025</b>. Neste utgave gjelder fra 1.1.2027.',
        'Alle i transportkjeden har plikter (ADR 1.4): <b>avsender</b> klassifiserer og gir riktige opplysninger, <b>transportør</b> kontrollerer og har ansvar for kjøretøy, utstyr og fører, <b>laster</b> og <b>losser</b> har ansvar ved lasting og lossing, <b>mottaker</b> tar imot godset.',
        'Føreren gjør ofte oppgaver for transportøren, lasteren og losseren. Derfor må føreren kjenne disse pliktene. Ved <b>åpenbare feil</b> kan føreren avvise transporten.',
        'Alle virksomheter som sender, laster, transporterer eller losser farlig gods, skal ha en <b>sikkerhetsrådgiver</b> (1.8.3). Rådgiveren hjelper med merking, emballasje og dokumenter, følger opp utekontroller og uhell.',
        'Får du en <b>utekontroll</b> (Statens vegvesen eller politiet), skal resultatet videre til arbeidsgiveren og sikkerhetsrådgiveren.'
      ],
      ndla: [L.forskrift, L.veil, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't1-flash', tittel: 'Begrepskort: regelverk og roller', kort: [
          ['Landtransportforskriften', 'Den norske forskriften for transport av farlig gods på veg og bane. ADR og RID er en del av den.'],
          ['ADR', 'Regelverket for transport av farlig gods på veg.'],
          ['DSB', 'Direktoratet for samfunnssikkerhet og beredskap – myndighet for landtransport av farlig gods.'],
          ['DSA', 'Direktoratet for strålevern og atomsikkerhet – fagmyndighet for radioaktive stoffer.'],
          ['Avsender', 'Virksomheten som sender farlig gods. Skal klassifisere og gi riktige opplysninger og dokumenter.'],
          ['Transportør', 'Virksomheten som utfører transporten. Ansvar for kjøretøy, utstyr, skriftlige instruksjoner og opplært fører.'],
          ['Laster / losser', 'Den som laster godset inn i eller ut av kjøretøyet.'],
          ['Sikkerhetsrådgiver', 'Person virksomheten skal utpeke for å forebygge uhell og følge opp regelverket (1.8.3).'],
          ['Utekontroll', 'Kontroll på vegen. Utføres av Statens vegvesen og politiet.']
        ]},
        quiz('t1-q1', 1, 'Hvem gjør hva?', [
          Q('Hvilken myndighet har ansvar for landtransport av farlig gods i Norge?', 'DSB', ['Arbeidstilsynet', 'Mattilsynet', 'Kystverket'], 'DSB (Direktoratet for samfunnssikkerhet og beredskap) er myndighet.'),
          Q('Hvor ofte kommer det en ny utgave av ADR?', 'Hvert andre år, 1. januar i oddetallsår', ['Hvert år 1. juli', 'Hvert femte år', 'Bare når EU bestemmer det'], 'Ny utgave kommer 1. januar hvert oddetallsår. ADR 2025 gjelder nå, neste er 2027.'),
          Q('Hvem skal klassifisere godset og gi transportøren riktige opplysninger?', 'Avsender', ['Føreren', 'Mottakeren', 'Statens vegvesen'], 'Avsenderens plikter står i 1.4.2.1.'),
          Q('Hvem har ansvar for at føreren har skriftlige instruksjoner med seg?', 'Transportøren', ['Mottakeren', 'Avsenderen', 'Kunden'], 'Transportøren skal sørge for at skriftlige instruksjoner finnes i førerhuset (1.4.2.2 og 5.4.3).'),
          Q('Hvem er fagmyndighet for radioaktive stoffer?', 'DSA', ['DSB', 'NAV', 'Politiet'], 'DSA – Direktoratet for strålevern og atomsikkerhet.'),
          Q('Hva gjelder for hele regelverket?', 'ADR og RID er en del av den norske landtransportforskriften', ['ADR gjelder bare utenfor Norge', 'ADR er bare råd, ikke regler', 'ADR gjelder bare jernbane'], 'ADR og RID gjelder som forskrift i Norge, også ved nasjonal transport.')
        ]),
        tf('t1-tf', 1, 'Sant eller usant: roller', [
          ['Føreren gjør ofte oppgaver som egentlig hører til transportøren, lasteren eller losseren.', true, 'Derfor må føreren kjenne pliktene i 1.4.'],
          ['Sikkerhetsrådgiveren kan hjelpe føreren med å vurdere merking, emballasje og dokumenter.', true, 'Det er en av oppgavene til sikkerhetsrådgiveren (1.8.3).'],
          ['Bare føreren har ansvar dersom noe går galt med farlig gods.', false, 'Alle aktørene i transportkjeden har egne plikter.']
        ]),
        quiz('t1-q2', 2, 'Bruk rollene i praksis', [
          Q('Du får utekontroll og får et avvik. Hva gjør du med resultatet?', 'Gir det videre til arbeidsgiveren (transportøren) og sikkerhetsrådgiveren', ['Kaster det etter turen', 'Sender det til mottakeren', 'Lar være å si noe fordi det var en liten feil'], 'Læreplanen sier at føreren skal informere arbeidsgiver og sikkerhetsrådgiver.'),
          Q('Et kolli mangler fareseddel og lekker tydelig. Hva kan du som fører gjøre?', 'Avvise transporten fordi feilene er åpenbare', ['Kjøre likevel – det er avsenderens ansvar', 'Lime på en fareseddel du tror er riktig', 'Ta det med og fikse det hos kunden'], 'Transportøren og føreren skal ikke ta med gods med åpenbare feil (1.4.2.2).'),
          Q('Du er usikker på om merkingen på et kolli er riktig. Hvem bør du kontakte?', 'Sikkerhetsrådgiveren i virksomheten', ['En kollega som pleier å gjette riktig', 'Ingen – kjør og se', 'Mottakeren av godset'], 'Sikkerhetsrådgiveren skal hjelpe med slike vurderinger.'),
          Q('Hvem utfører utekontroll av farlig gods på vegen?', 'Statens vegvesen og politiet', ['DSB alene', 'Kunden', 'Sikkerhetsrådgiveren'], 'Kontrollmyndighetene på veg er Statens vegvesen og politiet.')
        ]),
        tf('t1-tf2', 2, 'Sant eller usant: plikter', [
          ['Alle virksomheter som laster eller transporterer farlig gods, skal ha sikkerhetsrådgiver.', true, 'Kravet står i forskriften § 10 og ADR 1.8.3 (med visse unntak).'],
          ['Føreren trenger ikke vite hva slags farlig gods som er lastet, så lenge papirene er i orden.', false, 'Føreren skal kjenne godset og de skriftlige instruksjonene.'],
          ['Ved nasjonal transport i Norge gjelder ADR også.', true, 'ADR gjelder for både nasjonal og internasjonal transport i Norge, med unntakene i forskriften.']
        ]),
        quiz('t1-q3', 3, 'Vurder ansvar', [
          Q('Avsender har oppgitt feil UN-nummer, og du oppdager det ved lasting. Hva er det beste?', 'Stanse, varsle transportøren og be avsender rette opplysningene før avgang', ['Kjøre – feilen er avsenders ansvar', 'Rette tallet selv med penn', 'Fjerne transportdokumentet'], 'Feil grunnopplysninger påvirker merking, utstyr og tiltak ved uhell. Avsender må rette.'),
          Q('Hvorfor er det viktig at alle aktører kjenner sine egne plikter?', 'Fordi sikkerheten avhenger av at hvert ledd gjør sin del – én feil kan føre til feil merking, feil utstyr og feil tiltak ved uhell', ['Fordi det gir lavere pris', 'Fordi da trenger ingen opplæring', 'Fordi føreren da slipper ansvar'], 'ADR bygger på at hvert ledd kontrollerer sitt.'),
          Q('Hvilket svar viser best at føreren tar ansvar?', '«Jeg ser at kolliet lekker. ADR sier at skadet emballasje ikke skal transporteres. Vi må rette det før jeg kjører.»', ['«Det er ikke min jobb.»', '«Det går sikkert bra.»', '«Kunden sa at det haster.»'], 'Funn, regel og tiltak – tydelig og saklig.'),
          Q('En kollega sier at ADR ikke gjelder for korte turer i Norge. Hva svarer du?', 'ADR gjelder også ved nasjonal transport, men det finnes lempelser – de må slås opp og vurderes', ['Han har rett', 'ADR gjelder bare over 100 km', 'ADR gjelder bare med tilhenger'], 'Lempelser og unntak (f.eks. 1.1.3) må kontrolleres, de kommer ikke automatisk.')
        ]),
        { type: 'reflect', id: 't1-r1', nivaa: 3, tittel: 'Forklar ansvarskjeden', q: 'Forklar med egne ord hvilke plikter avsender, transportør og fører har når 400 L bensin skal sendes fra et lager til en kunde. Hva skjer hvis ett av leddene svikter?', punkter: ['avsender klassifiserer, emballerer, merker og lager transportdokument', 'transportør sørger for godkjent kjøretøy, utstyr, skriftlige instruksjoner og opplært fører', 'føreren kontrollerer godset, dokumentene og utstyret før avgang', 'nevner sikkerhetsrådgiveren', 'gir et konkret eksempel på hva en svikt kan føre til'] },
        { type: 'voks', id: 't1-voks', tittel: 'Ansvar i en kjede', tekst: ['I en transportkjede er det fristende å tenke at «noen andre har sjekket». Men hvis alle tenker slik, er det ingen som sjekker.', 'Å ta ansvar for sin egen del er ikke det samme som å mistro andre. Det er å være et ledd andre kan stole på.'], sporsmal: ['Når har du stolt på at noen andre gjorde jobben – og det ble feil?', 'Hvordan kan du sjekke uten å virke mistroisk?'], handling: 'Si én gang i dag: «Jeg sjekker min del, så kan du stole på den.»' }
      ]
    },
    /* ============================ A-02 ADR-BOKA ============================ */
    {
      id: 't2', lok: 'A-02', tittel: 'Finn fram i ADR-boka',
      kort: 'Fra UN-nummer til riktig rad, kolonne og bestemmelse – uten å gjette.',
      bok: 'ADR/RID 2025: del 1–9, 3.2, 3.2.1 og tabell A og B',
      mal: ['finne et stoff ved hjelp av UN-nummer eller varenavn', 'velge riktig oppføring når ett UN-nummer har flere rader', 'følge en kode fra tabell A til bestemmelsen som forklarer kravet', 'skille mellom ADR-bestemmelser for veg og RID-bestemmelser for jernbane'],
      punkter: [
        'ADR-boka har <b>ni deler</b>: 1 alminnelige bestemmelser, 2 klassifisering, 3 listen over farlig gods, 4 emballering og tanker, 5 klargjøring (merking og dokumenter), 6 bygging av emballasje og tanker, 7 lasting og lossing, 8 mannskap, utstyr og drift, 9 kjøretøy.',
        '<b>UN-nummeret</b> er nøkkelen til oppslaget. Bruk <b>tabell B</b> hvis du bare kjenner varenavnet.',
        '<b>Tabell A i 3.2</b> viser blant annet klasse, klassifiseringskode, emballasjegruppe, fareseddel, begrensede mengder (7a), transportkategori og tunnelkode (15) og særlige bestemmelser for transport (16–19).',
        '<b>3.2.1</b> forklarer hva hver kolonne betyr. Les kolonneforklaringen før du tolker en kode.',
        'Ett UN-nummer kan ha <b>flere oppføringer</b>. Kontroller beskrivelse, emballasjegruppe og eventuelle særbestemmelser.',
        'Sidenummeret er bare hjelp; <b>avsnittsnummeret</b> (for eksempel 1.1.3.6.4) er den sikre henvisningen. Sjekk om teksten gjelder ADR, RID eller begge.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'voks', id: 't2-voks', tittel: 'Trygg nok til å kontrollere', tekst: ['I farlig gods-arbeid er det ikke profesjonelt å late som du husker alt. Det profesjonelle er å vite hva du må kontrollere, finne riktig bestemmelse og si fra når noe er uklart.', 'Et raskt svar kan føles effektivt. Et kontrollert svar er det som gjør at mennesker, gods og omgivelser blir ivaretatt.'], sporsmal: ['Når er det vanskeligst å si «jeg må kontrollere dette først»?', 'Hvordan kan du hjelpe en makker uten å ta boka fra ham eller henne?'], handling: 'Bruk setningen «La oss kontrollere bestemmelsen før vi bestemmer oss» én gang i neste økt.' },
        { type: 'flash', id: 't2-flash', tittel: 'Begrepskort: finn fram', kort: [
          ['ADR', 'Regelverket for transport av farlig gods på veg.'], ['RID', 'Regelverket for transport av farlig gods på jernbane.'],
          ['UN-nummer', 'Firesifret nummer som identifiserer et farlig stoff eller en farlig gjenstand.'], ['Tabell A', 'Hovedtabellen i 3.2, ordnet etter UN-nummer.'],
          ['Tabell B', 'Alfabetisk oversikt som hjelper når du kjenner varenavnet, men ikke UN-nummeret.'], ['Kolonne 7a', 'Største mengde per inneremballasje eller gjenstand ved begrensede mengder (LQ).'],
          ['Kolonne 15', 'Transportkategori og tunnelrestriksjonskode.'], ['Kolonne 19', 'Særlige bestemmelser for drift (S-koder), for eksempel tilsyn med kjøretøy.'],
          ['Avsnittsnummer', 'Den presise adressen til regelen, for eksempel 1.1.3.6.4.']
        ]},
        quiz('t2-q1', 1, 'Finn riktig inngang', [
          Q('Du kjenner UN-nummeret. Hvor starter du?', 'I tabell A i 3.2', ['I skriftlige instruksjoner', 'I kapittel 8.6', 'I tabell B'], 'Tabell A er ordnet etter UN-nummer.'),
          Q('Du kjenner bare varenavnet. Hva hjelper deg å finne UN-nummeret?', 'Tabell B', ['Kolonne 15', 'Kapittel 5.3', 'Tunneloversikten'], 'Tabell B er alfabetisk og leder deg til UN-nummeret.'),
          Q('Hvor finner du forklaringen på kolonnene i tabell A?', '3.2.1', ['1.1.3.6', '5.4.3', '8.1.5'], 'Les 3.2.1 før du tolker kodene.'),
          Q('Hva er den beste henvisningen i et faglig svar?', 'Avsnittsnummeret', ['Bare sidenummeret', 'Fargen på bokmerket', 'Navnet på læreren'], 'Sidenummer varierer mellom utgaver og visninger.'),
          Q('Hvilken del av ADR handler om kjøretøyenes mannskap, utstyr og drift?', 'Del 8', ['Del 2', 'Del 4', 'Del 6'], 'Del 8 handler om mannskap, utstyr, drift og dokumentasjon.'),
          Q('Hvilken del av ADR handler om lasting, lossing og håndtering?', 'Del 7', ['Del 3', 'Del 5', 'Del 9'], 'Del 7 handler om transport, lasting, lossing og håndtering.')
        ]),
        tf('t2-tf', 2, 'Sant eller usant: bokbruk', [
          ['Ett UN-nummer kan ha flere oppføringer i tabell A.', true, 'Du må velge oppføringen som passer produktets egenskaper.'],
          ['Når du har funnet en kode i tabell A, er oppslaget alltid ferdig.', false, 'Koden må ofte følges videre til bestemmelsen som forklarer kravet.'],
          ['RID-bestemmelser gjelder automatisk for all vegtransport.', false, 'RID gjelder jernbane. Kontroller hva som gjelder ADR.'],
          ['Kolonne 7a og kolonne 15 gir samme type informasjon.', false, '7a gjelder begrensede mengder; 15 gjelder transportkategori og tunnelkode.']
        ]),
        quiz('t2-q2', 2, 'Slå opp riktig sted', [
          Q('Du vil vite om bensin kan sendes som begrensede mengder. Hvilken kolonne ser du i?', 'Kolonne 7a', ['Kolonne 15', 'Kolonne 19', 'Kolonne 2'], '7a viser LQ-grensen per inneremballasje.'),
          Q('Du vil vite tunnelkoden for et stoff. Hvilken kolonne?', 'Kolonne 15', ['Kolonne 7a', 'Kolonne 5', 'Kolonne 9a'], 'Kolonne 15 viser transportkategori og tunnelkode.'),
          Q('Kolonne 19 har koden S2. Hva gjør du?', 'Slår opp S2 i kapittel 8.5', ['Ignorerer den', 'Slår opp i tabell B', 'Spør kunden'], 'S-kodene forklares i 8.5.'),
          Q('Hvilken kolonne viser hvilke faresedler kolliet skal ha?', 'Kolonne 5', ['Kolonne 7a', 'Kolonne 15', 'Kolonne 1'], 'Kolonne 5 viser fareseddel (og eventuelle tilleggsfarer).')
        ]),
        quiz('t2-q3', 3, 'Velg riktig rad og tolk', [
          Q('Et UN-nummer har to rader med ulik emballasjegruppe. Hva avgjør hvilken rad du bruker?', 'Produktets egenskaper og hva avsender har klassifisert det som', ['Raden som gir minst krav', 'Den øverste raden', 'Raden med lavest tunnelkode'], 'Klassifiseringen bestemmer raden – ikke hva som er lettest.'),
          Q('Du finner en kode du ikke kjenner i kolonne 16. Hva er riktig arbeidsmåte?', 'Bruke 3.2.1 for å se hvor koden forklares, og slå opp bestemmelsen', ['Anta at den ikke gjelder vegtransport', 'Hoppe over kolonnen', 'Bruke en kode fra en annen rad'], 'Kolonneforklaringen i 3.2.1 viser hvor kodene står.'),
          Q('Hvorfor bør du henvise til avsnittsnummer og ikke bare side?', 'Avsnittsnummeret er likt i alle versjoner av samme utgave og peker presist på regelen', ['Sidetall er alltid feil', 'Det er kortere å skrive', 'Læreren liker det'], 'Sidetall varierer mellom bok, PDF og utgaver.'),
          Q('En tekst i boka gjelder bare RID. Hva betyr det for deg som lastebilsjåfør?', 'Den gjelder ikke vegtransport, så jeg må finne ADR-teksten', ['Den gjelder likevel alltid', 'Den gjelder bare i Norge', 'Den gjelder bare om natta'], 'Sjekk alltid om teksten gjelder ADR, RID eller begge.')
        ]),
        { type: 'reflect', id: 't2-r1', nivaa: 3, tittel: 'Forklar oppslagsmetoden', q: 'En kollega gir deg UN 1203 og spør om transporten kan gjennomføres. Forklar steg for steg hvordan du bruker ADR-boka før du svarer. Du skal ikke bare ramse opp kapitler.', punkter: ['starter i tabell A og kontrollerer riktig oppføring', 'leser kolonneforklaringene i 3.2.1', 'finner opplysninger som er relevante for akkurat oppdraget', 'følger kodene videre til bestemmelsene', 'kontrollerer forutsetninger, unntak og om teksten gjelder ADR', 'avslutter med en begrunnet beslutning eller hva som må avklares'] }
      ]
    },
    /* ============================ A-03 KLASSER ============================ */
    {
      id: 't3', lok: 'A-03', tittel: 'Klasser, farer og egenskaper',
      kort: 'De ni fareklassene, hva som er farlig med dem, og hvorfor tilleggsfarer betyr noe.',
      bok: 'ADR/RID 2025: 2.1, 2.2, tabell A kolonne 3a og 5, og skriftlige instruksjoner (5.4.3.4)',
      mal: ['kjenne igjen hovedfarene i de ni ADR-klassene', 'gi eksempler på vanlige varer i hver klasse', 'forklare at farlig gods kan ha tilleggsfarer', 'forklare hva emballasjegruppe I, II og III sier om faren'],
      punkter: [
        '<b>Klasse 1</b> eksplosiver (fyrverkeri, sprengstoff) · <b>2</b> gasser (propan, oksygen, ammoniakk) · <b>3</b> brannfarlige væsker (bensin, diesel, maling).',
        '<b>Klasse 4.1</b> brannfarlige faste stoffer · <b>4.2</b> selvantennende stoffer · <b>4.3</b> stoffer som utvikler brannfarlig gass i kontakt med vann.',
        '<b>Klasse 5.1</b> oksiderende stoffer (gir oksygen til brann) · <b>5.2</b> organiske peroksider · <b>6.1</b> giftige stoffer · <b>6.2</b> infeksjonsfremmende stoffer.',
        '<b>Klasse 7</b> radioaktivt materiale · <b>8</b> etsende stoffer (svovelsyre, batterisyre) · <b>9</b> forskjellige farlige stoffer, for eksempel litiumbatterier og miljøfarlige stoffer.',
        'Mange stoffer har en <b>tilleggsfare</b>. Ammoniakk (UN 1005) er en giftig gass som også er etsende. Se alle faresedlene i kolonne 5.',
        '<b>Emballasjegruppe</b> viser hvor farlig stoffet er: <b>I</b> stor fare, <b>II</b> middels fare, <b>III</b> liten fare.',
        'Skriftlige instruksjoner viser farene for hver fareseddel og hva du skal gjøre. Bruk dem som oppslagsverk.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't3-flash', tittel: 'Begrepskort: klassene', kort: [
          ['Klasse 1', 'Eksplosive stoffer og gjenstander.'], ['Klasse 2', 'Gasser – komprimerte, flytende eller nedkjølte.'], ['Klasse 3', 'Brannfarlige væsker.'],
          ['Klasse 4.3', 'Stoffer som utvikler brannfarlig gass når de kommer i kontakt med vann.'], ['Klasse 5.1', 'Oksiderende stoffer – kan gjøre en brann kraftigere.'],
          ['Klasse 6.1', 'Giftige stoffer.'], ['Klasse 8', 'Etsende stoffer.'], ['Klasse 9', 'Forskjellige farlige stoffer og gjenstander, for eksempel litiumbatterier.'],
          ['Tilleggsfare', 'En ekstra farlig egenskap som gir en ekstra fareseddel.'], ['Emballasjegruppe', 'I = stor fare, II = middels fare, III = liten fare.']
        ]},
        { type: 'match', id: 't3-match', nivaa: 1, tittel: 'Koble klasse og eksempel', par: [
          ['Klasse 2', 'Propan'], ['Klasse 3', 'Bensin'], ['Klasse 8', 'Svovelsyre'], ['Klasse 9', 'Litiumionbatterier'], ['Klasse 1', 'Fyrverkeri'], ['Klasse 7', 'Radioaktiv kilde til måleutstyr']
        ]},
        quiz('t3-q1', 1, 'Kjenn igjen hovedfaren', [
          Q('Hvilken klasse tilhører brannfarlige væsker?', 'Klasse 3', ['Klasse 2', 'Klasse 7', 'Klasse 9'], 'Bensin og diesel ligger i klasse 3.'),
          Q('Hvilken klasse gjelder etsende stoffer?', 'Klasse 8', ['Klasse 1', 'Klasse 4.1', 'Klasse 6.1'], 'Klasse 8 er etsende stoffer.'),
          Q('Hvilken klasse er gasser?', 'Klasse 2', ['Klasse 3', 'Klasse 5.1', 'Klasse 9'], 'Klasse 2 er gasser.'),
          Q('Hva er farlig med klasse 4.3?', 'Stoffet utvikler brannfarlig gass i kontakt med vann', ['Det er radioaktivt', 'Det er etsende', 'Det er en eksplosiv gjenstand'], 'Derfor skal du ikke bruke vann på slike stoffer.'),
          Q('Hva betyr emballasjegruppe I?', 'Stor fare', ['Liten fare', 'Middels fare', 'Ikke farlig'], 'I = stor, II = middels, III = liten fare.'),
          Q('Hvilken klasse tilhører litiumionbatterier?', 'Klasse 9', ['Klasse 3', 'Klasse 8', 'Klasse 1'], 'Litiumbatterier er klasse 9 og har egen fareseddel 9A.')
        ]),
        tf('t3-tf', 2, 'Sant eller usant: farer', [
          ['Et farlig stoff kan ha mer enn én farlig egenskap.', true, 'Tabell A kan vise både hovedfare og tilleggsfare i kolonne 5.'],
          ['Klasse 5.1 kan gjøre en brann kraftigere.', true, 'Oksiderende stoffer avgir oksygen.'],
          ['Emballasjegruppe III betyr at stoffet er farligst.', false, 'III er minst fare. I er størst fare.'],
          ['Vann er alltid et trygt slokkemiddel for farlig gods.', false, 'Stoffer i klasse 4.3 utvikler brannfarlig gass i kontakt med vann.']
        ]),
        quiz('t3-q2', 2, 'Bruk faren til å velge', [
          Q('Det lekker fra et kolli med fareseddel 4.3, og det regner. Hva er viktigst å huske?', 'Stoffet kan utvikle brannfarlig gass i kontakt med vann', ['Regnet vasker det bort', 'Stoffet er radioaktivt', 'Det er ufarlig når det er vått'], 'Hold avstand og varsle – vann kan gjøre situasjonen verre.'),
          Q('Ammoniakk (UN 1005) har fareseddel 2.3 og 8. Hva forteller det?', 'Giftig gass som også er etsende', ['Brannfarlig væske', 'Bare etsende', 'Ufarlig gass'], 'Hovedfare giftig gass, tilleggsfare etsende.'),
          Q('Et kolli med fareseddel 5.1 står ved siden av en brann. Hvorfor er det ekstra farlig?', 'Stoffet avgir oksygen og kan gjøre brannen mye kraftigere', ['Det slukker brannen', 'Det er radioaktivt', 'Det blir giftig av vann'], 'Oksiderende stoffer gir brannen næring.')
        ]),
        quiz('t3-q3', 3, 'Vurder farene', [
          Q('To væsker har samme UN-nummer, men ulik emballasjegruppe. Hva betyr det i praksis?', 'Faregraden er ulik, og det kan gi ulike krav til emballasje og mengder', ['Ingen forskjell', 'Den med gruppe III er farligst', 'Bare prisen er forskjellig'], 'Emballasjegruppen påvirker emballasjekrav og ofte transportkategori.'),
          Q('Hvorfor er det ikke nok å bare se på hovedfaren?', 'Tilleggsfaren kan kreve andre tiltak og annet verneutstyr ved uhell', ['Tilleggsfaren betyr ingenting', 'Hovedfaren er alltid den eneste', 'Det er nok å se på fargen på kolliet'], 'Eksempel: en giftig gass som også er etsende.'),
          Q('Hvilket stoff bør du være mest forsiktig med å bruke vann på ved brann?', 'Et stoff med fareseddel 4.3', ['Et stoff med fareseddel 3', 'Et stoff med fareseddel 9', 'Et stoff med fareseddel 2.2'], 'Klasse 4.3 utvikler brannfarlig gass med vann.'),
          Q('Hvor finner du raskest hva du skal gjøre ved uhell for en bestemt fareseddel?', 'I de skriftlige instruksjonene', ['I tabell B', 'I del 6', 'I CMR-fraktbrevet'], 'De skriftlige instruksjonene har en tabell per fareseddel med farer og ytterligere veiledning.')
        ]),
        { type: 'reflect', id: 't3-r1', nivaa: 3, tittel: 'Forklar to tilleggsfarer', q: 'Velg to stoffer fra tabell A som har tilleggsfare. Forklar hovedfaren og tilleggsfaren for hvert, og hva det betyr for føreren ved et uhell.', punkter: ['oppgir UN-nummer og varenavn', 'finner faresedlene i kolonne 5', 'forklarer hovedfaren', 'forklarer tilleggsfaren', 'kobler det til tiltak i de skriftlige instruksjonene'] },
        { type: 'voks', id: 't3-voks', tittel: 'Respekt for det du ikke ser', tekst: ['Mange farlige stoffer ser helt vanlige ut. En gass har ingen farge, en syre ser ut som vann.', 'Å ta faren på alvor selv når du ikke ser den, er en av de viktigste egenskapene til en god sjåfør.'], sporsmal: ['Hvilket stoff ville du undervurdert hvis du ikke kjente klassen?', 'Hvordan kan du minne deg selv på faren når alt ser rolig ut?'], handling: 'Les én side i de skriftlige instruksjonene høyt for en medelev.' }
      ]
    },
    /* ============================ A-04 EMBALLASJE OG KOLLI ============================ */
    {
      id: 't4', lok: 'A-04', tittel: 'Emballasje og merking av kolli',
      kort: 'Les UN-koden på emballasjen, kontroller faresedler og skill dem fra CLP- og LQ-merker.',
      bok: 'ADR/RID 2025: 4.1, 5.2.1, 5.2.2, 6.1.3 og 3.4.7',
      mal: ['lese hva UN-koden på en emballasje forteller', 'kontrollere at et kolli har UN-nummer og riktige faresedler', 'skille mellom fareseddel, CLP-merke, LQ-merke og miljømerke', 'avvise kolli som er skadet, utett eller feilmerket'],
      punkter: [
        'Et <b>kolli</b> er emballasjen med innholdet, klar for transport. Emballasjen for farlig gods skal være <b>godkjent</b> og merket med en <b>UN-kode</b>.',
        'UN-koden starter med et tall og en bokstav: <b>1</b> fat, <b>3</b> kanne, <b>4</b> kasse, <b>5</b> sekk. <b>A</b> stål, <b>G</b> papp, <b>H</b> plast. 1A1 = stålfat med fast lokk, 3H1 = plastkanne med fast lokk, 4G = papp-kasse.',
        'Bokstaven etter skråstreken viser hvilke emballasjegrupper emballasjen er godkjent for: <b>X</b> = I, II og III · <b>Y</b> = II og III · <b>Z</b> = bare III.',
        'Kolliet skal ha <b>UN-nummer</b> med bokstavene «UN» foran (for eksempel UN 1203) og <b>faresedlene</b> fra kolonne 5. Fareseddelen er normalt minst 100 × 100 mm.',
        'Miljøfarlige stoffer får i tillegg <b>miljømerket</b> (fisk og tre). Væsker i sammensatt emballasje skal ha <b>orienteringspiler</b> som viser riktig vei opp.',
        '<b>CLP-farepiktogram</b> er produktmerking og erstatter ikke ADR-merkingen. <b>LQ-merket</b> viser begrensede mengder og er ikke en fareseddel.',
        'Skadet eller <b>utett</b> emballasje skal ikke overleveres til transport før skaden er utbedret (1.4.3.1.1 b og 4.1.1.1).'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't4-flash', tittel: 'Begrepskort: kolli og merker', kort: [
          ['Kolli', 'Emballasjen med innhold, slik den leveres til transport.'], ['UN-kode på emballasje', 'Viser emballasjetype, materiale og hva den er godkjent for.'],
          ['1A1', 'Stålfat med fast (ikke avtakbart) lokk.'], ['3H1', 'Plastkanne med fast lokk.'], ['4G', 'Kasse av papp.'],
          ['X / Y / Z', 'Godkjent for emballasjegruppe I–III / II–III / bare III.'], ['Fareseddel', 'Diamantformet merke som viser transportfaren.'],
          ['CLP-piktogram', 'Produktmerking for kjemikalier. Erstatter ikke fareseddel.'], ['Miljømerke', 'Fisk og tre – for miljøfarlige stoffer.'], ['Orienteringspiler', 'Viser hvilken vei kolliet skal stå.']
        ]},
        quiz('t4-q1', 1, 'Les kolliet', [
          Q('Hva betyr tallet 3 først i en UN-kode på emballasje?', 'Kanne', ['Fat', 'Kasse', 'Sekk'], '1 = fat, 3 = kanne, 4 = kasse, 5 = sekk.'),
          Q('Hva betyr bokstaven H i en UN-kode som 3H1?', 'Plast', ['Stål', 'Papp', 'Tre'], 'A = stål, G = papp, H = plast.'),
          Q('Emballasjen er merket med Y. Hvilke emballasjegrupper er den godkjent for?', 'II og III', ['Bare I', 'I, II og III', 'Bare III'], 'X = I–III, Y = II–III, Z = bare III.'),
          Q('Hva skal stå foran UN-nummeret på kolliet?', 'Bokstavene «UN»', ['Klassenummeret', 'Avsenders navn', 'Ingen ting'], 'For eksempel «UN 1203».'),
          Q('Hva viser miljømerket (fisk og tre)?', 'At stoffet er miljøfarlig', ['At emballasjen kan gjenvinnes', 'At stoffet er ufarlig', 'At kolliet skal stå kaldt'], 'Miljøfarlige stoffer får dette merket i tillegg til faresedler.'),
          Q('Erstatter et CLP-piktogram fareseddelen ved transport?', 'Nei', ['Ja, alltid', 'Ja, hvis det er stort nok', 'Bare i Norge'], 'CLP og ADR er to ulike regelverk med ulike formål.')
        ]),
        tf('t4-tf', 2, 'Sant eller usant: emballasje', [
          ['En kanne merket 3H1/Z kan brukes til et stoff i emballasjegruppe II.', false, 'Z er bare godkjent for emballasjegruppe III.'],
          ['Et stålfat merket 1A1/X kan brukes til stoffer i emballasjegruppe I, II og III.', true, 'X dekker alle tre gruppene (andre vilkår må også være oppfylt).'],
          ['Lastsikring gjør en lekkende kanne forsvarlig å transportere.', false, 'Utett emballasje skal ikke overleveres før skaden er utbedret.'],
          ['LQ-merket er det samme som fareseddel nummer 9.', false, 'LQ-merket viser emballering etter kapittel 3.4.']
        ]),
        { type: 'check', id: 't4-check', nivaa: 2, tittel: 'Finn feilene på kolliene', instr: 'Kryss av kolliene som har avvik. Alle inneholder UN 1203 bensin, emballasjegruppe II, fareseddel 3.', dok: 'Kontrolliste ved lasting', meta: 'Øving. Tenk på emballasjekode, merking og tilstand.', kolonner: ['Kolli', 'Det du ser'], rader: [
          { c: ['Kanne 1', '3H1/Y, «UN 1203», fareseddel 3, tett'], avvik: false, f: 'Y dekker gruppe II. Merket og tett.' },
          { c: ['Kanne 2', '3H1/Z, «UN 1203», fareseddel 3'], avvik: true, f: 'Z er bare for gruppe III. Bensin er gruppe II.' },
          { c: ['Kanne 3', '3H1/Y, fareseddel 3, ingen UN-nummer'], avvik: true, f: 'UN-nummeret mangler.' },
          { c: ['Kanne 4', '3H1/Y, «UN 1203», bare CLP-piktogram'], avvik: true, f: 'CLP erstatter ikke fareseddel 3.' },
          { c: ['Kanne 5', '3H1/Y, «UN 1203», fareseddel 3, våt og lukter bensin'], avvik: true, f: 'Utett emballasje skal ikke transporteres.' }
        ], etter: 'Bare kanne 1 kan sendes slik den er. De andre må rettes før transport.' },
        quiz('t4-q2', 2, 'Kontroller før lasting', [
          Q('Et kolli med væske i sammensatt emballasje mangler orienteringspiler. Hva er problemet?', 'Det kan bli stablet eller stå feil vei og lekke', ['Ingen ting', 'Det blir for tungt', 'Det får ikke fareseddel'], 'Orienteringspiler viser riktig vei opp.'),
          Q('Kolliet har fareseddel 3, men tabell A viser 6.1 og 3 for stoffet. Hva gjør du?', 'Melder avvik – fareseddel 6.1 mangler', ['Godtar det fordi hovedfaren er der', 'Fjerner fareseddel 3', 'Tegner 6.1 med tusj'], 'Alle faresedlene i kolonne 5 skal være på kolliet.')
        ]),
        quiz('t4-q3', 3, 'Vurder emballasje og merking', [
          Q('En kunde vil sende et stoff i emballasjegruppe I i en kanne merket 3H1/Y. Hva svarer du?', 'Nei – Y er bare godkjent for gruppe II og III', ['Ja, kanner er alltid godkjent', 'Ja, hvis kannen er ny', 'Ja, hvis det er under 30 kg'], 'Emballasjegruppe I krever X-godkjenning.'),
          Q('Hvorfor holder det ikke at produktet har CLP-merking?', 'CLP viser kjemikaliefare for brukeren, mens ADR-merkingen gir informasjon til transport og nødetater', ['CLP er alltid feil', 'CLP er bare på engelsk', 'Fordi CLP er for lite'], 'Merkene har ulike formål og regelverk.'),
          Q('En kasse med LQ-merke har også fareseddel 3. Hva tenker du?', 'Kolliet er enten LQ eller vanlig kolli – merkingen er uklar og bør avklares med avsender', ['Det er alltid riktig med begge', 'Fjern begge', 'Det betyr dobbelt så farlig'], 'LQ-kolli skal normalt merkes med LQ-merket, ikke faresedler. Avklar hva avsender har ment.'),
          Q('Hva gjør du med en kasse der innerkannene har lekket inn i pappen?', 'Avviser den fra transport og varsler ansvarlig', ['Snur kassen', 'Teiper rundt den', 'Legger den nederst'], 'Skadet og utett emballasje skal ikke transporteres.')
        ]),
        { type: 'reflect', id: 't4-r1', nivaa: 3, tittel: 'Forklar merkingen til en ny kollega', q: 'En ny kollega tror at CLP-merket på emballasjen er nok ved transport. Forklar forskjellen på CLP-piktogram, fareseddel og LQ-merke, og hvordan du kontrollerer hva kolliet skal ha.', punkter: ['CLP gjelder produktets kjemikaliefare', 'fareseddel viser transportfaren etter ADR', 'LQ-merket gjelder begrensede mengder etter kapittel 3.4', 'merkene kan ikke erstatte hverandre', 'UN-nummer og riktig rad i tabell A må kontrolleres'] },
        { type: 'voks', id: 't4-voks', tittel: 'Si fra om det du ser', tekst: ['Det er lett å la være å kommentere en liten feil på et kolli – det er jo noen andre som har pakket det.', 'Men en manglende fareseddel kan bety at brannvesenet ikke vet hva de står overfor.'], sporsmal: ['Hva gjør det vanskelig å si fra til en kunde?', 'Hvordan kan du si fra på en måte som hjelper?'], handling: 'Øv på setningen: «Jeg ser at dette kolliet mangler …, kan vi rette det før jeg tar det med?»' }
      ]
    },
    /* ============================ A-05 MERKING AV TRANSPORTENHETEN ============================ */
    {
      id: 't5', lok: 'A-05', tittel: 'Oransje skilt og store faresedler',
      kort: 'Les farenummeret, forstå når skiltene skal være tomme og når kjøretøyet trenger store faresedler.',
      bok: 'ADR/RID 2025: 5.3.1, 5.3.2, 5.3.2.3 og 3.4.13',
      mal: ['forklare når transportenheten skal ha oransje skilt', 'lese farenummer og UN-nummer på et oransje skilt', 'vite når kjøretøyet skal ha store faresedler', 'kontrollere at skiltene er riktige før avgang og fjernet eller tildekket når godset er losset'],
      punkter: [
        'Transportenheten skal ha <b>oransje skilt foran og bak</b> når den frakter farlig gods (med unntak, for eksempel ved 1.1.3.6). Ved kolli er skiltene normalt <b>tomme</b>.',
        'Ved <b>tank og bulk</b> har skiltet tall: øverst <b>farenummeret</b> (Kemler-tallet), nederst <b>UN-nummeret</b>. Eksempel: 33 over 1203 = bensin.',
        'Farenummeret: første siffer er hovedfaren (2 gass, 3 brannfarlig væske, 4 brannfarlig fast stoff, 5 oksiderende, 6 giftig, 7 radioaktiv, 8 etsende, 9 fare for voldsom reaksjon). Et <b>dobbelt siffer</b> betyr sterkere fare. <b>0</b> betyr ingen tilleggsfare. <b>X</b> foran betyr at stoffet reagerer farlig med vann.',
        'Eksempler: <b>30</b> diesel · <b>33</b> bensin · <b>23</b> propan · <b>80</b> svovelsyre · <b>268</b> ammoniakk · <b>90</b> miljøfarlig stoff.',
        '<b>Store faresedler</b> (minst 250 × 250 mm) skal på begge sider og bak ved tank og bulk, og ved kolli i klasse 1 og 7.',
        'Ved <b>begrensede mengder</b>: en transportenhet med tillatt totalvekt over 12 tonn som frakter mer enn 8 tonn brutto LQ-gods, skal ha LQ-merket foran og bak (3.4.13).',
        'Når godset er losset og kjøretøyet er rengjort, skal skiltene <b>tildekkes eller fjernes</b>. Feil skilt gir nødetatene feil informasjon.'
      ],
      figur: { svg: SVG_SKILT, tekst: 'Til venstre: oransje skilt med farenummer (33) og UN-nummer (1203) – brukes ved tank og bulk. Til høyre: tomt oransje skilt – brukes foran og bak ved kolli.' },
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't5-flash', tittel: 'Begrepskort: skilt og farenummer', kort: [
          ['Oransje skilt', 'Rektangulært oransje skilt (40 × 30 cm) foran og bak på transportenheten.'], ['Farenummer', 'Tallet øverst på det oransje skiltet. Viser faren.'],
          ['33', 'Meget brannfarlig væske, for eksempel bensin.'], ['30', 'Brannfarlig væske, for eksempel diesel.'], ['23', 'Brannfarlig gass, for eksempel propan.'],
          ['80', 'Etsende stoff, for eksempel svovelsyre.'], ['X foran tallet', 'Stoffet reagerer farlig med vann.'], ['Stor fareseddel', 'Minst 25 × 25 cm. Brukes på kjøretøy, container og tank.']
        ]},
        quiz('t5-q1', 1, 'Les skiltet', [
          Q('Hva står nederst på et oransje skilt med tall?', 'UN-nummeret', ['Farenummeret', 'Klassenummeret', 'Totalvekten'], 'Øverst farenummer, nederst UN-nummer.'),
          Q('Hva betyr første siffer 3 i farenummeret?', 'Brannfarlig væske', ['Gass', 'Etsende', 'Giftig'], '3 = brannfarlig væske (damp).'),
          Q('Hva betyr X foran farenummeret?', 'Stoffet reagerer farlig med vann', ['Stoffet er eksplosivt', 'Skiltet er ugyldig', 'Stoffet er ufarlig'], 'Ikke bruk vann på slike stoffer uten at fagfolk sier det.'),
          Q('Hva betyr et dobbelt siffer, som 33?', 'Sterkere fare', ['To ulike stoffer', 'Halv fare', 'Feil på skiltet'], 'Dobling betyr at faren er sterkere.'),
          Q('Hvordan ser det oransje skiltet normalt ut ved transport av kolli?', 'Tomt, uten tall', ['Med farenummer og UN-nummer', 'Med avsenders navn', 'Med en fareseddel'], 'Ved kolli er skiltene normalt tomme.'),
          Q('Hva er farenummeret for bensin (UN 1203)?', '33', ['30', '23', '80'], 'Bensin har farenummer 33.')
        ]),
        { type: 'match', id: 't5-match', nivaa: 1, tittel: 'Koble farenummer og betydning', par: [
          ['30', 'Brannfarlig væske'], ['33', 'Meget brannfarlig væske'], ['23', 'Brannfarlig gass'], ['80', 'Etsende stoff'], ['90', 'Miljøfarlig / forskjellige farlige stoffer'], ['X423', 'Brannfarlig fast stoff som reagerer farlig med vann']
        ]},
        tf('t5-tf', 2, 'Sant eller usant: merking av kjøretøyet', [
          ['En lastebil med kolli i klasse 3 skal ha store faresedler på sidene.', false, 'Ved kolli kreves store faresedler bare for klasse 1 og 7. Tank og bulk har alltid store faresedler.'],
          ['En tankbil skal ha store faresedler på begge sider og bak.', true, 'Se 5.3.1.'],
          ['Skiltene kan stå på etter lossing hvis du skal hente mer farlig gods i morgen.', false, 'Når godset er losset og kjøretøyet er rengjort, skal skiltene tildekkes eller fjernes.'],
          ['En transportenhet over 12 tonn med mer enn 8 tonn begrensede mengder skal ha LQ-merke foran og bak.', true, 'Se 3.4.13.']
        ]),
        quiz('t5-q2', 2, 'Bruk skiltet i en situasjon', [
          Q('Du ser en tankbil med skiltet 80 over 1830 i en ulykke. Hva vet du?', 'Den frakter et etsende stoff – svovelsyre', ['Den frakter brannfarlig gass', 'Den er tom og ufarlig', 'Den frakter bensin'], '80 = etsende. UN 1830 er svovelsyre.'),
          Q('Et skilt viser 268 over 1005. Hva betyr 268?', 'Giftig gass som også er etsende', ['Brannfarlig væske', 'Ufarlig gass', 'Radioaktivt'], '2 gass, 6 giftig, 8 etsende.')
        ]),
        quiz('t5-q3', 3, 'Vurder merkingen', [
          Q('Du har losset bensinkanner, men to kanner står igjen på planet. Hva gjør du med de oransje skiltene?', 'Lar dem stå synlige – det er fortsatt farlig gods om bord', ['Tar dem ned fordi det er lite igjen', 'Dekker til det ene', 'Snur dem'], 'Skiltene skal vise at det er farlig gods om bord så lenge det er det.'),
          Q('Hvorfor er feil skilting farlig ved en ulykke?', 'Nødetatene kan velge feil tiltak og utsette seg selv og andre for fare', ['Det gir bare bot', 'Det betyr ingenting', 'Det gjør bare bilen mindre synlig'], 'Merkingen er nødetatenes første informasjon.'),
          Q('En tankbil har tre tankrom med ulike stoffer. Hvorfor er det ikke nok med ett tallskilt foran?', 'Hvert tankrom må vise hva det inneholder, så nødetatene vet hva som er hvor', ['Det er nok', 'Bare det farligste teller', 'Tankrom skal aldri merkes'], 'Ved flere stoffer skal hvert tankrom merkes (se 5.3.2.1 og spesialiseringen tank).'),
          Q('Hva gjør du hvis et oransje skilt er så skittent at tallene ikke kan leses?', 'Vasker eller bytter det før avgang', ['Kjører – alle vet hva du frakter', 'Skriver tallene på et ark', 'Tar det av'], 'Merkingen skal være tydelig og lesbar.')
        ]),
        { type: 'reflect', id: 't5-r1', nivaa: 3, tittel: 'Forklar skiltet til en medelev', q: 'Forklar hvordan du leser skiltet 33 / 1203 og skiltet X423 / 1428. Hva forteller tallene, og hvorfor er det viktig for brannvesenet?', punkter: ['øverst farenummer, nederst UN-nummer', 'første siffer gir hovedfaren', 'dobbelt siffer betyr sterkere fare', 'X betyr farlig reaksjon med vann', 'kobler informasjonen til riktige tiltak ved uhell'] },
        { type: 'voks', id: 't5-voks', tittel: 'Skiltet snakker for deg', tekst: ['Når noe går galt, er det ikke sikkert du kan forklare hva du har lastet. Da er det skiltene og dokumentene som snakker for deg.', 'Riktig merking er en måte å passe på andre på – også når du ikke selv kan.'], sporsmal: ['Hvem er det skiltet egentlig er laget for?', 'Hva ville du ønsket å vite som brannmann?'], handling: 'Gå rundt et kjøretøy (eller et bilde av et) og si høyt hva du sjekker.' }
      ]
    },
    /* ============================ B-01 DOKUMENTER ============================ */
    {
      id: 't6', lok: 'B-01', tittel: 'Transportdokument og skriftlige instruksjoner',
      kort: 'Kontroller godsopplysningene og vit hvilke papirer som skal ligge i førerhuset.',
      bok: 'ADR/RID 2025: 5.4.1, 5.4.3, 8.1.2 og 1.10.1.4',
      mal: ['kontrollere de viktigste opplysningene i et transportdokument', 'vite hvilke dokumenter som skal følge med transportenheten', 'forklare hva de skriftlige instruksjonene er og hvem som gir dem', 'finne og forklare feil i et transportdokument'],
      punkter: [
        'Transportdokumentet skal blant annet ha <b>UN-nummer, varenavn, fareseddelnummer, emballasjegruppe</b> (når den er tildelt), <b>antall og type kolli, samlet mengde</b>, avsender og mottaker (5.4.1.1.1).',
        'Når transporten skal gjennom tunnel med restriksjoner, skal <b>tunnelkoden</b> stå etter godsopplysningene, for eksempel «UN 1203 BENSIN, 3, II, (D/E)».',
        'I Norge kan <b>deklarasjonsskjemaet for farlig avfall</b> brukes som transportdokument, men ikke utenfor Norge.',
        'I førerhuset skal blant annet dette finnes (8.1.2): transportdokumentet, de <b>skriftlige instruksjonene</b>, <b>ADR-kompetansebevis</b> når det kreves, <b>godkjenningssertifikat</b> for kjøretøyet når det kreves, og <b>bilde-ID</b> for hvert medlem av mannskapet.',
        '<b>Skriftlige instruksjoner</b> er et fast skjema på fire sider. Transportøren skal gi dem til mannskapet før turen, på et språk alle i mannskapet kan lese og forstå (5.4.3).',
        'Føreren skal kjenne godset som er lastet og vite hvordan instruksjonene brukes. Les dem før du kjører – ikke først når noe har skjedd.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't6-flash', tittel: 'Begrepskort: dokumenter', kort: [
          ['Transportdokument', 'Dokument med opplysninger om det farlige godset. Lages av avsender (5.4.1).'], ['Skriftlige instruksjoner', 'Fire sider med tiltak ved uhell og liste over utstyr. Gis av transportøren (5.4.3).'],
          ['ADR-kompetansebevis', 'Førerens bevis for bestått ADR-opplæring og prøve.'], ['Godkjenningssertifikat', 'Bevis for at kjøretøyet er godkjent for ADR når det kreves (9.1.3).'],
          ['Bilde-ID', 'Legitimasjon med bilde for hvert medlem av mannskapet (1.10.1.4).'], ['Tunnelkode i dokumentet', 'Står i parentes etter godsopplysningene, f.eks. (D/E).']
        ]},
        quiz('t6-q1', 1, 'Hva skal med?', [
          Q('Hvem lager transportdokumentet?', 'Avsender', ['Føreren', 'Mottakeren', 'Statens vegvesen'], 'Avsender skal gi transportøren transportdokumentet.'),
          Q('Hvem skal gi mannskapet de skriftlige instruksjonene?', 'Transportøren', ['Avsender', 'Mottaker', 'Kunden'], 'Se 5.4.3.2.'),
          Q('Hvor mange sider har de skriftlige instruksjonene?', 'Fire', ['To', 'Én', 'Ti'], 'Skjemaet har fire sider.'),
          Q('Hvilken opplysning skal alltid stå i godsopplysningene?', 'UN-nummeret', ['Prisen', 'Fakturanummeret', 'Førerens navn'], 'UN-nummer er første opplysning i rekkefølgen.'),
          Q('Hva skal hvert medlem av mannskapet ha med seg?', 'Legitimasjon med bilde', ['Bankkort', 'Pass alltid', 'Fødselsattest'], 'Bilde-ID kreves i 1.10.1.4.'),
          Q('Hvilket språk skal de skriftlige instruksjonene være på?', 'Et språk alle i mannskapet kan lese og forstå', ['Alltid engelsk', 'Språket i landet du kjører fra', 'Avsenders språk'], 'Se 5.4.3.2.')
        ]),
        { type: 'check', id: 't6-doc', nivaa: 2, tittel: 'Finn avvik i godsopplysningene', instr: 'Kryss av radene som har avvik. Oppdraget gjelder UN 1203 bensin i kolli, 400 L, ordinær ADR-transport gjennom tunnel med restriksjoner.', dok: 'Forenklet transportdokument', meta: 'Øving. Avsender og mottaker er riktige.', kolonner: ['Opplysning', 'Ført i dokumentet'], rader: [
          { c: ['UN-nummer og varenavn', 'UN 1203 BENSIN'], avvik: false, f: 'Riktig.' },
          { c: ['Fareseddel', '3'], avvik: false, f: 'Fareseddel 3 er riktig.' },
          { c: ['Emballasjegruppe', 'III'], avvik: true, f: 'UN 1203 bensin har emballasjegruppe II i oppføringen.' },
          { c: ['Kolli', '20'], avvik: true, f: 'Kollitypen mangler; antall alene er ikke nok.' },
          { c: ['Samlet mengde', '400'], avvik: true, f: 'Enheten mangler; det skal stå 400 L.' },
          { c: ['Tunnelkode', 'Ikke ført'], avvik: true, f: '(D/E) skal med når transporten går gjennom tunnel med restriksjoner.' }
        ], etter: 'Rettet: UN 1203 BENSIN, 3, II, (D/E). 20 kanner. Samlet mengde 400 L.' },
        tf('t6-tf', 2, 'Sant eller usant: papirene', [
          ['De skriftlige instruksjonene skal ligge lett tilgjengelig i førerhuset.', true, 'Mannskapet skal kunne bruke dem raskt.'],
          ['Deklarasjonsskjema for farlig avfall kan brukes som transportdokument i Sverige.', false, 'Det gjelder bare i Norge.'],
          ['ADR-kompetansebeviset skal være med når føreren må ha det.', true, 'Se 8.1.2.2.'],
          ['Det holder å ha transportdokumentet på mobilen til avsender.', false, 'Dokumentet skal følge transportenheten og være tilgjengelig ved kontroll og uhell.'],
          ['Føreren skal lese de skriftlige instruksjonene før turen starter.', true, 'Føreren skal kjenne godset og vite hvordan instruksjonene brukes.'],
          ['Tunnelkoden står alltid først i godsopplysningene.', false, 'Den står til slutt, i parentes.']
        ]),
        quiz('t6-q3', 3, 'Vurder dokumentene', [
          Q('Transportdokumentet sier UN 1202, men kolliene er merket UN 1203. Hva gjør du?', 'Stopper og får avklart hva som faktisk er lastet før avgang', ['Velger det som står i dokumentet', 'Velger det som står på kolliene', 'Kjører og sier fra etterpå'], 'Uoverensstemmelse kan gi feil tiltak ved uhell og feil tunnelvalg.'),
          Q('Hvorfor skal tunnelkoden stå i dokumentet?', 'Så føreren og kontrollører kan se hvilke tunneler transporten kan bruke', ['For at prisen skal bli riktig', 'Det er bare pynt', 'For å vise hvem som eier godset'], 'Tunnelkoden styrer rutevalget (8.6).'),
          Q('En ny kollega kan ikke lese norsk godt. Instruksjonene er bare på norsk. Hva er riktig?', 'Transportøren må skaffe instruksjoner på et språk kollegaen kan lese og forstå', ['Det er hans problem', 'Han kan bruke oversettelsesapp ved uhell', 'Ingen instruksjoner trengs'], 'Kravet gjelder hvert medlem av mannskapet.'),
          Q('Du har alle dokumentene, men har ikke lest de skriftlige instruksjonene. Hvorfor er det et problem?', 'Ved uhell har du ikke tid til å lære dem – du må vite hva du skal gjøre på forhånd', ['Det er ikke et problem', 'Politiet leser dem for deg', 'De gjelder bare for tankbil'], 'Føreren skal kjenne instruksjonene.')
        ]),
        { type: 'reflect', id: 't6-r1', nivaa: 3, tittel: 'Lag sjekkliste for førerhuset', q: 'Lag en kort sjekkliste over dokumentene du skal ha i førerhuset når du kjører 400 L bensin i kolli, og forklar kort hvorfor hvert dokument trengs.', punkter: ['transportdokument med riktige godsopplysninger', 'skriftlige instruksjoner på et språk du forstår', 'ADR-kompetansebevis når det kreves', 'bilde-ID for alle i mannskapet', 'godkjenningssertifikat når kjøretøyet må ha det', 'forklarer hensikten med hvert dokument'] },
        { type: 'voks', id: 't6-voks', tittel: 'Papir er også sikkerhet', tekst: ['Det kan føles som byråkrati å kontrollere papirer. Men et riktig transportdokument er det første nødetatene leser.', 'Når du tar dokumentene på alvor, tar du også nødetatenes sikkerhet på alvor.'], sporsmal: ['Hvorfor kan det være fristende å hoppe over papirene?', 'Hva kan skje hvis dokumentet er feil?'], handling: 'Les godsopplysningene høyt for en medelev og be ham eller henne finne én feil.' }
      ]
    },
    /* ============================ B-02 1.1.3.6 ============================ */
    {
      id: 't7', lok: 'B-02', tittel: 'Mengdelempelsen i 1.1.3.6',
      kort: 'Beregn riktig verdi og forstå hvilke krav som fortsatt gjelder.',
      bok: 'ADR/RID 2025: 1.1.3.6.2–1.1.3.6.5 og tabell A kolonne 15',
      mal: ['finne transportkategorien i tabell A', 'beregne verdi for blandet last etter 1.1.3.6.4', 'avgjøre om mengdevilkåret er oppfylt', 'forklare hvilke krav som faller bort og hvilke som fortsatt gjelder'],
      punkter: [
        'Finn <b>transportkategorien</b> i kolonne 15. Kategori 0 kan ikke bruke lempelsen. Kategori 4 har ubegrenset mengde i tabellen.',
        'Grensene per transportenhet er: kategori 1 <b>20</b>, kategori 2 <b>333</b>, kategori 3 <b>1000</b> (kg eller liter). Noen stoffer i kategori 1 har grense 50 – les merknaden i tabellen.',
        'Ved blandet last ganger du kategori 1 med <b>50</b>, kategori 2 med <b>3</b> og kategori 3 med <b>1</b>. Summen skal <b>ikke overstige 1000</b>. Stoffene med grense 50 i kategori 1 ganges med 20.',
        'Mengden regnes slik: væsker i <b>liter</b>, faste stoffer og flytende gasser i <b>kg netto</b>, gjenstander i <b>kg brutto</b>. Unntak: komprimerte gasser regnes i <b>liter vannvolum</b> for beholderen, og gjenstander i klasse 1 i <b>netto eksplosivt stoff</b> (1.1.3.6.3).',
        'Eksempel: bensin UN 1203 er kategori 2, diesel UN 1202 er kategori 3. Formelen blir bensin × 3 + diesel × 1.',
        'Lempelsen gjelder bare <b>kolli</b> – ikke tank. Den fjerner blant annet kravet om oransje skilt, skriftlige instruksjoner og ADR-kompetansebevis.',
        'Dette <b>gjelder fortsatt</b>: riktig klassifisering, emballering og kollimerking, transportdokument, lastsikring, opplæring etter 8.2.3 og minst ett slokkeapparat på 2 kg (8.1.4.2).'
      ],
      ndla: [L.lemp, L.adr],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't7-flash', tittel: 'Begrepskort: 1000-poeng', kort: [
          ['Transportkategori', 'Tall 0–4 i kolonne 15. Avgjør grensen og faktoren.'], ['Kategori 1', 'Grense 20. Faktor 50 (enkelte stoffer: grense 50, faktor 20).'],
          ['Kategori 2', 'Grense 333. Faktor 3.'], ['Kategori 3', 'Grense 1000. Faktor 1.'], ['Kategori 4', 'Ubegrenset.'], ['Kategori 0', 'Kan ikke bruke lempelsen.'],
          ['1000-poeng', 'Summen ved blandet last. Skal ikke overstige 1000.'], ['Transportenhet', 'Bil uten tilhenger, eller bil med én tilkoblet tilhenger.']
        ]},
        quiz('t7-q1', 1, 'Faktor og grense', [
          Q('Hvilken faktor brukes normalt for transportkategori 2?', '3', ['1', '20', '50'], 'Kategori 2 ganges med 3.'),
          Q('Hvilken faktor brukes for transportkategori 3?', '1', ['3', '10', '50'], 'Kategori 3 tas med med faktisk mengde.'),
          Q('Hva er riktig om beregnet verdi 1000?', 'Den overstiger ikke grensen', ['Den er alltid for høy', 'Den betyr at alle ADR-krav faller bort', 'Den gjelder bare tank'], 'Verdien skal ikke overstige 1000.'),
          Q('Hvor finner du transportkategorien?', 'Tabell A kolonne 15', ['Tabell A kolonne 7a', 'Skriftlige instruksjoner', 'Kapittel 5.3'], 'Kolonne 15 viser transportkategori og tunnelkode.'),
          Q('Hva er grensen for kategori 2 når bare ett stoff er lastet?', '333', ['20', '1000', '50'], '333 kg eller liter per transportenhet.'),
          Q('Hvordan regnes flytende gass som propan?', 'I kg netto', ['I liter', 'I antall flasker', 'I kg brutto med flaskene'], 'Flytende gasser regnes i kg netto.')
        ]),
        quiz('t7-q2', 2, 'Regn med blandet last', [
          Q('100 L bensin (kat. 2) og 300 L diesel (kat. 3). Hva blir verdien?', '600', ['400', '1000', '1300'], '100 × 3 + 300 × 1 = 600.'),
          Q('250 L bensin (kat. 2) og 300 L diesel (kat. 3). Hva blir verdien?', '1050', ['550', '750', '1000'], '250 × 3 + 300 = 1050. Over grensen.'),
          Q('240 L bensin (kat. 2) og 250 L diesel (kat. 3). Hva blir verdien?', '970', ['490', '720', '1060'], '240 × 3 + 250 = 970.'),
          Q('Lasten med verdi 970 får 30 L ekstra bensin. Ny verdi?', '1060', ['1000', '1030', '1090'], '270 × 3 + 250 = 1060.'),
          Q('Hvor mye bensin alene kan du ta med etter 1.1.3.6?', '333 L', ['1000 L', '20 L', '500 L'], 'Kategori 2 har grense 333.'),
          Q('Hvilke krav gjelder fortsatt innenfor 1.1.3.6?', 'Kollimerking, transportdokument og minst ett 2 kg slokkeapparat', ['Ingen krav', 'Bare oransje skilt', 'Bare ADR-kompetansebevis'], 'Se 1.1.3.6.2 og 8.1.4.2.')
        ]),
        { type: 'case', id: 't7-case', nivaa: 2, tittel: 'Kunden endrer bestillingen', intro: 'Du skal levere 100 L UN 1203 bensin og 300 L UN 1202 diesel i kolli. Klassifisering, emballasje og merking er oppgitt som korrekt. Ingen andre unntak brukes.', steg: [
          { q: 'Hva gjør du først?', valg: [{ t: 'Finner transportkategoriene i tabell A', ok: true, f: 'Du trenger riktig kategori før beregningen.' }, { t: 'Antar at alt under 1000 liter er unntatt', ok: false, f: 'Grensen gjelder beregnet verdi, ikke bare liter.' }, { t: 'Fjerner faresedlene', ok: false, f: 'Kollimerking faller ikke bort.' }] },
          { q: 'Beregnet verdi er 600. Hva betyr det?', valg: [{ t: 'Mengdevilkåret er oppfylt, men øvrige vilkår må kontrolleres', ok: true, f: 'En beregning alene godkjenner ikke transporten.' }, { t: 'Transporten er automatisk lovlig', ok: false, f: 'Emballasje, dokument, utstyr og opplæring må fortsatt være i orden.' }, { t: 'Føreren trenger ingen opplæring', ok: false, f: 'Opplæring etter 8.2.3 gjelder fortsatt.' }] },
          { q: 'Kunden legger til 150 L bensin. Hva gjør du?', valg: [{ t: 'Regner på nytt: 250 × 3 + 300 = 1050. Lempelsen kan ikke brukes, så ordinære ADR-krav må oppfylles', ok: true, f: 'Lasten må planlegges på nytt.' }, { t: 'Fordeler godset på bil og tilhenger og kaller det to transportenheter', ok: false, f: 'Bil med tilkoblet tilhenger er én transportenhet.' }, { t: 'Kjører fordi kunden har dårlig tid', ok: false, f: 'Tidspress endrer ikke grensen.' }] }
        ]},
        quiz('t7-q3', 3, 'Vurder lempelsen', [
          Q('Kan en tankbil med 300 L diesel i tanken bruke 1.1.3.6?', 'Nei, lempelsen gjelder bare kolli', ['Ja, under 1000', 'Ja, alltid for diesel', 'Bare om natta'], '1.1.3.6 gjelder transport i kolli.'),
          Q('Du har 200 L bensin, 300 L diesel og 50 kg propan (kat. 2). Er du innenfor?', 'Nei: 200 × 3 + 300 + 50 × 3 = 1050', ['Ja: 550', 'Ja: 1000', 'Nei: 1500'], 'Propan er kategori 2 og ganges med 3.'),
          Q('Hvorfor kan du ikke dele lasten på bil og tilhenger for å komme under 1000?', 'Bil med tilkoblet tilhenger er én transportenhet', ['Fordi tilhengeren er for liten', 'Det kan du alltid', 'Fordi tilhengeren må ha egen fører'], 'Grensen gjelder per transportenhet.'),
          Q('En kollega sier: «Under 1000 poeng er det ikke ADR.» Hva er det beste svaret?', 'Det er fortsatt ADR – noen krav faller bort, men klassifisering, merking, dokument, opplæring og slokkeapparat gjelder', ['Han har rett', 'Det er bare ADR i tunnel', 'Det er ADR bare med oransje skilt'], 'Lempelsen er delvis, ikke et fullt unntak.')
        ]),
        { type: 'voks', id: 't7-voks', tittel: 'Et tall er ikke hele svaret', tekst: ['Det er lett å bli fornøyd når regnestykket gir 970. Men tallet sier bare noe om én del av oppdraget.', 'Du kan regne riktig og likevel ta feil beslutning dersom du overser vilkårene rundt tallet.'], sporsmal: ['Har du stoppet etter et riktig regnestykke uten å vurdere hva svaret betyr?', 'Hvilke tre kontroller vil du alltid nevne etter 1000-poengberegningen?'], handling: 'Avslutt neste beregning med setningen «Dette betyr …, forutsatt at …».' }
      ]
    },
    /* ============================ B-03 LQ ============================ */
    {
      id: 't8', lok: 'B-03', tittel: 'Begrensede mengder (LQ)',
      kort: 'Skill LQ fra mengdelempelsen og kontroller inneremballasje, kolli og merking.',
      bok: 'ADR/RID 2025: kapittel 3.4 og tabell A kolonne 7a',
      mal: ['finne LQ-grensen i kolonne 7a', 'kontrollere mengde per inneremballasje og bruttomasse per kolli', 'gjenkjenne LQ-merket og vite når transportenheten skal merkes', 'forklare forskjellen mellom kapittel 3.4 og 1.1.3.6'],
      punkter: [
        '<b>Kolonne 7a</b> viser største mengde per inneremballasje eller gjenstand. Verdien <b>0</b> betyr at LQ ikke kan brukes.',
        'LQ-gods skal ligge i <b>inneremballasjer i egnet ytteremballasje</b> (3.4.2). Vanligvis er grensen <b>30 kg brutto</b> per kolli. For brett med krympe- eller strekkfilm er grensen <b>20 kg</b>.',
        'UN 1203 bensin har <b>1 L</b> i kolonne 7a. En femliterskanne blir ikke LQ selv om kassen er lett.',
        'LQ-kolliet merkes med <b>LQ-merket</b> (3.4.7) – et kvadrat på spissen med svart topp og bunn. Det er ikke en fareseddel.',
        'Avsender skal opplyse transportøren om <b>samlet bruttomasse</b> LQ-gods før transport (3.4.12). Frakter en transportenhet over 12 tonn mer enn <b>8 tonn</b> brutto LQ-gods, skal den ha LQ-merket foran og bak (3.4.13).',
        'LQ og 1.1.3.6 er <b>to ulike ordninger</b>. LQ vurderes per inneremballasje og kolli; 1.1.3.6 vurderes per transportenhet med transportkategori.'
      ],
      ndla: [L.adr],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't8-flash', tittel: 'Begrepskort: LQ', kort: [
          ['LQ', 'Limited quantities – begrensede mengder (kapittel 3.4).'], ['Kolonne 7a', 'Største mengde per inneremballasje ved LQ.'], ['0 i kolonne 7a', 'LQ kan ikke brukes.'],
          ['30 kg brutto', 'Vanlig grense per LQ-kolli.'], ['20 kg brutto', 'Grense for brett med krympe- eller strekkfilm.'], ['8 tonn', 'Mer enn 8 tonn LQ-gods på en transportenhet over 12 tonn gir LQ-merke foran og bak.']
        ]},
        quiz('t8-q1', 1, 'Hva kontrollerer du?', [
          Q('Hva viser kolonne 7a?', 'Største mengde per inneremballasje ved LQ', ['Transportkategori', 'Tunnelkode', 'Minste slokkekapasitet'], 'LQ-grensen gjelder hver inneremballasje.'),
          Q('Hva betyr 0 i kolonne 7a?', 'LQ kan ikke brukes', ['Ubegrenset mengde', 'Ingen fareseddel', 'Gratis transport'], '0 betyr at kapittel 3.4 ikke kan brukes.'),
          Q('Hva er vanlig grense for et LQ-kolli i ytteremballasje?', '30 kg brutto', ['20 kg netto', '1000 kg', '333 L'], 'Se 3.4.2.'),
          Q('Er LQ-merket en fareseddel?', 'Nei', ['Ja, nummer 3', 'Ja, nummer 9', 'Bare på tank'], 'LQ-merket viser at LQ-ordningen er brukt.'),
          Q('Hva er LQ-grensen for UN 1203 bensin?', '1 L', ['5 L', '30 L', '333 L'], 'Kolonne 7a viser 1 L.'),
          Q('Når skal transportenheten merkes med LQ-merke foran og bak?', 'Når en transportenhet over 12 tonn har mer enn 8 tonn brutto LQ-gods', ['Alltid', 'Aldri', 'Over 1000 poeng'], 'Se 3.4.13.')
        ]),
        { type: 'case', id: 't8-case', nivaa: 2, tittel: 'Velg riktig emballering', intro: 'Et lager vil sende UN 1203 bensin. Kolonne 7a viser 1 L. Vurder bare de oppgitte LQ-vilkårene.', steg: [
          { q: 'A: 10 beholdere à 1 L i egnet lukket kasse, 14 kg brutto. Første vurdering?', valg: [{ t: 'Kan være aktuelt når øvrige krav er oppfylt', ok: true, f: 'Innenfor 1 L og under 30 kg.' }, { t: 'Kan aldri brukes som LQ', ok: false, f: 'Mengdene er innenfor grensene.' }, { t: 'Er automatisk godkjent', ok: false, f: 'Emballasje, merking og lastsikring må også kontrolleres.' }] },
          { q: 'B: 2 beholdere à 5 L i kasse, 14 kg brutto. Hva er problemet?', valg: [{ t: 'Hver inneremballasje er over 1 L', ok: true, f: 'Grensen gjelder hver inneremballasje.' }, { t: 'Kassen er for tung', ok: false, f: '14 kg er under 30 kg.' }, { t: 'For få beholdere', ok: false, f: 'Antallet er ikke problemet.' }] },
          { q: 'C: 10 beholdere à 1 L i kasse, 32 kg brutto. Hva er problemet?', valg: [{ t: 'Kassen er over 30 kg brutto', ok: true, f: 'Kolliet er for tungt.' }, { t: 'Inneremballasjene er for store', ok: false, f: '1 L er innenfor.' }, { t: 'LQ krever tank', ok: false, f: 'LQ gjelder små inneremballasjer.' }] }
        ]},
        tf('t8-tf', 2, 'LQ eller 1000-poeng?', [
          ['Du kan avgjøre LQ ved å telle totalt antall liter på bilen.', false, 'Du må kontrollere 7a, emballeringen og bruttomassen per kolli.'],
          ['1.1.3.6 og kapittel 3.4 er samme ordning.', false, 'De har ulike vilkår.'],
          ['Transportøren skal få opplysning om samlet bruttomasse LQ-gods før transport.', true, 'Se 3.4.12.'],
          ['En 5-liters kanne med bensin blir LQ dersom kassen veier under 30 kg.', false, 'UN 1203 har 1 L i kolonne 7a.'],
          ['Et brett med strekkfilm og LQ-gods kan veie inntil 20 kg brutto.', true, 'Se 3.4.2.'],
          ['LQ-merket skal ha samme farge som fareseddel 3.', false, 'LQ-merket er svart og hvitt, ikke rødt.']
        ]),
        quiz('t8-q3', 3, 'Vurder LQ', [
          Q('En kunde sender 9 tonn LQ-gods i en lastebil med tillatt totalvekt 26 tonn. Hva må du passe på?', 'Transportenheten skal ha LQ-merke foran og bak', ['Ingenting', 'Oransje skilt med tall', 'Store faresedler'], 'Over 8 tonn brutto LQ-gods på en transportenhet over 12 tonn gir LQ-merke foran og bak (3.4.13).'),
          Q('Hvorfor gjelder LQ-grensen per inneremballasje og ikke per bil?', 'Fordi faren ved lekkasje er liten når hver beholder er liten og godt pakket', ['Fordi det er lettere å telle', 'Det er tilfeldig', 'Fordi bilen ikke betyr noe'], 'Små, godt pakkede enheter gir lav risiko.'),
          Q('Du har både LQ-kolli og vanlige kolli med bensin på samme bil. Hva er riktig arbeidsmåte?', 'Vurdere LQ-kolliene etter 3.4 og de vanlige kolliene etter vanlige regler eller 1.1.3.6', ['Regne alt som LQ', 'Regne alt som vanlige kolli uten å skille', 'Ignorere LQ-kolliene'], 'Ordningene vurderes hver for seg.'),
          Q('Et LQ-kolli lekker. Hva gjør du?', 'Behandler det som skadet emballasje – det skal ikke transporteres før skaden er utbedret', ['Det er LQ, så det er ufarlig', 'Kjører med det', 'Legger det i førerhuset'], 'LQ betyr ikke at godset er ufarlig.')
        ]),
        { type: 'reflect', id: 't8-r1', nivaa: 3, tittel: 'Forklar forskjellen', q: 'Forklar en medelev forskjellen mellom begrensede mengder (kapittel 3.4) og mengdelempelsen (1.1.3.6). Bruk bensin som eksempel.', punkter: ['LQ-grensen finnes i kolonne 7a', 'LQ vurderer mengde per inneremballasje og bruttomasse per kolli', '1.1.3.6 bruker transportkategori og beregnet verdi per transportenhet', 'ordningene har ulike merke- og dokumentkrav', 'bensin har 1 L i 7a', 'bensin er kategori 2 og ganges med 3'] },
        { type: 'voks', id: 't8-voks', tittel: 'Små mengder, fullt ansvar', tekst: ['Begrensede mengder kan få det til å høres ut som om faren er borte. Det er den ikke – den er bare mindre.', 'Profesjonelle tar også små ting på alvor.'], sporsmal: ['Hva skjer med holdningen din når noe kalles «lite farlig»?', 'Hvordan kan du holde fokus på små oppdrag?'], handling: 'Sjekk ett LQ-kolli i dag like nøye som et vanlig kolli.' }
      ]
    },
    /* ============================ B-04 TRANSPORTENHETEN OG UTSTYR ============================ */
    {
      id: 't9', lok: 'B-04', tittel: 'Transportenheten, utstyr og slokkeapparater',
      kort: 'Hva en transportenhet er, hvilket kjøretøy som må være godkjent, og hvilket utstyr som skal være med.',
      bok: 'ADR/RID 2025: 1.2.1, 8.1.1, 8.1.4, 8.1.5, 9.1 og skriftlige instruksjoner side 4',
      mal: ['forklare hva en transportenhet er', 'finne krav til slokkeapparater ut fra tillatt totalvekt', 'kontrollere personlig verneutstyr og annet utstyr etter 8.1.5', 'vite når kjøretøyet må være ADR-godkjent'],
      punkter: [
        'En <b>transportenhet</b> er en bil uten tilhenger, eller en bil med <b>én</b> tilkoblet tilhenger (8.1.1). Grensene i ADR gjelder ofte per transportenhet.',
        'Kjøretøy for tank og eksplosiver (typene EX/II, EX/III, FL, AT og MEMU) må ha <b>godkjenningssertifikat</b>. Det fornyes ved <b>årlig kontroll hos Statens vegvesen</b> (9.1.3). En vanlig lastebil med kolli trenger normalt ikke dette.',
        'Slokkeapparater etter <b>8.1.4.1</b>: minst <b>to apparater</b>, der ett er på minst <b>2 kg</b> pulver for motor eller førerhus. Samlet kapasitet (2 kg-apparatet medregnet): inntil 3,5 t minst <b>4 kg</b> · over 3,5–7,5 t minst <b>8 kg</b> · over 7,5 t minst <b>12 kg</b>. Over 3,5 t skal minst ett av apparatene være på <b>6 kg</b>.',
        'Ved 1.1.3.6 holder det med <b>ett apparat på 2 kg</b> (8.1.4.2). Apparatene skal være <b>plombert</b> og merket med dato for neste kontroll.',
        'Utstyr etter <b>8.1.5</b> per transportenhet: <b>stoppekloss</b> per kjøretøy, <b>to frittstående varselsignaler</b> og <b>øyeskyllevæske</b> (ikke for fareseddel 1 og 2). Per person: <b>varselvest, lommelykt, vernehansker og øyevern</b>.',
        'Tilleggsutstyr: <b>fluktmaske</b> til alle ved fareseddel 2.3 eller 6.1. <b>Spade, tetning for sluk og oppsamlingsbeholder</b> ved fareseddel 3, 4.1, 4.3, 8 eller 9 (faste stoffer og væsker).',
        'Lommelykta skal ikke ha metalloverflater som kan gi gnister. Listen står også på side 4 i de skriftlige instruksjonene.'
      ],
      figur: { svg: SVG_ENHET, tekst: 'Bil med én tilhenger er én transportenhet. Oransje skilt foran og bak. Store faresedler på sidene og bak ved tank og bulk, og ved kolli i klasse 1 og 7.' },
      ndla: [L.adr, L.svv],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't9-flash', tittel: 'Begrepskort: utstyr', kort: [
          ['Transportenhet', 'Bil uten tilhenger, eller bil med én tilkoblet tilhenger.'], ['Godkjenningssertifikat', 'ADR-godkjenning for EX/II, EX/III, FL, AT og MEMU. Fornyes årlig.'],
          ['2 kg-apparat', 'Alle transportenheter skal ha minst ett for motor/førerhus.'], ['Over 7,5 t', 'Minst 12 kg slokkekapasitet totalt (2 kg-apparatet medregnet), minst ett apparat på 6 kg.'],
          ['Stoppekloss', 'Minst én per kjøretøy.'], ['Varselsignaler', 'To frittstående, f.eks. kjegler eller trekanter.'],
          ['Fluktmaske', 'Kreves for alle i mannskapet ved fareseddel 2.3 eller 6.1.'], ['Spade, sluktetning, oppsamlingsbeholder', 'Kreves ved fareseddel 3, 4.1, 4.3, 8 eller 9.']
        ]},
        quiz('t9-q1', 1, 'Hva skal være med?', [
          Q('Hva er en transportenhet?', 'En bil uten tilhenger, eller bil med én tilkoblet tilhenger', ['Bare tilhengeren', 'Alle kjøretøy i firmaet', 'En bil med to tilhengere'], 'Se 1.2.1 og 8.1.1.'),
          Q('Hvor mange frittstående varselsignaler skal transportenheten ha?', 'To', ['Ett', 'Fire', 'Ingen'], 'Se 8.1.5.2.'),
          Q('Hvor mange stoppeklosser kreves minst for en lastebil uten tilhenger?', 'Én', ['To per aksel', 'Ingen', 'Fire'], 'Minst én per kjøretøy.'),
          Q('Hvilket personlig utstyr skal hver person i mannskapet ha?', 'Varselvest, lommelykt, vernehansker og øyevern', ['Bare varselvest', 'Hjelm og vernesko', 'Ingenting'], 'Se 8.1.5.2.'),
          Q('Hvilket slokkeapparat skal alle transportenheter ha?', 'Minst ett på 2 kg pulver for motor eller førerhus', ['Ett skumapparat på 50 L', 'Ingen', 'En hageslange'], 'Se 8.1.4.1 a.'),
          Q('Hvor ofte kontrolleres et ADR-godkjent kjøretøy hos Statens vegvesen?', 'Hvert år', ['Hvert femte år', 'Aldri', 'Hver måned'], 'Godkjenningssertifikatet fornyes ved årlig kontroll.')
        ]),
        quiz('t9-q2', 2, 'Kontroller utstyret', [
          Q('Transportenheten er over 7,5 tonn og har 2 kg + 6 kg pulver. Hva er problemet?', 'Samlet kapasitet er 8 kg, kravet er minst 12 kg', ['For mange apparater', '2 kg-apparatet er for stort', 'Det mangler fluktmaske'], 'Over 7,5 t kreves minst 12 kg.'),
          Q('To personer i mannskapet, men bare én beskyttelsesbrille. Vurdering?', 'Én brille mangler', ['Én er nok per bil', 'Briller kreves bare i tank', 'Vest kan erstatte brille'], 'Hver person skal ha øyevern.'),
          Q('Hva kreves i tillegg for væske med fareseddel 3?', 'Spade, tetning for sluk og oppsamlingsbeholder', ['Bare fluktmaske', 'Kjetting og jekk', 'Ingenting'], 'Se 8.1.5.3.'),
          Q('Du frakter et stoff med fareseddel 6.1. Hva må hver person i tillegg ha?', 'Fluktmaske', ['Brannhjelm', 'Røykdykkerutstyr', 'Ingenting'], 'Fluktmaske ved fareseddel 2.3 og 6.1.'),
          Q('Bilen er 5 tonn tillatt totalvekt. Hvor mye slokkekapasitet kreves totalt?', 'Minst 8 kg', ['Minst 4 kg', 'Minst 12 kg', '2 kg'], 'Over 3,5 t og inntil 7,5 t: minst 8 kg.'),
          Q('Slokkeapparatet mangler plombe. Hva gjør du?', 'Bytter det før avgang', ['Kjører – det virker sikkert', 'Teiper plomben', 'Fjerner det'], 'Apparatet skal være plombert og kontrollert (8.1.4.4).')
        ]),
        tf('t9-tf', 2, 'Sant eller usant: kjøretøy og utstyr', [
          ['En vanlig lastebil som bare frakter kolli i klasse 3, trenger normalt ikke ADR-godkjenningssertifikat.', true, 'Sertifikat kreves for EX/II, EX/III, FL, AT og MEMU.'],
          ['En bil med to tilhengere er lov med farlig gods.', false, 'En transportenhet kan ha høyst én tilhenger.'],
          ['Øyeskyllevæske kreves ikke ved fareseddel 1 og 2.', true, 'Se 8.1.5.2.'],
          ['Ved 1.1.3.6 holder det med ett 2 kg slokkeapparat.', true, 'Se 8.1.4.2.']
        ]),
        quiz('t9-q3', 3, 'Vurder utstyr og kjøretøy', [
          Q('Du skal kjøre kolli med fareseddel 3 og 8 i en bil på 12 tonn. Hva er riktig utstyr i tillegg til det vanlige?', 'Spade, tetning for sluk og oppsamlingsbeholder – og minst 12 kg slokkekapasitet', ['Bare fluktmaske', 'Ingenting ekstra', 'Bare én varseltrekant'], 'Fareseddel 3 og 8 utløser 8.1.5.3, og over 7,5 t kreves 12 kg.'),
          Q('Hvorfor skal lommelykta ikke ha metalloverflater som kan gi gnister?', 'Gnister kan antenne brannfarlige damper ved lekkasje', ['Det er bare for vekt', 'Den blir for tung', 'Det har ingen betydning'], 'Se 8.1.5.2 og 8.3.4.'),
          Q('Godkjenningssertifikatet til en tankbil gikk ut i går. Kan du kjøre?', 'Nei – kjøretøyet må ha gyldig sertifikat', ['Ja, en uke til', 'Ja, hvis tanken er nesten tom', 'Ja, innenfor Norge'], 'Sertifikatet må være gyldig.'),
          Q('Hva kontrollerer myndighetene ofte ved utekontroll?', 'Dokumenter, merking, lastsikring, slokkeapparater og utstyr etter 8.1.5', ['Bare dekktrykk', 'Bare radioen', 'Bare førerens alder'], 'Utstyr og dokumenter er vanlige kontrollpunkter.')
        ]),
        { type: 'sort', id: 't9-sort', nivaa: 2, tittel: 'Hva gjelder per kjøretøy, og hva per person?', kat: ['Per transportenhet / kjøretøy', 'Per person i mannskapet'], items: [
          ['Stoppekloss', 0], ['To frittstående varselsignaler', 0], ['Øyeskyllevæske', 0], ['Varselvest', 1], ['Lommelykt', 1], ['Vernehansker', 1], ['Øyevern', 1], ['Fluktmaske (ved 2.3 eller 6.1)', 1]
        ]},
        { type: 'reflect', id: 't9-r1', nivaa: 3, tittel: 'Skriv avviksmeldingen', q: 'Skriv en kort melding til transportlederen. Bilen er 14 tonn. Det er 2 kg + 6 kg pulver, én beskyttelsesbrille til to personer, og tetning for sluk og oppsamlingsbeholder mangler. Lasten er bensin i kolli (fareseddel 3).', punkter: ['slår fast at avgang må vente', 'forklarer at kravet er minst 12 kg', 'påpeker manglende øyevern', 'påpeker manglende utstyr etter 8.1.5.3', 'viser til ADR-avsnitt', 'ber om ny kontroll før avgang'] },
        { type: 'voks', id: 't9-voks', tittel: 'Utstyret er for deg', tekst: ['Det er lett å se på utstyrslisten som noe kontrollørene bryr seg om. Men vernebrillene og fluktmasken er det som beskytter deg den dagen noe skjer.', 'Å sjekke eget utstyr er å ta vare på seg selv.'], sporsmal: ['Hvilket utstyr ville du savnet mest ved en lekkasje?', 'Hvorfor glemmer folk å sjekke utstyret?'], handling: 'Lag en huskeregel for utstyret og si den til en medelev.' }
      ]
    },
    /* ============================ B-05 LASTING ============================ */
    {
      id: 't10', lok: 'B-05', tittel: 'Lasting, stuing og samlastingsforbud',
      kort: 'Kontroller før lasting, sikre kolliene, hold farlig gods unna mat og vit hva som ikke kan lastes sammen.',
      bok: 'ADR/RID 2025: 7.5.1, 7.5.2, 7.5.4, 7.5.7, 7.5.8 og 7.5.9',
      mal: ['vite hva som skal kontrolleres før lasting starter', 'bruke tabellen i 7.5.2.1 til å finne samlastingsforbud', 'skille farlig gods fra matvarer og dyrefôr etter 7.5.4', 'sikre og stue kolli forsvarlig og rengjøre etter lossing'],
      punkter: [
        'Før lasting kontrolleres dokumenter og kjøretøy. Lasting skal <b>ikke</b> skje hvis kontrollen viser feil ved kjøretøyet, utstyret eller dokumentene (7.5.1).',
        '<b>Samlastingsforbud</b> (7.5.2.1): kolli med visse faresedler skal ikke lastes i samme kjøretøy eller container. Bruk tabellen og fotnotene. Kolli med fareseddel 1 er det viktigste eksempelet.',
        'Kolli med fareseddel <b>6.1 eller 6.2</b> (og noen kolli med fareseddel 9) skal holdes atskilt fra <b>mat, andre konsumvarer og dyrefôr</b> (7.5.4) – for eksempel med skillevegger like høye som kolliene eller minst <b>0,8 m</b> avstand.',
        'Kolliene skal være <b>sikret</b> slik at de ikke kan flytte seg, velte eller skades (7.5.7). Bruk stropper, sperrebjelker, blokkering eller fylling av tomrom. Ikke kast eller slipp kolli.',
        'Kolli skal ikke stables høyere enn de er laget for. Følg <b>orienteringspilene</b>.',
        'Har det lekket farlig gods i kjøretøyet, skal det <b>rengjøres</b> så snart som mulig og i alle fall før ny lasting (7.5.8).',
        '<b>Røyking er forbudt</b> under håndtering, nær kjøretøyet og inne i det. Det gjelder også e-sigaretter (7.5.9 og 8.3.5).'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't10-flash', tittel: 'Begrepskort: lasting', kort: [
          ['Samlastingsforbud', 'Visse faresedler skal ikke lastes sammen i samme kjøretøy eller container (7.5.2).'], ['7.5.4', 'Atskillelse fra mat, konsumvarer og dyrefôr.'],
          ['0,8 m', 'Avstand som kan brukes for å skille 6.1/6.2 fra mat (eller skillevegg like høy som kolliene).'], ['Stuing', 'Hvordan kolliene plasseres og sikres i lasterommet.'],
          ['Rengjøring etter lossing', 'Lekkasje skal fjernes før ny lasting (7.5.8).'], ['Røykeforbud', 'Gjelder under håndtering, nær og i kjøretøyet – også e-sigaretter.']
        ]},
        { type: 'order', id: 't10-order', nivaa: 1, tittel: 'Riktig rekkefølge ved lasting', steg: ['Kontroller dokumentene og at du har riktig utstyr', 'Kontroller at kjøretøyet og lasterommet er i orden', 'Kontroller kolliene: merking, emballasje og om noe lekker', 'Sjekk samlastingsforbud og atskillelse fra mat', 'Last og sikre kolliene', 'Sett opp riktig merking av transportenheten'] },
        quiz('t10-q1', 1, 'Lasteregler', [
          Q('Hvor står samlastingsforbudet?', '7.5.2', ['8.1.4', '5.4.3', '3.4.7'], 'Tabellen i 7.5.2.1 viser hvilke faresedler som ikke kan lastes sammen.'),
          Q('Hvilke kolli skal holdes atskilt fra mat og dyrefôr?', 'Kolli med fareseddel 6.1 eller 6.2', ['Kolli med fareseddel 3', 'Alle LQ-kolli', 'Kolli med fareseddel 2.2'], 'Se 7.5.4.'),
          Q('Når skal kjøretøyet rengjøres etter lekkasje?', 'Så snart som mulig og før ny lasting', ['Etter neste tur', 'Aldri', 'Bare om vinteren'], 'Se 7.5.8.'),
          Q('Gjelder røykeforbudet også e-sigaretter?', 'Ja', ['Nei', 'Bare inne', 'Bare med fareseddel 1'], 'Se 7.5.9 og 8.3.5.'),
          Q('Hva skal du gjøre hvis kontrollen viser feil ved kjøretøyet før lasting?', 'Ikke laste før feilen er rettet', ['Laste og rette senere', 'Laste halvparten', 'Ringe kunden og kjøre'], 'Se 7.5.1.'),
          Q('Hvilken faresedel er det viktigste eksempelet på samlastingsforbud?', 'Fareseddel 1 (eksplosiver)', ['Fareseddel 9', 'Fareseddel 2.2', 'Fareseddel 3'], 'Eksplosiver kan som hovedregel ikke lastes med annet farlig gods – se tabellen og fotnotene.')
        ]),
        tf('t10-tf', 2, 'Sant eller usant: stuing', [
          ['Kolli med fareseddel 6.1 kan stå rett ved siden av matvarer hvis det er god plass ellers på bilen.', false, 'De må skilles med skillevegg eller avstand etter 7.5.4.'],
          ['Det er greit å kaste lette kolli inn i bilen hvis de har fareseddel 9.', false, 'Kolli skal ikke kastes eller utsettes for slag (7.5.7).'],
          ['Kolli skal sikres slik at de ikke kan flytte seg under transport.', true, 'Se 7.5.7.1.'],
          ['Orienteringspiler viser hvilken vei kolliet skal stå.', true, 'Følg pilene når du laster.']
        ]),
        quiz('t10-q2', 2, 'Last riktig', [
          Q('Du skal laste kolli med fareseddel 6.1 og paller med brød. Hva gjør du?', 'Skiller dem med skillevegg like høy som kolliene eller minst 0,8 m avstand', ['Stabler brødet oppå', 'Setter dem tett sammen', 'Det finnes ingen regler'], 'Se 7.5.4.'),
          Q('Et kolli står løst midt i lasterommet. Hva er riktig?', 'Sikre det mot å flytte seg, f.eks. med stropp eller blokkering', ['La det stå – det er tungt', 'Legg en jakke rundt', 'Kjør forsiktig'], 'Se 7.5.7.'),
          Q('Etter lossing ser du en våt flekk som lukter syre. Hva gjør du?', 'Rengjør etter rutinen (med riktig verneutstyr) før ny lasting', ['Laster nytt gods oppå', 'Venter til den tørker', 'Dekker den til med papp'], 'Se 7.5.8.'),
          Q('En kunde vil laste fyrverkeri og kolli med bensin på samme bil. Hva gjør du?', 'Slår opp samlastingsforbudet i 7.5.2.1 før lasting', ['Laster – det er bare fyrverkeri', 'Laster fyrverkeriet øverst', 'Spør kunden'], 'Klasse 1 har strenge samlastingsregler.')
        ]),
        quiz('t10-q3', 3, 'Vurder lasteplanen', [
          Q('Hvorfor finnes samlastingsforbudet?', 'Noen stoffer kan reagere farlig med hverandre eller gjøre en brann eller eksplosjon mye verre', ['For å fylle bilen bedre', 'For at tollen skal gå raskere', 'Det er bare for skipstransport'], 'Atskillelse reduserer følgene av lekkasje og brann.'),
          Q('Du har plass til alt bare hvis 6.1-kolliene står inntil kjøledisken med mat. Hva gjør du?', 'Planlegger lasten på nytt eller deler den – kravet i 7.5.4 gjelder uansett', ['Kjører – det er bare én tur', 'Setter en plastpose mellom', 'Ber kunden godta det'], 'Plassmangel er ikke et unntak.'),
          Q('Hva er den sikreste måten å hindre at kolli flytter seg?', 'Kombinere blokkering mot fast vegg med surring der det trengs', ['Bare stable dem høyt', 'Stole på friksjon', 'Kjøre sakte'], 'Lastsikring etter 7.5.7 og vanlige lastsikringsregler.'),
          Q('Du merker røyklukt fra lasterommet under lasting. Hva gjør du?', 'Stanser lastingen, varsler og følger beredskapsrutinen', ['Laster ferdig raskt', 'Lukker dørene', 'Tenner lys for å se bedre'], 'Stopp og varsle – ikke fortsett.')
        ]),
        { type: 'reflect', id: 't10-r1', nivaa: 3, tittel: 'Lag en lasteplan', q: 'Du skal laste kolli med fareseddel 3, kolli med fareseddel 6.1 og paller med dyrefôr på samme bil. Beskriv hvordan du kontrollerer, plasserer og sikrer lasten, og hvilke ADR-avsnitt du bruker.', punkter: ['kontrollerer dokumenter og kjøretøy før lasting (7.5.1)', 'sjekker samlastingsforbud i 7.5.2.1', 'skiller 6.1 fra dyrefôr etter 7.5.4', 'sikrer kolliene etter 7.5.7', 'nevner røykeforbud og rengjøring ved lekkasje'] },
        { type: 'voks', id: 't10-voks', tittel: 'Ro i lasting', tekst: ['De fleste uhell med farlig gods skjer ved lasting og lossing – ikke på vegen.', 'Når det haster, gjør vi flere feil. God lasting handler om å holde roen og ta én ting om gangen.'], sporsmal: ['Hva gjør deg stresset når du laster?', 'Hva kan du gjøre for å holde roen?'], handling: 'Ta tre rolige pust før du begynner å laste neste gang.' }
      ]
    },
    /* ============================ C-01 ATFERD ============================ */
    {
      id: 't11', lok: 'C-01', tittel: 'Atferd under transport',
      kort: 'Passasjerer, parkering, tilsyn, røyking og hva mannskapet ikke skal gjøre underveis.',
      bok: 'ADR/RID 2025: 8.3, 8.4, 8.5 og tabell A kolonne 19',
      mal: ['kjenne reglene i 8.3 som mannskapet skal følge', 'forklare kravene til parkering og tilsyn med kjøretøyet', 'vite hva S-kodene i kolonne 19 betyr for føreren', 'ta trygge valg underveis selv når det er tidspress'],
      punkter: [
        '<b>Ingen passasjerer</b>: bare mannskapet får være med i en transportenhet med farlig gods (8.3.1). Mannskapet er føreren og den som følger med av sikkerhets-, opplærings- eller driftsgrunner.',
        'Mannskapet skal kunne bruke <b>slokkeapparatene</b> (8.3.2) og skal <b>ikke åpne kolli</b> med farlig gods (8.3.3).',
        'Ikke bruk <b>lys med åpen flamme</b> (8.3.4). <b>Røyking</b> og e-sigaretter er forbudt ved håndtering, nær og i kjøretøyet (8.3.5).',
        '<b>Motoren skal være av</b> under lasting og lossing, med mindre den trengs for å drive pumper eller annet utstyr (8.3.6).',
        'Parkert kjøretøy skal ha <b>parkeringsbremsen satt på</b>. Tilhenger uten egne bremser skal sikres med stoppeklosser (8.3.7).',
        'For visse farlige stoffer og mengder krever kolonne 19 og <b>8.5</b> <b>tilsyn</b> med kjøretøyet når det står parkert (8.4) – eller parkering på et sikret sted.',
        'Kjør defensivt, hold god avstand og planlegg pauser. <b>Temperaturkontrollert</b> gods og <b>litiumbatterier</b> kan gi brann eller varmeutvikling – følg avsenders og transportørens prosedyrer hvis noe ikke stemmer.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't11-flash', tittel: 'Begrepskort: atferd', kort: [
          ['Mannskap', 'Føreren og den som følger med av sikkerhets-, opplærings- eller driftsgrunner.'], ['Passasjerforbud', 'Ingen andre enn mannskapet får sitte på (8.3.1).'],
          ['Åpne kolli', 'Mannskapet skal ikke åpne kolli med farlig gods (8.3.3).'], ['Motor av', 'Under lasting og lossing, med mindre motoren driver pumper (8.3.6).'],
          ['Tilsyn', 'Krav om at kjøretøyet passes på når det står parkert (8.4 og 8.5).'], ['S-kode', 'Særlig bestemmelse for drift i kolonne 19, forklart i 8.5.']
        ]},
        quiz('t11-q1', 1, 'Regler for mannskapet', [
          Q('Kan du ta med en venn som passasjer når du kjører farlig gods?', 'Nei, bare mannskapet får være med', ['Ja, hvis han har bilbelte', 'Ja, i Norge', 'Ja, på korte turer'], 'Se 8.3.1.'),
          Q('Hva sier ADR om å åpne kolli underveis?', 'Mannskapet skal ikke åpne kolli med farlig gods', ['Det er lov for å sjekke innholdet', 'Det er lov om vinteren', 'Det er påbudt ved hver pause'], 'Se 8.3.3.'),
          Q('Skal motoren gå under lossing?', 'Nei, med mindre den trengs for å drive pumper eller utstyr', ['Ja, alltid', 'Bare om vinteren', 'Bare for varme i førerhuset'], 'Se 8.3.6.'),
          Q('Hva skal du alltid gjøre når du parkerer?', 'Sette på parkeringsbremsen', ['La motoren gå', 'Åpne lasterommet', 'Ta av skiltene'], 'Se 8.3.7.'),
          Q('Hvor finner du S-kodene som gjelder et stoff?', 'Tabell A kolonne 19', ['Kolonne 7a', 'Kolonne 2', 'Tabell B'], 'Kolonne 19 viser S-kodene. De forklares i 8.5.'),
          Q('Hva må hver person i mannskapet kunne?', 'Bruke slokkeapparatene', ['Reparere motoren', 'Åpne kolli', 'Kjøre truck'], 'Se 8.3.2.')
        ]),
        tf('t11-tf', 2, 'Sant eller usant: underveis', [
          ['En lommelykt med vanlig LED er lov å bruke ved lasterommet.', true, 'Forbudet gjelder åpen flamme. Lykta skal ikke ha metalloverflater som kan gi gnister.'],
          ['En ansatt som er med for opplæring, regnes som mannskap.', true, 'Mannskap omfatter personer som følger med av opplæringsgrunner.'],
          ['Det er greit å røyke i førerhuset hvis vinduet er åpent.', false, 'Røyking er forbudt i og nær kjøretøyet (8.3.5).'],
          ['Krav om tilsyn kan gjelde når kjøretøyet står parkert med visse farlige stoffer.', true, 'Se 8.4 og S-kodene i 8.5.']
        ]),
        quiz('t11-q2', 2, 'Velg trygt underveis', [
          Q('En haiker ber om skyss. Du har farlig gods om bord. Hva gjør du?', 'Sier nei – passasjerer er ikke tillatt', ['Tar ham med på en kort strekning', 'Lar ham sitte bak i lasterommet', 'Spør transportlederen og kjører'], '8.3.1 gjelder uansett hvor kort turen er.'),
          Q('Det lukter rart fra et kolli. Du vil sjekke innholdet. Hva gjør du?', 'Åpner ikke kolliet, stopper på trygt sted og varsler etter rutinen', ['Åpner det forsiktig', 'Lukter nærmere', 'Kjører videre'], 'Ikke åpne kolli – vurder fare og varsle.'),
          Q('Kolonne 19 har en S-kode du ikke kjenner. Hva gjør du før du parkerer for natta?', 'Slår opp koden i 8.5 for å se om det er krav om tilsyn eller sikret parkering', ['Ignorerer den', 'Parkerer der det er gratis', 'Ringer en venn'], 'S-koder kan kreve tilsyn (8.4).'),
          Q('Du skal ta en lang pause. Hva er riktig?', 'Parkere på trygt sted, sette på parkeringsbremsen og følge krav om tilsyn hvis de gjelder', ['La motoren gå for å holde varmen', 'Parkere i et boligfelt', 'La dørene stå åpne'], 'Se 8.3.7 og 8.4.')
        ]),
        quiz('t11-q3', 3, 'Vurder atferden', [
          Q('Kjøleaggregatet på temperaturkontrollert gods svikter. Hva er riktig?', 'Følge prosedyren fra transportøren/avsender – stoppe trygt og varsle', ['Kjøre fortere for å rekke fram', 'Åpne kolliene for å kjøle dem', 'Ignorere det'], 'Tap av temperaturkontroll kan gi farlig reaksjon. Ha en plan.'),
          Q('Hvorfor er passasjerforbudet viktig?', 'Færre personer utsettes for fare, og alle om bord vet hva de skal gjøre ved uhell', ['Det sparer drivstoff', 'Det er bare tradisjon', 'Forsikringen blir billigere'], 'Mannskapet har opplæring og utstyr – en passasjer har ikke det.'),
          Q('Du er sliten og forsinket. Hva er det tryggeste valget?', 'Ta pausen og varsle om forsinkelsen', ['Kjøre videre fordi kunden venter', 'Drikke energidrikk og kjøre fortere', 'Kjøre om natta uten pause'], 'Trøtthet øker risikoen for uhell – og konsekvensene er større med farlig gods.'),
          Q('Kolli med litiumbatterier blir varme og lukter brent. Hva gjør du?', 'Stopper på trygt sted unna folk og bygninger, varsler 110 og holder avstand', ['Åpner kolliet og heller vann på', 'Kjører til kunden', 'Flytter kolliet inn i førerhuset'], 'Litiumbatterier kan gi kraftig brann som er vanskelig å slokke.')
        ]),
        { type: 'reflect', id: 't11-r1', nivaa: 3, tittel: 'Si nei på en god måte', q: 'Sjefen din vil at du skal ta med sønnen hans som passasjer på en tur med farlig gods. Skriv hva du sier, og begrunn det med ADR.', punkter: ['sier tydelig nei', 'viser til 8.3.1', 'forklarer hvorfor regelen finnes', 'er høflig og saklig', 'foreslår en løsning'] },
        { type: 'voks', id: 't11-voks', tittel: 'Når ingen ser deg', tekst: ['Mye av jobben som sjåfør gjør du alene. Ingen ser om du røyker ved bilen eller tar med en passasjer.', 'Ekte profesjonalitet er det du gjør når ingen ser.'], sporsmal: ['Hvilke regler er lettest å bryte når du er alene?', 'Hva hjelper deg å gjøre det riktige uansett?'], handling: 'Skriv én regel du vil følge selv når ingen ser deg.' }
      ]
    },
    /* ============================ C-02 TUNNEL ============================ */
    {
      id: 't12', lok: 'C-02', tittel: 'Tunnel og rutevalg',
      kort: 'Tolk tunnelkoden riktig for kolli, tank og bulk – også under tidspress.',
      bok: 'ADR/RID 2025: tabell A kolonne 15, 1.9.5 og 8.6',
      mal: ['finne tunnelkoden i tabell A', 'tolke en delt kode ut fra transportmåten', 'velge en rute og forklare valget', 'kjenne igjen tunnelkategoriene A–E'],
      punkter: [
        'Tunneler har <b>kategori A–E</b>. A har ingen restriksjoner for farlig gods. E er strengest. Kategorien vises med skilt ved tunnelen.',
        'Tunnelkoden for stoffet finnes i <b>kolonne 15</b> og skal stå i transportdokumentet når du skal gjennom tunnel med restriksjoner.',
        'UN 1203 bensin har koden <b>(D/E)</b>. Ved <b>tank eller bulk</b> gjelder delen før skråstreken: forbudt i D og E.',
        'Ved <b>kolli</b> gjelder delen etter skråstreken: forbudt i E. Kolli med bensin kan altså kjøre gjennom kategori D.',
        'Har lasten flere stoffer, gjelder den <b>strengeste</b> koden for hele transportenheten.',
        'Er lasten innenfor <b>1.1.3.6</b>, kan det gi unntak fra tunnelreglene. Slå opp 1.1.3.6.2 og 8.6 og kontroller hva som gjelder for akkurat den lasten.',
        'Transportenheter som må ha LQ-merke (mer enn 8 tonn LQ-gods, se 3.4.13), har egne restriksjoner i tunnelkategori E (8.6.4).',
        'Et kort tunnelstrekk eller en stram leveringstid gir <b>ikke unntak</b>. Kontroller skilting, kategori og hele lasten.'
      ],
      ndla: [L.adr],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't12-flash', tittel: 'Begrepskort: tunnel', kort: [
          ['Tunnelkategori', 'A–E. A = ingen restriksjon, E = strengest.'], ['Tunnelkode', 'Kode for stoffet i kolonne 15, f.eks. (D/E).'],
          ['Før skråstreken', 'Gjelder transport i tank eller bulk.'], ['Etter skråstreken', 'Gjelder annen transport, blant annet kolli.'],
          ['Flere stoffer', 'Den strengeste koden gjelder hele transportenheten.'], ['(D/E) for kolli', 'Forbudt i E, tillatt i D.']
        ]},
        quiz('t12-q1', 1, 'Les koden D/E', [
          Q('Hvor finner du tunnelkoden for et stoff?', 'Tabell A kolonne 15', ['Kolonne 7a', '5.4.3.4', '8.1.5'], 'Kolonne 15 viser transportkategori og tunnelkode.'),
          Q('Hva betyr D/E for UN 1203 i kolli?', 'Forbudt i tunnelkategori E', ['Forbudt i både D og E', 'Tillatt i alle tunneler', 'Bare forbudt i B'], 'Kolli bruker delen etter skråstreken.'),
          Q('Hva betyr D/E ved transport i tank?', 'Forbudt i D og E', ['Bare forbudt i E', 'Ingen restriksjon', 'Bare forbudt i A'], 'Tank og bulk bruker delen før skråstreken.'),
          Q('Hvilken tunnelkategori er strengest?', 'E', ['A', 'B', 'C'], 'E har flest restriksjoner.'),
          Q('Hvilken tunnelkategori har ingen restriksjoner for farlig gods?', 'A', ['E', 'D', 'C'], 'Kategori A er uten restriksjoner.'),
          Q('Hva må alltid kontrolleres i en ruteplan?', 'Skilting, tunnelkategori, hele lasten og lokale forhold', ['Bare kjørelengden', 'Bare været', 'Bare GPS-forslaget'], 'GPS alene dokumenterer ikke at ruten er tillatt.')
        ]),
        { type: 'case', id: 't12-case', nivaa: 2, tittel: 'Velg rute for bensin i kolli', intro: 'Du kjører 400 L UN 1203 bensin i kolli som ordinær ADR-transport. Rute 1 går gjennom en tunnel i kategori D. Rute 2 går gjennom kategori E. Rute 3 går utenom og tar 25 minutter ekstra.', steg: [
          { q: 'Hvilken kode finner du i tabell A?', valg: [{ t: 'D/E', ok: true, f: 'UN 1203 har (D/E).' }, { t: 'B/C', ok: false, f: 'Kontroller kolonne 15.' }, { t: 'Ingen kode', ok: false, f: 'Oppføringen har tunnelkode.' }] },
          { q: 'Hvilke ruter er mulige etter tunnelreglene?', valg: [{ t: 'Rute 1 eller rute 3', ok: true, f: 'Kolli med D/E kan kjøre gjennom D, men ikke E.' }, { t: 'Bare rute 2', ok: false, f: 'E er forbudt.' }, { t: 'Alle tre', ok: false, f: 'Kort tunnel gir ikke unntak.' }] },
          { q: 'Transportlederen sier «Ta rute 2, tunnelen er kort». Hva svarer du?', valg: [{ t: 'Jeg kan ikke kjøre gjennom kategori E med denne lasten; vi bruker rute 1 eller 3', ok: true, f: 'Saklig og løsningsorientert.' }, { t: 'Greit, du bestemmer', ok: false, f: 'Føreren skal ikke gjennomføre en ulovlig plan.' }, { t: 'Jeg kjører fort gjennom', ok: false, f: 'Fart endrer ikke restriksjonen.' }] }
        ]},
        tf('t12-tf', 2, 'Sant eller usant: rutevalg', [
          ['D/E betyr alltid forbud i både D og E uansett transportmåte.', false, 'Koden skiller mellom tank/bulk og annen transport.'],
          ['Kolli med UN 1203 (D/E) kan kjøre gjennom kategori D.', true, 'Kategori E er forbudt for kolli.'],
          ['GPS-ruten er nok dokumentasjon på at tunnelen er tillatt.', false, 'Kontroller skilting, kategori og last.'],
          ['Tidspress kan gjøre det forsvarlig å ignorere tunnelkoden.', false, 'Restriksjonen gjelder uansett.'],
          ['Har du to stoffer med ulik tunnelkode, gjelder den strengeste.', true, 'Hele transportenheten følger den strengeste koden.'],
          ['En tankbil med bensin kan kjøre gjennom kategori D.', false, 'Ved tank gjelder delen før skråstreken: forbudt i D og E.']
        ]),
        quiz('t12-q3', 3, 'Vurder ruten', [
          Q('Du har bensin (D/E) og svovelsyre (E) i kolli. Hvilke tunneler kan du ikke bruke?', 'Kategori E', ['Kategori D og E', 'Ingen', 'Alle'], 'Begge kodene gir forbud i E for kolli. Svovelsyre (E) gir ikke forbud i D.'),
          Q('Hvorfor er tunneler strengere enn åpen veg?', 'Brann, eksplosjon eller giftig gass i en tunnel kan ramme mange og være vanskelig å komme unna', ['Fordi det er mørkt', 'Fordi det er dyrere', 'Fordi tunneler er korte'], 'Lukket rom gir større konsekvenser.'),
          Q('Hva er riktig hvis du ikke vet tunnelkategorien på ruten?', 'Finne ut av det før avgang, eller velge en rute du vet er tillatt', ['Kjøre og se på skiltet', 'Anta kategori A', 'Spørre en annen sjåfør underveis'], 'Planlegg ruten før du kjører.'),
          Q('Lasten er innenfor 1.1.3.6. Hvordan påvirker det tunnelvalget?', 'Tunnelrestriksjonene gjelder normalt ikke for den lasten – men det må kontrolleres', ['Lasten kan aldri kjøre i tunnel', 'Det gjelder bare på natta', 'Ingen forskjell'], 'Slå opp 1.1.3.6.2 og 8.6.')
        ]),
        { type: 'reflect', id: 't12-r1', nivaa: 3, tittel: 'Svar transportlederen', q: 'Skriv hva du vil si til en transportleder som ber deg bruke en tunnel i kategori E med UN 1203 bensin i kolli. Vær tydelig, respektfull og løsningsorientert.', punkter: ['viser til kode D/E', 'forklarer at kolli ikke kan kjøre gjennom kategori E', 'skiller kolli fra tank og bulk', 'avviser tidspress som begrunnelse', 'foreslår en tillatt rute'] },
        { type: 'voks', id: 't12-voks', tittel: 'Lang vei er også en vei', tekst: ['Omveien føles ofte som et tap – mer tid, mer drivstoff, sur kunde.', 'Men den trygge vegen er aldri bortkastet. Det er den du kan forsvare.'], sporsmal: ['Når har du valgt den raske løsningen og angret?', 'Hvordan kan du forklare en omvei for en kunde?'], handling: 'Øv på setningen: «Jeg tar den trygge ruten, og jeg er der om 25 minutter.»' }
      ]
    },
    /* ============================ C-03 SIKRING ============================ */
    {
      id: 't13', lok: 'C-03', tittel: 'Sikring mot tyveri og misbruk',
      kort: 'Security: hindre at farlig gods blir stjålet eller misbrukt – og varsle når noe er galt.',
      bok: 'ADR/RID 2025: 1.10 (særlig 1.10.1, 1.10.2, 1.10.3 og 1.10.4)',
      mal: ['forklare forskjellen på sikkerhet (safety) og sikring (security)', 'kjenne de alminnelige sikringskravene i 1.10.1', 'forklare hva farlig gods med høy risiko og en sikringsplan er', 'vite hva føreren skal gjøre ved mistenkelige forhold'],
      punkter: [
        '<b>Sikring (security)</b> er tiltak for å hindre <b>tyveri og misbruk</b> av farlig gods som kan skade mennesker, eiendom eller miljø. <b>Sikkerhet (safety)</b> handler om å hindre uhell.',
        'Farlig gods skal bare overleveres til <b>kjente og identifiserte</b> transportører (1.10.1.2). Hvert medlem av mannskapet skal ha <b>bilde-ID</b> (1.10.1.4).',
        'Områder for midlertidig oppbevaring underveis skal være <b>sikret, godt opplyst</b> og ikke tilgjengelige for allmennheten (1.10.1.3).',
        'Alle som arbeider med farlig gods, skal ha <b>opplæring i sikring</b> (1.10.2).',
        '<b>Farlig gods med høy risiko</b> er gods som kan misbrukes til terror med alvorlige følger – for eksempel visse eksplosiver, giftige gasser og radioaktivt materiale (1.10.3.1). Da kreves en <b>sikringsplan</b> og innretninger mot tyveri av kjøretøyet.',
        'Sikringskravene gjelder ikke alltid ved små mengder – se <b>1.10.4</b>.',
        'Ser du noe mistenkelig – en som følger etter bilen, en bruddskade, et forsøk på å få deg til å stoppe – skal du <b>varsle</b> etter rutinen i virksomheten, og politiet ved behov.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't13-flash', tittel: 'Begrepskort: sikring', kort: [
          ['Sikring (security)', 'Tiltak mot tyveri og misbruk av farlig gods.'], ['Sikkerhet (safety)', 'Tiltak mot uhell og ulykker.'],
          ['Bilde-ID', 'Legitimasjon med bilde for hvert medlem av mannskapet.'], ['Farlig gods med høy risiko', 'Gods som kan misbrukes i terror med alvorlige følger (1.10.3).'],
          ['Sikringsplan', 'Plan med ansvar, rutiner og tiltak for å sikre gods med høy risiko.'], ['1.10.4', 'Når sikringskravene ikke gjelder ved små mengder.']
        ]},
        quiz('t13-q1', 1, 'Hva er sikring?', [
          Q('Hva handler sikring (security) om?', 'Å hindre tyveri og misbruk av farlig gods', ['Å hindre trafikkulykker', 'Å holde lasten tørr', 'Å fylle ut fraktbrev'], 'Se 1.10.'),
          Q('Hvem kan farlig gods overleveres til?', 'Transportører som er kjent og identifisert', ['Hvem som helst med varebil', 'Den som betaler mest', 'Alle som spør'], 'Se 1.10.1.2.'),
          Q('Hva skal hvert medlem av mannskapet ha med?', 'Bilde-ID', ['Sikringsplan i lomma', 'Våpen', 'Vaktbikkje'], 'Se 1.10.1.4.'),
          Q('Hvem skal ha opplæring i sikring?', 'Alle som arbeider med transport av farlig gods', ['Bare sjefen', 'Bare politiet', 'Ingen'], 'Se 1.10.2.'),
          Q('Hva kreves for farlig gods med høy risiko?', 'En sikringsplan', ['Bare et ekstra skilt', 'Ingenting', 'Bare en ekstra fører'], 'Se 1.10.3.2.'),
          Q('Hvor står reglene om sikring i ADR?', 'Kapittel 1.10', ['Kapittel 8.6', 'Kapittel 3.4', 'Kapittel 6.1'], 'Sikring er alminnelige bestemmelser i del 1.')
        ]),
        tf('t13-tf', 2, 'Sant eller usant: sikring', [
          ['Sikring og sikkerhet betyr det samme i ADR.', false, 'Sikring er mot tyveri og misbruk; sikkerhet er mot uhell.'],
          ['Du bør unngå å fortelle fremmede hva du frakter og hvor du skal.', true, 'Informasjon om farlig gods kan misbrukes.'],
          ['Områder for midlertidig oppbevaring bør være godt opplyste og stengt for allmennheten.', true, 'Se 1.10.1.3.']
        ]),
        quiz('t13-q2', 2, 'Sikring i praksis', [
          Q('En person på en rasteplass spør hva du har i bilen og hvor du skal. Hva gjør du?', 'Svarer ikke på detaljer og følger med på personen', ['Forteller alt – han virker hyggelig', 'Viser ham lasten', 'Gir ham transportdokumentet'], 'Ikke del informasjon som kan misbrukes.'),
          Q('Du oppdager at noen har prøvd å bryte opp døra til lasterommet i en pause. Hva gjør du?', 'Varsler transportøren etter rutinen og politiet, og kontrollerer at alt gods er der', ['Kjører videre og sier ingenting', 'Fikser låsen selv', 'Venter til neste dag'], 'Sikringshendelser skal varsles.'),
          Q('En ukjent person med varebil vil hente farlig gods på lageret uten papirer. Hva er riktig?', 'Ikke overlevere godset – transportøren må være kjent og identifisert', ['Overlevere hvis han betaler', 'Overlevere hvis han har vest', 'Overlevere halvparten'], 'Se 1.10.1.2.')
        ]),
        quiz('t13-q3', 3, 'Vurder sikringen', [
          Q('Hvorfor kan det være farlig å legge ut bilde av lasten og ruten på sosiale medier?', 'Det kan gi uvedkommende informasjon om hvor farlig gods kan stjeles', ['Det er bare kjedelig', 'Det gir dårlig lys', 'Det er helt ufarlig'], 'Informasjon er en del av sikringen.'),
          Q('Når må du særlig tenke på sikringsplan?', 'Når du frakter farlig gods med høy risiko (tabellen i 1.10.3.1.2) i mengder over 1.1.3.6-grensene', ['Bare ved LQ', 'Aldri', 'Bare med tilhenger'], 'Sikringsplan kreves for gods med høy risiko.'),
          Q('Du blir vinket inn av en person i gul vest uten uniform eller merket bil. Hva er klokt?', 'Være varsom, holde dørene låst og ringe 112/arbeidsgiver hvis du er usikker', ['Stoppe og åpne lasterommet', 'Gi ham nøklene', 'Kjøre av vegen'], 'Ekte kontrollører kan identifisere seg.'),
          Q('Hva er forskjellen på et uhell og en sikringshendelse?', 'Et uhell er utilsiktet; en sikringshendelse er tyveri, forsøk på tyveri eller misbruk', ['Det er ingen forskjell', 'Et uhell er alltid verre', 'En sikringshendelse skjer bare på lager'], 'Begge skal varsles, men på ulike måter.')
        ]),
        { type: 'reflect', id: 't13-r1', nivaa: 3, tittel: 'Lag en sikringsrutine for pausen', q: 'Du frakter gods som krever sikringsplan og skal ta en pause. Beskriv hva du gjør før, under og etter pausen for å hindre tyveri og misbruk.', punkter: ['velger et trygt og opplyst sted', 'låser kjøretøyet og aktiverer tyverisikring', 'følger tilsynskrav', 'deler ikke informasjon om lasten', 'sjekker lasten og låser etter pausen', 'vet hvem som skal varsles ved hendelser'] },
        { type: 'voks', id: 't13-voks', tittel: 'Oppmerksom uten å være redd', tekst: ['Sikring handler ikke om å være mistenksom mot alle. Det handler om å legge merke til det som ikke stemmer.', 'En rolig og våken sjåfør er den beste sikringen.'], sporsmal: ['Hva får deg til å legge merke til noe som er rart?', 'Hvordan kan du si fra uten å skape panikk?'], handling: 'Legg merke til én ting i dag som er annerledes enn vanlig.' }
      ]
    },
    /* ============================ D-01 UHELL ============================ */
    {
      id: 't14', lok: 'D-01', tittel: 'Uhell og skriftlige instruksjoner',
      kort: 'Prioriter mennesker, varsle presist og unngå tiltak som gjør situasjonen farligere.',
      bok: 'ADR/RID 2025: 5.4.3.4, 8.1.5 og landtransportforskriften § 6',
      mal: ['bruke de skriftlige instruksjonene i et uhellsscenario', 'plassere meg på trygg avstand og på vindsiden', 'varsle nødetatene med presise opplysninger', 'skille mellom en liten brann i motorrommet og brann i lasterommet'],
      punkter: [
        'Stans, sett på bremsene, stopp motoren og <b>isoler batteriet</b> med hovedstrømbryteren når det er trygt. Unngå tennkilder – ikke røyk, ikke slå på elektrisk utstyr.',
        'Føreren har <b>plikt til å varsle brannvesenet (110)</b> når det har oppstått, eller er fare for, lekkasje eller brann (forskriften § 6). Oppgi sted, hendelse, UN-nummer eller gods, mengde, lekkasje eller brann, skadde og sikker tilkomst.',
        'Ta på varselvest og sett ut varselsignaler. Varsle andre trafikanter og forbipasserende og be dem holde seg unna.',
        'Ikke gå i søl eller pust inn gass, røyk, støv eller damp. Hold deg på <b>vindsiden</b> – der vinden kommer fra.',
        'Ha transportdokumentet klart for nødetatene. Ta det med når du forlater kjøretøyet hvis det er trygt.',
        'Mannskapet skal <b>ikke slokke brann i lasterommet</b>. En liten brann i dekk, bremser eller motorrom kan slokkes hvis det er trygt og hensiktsmessig.',
        '<b>Kolonne 3</b> i tabellen i de skriftlige instruksjonene gir ytterligere veiledning for hver fareseddel, for eksempel om lekkasje til avløp eller vann.'
      ],
      ndla: [L.adr, L.forskrift],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't14-flash', tittel: 'Begrepskort: uhell', kort: [
          ['110', 'Brannvesenet. Føreren skal varsle ved lekkasje eller brann, eller fare for det.'], ['Vindsiden', 'Siden vinden kommer fra. Der er du tryggest.'],
          ['Hovedstrømbryter', 'Bryter som isolerer batteriet. Brukes når det er trygt.'], ['Kolonne 3', 'Ytterligere veiledning per fareseddel i de skriftlige instruksjonene.'],
          ['Brann i lasterommet', 'Mannskapet skal ikke prøve å slokke.'], ['Liten motorbrann', 'Kan slokkes hvis det er trygt og hensiktsmessig.']
        ]},
        { type: 'order', id: 't14-order', nivaa: 1, tittel: 'Første tiltak ved uhell', steg: ['Stans kjøretøyet trygt, sett på bremsen og stopp motoren', 'Isoler batteriet hvis det er trygt', 'Ta på varselvest og gå til vindsiden', 'Varsle 110 og gi presise opplysninger', 'Advar andre og sett ut varselsignaler', 'Ha transportdokumentet klart for nødetatene'] },
        quiz('t14-q1', 1, 'Første valg ved lekkasje', [
          Q('Hvor bør du oppholde deg i forhold til vinden?', 'På vindsiden, der vinden kommer fra', ['Der dampen blåser', 'Inne i lasterommet', 'Rett ved lekkasjen'], 'Da reduserer du risikoen for å puste inn damp eller røyk.'),
          Q('Hva gjør du med transportdokumentet?', 'Har det klart for nødetatene uten å utsette deg for fare', ['Kaster det', 'Går inn i fareområdet for å hente det uansett', 'Sender det hjem'], 'Dokumentet hjelper nødetatene, men egen sikkerhet går først.'),
          Q('Skal mannskapet slokke brann i lasterommet?', 'Nei', ['Ja, alltid', 'Bare uten verneutstyr', 'Bare hvis det haster'], 'Skriftlige instruksjoner sier at mannskapet ikke skal prøve dette.'),
          Q('Når kan du bruke apparatet på en liten motorromsbrann?', 'Når det er trygt og hensiktsmessig', ['Alltid', 'Aldri', 'Bare etter lossing'], 'Risikoen må vurderes først.'),
          Q('Hvem skal føreren varsle ved lekkasje eller brann?', 'Brannvesenet (110)', ['Bare sjefen', 'Bare kunden', 'Ingen'], 'Varslingsplikt etter forskriften § 6.'),
          Q('Hvorfor skal du unngå å slå på elektrisk utstyr ved lekkasje av brannfarlig væske?', 'Det kan gi gnister som antenner dampen', ['Det bruker strøm', 'Det er ulovlig å bruke telefon', 'Det forstyrrer radioen'], 'Unngå tennkilder.')
        ]),
        { type: 'case', id: 't14-case', nivaa: 2, tittel: 'Lekkasjen utvikler seg', intro: 'En lastebil med UN 1203 bensin i kolli har kollidert på et åpent område. Det lekker og lukter bensin. Vindretningen er kjent. Du står på trygg avstand. Ingen synlig brann ennå.', steg: [
          { q: 'Hva prioriterer du først?', valg: [{ t: 'Egen og andres sikkerhet, avstand, vindsiden og varsling', ok: true, f: 'Ikke gå inn i søl eller damp for å redde materiell.' }, { t: 'Å levere lasten i tide', ok: false, f: 'Mennesker og miljø kommer først.' }, { t: 'Å hente mobilen fra førerhuset i dampen', ok: false, f: 'Ikke gå inn i fareområdet.' }] },
          { q: 'Hva sier du til 110 i øvingen?', valg: [{ t: 'Sted, hendelse, UN 1203 bensin, lekkasje, skadde, vindretning og trygg tilkomst', ok: true, f: 'Gi fakta og svar på spørsmål uten å gjette.' }, { t: 'Bare «det er farlig»', ok: false, f: 'Nødetatene trenger konkrete opplysninger.' }, { t: 'At alt er under kontroll', ok: false, f: 'Ikke bagatelliser en bensinlekkasje.' }] },
          { q: 'Det begynner å brenne i lasterommet. Hva gjør du?', valg: [{ t: 'Trekker unna, oppdaterer nødetatene og advarer andre', ok: true, f: 'Mannskapet skal ikke slokke brann i lasterommet.' }, { t: 'Åpner lasterommet og går inn med apparat', ok: false, f: 'Ekstremt farlig og i strid med instruksjonene.' }, { t: 'Kjører videre', ok: false, f: 'Kan gjøre hendelsen verre.' }] }
        ]},
        tf('t14-tf', 2, 'Sant eller usant: tiltak', [
          ['Du skal gå inn i en sky av damp for å hente transportdokumentet.', false, 'Egen sikkerhet først. Ikke gå inn i fareområdet.'],
          ['Varselsignaler settes ut for å varsle andre trafikanter.', true, 'Se de skriftlige instruksjonene.'],
          ['Ved lekkasje kan du hindre at stoffet renner i sluk og vann hvis det er trygt.', true, 'Bruk sluktetning og oppsamlingsbeholder hvis det kan gjøres uten fare.'],
          ['Det er greit å røyke for å roe nervene ved et uhell.', false, 'Ingen tennkilder.']
        ]),
        quiz('t14-q2', 2, 'Varsle og handle', [
          Q('Hvilken opplysning er viktigst å gi 110 først?', 'Hvor du er', ['Hva lasten koster', 'Hvem som eier bilen', 'Hvor du skal'], 'Uten stedet kan ingen komme.'),
          Q('Det lekker syre mot et sluk. Du har sluktetning. Hva gjør du?', 'Legger sluktetningen hvis det kan gjøres trygt med verneutstyr', ['Spyler syren ned i sluket', 'Venter til den tørker', 'Strør sukker på'], 'Hindre spredning når det er trygt.')
        ]),
        quiz('t14-q3', 3, 'Vurder situasjonen', [
          Q('Du har vondt i hodet og kjenner lukt etter en lekkasje. Hva er riktig?', 'Trekke deg unna til frisk luft på vindsiden og si fra til nødetatene', ['Fortsette å jobbe', 'Gå nærmere for å se', 'Ta en hodepinetablett og fortsette'], 'Symptomer kan bety eksponering.'),
          Q('Hvorfor skal du ikke gjette når du snakker med 110?', 'Feil opplysninger kan få nødetatene til å velge feil tiltak', ['Det tar for lang tid', 'Det er uhøflig', 'Det spiller ingen rolle'], 'Si hva du vet, og si fra om det du ikke vet.'),
          Q('En liten brann starter i et dekk. Du har riktig apparat og står i trygg avstand. Hva vurderer du?', 'Om det er trygt å slokke – ellers trekker du unna og varsler', ['Ingen ting – kjør videre', 'Å åpne lasterommet', 'Å vente og se'], 'Liten dekk- eller bremsebrann kan slokkes hvis det er trygt.'),
          Q('Hvor finner du ytterligere veiledning for en bestemt fareseddel?', 'Kolonne 3 i tabellen i de skriftlige instruksjonene', ['Kolonne 7a i tabell A', 'Kapittel 6.1', 'CMR-fraktbrevet'], 'Kolonne 3 gir tilleggsveiledning per fareseddel.')
        ]),
        { type: 'reflect', id: 't14-r1', nivaa: 3, tittel: 'Lag en 110-melding', q: 'Skriv en øvingsmelding til 110 for hendelsen i casen. Ikke ring et virkelig nødnummer. Meldingen skal gi nødetatene det de trenger, uten at du gjetter.', punkter: ['presist sted og tilkomst', 'lastebil og kollisjon', 'UN 1203 bensin i kolli', 'lekkasje og eventuell brann', 'skadde eller personer i fare', 'vindretning og hvor du står', 'kjent mengde', 'kontaktinformasjon'] },
        { type: 'voks', id: 't14-voks', tittel: 'Hjelpsom betyr ikke hensynsløs', tekst: ['I en ulykke kan det føles modig å løpe nærmere. Ved farlig gods kan det gjøre at én skadet blir til flere.', 'Den beste hjelpen kan være å stoppe, skape avstand, varsle presist og hindre andre i å gå inn i fareområdet.'], sporsmal: ['Hva kan få deg til å ta større risiko enn du burde?', 'Hvordan kan du være handlekraftig og samtidig holde avstand?'], handling: 'Øv på å si høyt: «Stopp. Hold avstand. Jeg varsler og gir deg informasjon.»' }
      ]
    },
    /* ============================ D-02 PRAKTISKE ØVELSER ============================ */
    {
      id: 't15', lok: 'D-02', tittel: 'Praktiske øvelser: førstehjelp og brannslukking',
      kort: 'Forbered deg til øvelsene i grunnkurset: livreddende førstehjelp, slokking av en liten brann og tiltak ved uhell.',
      bok: 'DSBs læreplan, punkt 2.5 og 1.3.4 · ADR 8.1.4, 8.1.5 og 8.3.2',
      mal: ['gjennomføre livreddende førstehjelp ved bevisstløshet, hjertestans, blødning og sjokk', 'forklare brannens forløp og velge riktig slokkemetode', 'bruke et bærbart slokkeapparat riktig', 'skylle øyne og hud etter kjemikaliesprut'],
      punkter: [
        'Grunnkurset har <b>praktiske øvelser</b> i førstehjelp, brannslukking og tiltak ved uhell. Her kan du forberede deg – øvelsene selv gjør dere sammen med læreren.',
        '<b>Førstehjelp:</b> sikre stedet først. Sjekk bevissthet og pust. Ring 113. Ved hjertestans: start <b>hjerte-lunge-redning (30 kompresjoner og 2 innblåsninger)</b> og bruk hjertestarter hvis den finnes. Puster personen: <b>stabilt sideleie</b>.',
        'Stans store <b>blødninger</b> med direkte trykk. Hold personen varm og rolig for å forebygge <b>sjokk</b>.',
        'Ved <b>kjemikaliesprut</b> i øyne eller på hud: skyll med mye rent vann eller øyeskyllevæske i lang tid, fjern forurenset tøy og få hjelp.',
        '<b>Brann</b> trenger brensel, oksygen og varme. Fjerner du én av dem, slokner brannen. Pulverapparat er vanlig på kjøretøy.',
        'Slik bruker du apparatet: stå på vindsiden, trekk ut sikringen, rett strålen mot <b>roten av flammene</b>, start nær og ytterst, og ha en fluktvei bak deg.',
        'Kjenn grensen: slokk bare en <b>liten</b> brann i motor, dekk eller førerhus. Ved brann i lasterommet trekker du unna og varsler 110.'
      ],
      ndla: [L.plan, L.adr],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't15-flash', tittel: 'Begrepskort: førstehjelp og brann', kort: [
          ['113', 'Medisinsk nødtelefon (ambulanse).'], ['110', 'Brannvesenet.'], ['112', 'Politiet.'],
          ['30:2', 'Hjerte-lunge-redning: 30 brystkompresjoner, 2 innblåsninger.'], ['Stabilt sideleie', 'For bevisstløse som puster normalt.'],
          ['Branntrekanten', 'Brensel, oksygen og varme.'], ['Roten av flammene', 'Der du skal rette slokkestrålen.'], ['Øyeskylling', 'Skyll lenge med rent vann eller øyeskyllevæske.']
        ]},
        { type: 'order', id: 't15-order', nivaa: 1, tittel: 'Bruk av pulverapparat', steg: ['Vurder om brannen er liten nok og om du har fluktvei', 'Still deg på vindsiden', 'Trekk ut sikringssplinten', 'Rett strålen mot roten av flammene', 'Slokk fra nærmeste kant og innover', 'Trekk deg unna og varsle hvis brannen ikke slokner'] },
        quiz('t15-q1', 1, 'Grunnleggende førstehjelp og brann', [
          Q('Hva gjør du først når du kommer til en skadet person?', 'Sikrer stedet så du ikke selv blir skadet', ['Flytter personen med en gang', 'Gir vann', 'Tar bilde'], 'Egen sikkerhet først.'),
          Q('Hvilket nummer ringer du for ambulanse?', '113', ['110', '112', '1881'], '113 er medisinsk nødtelefon.'),
          Q('En person er bevisstløs, men puster normalt. Hva gjør du?', 'Legger personen i stabilt sideleie', ['Starter hjertekompresjoner', 'Setter personen opp', 'Gir mat'], 'Stabilt sideleie holder luftveiene åpne.'),
          Q('Hva er riktig rytme for hjerte-lunge-redning hos voksne?', '30 kompresjoner og 2 innblåsninger', ['10 kompresjoner og 10 innblåsninger', '5 kompresjoner og 1 innblåsning', 'Bare innblåsninger'], '30:2.'),
          Q('Hvor retter du strålen fra slokkeapparatet?', 'Mot roten av flammene', ['Mot toppen av flammene', 'Mot røyken', 'Rett opp i lufta'], 'Du må treffe det som brenner.'),
          Q('Hva trenger en brann?', 'Brensel, oksygen og varme', ['Bare vann', 'Bare vind', 'Bare røyk'], 'Branntrekanten.')
        ]),
        tf('t15-tf', 2, 'Sant eller usant: øvelsene', [
          ['Ved kjemikaliesprut i øyet skal du skylle lenge med rent vann eller øyeskyllevæske.', true, 'Skyll lenge og få hjelp.'],
          ['Du bør stå med vinden i ansiktet når du slokker.', false, 'Stå på vindsiden – med vinden i ryggen.'],
          ['En stor blødning stanses best med direkte trykk på såret.', true, 'Trykk direkte, gjerne med en kompress.'],
          ['Brann i lasterommet skal du alltid prøve å slokke selv.', false, 'Mannskapet skal ikke slokke brann i lasterommet.']
        ]),
        quiz('t15-q2', 2, 'Handle riktig', [
          Q('En kollega har fått syre på armen. Hva gjør du?', 'Skyller med mye vann, fjerner forurenset tøy (med hansker) og får hjelp', ['Tørker av med en fille', 'Smører på krem', 'Venter og ser'], 'Skyll lenge, beskytt deg selv.'),
          Q('Pulveret i apparatet tar slutt før brannen er slokket. Hva gjør du?', 'Trekker deg unna, varsler 110 og advarer andre', ['Går nærmere med vann', 'Kaster apparatet på brannen', 'Prøver å kvele den med jakka'], 'Kjenn grensene dine.'),
          Q('Personen puster ikke normalt. Hva gjør du?', 'Ringer 113 og starter hjerte-lunge-redning', ['Legger ham i sideleie og går', 'Gir ham vann', 'Venter på ambulansen uten å gjøre noe'], 'Start HLR med en gang.')
        ]),
        quiz('t15-q3', 3, 'Vurder i øvelsen', [
          Q('Det brenner lite i motorrommet. Lasten er bensin i kolli. Hva vurderer du før du slokker?', 'Om brannen er liten, om du har fluktvei og om den kan spre seg til lasten', ['Ingen ting – slokk med en gang', 'Om kunden får varen i tide', 'Om det er mørkt'], 'Risikovurdering før slokking.'),
          Q('Hvorfor skal du starte fra nærmeste kant når du slokker?', 'Så du ikke går inn i flammene og hele tiden har kontroll bak deg', ['For å spare pulver', 'Fordi det ser bedre ut', 'Det spiller ingen rolle'], 'Arbeid deg innover.'),
          Q('Hvorfor holder du en person i sjokk varm og rolig?', 'Sjokk betyr at kroppen ikke får nok blod – varme og ro reduserer belastningen', ['For at han skal sovne', 'For å stoppe blødningen', 'Det har ingen betydning'], 'Forebygg nedkjøling og stress.'),
          Q('Hva er det viktigste du lærer i en brannøvelse?', 'Hvordan apparatet virker – og når du skal la være å slokke', ['At du alltid skal slokke selv', 'At pulver er ufarlig å puste inn', 'At brann er lett å slokke'], 'Å kjenne grensen er like viktig som teknikken.')
        ]),
        { type: 'reflect', id: 't15-r1', nivaa: 3, tittel: 'Etter øvelsen', q: 'Beskriv en praktisk øvelse du har gjort i førstehjelp eller brannslukking. Hva gikk bra, hva var vanskelig, og hva vil du øve mer på?', punkter: ['beskriver øvelsen konkret', 'nevner én ting som gikk bra', 'nevner én ting som var vanskelig', 'kobler det til en situasjon med farlig gods', 'setter et konkret mål for neste gang'] },
        { type: 'voks', id: 't15-voks', tittel: 'Mot til å hjelpe', tekst: ['Mange er redde for å gjøre feil når noen trenger førstehjelp. Men det største feilen er å ikke gjøre noe.', 'Øvelse gjør at du handler i stedet for å fryse.'], sporsmal: ['Hva tror du gjør at folk nøler med å hjelpe?', 'Hva gir deg mot?'], handling: 'Øv på stabilt sideleie med en medelev denne uka.' }
      ]
    },
    /* ============================ D-03 SAMLET OPPDRAG ============================ */
    {
      id: 't16', lok: 'D-03', tittel: 'Samlet transportoppdrag',
      kort: 'Bruk boka selvstendig: beregn, kontroller, velg rute og håndter et nytt vilkår.',
      bok: 'ADR/RID 2025: bruk oppslagene fra A-01 til D-02',
      mal: ['planlegge et avgrenset farlig gods-oppdrag med ADR-boka', 'dokumentere beregning, henvisning og beslutning', 'oppdage når ny informasjon endrer konklusjonen', 'vurdere egen faglig og sosial læring'],
      punkter: [
        'Et godt svar følger mønsteret <b>funn → henvisning → betydning → beslutning</b>.',
        'Skriv mellomregningen. Da kan en kollega kontrollere både tall og forutsetninger.',
        'Når kunden endrer mengden, må du <b>beregne og vurdere på nytt</b>. Den gamle beslutningen gjelder ikke automatisk.',
        'Et avvik i emballasje, dokument, utstyr eller rute kan bety at transporten må vente selv om mengdeberegningen er riktig.',
        'Arbeid først i makkerpar: én finner, én kontrollerer. Bytt rolle. Gjør deretter sluttkontrollen alene.',
        'Bruk klassens verdier: trygghet, respekt, inkludering, samarbeid og ansvarlighet.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't16-flash', tittel: 'Begrepskort: arbeidsmåten', kort: [
          ['Funn', 'Det du ser eller finner, f.eks. «kannen lekker» eller «verdien er 1060».'], ['Henvisning', 'Avsnittet i ADR som sier hva som gjelder.'],
          ['Betydning', 'Hva regelen betyr for akkurat dette oppdraget.'], ['Beslutning', 'Hva du gjør – og hva som må skje før avgang.'],
          ['Mellomregning', 'Utregningen skrevet ut, så andre kan kontrollere den.'], ['Ny kontroll', 'Når noe er rettet, sjekkes hele oppdraget på nytt.']
        ]},
        quiz('t16-q1', 1, 'Hent fram det viktigste', [
          Q('Hvor starter du når du får UN 1203?', 'Tabell A i 3.2', ['Kapittel 8.6 uten å slå opp stoffet', 'Google Maps', 'Skriftlige instruksjoner side 4'], 'Start med riktig oppføring i tabell A.'),
          Q('Hva betyr verdien 970 i oppdraget med kategori 2 og 3?', 'Mengdevilkåret er oppfylt, men øvrige vilkår må kontrolleres', ['Transporten er automatisk godkjent', 'Alle merker kan fjernes', 'Føreren trenger ingen opplæring'], '970 er bare én del av vurderingen.'),
          Q('Hva gjør du med en lekkende kanne?', 'Stanser klargjøringen og varsler ansvarlig', ['Sikrer den litt bedre og kjører', 'Skjuler lekkasjen', 'Ber kunden godkjenne den'], 'Utett emballasje skal ikke overleveres.'),
          Q('Hva gjør du ved brann i lasterommet?', 'Trekker unna og varsler nødetatene', ['Går inn med apparat', 'Åpner alle kolli', 'Kjører til nærmeste kunde'], 'Mannskapet skal ikke slokke brann i lasterommet.'),
          Q('Hvilken tunnelkode har bensin?', '(D/E)', ['(B/D)', '(E)', 'Ingen'], 'Se kolonne 15.'),
          Q('Hva er farenummeret for diesel (UN 1202)?', '30', ['33', '23', '80'], '30 = brannfarlig væske.')
        ]),
        tf('t16-tf', 2, 'Sant eller usant: oppdraget', [
          ['Når kunden legger til mer gods, må 1000-poengberegningen gjøres på nytt.', true, 'Ny mengde gir ny verdi.'],
          ['En riktig mengdeberegning betyr at en lekkende kanne kan sendes.', false, 'Emballasjekravet gjelder uansett.'],
          ['Svaret «funn → henvisning → betydning → beslutning» gjør det lett for andre å kontrollere vurderingen.', true, 'Strukturen viser hvordan du har tenkt.']
        ]),
        { type: 'case', id: 't16-case', nivaa: 2, tittel: 'Fra bestilling til beslutning', intro: 'Du skal levere 240 L UN 1203 bensin og 250 L UN 1202 diesel i godkjente og merkede kolli. Ingen annen last eller andre unntak. LQ brukes ikke.', steg: [
          { q: 'Hva blir verdien etter 1.1.3.6.4?', valg: [{ t: '970', ok: true, f: '240 × 3 + 250 × 1 = 970.' }, { t: '490', ok: false, f: 'Bensin i kategori 2 ganges med 3.' }, { t: '1240', ok: false, f: 'Kontroller faktorene.' }] },
          { q: 'Kunden legger til 30 L bensin. Ny verdi og konsekvens?', valg: [{ t: '1060; lempelsen kan ikke brukes slik lasten nå er', ok: true, f: '270 × 3 + 250 = 1060.' }, { t: '1000; alt er uendret', ok: false, f: '30 L bensin gir 90 poeng.' }, { t: '1030; bare dokumentet må endres', ok: false, f: 'Feil beregning og større konsekvens.' }] },
          { q: 'En kanne lekker. Hva har høyest prioritet?', valg: [{ t: 'Stanse klargjøringen og få avviket håndtert før ny kontroll', ok: true, f: 'Beregningen gjør ikke utett emballasje lovlig.' }, { t: 'Holde leveringstiden', ok: false, f: 'Sikkerhet først.' }, { t: 'Flytte kannen bakerst', ok: false, f: 'Plassering retter ikke skaden.' }] },
          { q: 'Ruten går gjennom tunnel kategori E. Hva gjør du?', valg: [{ t: 'Velger en annen tillatt rute', ok: true, f: 'D/E forbyr kollitransporten i kategori E.' }, { t: 'Kjører fordi lasten er i kolli', ok: false, f: 'Kolli er forbudt i E.' }, { t: 'Fjerner tunnelkoden fra dokumentet', ok: false, f: 'Det endrer ikke restriksjonen.' }] }
        ]},
        quiz('t16-q2', 2, 'Planlegg oppdraget', [
          Q('Lasten er nå 1060 poeng. Hva trenger føreren som ikke trengtes før?', 'ADR-kompetansebevis, skriftlige instruksjoner, oransje skilt og fullt utstyr etter 8.1.4 og 8.1.5', ['Bare et ekstra 2 kg-apparat', 'Ingenting', 'Bare en tilhenger'], 'Når 1.1.3.6 ikke kan brukes, gjelder ordinære ADR-krav.'),
          Q('Lastebilen er 9 tonn. Hvor mye slokkekapasitet trengs når 1.1.3.6 ikke kan brukes?', 'Minst 12 kg', ['2 kg', '4 kg', '8 kg'], 'Over 7,5 t: minst 12 kg (8.1.4.1).'),
          Q('Hvilket ekstra utstyr kreves for fareseddel 3?', 'Spade, tetning for sluk og oppsamlingsbeholder', ['Fluktmaske', 'Øyeskyllevæske for klasse 1', 'Ingenting'], 'Se 8.1.5.3.')
        ]),
        quiz('t16-q3', 3, 'Ta den samlede beslutningen', [
          Q('Hva er riktig rekkefølge i et godt faglig svar?', 'Funn → henvisning → betydning → beslutning', ['Beslutning → funn', 'Henvisning → beslutning → funn', 'Bare beslutningen'], 'Strukturen gjør svaret etterprøvbart.'),
          Q('Alt er i orden bortsett fra at én person i mannskapet mangler bilde-ID. Kan dere kjøre?', 'Nei, hvert medlem av mannskapet skal ha bilde-ID', ['Ja, det er bare en formalitet', 'Ja, hvis føreren har ID', 'Ja, innenlands'], 'Se 1.10.1.4.'),
          Q('Hvorfor bør du skrive mellomregningen?', 'Så andre kan kontrollere både tall og forutsetninger', ['For at svaret skal bli lengre', 'Fordi læreren krever det uten grunn', 'Det har ingen betydning'], 'Etterprøvbarhet er profesjonelt.'),
          Q('Kunden truer med å bytte transportør hvis du ikke kjører nå, selv om kannen lekker. Hva gjør du?', 'Står fast på at avviket må rettes, forklarer hvorfor og tilbyr ny avgang', ['Kjører for å beholde kunden', 'Lar kunden kjøre selv', 'Skjuler kannen'], 'Regelverket gjelder uavhengig av kundepress.')
        ]),
        { type: 'reflect', id: 't16-r1', nivaa: 3, tittel: 'Skriv den samlede beslutningen', q: 'Skriv en beslutning for oppdraget etter at kunden har lagt til 30 L bensin, én kanne lekker og ruten går gjennom tunnelkategori E. Ta med beregninger og ADR-henvisninger, og si hva som må skje før avgang.', punkter: ['viser 270 × 3 + 250 = 1060', 'forklarer at 1.1.3.6 ikke kan brukes', 'viser til 1.4.3.1.1 b) eller 4.1.1.1 om utett emballasje', 'viser til D/E og 8.6.4 om kategori E', 'stanser avgang og beskriver rettelser', 'krever ny kontroll før avgang'] },
        { type: 'voks', id: 't16-voks', tittel: 'Å være den som sier fra', tekst: ['Noen ganger er det enklest å være stille og håpe at noen andre tar ansvaret. En rolig og tydelig beskjed kan hindre et uhell.', 'Beskriv hva du har sett, vis til kravet og foreslå neste trygge handling. Det er faglighet i praksis.'], sporsmal: ['Hvilken av klassens verdier trenger du mest når du må stanse et oppdrag?', 'Hvordan kan du si fra uten å angripe personen som gjorde feilen?'], handling: 'Bruk denne strukturen neste gang: «Jeg ser … Kravet sier … Derfor må vi …»' },
        { type: 'reflect', id: 't16-egen', nivaa: 2, tittel: 'Egenvurdering etter økten', q: 'Velg én faglig ferdighet og én av klassens verdier. Beskriv konkret hva du mestret, og hva du vil gjøre bedre neste gang.', punkter: ['nevner en konkret ADR-henvisning eller oppslagsferdighet', 'forklarer hva ferdigheten brukes til', 'velger trygghet, respekt, inkludering, samarbeid eller ansvarlighet', 'gir et konkret eksempel', 'setter ett tydelig mål'] }
      ]
    },
    /* ============================ D-04 KOMPETANSEBEVIS ============================ */
    {
      id: 't17', lok: 'D-04', tittel: 'Veien til ADR-kompetansebevis',
      kort: 'Kurs, prøve hos Statens vegvesen, gyldighet og fornyelse – og når du trenger spesialisering.',
      bok: 'ADR 8.2.1, 8.2.2 og landtransportforskriften § 11 · DSBs veiledning og Statens vegvesens side om ADR-teoriprøven',
      mal: ['beskrive veien fra kurs til ADR-kompetansebevis', 'vite hvordan ADR-prøven hos Statens vegvesen er lagt opp', 'forklare hvor lenge beviset gjelder og hvordan det fornyes', 'vite når det kreves spesialiseringskurs i tillegg til grunnkurset'],
      punkter: [
        '<b>1. Kurs:</b> Du tar grunnkurs hos en <b>kursarrangør godkjent av DSB</b>. Grunnkurset er minst <b>18 undervisningsenheter</b> (à 45 minutter), pluss praktiske øvelser i førstehjelp, brannslukking og tiltak ved uhell. Du får kursbevis.',
        '<b>2. Prøve:</b> Teoriprøven tas på PC på en <b>trafikkstasjon hos Statens vegvesen</b>, og bare på norsk. Den må være bestått senest <b>1 år etter kurset</b>. Ellers må du ta kurset på nytt.',
        'Grunnprøven (G-ADR) er <b>25 spørsmål på 135 minutter</b>, og du kan ha <b>høyst 5 feil</b>. Du får bruke ADR-boka med egne notater, markeringstusj og fingermerker, i tillegg til forskriften og kalkulator på skjermen. Lydstøtte finnes.',
        '<b>3. Bevis:</b> Statens vegvesen utsteder <b>ADR-kompetansebeviset</b>. Det gjelder i <b>5 år</b> og i alle ADR-land.',
        '<b>Fornyelse:</b> Oppfriskningskurs (minst to dager) og ny prøve må være bestått i løpet av <b>det siste året før beviset går ut</b>. Rekker du ikke det, må du ta førstegangskurset på nytt.',
        '<b>Spesialisering</b> trengs i tillegg for <b>tank</b> (minst 12 enheter), <b>klasse 1</b> eksplosiver (minst 8 enheter) og <b>klasse 7</b> radioaktivt materiale (minst 8 enheter). Disse finner du som valgfrie tillegg nederst på kapittelsiden.',
        '<b>Øv som på prøven:</b> <a href="../prove/?kap=adr&niva=0&antall=25&start=1&navn=Eksamenstrening%20ADR%20grunnkurs">eksamenstrening med 25 tilfeldige spørsmål fra grunnkurset</a>. Klarer du 20 riktige?',
        'Opplæringen her på TLLfluenseren er <b>læringsstøtte</b>. Den erstatter ikke et godkjent ADR-kurs.'
      ],
      ndla: [L.prove, L.godkj, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't17-flash', tittel: 'Begrepskort: kompetansebevis', kort: [
          ['Kursarrangør', 'Godkjent av DSB til å holde ADR-kurs.'], ['Kursbevis', 'Bevis på gjennomført kurs. Trengs for å melde seg opp til prøven.'],
          ['G-ADR', 'Grunnprøven: 25 spørsmål, 135 minutter, høyst 5 feil.'], ['1 år', 'Fristen for å bestå prøven etter kurset.'],
          ['5 år', 'Hvor lenge ADR-kompetansebeviset gjelder.'], ['Oppfriskningskurs', 'Minst to dager. Tas med prøve det siste året før beviset går ut.'],
          ['Spesialisering', 'Tank, klasse 1 eller klasse 7 – i tillegg til grunnkurset.']
        ]},
        { type: 'order', id: 't17-order', nivaa: 1, tittel: 'Fra kurs til bevis', steg: ['Ta grunnkurs hos en kursarrangør godkjent av DSB', 'Få kursbevis', 'Bestill og ta teoriprøven hos Statens vegvesen innen ett år', 'Få ADR-kompetansebevis fra Statens vegvesen', 'Ta oppfriskningskurs og prøve det siste året før beviset går ut'] },
        quiz('t17-q1', 1, 'Fakta om kompetansebeviset', [
          Q('Hvor lenge gjelder ADR-kompetansebeviset?', '5 år', ['1 år', '10 år', 'Resten av livet'], 'Beviset gjelder i 5 år.'),
          Q('Hvem utsteder ADR-kompetansebeviset i Norge?', 'Statens vegvesen', ['DSB', 'Kursarrangøren', 'Politiet'], 'Statens vegvesen holder prøven og utsteder beviset.'),
          Q('Hvor mange spørsmål har grunnprøven?', '25', ['10', '50', '100'], 'G-ADR har 25 spørsmål.'),
          Q('Hvor mange feil kan du ha på grunnprøven?', 'Høyst 5', ['Høyst 1', 'Høyst 10', 'Ingen'], 'Du må ha minst 20 riktige.'),
          Q('Hvem godkjenner ADR-kursarrangørene?', 'DSB', ['Statens vegvesen', 'Udir', 'NAV'], 'DSB godkjenner kursene.'),
          Q('Hvor lenge etter kurset må prøven være bestått?', 'Senest 1 år', ['Senest 1 uke', 'Senest 5 år', 'Det er ingen frist'], 'Se forskriften § 11a og læreplanen.')
        ]),
        tf('t17-tf', 2, 'Sant eller usant: prøven', [
          ['Du får bruke ADR-boka på prøven.', true, 'Gjeldende utgave med egne notater, markeringstusj og fingermerker.'],
          ['Du kan lime inn egne tabeller i ADR-boka før prøven.', false, 'Det er ikke lov å lime inn tabeller eller endre boka.'],
          ['ADR-prøven kan tas på engelsk hos Statens vegvesen.', false, 'Læreplanen sier at ADR-eksamen bare gjennomføres på norsk (lydstøtte finnes).'],
          ['Et norsk ADR-kompetansebevis gjelder også i andre ADR-land.', true, 'Det er gyldig i alle land som har sluttet seg til ADR.']
        ]),
        quiz('t17-q2', 2, 'Planlegg din vei', [
          Q('Beviset ditt går ut 1. juni 2031. Når bør du ta oppfriskningskurs og prøve?', 'Mellom 1. juni 2030 og 1. juni 2031', ['Etter 1. juni 2031', 'Når som helst etter 2026', 'Det trengs ikke'], 'Oppfriskning og prøve må bestås det siste året før utløp.'),
          Q('Du vil kjøre tankbil med diesel. Hva trenger du?', 'Grunnkurs og spesialisering tank', ['Bare grunnkurs', 'Bare førerkort C', 'Klasse 7-kurs'], 'Tank krever spesialisering.')
        ]),
        quiz('t17-q3', 3, 'Vurder situasjoner', [
          Q('En sjåfør glemte fornyelsen og beviset gikk ut for en måned siden. Hva gjelder?', 'Han må ta førstegangskurs og prøve på nytt', ['Han får automatisk ett år til', 'Han kan kjøre til neste kontroll', 'Han kan søke dispensasjon'], 'DSB skriver at det ikke er mulig å få dispensasjon.'),
          Q('Hvorfor anbefales det å ta prøven så snart som mulig etter kurset?', 'Kunnskapen er ferskest da, og du rekker eventuelt ny prøve innenfor ettårsfristen', ['Fordi prøven blir dyrere', 'Fordi boka byttes hver måned', 'Det spiller ingen rolle'], 'Bestill tid så snart du har kursbevis.'),
          Q('Hva er hovedforskjellen på grunnkurs og spesialisering?', 'Grunnkurset dekker det alle ADR-førere må kunne; spesialiseringen gir ekstra kunnskap for tank, eksplosiver eller radioaktivt materiale', ['Det er ingen forskjell', 'Spesialiseringen erstatter grunnkurset', 'Grunnkurset er bare for nye sjåfører'], 'Spesialisering kommer i tillegg til grunnkurset.'),
          Q('Hvorfor er ADR-boka et viktig verktøy på prøven?', 'Prøven tester at du kan finne fram og bruke reglene – ikke bare pugge', ['Fordi den har fasiten bakerst', 'Den er ikke viktig', 'Fordi den er tykk'], 'Øv på å slå opp raskt og presist.')
        ]),
        { type: 'reflect', id: 't17-r1', nivaa: 3, tittel: 'Min plan for ADR', q: 'Lag en plan for deg selv: Når vil du ta ADR-prøven, hva vil du øve mer på før den, og trenger du en spesialisering i jobben du ønsker deg?', punkter: ['setter et tidspunkt for prøven', 'nevner to temaer du vil øve mer på', 'forklarer hvordan du skal øve (f.eks. øvelsesbanken og eksamenstreningen)', 'vurderer om du trenger tank, klasse 1 eller klasse 7', 'vet at beviset må fornyes etter 5 år'] },
        { type: 'voks', id: 't17-voks', tittel: 'Et bevis er en tillit', tekst: ['Et ADR-kompetansebevis er mer enn et kort i lommeboka. Det betyr at samfunnet stoler på at du håndterer farlige stoffer trygt.', 'Den tilliten må du fortjene hver dag – ikke bare på prøvedagen.'], sporsmal: ['Hva betyr det for deg at noen stoler på deg med farlig gods?', 'Hvordan holder du kunnskapen ved like?'], handling: 'Skriv ned datoen du vil ta ADR-prøven.' }
      ]
    },
    /* ============================ ØVELSESBANK ============================ */
    {
      id: 't18', lok: 'ØB-01', ovelsesbank: true, tittel: 'Øvelsesbank: ADR-boka, merking og beregninger',
      kort: 'Øv på oppslag, avlesning av skilt og merker, 1000-poengberegning, LQ og utstyr – i fire deler fra nybegynner til ekspert.',
      bok: 'ADR/RID 2025 (ha boka eller PDF-en åpen)',
      mal: ['finne riktig avsnitt i ADR-boka raskt', 'lese oransje skilt, faresedler og UN-koder på emballasje', 'regne ut 1000-poeng og kontrollere LQ og slokkekapasitet', 'vurdere sammensatte situasjoner og begrunne beslutningen'],
      punkter: [
        'Ha <b>ADR-boka</b> åpen. Mange oppgaver sier hvilket avsnitt svaret står i.',
        'Banken har <b>fire deler</b>: finn fram, les merkingen, regn ut og ekspert. Start i Del 1, men hopp gjerne dit du trenger å øve.',
        'Skriv tall uten benevning. Bruk komma eller punktum.',
        'Oppgavene bruker disse stoffene: UN 1203 bensin (klasse 3, II, kat. 2, D/E), UN 1202 diesel (klasse 3, III, kat. 3, D/E), UN 1978 propan (klasse 2, kat. 2), UN 1830 svovelsyre (klasse 8, II, kat. 2, E), UN 1090 aceton (klasse 3, II, kat. 2, D/E) og UN 3082 miljøfarlig stoff, flytende (klasse 9, III, kat. 3). Kontroller verdiene i din egen bok.',
        'Står du fast, trykk <b>Hint</b>. Etter to feil kan du se riktig svar.'
      ],
      ekstra: `<h3 style="font-size:22px;margin-top:0">Det du trenger</h3>
        <ul class="reslist">
          <li><span class="tag ndla">DSB</span><span><a href="${DSB_ADR}" target="_blank" rel="noopener">ADR/RID 2025 og skriftlige instruksjoner</a><br><span class="small muted">Bruk boka i klassen eller PDF-en fra DSB.</span></span></li>
          <li><span class="tag">Kalkulator</span><span>Lov på ADR-prøven. Bruk den her også.</span></li>
          <li><span class="tag">Prøve</span><span><a href="../prove/?kap=adr&niva=0&antall=25&start=1&navn=Eksamenstrening%20ADR%20grunnkurs">Eksamenstrening: 25 spørsmål som på teoriprøven</a><br><span class="small muted">20 riktige = bestått på den ekte prøven.</span></span></li>
        </ul>`,
      ndla: [L.adr, L.prove],
      aktiviteter: [
        { type: 'bank', id: 't18-del1', nivaa: 1, tittel: 'Del 1 – Finn fram i ADR-boka', intro: 'Finn hvor i boka regelen står. Her øver du på å slå opp – ikke på å huske.', oppg: [
          MC('Hvor står tabell A (listen over farlig gods)?', '3.2', ['1.1.3', '5.4', '8.1'], 'Tabell A står i kapittel 3.2.', '3.2', 'Oppslag', 'Del 3 er listen over farlig gods.'),
          MC('Hvor står forklaringen til kolonnene i tabell A?', '3.2.1', ['3.4.1', '2.1.1', '1.2.1'], 'Kolonneforklaringene står i 3.2.1.', '3.2.1', 'Oppslag', 'Rett etter overskriften til kapittel 3.2.'),
          MC('Hvor står mengdelempelsen (1000-poeng)?', '1.1.3.6', ['3.4.2', '8.1.4', '5.3.2'], 'Mengdelempelsen står i 1.1.3.6.', '1.1.3.6', 'Oppslag', 'Del 1, unntak.'),
          MC('Hvor står reglene om begrensede mengder (LQ)?', 'Kapittel 3.4', ['Kapittel 3.5', 'Kapittel 1.10', 'Kapittel 7.5'], 'LQ står i kapittel 3.4.', '3.4', 'Oppslag', 'Del 3.'),
          MC('Hvor står kravene til slokkeapparater?', '8.1.4', ['8.1.5', '7.5.7', '5.4.3'], 'Slokkeapparater står i 8.1.4.', '8.1.4', 'Oppslag', 'Del 8, utstyr.'),
          MC('Hvor står listen over utstyr som skal være med (vest, lykt, hansker osv.)?', '8.1.5', ['8.1.4', '8.3.1', '9.1.3'], 'Utstyr står i 8.1.5.', '8.1.5', 'Oppslag', 'Rett etter slokkeapparatene.'),
          MC('Hvor står hva som skal stå i transportdokumentet?', '5.4.1', ['5.2.1', '5.3.2', '8.1.2'], 'Transportdokumentet står i 5.4.1.', '5.4.1', 'Oppslag', 'Del 5, dokumentasjon.'),
          MC('Hvor står de skriftlige instruksjonene?', '5.4.3', ['5.4.1', '1.4.2', '7.5.2'], 'Skriftlige instruksjoner står i 5.4.3.', '5.4.3', 'Oppslag', 'Del 5.'),
          MC('Hvor står reglene om oransje skilt og store faresedler på kjøretøyet?', 'Kapittel 5.3', ['Kapittel 5.2', 'Kapittel 6.1', 'Kapittel 9.2'], 'Merking av transportenheter står i 5.3.', '5.3', 'Oppslag', 'Del 5.'),
          MC('Hvor står reglene om merking og faresedler på kolli?', 'Kapittel 5.2', ['Kapittel 5.3', 'Kapittel 3.3', 'Kapittel 4.1'], 'Kollimerking står i 5.2.', '5.2', 'Oppslag', 'Del 5.'),
          MC('Hvor står samlastingsforbudet?', '7.5.2', ['7.5.4', '8.3.1', '1.1.3.6'], 'Samlastingsforbudet står i 7.5.2.', '7.5.2', 'Oppslag', 'Del 7.'),
          MC('Hvor står regelen om atskillelse fra mat og dyrefôr?', '7.5.4', ['7.5.2', '7.5.8', '5.2.1'], 'Atskillelse fra mat står i 7.5.4.', '7.5.4', 'Oppslag', 'Del 7.'),
          MC('Hvor står passasjerforbudet?', '8.3.1', ['8.1.1', '8.4.1', '1.10.1'], 'Passasjerforbudet står i 8.3.1.', '8.3.1', 'Oppslag', 'Del 8, mannskapets plikter.'),
          MC('Hvor står reglene om tunneler?', 'Kapittel 8.6', ['Kapittel 7.5', 'Kapittel 1.9 bare', 'Kapittel 3.4'], 'Tunnelrestriksjoner står i 8.6 (og 1.9.5).', '8.6', 'Oppslag', 'Siste kapittel i del 8.'),
          MC('Hvor står reglene om sikring (security)?', 'Kapittel 1.10', ['Kapittel 1.4', 'Kapittel 8.5', 'Kapittel 6.8'], 'Sikring står i 1.10.', '1.10', 'Oppslag', 'Del 1.'),
          MC('Hvor står pliktene til avsender, transportør og mottaker?', 'Kapittel 1.4', ['Kapittel 1.3', 'Kapittel 1.8', 'Kapittel 8.2'], 'Aktørenes plikter står i 1.4.', '1.4', 'Oppslag', 'Del 1.'),
          MC('Hvor står kravene til ADR-kompetansebevis for førere?', 'Kapittel 8.2', ['Kapittel 1.3', 'Kapittel 9.1', 'Kapittel 5.4'], 'Opplæring av førere står i 8.2.', '8.2', 'Oppslag', 'Del 8.'),
          MC('Hvor forklares S-kodene fra kolonne 19?', 'Kapittel 8.5', ['Kapittel 3.3', 'Kapittel 7.5.11', 'Kapittel 4.1.4'], 'S-kodene forklares i 8.5.', '8.5', 'Oppslag', 'Del 8.'),
          MC('Hvor finner du definisjoner av ord som «transportenhet»?', '1.2.1', ['3.2.1', '1.1.1', '9.1.1'], 'Definisjoner står i 1.2.1.', '1.2.1', 'Oppslag', 'Del 1.'),
          MC('Hvor står kravene til sikkerhetsrådgiver?', '1.8.3', ['1.4.2', '1.10.3', '8.2.1'], 'Sikkerhetsrådgiver står i 1.8.3.', '1.8.3', 'Oppslag', 'Del 1.'),
          OPEN('Slå opp UN 1203 i tabell A. Skriv ned klasse, emballasjegruppe, fareseddel, LQ-grense (7a), transportkategori og tunnelkode.', 'Klasse 3, emballasjegruppe II, fareseddel 3, LQ 1 L, transportkategori 2, tunnelkode (D/E).', 'Tabell A', 'Oppslag'),
          OPEN('Slå opp UN 1830 i tabell A. Skriv ned klasse, emballasjegruppe, fareseddel, transportkategori og tunnelkode.', 'Svovelsyre: klasse 8, emballasjegruppe II, fareseddel 8, transportkategori 2, tunnelkode (E). Kontroller i din bok.', 'Tabell A', 'Oppslag')
        ]},
        { type: 'bank', id: 't18-del2', nivaa: 1, tittel: 'Del 2 – Les merkingen', intro: 'Les oransje skilt, faresedler og UN-koder på emballasje.', oppg: [
          MC('Skiltet viser 33 over 1203. Hva er stoffet?', 'Bensin', ['Diesel', 'Propan', 'Svovelsyre'], 'UN 1203 er bensin, farenummer 33.', '5.3.2', 'Oransje skilt', 'Nederst står UN-nummeret.'),
          MC('Skiltet viser 30 over 1202. Hva er stoffet?', 'Diesel', ['Bensin', 'Aceton', 'Propan'], 'UN 1202 er diesel (gassolje, fyringsolje lett), farenummer 30.', '5.3.2', 'Oransje skilt', 'Nederst står UN-nummeret.'),
          MC('Skiltet viser 23 over 1978. Hva betyr 23?', 'Brannfarlig gass', ['Brannfarlig væske', 'Giftig gass', 'Etsende'], '2 = gass, 3 = brannfarlig.', '5.3.2.3', 'Farenummer', 'Første siffer er hovedfaren.'),
          MC('Skiltet viser 80 over 1830. Hva betyr 80?', 'Etsende stoff', ['Brannfarlig gass', 'Miljøfarlig', 'Radioaktivt'], '8 = etsende, 0 = ingen tilleggsfare.', '5.3.2.3', 'Farenummer', 'Hva betyr 8?'),
          MC('Hva betyr 0 som andre siffer i farenummeret?', 'Ingen tilleggsfare', ['Ingen fare i det hele tatt', 'Reagerer med vann', 'Stoffet er tomt'], '0 fyller ut tallet når det ikke er tilleggsfare.', '5.3.2.3', 'Farenummer', 'Se forklaringen i 5.3.2.3.'),
          MC('Hva betyr 268?', 'Giftig gass som også er etsende', ['Brannfarlig væske som er giftig', 'Etsende væske', 'Brannfarlig gass'], '2 gass, 6 giftig, 8 etsende.', '5.3.2.3', 'Farenummer', 'Les ett og ett siffer.'),
          MC('Hva betyr X i X423?', 'Stoffet reagerer farlig med vann', ['Stoffet er eksplosivt', 'Stoffet er ufarlig', 'Skiltet er midlertidig'], 'X = farlig reaksjon med vann.', '5.3.2.3', 'Farenummer', 'Står før tallet.'),
          MC('Hva betyr 90?', 'Miljøfarlig eller forskjellige farlige stoffer', ['Etsende', 'Brannfarlig væske', 'Radioaktivt'], '9 = forskjellige farer, blant annet miljøfarlige stoffer.', '5.3.2.3', 'Farenummer', 'Klasse 9.'),
          MC('Et kjøretøy har tomme oransje skilt foran og bak. Hva betyr det mest sannsynlig?', 'Det frakter farlig gods i kolli', ['Det er tomt', 'Det frakter bensin i tank', 'Det er en feil'], 'Ved kolli er skiltene normalt uten tall.', '5.3.2.1', 'Oransje skilt', 'Når har skiltet tall?'),
          MC('Fareseddelen har en flamme på rød bunn og tallet 3. Hva viser den?', 'Brannfarlig væske', ['Brannfarlig gass', 'Etsende stoff', 'Oksiderende stoff'], 'Fareseddel 3 = brannfarlige væsker.', '5.2.2.2', 'Faresedler', 'Hvilken klasse er 3?'),
          MC('Fareseddelen viser en hodeskalle med korslagte knokler. Hvilken fare?', 'Giftig (6.1)', ['Etsende (8)', 'Eksplosiv (1)', 'Radioaktiv (7)'], 'Hodeskallen er fareseddel 6.1 (og 2.3 for giftig gass).', '5.2.2.2', 'Faresedler', 'Tenk på gift.'),
          MC('Fareseddelen viser væske som drypper på en hånd og en metallplate. Hvilken fare?', 'Etsende (8)', ['Giftig (6.1)', 'Brannfarlig (3)', 'Miljøfarlig'], 'Fareseddel 8 – etsende stoffer.', '5.2.2.2', 'Faresedler', 'Hva skjer med hånden?'),
          MC('Fareseddelen viser en flamme over en sirkel på gul bunn. Hvilken fare?', 'Oksiderende (5.1)', ['Brannfarlig væske (3)', 'Selvantennende (4.2)', 'Organisk peroksid (5.2)'], 'Flamme over sirkel = oksiderende stoff.', '5.2.2.2', 'Faresedler', 'Gul bunn.'),
          MC('En fareseddel er blå med en flamme. Hvilken klasse?', '4.3 – utvikler brannfarlig gass med vann', ['2.1', '3', '5.2'], 'Blå bunn = 4.3.', '5.2.2.2', 'Faresedler', 'Hva er blått og har med vann å gjøre?'),
          MC('En kanne er merket 3H1/Y1.2/... Hva er det?', 'Plastkanne med fast lokk, godkjent for emballasjegruppe II og III', ['Stålfat for gruppe I', 'Papp-kasse for gruppe III', 'Plastsekk'], '3 = kanne, H = plast, 1 = fast lokk, Y = II og III.', '6.1.3', 'UN-kode', 'Les tegn for tegn.'),
          MC('Et fat er merket 1A2/X... Hva betyr 1A2?', 'Stålfat med avtakbart lokk', ['Stålfat med fast lokk', 'Plastfat', 'Papp-kasse'], '1 = fat, A = stål, 2 = avtakbart lokk.', '6.1.2', 'UN-kode', '1 = fast lokk, 2 = avtakbart.'),
          MC('En kasse er merket 4G/Z... Hvilke stoffer kan den brukes til?', 'Bare stoffer i emballasjegruppe III', ['Alle grupper', 'Gruppe I og II', 'Ingen farlige stoffer'], 'Z = bare gruppe III.', '6.1.3', 'UN-kode', 'X, Y eller Z?'),
          MC('Hvilket merke viser at kolliet inneholder begrensede mengder?', 'LQ-merket – kvadrat på spissen med svart topp og bunn', ['Oransje skilt', 'Fareseddel 9', 'Miljømerket'], 'Se 3.4.7.', '3.4.7', 'Merker', 'Kapittel 3.4.')
        ]},
        { type: 'bank', id: 't18-del3', nivaa: 2, tittel: 'Del 3 – Regn ut', intro: 'Regn ut 1000-poeng, kontroller LQ og slokkekapasitet. Kategori 2 ganges med 3, kategori 3 med 1. Flytende gass (propan) regnes i kg.', oppg: (() => {
          const bensin = [[100, 300], [200, 200], [150, 500], [300, 50], [250, 250], [80, 760], [333, 0], [120, 600], [50, 900], [210, 400]];
          const ut = bensin.map(([b, d]) => NUM(`${b} L bensin (kat. 2) og ${d} L diesel (kat. 3). Regn ut verdien etter 1.1.3.6.4.`, b * 3 + d, 'poeng',
            `${b} × 3 + ${d} × 1 = ${b * 3 + d}. ${b * 3 + d > 1000 ? 'Over 1000 – lempelsen kan ikke brukes.' : 'Ikke over 1000 – mengdevilkåret er oppfylt.'}`, '1.1.3.6.4', '1000-poeng', 'Bensin × 3 + diesel × 1'));
          const blandet = [[100, 'kg propan (kat. 2)', 3, 200, 'L diesel (kat. 3)', 1], [60, 'L aceton (kat. 2)', 3, 500, 'L miljøfarlig væske UN 3082 (kat. 3)', 1], [90, 'L svovelsyre (kat. 2)', 3, 90, 'kg propan (kat. 2)', 3], [150, 'L bensin (kat. 2)', 3, 400, 'L miljøfarlig væske UN 3082 (kat. 3)', 1]];
          blandet.forEach(([m1, t1, f1, m2, t2, f2]) => ut.push(NUM(`${m1} ${t1} og ${m2} ${t2}. Regn ut verdien.`, m1 * f1 + m2 * f2, 'poeng', `${m1} × ${f1} + ${m2} × ${f2} = ${m1 * f1 + m2 * f2}.`, '1.1.3.6.4', '1000-poeng', 'Gang hver mengde med faktoren for kategorien.')));
          ut.push(
            NUM('Du har 200 L diesel (kat. 3). Hvor mange liter bensin (kat. 2) kan du ta med uten å gå over 1000?', 266, 'L', '(1000 − 200) / 3 = 266,7. Du kan ta med 266 L (267 L gir 1001).', '1.1.3.6.4', '1000-poeng', 'Trekk diesel fra 1000 og del på 3.', 0.5),
            NUM('Du har 150 L bensin. Hvor mange liter diesel kan du ta med uten å gå over 1000?', 550, 'L', '1000 − 150 × 3 = 550.', '1.1.3.6.4', '1000-poeng', 'Regn ut bensinpoengene først.'),
            NUM('Hva er grensen for bensin alene etter tabellen i 1.1.3.6.3?', 333, 'L', 'Kategori 2: 333.', '1.1.3.6.3', '1000-poeng', 'Se tabellen.'),
            MC('Verdien blir 1000 nøyaktig. Er mengdevilkåret oppfylt?', 'Ja, verdien skal ikke overstige 1000', ['Nei, den må være under 1000', 'Bare om natta', 'Bare med tilhenger'], '1000 er innenfor – grensen er «ikke overstige».', '1.1.3.6.4', '1000-poeng', 'Les ordlyden.'),
            NUM('Bilen har tillatt totalvekt 18 tonn. Hvor mange kg slokkekapasitet kreves minst totalt (ordinær ADR-transport)?', 12, 'kg', 'Over 7,5 t: minst 12 kg.', '8.1.4.1', 'Slokkeapparater', 'Tre vektklasser.'),
            NUM('Bilen har tillatt totalvekt 3,5 tonn. Hvor mange kg slokkekapasitet kreves minst totalt?', 4, 'kg', 'Inntil 3,5 t: minst 4 kg.', '8.1.4.1', 'Slokkeapparater', 'Laveste vektklasse.'),
            MC('Bilen er 6 tonn og har ett 2 kg-apparat og ett 4 kg-apparat. Hva er riktig?', 'Ikke godkjent: samlet 6 kg er under 8 kg, og det mangler et apparat på minst 6 kg', ['Godkjent: to apparater er nok', 'Ikke godkjent: det mangler bare 2 kg, så et ekstra 2 kg-apparat løser det', 'Godkjent fordi bilen er under 7,5 t'], 'Over 3,5–7,5 t: minst 8 kg til sammen og minst ett apparat på 6 kg. Et nytt 2 kg-apparat ville gi 8 kg, men fortsatt mangle 6 kg-apparatet.', '8.1.4.1', 'Slokkeapparater', 'Sjekk både samlet kapasitet og største apparat.'),
            NUM('Transporten er innenfor 1.1.3.6. Hvor mange kg pulver kreves minst?', 2, 'kg', 'Ett apparat på 2 kg (8.1.4.2).', '8.1.4.2', 'Slokkeapparater', '8.1.4.2.'),
            NUM('LQ: Hvor mange 1-liters flasker med bensin kan du ha i en kasse når kassen veier 2 kg tom og hver flaske veier 0,9 kg med innhold? Grensen er 30 kg brutto.', 31, 'flasker', '(30 − 2) / 0,9 = 31,1. Du kan ha 31 flasker.', '3.4.2', 'LQ', 'Trekk fra kassen og del på vekten per flaske.', 0.5),
            NUM('Et brett med strekkfilm har LQ-kolli. Hvor mange kg brutto kan det veie?', 20, 'kg', 'Se 3.4.2.', '3.4.2', 'LQ', 'Lavere enn 30 kg.'),
            MC('En kunde vil sende 5-liters kanner med bensin som LQ. Kolonne 7a viser 1 L. Hva svarer du?', 'Nei – hver inneremballasje kan være høyst 1 L', ['Ja, hvis kassen er under 30 kg', 'Ja, hvis det er få kanner', 'Ja, i Norge'], 'Grensen gjelder hver inneremballasje.', '3.4 og 7a', 'LQ', 'Hva viser 7a?'),
            NUM('Hvor mange personer kan sitte i bilen når mannskapet er føreren alene og du kjører farlig gods?', 1, 'person', 'Bare mannskapet – føreren.', '8.3.1', 'Regler', 'Passasjerforbud.'),
            NUM('Bilen har to personer i mannskapet. Hvor mange varselvester skal være med minst?', 2, 'stk', 'Én per person i mannskapet.', '8.1.5.2', 'Utstyr', 'Per person.'),
            NUM('Transportenheten er bil + tilhenger. Hvor mange stoppeklosser kreves minst?', 2, 'stk', 'Én per kjøretøy: bil og tilhenger.', '8.1.5.2', 'Utstyr', 'Per kjøretøy.')
          );
          return ut;
        })() },
        { type: 'bank', id: 't18-del4', nivaa: 3, tittel: 'Del 4 – Ekspert: vurder og begrunn', intro: 'Sammensatte situasjoner. Finn feilen, slå opp regelen og ta en begrunnet beslutning.', oppg: [
          MC('Du skal frakte 300 L bensin og 200 L diesel i kolli med en 10-tonns lastebil gjennom en tunnel i kategori D. Hva er riktig?', 'Verdien er 1100 – ordinære ADR-krav gjelder; kolli med D/E kan kjøre gjennom D', ['Verdien er 500 – alt er unntatt', 'Verdien er 1100 – tunnel D er forbudt', 'Verdien er 1100 – trenger bare 2 kg-apparat'], '300 × 3 + 200 = 1100. Kolli med (D/E) er forbudt i E, ikke D.', '1.1.3.6.4 og 8.6', 'Sammensatt', 'Regn først, se på tunnel etterpå.'),
          MC('Kolliene er riktig merket, men transportdokumentet mangler emballasjegruppe. Hva gjør du?', 'Ber avsender rette dokumentet før avgang', ['Kjører – merkingen er riktig', 'Skriver det inn selv uten å sjekke', 'Kaster dokumentet'], 'Dokumentet skal ha emballasjegruppe når den er tildelt (5.4.1.1.1).', '5.4.1', 'Dokumenter', 'Hva skal stå i godsopplysningene?'),
          MC('En tankbil med diesel skal gjennom en tunnel i kategori D. Kan den det?', 'Nei – ved tank gjelder D i D/E, altså forbud i D og E', ['Ja, som kolli', 'Ja, diesel er ufarlig', 'Bare om natta'], 'Tank og bulk bruker delen før skråstreken.', '8.6.4', 'Tunnel', 'Tank eller kolli?'),
          MC('Du frakter kolli med fareseddel 6.1 og matvarer. Det er 0,5 m mellom dem og ingen skillevegg. Hva er feil?', 'Avstanden er for kort – det trengs skillevegg like høy som kolliene eller minst 0,8 m', ['Ingenting', 'Det må være 5 m', '6.1 kan aldri være på samme bil'], 'Se 7.5.4.', '7.5.4', 'Lasting', 'Hvor stor avstand?'),
          MC('Mannskapet er to personer. Fluktmaske finnes bare til én. Lasten har fareseddel 6.1. Hva gjør du?', 'Skaffer fluktmaske til begge før avgang', ['Den ene holder pusten', 'Kjører – én er nok', 'Fjerner fareseddelen'], 'Fluktmaske per person ved 2.3 eller 6.1 (8.1.5.3).', '8.1.5.3', 'Utstyr', 'Per person.'),
          MC('Du ser at skiltet foran viser 33/1203, men du frakter diesel i tank. Hva gjør du?', 'Retter skiltet til 30/1202 før avgang', ['Kjører – begge er klasse 3', 'Tar av skiltet', 'Dekker til halve skiltet'], 'Skiltet skal vise riktig stoff. Feil skilt gir nødetatene feil informasjon.', '5.3.2', 'Merking', 'Hva er farenummeret for diesel?'),
          MC('Godkjenningssertifikatet for en FL-tankbil gikk ut forrige uke. Hva er riktig?', 'Bilen kan ikke brukes til ADR-transport før ny godkjenning', ['Det er en uke å gå på', 'Det gjelder bare utenlands', 'Det er bare en papirsak'], 'Sertifikatet fornyes ved årlig kontroll (9.1.3).', '9.1.3', 'Kjøretøy', 'Hvor lenge gjelder sertifikatet?'),
          MC('Lasten er 100 L bensin og 200 L diesel. Kunden sier du ikke trenger dokument fordi det er under 1000 poeng. Hva svarer du?', 'Transportdokument kreves også innenfor 1.1.3.6', ['Han har rett', 'Bare ved tunnel', 'Bare utenlands'], 'Se 1.1.3.6.2: 5.4.1 gjelder fortsatt.', '1.1.3.6.2', 'Sammensatt', 'Hva faller bort, og hva gjelder?'),
          OPEN('Du skal hente 20 kanner bensin (UN 1203) à 20 L hos en kunde og kjøre dem 60 km. Lag en kort plan: beregning, dokument, merking, utstyr og rute. Bilen er 12 tonn.', '400 L bensin × 3 = 1200 – over 1000, så ordinære ADR-krav gjelder. Fører må ha ADR-kompetansebevis. Dokument: UN 1203 BENSIN, 3, II, (D/E), 20 kanner, 400 L. Oransje skilt foran og bak (tomme). Skriftlige instruksjoner, bilde-ID. Minst 12 kg slokkekapasitet (bil over 7,5 t), utstyr etter 8.1.5 + spade, sluktetning og oppsamlingsbeholder (fareseddel 3). Unngå tunnel kategori E.', '1.1.3.6, 5.4.1, 5.3, 8.1.4, 8.1.5, 8.6', 'Sammensatt'),
          OPEN('Forklar hvorfor et riktig regnestykke etter 1.1.3.6 ikke betyr at transporten er lovlig. Gi tre eksempler.', 'Lempelsen fjerner bare noen krav. Eksempler: utett emballasje er fortsatt ulovlig, kolliene må fortsatt være merket, transportdokument og 2 kg-apparat kreves, og føreren må ha opplæring etter 8.2.3.', '1.1.3.6.2', 'Sammensatt'),
          OPEN('Skriv en kort melding til transportlederen om at et oppdrag må stanses fordi tre ting er feil: et kolli lekker, tunnelruten er kategori E og ett slokkeapparat mangler plombe.', 'Eksempel: «Jeg stanser avgang. 1) Ett kolli lekker – emballasjen må utbedres (1.4.3.1.1 b / 4.1.1.1). 2) Ruten går gjennom tunnel E – bensin i kolli (D/E) er forbudt i E (8.6), vi må velge annen rute. 3) Ett slokkeapparat mangler plombe – må byttes (8.1.4.4). Jeg kjører når dette er rettet og kontrollert.»', '1.4.3, 8.6, 8.1.4', 'Avviksmelding')
        ]}
      ]
    }
  ]
});
})();
