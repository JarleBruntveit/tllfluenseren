/* =====================================================================
   KAPITTELDATA – Bransjelære kap 4 Helse-, miljø-, sikkerhets- og kvalitetsarbeid
   Alle tekster, oppgaver og case er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk),
   NDLA-ressursene om internkontroll og kvalitetskrav i Bransjelære (lenket til, ikke kopiert),
   internkontrollforskriften, arbeidsmiljøloven og forskrift om utførelse av arbeid.
   Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift).
   Tverrfaglig kobling: TLL kap 7 (arbeidsutstyr), TLL kap 9 (truck), BL kap 10 (arbeidsliv), Norsk (avviksmelding).
   Presiseringer i forhold til læreboka:
   - Det som avgjør kravet til truckopplæring, er om trucken har permanent førerplass (forskrift om utførelse av arbeid
     § 10-3). T1 i sertifiseringsordningen er lavtløftende palletruck med permanent førerplattform og krever sertifisert
     opplæring. Truck uten permanent førerplass (gående fører eller nedfellbar ståplattform) krever dokumentert opplæring.
     Alle skal i tillegg ha utstyrsspesifikk opplæring (§ 10-4). Kilde: Arbeidstilsynets oversikt over utstyr som krever
     sertifisert opplæring og Arbeidstilsynets kommentar til § 10-3.
   - Boka sier at kravene står i «åtte lover». Vi nevner de viktigste lovene for transport og logistikk uten å låse oss til et antall.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---ressurssamling/';
const N = {
  emne:      ['Kvalitetskrav (Bransjelære)', 'https://ndla.no/subject:1:67a5a464-ee5b-4b21-b383-fb744460dce4/topic:1:aed763f6-191a-4812-b29b-eb89b5a2119e/topic:8100cd42-3044-4cf4-b54f-76dc7e9b7115/', 'Emne'],
  ikf:       ['Internkontrollforskriften', NDLA_R + 'internkontrollforskriften/4a81e69a6f', 'Fagstoff'],
  ik:        ['Internkontroll (oppgave)', NDLA_R + 'internkontroll/5bf2ea5df7', 'Oppgave'],
  adr:       ['Grensen mellom internkontroll og ADR-regelverket', NDLA_R + 'grensen-mellom-internkontroll-og-adr-regelverket/76086e154e', 'Fagstoff'],
  sikkerhet: ['Oppfølging av sikkerhetskrav', NDLA_R + 'oppfolging-av-sikkerhetskrav/740292e173', 'Fagstoff'],
  aml:       ['Arbeidsmiljøloven', 'https://ndla.no/subject:1:67a5a464-ee5b-4b21-b383-fb744460dce4/topic:15b686de-aa91-4665-a93c-5e546f3e703f/resource:d35c11f4-6394-4dfd-8188-7b4efd311061', 'Fagstoff'],
  atIK:      ['Arbeidstilsynet: Systematisk HMS-arbeid', 'https://www.arbeidstilsynet.no/hms/', 'Kilde']
};

/* ---------- Koblinger til andre sider ---------- */
const TLL7 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med TLL.</b> Hvordan du kontrollerer og vedlikeholder arbeidsutstyr, lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap7/">TLL kapittel 7 Arbeidsutstyr →</a>. Truckreglene finner du i <a href="/transport-logistikk-lofteoperasjoner/kap9/">TLL kapittel 9 Truck →</a></div>`;
const NOR = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med norsk.</b> Hvordan du skriver en kort og saklig avviksmelding, øver du på i <a href="/fellesfag/norsk/kommunikasjon/">Norsk: Kommunikasjon i yrket →</a></div>`;
const BL10 = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Mer om arbeidslivet:</b> Verneombud, tillitsvalgte og plikter og rettigheter på jobben lærer du i <a href="/bransjelaere/kap10/">Bransjelære kapittel 10 →</a></div>`;
const TRUCK = `<div class="panel" style="border-left:5px solid #f2b84b"><b>Øv på truck:</b> Teori, praksis og truckprøve finner du i <a href="/truck/">Truck-seksjonen →</a></div>`;

const T1PANEL = `<div class="panel" style="border-left:5px solid #c0392b"><h3 style="margin-top:0">T1: sertifisert eller dokumentert opplæring?</h3>
<p>Mange blander dette. Forskriften bruker ikke klassenavnene. Den spør om én ting: <b>Har trucken permanent førerplass?</b></p>
<ul>
<li><b>Ja – fast sete eller fast ståplattform:</b> Sertifisert sikkerhetsopplæring og kompetansebevis (forskrift om utførelse av arbeid § 10-3). Det gjelder klassene T1–T5. <b>T1 er lavtløftende palletruck med permanent førerplattform.</b></li>
<li><b>Nei – du går bak trucken, eller den har bare en nedfellbar ståplattform:</b> Dokumentert sikkerhetsopplæring etter arbeidsgiverens risikovurdering (§§ 10-1 og 10-2). Arbeidsgiveren eller en annen kompetent person kan gi den. En nedfellbar plattform regnes ikke som permanent førerplass.</li>
<li><b>Alltid:</b> Utstyrsspesifikk opplæring på den trucken du skal bruke (§ 10-4).</li>
</ul>
<p class="small muted">Hvorfor forvirringen? Noen kurs selges som «T1 dokumentert» for trucker uten fast førerplass, og eldre kilder sier at «T1 bare krever dokumentert opplæring». Se på trucken – ikke bare på klassenavnet.</p></div>`;
/* ---------- Forklaringstegninger – egne SVG-er ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const boks = (x, y, w, h, fill, stroke, tekst, fs = 12, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;
const TRINN = ['1 Politikk og mål','2 Ansvar','3 Lovkrav','4 Risikovurdering','5 Skriftlige rutiner','6 Opplæring','7 Internkontroll','8 Rette avvik'];
const pos = [[30,20],[175,20],[320,20],[465,20],[465,150],[320,150],[175,150],[30,150]];
const risikoFarge = (s, k) => { const v = s * k; return v >= 6 ? [F.rodL, F.rod] : v >= 3 ? [F.gulL, F.gul] : [F.blaL, F.bla]; };
const FIGUR = {
  t1: { tekst: 'Den systematiske arbeidsmetoden har åtte trinn. Når du kommer til trinn 8, starter du på nytt – slik blir HMS-arbeidet stadig bedre. Samme metode brukes for kvalitet.',
    svg: `<svg viewBox="0 0 600 230" ${S} role="img" aria-label="Åtte trinn i en sirkel: politikk og mål, ansvar, lovkrav, risikovurdering, skriftlige rutiner, opplæring, internkontroll, avvik og forbedring"><rect width="600" height="230" fill="#fff"/>
      <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${F.ink}"/></marker></defs>
      ${TRINN.map((t, i) => boks(pos[i][0], pos[i][1], 125, 50, i < 4 ? F.blaL : i < 6 ? F.gulL : F.gronnL, i < 4 ? F.bla : i < 6 ? F.gul : F.gronn, t)).join('')}
      <g stroke="${F.ink}" stroke-width="2" fill="none"><path d="M155 45h16" marker-end="url(#ah)"/><path d="M300 45h16" marker-end="url(#ah)"/><path d="M445 45h16" marker-end="url(#ah)"/><path d="M527 70v76" marker-end="url(#ah)"/><path d="M465 175h-16" marker-end="url(#ah)"/><path d="M320 175h-16" marker-end="url(#ah)"/><path d="M175 175h-16" marker-end="url(#ah)"/><path d="M92 150V74" marker-end="url(#ah)"/></g>
      <text x="300" y="115" text-anchor="middle" font-size="14" font-weight="800" fill="${F.gra}">Kontinuerlig forbedring</text></svg>` },
  t3: { tekst: 'Risiko = sannsynlighet × konsekvens. Rødt felt: høy risiko – her trengs skriftlige rutiner og tiltak. Gult: middels. Blått: lav.',
    svg: `<svg viewBox="0 0 600 250" ${S} role="img" aria-label="Risikomatrise med tre nivåer for sannsynlighet og tre for konsekvens"><rect width="600" height="250" fill="#fff"/>
      ${[3,2,1].map((s, r) => [1,2,3].map((k, c) => { const [fl, st] = risikoFarge(s, k); return `<rect x="${170 + c * 120}" y="${20 + r * 60}" width="116" height="56" fill="${fl}" stroke="${st}" stroke-width="2"/><text x="${228 + c * 120}" y="${53 + r * 60}" text-anchor="middle" font-size="16" font-weight="800" fill="${F.ink}">${s * k}</text>`; }).join('')).join('')}
      <g font-size="12" fill="${F.ink}" text-anchor="end"><text x="160" y="53">Høy</text><text x="160" y="113">Middels</text><text x="160" y="173">Liten</text></g>
      <g font-size="12" fill="${F.ink}" text-anchor="middle"><text x="228" y="218">Lite alvorlig</text><text x="348" y="218">Alvorlig</text><text x="468" y="218">Svært alvorlig</text></g>
      <text x="40" y="113" font-size="13" font-weight="700" fill="${F.gra}" transform="rotate(-90 40 113)" text-anchor="middle">Sannsynlighet</text>
      <text x="348" y="242" text-anchor="middle" font-size="13" font-weight="700" fill="${F.gra}">Konsekvens</text></svg>` }
};

TLL.registrer({
  id: 'bl-kap4',
  fag: 'Bransjelære',
  nr: 4,
  tittel: 'Helse-, miljø-, sikkerhets- og kvalitetsarbeid',
  kortTittel: 'HMS og kvalitet',
  oppsett: 'fokus',
  ingress: 'Hvordan en transportbedrift jobber systematisk for at ingen skal bli skadet, og for at kundene får det de har betalt for. Du lærer internkontroll, risikovurdering, prosedyrer, vernerunder og avvik, kvalitetsmål – og hvilket utstyr som krever sertifisert opplæring.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'planlegge og utføre arbeid i samsvar med gjeldende regelverk for helse, miljø og sikkerhet, sertifiseringsbestemmelser og næringens krav til kvalitet' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». */
  fastePoster: {
    spill: '/spill/kjapt/?k=bl-kap4',
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:4',
    ovelsesbank: false
  },
  exitTicket: [
    'Hva er internkontroll, og hvorfor må alle bedrifter ha det?',
    'Nevn tre ting du skriver i en avviksmelding.',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    laerebok: 'Bransjelære, kapittel 4 (s. 97–121)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 4',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Kvalitetskrav» i Bransjelære på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Internkontroll og systematisk HMS-arbeid',
    figur: FIGUR.t1,
    kort: 'Hvorfor bedrifter må ha et internkontrollsystem, hvilke lover det handler om, og de åtte trinnene i den systematiske arbeidsmetoden.',
    bok: 'Bransjelære 4.1–4.2 (s. 98–103)',
    mal: ['forklare hva internkontroll (systematisk HMS-arbeid) er','nevne de viktigste lovene som stiller krav til HMS i en transportbedrift','beskrive de åtte trinnene i den systematiske arbeidsmetoden'],
    punkter: [
      '<b>HMS</b> står for helse, miljø og sikkerhet. Målet er at ingen skal bli syke eller skadet av jobben, og at virksomheten ikke skader miljøet.',
      '<b>Internkontroll</b> (egenkontroll) er bedriftens eget system for å følge HMS-reglene i hverdagen – og kunne <b>dokumentere</b> det. Kravet står i <b>internkontrollforskriften</b> (HMS-forskriften).',
      'Myndighetene kontrollerer ikke alt selv. De krever at bedriften har et system og bruker det, og de fører tilsyn med at det fungerer.',
      'Viktige lover: <b>arbeidsmiljøloven</b>, <b>forurensningsloven</b>, <b>produktkontrolloven</b>, <b>brann- og eksplosjonsvernloven</b> og loven om <b>elektriske anlegg</b>.',
      'Åtte trinn: 1 politikk og mål – 2 ansvar – 3 kartlegge lovkrav – 4 risikovurdering – 5 skriftlige rutiner – 6 opplæring – 7 internkontroll (vernerunder) – 8 rette avvik og forbedre.',
      'Den samme arbeidsmetoden brukes også for <b>kvalitet</b>. Derfor snakker mange om et felles <b>HMS- og kvalitetssystem</b>.'
    ],
    ekstra: BL10,
    ndla: [N.ikf, N.ik, N.aml, N.atIK],
    arbeidsbok: 'Oppgavene til 4.1 og 4.2',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Alle skal hjem fra jobb', tekst:['HMS handler ikke om permer i en hylle. Det handler om at alle skal komme hjem fra jobb like friske som de dro.','Systemet hjelper bare hvis folk bruker det – og sier fra.','Du er en del av HMS-arbeidet fra første dag.'], sporsmal:['Hva er den farligste situasjonen du har sett på en arbeidsplass eller i verkstedet?','Hvem sa fra om den?'], handling:'Finn ut hvor HMS-perma eller HMS-systemet ligger på skolen eller i praksisbedriften.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: HMS', kort:[
        ['HMS','Helse, miljø og sikkerhet.'],
        ['Internkontroll','Bedriftens eget system for å følge og dokumentere HMS-reglene.'],
        ['Internkontrollforskriften','Forskriften som krever systematisk HMS-arbeid. Kalles også HMS-forskriften.'],
        ['Arbeidsmiljøloven','Loven om arbeidsmiljø, arbeidstid og stillingsvern.'],
        ['Tilsyn','Kontroll fra myndighetene, for eksempel Arbeidstilsynet.'],
        ['Dokumentere','Kunne vise skriftlig at noe er gjort.'],
        ['Kontinuerlig forbedring','Å bli litt bedre hele tiden ved å lære av feil.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Hva er HMS?', sp:[
        { q:'Hva står HMS for?', a:['Helse, miljø og sikkerhet','Hjelp, mat og sikring','Hurtig, moderne og sikker','Helse, mosjon og søvn'], r:0, f:'HMS = helse, miljø og sikkerhet.' },
        { q:'Hva er internkontroll?', a:['Bedriftens eget system for å følge og dokumentere HMS-reglene','Politiets kontroll av bedriften','En type regnskap','Kontroll av sjåførens førerkort'], r:0, f:'Det kalles også egenkontroll.' },
        { q:'Hvilken forskrift krever systematisk HMS-arbeid?', a:['Internkontrollforskriften','Trafikkreglene','Kjøre- og hviletidsforskriften','Tollforskriften'], r:0, f:'Den kalles også HMS-forskriften.' },
        { q:'Hva er første trinn i den systematiske arbeidsmetoden?', a:['Lage HMS-politikk og HMS-mål','Rette avvik','Gå vernerunde','Gi opplæring'], r:0, f:'Først må bedriften bestemme hva den vil oppnå.' },
        { q:'Hva er siste trinn?', a:['Rette avvik og forbedre','Lage mål','Fordele ansvar','Kartlegge lovkrav'], r:0, f:'Etterpå starter sirkelen på nytt.' },
        { q:'Hvilken lov handler mest om arbeidsmiljøet?', a:['Arbeidsmiljøloven','Vegtrafikkloven','Tolloven','Kjøpsloven'], r:0, f:'Den sikrer vern mot fysiske og psykiske skader.' }
      ]},
      { type:'order', id:'t1-o1', nivaa:2, tittel:'De åtte trinnene', instr:'Sett trinnene i riktig rekkefølge.', steg:[
        'Lage HMS-politikk og HMS-mål','Fordele ansvar','Kartlegge lovkrav','Gjøre risikovurderinger','Lage skriftlige rutiner','Gi opplæring','Kontrollere (vernerunder)','Rette avvik og forbedre'
      ], f:'Mål – ansvar – krav – risiko – rutiner – opplæring – kontroll – forbedring.' },
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Internkontroll i praksis', sp:[
        { q:'Arbeidstilsynet kommer på besøk til Ryfylke Nærfrakt. Hva vil de typisk se?', a:['At bedriften har et HMS-system og bruker det, for eksempel risikovurderinger og avviksrapporter','Bare at bilene er rene','Regnskapet','Sjåførenes karakterer'], r:0, f:'Tilsynet kontrollerer at systemet finnes og fungerer.' },
        { q:'Hvorfor er det ikke nok å ha en HMS-perm i hylla?', a:['Systemet må brukes i praksis og følges opp','Fordi permer er dyre','Fordi Arbeidstilsynet ikke liker permer','Det er nok'], r:0, f:'Dokumentasjon uten handling hjelper ingen.' },
        { q:'Hvilken lov er mest aktuell når bedriften har spillolje på verkstedet?', a:['Forurensningsloven','Tolloven','Vegfraktloven','Kjøpsloven'], r:0, f:'Spillolje er farlig avfall som kan forurense.' },
        { q:'Hvilken lov er mest aktuell når bedriften kjøper inn kjemikalier?', a:['Produktkontrolloven','Vegtrafikkloven','Tolloven','Arbeidstidsloven'], r:0, f:'Den krever at virksomheten skaffer kunnskap om produktet.' },
        { q:'Hvorfor kalles metoden en sirkel?', a:['Etter siste trinn starter du på nytt og forbedrer systemet','Fordi den er rund på papiret','Fordi den aldri er nødvendig','Fordi den bare gjelder én gang'], r:0, f:'Kontinuerlig forbedring.' },
        { q:'Hva er fordelen med at samme metode brukes for HMS og kvalitet?', a:['Bedriften kan ha ett felles system som er enklere å følge','Ingen fordel','Det gir mindre arbeid for kundene','Det fjerner lovkravene'], r:0, f:'Mange bedrifter har et felles HMS- og kvalitetssystem.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder systemet', sp:[
        { q:'Hvorfor valgte myndighetene internkontroll i stedet for at tilsynet kontrollerer alt selv?', a:['Bedriften kjenner egen risiko best og har ansvaret hver dag – tilsynet kan ikke være der hele tiden','Fordi tilsynet er lat','Fordi det er billigere for bedriften','Fordi lovene er avskaffet'], r:0, f:'Ansvaret ligger hos den som driver virksomheten.' },
        { q:'Hva er tegn på at et HMS-system fungerer dårlig?', a:['Ingen avvik meldes, men det skjer stadig nesten-ulykker','Mange avvik meldes og rettes','Ansatte kjenner rutinene','Vernerunder gjennomføres'], r:0, f:'Mange meldte avvik kan være et tegn på god meldekultur.' },
        { q:'Hvorfor er det viktig at ansatte er med i HMS-arbeidet?', a:['De kjenner farene i det daglige arbeidet og må følge rutinene','Fordi lederen ikke har tid','Det er ikke viktig','Fordi de skal lage loven'], r:0, f:'Arbeidsmiljøloven krever medvirkning.' },
        { q:'Hva skjer hvis bedriften hopper over risikovurderingen?', a:['Den vet ikke hvor det trengs rutiner og tiltak, og kan overse alvorlige farer','Ingenting','Den sparer tid uten ulemper','Den får automatisk ISO-sertifikat'], r:0, f:'Risikovurderingen styrer resten av arbeidet.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'HMS i verkstedet', q:'Tenk på verkstedet eller lageret på skolen. Beskriv kort hvordan de åtte trinnene kunne sett ut der.', punkter:[
        'Et mål for HMS',
        'Hvem har ansvaret?',
        'Én risiko og én rutine',
        'Hvordan kontrolleres det?',
        'Hva gjør dere når noe er feil?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'HMS-mål, ansvar og lovkrav',
    kort: 'Hvordan bedriften formulerer HMS-politikk og mål, fordeler ansvaret mellom ledere og ansatte, og kartlegger lovkravene.',
    bok: 'Bransjelære 4.2, trinn 1–3 (s. 100–103)',
    mal: ['forklare forskjellen på HMS-politikk og HMS-mål','beskrive hvordan HMS-ansvaret er fordelt i en bedrift','forklare hvorfor bedriften må kartlegge lovkravene'],
    punkter: [
      '<b>HMS-politikken</b> sier hva bedriften vil (de store linjene). <b>HMS-målene</b> sier konkret hva som skal oppnås, for eksempel «alle ansatte skal ha nødvendig opplæring».',
      '<b>Daglig leder</b> har det øverste ansvaret for HMS. Ansvaret må fordeles og stå i <b>stillingsinstruksene</b>.',
      'Ved <b>linjeansvar</b> har hver avdelingsleder ansvar for HMS i sin avdeling. Ved <b>stabsfunksjon</b> må HMS-lederen gå via daglig leder for å få gjennomført tiltak.',
      'Alle <b>arbeidstakere</b> har plikt til å følge rutinene, bruke verneutstyr og si fra om farer og avvik.',
      'Bedrifter med minst ti ansatte skal normalt ha <b>verneombud</b>. Verneombudet passer på arbeidsmiljøet og kan stanse farlig arbeid.',
      'Trinn 3: Bedriften må finne ut <b>hvilke lover og forskrifter</b> som gjelder for akkurat den – en transportbedrift har andre krav enn et sykehus.'
    ],
    ekstra: BL10,
    ndla: [N.aml, N.ikf, N.atIK],
    arbeidsbok: 'Oppgavene til trinn 1–3',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Ansvar er ikke bare for sjefen', tekst:['Lederen har det øverste ansvaret. Men det er du som ser at gaffelen på trucken er sprukket.','Å si fra er å ta ansvar – også når det er ubehagelig.','Et godt arbeidsmiljø lages av alle.'], sporsmal:['Hva gjør det vanskelig å si fra på en arbeidsplass?','Hvordan kan en leder gjøre det lettere?'], handling:'Finn ut hvem som er verneombud på skolen eller i praksisbedriften.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: ansvar', kort:[
        ['HMS-politikk','Overordnede retningslinjer for hva bedriften vil med HMS.'],
        ['HMS-mål','Konkrete mål som viser hvordan politikken skal følges opp.'],
        ['Stillingsinstruks','Beskrivelse av ansvar og oppgaver i en stilling.'],
        ['Linjeansvar','Hver leder har ansvar for HMS i sitt område.'],
        ['Stabsfunksjon','En rådgiver ved siden av ledelsen, uten egen instruksjonsmyndighet.'],
        ['Verneombud','Ansattes representant for arbeidsmiljøet.'],
        ['Medvirkning','At de ansatte er med i HMS-arbeidet.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Ansvar og mål', sp:[
        { q:'Hvem har det øverste ansvaret for HMS i en bedrift?', a:['Daglig leder','Verneombudet','Den nyeste ansatte','Kundene'], r:0, f:'Ansvaret kan fordeles, men det øverste ligger hos daglig leder.' },
        { q:'Hva er forskjellen på HMS-politikk og HMS-mål?', a:['Politikken er de store linjene, målene er konkrete','De er det samme','Målene er hemmelige','Politikken gjelder bare miljø'], r:0, f:'Målene viser hvordan politikken skal følges opp.' },
        { q:'Hvor bør HMS-ansvaret til en leder stå?', a:['I stillingsinstruksen','I fraktbrevet','På lønnsslippen','Ingen steder'], r:0, f:'Da er det tydelig hvem som har ansvar for hva.' },
        { q:'Hva gjør et verneombud?', a:['Passer på arbeidsmiljøet på vegne av de ansatte','Lager budsjettet','Kjører truck','Selger tjenester'], r:0, f:'Verneombudet kan stanse arbeid ved umiddelbar fare.' },
        { q:'Hvilken plikt har arbeidstakeren?', a:['Følge rutinene, bruke verneutstyr og si fra om farer','Ingen plikter','Bare å møte opp','Å lage lovene'], r:0, f:'Medvirkningsplikt står i arbeidsmiljøloven.' },
        { q:'Hva gjør bedriften i trinn 3?', a:['Kartlegger hvilke lover og forskrifter den må følge','Kjøper verneutstyr','Går vernerunde','Ansetter folk'], r:0, f:'Ulike bedrifter har ulike krav.' }
      ]},
      { type:'sort', id:'t2-s1', nivaa:2, tittel:'Politikk eller mål?', instr:'Er setningen en HMS-politikk eller et konkret HMS-mål?', kat:['HMS-politikk','HMS-mål'], items:[
        ['Vi skal trygge liv, helse og miljø i alt vi gjør',0,'Overordnet.'],
        ['Alle sjåfører skal ha gjennomført lastsikringskurs innen 1. mars',1,'Konkret og målbart.'],
        ['Vi vil drive systematisk HMS-arbeid',0,'Overordnet.'],
        ['Vernerunde skal gjennomføres hver tredje måned',1,'Konkret.'],
        ['Farlige stoffer skal byttes ut med mindre farlige der det er mulig',1,'Et tiltak som kan følges opp.'],
        ['Bedriften skal være et trygt sted å jobbe',0,'Overordnet.']
      ], f:'Et mål bør være så konkret at du kan sjekke om det er nådd.' },
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Hvem har ansvaret?', sp:[
        { q:'Terminalen hos Ryfylke Nærfrakt har dårlig belysning. Hvem har ansvar for at det blir fikset?', a:['Lederen med linjeansvar for terminalen – etter at de ansatte har sagt fra','Kundene','Sjåførene alene','Ingen'], r:0, f:'De ansatte melder, lederen sørger for tiltak.' },
        { q:'Hva er ulempen med at HMS-lederen bare er en stabsfunksjon?', a:['HMS-lederen må gå via daglig leder for å få gjennomført tiltak','Det er ingen ulempe','HMS-lederen bestemmer alt','Verneombudet forsvinner'], r:0, f:'Det kan gjøre veien til handling lang.' },
        { q:'Verneombudet ser at en kollega kjører truck med defekte bremser. Hva kan verneombudet gjøre?', a:['Stanse arbeidet til faren er borte','Ingenting','Gi bot','Si opp kollegaen'], r:0, f:'Verneombudet kan stanse farlig arbeid.' },
        { q:'Hvorfor må en transportbedrift kartlegge sine egne lovkrav?', a:['Den må vite hvilke regler som gjelder akkurat for den, for eksempel om farlig gods','Fordi alle bedrifter har like krav','For å slippe tilsyn','Det må den ikke'], r:0, f:'En bedrift med ADR-gods har flere krav enn en uten.' },
        { q:'Hvilket HMS-mål er best formulert?', a:['Alle ansatte skal ha gjennomført brannøvelse innen utgangen av mai','Vi skal være flinke med brann','Brann er dumt','Vi skal tenke på HMS'], r:0, f:'Konkret, med tidspunkt, og mulig å kontrollere.' },
        { q:'En ny sjåfør vet ikke hvem han skal melde avvik til. Hva mangler?', a:['Tydelig ansvarsfordeling og opplæring','Flere lastebiler','Et nytt logo','Ingenting'], r:0, f:'Ansvar må være kjent for alle.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder ansvaret', sp:[
        { q:'Hvorfor er det best at HMS-ansvaret ligger i linjen?', a:['Lederen som styrer arbeidet, kan også sette i gang tiltak raskt','Fordi da slipper daglig leder ansvar','Fordi stabsfunksjoner er ulovlige','Det er ikke bedre'], r:0, f:'Den som bestemmer over arbeidet, har også ansvar for at det er trygt.' },
        { q:'En leder sier: «HMS er verneombudets jobb.» Hva er feil?', a:['Arbeidsgiveren har ansvaret – verneombudet er de ansattes representant','Ingenting','Verneombudet har alt ansvar','HMS er ingen sin jobb'], r:0, f:'Ansvaret kan ikke skyves over på verneombudet.' },
        { q:'Hvorfor bør HMS-mål kunne måles?', a:['Ellers kan ingen vite om målet er nådd eller om tiltakene virker','Fordi tall er pene','Fordi loven sier at mål skal være hemmelige','Det trengs ikke'], r:0, f:'Det som måles, blir fulgt opp.' },
        { q:'Hvordan kan en liten bedrift med tre ansatte ordne HMS-ansvaret?', a:['Daglig leder har ansvaret, og alle tre er med på risikovurdering og rutiner','Den trenger ikke HMS','Den må ansette en HMS-leder','Den må ha arbeidsmiljøutvalg'], r:0, f:'Kravene tilpasses størrelse og risiko.' }
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Ingen tar ansvar', intro:'På terminalen til Ryfylke Nærfrakt har en rampe vært glatt i flere uker. Alle har sett det. Sjåførene tror lagerlederen har ansvaret, lagerlederen tror vaktmesteren tar det, og vaktmesteren vet ikke om det.', steg:[
        { q:'Hva er hovedproblemet?', valg:[
          { t:'Ansvaret er uklart, og ingen har meldt avviket', ok:true, f:'Uklart ansvar gjør at farer blir stående.' },
          { t:'At det er vinter', ok:false, f:'Været kan ikke ta ansvar.' },
          { t:'At vaktmesteren er lat', ok:false, f:'Han visste ikke om det.' }
        ]},
        { q:'Hva bør en ansatt gjøre nå?', valg:[
          { t:'Sikre stedet midlertidig og skrive en avviksmelding til nærmeste leder', ok:true, f:'Si fra skriftlig, så det blir fulgt opp.' },
          { t:'Vente til noen faller', ok:false, f:'Da er det for sent.' },
          { t:'Klage til kundene', ok:false, f:'Det er et internt ansvar.' }
        ]},
        { q:'Hva bør ledelsen endre?', valg:[
          { t:'Gjøre det tydelig hvem som har ansvar for uteområdet, og ta det med i vernerunden', ok:true, f:'Ansvar og kontroll må være på plass.' },
          { t:'Forby å bruke rampen for alltid', ok:false, f:'Det løser ikke det grunnleggende problemet.' },
          { t:'Ingenting', ok:false, f:'Da skjer det igjen.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Risikovurdering og skriftlige rutiner',
    figur: FIGUR.t3,
    kort: 'Hvordan du vurderer risiko, når det trengs skriftlige rutiner, og hva en god prosedyre inneholder.',
    bok: 'Bransjelære 4.2, trinn 4–5 (s. 103–108)',
    mal: ['vurdere risiko ut fra sannsynlighet og konsekvens','forklare når det trengs skriftlige rutiner','lage en enkel prosedyre som svarer på hva, hvem, hvor, hvorfor, hvordan og når'],
    punkter: [
      '<b>Risiko = sannsynlighet × konsekvens</b>. Høy sannsynlighet og alvorlig konsekvens gir høy risiko.',
      'Bedriften skal lage <b>skriftlige rutiner</b> der risikoen er høy – og vurdere det der den er middels. Eksempel: bruk av truck og løfteutstyr.',
      'Tiltak kan <b>redusere sannsynligheten</b> (opplæring, vedlikehold, rydding) eller <b>redusere konsekvensen</b> (verneutstyr, skjerming, beredskap).',
      'En god <b>prosedyre</b> svarer på <b>hva</b>, <b>hvem</b>, <b>hvor</b>, <b>hvorfor</b>, <b>hvordan</b> og <b>når</b> – og viser til <b>hjemmelen</b> (loven eller forskriften den bygger på).',
      'Ved kjemikalier skal leverandøren gi et <b>sikkerhetsdatablad</b>. Det forteller om farer, verneutstyr, førstehjelp og håndtering.',
      'Farlige stoffer bør <b>erstattes</b> med mindre farlige der det er mulig (substitusjon).'
    ],
    ekstra: TLL7,
    ndla: [N.ikf, N.sikkerhet, N.atIK],
    arbeidsbok: 'Oppgavene til trinn 4 og 5',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Stopp – tenk – gjør', tekst:['De fleste ulykker skjer i helt vanlige jobber som vi har gjort mange ganger.','En rask risikovurdering i hodet før du starter, kan redde liv.','Erfarne fagfolk tar seg tid til å tenke først.'], sporsmal:['Hva kan gå galt når du laster en pall med truck?','Hva gjør du for å hindre det?'], handling:'Gjør en «stopp – tenk – gjør» før neste praktiske oppgave i verkstedet.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: risiko', kort:[
        ['Risiko','Sannsynlighet ganger konsekvens.'],
        ['Sannsynlighet','Hvor ofte noe kan skje.'],
        ['Konsekvens','Hvor alvorlig det blir hvis det skjer.'],
        ['Risikovurdering','Kartlegging av hva som kan gå galt, og hvor alvorlig det er.'],
        ['Prosedyre','Skriftlig rutine for hvordan en jobb skal gjøres.'],
        ['Hjemmel','Loven eller forskriften en rutine bygger på.'],
        ['Sikkerhetsdatablad','Informasjon fra leverandøren om farene ved et kjemikalie.'],
        ['Substitusjon','Å bytte ut et farlig stoff med et mindre farlig.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Risiko', sp:[
        { q:'Hvordan regner vi risiko?', a:['Sannsynlighet × konsekvens','Konsekvens − sannsynlighet','Antall ansatte × timer','Pris × kvalitet'], r:0, f:'Begge deler betyr noe.' },
        { q:'Hvor skal bedriften alltid ha skriftlige rutiner?', a:['Der risikoen er høy','Bare på kontoret','Ingen steder','Bare der det er hyggelig'], r:0, f:'Høy risiko krever rutiner og tiltak.' },
        { q:'Hva er et sikkerhetsdatablad?', a:['Informasjon fra leverandøren om farene ved et kjemikalie','Et fraktbrev','En lønnsslipp','Et kart'], r:0, f:'Det skal finnes for farlige kjemikalier.' },
        { q:'Hva er substitusjon?', a:['Å bytte ut et farlig stoff med et mindre farlig','Å kaste kjemikalier','Å kjøpe mer','Å skrive en rapport'], r:0, f:'Det beste tiltaket er ofte å fjerne faren.' },
        { q:'Hvilket spørsmål skal en prosedyre svare på?', a:['Hvordan jobben skal gjøres','Hva kantina serverer','Hvem som vant fotballkampen','Prisen på diesel'], r:0, f:'Hva, hvem, hvor, hvorfor, hvordan og når.' },
        { q:'Hva er hjemmelen for en prosedyre?', a:['Loven eller forskriften den bygger på','Den som skrev den','Datoen','Sidetallet'], r:0, f:'Eksempel: forskrift om utførelse av arbeid.' }
      ]},
      { type:'sort', id:'t3-s1', nivaa:2, tittel:'Hva reduserer tiltaket?', instr:'Sorter tiltakene etter hva de først og fremst reduserer.', kat:['Sannsynligheten','Konsekvensen'], items:[
        ['Opplæring i sikker truckkjøring',0,'Færre feil.'],
        ['Vernesko med stålhette',1,'Mindre skade hvis noe faller.'],
        ['Rydde gangveiene på lageret',0,'Færre snubleulykker.'],
        ['Brannslukker ved ladestasjonen',1,'Mindre skade ved brann.'],
        ['Daglig kontroll av trucken',0,'Feil oppdages før de gir ulykker.'],
        ['Øyedusj ved batteriladingen',1,'Mindre skade ved syresprut.'],
        ['Bytte til et mindre farlig vaskemiddel',0,'Mindre fare i utgangspunktet.']
      ], f:'Gode HMS-planer har tiltak på begge sider.' },
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Vurder risikoen', sp:[
        { q:'Truckene på terminalen kjører tett på der folk går. Ulykker kan skje ofte og bli alvorlige. Hva er risikoen?', a:['Høy','Lav','Ingen','Middels fordi trucken er gul'], r:0, f:'Høy sannsynlighet og alvorlig konsekvens.' },
        { q:'En kontorstol er litt ustabil. Det kan skje av og til, og gi et lite blåmerke. Hva er risikoen?', a:['Lav','Høy','Svært høy','Det er ikke risiko'], r:0, f:'Liten sannsynlighet og lite alvorlig konsekvens.' },
        { q:'Hva er det beste tiltaket mot påkjørsler på terminalen?', a:['Skille gangveier og kjøreveier fysisk og merke dem','Be folk se seg for','Kjøpe nye trucker','Fjerne alle skilt'], r:0, f:'Tekniske tiltak er ofte bedre enn bare beskjeder.' },
        { q:'Du skal bruke et nytt avfettingsmiddel. Hva gjør du først?', a:['Leser sikkerhetsdatabladet','Prøver det på huden','Blander det med vann','Spør kunden'], r:0, f:'Databladet sier hvilket verneutstyr du trenger.' },
        { q:'En prosedyre mangler «hvem». Hvorfor er det et problem?', a:['Ingen vet hvem som har ansvar for å gjøre jobben','Den blir for kort','Det er ikke et problem','Den blir ulovlig å lese'], r:0, f:'Ansvar må være tydelig.' },
        { q:'Hvorfor trengs en egen rutine for bruk av truck?', a:['Truckulykker kan få svært alvorlige følger, og forskriftene stiller krav','Fordi trucker er dyre','Det trengs ikke','Fordi truckene er nye'], r:0, f:'Høy risiko krever skriftlige rutiner.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Velg tiltak', sp:[
        { q:'Hvorfor er det bedre å fjerne en fare enn å bruke verneutstyr?', a:['Verneutstyr virker bare når det brukes riktig – fjerner du faren, er den borte for alle','Verneutstyr er alltid best','Det er like bra','Fordi verneutstyr er ulovlig'], r:0, f:'Tiltak mot kilden kommer først.' },
        { q:'Hvorfor er en risikovurdering ferskvare?', a:['Arbeid, utstyr og folk endrer seg, så den må oppdateres','Den blir aldri gammel','Fordi den skrives med blyant','Fordi loven sier den skal kastes'], r:0, f:'Ny truck, nytt lager eller nye ansatte kan gi ny risiko.' },
        { q:'Hva er den største svakheten ved en prosedyre ingen har lest?', a:['Den beskytter ingen – rutinen må være kjent og øvd på','At den er for kort','At den har feil font','Ingen svakhet'], r:0, f:'Derfor kommer opplæring som neste trinn.' },
        { q:'En hendelse er sjelden, men kan gi dødsfall. Hvordan bør den vurderes?', a:['Som alvorlig – konsekvensen er så stor at den trenger tiltak','Som uviktig fordi den er sjelden','Som lav risiko','Den skal ikke vurderes'], r:0, f:'Lav sannsynlighet veier ikke alltid opp for fatal konsekvens.' }
      ]},
      { type:'reflect', id:'t3-r1', nivaa:3, tittel:'Skriv en prosedyre', q:'Lag en kort prosedyre for lading av truckbatterier på verkstedet. Svar på hva, hvem, hvor, hvorfor, hvordan og når, og skriv hvilken hjemmel du bygger på.', punkter:[
        'Hva handler prosedyren om?',
        'Hvem gjelder den for?',
        'Hvor gjelder den?',
        'Hvorfor er den viktig?',
        'Hvordan skal jobben gjøres (steg for steg)?',
        'Når skal den brukes? Hjemmel?'
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Opplæring, vernerunde og avvik',
    kort: 'Hvordan ansatte får opplæring i rutinene, hvordan vernerunder gjennomføres, og hvordan avvik meldes og rettes.',
    bok: 'Bransjelære 4.2, trinn 6–8 (s. 108–110)',
    mal: ['forklare hvorfor opplæring i rutinene er nødvendig','beskrive hvordan en vernerunde gjennomføres','skrive en avviksmelding og forklare hva som skjer med den'],
    punkter: [
      '<b>Opplæring</b>: Alle må kjenne rutinene som gjelder for sin jobb. En samlet håndbok for sjåfører eller lagerarbeidere er nyttig for nyansatte.',
      '<b>Vernerunde</b>: Leder og verneombud går gjennom arbeidsplassen med en <b>sjekkliste</b> og ser etter farer og brudd på rutinene.',
      'Et <b>avvik</b> er noe som ikke er som det skal – brudd på en regel eller rutine, en skade eller en <b>nesten-ulykke</b>.',
      'En god <b>avviksmelding</b> sier hva som skjedde, hvor og når, hvem som meldte – og gjerne et forslag til tiltak.',
      'Lederen bestemmer <b>korrigerende tiltak</b>, hvem som har ansvar, og en <b>frist</b>. Etterpå kontrolleres det at tiltaket virker.',
      'Går det samme avviket igjen, er det et <b>systematisk avvik</b>. Da må årsaken finnes og fjernes. Slik blir HMS-arbeidet bedre over tid.'
    ],
    ekstra: NOR,
    ndla: [N.ik, N.ikf, N.sikkerhet],
    arbeidsbok: 'Oppgavene til trinn 6–8',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'En nesten-ulykke er en gave', tekst:['En nesten-ulykke er en advarsel du får gratis.','Den som melder, hjelper neste person som kunne blitt skadet.','Å melde avvik handler om å lære – ikke om å sladre eller finne syndebukker.'], sporsmal:['Hvorfor lar folk være å melde nesten-ulykker?','Hvordan kan en arbeidsplass gjøre det lettere å melde?'], handling:'Øv på å skrive en avviksmelding på tre setninger om noe du har sett i verkstedet.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: avvik', kort:[
        ['Avvik','Noe som ikke er som det skal – brudd på regel eller rutine.'],
        ['Nesten-ulykke','En hendelse som kunne gitt skade, men ikke gjorde det.'],
        ['Avviksmelding','Skriftlig melding om et avvik.'],
        ['Vernerunde','Gjennomgang av arbeidsplassen for å finne farer.'],
        ['Sjekkliste','Liste med punkter du krysser av for å ikke glemme noe.'],
        ['Korrigerende tiltak','Det som gjøres for å rette avviket.'],
        ['Systematisk avvik','Et avvik som går igjen og har en felles årsak.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Avvik og vernerunde', sp:[
        { q:'Hva er et avvik?', a:['Noe som ikke er som det skal – brudd på regel eller rutine','En pause','En type truck','En kunde'], r:0, f:'Også nesten-ulykker er avvik.' },
        { q:'Hva er en nesten-ulykke?', a:['En hendelse som kunne gitt skade, men ikke gjorde det','En liten ulykke','En ulykke på fritiden','En øvelse'], r:0, f:'Den bør meldes like mye som en ulykke.' },
        { q:'Hva bruker du på en vernerunde for å ikke glemme noe?', a:['En sjekkliste','En kalkulator','Et fraktbrev','En lommelykt bare'], r:0, f:'Kryss av punkt for punkt.' },
        { q:'Hvem går vanligvis vernerunde?', a:['Leder og verneombud','Kundene','Bare nye ansatte','Politiet'], r:0, f:'Ofte sammen med andre ansatte.' },
        { q:'Hva er et systematisk avvik?', a:['Et avvik som går igjen','Et avvik som skjer én gang','Et godt avvik','Et avvik på papir'], r:0, f:'Da må årsaken finnes.' },
        { q:'Hva kommer etter at et avvik er meldt?', a:['Lederen bestemmer tiltak, ansvarlig og frist','Ingenting','Den som meldte, får sparken','Meldingen kastes'], r:0, f:'Og så kontrolleres det at tiltaket virker.' }
      ]},
      { type:'order', id:'t4-o1', nivaa:2, tittel:'Fra avvik til forbedring', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Du oppdager at nødutgangen er blokkert av paller','Du sikrer stedet så godt du kan','Du skriver avviksmelding til nærmeste leder','Lederen bestemmer tiltak, ansvarlig og frist','Tiltaket gjennomføres','Det kontrolleres at tiltaket virker','Avviket lukkes og arkiveres'
      ], f:'Et avvik er ikke ferdig før tiltaket er kontrollert.' },
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Skriv og håndter avvik', sp:[
        { q:'Hvilken avviksmelding er best?', a:['«Torsdag kl. 10 ved port 3: Truck kjørte i gangfeltet, nesten påkjørsel. Forslag: fysisk skille.»','«Noe skjedde på lageret.»','«Kollegaen min er dum.»','«Alt er feil.»'], r:0, f:'Hva, hvor, når og forslag til tiltak – saklig og konkret.' },
        { q:'Det kommer tre avviksmeldinger på en måned om glatt rampe. Hva bør lederen gjøre?', a:['Finne årsaken og lage et varig tiltak, for eksempel tak eller varmekabler','Strø sand én gang til','Be folk gå forsiktig','Ignorere det'], r:0, f:'Et systematisk avvik krever et varig tiltak.' },
        { q:'Hvorfor er det lurt med en egen håndbok for sjåførene?', a:['De får rutinene som gjelder dem samlet og kan slå opp ved behov','For å slippe opplæring','Fordi intranettet er ulovlig','Det er ikke lurt'], r:0, f:'Nyttig også ved opplæring av nyansatte.' },
        { q:'En kollega sier: «Jeg melder ikke, det blir bare bråk.» Hva er et godt svar?', a:['Avvik meldes for å lære og hindre skader, ikke for å finne syndere','Du har rett','Bare meld de store','Meld anonymt til kunden'], r:0, f:'God meldekultur er en del av HMS.' },
        { q:'På vernerunden ser dere en brannslukker som ikke er kontrollert på to år. Hva gjør dere?', a:['Noterer avviket på sjekklisten med ansvarlig og frist for kontroll','Ser bort fra det','Tar slukkeren hjem','Venter på brann'], r:0, f:'Avvik skal føres opp og følges opp.' },
        { q:'Hva viser at et tiltak virket?', a:['At avviket ikke skjer igjen ved neste kontroll','At meldingen er arkivert','At lederen er fornøyd','At det kostet mye'], r:0, f:'Kontrollen etterpå er viktig.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Lær av avvikene', sp:[
        { q:'Hvorfor kan mange avviksmeldinger være et godt tegn?', a:['Det viser at de ansatte sier fra, så bedriften kan rette feil før noen blir skadet','Det betyr alltid at bedriften er farlig','Det er aldri et godt tegn','Fordi meldinger gir bonus'], r:0, f:'Få meldinger kan bety at ingen tør å si fra.' },
        { q:'Hva er forskjellen på å rette et avvik og å finne årsaken?', a:['Å rette fjerner problemet nå, å finne årsaken hindrer at det skjer igjen','Det er det samme','Årsaken er ikke viktig','Å rette er ulovlig'], r:0, f:'Kontinuerlig forbedring krever begge deler.' },
        { q:'En sjåfør skader ryggen ved manuell lossing flere ganger. Hva er det beste langsiktige tiltaket?', a:['Hjelpemidler som jekketralle eller bakløfter, og opplæring i løfteteknikk','Be ham ta seg sammen','Gi ham fri','Ingenting'], r:0, f:'Tekniske hjelpemidler fjerner belastningen.' },
        { q:'Hvorfor skal vernerunden dokumenteres?', a:['For å kunne vise hva som er sjekket og følge opp avvikene','For å fylle permen','Fordi papir er billig','Det skal den ikke'], r:0, f:'Dokumentasjon er en del av internkontrollen.' }
      ]},
      { type:'case', id:'t4-case', nivaa:3, tittel:'Case: Nesten-påkjørsel på terminalen', intro:'En lærling hos Ryfylke Nærfrakt går over terminalen med en pakke. En truck rygger ut fra en reol og stopper bare en halv meter fra henne. Ingen ble skadet.', steg:[
        { q:'Hva bør skje først?', valg:[
          { t:'Situasjonen sikres, og hendelsen meldes som et avvik (nesten-ulykke)', ok:true, f:'En nesten-ulykke skal meldes.' },
          { t:'Alle later som ingenting har skjedd', ok:false, f:'Da lærer ingen noe.' },
          { t:'Truckføreren får sparken', ok:false, f:'Målet er å lære, ikke straffe.' }
        ]},
        { q:'Hva bør avviksmeldingen inneholde?', valg:[
          { t:'Hva som skjedde, hvor og når, og forslag til tiltak', ok:true, f:'Konkret og saklig.' },
          { t:'Hvem som er skyld i det', ok:false, f:'Skyld hjelper lite. Årsak og tiltak hjelper.' },
          { t:'Bare datoen', ok:false, f:'Det er for lite.' }
        ]},
        { q:'Hvilket tiltak er best på lang sikt?', valg:[
          { t:'Merke og skille gangveier fra kjøreveier, og ha ryggealarm og blålys på truckene', ok:true, f:'Tekniske tiltak virker hver dag.' },
          { t:'Be lærlingen gå raskere', ok:false, f:'Det øker risikoen.' },
          { t:'Henge opp en lapp om å være forsiktig', ok:false, f:'Det alene er et svakt tiltak.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Kvalitet og kvalitetssystem',
    kort: 'Hva kvalitet betyr i transport, hvordan bedriften setter målbare kvalitetsmål, og hvordan de følges opp med prosedyrer og kontroller.',
    bok: 'Bransjelære 4.3 (s. 111–120)',
    mal: ['forklare hva kvalitet betyr etter ISO 9000','formulere et målbart kvalitetsmål for en transportbedrift','beskrive hvordan en bedrift følger opp kvalitetskrav i praksis'],
    punkter: [
      'Etter <b>ISO 9000</b> er kvalitet <b>i hvilken grad egenskapene til en vare eller tjeneste oppfyller kravene</b> – både lovkrav og kundenes behov og forventninger.',
      'God kvalitet i transport: levert <b>til avtalt tid</b>, i <b>riktig mengde</b>, <b>uten skade</b>, med <b>riktige papirer</b> – og en sjåfør som opptrer profesjonelt.',
      'Bedriften lager en <b>kvalitetspolitikk</b> og <b>kvalitetsmål</b>. Målene skal kunne <b>måles</b>, for eksempel «minst 98 % av sendingene med tidsgaranti leveres i tide».',
      'Kvalitetsarbeidet følger de <b>samme åtte trinnene</b> som HMS: mål, ansvar, krav (kunde og lov), risiko, prosedyrer, opplæring, kontroll og forbedring.',
      'Et busselskap kan for eksempel ha krav om at sjåføren kontrollerer bussen ved uttak, er på holdeplassen i god tid, kjører mykt og unngår tomgang.',
      'Bedrifter kan bli <b>ISO-sertifisert</b>. Da kontrollerer et uavhengig organ at kvalitetssystemet fungerer.',
      'Systematisk kvalitetsarbeid gir <b>fornøyde kunder</b>, færre reklamasjoner og et <b>konkurransefortrinn</b>.'
    ],
    ndla: [N.emne, N.sikkerhet],
    arbeidsbok: 'Oppgavene til 4.3',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Du er kvaliteten', tekst:['For kunden er det du som er bedriften. Hvordan du hilser, kjører og leverer, er kvaliteten.','Små ting – en ren bil, en presis leveranse, et vennlig ord – avgjør om kunden kommer tilbake.','Kvalitet er noe du gjør hver dag, ikke noe som står i en perm.'], sporsmal:['Når fikk du sist en tjeneste med god kvalitet? Hva gjorde den god?','Hva kjennetegner en sjåfør med høy kvalitet?'], handling:'Skriv tre kvalitetskrav du ville stilt til en budbilsjåfør.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: kvalitet', kort:[
        ['Kvalitet','I hvilken grad egenskapene oppfyller krav og forventninger.'],
        ['ISO 9000','Internasjonal standard for kvalitetsledelse.'],
        ['Kvalitetspolitikk','Hva bedriften vil med kvaliteten.'],
        ['Kvalitetsmål','Målbart mål for kvaliteten.'],
        ['Kvalitetskontroll','Kontroll av om kravene blir fulgt.'],
        ['Reklamasjon','Klage fra kunden på feil eller mangel.'],
        ['Sertifisering','Uavhengig kontroll av at et system fungerer.'],
        ['Konkurransefortrinn','Noe som gjør bedriften bedre enn konkurrentene.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Hva er kvalitet?', sp:[
        { q:'Hva betyr kvalitet etter ISO 9000?', a:['I hvilken grad egenskapene oppfyller krav og forventninger','At noe er dyrt','At noe er nytt','At noe er stort'], r:0, f:'Kvalitet handler om å oppfylle krav – ikke om luksus.' },
        { q:'Hvilken er god kvalitet i godstransport?', a:['Levert til avtalt tid, uten skade og med riktige papirer','Raskest mulig uansett skader','Billigst mulig','Størst mulig bil'], r:0, f:'Kunden forventer alle disse.' },
        { q:'Hvordan skal et kvalitetsmål være?', a:['Målbart','Hemmelig','Vagt','Umulig å nå'], r:0, f:'Ellers vet ingen om det er nådd.' },
        { q:'Hva er en reklamasjon?', a:['En klage fra kunden på feil eller mangel','En reklame','En type truck','En bonus'], r:0, f:'Færre reklamasjoner er et tegn på god kvalitet.' },
        { q:'Hvor mange trinn har kvalitetsarbeidet etter metoden i boka?', a:['Åtte, de samme som for HMS','Tre','Tolv','Ett'], r:0, f:'Samme systematiske metode.' },
        { q:'Hva betyr det at en bedrift er ISO-sertifisert?', a:['Et uavhengig organ har kontrollert at kvalitetssystemet fungerer','At bedriften er størst','At den slipper lover','At den er gratis'], r:0, f:'Sertifiseringen må fornyes og revideres.' }
      ]},
      { type:'sort', id:'t5-s1', nivaa:2, tittel:'Målbart eller ikke?', instr:'Er kvalitetsmålet målbart?', kat:['Målbart','Ikke målbart'], items:[
        ['Minst 98 % av sendingene med tidsgaranti skal leveres i tide',0,'Kan måles.'],
        ['Vi skal være best',1,'Hva betyr best?'],
        ['Under 1 % av pallene skal ha transportskader',0,'Kan måles.'],
        ['Kundene skal like oss',1,'Uklart – kunne målt med kundeundersøkelse og et tall.'],
        ['Bussen skal være på avgangsholdeplassen senest to minutter før avgang',0,'Kan kontrolleres.'],
        ['Vi skal ha god service',1,'For vagt.']
      ], f:'Spør: Kan jeg sjekke om målet er nådd?' },
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Kvalitet i praksis', sp:[
        { q:'Ryfylke Nærfrakt vil bli bedre på punktlighet. Hvilket kvalitetsmål er best?', a:['95 % av leveransene skal være innenfor avtalt tidsvindu i år','Vi skal bli mer punktlige','Sjåførene skal kjøre fortere','Alle skal gjøre sitt beste'], r:0, f:'Konkret, målbart og med tidsramme.' },
        { q:'Hvordan kan bedriften måle punktligheten?', a:['Registrere leveringstid i skanneren og sammenligne med avtalt tid','Spørre sjåførene om de føler seg punktlige','Gjette','Telle lastebiler'], r:0, f:'Data fra sporing gir et sikkert mål.' },
        { q:'En kunde reklamerer på skadet gods tre ganger. Hva bør skje?', a:['Bedriften behandler reklamasjonene som avvik og finner årsaken, for eksempel lastsikringen','Ingenting','Kunden får skylden','Sjåføren bytter navn'], r:0, f:'Reklamasjoner er avvik fra kvalitetskravene.' },
        { q:'Hvilket krav til en bussjåfør handler om kvalitet for passasjerene?', a:['Myk kjørestil og ikke kjøre før passasjerene har satt seg','At bussen er rød','At sjåføren har lang erfaring','At billetten er dyr'], r:0, f:'Trygghet og komfort er kvalitet.' },
        { q:'Hvordan kan en kvalitetskontroll av en bussavgang gjennomføres?', a:['En kontrollør bruker et skjema og sjekker oppmøte, kjørestil og informasjon','Sjåføren kontrollerer seg selv i hemmelighet','Ved å telle seter','Det går ikke'], r:0, f:'Samme metode som en vernerunde.' },
        { q:'Hvorfor er lovkrav en del av kvalitet?', a:['En tjeneste som bryter loven, oppfyller ikke kravene – uansett hvor fornøyd kunden er','Fordi lovene er kvalitet','Det er de ikke','Fordi kunden skriver lovene'], r:0, f:'Eksempel: ulovlig kjøre- og hviletid.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder kvaliteten', sp:[
        { q:'Hvorfor kan en bedrift med god kvalitet få et konkurransefortrinn?', a:['Kundene velger dem igjen og anbefaler dem, og færre feil gir lavere kostnader','Fordi de er dyrest','Fordi de har flest biler','Det kan de ikke'], r:0, f:'Feil koster – både penger og tillit.' },
        { q:'Hva kan bli konsekvensen hvis bedriften lover 98 % punktlighet i markedsføringen, men ikke følger opp?', a:['Skuffede kunder og dårlig rykte','Ingenting','Flere kunder','Lavere skatt'], r:0, f:'Det du lover, må du kunne levere.' },
        { q:'Hvorfor må både ros og ris brukes for å endre atferd mot kvalitetsmålene?', a:['Folk endrer vaner over tid, og trenger både oppmuntring og tydelige tilbakemeldinger','Fordi bare straff virker','Fordi bare ros virker','Det trengs ikke'], r:0, f:'Kvalitetskultur bygges over tid.' },
        { q:'Hva er sammenhengen mellom HMS og kvalitet i transport?', a:['En trygg og lovlig transport er en forutsetning for god kvalitet','De har ingenting med hverandre å gjøre','HMS er viktigere enn kunder','Kvalitet betyr at HMS ikke trengs'], r:0, f:'Derfor har mange et felles system.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Lag kvalitetsmål', q:'Lag tre målbare kvalitetsmål for Ryfylke Nærfrakt, og forklar hvordan hvert mål kan måles og følges opp.', punkter:[
        'Et mål for punktlighet',
        'Et mål for skader på gods',
        'Et mål for kundeopplevelse',
        'Hvordan måles det?',
        'Hva gjør dere hvis målet ikke nås?'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Sertifisert og dokumentert opplæring',
    kort: 'Hvilket arbeidsutstyr som krever sertifisert eller dokumentert opplæring, hva et kompetansebevis er – og når ADR eller internkontroll gjelder for farlig gods.',
    bok: 'Bransjelære 4.4 (s. 120–121). NB: Om en truck krever sertifisert opplæring, avgjøres av om den har permanent førerplass – se forklaringen under.',
    mal: ['forklare forskjellen på sertifisert og dokumentert opplæring','nevne arbeidsutstyr som krever sertifisert opplæring','forklare når ADR-reglene og når internkontrollforskriften gjelder for farlig gods'],
    punkter: [
      'Noe arbeidsutstyr er så farlig at du må ha <b>sertifisert opplæring</b> fra en godkjent opplæringsvirksomhet. Da får du et <b>kompetansebevis</b>.',
      'Eksempler: <b>truck med permanent førerplass</b> (klassene T1–T5, blant annet T1, T2 og T4), <b>kraner</b> (for eksempel lastebilkran G8 og mobilkran G1), <b>teleskoptruck</b> og flere typer anleggsmaskiner.',
      'Annet utstyr krever <b>dokumentert opplæring</b>: arbeidsgiveren gir opplæring og skriver ned at den er gitt. Eksempler: <b>truck uten permanent førerplass</b> (palletruck du går bak, eller med nedfellbar ståplattform), <b>løfteredskap</b> (anhuking) og signalgiving.',
      'I tillegg skal du alltid ha <b>utstyrsspesifikk opplæring</b> på den maskinen du skal bruke på arbeidsplassen.',
      'Kravene står i <b>forskrift om utførelse av arbeid</b>, som hører under arbeidsmiljøloven.',
      'For <b>farlig gods</b> på veg som er åpen for alle, gjelder <b>ADR</b>. Sjåføren trenger ADR-kompetansebevis. På et <b>inngjerdet område</b> som er stengt for allmennheten, gjelder <b>internkontrollforskriften</b> (bedriftens HMS-system).',
      'Førerkort for bil tar du på trafikkskole – det er også en form for sertifisert opplæring.'
    ],
    ekstra: T1PANEL + TRUCK + TLL7,
    ndla: [N.adr, N.ikf, N.ik],
    arbeidsbok: 'Oppgavene til 4.4',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Kompetansebeviset er en nøkkel', tekst:['Hvert kompetansebevis du tar, åpner nye dører på arbeidsmarkedet.','Men beviset er bare starten. Du lærer å bruke maskinen trygt gjennom øvelse og veiledning.','Ta kursene seriøst – andre stoler på at du kan det du har bevis for.'], sporsmal:['Hvilke kompetansebevis vil du ha når du er ferdig med læretiden?','Hvorfor holder ikke beviset alene?'], handling:'Lag en liste over kompetansebevis du har eller skal ta i Vg2.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: opplæring', kort:[
        ['Sertifisert opplæring','Opplæring fra en godkjent virksomhet som gir kompetansebevis.'],
        ['Dokumentert opplæring','Opplæring som arbeidsgiveren gir og skriver ned.'],
        ['Utstyrsspesifikk opplæring','Opplæring på akkurat den maskinen du skal bruke.'],
        ['Kompetansebevis','Bevis for bestått sertifisert opplæring, med klassene du kan bruke.'],
        ['Forskrift om utførelse av arbeid','Forskriften med krav til opplæring for farlig arbeidsutstyr.'],
        ['ADR-kompetansebevis','Bevis for opplæring i transport av farlig gods på veg.'],
        ['Anhuking','Å feste lasten til kranen med løfteredskap.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Hvilken opplæring?', sp:[
        { q:'Hva får du etter sertifisert opplæring?', a:['Et kompetansebevis','Et fraktbrev','Et sikkerhetsdatablad','En lønnsøkning automatisk'], r:0, f:'Beviset viser hvilke klasser du kan bruke.' },
        { q:'Hva avgjør om en truck krever sertifisert opplæring?', a:['Om den har permanent førerplass','Fargen på trucken','Hvor gammel den er','Om den er elektrisk'], r:0, f:'Forskriften krever sertifisert opplæring for truck med permanent førerplass – også T1.' },
        { q:'Hvem gir dokumentert opplæring?', a:['Arbeidsgiveren, som også skriver ned at den er gitt','Politiet','Kunden','Tolletaten'], r:0, f:'Dokumentasjonen skal kunne vises fram.' },
        { q:'Hvilken forskrift har krav om opplæring for farlig arbeidsutstyr?', a:['Forskrift om utførelse av arbeid','Tollforskriften','Kjøre- og hviletidsforskriften','Forskrift om fartsskriver'], r:0, f:'Den hører under arbeidsmiljøloven.' },
        { q:'Hva trenger en sjåfør som kjører farlig gods på offentlig veg?', a:['ADR-kompetansebevis','Bare førerkort klasse B','Ingenting ekstra','Truckbevis'], r:0, f:'ADR gjelder på veg som er åpen for alle.' },
        { q:'Hva er utstyrsspesifikk opplæring?', a:['Opplæring på akkurat den maskinen du skal bruke','Et nettkurs om alt','Opplæring i kundeservice','Kjøreskole'], r:0, f:'Kommer i tillegg til kompetansebeviset.' }
      ]},
      { type:'sort', id:'t6-s1', nivaa:2, tittel:'Sertifisert eller dokumentert?', instr:'Hvilken type opplæring krever utstyret?', kat:['Sertifisert opplæring','Dokumentert opplæring'], items:[
        ['Motvektstruck (T4)',0,'Sertifisert.'],
        ['Skyvemasttruck (T2)',0,'Sertifisert.'],
        ['Lastebilkran (G8)',0,'Sertifisert.'],
        ['Palletruck med permanent førerplattform (T1)',0,'Sertifisert – fast førerplass.'],
        ['Palletruck du går bak (ledetruck)',1,'Dokumentert – ingen førerplass.'],
        ['Palletruck med nedfellbar ståplattform',1,'Dokumentert – nedfellbar plattform teller ikke som permanent førerplass.'],
        ['Løfteredskap og anhuking',1,'Dokumentert.'],
        ['Teleskoptruck',0,'Sertifisert.']
      ], f:'Jo farligere utstyr, jo strengere krav til opplæring.' },
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Opplæring i praksis', sp:[
        { q:'En ny lagerarbeider har T4-bevis fra skolen. Kan han kjøre den nye trucken på terminalen med en gang?', a:['Nei – han må få utstyrsspesifikk opplæring på den trucken først','Ja, alltid','Bare om natta','Bare med kunden til stede'], r:0, f:'Beviset er grunnlaget, men hver maskin har egne funksjoner.' },
        { q:'Ryfylke Nærfrakt flytter tønner med farlig gods inne på sitt inngjerdede område. Hvilke regler gjelder der?', a:['Internkontrollforskriften (bedriftens HMS-system)','ADR','Ingen regler','Tollreglene'], r:0, f:'ADR gjelder på veg som er åpen for allmennheten.' },
        { q:'Samme tønner kjøres ut på fylkesvegen til en kunde. Hvilke regler gjelder nå?', a:['ADR','Internkontrollforskriften alene','Ingen regler','Bare vegfraktloven'], r:0, f:'Sjåføren trenger ADR-kompetansebevis.' },
        { q:'Hvorfor må arbeidsgiveren skrive ned dokumentert opplæring?', a:['For å kunne vise at opplæringen er gitt hvis noe skjer eller ved tilsyn','For moro skyld','Fordi den skal sendes til kunden','Det trengs ikke'], r:0, f:'Det er det som gjør opplæringen dokumentert.' },
        { q:'En sjåfør skal bruke lastebilkranen for første gang. Hva må han ha?', a:['Kompetansebevis for lastebilkran (G8) og opplæring på kranen','Bare førerkort','Ingenting','ADR-bevis'], r:0, f:'Kran krever sertifisert opplæring.' },
        { q:'Hvem har ansvar for at ansatte har riktig opplæring før de bruker utstyret?', a:['Arbeidsgiveren','Den ansatte alene','Kunden','Opplæringsvirksomheten'], r:0, f:'Arbeidsgiveren skal sørge for opplæring og kontrollere bevis.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder kravene', sp:[
        { q:'Hvorfor krever noe utstyr sertifisert opplæring og annet bare dokumentert?', a:['Kravene står i forhold til hvor farlig utstyret er og hvor alvorlige ulykkene kan bli','Det er tilfeldig','Det avgjøres av prisen på maskinen','Fordi noen fabrikanter vil det'], r:0, f:'Risikoen styrer kravet.' },
        { q:'En arbeidsgiver lar en vikar uten bevis kjøre T4 «bare i dag». Hva er riktig vurdering?', a:['Det er brudd på forskriften og farlig – arbeidsgiveren har ansvaret','Det går bra én dag','Vikaren har ansvaret alene','Det er lov hvis det er travelt'], r:0, f:'Ingen unntak for travle dager.' },
        { q:'Hvorfor er det viktig å vite hvor grensen mellom ADR og internkontroll går?', a:['Det avgjør hvilke krav til opplæring, merking og dokumenter som gjelder','Det er ikke viktig','Fordi ADR ikke finnes i Norge','Fordi internkontroll bare gjelder kontor'], r:0, f:'Samme gods kan ha ulike regler avhengig av hvor det er.' },
        { q:'Hvordan henger kompetansebevis sammen med HMS-systemet?', a:['Opplæring er trinn 6, og bedriften må ha oversikt over hvem som har hvilke bevis','De har ingenting med hverandre å gjøre','Bevis erstatter HMS-systemet','Bare sjåførene trenger oversikt'], r:0, f:'En opplæringsoversikt er en del av internkontrollen.' }
      ]},
      { type:'reflect', id:'t6-r1', nivaa:3, tittel:'Opplæringsplan for en ny kollega', q:'Ryfylke Nærfrakt ansetter en ny logistikkoperatør som skal kjøre truck, laste lastebil og av og til håndtere farlig gods på terminalen. Lag en opplæringsplan.', punkter:[
        'Hvilke kompetansebevis trengs?',
        'Hvilken dokumentert og utstyrsspesifikk opplæring trengs?',
        'Hvilke rutiner i HMS-systemet må hun lære?',
        'Hvem har ansvar for opplæringen?',
        'Hvordan dokumenteres det?'
      ]}
    ]
  }
  ]
});
})();
