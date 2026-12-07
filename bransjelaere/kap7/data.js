/* =====================================================================
   KAPITTELDATA – Bransjelære kap 7 Prosedyrer ved internasjonale transportoppdrag
   Alle tekster, oppgaver og case er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk),
   NDLA-emnet «Internasjonale transporter» (lenket til, ikke kopiert), Tolletaten (toll.no),
   Statens vegvesen og ICC (Incoterms® 2020). Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift).
   Tverrfaglig kobling: TLL kap 2 (fraktbrev, kjøre- og hviletid), TLL kap 4 (merking), BL kap 2 (lover og forsikring).
   Presiseringer i forhold til læreboka (utgitt 2021):
   - Tollvesenet heter i dag Tolletaten.
   - Kroatia (2023), Bulgaria og Romania (fullt medlem 1.1.2025) er nå med i Schengen.
   - Incoterms 2020: Ved DAP er varen levert når den står klar til lossing – selger losser ikke. Ved DPU losser selger.
     DPU kan være et hvilket som helst avtalt sted, ikke bare en terminal.
   - Incoterms 2020: CIP krever nå forsikring på høyeste nivå (Institute Cargo Clauses A), ikke minimum (C).
   - Kabotasje: tre turer innen sju dager, og deretter fire dagers karenstid («cooling-off») før ny kabotasje i samme land.
   - Digitoll: fra 15.9.2026 er digital melding om transport og varer obligatorisk ved grensen.
   ===================================================================== */
(function(){
const NDLA_B = 'https://ndla.no/r/bransjelare-tp-tol-vg2---beta/';
const NDLA_R = 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/';
const N = {
  emne:      ['Internasjonale transporter', 'https://ndla.no/e/bransjelare-tp-tol-vg2---ressurssamling/internasjonale-transporter/9fc6c63b95', 'Emne'],
  igt1:      ['Internasjonal godstransport I', NDLA_B + 'internasjonal-godstransport-i/a3954b0429', 'Fagstoff'],
  igt2:      ['Internasjonal godstransport II', 'https://ndla.no/nb/subject:1:67a5a464-ee5b-4b21-b383-fb744460dce4/topic:9e0292b3-c864-4d25-ac6e-10eb52285b19/resource:1:118448', 'Fagstoff'],
  inco:      ['Incoterms', NDLA_B + 'incoterms/5b19063234', 'Fagstoff'],
  person:    ['Internasjonal persontransport', NDLA_R + 'internasjonal-persontransport/2bfb2dc958', 'Fagstoff'],
  kabotasje: ['Kabotasje', NDLA_B + 'kabotasje/b4c677be8a', 'Forklaring'],
  felles:    ['Fellesskapstillatelse – løyve for gods og turvogn', NDLA_B + 'fellesskapsloyve---loyve-for-gods--og-turvogn/449320534e', 'Fagstoff'],
  deklarant: ['Deklarant', NDLA_B + 'deklarant/98de12684b', 'Forklaring'],
  cmr:       ['CMR-fraktbrev', 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/cmr-fraktbrev/f2d2aa2385', 'Fagstoff'],
  innland:   ['Innenlandsfraktbrev', 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---beta/innanlandsfraktbrev/96ea7d387c', 'Fagstoff'],
  digitoll:  ['Tolletaten: Digitoll for vei', 'https://www.toll.no/no/bedrift/digitoll/transportmater/vei', 'Kilde'],
  svvKab:    ['Statens vegvesen: Kabotasje på vei i Norge', 'https://www.vegvesen.no/kjoretoy/yrkestransport/internasjonal-transport-og-kabotasje-pa-vei/kabotasje-pa-vei-i-norge/', 'Kilde'],
  svvInt:    ['Statens vegvesen: Internasjonal transport', 'https://www.vegvesen.no/kjoretoy/yrkestransport/internasjonal-transport-og-kabotasje-pa-vei/internasjonal-transport/', 'Kilde'],
  icc:       ['ICC: Incoterms® 2020 (engelsk)', 'https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/', 'Kilde'],
  avfDekl:   ['Avfallsdeklarering.no', 'https://www.avfallsdeklarering.no/', 'Kilde']
};

/* ---------- Koblinger til andre sider ---------- */
const KAP2 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med TLL.</b> Hvordan du planlegger kjøre- og hviletid på en lang tur, og hva som skal stå i fraktbrevet innenlands, lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap2/">TLL kapittel 2 Planlegging av oppdrag →</a></div>`;
const KAP4 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med TLL.</b> Riktig merking av kolli og farlig gods lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap4/">TLL kapittel 4 Emballering og merking →</a></div>`;
const BL2 = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Mer om lover og forsikring:</b> Vegfraktloven og godsansvarsforsikring finner du i <a href="/bransjelaere/kap2/">Bransjelære kapittel 2 Lover og regler →</a></div>`;
const DIGI = `<div class="panel" style="border-left:5px solid #c0392b"><b>Nytt siden læreboka: Digitoll.</b> Fra 15. september 2026 må opplysninger om transportmiddel, ankomsttid og varer sendes digitalt til Tolletaten <i>før</i> eller senest ved grensepassering. Fra 1. mars 2027 må varene også være deklarert før eller senest ved grensen. Sjåføren må fortsatt ha med transportdokumentene. <a href="${N.digitoll[1]}" target="_blank" rel="noopener">Les mer hos Tolletaten →</a></div>`;

/* ---------- Forklaringstegninger – egne SVG-er ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const boks = (x, y, w, h, fill, stroke, tekst, fs = 13, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;
/* Incoterms-stige: blått = selger bærer risikoen, gult = kjøper */
const XS = [150, 240, 330, 430, 520, 590];
const rad = (y, kode, slutt) => `<text x="20" y="${y + 17}" font-size="14" font-weight="800" fill="${F.ink}">${kode}</text>
  <rect x="${XS[0]}" y="${y}" width="${slutt - XS[0]}" height="24" fill="${F.blaL}" stroke="${F.bla}"/>
  <rect x="${slutt}" y="${y}" width="${XS[5] - slutt}" height="24" fill="${F.gulL}" stroke="${F.gul}"/>
  <path d="M${slutt} ${y - 3}v30" stroke="${F.rod}" stroke-width="3"/>`;
const FIGUR = {
  t2: { tekst: 'Incoterms® 2020 – hvor går risikoen over fra selger (blått) til kjøper (gult)? Den røde streken viser leveringspunktet. Ved C-vilkårene betaler selger frakten helt fram, selv om risikoen går over allerede ved første transportør.',
    svg: `<svg viewBox="0 0 610 260" ${S} role="img" aria-label="Diagram over hvor risikoen går over fra selger til kjøper for EXW, FCA, CPT og CIP, DAP, DPU og DDP"><rect width="610" height="260" fill="#fff"/>
      <g font-size="11" fill="${F.gra}" text-anchor="middle">
        <text x="150" y="20">Selgers lager</text><text x="240" y="20">Første</text><text x="240" y="33">transportør</text><text x="380" y="20">Hovedtransport</text>
        <text x="520" y="20">Fremme, før</text><text x="520" y="33">lossing</text><text x="590" y="20">Losset</text>
      </g>
      ${rad(45, 'EXW', 152)}
      ${rad(80, 'FCA', 240)}
      ${rad(115, 'CPT / CIP', 240)}
      ${rad(150, 'DAP', 520)}
      ${rad(185, 'DPU', 588)}
      ${rad(220, 'DDP + toll', 520)}</svg>` },
  t5: { tekst: 'Transittering: Varene får et transitteringsnummer ved avgangstollstedet. Nummeret følger bilen gjennom alle grenser, og ankomsttollstedet melder tilbake når transporten er fullført.',
    svg: `<svg viewBox="0 0 600 200" ${S} role="img" aria-label="Flyt fra avgangstollsted via grensepasseringer til ankomsttollsted med melding tilbake"><rect width="600" height="200" fill="#fff"/>
      ${boks(10, 60, 130, 56, F.blaL, F.bla, 'Avgangstollsted')}
      ${boks(180, 60, 110, 56, F.gulL, F.gul, 'Grense 1')}
      ${boks(320, 60, 110, 56, F.gulL, F.gul, 'Grense 2')}
      ${boks(460, 60, 130, 56, F.gronnL, F.gronn, 'Ankomsttollsted')}
      <g stroke="${F.ink}" stroke-width="2.5" fill="none"><path d="M140 88h36M290 88h26M430 88h26"/></g>
      <path d="M525 120v40H75v-40" stroke="${F.rod}" stroke-width="2.5" fill="none" stroke-dasharray="7 5"/>
      <text x="300" y="180" text-anchor="middle" font-size="12" fill="${F.rod}">Elektronisk melding (NCTS): «transitteringen er fullført»</text>
      <text x="300" y="40" text-anchor="middle" font-size="12" fill="${F.gra}">Sjåføren viser transitteringsnummeret ved hver grense</text></svg>` }
};

TLL.registrer({
  id: 'bl-kap7',
  fag: 'Bransjelære',
  nr: 7,
  tittel: 'Prosedyrer ved internasjonale transportoppdrag',
  kortTittel: 'Over grensen',
  oppsett: 'fokus',
  ingress: 'Hva skjer når lasten skal over en grense? Du lærer om Schengen og EØS, toll og Digitoll, leveringsbetingelser (Incoterms), fraktbrev, tillatelser som kabotasje og CEMT, og hva du gjør hvis noe går galt i utlandet.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'forklare prosedyrer ved transport over landegrenser' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». */
  fastePoster: {
    spill: '/spill/kjapt/?k=bl-kap7',
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:7',
    ovelsesbank: false
  },
  exitTicket: [
    'Forklar forskjellen på Schengen og EØS med én setning hver.',
    'Hvem ordner transport og toll ved EXW, og hvem gjør det ved DDP?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    laerebok: 'Bransjelære, kapittel 7 (s. 181–215)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 7',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Internasjonale transporter» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Schengen, EØS og toll',
    kort: 'Hvorfor du kan kjøre gjennom Sverige uten passkontroll, men likevel må ha papirene på lasten i orden.',
    bok: 'Bransjelære 7.1–7.2 (s. 182–184). NB: Boka viser Schengen per 2021 og bruker navnet Tollvesenet.',
    mal: ['forklare forskjellen på Schengen-samarbeidet og EØS-avtalen','forklare hva import, eksport og toll er','gi eksempler på hvorfor en sjåfør må ha pass og varedokumenter i orden'],
    punkter: [
      '<b>Schengen</b> handler om <b>personer</b>: Innenfor Schengen-området er det i utgangspunktet ingen passkontroll på grensene. Norge er med, selv om vi ikke er med i EU.',
      'Kroatia ble med i 2023, og <b>Bulgaria og Romania</b> ble fulle medlemmer 1. januar 2025. <b>Irland og Kypros</b> er EU-land som ikke er med.',
      'Ta likevel alltid med <b>pass</b>. Det er godkjent legitimasjon overalt, land kan innføre midlertidig grensekontroll, og utenfor Schengen må du ha pass – noen land krever også <b>visum</b>.',
      '<b>EØS</b> handler om <b>varer, tjenester, kapital og arbeidskraft</b>. Norge er med i EUs indre marked gjennom EØS-avtalen.',
      'Norge er <b>ikke med i EUs tollunion</b>. Derfor er det fortsatt <b>tollkontroll</b> på grensen mellom Norge og Sverige, også for varer som er tollfrie.',
      '<b>Import</b> er kjøp av varer fra utlandet, <b>eksport</b> er salg til utlandet. Alle varer som krysser grensen, skal <b>deklareres</b> (meldes) til <b>Tolletaten</b>.',
      'Fisk er et unntak i EØS-avtalen. Derfor betaler Norge fortsatt toll på en del fiskeprodukter som selges til EU.'
    ],
    ndla: [N.igt1, N.igt2, N.person, N.emne],
    arbeidsbok: 'Oppgavene til 7.1 og 7.2',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Grensen er en arbeidsplass', tekst:['For deg er grensen kanskje bare et skilt. For en yrkessjåfør er den en arbeidsplass med egne regler.','Én manglende opplysning kan gi timer i kø, gebyr eller at lasten blir stående.','De som har kontroll på papirene, blir de sjåførene kundene vil ha.'], sporsmal:['Har du vært med over en grense? Hva la du merke til?','Hvorfor tror du noen sjåfører gruer seg til grensen?'], handling:'Sjekk når passet ditt går ut. Mange land krever at det er gyldig i minst seks måneder til.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: grenser og toll', kort:[
        ['Schengen','Samarbeid om fri bevegelse for personer – ingen fast passkontroll på indre grenser.'],
        ['EØS','Avtalen som gjør Norge til en del av EUs indre marked.'],
        ['Tollunion','Felles tollmur mot andre land. Norge er ikke med i EUs tollunion.'],
        ['Import','Kjøp av varer fra utlandet til Norge.'],
        ['Eksport','Salg av varer fra Norge til utlandet.'],
        ['Toll','Avgift staten kan kreve når varer krysser grensen.'],
        ['Deklarere','Melde fra til Tolletaten om hvilke varer som krysser grensen.'],
        ['Tolletaten','Etaten som kontrollerer varer inn og ut av Norge (før: Tollvesenet).'],
        ['Visum','Særskilt innreisetillatelse som noen land krever i tillegg til pass.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Schengen og EØS', sp:[
        { q:'Hva handler Schengen-samarbeidet om?', a:['At personer kan reise over grensene uten fast passkontroll','At varer er tollfrie','At alle land har samme valuta','At lastebiler slipper bompenger'], r:0, f:'Schengen gjelder personflyt. Varer reguleres av EØS og tollreglene.' },
        { q:'Hva handler EØS-avtalen først og fremst om?', a:['Fri flyt av varer, tjenester, kapital og arbeidskraft','Passkontroll','Militært samarbeid','Felles fotballag'], r:0, f:'EØS gjør Norge til en del av EUs indre marked.' },
        { q:'Hvilken etat kontrollerer varer som krysser grensen til Norge?', a:['Tolletaten','Statens vegvesen','Arbeidstilsynet','Politiet alene'], r:0, f:'Tolletaten het tidligere Tollvesenet.' },
        { q:'Hva er eksport?', a:['Salg av varer fra Norge til utlandet','Kjøp av varer fra utlandet','Transport innenlands','Lagring på tollager'], r:0, f:'Import er det motsatte: kjøp fra utlandet.' },
        { q:'Hvilket dokument bør du alltid ha med når du kjører utenlands?', a:['Pass','Bare bankkort','Skolebevis','Bare førerkort'], r:0, f:'Passet er godkjent legitimasjon overalt, og grensekontroll kan innføres midlertidig.' },
        { q:'Hva er et visum?', a:['En særskilt innreisetillatelse fra landet du skal til','Et fraktbrev','En type førerkort','En forsikring'], r:0, f:'Visum søkes i god tid gjennom landets ambassade eller nettløsning.' }
      ]},
      { type:'tf', id:'t1-tf', nivaa:1, tittel:'Sant eller usant: grenser', ps:[
        ['Norge er med i Schengen, men ikke i EU.', true, 'Norge er med i Schengen og EØS, men ikke i EU eller EUs tollunion.'],
        ['Fordi Norge er med i EØS, er det ingen tollkontroll mellom Norge og Sverige.', false, 'Norge er ikke med i tollunionen, så varer kontrolleres fortsatt på grensen.'],
        ['Bulgaria og Romania er fulle medlemmer av Schengen fra 2025.', true, 'De ble fulle medlemmer 1. januar 2025. Læreboka er eldre enn dette.'],
        ['Alle varer som krysser grensen, skal deklareres.', true, 'Også tollfrie varer skal meldes.']
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Schengen eller EØS?', instr:'Hvilket samarbeid handler eksemplet mest om?', kat:['Schengen (personer)','EØS (varer og tjenester)'], items:[
        ['Sjåføren slipper passkontroll ved Svinesund',0,'Personflyt er Schengen.'],
        ['En polsk sjåfør kan jobbe i et norsk transportfirma',1,'Fri flyt av arbeidskraft er EØS.'],
        ['Felles regler for kjøre- og hviletid i Europa',1,'Regelverket følger med EØS-avtalen.'],
        ['Politiet kan stikkprøvekontrollere pass nær grensen',0,'Kontroll av personer hører til Schengen-reglene.'],
        ['Norske transportører kan kjøre gods i hele EU',1,'Markedsadgang er EØS.'],
        ['Felles opplysninger om personer i Schengen informasjonssystem',0,'SIS er en del av Schengen.']
      ], f:'Huskeregel: Schengen = personer, EØS = varer, tjenester, penger og arbeidskraft.' },
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Grensen i praksis', sp:[
        { q:'Ryfylke Nærfrakt skal kjøre møbler til Göteborg. Hvorfor stopper bilen likevel ved grensen?', a:['Varene må tollbehandles fordi Norge ikke er med i EUs tollunion','Sjåføren må vise pass til alle','Bilen må veies hver gang','Det er bompengestasjon'], r:0, f:'Schengen fjerner passkontrollen, men ikke tollbehandlingen av varer.' },
        { q:'En sjåfør skal kjøre til Storbritannia. Hva er riktig?', a:['Storbritannia er utenfor både EU og Schengen, så pass og tollpapirer må være i orden','Storbritannia er med i EØS','Det trengs ingen papirer','Storbritannia er med i Schengen'], r:0, f:'Storbritannia gikk ut av EU i 2020 og var aldri med i Schengen.' },
        { q:'Hvorfor kan det være lurt å ha pass med selv innenfor Schengen?', a:['Land kan innføre midlertidig grensekontroll, og passet er godkjent legitimasjon overalt','Fordi førerkort aldri gjelder','Fordi Schengen er avviklet','Fordi tollen krever det for alle varer'], r:0, f:'Flere land har hatt midlertidig grensekontroll de siste årene.' },
        { q:'En kunde sier at «EØS betyr null toll på alt». Hva svarer du?', a:['Ikke helt – blant annet fisk er unntatt, og varene må fortsatt deklareres','Det stemmer','EØS har ingenting med varer å gjøre','Toll finnes ikke lenger'], r:0, f:'Fisk er holdt utenfor EØS-avtalen, og Norge er utenfor tollunionen.' },
        { q:'Passet ditt går ut om fire måneder. Hvorfor kan det bli et problem på en tur utenfor Schengen?', a:['Noen land krever at passet er gyldig i mer enn seks måneder ved innreise','Det er aldri et problem','Pass går aldri ut','Fordi visum alltid er gyldig i ti år'], r:0, f:'Sjekk innreisereglene hos Utenriksdepartementet i god tid.' },
        { q:'Hvem tjener på at varer deklareres ved grensen?', a:['Samfunnet – staten får kontroll med hva som kommer inn, og avgifter blir betalt','Ingen','Bare sjåføren','Bare kunden'], r:0, f:'Tollkontroll stopper også ulovlige varer, smitte og smugling.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder grensen', sp:[
        { q:'Hvorfor gir Schengen og EØS ikke en helt «åpen» grense for en lastebil fra Norge?', a:['Personer slipper passkontroll, men varer må fortsatt tollbehandles fordi Norge står utenfor tollunionen','Fordi Norge ikke er med i Schengen','Fordi EØS bare gjelder fly','Fordi grensen er stengt for lastebiler'], r:0, f:'To ulike avtaler regulerer personer og varer.' },
        { q:'Hva kan bli konsekvensen for en transportbedrift om sjåføren mangler pass når et land innfører grensekontroll?', a:['Forsinkelser, tapte leveringer og misfornøyde kunder','Ingenting','Gratis ferje','At lasten blir tollfri'], r:0, f:'Forsinkelse koster penger og tillit.' },
        { q:'Hvilket argument er sterkest for at sjåføren må kjenne til tollreglene, selv om speditøren ordner papirene?', a:['Det er sjåføren som står ved grensen og må forstå hva som mangler hvis noe stopper','Sjåføren skal fylle ut alt selv','Speditøren gjør aldri feil','Tollerne snakker ikke med speditøren'], r:0, f:'Kunnskap gjør at sjåføren kan løse problemer raskt.' },
        { q:'Hvorfor sjekker vi innreisereglene på regjeringen.no før en tur, i stedet for å stole på læreboka?', a:['Reglene endrer seg – boka viser for eksempel Schengen slik det var i 2021','Fordi boka alltid er feil','Fordi nettsider aldri endres','Det trengs ikke'], r:0, f:'Kildekritikk: sjekk alltid oppdaterte offentlige kilder.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Forklar for en ny kollega', q:'En ny sjåfør i Ryfylke Nærfrakt tror at «Schengen betyr at vi slipper tollen». Skriv en kort forklaring (4–6 setninger) til henne.', punkter:[
        'Hva Schengen gjelder',
        'Hva EØS gjelder',
        'Hvorfor det likevel er toll på grensen',
        'Hva hun alltid bør ha med seg'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Leveringsbetingelser – Incoterms',
    figur: FIGUR.t2,
    kort: 'Hvem ordner transporten, hvem betaler, og når overtar kjøperen risikoen? Det avgjøres av leveringsbetingelsen.',
    bok: 'Bransjelære 7.3–7.4 (s. 184–188). NB: To presiseringer om DAP og CIP – se «Kort fortalt».',
    mal: ['forklare hva en leveringsbetingelse avgjør','beskrive de sju Incoterms® 2020 som gjelder for alle transportformer','velge riktig leveringsbetingelse ut fra hva selger og kjøper vil ha ansvar for'],
    punkter: [
      'I et internasjonalt kjøp utveksles mye informasjon: <b>tilbud, ordre, ordrebekreftelse, pakkseddel, faktura, fraktbrev og tolldeklarasjon</b>.',
      '<b>Incoterms®</b> er standardiserte leveringsbetingelser fra Det internasjonale handelskammeret (ICC). Gjeldende versjon er <b>Incoterms® 2020</b>. Skriv alltid versjonen.',
      'Leveringsbetingelsen avgjør <b>hvem som ordner og betaler transporten</b>, <b>hvem som fortoller</b>, <b>hvem som forsikrer</b> og <b>når risikoen går over</b> fra selger til kjøper.',
      '<b>EXW</b> (Ex Works): Kjøper gjør nesten alt. <b>FCA</b> (Free Carrier): Selger leverer til kjøpers transportør og ordner eksportpapirene.',
      '<b>CPT</b> og <b>CIP</b>: Selger betaler frakten fram, men risikoen går over til kjøper allerede ved første transportør. Ved CIP må selger også forsikre – i 2020-versjonen på <b>høyeste nivå</b>.',
      '<b>DAP</b>: Selger leverer fram, klar til lossing – kjøper losser og fortoller. <b>DPU</b>: Selger leverer og <b>losser</b>. <b>DDP</b>: Selger leverer ferdig fortollet.',
      'I tillegg finnes fire vilkår bare for sjø (FAS, FOB, CFR, CIF). Leveringsbetingelsen brukes også innenlands og står i felt 27 i innenlandsfraktbrevet.'
    ],
    ekstra: KAP2,
    ndla: [N.inco, N.igt1, N.icc],
    arbeidsbok: 'Oppgavene til 7.3 og 7.4',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Tre bokstaver – stort ansvar', tekst:['Tre bokstaver på en ordre kan avgjøre hvem som taper hundretusener hvis lasten blir ødelagt.','Det er ikke bare speditøren som må kunne dette. Sjåføren som henter, må vite hvem han jobber for.','Når du kan Incoterms, forstår du hele handelen – ikke bare kjøringen.'], sporsmal:['Hvorfor tror du kjøper og selger trenger slike standardregler?','Hvilken bokstav ville du valgt som kjøper, og hvorfor?'], handling:'Lag en huskeregel for E, F, C og D med egne ord.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: Incoterms', kort:[
        ['EXW – Ex Works','Selger gjør varen klar hos seg. Kjøper ordner resten.'],
        ['FCA – Free Carrier','Selger leverer til transportøren kjøper har valgt, og ordner eksportklarering.'],
        ['CPT – Carriage Paid To','Selger betaler frakten fram. Risikoen går over ved første transportør.'],
        ['CIP – Carriage and Insurance Paid To','Som CPT, men selger forsikrer også (høyeste nivå i 2020).'],
        ['DAP – Delivered at Place','Selger leverer fram til stedet, klar til lossing.'],
        ['DPU – Delivered at Place Unloaded','Selger leverer og losser på avtalt sted.'],
        ['DDP – Delivered Duty Paid','Selger leverer fram ferdig fortollet.'],
        ['Risikoovergang','Tidspunktet da kjøper overtar risikoen for skade og tap.'],
        ['ICC','Det internasjonale handelskammeret som lager Incoterms.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Hva betyr bokstavene?', sp:[
        { q:'Ved hvilken leveringsbetingelse har kjøper nesten alt ansvar?', a:['EXW','DDP','DAP','CIP'], r:0, f:'Ex Works: Selger gjør bare varen klar til henting.' },
        { q:'Ved hvilken leveringsbetingelse har selger mest ansvar?', a:['DDP','EXW','FCA','CPT'], r:0, f:'Delivered Duty Paid: levert fram og fortollet.' },
        { q:'Hvem lager Incoterms?', a:['ICC – Det internasjonale handelskammeret','EU','Tolletaten','Statens vegvesen'], r:0, f:'Reglene revideres omtrent hvert tiende år.' },
        { q:'Hva står C-en i CIP for?', a:['Carriage – frakt','Customs – toll','Container','Cash'], r:0, f:'Carriage and Insurance Paid To.' },
        { q:'Hvor mange Incoterms® 2020 kan brukes for alle transportformer?', a:['Sju','Fire','Elleve','Tre'], r:0, f:'Sju for alle transportformer, fire bare for sjø – til sammen elleve.' },
        { q:'Hvilket felt i innenlandsfraktbrevet viser leveringsbetingelsen?', a:['Felt 27','Felt 1','Felt 10','Felt 42'], r:0, f:'Felt 27 – leveringsbetingelse.' }
      ]},
      { type:'match', id:'t2-m1', nivaa:2, tittel:'Hvem gjør hva?', instr:'Koble leveringsbetingelsen med beskrivelsen.', par:[
        ['EXW','Kjøper henter hos selger og ordner eksport, frakt og import'],
        ['FCA','Selger leverer til kjøpers transportør og ordner eksportpapirene'],
        ['CPT','Selger betaler frakten fram, men kjøper bærer risikoen underveis'],
        ['DAP','Selger leverer fram, kjøper losser og fortoller'],
        ['DPU','Selger leverer og losser, kjøper fortoller'],
        ['DDP','Selger leverer fram og betaler tollen']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Incoterms i praksis', sp:[
        { q:'En tysk kunde kjøper paller fra en bedrift i Sandnes på EXW. Hvem bestiller transporten?', a:['Den tyske kjøperen','Selgeren i Sandnes','Tolletaten','Ryfylke Nærfrakt bestemmer selv'], r:0, f:'Ved EXW ordner kjøper transporten fra selgers dør.' },
        { q:'Varene er solgt CPT Hamburg. Lastebilen kolliderer i Danmark. Hvem bærer risikoen for skaden?', a:['Kjøperen – risikoen gikk over da varene ble overlevert til første transportør','Selgeren, fordi han betalte frakten','Tolletaten','Sjåføren personlig'], r:0, f:'Ved C-vilkårene skilles kostnad og risiko. Derfor bør kjøper forsikre.' },
        { q:'Hva er forskjellen på DAP og DPU?', a:['Ved DPU losser selger, ved DAP losser kjøper','Ved DAP betaler selger tollen','Det er ingen forskjell','DPU gjelder bare sjø'], r:0, f:'DAP = klar til lossing. DPU = losset.' },
        { q:'En kunde vil ha minst mulig arbeid med toll og papirer. Hvilken betingelse bør han be om?', a:['DDP','EXW','FCA','DAP'], r:0, f:'Ved DDP ordner selger også importfortollingen.' },
        { q:'Hva er nytt med CIP i Incoterms 2020 sammenlignet med læreboka?', a:['Selger må forsikre på høyeste nivå (A-vilkår), ikke minimum','CIP er fjernet','Kjøper skal forsikre','CIP gjelder bare fly'], r:0, f:'ICC skjerpet forsikringskravet i CIP i 2020-versjonen.' },
        { q:'Hvorfor bør du alltid skrive «Incoterms 2020» etter koden?', a:['Innholdet i samme kode kan variere mellom versjonene','Fordi det er pent','Fordi Tolletaten krever farge','Det har ingen betydning'], r:0, f:'Eksempel: CIP og DPU er endret fra 2010-versjonen.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Velg og begrunn', sp:[
        { q:'Ryfylke Nærfrakt selger en tjeneste til en kunde som skal kjøpe maskiner fra Italia. Kunden kjenner ikke tollreglene. Hvilket råd er best?', a:['Forhandle DAP eller DDP, så selger tar mer av ansvaret – eller la Ryfylke Nærfrakt være speditør','Velg EXW fordi det er billigst på papiret','Velg CPT uten forsikring','Det har ingen betydning'], r:0, f:'Billigste pris er ikke alltid billigst totalt når kunden må ordne alt selv.' },
        { q:'Hvorfor kan EXW være uheldig for en kjøper i Norge som kjøper fra Tyskland?', a:['Kjøper må ordne tysk eksportklarering, noe som er vanskelig for en utenlandsk kjøper','EXW er forbudt','Selger må betale toll','Det gir automatisk forsikring'], r:0, f:'Mange anbefaler FCA i stedet, der selger tar eksportklareringen.' },
        { q:'En vare selges CPT. Hva bør kjøperen gjøre for å beskytte seg?', a:['Tegne transportforsikring, fordi kjøper bærer risikoen under hovedtransporten','Ingenting, selger tar alt','Kreve at Tolletaten forsikrer','Nekte å betale'], r:0, f:'Kostnaden og risikoen går over på ulike steder.' },
        { q:'Hvorfor bruker vi Incoterms også innenlands?', a:['De gir klare regler for transport, kostnad og risiko – bare tollreglene faller bort','Fordi loven krever engelske ord','Det gjør vi ikke','Fordi innenlands frakt alltid er gratis'], r:0, f:'Leveringsbetingelsen står i felt 27 i innenlandsfraktbrevet.' }
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Laksefôr til Shetland', intro:'Et fôrfirma i Stavanger selger fôr til et oppdrettsanlegg på Shetland. Kjøperen vil gjerne at selger ordner alt fram til anlegget, men vil selv ta seg av britisk toll.', steg:[
        { q:'Hvilken leveringsbetingelse passer best?', valg:[
          { t:'DAP – selger leverer fram, kjøper fortoller og losser', ok:true, f:'Selger tar transporten, kjøper tar importen.' },
          { t:'DDP – selger betaler også britisk toll', ok:false, f:'Det ville kjøperen ikke.' },
          { t:'EXW – kjøper henter i Stavanger', ok:false, f:'Kjøperen ville at selger skulle ordne transporten.' }
        ]},
        { q:'Hvem bærer risikoen hvis lasten blir skadet i storm på ferja?', valg:[
          { t:'Selgeren – ved DAP har selger risikoen til varen er levert fram', ok:true, f:'D-vilkår: risikoen følger varen helt fram.' },
          { t:'Kjøperen', ok:false, f:'Det ville vært riktig ved CPT eller CIP.' },
          { t:'Ferjeselskapet alltid', ok:false, f:'Transportørens ansvar er begrenset. Risikoen mellom partene avgjøres av Incoterms.' }
        ]},
        { q:'Kjøper vil heller at selger også losser fôret på kaia. Hva bør de endre til?', valg:[
          { t:'DPU', ok:true, f:'Delivered at Place Unloaded.' },
          { t:'FCA', ok:false, f:'Da leverer selger allerede ved første transportør.' },
          { t:'CIP', ok:false, f:'Da går risikoen over tidlig.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Fraktbrev og fraktførers ansvar',
    kort: 'Innenlandsfraktbrevet og CMR-fraktbrevet, hva som må stå der, og hvem som har ansvaret hvis godset blir skadet eller borte.',
    bok: 'Bransjelære 7.6 (s. 189–196 og 205–207)',
    mal: ['forklare når fraktbrev er påbudt','nevne de viktigste opplysningene i et CMR-fraktbrev','forklare fraktførerens ansvar for tap, skade og forsinkelse'],
    punkter: [
      'Fraktbrevet <b>dokumenterer fraktavtalen</b> mellom avsender og fraktfører. Reglene står i <b>vegfraktloven</b>.',
      '<b>Innenlands</b> kan avsender og fraktfører avtale å la være å bruke fraktbrev. <b>Internasjonalt</b> skal fraktavtalen alltid bekreftes med fraktbrev.',
      'Det internasjonale bilfraktbrevet kalles <b>CMR-fraktbrev</b>. Det bygger på CMR-konvensjonen, som er en del av vegfraktloven.',
      'Viktige opplysninger: <b>avsender, mottaker og fraktfører</b>, sted og dato for overtakelse og levering, <b>antall kolli og merking</b>, <b>bruttovekt</b>, varebeskrivelse, instrukser om toll og hvem som betaler.',
      'CMR-fraktbrevet signeres av <b>avsender og fraktfører</b>. Mottakeren kvitterer ved levering. I dag er mye <b>elektronisk</b> (EDI og e-CMR).',
      'Fraktføreren har ansvar for <b>tap, skade og forsinkelse</b> fra han overtar godset til det er levert. Erstatningen er begrenset: <b>17 SDR per kg</b> innenlands og <b>8,33 SDR per kg</b> internasjonalt.',
      'Er godset ikke levert <b>30 dager</b> etter avtalt frist (eller <b>60 dager</b> etter overtakelse uten frist), kan det regnes som tapt.'
    ],
    ekstra: BL2,
    ndla: [N.cmr, N.innland, N.igt2],
    arbeidsbok: 'Oppgavene om fraktdokumenter og skademelding i 7.6',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Underskriften din teller', tekst:['Når du signerer fraktbrevet, bekrefter du at du har tatt imot det som står der.','Ser du en skadet pall og sier ingenting, kan det bli ditt firma som betaler.','En god sjåfør teller, ser og skriver merknad – hver gang.'], sporsmal:['Hva gjør du hvis antallet kolli ikke stemmer med fraktbrevet?','Hvorfor er det lurt å ta bilde av skadet gods?'], handling:'Øv på å skrive en kort, saklig merknad i fraktbrevet om en skadet pall.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: fraktbrev', kort:[
        ['Fraktbrev','Dokument som bekrefter fraktavtalen mellom avsender og fraktfører.'],
        ['Avsender','Den som sender godset og inngår fraktavtalen.'],
        ['Fraktfører','Transportøren som påtar seg å frakte godset.'],
        ['Mottaker','Den som skal ha godset levert.'],
        ['CMR','Konvensjon for internasjonal godstransport på veg.'],
        ['Vegfraktloven','Norsk lov om fraktavtaler på veg – også internasjonalt.'],
        ['Kolli','Én pakke, pall eller enhet i en sending.'],
        ['SDR','Spesielle trekkrettigheter – en internasjonal regneenhet for erstatning.'],
        ['Forbehold','Merknad i fraktbrevet om at noe ikke stemmer eller er skadet.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Fraktbrevet', sp:[
        { q:'Hva heter det internasjonale bilfraktbrevet?', a:['CMR-fraktbrev','Konnossement','Air Waybill','Pakkseddel'], r:0, f:'Konnossement brukes til sjø, Air Waybill til fly.' },
        { q:'Hvilken lov regulerer fraktavtaler på veg?', a:['Vegfraktloven','Vegtrafikkloven','Arbeidsmiljøloven','Kjøpsloven'], r:0, f:'CMR-konvensjonen er bygget inn i vegfraktloven.' },
        { q:'Må du bruke fraktbrev ved internasjonal transport?', a:['Ja, alltid','Nei, aldri','Bare over 1000 kg','Bare med farlig gods'], r:0, f:'Innenlands kan partene avtale å la være.' },
        { q:'Hvem signerer CMR-fraktbrevet når fraktavtalen inngås?', a:['Avsender og fraktfører','Bare sjåføren','Bare mottakeren','Tolletaten'], r:0, f:'Mottakeren kvitterer ved levering.' },
        { q:'Hva er et kolli?', a:['Én pakke, pall eller enhet i en sending','Et tollskjema','En type lastebil','En avgift'], r:0, f:'En sending kan bestå av mange kolli.' },
        { q:'Hva er erstatningsgrensen per kg ved internasjonal vegtransport?', a:['8,33 SDR','17 SDR','100 kr','Ingen grense'], r:0, f:'Innenlands er grensen 17 SDR per kg.' }
      ]},
      { type:'sort', id:'t3-s1', nivaa:2, tittel:'Skal det stå i CMR-fraktbrevet?', instr:'Sorter opplysningene.', kat:['Skal stå i fraktbrevet','Hører ikke hjemme der'], items:[
        ['Avsenderens navn og adresse',0,'Påbudt.'],
        ['Antall kolli og merking',0,'Påbudt.'],
        ['Bruttovekt',0,'Påbudt.'],
        ['Sjåførens lønn',1,'Hører ikke hjemme i fraktbrevet.'],
        ['Instruks om tollbehandling',0,'Påbudt når det er aktuelt.'],
        ['Mottakerens navn og adresse',0,'Påbudt.'],
        ['Hvor mange timer sjåføren har kjørt',1,'Det registreres av fartsskriveren.'],
        ['Sted og dato for overtakelse',0,'Påbudt.']
      ], f:'Fraktbrevet beskriver avtalen og godset – ikke sjåførens arbeidstid.' },
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Fraktbrev i praksis', sp:[
        { q:'Du skal hente 12 paller, men det står 14 i fraktbrevet. Hva gjør du?', a:['Teller igjen og skriver forbehold i fraktbrevet før du signerer','Signerer og kjører','Tar to paller fra en annen kunde','Ringer Tolletaten'], r:0, f:'Uten forbehold kan det se ut som du har fått 14 paller.' },
        { q:'En pall har knust hjørne da du henter den. Hvorfor skriver du det i fraktbrevet?', a:['Så det er dokumentert at skaden fantes før du overtok godset','For å slippe å kjøre','Fordi kunden liker det','Det trengs ikke'], r:0, f:'Fraktføreren har ansvar fra overtakelsen.' },
        { q:'En sending på 500 kg forsvinner på en tur til Polen. Hva er erstatningsgrensen?', a:['500 × 8,33 SDR = 4165 SDR','500 × 17 SDR','Full verdi uansett','Ingenting'], r:0, f:'Internasjonalt gjelder 8,33 SDR per kg bruttovekt.' },
        { q:'Hvorfor tegner transportører godsansvarsforsikring?', a:['For å dekke erstatningsansvaret ved tap og skade på gods','For å slippe toll','Fordi Schengen krever det','For å få lavere drivstoffpris'], r:0, f:'Se Bransjelære kap 2 om forsikring.' },
        { q:'Hvem skal fylle ut fraktbrevet?', a:['Avsenderen – transportøren kontrollerer at det er riktig','Alltid sjåføren','Mottakeren','Tolletaten'], r:0, f:'Sjåføren eller terminalen sjekker spesielt adressen og antall kolli.' },
        { q:'Hva er fordelen med elektroniske fraktbrev (EDI, e-CMR)?', a:['Færre skrivefeil, raskere informasjon og sporing av sendingen','De er gratis å skrive ut','Ingen trenger å signere','Tollen forsvinner'], r:0, f:'Sendingsnummeret gjør det mulig å spore godset.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Ansvar og erstatning', sp:[
        { q:'En kunde sender elektronikk verdt 500 000 kr som veier 200 kg til Tyskland. Hvorfor bør kunden vurdere egen vareforsikring?', a:['Erstatningen er begrenset til 8,33 SDR per kg, langt under verdien','Fordi transportøren aldri betaler','Fordi CMR ikke gjelder elektronikk','Det trengs ikke'], r:0, f:'200 kg × 8,33 SDR er bare noen tusen kroner – langt under verdien.' },
        { q:'Godset skulle vært levert 1. mars. Det er 5. april og fortsatt ikke kommet. Hva kan kunden gjøre?', a:['Kreve at godset regnes som tapt, fordi det er gått mer enn 30 dager etter fristen','Ingenting før ett år','Bare vente','Kreve nytt fraktbrev'], r:0, f:'Etter 30 dager over fristen kan godset regnes som tapt.' },
        { q:'Hvorfor er det i fraktførerens interesse at forbehold skrives presist?', a:['Da kan ikke firmaet holdes ansvarlig for skader som fantes før overtakelsen','Fordi forbehold gir bonus','Fordi kunden betaler mer','Det spiller ingen rolle'], r:0, f:'Dokumentasjon flytter ansvaret dit det hører hjemme.' },
        { q:'Hva er den beste rutinen ved levering til en mottaker du ikke kjenner?', a:['Be om legitimasjon og få signatur før du gir fra deg godset','Sette godset utenfor døra','Gi det til første person som spør','La være å levere'], r:0, f:'Utlevering til feil person kan gjøre fraktføreren ansvarlig.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Våte paller i Hamburg', intro:'Ryfylke Nærfrakt henter 20 paller papir i Hirtshals for levering i Hamburg. Ved henting ser sjåføren at to paller har vannmerker på plastfolien.', steg:[
        { q:'Hva gjør sjåføren før han signerer?', valg:[
          { t:'Skriver et forbehold i CMR-fraktbrevet om at to paller har vannmerker, og tar bilder', ok:true, f:'Da er skaden dokumentert før overtakelsen.' },
          { t:'Signerer og håper det går bra', ok:false, f:'Da kan firmaet bli ansvarlig.' },
          { t:'Nekter å ta med noen paller', ok:false, f:'Det kan være riktig i alvorlige tilfeller, men først må han dokumentere og kontakte disponenten.' }
        ]},
        { q:'Mottakeren i Hamburg sier at fire paller er ødelagt. Hva er viktig nå?', valg:[
          { t:'At mottakeren skriver merknad om skaden ved levering, slik at den kan meldes', ok:true, f:'Skader må meldes raskt og dokumenteres.' },
          { t:'At sjåføren kaster de ødelagte pallene', ok:false, f:'Godset tilhører ikke sjåføren.' },
          { t:'At ingen sier noe', ok:false, f:'Da blir det vanskelig å få erstatning.' }
        ]},
        { q:'Hvem har trolig ansvaret for de to «nye» skadde pallene?', valg:[
          { t:'Fraktføreren, fordi skaden ser ut til å ha skjedd mens han hadde godset', ok:true, f:'Fraktføreren har ansvaret fra overtakelse til levering.' },
          { t:'Avsenderen', ok:false, f:'Bare de to første var dokumentert skadet ved henting.' },
          { t:'Mottakeren', ok:false, f:'Mottakeren fikk dem skadet.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Tillatelser: fellesskap, CEMT, kabotasje og ATP',
    kort: 'Hvilke tillatelser bilen og firmaet må ha for å kjøre gods i andre land – og reglene for kabotasje.',
    bok: 'Bransjelære 7.6 (s. 196–200). NB: Kabotasjereglene er skjerpet etter at boka kom.',
    mal: ['forklare hva fellesskapstillatelse og CEMT-tillatelse brukes til','forklare reglene for kabotasje','forklare når ATP-sertifikat kreves'],
    punkter: [
      '<b>Fellesskapstillatelse</b> er løyvet for yrkestransport av gods innenfor <b>EØS</b>. Originalen oppbevares i firmaet, og en <b>bekreftet kopi skal ligge i bilen</b>.',
      'Skal du til et land <b>utenfor EØS</b>, trenger du ofte en <b>CEMT-tillatelse</b> (ordning under International Transport Forum) eller en tillatelse etter en avtale mellom to land.',
      '<b>Kabotasje</b> er innenlands transport i et annet land enn der bilen er registrert – for eksempel en norsk bil som kjører Hamburg–München.',
      'Kabotasje er bare lov <b>etter en internasjonal transport inn i landet</b>: høyst <b>tre turer innen sju dager</b> etter at den internasjonale lasten er losset, og bilen må være tom for internasjonal last før første tur.',
      'Etter siste kabotasjetur må bilen ut av landet. Den kan ikke kjøre ny kabotasje der før det har gått <b>fire dager</b> (karenstid, «cooling-off»).',
      '<b>ATP</b> er en avtale om transport av lett bedervelige matvarer. Kjøretøyet må være godkjent, og <b>ATP-sertifikatet</b> skal være med og vises ved grensen.',
      'Koden <b>FRC</b> betyr mekanisk kjøleaggregat (F), forsterket isolasjon (R) og klasse C: temperaturen kan holdes mellom +12 °C og –20 °C.'
    ],
    ndla: [N.felles, N.kabotasje, N.svvKab, N.svvInt],
    arbeidsbok: 'Oppgavene om tillatelser i 7.6',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Rettferdig konkurranse', tekst:['Kabotasjereglene finnes for å hindre at utenlandske biler tar over all innenlands kjøring med lave lønninger.','Samtidig trenger bransjen at bilene kan få returlast i stedet for å kjøre tomme hjem.','Reglene er et kompromiss mellom effektivitet og ordnede forhold.'], sporsmal:['Hva betyr det for en norsk sjåfør hvis reglene ikke følges?','Hvorfor er tomkjøring dårlig for miljøet?'], handling:'Finn ut hvordan Statens vegvesen kontrollerer kabotasje.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: tillatelser', kort:[
        ['Fellesskapstillatelse','Løyve for gods- eller turvogntransport innenfor EØS.'],
        ['CEMT-tillatelse','Tillatelse for godstransport mellom land i ITF-samarbeidet, også utenfor EØS.'],
        ['Bilateral avtale','Avtale mellom to land om transport.'],
        ['Kabotasje','Innenlands transport i et annet land enn der bilen hører hjemme.'],
        ['Karenstid','Fire dager uten ny kabotasje i samme land etter siste tur.'],
        ['ATP','Avtale om transport av lett bedervelige matvarer.'],
        ['FRC','ATP-klasse: kjøleaggregat, forsterket isolasjon, +12 til –20 °C.'],
        ['Transitt','Å kjøre gjennom et land uten å laste eller losse der.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Tillatelsene', sp:[
        { q:'Hva er kabotasje?', a:['Innenlands transport i et annet land enn der bilen er registrert','Transport over to grenser','Transport av farlig gods','Transport med båt'], r:0, f:'Eksempel: en norsk bil som kjører gods mellom to byer i Tyskland.' },
        { q:'Hvor mange kabotasjeturer kan du kjøre etter en internasjonal tur inn i landet?', a:['Tre','Én','Sju','Ubegrenset'], r:0, f:'Høyst tre turer innen sju dager.' },
        { q:'Innen hvor mange dager må kabotasjeturene være ferdige?', a:['Sju dager etter at den internasjonale lasten er losset','Én dag','30 dager','Ett år'], r:0, f:'Sju-dagersperioden starter ved lossing av den internasjonale lasten.' },
        { q:'Hvilken tillatelse trenger du for gods innenfor EØS?', a:['Fellesskapstillatelse','CEMT-tillatelse','ATP-sertifikat','Visum'], r:0, f:'En bekreftet kopi skal ligge i bilen.' },
        { q:'Når trenger du ATP-sertifikat?', a:['Ved internasjonal transport av lett bedervelige matvarer','Ved all transport','Ved farlig gods','Ved flytting'], r:0, f:'Kjøretøyet må være godkjent for temperaturen varene krever.' },
        { q:'Hva betyr C i ATP-koden FRC?', a:['Temperaturklasse – kan holde mellom +12 og –20 °C','Container','Cargo','Kjølevarer bare'], r:0, f:'F = mekanisk kjøling, R = forsterket isolasjon, C = klasse.' }
      ]},
      { type:'order', id:'t4-o1', nivaa:2, tittel:'Lovlig kabotasje i riktig rekkefølge', instr:'Sett stegene i riktig rekkefølge for en norsk bil i Sverige.', steg:[
        'Kjør en internasjonal last fra Norge til Sverige','Lever og loss hele den internasjonale lasten','Kjør inntil tre innenlandske turer i Sverige','Avslutt siste tur innen sju dager etter lossingen','Kjør ut av Sverige','Vent minst fire dager før ny kabotasje i Sverige'
      ], f:'Internasjonal tur først – kabotasje etterpå – så karenstid.' },
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Hvilken tillatelse?', sp:[
        { q:'En norsk bil skal kjøre gods fra Stavanger til Lyon. Hva trengs?', a:['Fellesskapstillatelse (kopi i bilen)','CEMT-tillatelse','Ingen tillatelse','ATP-sertifikat'], r:0, f:'Frankrike er i EØS.' },
        { q:'Hvilket eksempel er kabotasje?', a:['En norsk bil kjører gods fra Göteborg til Stockholm','En norsk bil kjører fra Oslo til Göteborg','En svensk bil kjører fra Göteborg til Oslo','En norsk bil kjører fra Oslo til Bergen'], r:0, f:'Begge stedene er i et annet land enn der bilen hører hjemme.' },
        { q:'Bilen losset internasjonal last i Tyskland mandag. Hvor lenge kan den drive kabotasje?', a:['I sju dager etter lossingen – til neste mandag','Én måned','Bare mandag','Så lenge sjåføren vil'], r:0, f:'Sju-dagersperioden regnes fra lossingen av den internasjonale lasten.' },
        { q:'En utenlandsk bil kommer tom til Norge og vil kjøre innenlands. Er det lov?', a:['Nei – kabotasje krever at bilen først har levert internasjonal last i Norge','Ja, alltid','Ja, med visum','Ja, i helgene'], r:0, f:'Det er ikke lov å komme tom for å drive kabotasje.' },
        { q:'Du skal frakte fersk kylling fra Danmark til Norge. Hva må bilen ha?', a:['Gyldig ATP-sertifikat for riktig temperaturklasse','CEMT-tillatelse','Bare et vanlig fraktbrev','Ingen ting'], r:0, f:'Mangler sertifikatet, kan lossing bli stoppet.' },
        { q:'Hvorfor bør disponenten notere datoen for hver kabotasjetur?', a:['For å kunne dokumentere at reglene er fulgt ved kontroll','For moro skyld','Fordi kunden krever det','Det er ikke nødvendig'], r:0, f:'Brudd kan gi overtredelsesgebyr.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder reglene', sp:[
        { q:'Hvorfor er kabotasje begrenset?', a:['For å hindre at utenlandske biler driver fast innenlands transport på andre vilkår enn de nasjonale','For å hindre all returlast','Fordi EU ikke liker lastebiler','For å øke tomkjøringen'], r:0, f:'Kabotasje skal være midlertidig, ikke permanent virksomhet.' },
        { q:'Hva er et godt miljøargument for at kabotasje i det hele tatt er tillatt?', a:['Bilen slipper å kjøre tom hjem, noe som reduserer utslipp per tonn','Det gir flere biler på vegen','Det gir høyere fart','Det finnes ikke'], r:0, f:'Tomkjøring er dårlig for både økonomi og miljø.' },
        { q:'En sjåfør har kjørt fire kabotasjeturer i Sverige på fem dager. Hva er feil?', a:['Han har kjørt én tur for mye – grensen er tre','Ingenting','Han kjørte for få','Han skulle hatt CEMT'], r:0, f:'Brudd kan gi gebyr til både firma og sjåfør.' },
        { q:'Hvorfor må ATP-sertifikatet vises ved grensen, ikke bare ved lossing?', a:['Myndighetene vil sikre matvaretryggheten før varene kommer inn i landet','For å få tollfritak','Fordi det er pent','Det må det ikke'], r:0, f:'Feil temperatur kan gjøre maten farlig å spise.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:3, tittel:'Planlegg returlast', q:'Ryfylke Nærfrakt har levert fisk i Hamburg mandag morgen. Bilen skal tilbake til Stavanger fredag. Lag en plan for hvordan bilen kan tjene penger i Tyskland uten å bryte kabotasjereglene.', punkter:[
        'Hvor mange turer kan den kjøre?',
        'Når må den siste turen være ferdig?',
        'Hva må være dokumentert?',
        'Hva skjer om disponenten vil ha bilen tilbake i Tyskland neste uke?'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Toll i praksis og Digitoll',
    figur: FIGUR.t5,
    kort: 'Tolldeklarasjon, transittering med T1 og T2, TIR og ATA-carnet, forpassing – og den nye Digitoll-løsningen.',
    bok: 'Bransjelære 7.2, 7.5 og «Tollprosedyrer» i 7.6 (s. 183–184, 188–189, 203–205 og 214–215)',
    mal: ['forklare hva en tolldeklarasjon og en transittering er','forklare forskjellen på T1, T2, TIR og ATA-carnet','forklare hva Digitoll betyr for en sjåfør'],
    punkter: [
      'Den som melder varene til Tolletaten, kalles <b>deklarant</b>. Ofte er det en speditør. Deklarasjonen sendes <b>elektronisk</b> og inneholder blant annet selger, kjøper, varer, mengde, verdi og leveringsbetingelse.',
      'En <b>transittering</b> er en overføring av ufortollede varer fra et tollsted til et annet, ofte gjennom flere land. Meldingene går i systemet <b>NCTS</b>.',
      '<b>T2</b> brukes for varer med opprinnelse i EU/EØS-området (tollfrie), <b>T1</b> for varer med opprinnelse utenfor (toll må betales).',
      'Sendingen får et <b>transitteringsnummer</b> som sjåføren viser ved grensene. Ankomsttollstedet melder fra når transporten er fullført.',
      '<b>TIR-carnet</b> brukes ved transport utenfor EU/EØS. Bilen må være TIR-godkjent og plombert. <b>ATA-carnet</b> brukes når varer skal midlertidig til utlandet, for eksempel til en messe.',
      '<b>Forpassing</b> betyr at du får lov å frakte ufortollede varer fra grensen til et <b>tollager</b>. Varene frigis når toll og avgifter er betalt.',
      '<b>Digitoll</b>: Fra 15. september 2026 er det obligatorisk å sende opplysninger om transportmiddel, ankomst og varer digitalt til Tolletaten før eller senest ved grensepassering.'
    ],
    ekstra: DIGI,
    ndla: [N.deklarant, N.igt1, N.igt2, N.digitoll],
    arbeidsbok: 'Oppgavene om toll i 7.2, 7.5 og 7.6',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Digital grense', tekst:['Før sto sjåførene i kø med papirer i hånda. Nå skal informasjonen ofte være hos Tolletaten før bilen kommer fram.','Det betyr at kvaliteten på det du og kontoret registrerer, avgjør om du får grønt lys.','Digital kompetanse er en del av å være yrkessjåfør.'], sporsmal:['Hva kan skje hvis opplysningene som er sendt inn, ikke stemmer med lasten?','Hvem i firmaet har ansvar for hva?'], handling:'Gå inn på toll.no og finn siden «Digitoll for vei». Hvilke tre meldinger skal sendes?' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: toll', kort:[
        ['Deklarant','Den som melder varene til Tolletaten.'],
        ['Tolldeklarasjon','Elektronisk melding om hvilke varer som krysser grensen.'],
        ['Transittering','Overføring av ufortollede varer mellom tollsteder.'],
        ['NCTS','Det elektroniske transitteringssystemet i Europa.'],
        ['T1','Transittering av varer med opprinnelse utenfor EU/EØS.'],
        ['T2','Transittering av varer med opprinnelse i EU/EØS.'],
        ['TIR-carnet','Tolldokument for transport utenfor EU/EØS.'],
        ['ATA-carnet','Tolldokument for varer som skal midlertidig til utlandet.'],
        ['Forpassing','Frakt av ufortollede varer fra grensen til et tollager.'],
        ['Digitoll','Tolletatens digitale løsning for å melde transport og varer før grensen.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Toll-ordene', sp:[
        { q:'Hva kalles personen som melder varene til Tolletaten?', a:['Deklarant','Disponent','Fraktfører','Mottaker'], r:0, f:'Ofte er det en speditør som er deklarant.' },
        { q:'Hva er en transittering?', a:['Overføring av ufortollede varer fra ett tollsted til et annet','Kjøp av varer','En type lastebil','Lasting på ferje'], r:0, f:'Varene fortolles først ved ankomst.' },
        { q:'Hvilket elektronisk system brukes for transittering i Europa?', a:['NCTS','GPS','EDI-post','SIS'], r:0, f:'NCTS sender meldinger mellom tollstedene.' },
        { q:'Når brukes et ATA-carnet?', a:['Når varer skal midlertidig til utlandet, for eksempel en messe','Ved farlig gods','Ved kabotasje','Ved flytting'], r:0, f:'Varene skal tilbake og slipper vanlig fortolling.' },
        { q:'Hva brukes T2 for?', a:['Varer med opprinnelse i EU/EØS','Varer fra Kina','Farlig gods','Persontransport'], r:0, f:'T1 brukes for varer med opprinnelse utenfor EU/EØS.' },
        { q:'Fra hvilken dato ble digital melding om transport og varer obligatorisk i Digitoll?', a:['15. september 2026','1. januar 2020','1. mars 2030','Det er frivillig'], r:0, f:'Fra 1. mars 2027 avvikles også direktekjøringsordningen.' }
      ]},
      { type:'match', id:'t5-m1', nivaa:2, tittel:'Hvilket tolldokument?', instr:'Koble situasjonen med riktig prosedyre.', par:[
        ['Maskin skal vises fram på en messe i Milano og tas med hjem','ATA-carnet'],
        ['Gods kjøres fra Norge til Georgia, langt utenfor EU/EØS','TIR-carnet'],
        ['Tyske varer kjøres gjennom Sverige til Norge','T2'],
        ['Kinesiske varer fra Rotterdam kjøres til Oslo','T1'],
        ['Ufortollede varer kjøres fra Svinesund til et tollager i Oslo','Forpassing']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Ved grensen', sp:[
        { q:'Hva må sjåføren vise ved hver grense under en transittering?', a:['Transitteringsnummeret','Lønnsslippen','Fartsskriverkortet bare','Ingenting'], r:0, f:'Nummeret knytter bilen til den elektroniske meldingen.' },
        { q:'Hvorfor er det fordel å sende Digitoll-opplysningene tidlig?', a:['Tolletaten kan ferdigbehandle og risikovurdere før bilen kommer, og passeringen kan gå automatisk','Det gir lavere toll','Det fjerner fraktbrevet','Det er ingen fordel'], r:0, f:'Jo tidligere, jo større sjanse for rask passering.' },
        { q:'Trenger sjåføren fortsatt transportdokumenter når Digitoll er i bruk?', a:['Ja – kravene til dokumenter er ikke endret','Nei, alt er digitalt','Bare pass','Bare ved fly'], r:0, f:'Tolletaten understreker at dokumentene fortsatt skal være med.' },
        { q:'Ved hvilken leveringsbetingelse må selgeren ordne importdeklarasjonen?', a:['DDP','DAP','FCA','EXW'], r:0, f:'Ved DAP og DPU er det kjøper som fortoller ved import.' },
        { q:'En bil med ufortollede varer skal losse på et tollager. Hva kalles tillatelsen?', a:['Forpassing','Kabotasje','Transitt','Visum'], r:0, f:'Varene frigis når toll og avgifter er betalt.' },
        { q:'Hvorfor er TIR-bilen plombert?', a:['Så tollerne kan se at lasten ikke er åpnet underveis','For å holde varmen','For å spare drivstoff','For å hindre tyveri av dekk'], r:0, f:'Plomberingen gjør at bilen slipper kontroll ved hver grense.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Hva gikk galt?', sp:[
        { q:'Bilen blir stoppet fordi antall kolli i tolldeklarasjonen ikke stemmer med lasten. Hva er sannsynlig årsak?', a:['Feil registrering hos avsender eller speditør før avreise','At sjåføren kjørte for fort','At bilen har feil farge','At Schengen er stengt'], r:0, f:'God kontroll ved lasting forebygger stopp ved grensen.' },
        { q:'Hvorfor er det viktig at transitteringen blir avsluttet ved ankomsttollstedet?', a:['Ellers kan den hovedansvarlige bli krevd for toll og avgifter, og garantien frigis ikke','Det er ikke viktig','Fordi da får sjåføren lønn','Fordi bilen må veies'], r:0, f:'NCTS sikrer rask frigivelse av garantien.' },
        { q:'Hvorfor forsvinner ikke tollkontrollen selv om alt blir digitalt?', a:['Tolletaten skal fortsatt kontrollere risiko, smugling og avgifter – nå mer målrettet','Fordi digitale systemer ikke virker','Fordi EU krever køer','Den forsvinner'], r:0, f:'Digitalisering gir raskere passering for de fleste, og bedre kontroll av de få.' },
        { q:'Hva er sjåførens viktigste bidrag til en rask grensepassering?', a:['Kontrollere at lasten stemmer med papirene, og melde avvik før avreise','Kjøre i rushtiden','Prate med tolleren','Ingenting – alt er kontorets ansvar'], r:0, f:'Sjåføren ser lasten, kontoret ser skjermen.' }
      ]},
      { type:'case', id:'t5-case', nivaa:3, tittel:'Case: Stopp på Svinesund', intro:'Ryfylke Nærfrakt kjører 30 paller byggevarer fra Polen til Stavanger. På Svinesund får sjåføren beskjed om at bilen er tatt ut til kontroll.', steg:[
        { q:'Hva gjør sjåføren først?', valg:[
          { t:'Følger anvisningen, har fraktbrev, faktura og transitteringsnummer klart og kontakter kontoret', ok:true, f:'Rolig, ryddig og samarbeidsvillig.' },
          { t:'Kjører videre fordi han har dårlig tid', ok:false, f:'Det er ulovlig og gir store problemer.' },
          { t:'Ringer kunden og klager på Tolletaten', ok:false, f:'Det løser ikke noe.' }
        ]},
        { q:'Det viser seg at deklarasjonen sier 28 paller. Hva bør skje?', valg:[
          { t:'Kontoret sender rettet deklarasjon, og sjåføren skriver avvik i rapporten', ok:true, f:'Feil må rettes og dokumenteres.' },
          { t:'Sjåføren kaster to paller', ok:false, f:'Varene tilhører kunden.' },
          { t:'Ingen gjør noe', ok:false, f:'Da blir bilen stående.' }
        ]},
        { q:'Hva bør firmaet lære av episoden?', valg:[
          { t:'Bedre kontroll av antall kolli ved lasting og før Digitoll-meldingen sendes', ok:true, f:'Forebygging er billigere enn ventetid.' },
          { t:'At Tolletaten bør slutte å kontrollere', ok:false, f:'Kontroll er en del av systemet.' },
          { t:'At de bør kjøre om natta for å slippe kontroll', ok:false, f:'Kontrollen gjelder døgnet rundt.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Spesielle oppdrag og uhell i utlandet',
    kort: 'Farlig gods, spesialtransport, avfall, turbil – og hva du gjør hvis det skjer en ulykke langt hjemmefra.',
    bok: 'Bransjelære 7.6–7.8 (s. 200–215)',
    mal: ['nevne dokumentene som skal være med ved transport av farlig gods','forklare hvorfor avfall har egne regler over grensene','beskrive hva du gjør ved ulykke eller uhell i utlandet'],
    punkter: [
      'Ved <b>farlig gods</b> (ADR) skal du ha transportdokument, <b>skriftlige instruksjoner</b> (transportuhellskort) i førerhuset, gyldig <b>ADR-kompetansebevis</b> og legitimasjon med bilde. Enkelte kjøretøy, for eksempel tankbiler, må også ha <b>godkjenningsattest</b>.',
      'Ved evakuering tar du med de skriftlige instruksjonene og gir informasjonen om godset til <b>skadestedslederen</b>.',
      '<b>Spesialtransport</b> som er for lang, bred, høy eller tung, krever <b>dispensasjon</b> fra Statens vegvesen. Tillatelsen skal være med i bilen.',
      '<b>Avfall</b> er ikke en vare. Grensekryssende avfall har egne regler, og det er forbudt å eksportere farlig avfall til fattige land uten avtale (<b>Baselkonvensjonen</b>). Farlig avfall skal <b>deklareres</b>.',
      'På internasjonale <b>turbiloppdrag</b> trenger du blant annet fellesskapstillatelse, <b>kjøreskjema</b> (ikke mellom de nordiske landene) og <b>passasjerliste</b>.',
      'Ved ulykke i utlandet: Sikre, varsle (<b>112</b> i hele EU), gi førstehjelp. Fyll ut <b>europeisk skademeldingsskjema</b>, varsle forsikringsselskapet og firmaet, og kontakt <b>ambassaden</b> om du trenger hjelp.',
      'Ha med <b>europeisk helsetrygdekort</b>, pass og telefonnumre til firma og forsikring.'
    ],
    ekstra: KAP4,
    ndla: [N.person, N.igt2, N.avfDekl, N.emne],
    arbeidsbok: 'Oppgavene til 7.6–7.8',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Langt hjemmefra', tekst:['En ulykke er alltid alvorlig. Langt hjemmefra, på et språk du ikke kan, kan den føles enda verre.','De som har forberedt seg – med numre, skjema og en plan – klarer å handle rolig.','Forberedelse er omsorg for deg selv og for andre på vegen.'], sporsmal:['Hvilke telefonnumre ville du trengt hvis noe skjedde i Tyskland?','Hvem i familien bør vite hvor du kjører?'], handling:'Lag en «nødlapp» med numrene du trenger på en tur til Europa.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: spesielle oppdrag', kort:[
        ['ADR','Avtale om transport av farlig gods på veg.'],
        ['Skriftlige instruksjoner','Transportuhellskort som forteller hva du gjør ved uhell.'],
        ['ADR-kompetansebevis','Bevis på at sjåføren har ADR-opplæring.'],
        ['Spesialtransport','Transport som er for stor eller tung for vanlige regler.'],
        ['Dispensasjon','Unntak fra reglene, gitt av Statens vegvesen.'],
        ['Baselkonvensjonen','Internasjonal avtale om grensekryssende farlig avfall.'],
        ['Avfallsdeklarasjon','Skjema som følger farlig avfall.'],
        ['Kjøreskjema','Skjema for internasjonal turbilkjøring utenfor rute.'],
        ['Europeisk skademeldingsskjema','Felles skjema for trafikkskader i Europa.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Dokumenter og nødhjelp', sp:[
        { q:'Hvor skal de skriftlige instruksjonene (transportuhellskortene) ligge?', a:['I førerhuset, lett å finne','I tilhengeren','På kontoret','I lasterommet'], r:0, f:'Du må kunne ta dem med ved evakuering.' },
        { q:'Hvilket nødnummer virker i hele EU?', a:['112','113','911','110 bare'], r:0, f:'112 er felles europeisk nødnummer.' },
        { q:'Hva er avfall i lovens forstand?', a:['Kasserte gjenstander eller stoffer – ikke en vare','Alle varer','Bare matrester','Bare farlig gods'], r:0, f:'Derfor gjelder ikke vegfraktloven og kjøpsloven på samme måte.' },
        { q:'Hvem gir dispensasjon for spesialtransport?', a:['Statens vegvesen','Tolletaten','Politiet','Kommunen'], r:0, f:'Søknaden sendes elektronisk.' },
        { q:'Hvilket skjema fyller du ut sammen med den andre parten etter en trafikkskade i Europa?', a:['Europeisk skademeldingsskjema','CMR-fraktbrev','Kjøreskjema','Tolldeklarasjon'], r:0, f:'Skjemaet er likt i mange land og gjør oppgjøret enklere.' },
        { q:'Hvilket kort gir rett til nødvendig helsehjelp i EU/EØS?', a:['Europeisk helsetrygdekort','Bankkort','Førerkort','ADR-bevis'], r:0, f:'Bestilles på helsenorge.no.' }
      ]},
      { type:'sort', id:'t6-s1', nivaa:2, tittel:'Hvilket oppdrag trenger hva?', instr:'Sorter dokumentene etter oppdraget de hører til.', kat:['Farlig gods','Turbil','Spesialtransport'], items:[
        ['Skriftlige instruksjoner',0,'ADR.'],
        ['ADR-kompetansebevis',0,'ADR.'],
        ['Passasjerliste',1,'Turbil.'],
        ['Kjøreskjema',1,'Turbil utenfor Norden.'],
        ['Dispensasjon fra Statens vegvesen',2,'Spesialtransport.'],
        ['Rutebeskrivelse godkjent for bred last',2,'Spesialtransport.']
      ], f:'Hvert oppdrag har sine egne dokumenter.' },
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Hva gjør du?', sp:[
        { q:'Du kjører ADR-gods og det oppstår lekkasje. Brannvesenet kommer. Hva gjør du med informasjonen om godset?', a:['Gir den til skadestedslederen straks','Beholder den','Kaster den','Sender den til kunden'], r:0, f:'Redningsmannskapene trenger å vite hva de har med å gjøre.' },
        { q:'Du kolliderer lett med en personbil i Nederland. Ingen er skadet. Hva gjør du?', a:['Sikrer stedet, fyller ut europeisk skademelding sammen med den andre, tar bilder og varsler firmaet','Kjører videre','Krangler om skyld','Ringer bare hjem'], r:0, f:'Skademeldingen er grunnlaget for oppgjøret.' },
        { q:'En kunde vil sende gamle mobiltelefoner til et land i Afrika for «gjenbruk». Hva bør dere sjekke?', a:['Om det egentlig er avfall – og om eksporten er lovlig etter avfallsreglene','Ingenting','Bare prisen','Bare været'], r:0, f:'Miljødirektoratet har veiledere for brukte produkter.' },
        { q:'En turbuss skal fra Stavanger til Praha. Hva må sjåføren ha?', a:['Fellesskapstillatelse, kjøreskjema og passasjerliste','Bare førerkort','CMR-fraktbrev','ATP-sertifikat'], r:0, f:'Kjøreskjema trengs ikke på turer mellom de nordiske landene.' },
        { q:'Du trenger hjelp fordi passet er stjålet i Spania. Hvem kontakter du?', a:['Den norske ambassaden eller konsulatet','Tolletaten i Norge','Statens vegvesen','Ingen'], r:0, f:'Utenriksdepartementet har kontaktinformasjon.' },
        { q:'Hvorfor skal farlig avfall deklareres?', a:['Den som tar imot, må vite hva det er for å håndtere det trygt','For å få pant','For å slippe toll','Det skal det ikke'], r:0, f:'Feil håndtering kan skade mennesker og miljø.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder situasjonen', sp:[
        { q:'Hvorfor skal skriftlige instruksjoner ligge i førerhuset og ikke i lasterommet?', a:['Du må kunne nå dem raskt og ta dem med selv om lasten brenner eller lekker','Fordi lasterommet er for lite','Fordi kunden vil det','Det spiller ingen rolle'], r:0, f:'I en nødssituasjon er sekunder viktige.' },
        { q:'Hva er den største risikoen ved ulovlig eksport av EE-avfall til fattige land?', a:['Helse- og miljøskader der avfallet dumpes eller brennes','At det blir for lite avfall i Norge','At bilen blir tung','Ingen risiko'], r:0, f:'Derfor finnes Baselkonvensjonen.' },
        { q:'Hvorfor bør en sjåfør ha en skriftlig «nødlapp» i stedet for bare numre på mobilen?', a:['Mobilen kan bli ødelagt, tom for strøm eller stjålet','Fordi papir er tøft','Fordi mobiler er forbudt','Det trengs ikke'], r:0, f:'Planlegg for at noe går galt.' },
        { q:'En kunde spør om dere kan kjøre et 4 meter bredt element «på vanlig måte for å spare tid». Hva er det profesjonelle svaret?', a:['Nei – det krever dispensasjon, og uten den er transporten ulovlig og farlig','Ja, om natta','Ja, hvis vi kjører fort','Ja, med ekstra speil'], r:0, f:'Spesialtransport må planlegges og godkjennes.' }
      ]},
      { type:'reflect', id:'t6-r1', nivaa:3, tittel:'Min sjekkliste for Europa-tur', q:'Lag en sjekkliste for dokumenter og nødinformasjon til en sjåfør som skal kjøre gods fra Stavanger til Milano. Del den i kjøretøydokumenter, førerdokumenter, fraktdokumenter, tolldokumenter og nødinformasjon.', punkter:[
        'Kjøretøydokumenter (vognkort, kopi av fellesskapstillatelse …)',
        'Førerdokumenter (pass, førerkort, sjåførkort …)',
        'Fraktdokumenter (CMR-fraktbrev …)',
        'Tolldokumenter (transitteringsnummer …)',
        'Nødinformasjon (112, firma, forsikring, ambassade, helsetrygdekort)'
      ]}
    ]
  }
  ]
});
})();
