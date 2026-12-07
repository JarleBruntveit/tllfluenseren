/* =====================================================================
   KAPITTELDATA – Kap 9 Håndtering og transport av varer med truck
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Transport, logistikk og løfteoperasjoner (Vg2),
   NDLA-emnet «Håndtere og transportere varer med truck» (lenket til, ikke kopiert),
   Arbeidstilsynet (truck, mobilt arbeidsutstyr, melding av arbeidsulykker) og forskrift om utførelse av arbeid.
   Ingenting er kopiert fra bøkene.
   Arbeidsdeling på nettstedet: Kapitlet handler om ansvar, regler, kontroll og sikker håndtering.
   Truckteorien til sertifikatet og de praktiske øvelsene ligger i Truck-seksjonen (/truck/) og lenkes til.
   Presiseringer i forhold til læreboka:
   - Hjelm brukes når risikovurderingen viser fare for fallende gjenstander. Det er ikke et generelt krav
     ved all truckkjøring.
   - Vi bruker ikke paragrafnumre, fordi forskriftene har vært endret siden boka kom ut.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
const NDLA_E = 'https://ndla.no/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/handtere-og-transportere-varer-med-truck/32e4f28ce4';
const N = {
  klasser:   ['Truck – klassifisering og sertifisering', NDLA_R + 'truck---klassifisering-og-sertifisering/ae9ec9d2fd', 'Fagstoff'],
  kontroll1: ['Truck – kontroll og vedlikehold I', NDLA_R + 'truck---kontroll-og-vedlikehold-i/b84aa3b376', 'Fagstoff'],
  kontroll2: ['Truck – kontroll og vedlikehold II', NDLA_R + 'truck---kontroll-og-vedlikehold-ii/f06cdbfc75', 'Fagstoff'],
  t1t8:      ['Truck (T1–T8)', NDLA_R + 'truck-t1-t8/a390e4bf9a', 'Fagstoff'],
  tillegg:   ['Tilleggsutrustning truck', NDLA_R + 'tilleggsutrustning-truck/411a1c7f77', 'Fagstoff'],
  viktig:    ['Viktig å vite når du kjører truck', NDLA_R + 'viktig-a-vite-nar-du-kjorer-truck/8b750f8747', 'Film'],
  riktig:    ['Riktig truckkjøring med last', NDLA_R + 'riktig-truckkjoring-med-last/6a96c6d4b2', 'Film'],
  feil:      ['Feil kjøring med truck', NDLA_R + 'feil-kjoring-med-truck/b7cf871d8c', 'Film'],
  atKlasser: ['Arbeidstilsynet: Truck, kran og maskiner som krever sertifisert opplæring (PDF)', 'https://www.arbeidstilsynet.no/contentassets/c4c823a306c442f39ddab281a7380c73/inndeling_av_kjoeretoey_med_bilder.pdf', 'Kilde'],
  atTruck:   ['Arbeidstilsynet: Opplæring fra sertifisert virksomhet', 'https://www.arbeidstilsynet.no/tema/maskiner/sertifiseringsordningen-for-arbeidsutstyr/opplaring-fra-sertifisert-virksomhet/', 'Kilde'],
  navSkade:  ['NAV: Melde yrkesskade', 'https://www.nav.no/yrkesskade', 'Kilde']
};

const T1PANEL = `<div class="panel" style="border-left:5px solid #c0392b"><h3 style="margin-top:0">T1: sertifisert eller dokumentert opplæring?</h3>
<p>Mange blander dette. Forskriften bruker ikke klassenavnene. Den spør om én ting: <b>Har trucken permanent førerplass?</b></p>
<ul>
<li><b>Ja – fast sete eller fast ståplattform:</b> Sertifisert sikkerhetsopplæring og kompetansebevis (forskrift om utførelse av arbeid § 10-3). Det gjelder klassene T1–T5. <b>T1 er lavtløftende palletruck med permanent førerplattform.</b></li>
<li><b>Nei – du går bak trucken, eller den har bare en nedfellbar ståplattform:</b> Dokumentert sikkerhetsopplæring etter arbeidsgiverens risikovurdering (§§ 10-1 og 10-2). Arbeidsgiveren eller en annen kompetent person kan gi den. En nedfellbar plattform regnes ikke som permanent førerplass.</li>
<li><b>Alltid:</b> Utstyrsspesifikk opplæring på den trucken du skal bruke (§ 10-4).</li>
</ul>
<p class="small muted">Hvorfor forvirringen? Noen kurs selges som «T1 dokumentert» for trucker uten fast førerplass, og eldre kilder sier at «T1 bare krever dokumentert opplæring». Se på trucken – ikke bare på klassenavnet.</p></div>`;
/* ---------- Koblinger til andre sider ---------- */
const TRUCK = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Truck-seksjonen på TLLfluenseren:</b> Teorien til truckbeviset og de praktiske øvelsene ligger her: <a href="/truck/opplaering/">Truckteori</a> · <a href="/truck/praksis/">Praktiske truckøvelser</a> · <a href="/truck/prove/">Teoriprøven med opplesning</a> · <a href="/truck/nivaer/">Vurder egne ferdigheter</a>.</div>`;
const PRAKSIS = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Øv i praksis:</b> Gjør øvelsen «Daglig kontroll med kontrollbok» i <a href="/truck/praksis/">Praktiske truckøvelser →</a></div>`;
const VERN = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Bransjelære.</b> Verneombudets rolle og retten til å si fra lærer du mer om i <a href="/bransjelaere/kap10/">Bransjelære kapittel 10 →</a></div>`;
const KAP6 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Mer om løft og stabile paller:</b> Tyngdepunkt, enhetslaster og strekkfilm lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap6/">kapittel 6 Laste- og løfteoperasjoner →</a></div>`;

/* ---------- Forklaringstegning – egen SVG ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b' };
const FIGUR = {
  t4: { tekst: 'Et lager sett ovenfra: Kjørevegen for truck er merket med striper, gangvegen er adskilt. Hindringer og farlige steder er merket med gule og sorte skråstriper. I krysset er sikten dårlig – her skal trucken stoppe og se.',
    svg: `<svg viewBox="0 0 600 280" ${S} role="img" aria-label="Lager sett ovenfra med kjøreveg for truck, adskilt gangveg, stripet merking av en søyle og et kryss med stoppstrek"><rect width="600" height="280" fill="#fff"/>
      <rect x="20" y="20" width="560" height="240" rx="6" fill="#f6f7f9" stroke="${F.gra}" stroke-width="2"/>
      <rect x="20" y="110" width="560" height="70" fill="${F.blaL}"/>
      <path d="M20 110H580M20 180H580" stroke="${F.gul}" stroke-width="5"/>
      <text x="120" y="150" font-size="14" font-weight="800" fill="${F.bla}">Kjøreveg for truck</text>
      <rect x="20" y="194" width="560" height="26" fill="${F.gronnL}"/>
      <path d="M20 194H580" stroke="${F.gronn}" stroke-width="3" stroke-dasharray="10 6"/>
      <text x="120" y="212" font-size="12.5" font-weight="700" fill="${F.gronn}">Gangveg – adskilt</text>
      <rect x="360" y="20" width="70" height="90" fill="${F.gulL}" stroke="${F.gul}" stroke-width="2"/>
      <text x="395" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="${F.ink}">Reol</text>
      <path d="M430 110V180" stroke="${F.rod}" stroke-width="5"/>
      <text x="450" y="78" font-size="12" fill="${F.ink}">Kryss med dårlig sikt:</text><text x="450" y="98" font-size="12" font-weight="800" fill="${F.rod}">STOPP OG SE</text>
      <g transform="translate(470 225)"><rect x="0" y="0" width="80" height="26" fill="${F.gul}"/><g clip-path="url(#cp9)">${Array.from({length:6},(_, i)=>`<path d="M${i * 18 - 10} 26l26 -26" stroke="${F.ink}" stroke-width="7"/>`).join('')}</g></g>
      <defs><clipPath id="cp9"><rect x="0" y="0" width="80" height="26"/></clipPath></defs>
      <text x="460" y="244" text-anchor="end" font-size="12" fill="${F.ink}">Søyle merket med skråstriper →</text>
      <g transform="translate(250 135)"><rect x="0" y="0" width="46" height="26" rx="4" fill="${F.gul}" stroke="${F.ink}" stroke-width="2"/><path d="M46 6h24M46 20h24" stroke="${F.ink}" stroke-width="4"/></g>
      <text x="300" y="40" font-size="12" fill="${F.gra}">Ovenfra</text></svg>` }
};

TLL.registrer({
  id: 'kap9',
  fag: 'Transport, logistikk og løfteoperasjoner',
  nr: 9,
  tittel: 'Håndtering og transport av varer med truck',
  kortTittel: 'Truck',
  oppsett: 'fokus',
  ingress: 'Reglene rundt truckkjøring: hvem som har ansvar for hva, hvilke trucker du skal lære, hvordan trucken kontrolleres, trafikkregler og merking på arbeidsplassen, verneutstyr og varsling – og hvordan du håndterer last trygt. Truckteori til beviset og praktiske øvelser finner du i Truck-seksjonen.',
  kompetansemal: { kode: 'TOL02-01 · KV427', tekst: 'håndtere og transportere varer med truck etter gjeldende forskrifter' },
  visKapittelkilder: true,
  filmLenker: [
    { type: 'Fagfilm · NDLA', tittel: 'Riktig truckkjøring med last', url: N.riktig[1] },
    { type: 'Fagfilm · NDLA', tittel: 'Feil kjøring med truck', url: N.feil[1] }
  ],
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Øvelsene ligger i Truck-seksjonen. */
  fastePoster: { spill: '/spill/kjapt/?k=kap9', ovelsesbank: false },
  exitTicket: [
    'Hva skal du sjekke ved daglig kontroll av en truck, og hvor skriver du det?',
    'Nevn tre ting arbeidsgiveren har ansvar for når de ansatte bruker truck.',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    presentasjon: '',
    laerebok: 'Læreboka, kapittel 9 (s. 215–230)',
    arbeidsbok: 'Arbeidsboka, kapittel 9',
    ndlaEmne: NDLA_E,
    ndlaEmneNavn: 'Emnet «Håndtere og transportere varer med truck» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Truckklasser og opplæring',
    kort: 'T1, T2 og T4, hva som kreves for å kjøre truck, og forskjellen på truckbeviset og den interne opplæringen på arbeidsplassen.',
    bok: 'Læreboka 9.1 og 9.2 (s. 216–220)',
    mal: ['kjenne igjen truckklassene T1, T2 og T4','forklare hva som kreves før du får kjøre truck','skille mellom sikkerhetsopplæringen og den interne opplæringen på arbeidsplassen'],
    punkter: [
      'I Vg2 lærer du truckklassene <b>T1</b> (lavtløftende palletruck med permanent førerplattform), <b>T2</b> (skyvemasttruck og støttebeinstruck) og <b>T4</b> (motvektstruck).',
      'Før du kan kjøre truck, må du ha <b>sikkerhetsopplæring</b>. Truck med <b>permanent førerplass</b> (fast sete eller fast ståplattform) krever <b>sertifisert opplæring</b> fra en sertifisert virksomhet, med teori, praksis og prøver – det gjelder T1, T2 og T4. Truck <b>uten</b> permanent førerplass, for eksempel en palletruck du går bak, krever <b>dokumentert opplæring</b>. Du får et <b>kompetansebevis</b> som viser hvilke klasser du kan kjøre.',
      'I tillegg skal du ha <b>utstyrsspesifikk opplæring</b> på den trucken du faktisk skal bruke.',
      '<b>Arbeidsgiveren</b> skal sjekke at du har gyldig opplæring for den trucken du skal bruke, og bør ha et register over dette.',
      'I tillegg skal du få <b>intern opplæring</b> på arbeidsplassen: bedriftens prosedyrer, trafikkregler og farene på akkurat det stedet.',
      'Arbeidsgiveren skal <b>dokumentere</b> når du fikk intern opplæring, og når det er kontrollert at du følger reglene.',
      'Kjører du truck ut på et område der alle kan ferdes, gjelder <b>vanlige trafikkregler</b>.'
    ],
    ekstra: T1PANEL + TRUCK,
    ndla: [N.klasser, N.t1t8, N.tillegg, N.atTruck, N.atKlasser],
    arbeidsbok: 'Flervalgsoppgavene i kapittel 9',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Beviset er starten', tekst:['Truckbeviset viser at du har lært det grunnleggende.','Men hvert lager er forskjellig: andre trucker, andre gulv, andre farer.','Den gode truckføreren spør om de lokale reglene første dag – og fortsetter å lære.'], sporsmal:['Hva vil du spørre om første dag på et nytt lager?','Hvordan kan du vise at du tar sikkerhet på alvor?'], handling:'Finn ut hvilke truckklasser som brukes på skolen eller i praksisbedriften din.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: klasser og opplæring', kort:[
        ['T1','Lavtløftende palletruck med permanent førerplattform.'],
        ['Permanent førerplass','Fast sete eller fast ståplattform. Avgjør om du trenger sertifisert opplæring. En nedfellbar plattform teller ikke.'],
        ['Dokumentert opplæring','Opplæring fra arbeidsgiveren som skrives ned. Kreves for truck uten permanent førerplass.'],
        ['T2','Skyvemasttruck og støttebeinstruck.'],
        ['T4','Motvektstruck.'],
        ['Sertifisert opplæring','Sikkerhetsopplæring fra en sertifisert virksomhet, med teori, praksis og prøver. Kreves for truck med permanent førerplass (T1–T5).'],
        ['Utstyrsspesifikk opplæring','Opplæring på akkurat den trucken du skal bruke.'],
        ['Kompetansebevis','Bevis på hvilke truckklasser du har opplæring i.'],
        ['Intern opplæring','Opplæring i bedriftens egne rutiner og farer.'],
        ['Prosedyre','Skriftlig beskrivelse av hvordan en jobb skal gjøres trygt.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Klasser og opplæring', sp:[
        { q:'Hvilken klasse er en motvektstruck?', a:['T4','T1','T2','T8'], r:0, f:'Motvekt bak, gafler foran.' },
        { q:'Hvilken klasse er en skyvemasttruck?', a:['T2','T1','T4','T5'], r:0, f:'Masten kan skyves fram og tilbake.' },
        { q:'Hvilken klasse er en lavtløftende palletruck med permanent førerplattform?', a:['T1','T2','T4','T6'], r:0, f:'For flytting av paller nær gulvet.' },
        { q:'Hva får du etter bestått sikkerhetsopplæring?', a:['Et kompetansebevis','Et førerkort for bil','En lønnsøkning','Ingenting'], r:0, f:'Det viser hvilke klasser du kan kjøre.' },
        { q:'Hvem skal sjekke at du har gyldig opplæring?', a:['Arbeidsgiveren','Kunden','Politiet','Ingen'], r:0, f:'Arbeidsgiveren har ansvaret.' },
        { q:'Hva er intern opplæring?', a:['Opplæring i bedriftens egne rutiner og farer','Opplæring på skolen','Kjøreopplæring for bil','Et nettkurs i engelsk'], r:0, f:'Den kommer i tillegg til beviset.' }
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Riktig truck til jobben', instr:'Koble jobben med truckklassen som passer.', par:[
        ['Flytte paller fra rampe til plukkområdet på gulvnivå','T1 palletruck'],
        ['Sette paller i øverste hylle i en smal reolgang','T2 skyvemasttruck'],
        ['Laste en lastebil fra bakken utendørs','T4 motvektstruck'],
        ['Kjøre paller langt på gulvnivå, stående på en fast plattform','T1 palletruck med førerplattform']
      ]},
      { type:'tf', id:'t1-tf', nivaa:2, tittel:'Sant eller usant: hvilken opplæring?', ps:[
        ['Det er om trucken har permanent førerplass, som avgjør om du trenger sertifisert opplæring.', true, 'Forskriften bruker begrepet permanent førerplass, ikke klassenavnene.'],
        ['T1 krever alltid bare dokumentert opplæring.', false, 'T1 i sertifiseringsordningen er palletruck med permanent førerplattform. Den krever sertifisert opplæring.'],
        ['En palletruck med nedfellbar ståplattform regnes som truck med permanent førerplass.', false, 'Arbeidstilsynet sier at en nedfellbar plattform ikke er permanent førerplass. Da holder dokumentert opplæring.'],
        ['En elektrisk palletruck du går bak (ledetruck), krever dokumentert opplæring.', true, 'Arbeidsgiveren gir og skriver ned opplæringen etter en risikovurdering.'],
        ['Med kompetansebevis trenger du ingen mer opplæring på en ny truck.', false, 'Du skal alltid ha utstyrsspesifikk opplæring på den trucken du skal bruke.']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Opplæring i praksis', sp:[
        { q:'Du har T1 og T2. Sjefen ber deg laste en bil med motvektstrucken. Hva sier du?', a:['At du ikke har opplæring i T4 og ikke kan kjøre den','At det går fint','At du kjører forsiktig','Ingenting'], r:0, f:'Du skal bare kjøre klasser du har opplæring i.' },
        { q:'Du begynner på et nytt lager og har truckbevis. Hva trenger du i tillegg?', a:['Intern opplæring i bedriftens regler og farer','Ingenting','Nytt bevis','En ny lege-attest'], r:0, f:'Hvert lager har egne forhold.' },
        { q:'Hvorfor bør arbeidsgiveren ha et register over truckbevisene?', a:['For å vite hvem som kan kjøre hvilke trucker','For å vite hvem som er eldst','For moro skyld','Det trengs ikke'], r:0, f:'Arbeidsgiveren har ansvaret for kontrollen.' },
        { q:'En kunde vil låne trucken din for å flytte en pall. Han har ikke truckbevis. Hva gjør du?', a:['Sier nei og tilbyr å flytte pallen selv','Lar ham låne den','Viser ham kort hvordan den virker','Lar ham kjøre sakte'], r:0, f:'Truck krever opplæring.' },
        { q:'Du skal kjøre trucken over en offentlig veg til nabotomta. Hva gjelder?', a:['Vanlige trafikkregler','Bare bedriftens regler','Ingen regler','Bare fartsgrensen på lageret'], r:0, f:'Offentlig område = trafikkreglene.' },
        { q:'Hva bør arbeidsgiveren dokumentere om den interne opplæringen?', a:['Når den ble gitt og når det ble kontrollert at reglene følges','Ingenting','Bare navnet ditt','Bare lønna di'], r:0, f:'Dokumentasjonen skal kunne vises til myndighetene.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder opplæringen', sp:[
        { q:'Hvorfor er det ikke nok med truckbevis for å kjøre trygt på et nytt lager?', a:['Beviset dekker det generelle, men ikke stedets trucker, gulv, trafikk og farer','Det er nok','Fordi beviset er gammelt','Fordi lager er like'], r:0, f:'Intern opplæring dekker det lokale.' },
        { q:'Hvorfor er truck regulert strengere enn mange andre maskiner?', a:['Truck er involvert i mange alvorlige arbeidsulykker','Fordi den er dyr','Fordi den er rask','Den er ikke det'], r:0, f:'Høy risiko gir strenge krav.' },
        { q:'Hva kan konsekvensen bli hvis en bedrift lar ansatte uten opplæring kjøre truck?', a:['Økt ulykkesrisiko og pålegg eller bøter fra Arbeidstilsynet','Ingenting','Mer effektiv drift','Lavere kostnader på sikt'], r:0, f:'Arbeidsgiveren har ansvaret.' },
        { q:'Hva er sammenhengen mellom kompetansebeviset og internkontrollen i bedriften?', a:['Internkontrollen skal sikre at bare de med riktig opplæring bruker trucken','Ingen sammenheng','Beviset erstatter internkontrollen','Internkontroll gjelder bare papir'], r:0, f:'Begge er en del av HMS-arbeidet.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Min truckplan', q:'Lag en plan for hvordan du skal bli en trygg truckfører i løpet av Vg2.', punkter:[
        'Hvilke truckklasser skal du lære?',
        'Hva kan du allerede, og hva må du øve mer på?',
        'Hvilke øvelser i Truck-seksjonen vil du gjøre?',
        'Hva vil du spørre om når du begynner i praksis?',
        'Hvordan vet du at du er klar for prøven?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Arbeidsgiverens ansvar og prosedyrer',
    kort: 'Internkontroll, skriftlige prosedyrer, opplæring, kontroll og dokumentasjon – og hvordan en god prosedyre for truck ser ut.',
    bok: 'Læreboka 9.2 (s. 216–220)',
    mal: ['forklare hva arbeidsgiveren skal gjøre når ansatte bruker truck','beskrive hva en god arbeidsprosedyre inneholder','forklare hvorfor avvik og uhell skal brukes til å forbedre prosedyrene'],
    punkter: [
      'Reglene for truck står i en forskrift til <b>arbeidsmiljøloven</b>. Bedriften skal ha et <b>internkontrollsystem</b> for HMS.',
      'Fordi truck gir stor fare for skade, skal arbeidsgiveren lage <b>skriftlige prosedyrer</b> for bruk, kontroll og vedlikehold.',
      'Arbeidsgiveren skal <b>gi opplæring</b> i prosedyrene, <b>kontrollere</b> at de følges, <b>dokumentere</b> resultatene og <b>forbedre</b> prosedyrene etter uhell og avvik.',
      'En god prosedyre svarer på: <b>Hva</b> gjelder det? <b>Hvem</b> har ansvar? <b>Hvor</b> gjelder den? <b>Hvorfor</b> finnes den? <b>Hvordan</b> skal jobben gjøres? <b>Når</b> gjelder den?',
      'Arbeidsgiveren skal også sørge for <b>sakkyndig kontroll</b> av truckene og kunne vise dokumentasjonen til myndighetene.',
      '<b>Du</b> har plikt til å følge prosedyrene, gjøre kontrollene og melde avvik.',
      'Reglene gjelder også den som driver for seg selv uten ansatte.'
    ],
    ndla: [N.kontroll1, N.kontroll2, N.atTruck],
    arbeidsbok: 'Oppgavene om arbeidsgivers ansvar i kapittel 9',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Prosedyren som ingen leste', tekst:['I en perm på kontoret står en prosedyre for truck. Den er sju år gammel. Ingen har lest den.','En prosedyre som ingen kjenner, er bare papir.','En god arbeidsplass snakker om rutinene – og forbedrer dem sammen.'], sporsmal:['Hva gjør at folk faktisk følger en rutine?','Hvordan kan du bidra til at rutinene blir bedre?'], handling:'Finn en prosedyre eller sjekkliste i praksisbedriften eller på skolen. Er den oppdatert?' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: ansvar og prosedyrer', kort:[
        ['Internkontroll','Bedriftens system for å følge HMS-regelverket.'],
        ['HMS','Helse, miljø og sikkerhet.'],
        ['Prosedyre','Skriftlig beskrivelse av hvordan en jobb skal gjøres.'],
        ['Arbeidsbeskrivelse','Annet ord for prosedyre.'],
        ['Avvik','Noe som ikke er som det skal være.'],
        ['Sakkyndig kontroll','Årlig kontroll av truck utført av en godkjent kontrollør.'],
        ['Dokumentasjon','Skriftlig bevis på at noe er gjort.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Arbeidsgiverens ansvar', sp:[
        { q:'Hvilken lov hører reglene om truck under?', a:['Arbeidsmiljøloven','Vegtrafikkloven alene','Opplæringsloven','Matloven'], r:0, f:'De står i en forskrift til arbeidsmiljøloven.' },
        { q:'Hva skal arbeidsgiveren lage fordi truck gir stor fare for skade?', a:['Skriftlige prosedyrer','En reklameplakat','En ny logo','Ingenting'], r:0, f:'Prosedyrene er en del av internkontrollen.' },
        { q:'Hvem skal sørge for årlig sakkyndig kontroll av trucken?', a:['Arbeidsgiveren','Truckføreren','Kunden','Leverandøren av godset'], r:0, f:'Arbeidsgiveren har ansvaret.' },
        { q:'Hva skal skje med prosedyrene etter et uhell?', a:['De skal vurderes og forbedres','De skal kastes','Ingenting','De skal låses inn'], r:0, f:'Uhell gir læring.' },
        { q:'Hva er din plikt som truckfører?', a:['Følge prosedyrene, gjøre kontrollene og melde avvik','Lage alle prosedyrene','Kontrollere sjefen','Ingenting'], r:0, f:'Du har et selvstendig ansvar.' },
        { q:'Hva svarer «Hvem» i en prosedyre på?', a:['Hvem som har ansvar for hva','Hvem som eier bedriften','Hvem som er kunde','Hvem som kom først'], r:0, f:'Tydelig ansvar er viktig.' }
      ]},
      { type:'order', id:'t2-o1', nivaa:2, tittel:'Bygg en prosedyre', instr:'Sett delene i en god prosedyre i en fornuftig rekkefølge.', steg:[
        'Hva: navnet på prosedyren',
        'Hvem: hvem som har ansvar for hva',
        'Hvor: hvor prosedyren gjelder',
        'Hvorfor: hva prosedyren skal forebygge',
        'Hvordan: arbeidsbeskrivelsen steg for steg',
        'Når: når prosedyren gjelder, og hvilken regel den bygger på'
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Ansvar i praksis', sp:[
        { q:'Det finnes ingen prosedyre for lading av truckbatterier på lageret. Hva gjør du?', a:['Sier fra til leder eller verneombud og foreslår at en blir laget','Lader slik du vil','Slutter å lade','Ingenting'], r:0, f:'Manglende prosedyre er et avvik.' },
        { q:'Arbeidstilsynet ber om dokumentasjon på opplæring og kontroller. Hvem må kunne vise den fram?', a:['Arbeidsgiveren','Truckføreren alene','Kunden','Ingen'], r:0, f:'Din kontrollbok er en del av dokumentasjonen.' },
        { q:'Du ser at en kollega ikke gjør daglig kontroll. Hva er riktig?', a:['Si fra vennlig til kollegaen og eventuelt leder','Ignorere det','Gjøre det for ham hver dag uten å si noe','Ta bilde og legge det ut'], r:0, f:'Alle har ansvar for sikkerheten.' },
        { q:'Prosedyren sier at feil på bremsene skal rettes før trucken brukes. Bremsene er svake. Hva gjør du?', a:['Parkerer trucken, merker den og melder feilen','Kjører forsiktig','Kjører til lunsj','Låner en annen uten å si fra'], r:0, f:'Feil på brems, styring og spaker stopper bruken.' },
        { q:'Hvorfor skal prosedyren si hvor den gjelder?', a:['Så alle vet om den gjelder inne, ute eller i hele området','For at den skal bli lang','Det er ikke viktig','For å vise kartet'], r:0, f:'Tydelighet hindrer misforståelser.' },
        { q:'Du har ideer til en bedre prosedyre for lasting. Hva gjør du?', a:['Foreslår endringen til leder eller verneombud','Gjør det på din måte uten å si fra','Holder det for deg selv','Skriver om prosedyren selv uten å si noe'], r:0, f:'Forbedringer skal gjøres sammen.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder systemet', sp:[
        { q:'Hvorfor er det ikke nok at arbeidsgiveren har skrevet prosedyrer?', a:['De må også læres bort, følges opp og forbedres','Det er nok','Fordi ingen leser','Fordi de alltid er feil'], r:0, f:'Internkontroll er et system, ikke en perm.' },
        { q:'Hvordan kan avviksmeldinger gjøre et lager tryggere?', a:['De viser hvor det nesten går galt, så årsaken kan fjernes før noen skades','De gjør ingenting','De fyller arkivet','De brukes til å straffe'], r:0, f:'Nesten-ulykker er gratis lærdom.' },
        { q:'Hva er risikoen hvis ansatte er redde for å melde avvik?', a:['Farer blir skjult, og ulykker kan skje','Ingen risiko','Færre feil','Mer effektivitet'], r:0, f:'En god kultur gjør det trygt å si fra.' },
        { q:'Hvorfor gjelder truckreglene også for en som driver alene?', a:['Faren er den samme, uansett om du har ansatte eller ikke','Det gjør de ikke','For å gi mer papirarbeid','Fordi alene-bedrifter er farlige'], r:0, f:'Sikkerheten gjelder alle.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Skriv en prosedyre', q:'Skriv en kort prosedyre for én jobb med truck, for eksempel lading av batteri eller lossing ved rampe. Bruk Hva–Hvem–Hvor–Hvorfor–Hvordan–Når.', punkter:[
        'Hva heter prosedyren?',
        'Hvem har ansvar for hva?',
        'Hvor og når gjelder den?',
        'Hvorfor trengs den?',
        'Hvordan skal jobben gjøres, steg for steg?'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Daglig, ukentlig og årlig kontroll',
    kort: 'Hva du sjekker før bruk og hver uke, hvem som gjør årskontrollen, og hva du gjør når du finner en feil.',
    bok: 'Læreboka 9.2 og 9.3 (s. 220–226)',
    mal: ['gjennomføre daglig kontroll av en truck og skrive den i kontrollboka','forklare hva som kommer i tillegg ved ukentlig kontroll','vite hvem som har ansvar for årskontrollen og hva du gjør ved feil'],
    punkter: [
      '<b>Daglig kontroll</b> før bruk: hjul og dekk, bremser, styring, gafler, mast og kjeder, betjeningsspaker, lekkasjer, lys, horn og sikkerhetsbelte. Følg bedriftens sjekkliste.',
      '<b>Ukentlig kontroll</b>: i tillegg batteri eller væskenivåer, smøring, stramming av kjeder og sprik på gaflene.',
      'Skriv resultatet i <b>kontrollboka</b> eller skjemaet, sammen med dato og timeteller, og <b>signer</b>.',
      '<b>Årskontroll</b>: Trucken skal ha <b>sakkyndig kontroll minst hver 12. måned</b> av en godkjent kontrollør. Arbeidsgiveren skal bestille den i tide.',
      'Finner du en feil: <b>Skriv den ned</b> og <b>meld fra</b> til nærmeste leder. Feil på <b>bremser, styring eller spaker</b>: Trucken skal ikke brukes før feilen er rettet.',
      'Merk trucken tydelig hvis den ikke skal brukes, så ingen andre tar den.'
    ],
    ekstra: PRAKSIS,
    ndla: [N.kontroll1, N.kontroll2, N.viktig],
    arbeidsbok: 'Oppgavene om kontroll av truck i kapittel 9',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Rutine redder', tekst:['De fleste dager finner du ingenting galt ved daglig kontroll.','Men den ene dagen bremsen er dårlig, er det kontrollen som gjør at ingen blir skadet.','Rutiner virker best når du gjør dem hver gang – også de kjedelige dagene.'], sporsmal:['Hvilke rutiner hopper du lettest over?','Hvordan kan du gjøre kontrollen til en vane?'], handling:'Gjør daglig kontroll på en truck neste gang du har praksis, og skriv den i kontrollboka.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: kontroll', kort:[
        ['Daglig kontroll','Kontroll føreren gjør før trucken tas i bruk.'],
        ['Ukentlig kontroll','Utvidet kontroll første gang trucken brukes i uka.'],
        ['Årskontroll','Sakkyndig kontroll minst hver 12. måned.'],
        ['Kontrollbok','Bok eller skjema der kontrollene skrives inn.'],
        ['Timeteller','Måler hvor mange timer trucken har vært i bruk.'],
        ['Gaffelsprik','At gaflene har bøyd seg fra hverandre.'],
        ['Betjeningsspaker','Spakene som styrer løft, senk og tilt.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Kontrollene', sp:[
        { q:'Når skal du gjøre daglig kontroll?', a:['Før du tar trucken i bruk','Etter arbeidsdagen','En gang i måneden','Når du har tid'], r:0, f:'Før bruk, hver dag.' },
        { q:'Hvor ofte skal trucken ha sakkyndig kontroll?', a:['Minst hver 12. måned','Hver dag','Hvert femte år','Aldri'], r:0, f:'Årskontroll av godkjent kontrollør.' },
        { q:'Hvor skriver du resultatet av den daglige kontrollen?', a:['I kontrollboka eller skjemaet','På en lapp i lomma','Ingen steder','På trucken med tusj'], r:0, f:'Og signerer.' },
        { q:'Hva gjør du hvis bremsene er dårlige?', a:['Bruker ikke trucken før feilen er rettet','Kjører forsiktig','Kjører fort for å teste','Sier ingenting'], r:0, f:'Feil på bremser stopper bruken.' },
        { q:'Hvem utfører årskontrollen?', a:['En godkjent sakkyndig kontrollør','Truckføreren','Kunden','Lærlingen'], r:0, f:'Arbeidsgiveren bestiller den.' },
        { q:'Hva sjekker du på gaflene?', a:['Sprekker, sprik og at de er låst','Fargen','Om de er rene for støv','Ingenting'], r:0, f:'Skadde gafler kan svikte.' }
      ]},
      { type:'sort', id:'t3-s1', nivaa:2, tittel:'Daglig eller ukentlig?', instr:'Sorter kontrollpunktene etter når de typisk sjekkes. (Bedriftens sjekkliste kan ha flere.)', kat:['Daglig','Ukentlig i tillegg'], items:[
        ['Bremser',0,'Sjekkes hver gang.'],
        ['Styring',0,'Sjekkes hver gang.'],
        ['Betjeningsspaker',0,'Sjekkes hver gang.'],
        ['Hjul og dekk',0,'Sjekkes hver gang.'],
        ['Smøring',1,'Typisk ukentlig.'],
        ['Stramming av kjeder',1,'Typisk ukentlig.'],
        ['Sprik på gaflene',1,'Typisk ukentlig.'],
        ['Batterivæske og -tilstand',1,'Typisk ukentlig.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Kontroll i praksis', sp:[
        { q:'Ved daglig kontroll ser du olje under trucken. Hva gjør du?', a:['Skriver det i kontrollboka, melder fra og bruker ikke trucken før det er vurdert','Tørker opp og kjører','Kjører uten å si noe','Venter til neste uke'], r:0, f:'Lekkasje kan bety feil på hydraulikken.' },
        { q:'Årskontrollen gikk ut for en måned siden. Hva gjør du?', a:['Melder fra – trucken skal ikke brukes uten gyldig kontroll','Bruker den som vanlig','Bruker den bare litt','Skriver ny dato selv'], r:0, f:'Arbeidsgiveren må bestille kontroll.' },
        { q:'Hornet virker ikke. Hva gjør du?', a:['Skriver det ned og melder fra. Bruk etter bedriftens regler, eller vent til det er fikset','Ingenting – hornet er ikke viktig','Tuter med munnen','Kjører fortere'], r:0, f:'Hornet er et sikkerhetsutstyr.' },
        { q:'Du har funnet en feil og meldt den. Hva gjør du med trucken?', a:['Merker den tydelig så ingen andre tar den','Lar den stå uten merking','Gjemmer nøkkelen og sier ingenting','Kjører den til verkstedet uten å si fra'], r:0, f:'Merking hindrer at andre bruker den.' },
        { q:'Hvorfor skriver du timetelleren i kontrollboka?', a:['Den viser hvor mye trucken er brukt, og brukes til å planlegge service','For moro skyld','For å vise hvor flink du er','Det trengs ikke'], r:0, f:'Service skjer etter timer.' },
        { q:'Det er travelt, og leder sier dere skal hoppe over daglig kontroll i dag. Hva svarer du?', a:['At kontrollen er påbudt og tar kort tid, så du gjør den','Ok','Du hopper over i hele uka','Ingenting'], r:0, f:'Kontrollen er en del av jobben.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder kontrollene', sp:[
        { q:'Hvorfor er det tre nivåer av kontroll (daglig, ukentlig, årlig)?', a:['Ulike feil oppdages på ulike måter – noen ser du hver dag, andre krever grundig fagkontroll','Det er bare byråkrati','For å bruke tid','Det er ett nivå'], r:0, f:'Lagene utfyller hverandre.' },
        { q:'Hvorfor er feil på bremser, styring og spaker så alvorlige?', a:['De styrer om trucken stopper, svinger og holder lasten – feil der kan gi ulykke med en gang','De er ikke alvorlige','Fordi de er dyre','Fordi de lager lyd'], r:0, f:'Derfor stoppes bruken.' },
        { q:'Hva sier det om en arbeidsplass hvis kontrollboka er tom i flere uker?', a:['At rutinene ikke følges, og at farer kan være oversett','At alt er perfekt','At trucken ikke brukes','Ingenting'], r:0, f:'Kontrollboka viser sikkerhetskulturen.' },
        { q:'Hvorfor skal arbeidsgiveren bestille årskontrollen før den går ut?', a:['Så trucken ikke må stå, og så den aldri brukes uten gyldig kontroll','For å spare penger','Det er ikke nødvendig','For å få rabatt'], r:0, f:'God planlegging.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Mandag morgen på lageret', intro:'Det er mandag morgen, og trucken skal brukes for første gang denne uka. Det står tre biler og venter. Kontrollboka viser at trucken ble brukt fredag uten merknader.', steg:[
        { q:'Hvilken kontroll gjør du?', valg:[
          { t:'Ukentlig kontroll, fordi trucken brukes for første gang denne uka', ok:true, f:'Ukentlig kontroll inkluderer også de daglige punktene.' },
          { t:'Ingen – den var fin fredag', ok:false, f:'Kontrollen skal gjøres før bruk.' },
          { t:'Bare ser på den raskt', ok:false, f:'Følg sjekklisten.' }
        ]},
        { q:'Du ser at den ene kjeden er slakkere enn den andre. Hva gjør du?', valg:[
          { t:'Skriver det i kontrollboka, melder fra og lar være å løfte tung last før det er vurdert', ok:true, f:'Ujevne kjeder kan gi skjev gaffel og svikt.' },
          { t:'Kjører som vanlig', ok:false, f:'Feilen må vurderes.' },
          { t:'Strammer den selv uten opplæring', ok:false, f:'Vedlikehold krever opplæring.' }
        ]},
        { q:'Bilene venter. Hva er den beste løsningen?', valg:[
          { t:'Bruke en annen kontrollert truck, eller gi beskjed om forsinkelse', ok:true, f:'Sikkerhet går foran tid.' },
          { t:'Bruke den feilaktige trucken likevel', ok:false, f:'Det kan gi ulykke.' },
          { t:'Bære godset', ok:false, f:'Stor risiko for belastningsskade.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Trafikkregler og merking på arbeidsplassen',
    figur: FIGUR.t4,
    kort: 'Interne trafikkregler, skille mellom gående og trucker, merking av kjøreveger og farlige steder, skilt – og sikker kjøring ved rampe og lastelem.',
    bok: 'Læreboka 9.2 (s. 221–224)',
    mal: ['forklare hvorfor arbeidsplassen skal ha trafikkregler for truck','tolke merking av kjøreveger, gangveger og farlige steder','kjøre trygt ved rampe, lastelem og kryss med dårlig sikt'],
    punkter: [
      'Der det brukes truck eller annet mobilt arbeidsutstyr, skal arbeidsgiveren lage <b>trafikkregler</b> som alle følger.',
      'Gående skal holdes <b>utenfor kjøreområdet</b> så langt det går. Må de være der, skal det være tiltak som beskytter dem.',
      '<b>Kjøreveger</b> merkes med sammenhengende striper, helst hvite eller gule. <b>Hindringer og farlige steder</b> merkes med <b>gule og sorte</b> (eller røde og hvite) <b>skråstriper</b>.',
      '<b>Skilt</b> viser påbud (for eksempel vernesko og hørselsvern), forbud og fare.',
      'I <b>kryss med dårlig sikt</b>: senk farten, stopp og se, bruk horn. Høye stabler kan skjule andre trucker.',
      '<b>Rampe og lastelem:</b> Bilen skal stå med parkeringsbrems og klosser, og lemmen skal ha god overlapp mot rampen før trucken kjører inn. En tilhenger som glir fra rampa, kan få trucken til å falle ned.',
      'Det er ikke lov å <b>frakte personer</b> på trucken uten innretning laget for det.'
    ],
    ndla: [N.viktig, N.feil, N.atTruck],
    arbeidsbok: 'Oppgavene om trafikkregler og merking i kapittel 9',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Den som går', tekst:['En sjåfør går fort over lasteområdet for å hente papirer. En truck rygger.','Truckføreren så ham ikke. Sjåføren trodde han ble sett.','Trafikkregler på lageret handler om å ta vare på hverandre – særlig dem som ikke kjører.'], sporsmal:['Hvem er mest utsatt på et lager med truck?','Hva kan du gjøre for at de skal være trygge?'], handling:'Tegn en enkel skisse av lasteområdet på skolen eller i praksis med kjøreveger og gangveger.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: trafikk og merking', kort:[
        ['Mobilt arbeidsutstyr','Arbeidsutstyr som kjører, for eksempel truck.'],
        ['Kjøreveg','Merket område der truck skal kjøre.'],
        ['Gangveg','Merket område for gående.'],
        ['Skråstriper','Gule og sorte striper som viser hindringer og farlige steder.'],
        ['Påbudsskilt','Blått skilt som viser hva du må bruke, for eksempel vernesko.'],
        ['Overlapp','At lastelemmen ligger godt inn på rampen.'],
        ['Hjulkloss','Kile foran hjulet som hindrer bilen i å rulle.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Trafikk og merking', sp:[
        { q:'Hvem skal lage trafikkregler for truck på arbeidsplassen?', a:['Arbeidsgiveren','Politiet','Kunden','Truckleverandøren'], r:0, f:'Arbeidsgiveren har ansvaret.' },
        { q:'Hvordan merkes hindringer og farlige steder?', a:['Med gule og sorte skråstriper','Med grønne prikker','Med blå bølger','De merkes ikke'], r:0, f:'Eventuelt røde og hvite striper.' },
        { q:'Hva viser et blått, rundt skilt med en sko?', a:['At vernesko er påbudt','At sko er forbudt','At det er skobutikk','At du skal løpe'], r:0, f:'Blå, runde skilt er påbud.' },
        { q:'Hva gjør du i et kryss med dårlig sikt?', a:['Senker farten, stopper og ser','Kjører fort gjennom','Lukker øynene','Rygger alltid'], r:0, f:'Bruk gjerne hornet.' },
        { q:'Hva skal bilen ha før trucken kjører inn i den fra rampen?', a:['Parkeringsbrems og hjulklosser, og lemmen skal ha god overlapp','Motoren i gang','Åpne vinduer','Ingenting'], r:0, f:'Ellers kan bilen gli fra rampa.' },
        { q:'Kan du sitte på gaflene for å bli kjørt til et annet sted?', a:['Nei, det er ikke lov','Ja, hvis det går sakte','Ja, inne på lageret','Ja, med hjelm'], r:0, f:'Personer skal ikke fraktes uten egnet innretning.' }
      ]},
      { type:'tf', id:'t4-tf', nivaa:2, tittel:'Sant eller usant', ps:[
        ['Kjøreveger for truck merkes med sammenhengende striper, helst hvite eller gule.', true, 'Det viser hvor trucken skal kjøre.'],
        ['Gående kan gå hvor de vil så lenge de har refleksvest.', false, 'Gående skal holdes utenfor kjøreområdet så langt det går.'],
        ['Høye stabler ved et kryss kan skjule andre trucker.', true, 'Derfor: stopp og se.'],
        ['En tilhenger uten klosser kan gli fra rampa når trucken kjører inn og ut.', true, 'Det har ført til at trucker har falt ned.'],
        ['Kjører du truck ut på offentlig veg, gjelder bare bedriftens egne regler.', false, 'Da gjelder vanlige trafikkregler.'],
        ['Skilt er bare pynt og trenger ikke følges.', false, 'Skilt viser påbud, forbud og fare.']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Trafikk i praksis', sp:[
        { q:'En sjåfør går rett over kjørevegen for å levere papirer. Du kommer med truck. Hva gjør du?', a:['Stopper, får øyekontakt og lar ham gå','Tuter og kjører videre','Kjører rundt ham i fart','Later som du ikke ser ham'], r:0, f:'Den gående er mest utsatt.' },
        { q:'Lasten er så høy at du ikke ser forover. Hva gjør du?', a:['Kjører baklengs og ser i kjøreretningen','Kjører forlengs og håper det går bra','Kjører fortere','Ber en kollega gå foran og vinke uten avtale'], r:0, f:'Du skal alltid se dit du kjører.' },
        { q:'Du ser at merkingen på gulvet er slitt bort ved et kryss. Hva gjør du?', a:['Melder det som avvik','Ignorerer det','Maler selv uten å si fra','Kjører fortere der'], r:0, f:'Merking er en del av trafikksikkerheten.' },
        { q:'Bilen ved rampa har ingen hjulklosser. Hva gjør du før du kjører inn?', a:['Sørger for at bilen er sikret med brems og klosser','Kjører forsiktig','Kjører fort så bilen ikke rekker å gli','Ingenting'], r:0, f:'En bil som glir, kan gi en alvorlig ulykke.' },
        { q:'En ny kollega vil ha skyss på gaflene til andre enden av lageret. Hva sier du?', a:['Nei, det er ikke lov og svært farlig','Ja, hvis han holder seg godt','Ja, hvis du kjører sakte','Ja, men bare én gang'], r:0, f:'Det har skjedd alvorlige ulykker.' },
        { q:'Hvorfor er det viktig å skille gangveg og kjøreveg?', a:['Påkjørsel av gående er en av de vanligste truckulykkene','Det ser ryddig ut','Det er ikke viktig','For å spare plass'], r:0, f:'Skille gir færre farlige møter.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder trafikken', sp:[
        { q:'Hva er det beste tiltaket mot kollisjoner i et kryss med høye reoler?', a:['Speil eller varsellys, merking, fartsgrense og regel om å stoppe','Flere trucker','Høyere fart så man kommer fort forbi','Ingen tiltak'], r:0, f:'Kombiner fysiske og organisatoriske tiltak.' },
        { q:'Hvorfor er trafikkregler på lageret arbeidsgiverens ansvar og ikke bare truckførerens?', a:['Arbeidsgiveren styrer hvordan arbeidsplassen er innredet og organisert','Fordi truckførere ikke kan reglene','Det er truckførerens ansvar alene','Fordi kunden bestemmer'], r:0, f:'Gode systemer gjør det lett å gjøre rett.' },
        { q:'Hva er den viktigste grunnen til at trucker faller ned fra rampa?', a:['Bilen eller tilhengeren er ikke sikret og glir fra rampa','Trucken er for liten','Det er for mye lys','Rampa er for lav'], r:0, f:'Sikring av bilen er avgjørende.' },
        { q:'Hvordan kan du som truckfører bidra til bedre trafikksikkerhet?', a:['Følge reglene, kjøre forutsigbart og melde farlige steder','Kjøre fort for å bli ferdig','Unngå å si fra','Bare tenke på egen jobb'], r:0, f:'Alle har en rolle.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:2, tittel:'Kartlegg trafikken', q:'Gå en runde på et lager eller lasteområde (eller bruk tegningen). Kartlegg trafikksikkerheten.', punkter:[
        'Hvor kjører trucken, og hvor går folk?',
        'Er kjøreveger og farlige steder merket?',
        'Hvor er sikten dårlig?',
        'Hvilke skilt finnes?',
        'Hva ville du forbedret først?'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Verneutstyr, varsling og ulykker',
    kort: 'Personlig verneutstyr og synlighetsklasser, verneombudets rolle, typiske truckulykker – og hvem som skal varsles ved en alvorlig ulykke.',
    bok: 'Læreboka 9.3 og 9.4 (s. 226–229)',
    mal: ['velge riktig personlig verneutstyr for arbeid med truck','forklare hvordan du varsler om fare og hvem som skal varsles ved en alvorlig ulykke','kjenne igjen typiske truckulykker og hvordan de kan forebygges'],
    punkter: [
      '<b>Personlig verneutstyr</b> skal være <b>CE-merket</b> og ha samsvarserklæring. Arbeidsgiveren skal stille det til rådighet.',
      '<b>Vernesko</b> er viktig: Påkjørsel av føtter er en av de vanligste skadene ved truck. <b>Hjelm</b> brukes der det er fare for fallende gjenstander, ut fra risikovurderingen.',
      '<b>Synlighetstøy</b> har tre klasser. Klasse 1 passer på godt opplyste lagre, klasse 2 i skumring og ved vegen, klasse 3 der trafikken er tett og rask.',
      'Ser du <b>fare for liv og helse</b>, skal du si fra til leder eller <b>verneombud</b>. Verneombudet kan <b>stanse arbeidet</b> til Arbeidstilsynet har vurdert saken.',
      'Typiske truckulykker: <b>påkjørsel</b> av gående, <b>kollisjon</b> med truck eller reol, <b>last som faller</b>, <b>velt</b> og <b>fall</b> fra rampe.',
      'Ved <b>alvorlig personskade eller dødsfall</b> skal arbeidsgiveren straks varsle <b>Arbeidstilsynet og politiet</b>. Ring <b>113</b> først hvis noen er skadet.',
      'Arbeidsgiveren skal også melde <b>yrkesskade til NAV</b>, så den skadde får rettighetene sine.'
    ],
    ekstra: VERN,
    ndla: [N.viktig, N.feil, N.navSkade],
    arbeidsbok: 'Oppgavene om verneutstyr og ulykker i kapittel 9',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Si fra', tekst:['Du ser at en reol heller, og at pallene på toppen står løst.','Det er lett å tenke at «noen andre har sikkert sagt fra».','Den som sier fra, kan være den som hindrer en ulykke.'], sporsmal:['Hva gjør det vanskelig å si fra?','Hvem kan du si fra til?'], handling:'Finn ut hvem som er verneombud på skolen eller i praksisbedriften din.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: vern og varsling', kort:[
        ['Personlig verneutstyr','Utstyr som beskytter den som bruker det, for eksempel vernesko.'],
        ['CE-merke','Viser at utstyret er erklært å oppfylle EUs krav.'],
        ['Synlighetsklasse','Klasse 1–3 som viser hvor godt synlighetstøyet syns.'],
        ['Verneombud','Ansatt som skal ivareta arbeidstakernes sikkerhet.'],
        ['Stanserett','Verneombudets rett til å stanse farlig arbeid.'],
        ['Yrkesskade','Skade som skjer i arbeidet.'],
        ['Arbeidstilsynet','Myndigheten som fører tilsyn med arbeidsmiljøet.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Vern og varsling', sp:[
        { q:'Hvilken skade er blant de vanligste ved truck?', a:['Påkjørsel av føtter','Brannskader','Kutt i fingrene','Hørselsskader'], r:0, f:'Derfor vernesko.' },
        { q:'Hva skal personlig verneutstyr være merket med?', a:['CE-merke','Logo fra butikken','Ingenting','Navnet ditt'], r:0, f:'Og ha samsvarserklæring.' },
        { q:'Hvem kan stanse farlig arbeid?', a:['Verneombudet','Kunden','En tilfeldig forbipasserende','Ingen'], r:0, f:'Til Arbeidstilsynet har vurdert saken.' },
        { q:'Hvem skal varsles ved en alvorlig arbeidsulykke?', a:['Arbeidstilsynet og politiet','Bare kunden','Ingen','Bare familien'], r:0, f:'Ring 112 først ved behov for hjelp.' },
        { q:'Hvem skal få melding om yrkesskade?', a:['NAV','Skatteetaten','Statens vegvesen','Kommunen'], r:0, f:'NAV sikrer rettighetene til den skadde.' },
        { q:'Hvilken synlighetsklasse er høyest?', a:['Klasse 3','Klasse 1','Klasse 2','Klasse 5'], r:0, f:'For tett og rask trafikk.' }
      ]},
      { type:'match', id:'t5-m1', nivaa:2, tittel:'Riktig vern', instr:'Koble situasjonen med riktig verneutstyr.', par:[
        ['Kjøre truck på et lager der lasten kan falle fra høye reoler','Hjelm og vernesko'],
        ['Jobbe på et godt opplyst lager med truck rundt deg','Synlighetstøy klasse 1'],
        ['Distribusjonssjåfør som parkerer ved en travel gate i skumringen','Synlighetstøy klasse 2'],
        ['Jobbe ved et trafikkuhell på en motorveg','Synlighetstøy klasse 3'],
        ['Kjøre truck i et støyende lagerområde','Hørselsvern']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Varsling i praksis', sp:[
        { q:'En kollega blir klemt mellom trucken og en reol og skader beinet alvorlig. Hva gjør du først?', a:['Stopper trucken, sikrer stedet og ringer 113','Ringer Arbeidstilsynet','Skriver avviksmelding','Ringer NAV'], r:0, f:'Liv og helse først. Arbeidsgiveren varsler deretter Arbeidstilsynet og politiet.' },
        { q:'Du ser at en reol er skadet etter en påkjørsel. Hva gjør du?', a:['Sperrer området, melder fra til leder og verneombud','Rygger unna og glemmer det','Retter den selv','Setter mer last på den'], r:0, f:'En skadet reol kan rase.' },
        { q:'Arbeidsgiveren gir deg ikke vernesko. Hva gjør du?', a:['Ber om det – arbeidsgiveren skal stille verneutstyr til rådighet','Kjøper selv og sier ingenting','Jobber uten','Slutter'], r:0, f:'Det er arbeidsgiverens plikt.' },
        { q:'En kollega går ved siden av trucken og holder lasten for at den ikke skal falle. Hva sier du?', a:['Stopp – det er farlig. Sikre lasten skikkelig i stedet','Det er smart','Gå fortere','Hold bedre'], r:0, f:'Det har ført til alvorlige klemskader.' },
        { q:'Verneombudet har stanset en jobb, men sjefen vil fortsette. Hva gjelder?', a:['Arbeidet står til Arbeidstilsynet har vurdert saken','Sjefen bestemmer','Kunden bestemmer','Det er opp til den som er sterkest'], r:0, f:'Stanseretten gjelder til Arbeidstilsynet har sagt sitt.' },
        { q:'Hvorfor skal NAV ha melding om en yrkesskade?', a:['Så den skadde får rettighetene sine etter folketrygdloven','For å straffe bedriften','For å få statistikk til avisa','Det skal de ikke'], r:0, f:'Yrkesskade gir egne rettigheter.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder sikkerheten', sp:[
        { q:'Hvorfor er påkjørsel av gående en så vanlig truckulykke?', a:['Truckføreren har dårlig sikt, og gående tror de blir sett','Fordi gående er uforsiktige alene','Fordi trucker er stille alltid','Det er ikke vanlig'], r:0, f:'Skille gående og truck er det beste tiltaket.' },
        { q:'Hva er forskjellen på tiltak som fjerner faren og verneutstyr?', a:['Å fjerne faren beskytter alle, verneutstyr er siste forsvar for den enkelte','Det er det samme','Verneutstyr er alltid best','Å fjerne faren er umulig'], r:0, f:'Verneutstyr kommer sist i tiltakshierarkiet.' },
        { q:'Hvorfor er det viktig å melde også nesten-ulykker?', a:['De viser farer før noen blir skadet','Det er ikke viktig','For å få skryt','For å fylle skjemaer'], r:0, f:'Nesten-ulykker er gratis lærdom.' },
        { q:'Hvorfor har verneombudet stanserett, men bare til Arbeidstilsynet har vurdert?', a:['Farlig arbeid skal stoppes raskt, men en uavhengig myndighet skal avgjøre saken','Fordi verneombudet er sjef','Fordi Arbeidstilsynet ikke stoler på noen','Det har ingen stanserett'], r:0, f:'Det balanserer sikkerhet og drift.' }
      ]},
      { type:'case', id:'t5-case', nivaa:3, tittel:'Case: Ulykke ved rampa', intro:'En truck har falt ned mellom rampa og en tilhenger på terminalen. Truckføreren sitter fast og har vondt i beinet. Tilhengeren har trillet en halv meter fra rampa.', steg:[
        { q:'Hva gjør du først?', valg:[
          { t:'Sikrer stedet så ingen andre kjører til, og ringer 113', ok:true, f:'Liv og helse først.' },
          { t:'Prøver å løfte trucken alene', ok:false, f:'Det kan gjøre skaden verre og skade deg.' },
          { t:'Ringer kunden', ok:false, f:'Det kan vente.' }
        ]},
        { q:'Hvem skal arbeidsgiveren varsle etterpå?', valg:[
          { t:'Arbeidstilsynet og politiet, og NAV med skademelding', ok:true, f:'Alvorlig personskade skal varsles.' },
          { t:'Ingen, hvis skaden ikke er livstruende', ok:false, f:'Alvorlig personskade skal varsles.' },
          { t:'Bare forsikringsselskapet', ok:false, f:'Myndighetene skal også varsles.' }
        ]},
        { q:'Hva var trolig årsaken, og hva bør endres?', valg:[
          { t:'Tilhengeren var ikke sikret. Bedriften bør ha rutine for brems, klosser eller rampelås før lasting', ok:true, f:'Finn årsaken og forebygg.' },
          { t:'Truckføreren var uheldig – ingenting å gjøre', ok:false, f:'Ulykker har årsaker som kan fjernes.' },
          { t:'Rampa var for høy – fjern rampa', ok:false, f:'Problemet var sikringen av tilhengeren.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Sikker håndtering av last med truck',
    kort: 'Tyngdepunkt mellom gaflene, stabile enheter, plukk og filming, klemtruck og klemkraft, stablestyrke – og hvordan du kjører med last.',
    bok: 'Læreboka 9.5 (s. 230)',
    mal: ['plassere lasten riktig på gaflene','kjøre trygt med last og ulike typer gods','bruke merkingen på godset, for eksempel klemkraft og stablebegrensning'],
    punkter: [
      'Plasser gaflene så lastens <b>tyngdepunkt er midt mellom gaflene</b>. Da velter ikke lasten til siden.',
      'Lasten skal være en <b>stabil, udelbar enhet</b> før du kjører med den. En pall med løse kolli skal filmes først.',
      'Er pallen ikke filmet ennå (for eksempel på vei til filmemaskinen): <b>lav fart og myke bevegelser</b>.',
      'Kjør med lasten <b>lavt</b> og masten <b>tiltet bakover</b>. Ser du ikke over lasten, <b>kjør baklengs</b>.',
      'Les <b>lastdiagrammet</b>: Trucken tåler mindre jo høyere du løfter og jo lenger ut lasten er.',
      '<b>Klemtruck</b>: Sjekk symbolet for største klemkraft på emballasjen før du klemmer.',
      '<b>Stablestyrke</b>: Den nederste kartongen skal ikke knekke sammen. Kartong mister styrke i fuktig miljø.',
      '<b>Ingen</b> skal gå ved siden av for å holde lasten, eller stå under hevet last.'
    ],
    ekstra: KAP6,
    ndla: [N.riktig, N.feil, N.tillegg, N.viktig],
    arbeidsbok: 'Oppgavene om sikker håndtering i kapittel 9',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Rolig er raskt', tekst:['Det er lett å tro at den som kjører fortest, er den beste truckføreren.','Men én pall som faller, koster mer tid enn hundre rolige turer.','De beste truckførerne kjører rolig, jevnt – og ser alltid dit de skal.'], sporsmal:['Hva betyr «proff» for deg som truckfører?','Hvordan kan du vise det på jobb?'], handling:'Se NDLA-filmene om riktig og feil kjøring, og skriv ned tre forskjeller.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: last på truck', kort:[
        ['Tyngdepunkt','Punktet der lastens vekt kan tenkes samlet.'],
        ['Udelbar enhet','Last som henger sammen og ikke kan skli fra hverandre.'],
        ['Lastdiagram','Viser hvor mye trucken tåler i ulike høyder og avstander.'],
        ['Lastsenter','Avstanden fra gaffelryggen til lastens tyngdepunkt.'],
        ['Tilte','Vippe masten fremover eller bakover.'],
        ['Klemtruck','Truck med klemmer i stedet for gafler.'],
        ['Klemkraft','Hvor hardt kolliet kan klemmes uten å bli skadet.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Last på truck', sp:[
        { q:'Hvor skal lastens tyngdepunkt være?', a:['Midt mellom gaflene','Helt ytterst på den ene gaffelen','Utenfor gaflene','Det spiller ingen rolle'], r:0, f:'Da velter ikke lasten til siden.' },
        { q:'Hvordan kjører du med last?', a:['Med lasten lavt og masten tiltet bakover','Med lasten høyt','Med masten tiltet fremover','Med gaflene skjevt'], r:0, f:'Lavt tyngdepunkt gir stabilitet.' },
        { q:'Hva gjør du hvis lasten skjuler sikten forover?', a:['Kjører baklengs','Kjører forlengs fort','Lener deg ut til siden','Lukker øynene'], r:0, f:'Du skal alltid se dit du kjører.' },
        { q:'Hva sjekker du før du bruker klemtruck?', a:['Symbolet for største klemkraft på emballasjen','Fargen på kolliet','Prisen','Ingenting'], r:0, f:'For hard klemming kan ødelegge varen.' },
        { q:'Hva viser lastdiagrammet?', a:['Hvor mye trucken tåler i ulike høyder og avstander','Hvor du skal kjøre','Hvem som eier trucken','Batteriet'], r:0, f:'Kapasiteten synker med høyden.' },
        { q:'Kan en kollega gå ved siden av og holde lasten?', a:['Nei, det er farlig','Ja, hvis lasten er lett','Ja, med hansker','Ja, med hjelm'], r:0, f:'Lasten må sikres skikkelig.' }
      ]},
      { type:'order', id:'t6-o1', nivaa:2, tittel:'Fra plukk til bil', instr:'Sett stegene i riktig rekkefølge for en plukket kundepall.', steg:[
        'Plukk varene i rekkefølgen plukklista sier, tungt nederst',
        'Sjekk at ingen kolli stikker utenfor pallen',
        'Kjør pallen rolig til filmemaskinen',
        'Film pallen så den blir en udelbar enhet',
        'Sett på etikett og sjekk at den er synlig',
        'Kjør pallen til lasteporten med lasten lavt'
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Håndtering i praksis', sp:[
        { q:'Pallen er ikke filmet ennå, og du skal kjøre den til filmemaskinen. Hva gjør du?', a:['Kjører sakte med myke bevegelser','Kjører fort for å bli ferdig','Løfter den høyt','Svinger skarpt'], r:0, f:'Løse kolli kan falle.' },
        { q:'Lasten veier nær det trucken tåler, og du skal opp i øverste hylle. Hva sjekker du?', a:['Lastdiagrammet for den høyden og det lastsenteret','Ingenting','Bare batteriet','Fargen på pallen'], r:0, f:'Kapasiteten synker med høyden.' },
        { q:'Kartongene nederst på pallen er myke etter å ha stått i fukt. Hva gjør du?', a:['Bygger om pallen eller setter den ikke i stabel','Stabler mer oppå','Kjører fort','Ingenting'], r:0, f:'Fuktig kartong mister stablestyrken.' },
        { q:'Gaflene er satt helt til venstre under pallen. Hva er risikoen?', a:['Lasten kan velte til siden','Ingen risiko','Trucken går fortere','Batteriet går tomt'], r:0, f:'Tyngdepunktet skal være midt mellom gaflene.' },
        { q:'Du skal løfte hvitevarer med klemtruck. Kolliet viser største klemkraft. Hva gjør du?', a:['Stiller inn klemkraften så den er innenfor grensen','Klemmer så hardt som mulig','Bruker gafler under i stedet uten pall','Ignorerer symbolet'], r:0, f:'Følg merkingen på godset.' },
        { q:'Du kjører i en nedoverbakke med last på motvektstruck. Hvordan kjører du?', a:['Med lasten vendt opp mot bakken (kjøre baklengs ned)','Med lasten først ned bakken','Fort','Med lasten høyt'], r:0, f:'Lasten skal peke oppover bakken, så den ikke sklir av og trucken ikke tipper.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder håndteringen', sp:[
        { q:'Hvorfor er en stabil, udelbar enhet så viktig ved truckkjøring?', a:['Løse kolli kan skli av ved oppbremsing eller sving og treffe folk','Det er ikke viktig','For at pallen skal se pen ut','For å spare film'], r:0, f:'Stabil last er tryggere og raskere å håndtere.' },
        { q:'Hva skjer med stabiliteten når du kjører med lasten hevet?', a:['Tyngdepunktet blir høyere, og trucken velter lettere i svinger','Ingenting','Den blir bedre','Trucken blir lettere å styre'], r:0, f:'Derfor kjører du med lasten lavt.' },
        { q:'Hvorfor er rolig kjøring ofte mer effektivt enn rask kjøring?', a:['Færre uhell, skader og omplukk sparer mer tid enn du tjener på fart','Det er ikke mer effektivt','Fordi trucken bruker mindre strøm','Fordi kunden liker det'], r:0, f:'Kvalitet og sikkerhet lønner seg.' },
        { q:'I en sak fra Arbeidstilsynet vippet en for liten truck fremover med en tung bunt. Hva var de viktigste feilene?', a:['Feil truck for lasten og ujevnt underlag – lastdiagram og underlag skulle vært sjekket','Ingen feil','Føreren var for høy','Bunten var for lett'], r:0, f:'Velg riktig truck og sjekk underlaget.' }
      ]},
      { type:'reflect', id:'t6-r1', nivaa:2, tittel:'Riktig og feil kjøring', q:'Se NDLA-filmene «Riktig truckkjøring med last» og «Feil kjøring med truck». Sammenlign.', punkter:[
        'Hvilke feil så du i filmen om feil kjøring?',
        'Hva gjorde føreren riktig i den andre filmen?',
        'Hvilke av feilene har du sett i virkeligheten?',
        'Hva er det viktigste du tar med deg?',
        'Hva vil du øve mer på i Truck-seksjonen?'
      ]}
    ]
  }
  ]
});
})();
