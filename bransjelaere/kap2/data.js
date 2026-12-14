/* =====================================================================
   KAPITTELDATA – Bransjelære kap 2 Lover, regler, forsikringsordninger og yrkesetiske normer
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk),
   NDLA-emnene «Lover og regler», «Forsikring» og «Yrkesetikk», Lovdata og Skatteetaten.
   Ingenting er kopiert fra bøkene. De etiske dilemmaene er egne, ikke bokas.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift, samme som i kap 1).
   UB-spor: valgfrie oppgaver der elever med ungdomsbedrift bruker sin egen bedrift.
   Merk: Trygdeavgiften er oppdatert til 2026-satsene (7,6 % lønn, 10,8 % næring).
   Læreboka oppgir 8,2 %, som var satsen fram til 2021.
   ===================================================================== */
(function(){
const NDLA_E = 'https://ndla.no/nb/e/bransjelare-tp-tol-vg2---ressurssamling/';
const NDLA_R = 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---ressurssamling/';
const N = {
  lover:      ['Lover og regler', NDLA_E + 'lover-og-regler/a0cc1fac59', 'Emne'],
  forsikring: ['Forsikring', NDLA_E + 'forsikring/483ec3a612', 'Emne'],
  etikk:      ['Yrkesetikk', NDLA_E + 'yrkesetikk/9c95f7712c', 'Emne'],
  lovforskr:  ['Lover og forskrifter', NDLA_R + 'lover-og-forskrifter/9ba5e31233', 'Fagstoff'],
  aml:        ['Arbeidsmiljøloven', NDLA_R + 'arbeidsmiljoloven/9927665912', 'Fagstoff'],
  amlkrav:    ['Krav i arbeidsmiljøloven', NDLA_R + 'krav-i-arbeidsmiljoloven/2dea56ca1e', 'Fagstoff'],
  ik:         ['Internkontrollforskriften', NDLA_R + 'internkontrollforskriften/4a81e69a6f', 'Fagstoff'],
  ikadr:      ['Grensen mellom internkontroll og ADR-regelverket', NDLA_R + 'grensen-mellom-internkontroll-og-adr-regelverket/76086e154e', 'Fagstoff'],
  utforelse:  ['Forskrift om utførelse av arbeid', NDLA_R + 'forskrift-om-utforelse-av-arbeid/3d7a37b128', 'Fagstoff'],
  vtl:        ['Vegtrafikkloven', NDLA_R + 'vegtrafikkloven/5b89d55981', 'Fagstoff'],
  trafikk:    ['Trafikkreglene', NDLA_R + 'trafikkreglene/2ef4db7ac3', 'Fagstoff'],
  forerkort:  ['Førerkortforskriften', NDLA_R + 'forerkortforskriften/39f537de97', 'Fagstoff'],
  hviletid:   ['Regelverket rundt kjøre- og hviletid', NDLA_R + 'regelverket-rundt-kjore--og-hviletid/ab33996cc6', 'Fagstoff'],
  hviletidEOS:['Forskrift om kjøre- og hviletid i EØS', NDLA_R + 'forskrift-om-kjore--og-hviletid-i-eos/5f5bd44424', 'Fagstoff'],
  vtlOppg:    ['Hva har du lært om vegtrafikkloven?', NDLA_R + 'hva-har-du-lart-om-vegtrafikkloven/ef68ae6a10', 'Oppgave'],
  ikOppg:     ['Internkontrollforskriften – hva har du lært?', NDLA_R + 'internkontrollforskriften---hva-har-du-lart/3e7f3b9069', 'Oppgave'],
  skatt:      ['Skatteloven – skatt for bedrifter', NDLA_R + 'skatteloven---skatt-for-bedrifter/afe45bc645', 'Fagstoff'],
  folketrygd: ['Folketrygden', NDLA_R + 'folketrygden/a2615551f1', 'Fagstoff'],
  loyve:      ['Yrkestransportloven – løyvebestemmelsene', NDLA_R + 'yrkestransportloven---loyvebestemmelsene/fddbd623af', 'Fagstoff'],
  fellesskap: ['Fellesskapstillatelse – løyve for gods- og turvogn', NDLA_R + 'fellesskapstillatelse---loyve-for-gods--og-turvogn/449320534e', 'Fagstoff'],
  kjoretoy:   ['Kjøretøyforskriften', NDLA_R + 'kjoretoyforskriften/20ca87dea5', 'Fagstoff'],
  bruk:       ['Forskrift om bruk av kjøretøy (bruksforskriften)', NDLA_R + 'forskrift-om-bruk-av-kjoretoy-bruksforskriften/19c2dc21d5', 'Fagstoff'],
  ysk:        ['Yrkessjåførforskriften', NDLA_R + 'yrkessjaforforskriften/8d5ca2016f', 'Fagstoff'],
  vegfrakt:   ['Lov om vegfraktavtaler (vegfraktloven)', NDLA_R + 'lov-om-vegfraktavtaler-vegfraktloven/d51c2011d1', 'Fagstoff'],
  premiefond: ['Premiefond', NDLA_R + 'premiefond/5301a4ba57', 'Fagstoff'],
  indkoll:    ['Individuelle og kollektive forsikringer', NDLA_R + 'individuelle-og-kollektive-forsikringer/12e49bf25d', 'Fagstoff'],
  skadeliv:   ['Skade-, livs- og pensjonsforsikringer', NDLA_R + 'skade--livs--og-pensjonsforsikringer/08ed070efc', 'Fagstoff'],
  trafikkfors:['Trafikkforsikring', NDLA_R + 'trafikkforsikring/f74301dfdd', 'Fagstoff'],
  godsansvar: ['Godsansvarsforsikring', NDLA_R + 'godsansvarsforsikring/7d81bc026e', 'Fagstoff'],
  transportf: ['Transportforsikring', NDLA_R + 'transportforsikring/b0e0c36e00', 'Fagstoff'],
  bilfors:    ['Hva er en bilforsikring?', NDLA_R + 'hva-er-en-bilforsikring/f429759adc', 'Fagstoff'],
  forsOppg:   ['Hva har du lært om forsikring av kjøretøy og gods?', NDLA_R + 'hva-har-du-lart-om-forsikring-av-kjoretoy-og-gods/b0a40f165b', 'Oppgave'],
  reise:      ['Reiseforsikring', NDLA_R + 'reiseforsikring/40a8bfa540', 'Fagstoff'],
  pensjon:    ['Pensjonsforsikring', NDLA_R + 'pensjonsforsikring/985ee63661', 'Fagstoff'],
  ytelse:     ['Ytelsesbasert og innskuddsbasert pensjon', NDLA_R + 'ytelsesbasert-og-innskuddsbasert-pensjon/57456ccdb4', 'Fagstoff'],
  afp:        ['Avtalebaserte pensjonsforsikringer', NDLA_R + 'avtalebaserte-pensjonsforsikringer/d084892a15', 'Fagstoff'],
  indpensjon: ['Individuelle pensjonsforsikringer', NDLA_R + 'individuelle-pensjonsforsikringer/2d669b7316', 'Fagstoff'],
  krav:       ['Krav til ansatte og bedrifter i transportnæringen', NDLA_R + 'krav-til-ansatte-og-bedrifter-i-transportnaringen/100bd10b18', 'Fagstoff'],
  forberedt:  ['Å være forberedt', NDLA_R + 'a-vare-forberedt/ac8dd23901', 'Fagstoff'],
  lovlydig:   ['Normer for lovlydighet', NDLA_R + 'normer-for-lovlydighet/84775f05ac', 'Fagstoff'],
  omsorg:     ['Normer for å opptre omsorgsfullt', NDLA_R + 'normer-for-a-opptre-omsorgsfullt/1798df2fae', 'Fagstoff'],
  avtaler:    ['Normer for inngåtte avtaler', NDLA_R + 'normer-for-inngatte-avtaler/b6410ed822', 'Fagstoff'],
  arlighet:   ['Normer for ærlighet', NDLA_R + 'normer-for-arlighet/e4bfa13bf5', 'Fagstoff'],
  hoflighet:  ['Normer for høflighet', NDLA_R + 'normer-for-hoflighet/1f7be45068', 'Fagstoff'],
  respekt:    ['Normer for respektfull opptreden', NDLA_R + 'normer-for-respektfull-opptreden/3e661df8ed', 'Fagstoff'],
  aktsomhet:  ['Normer for aktsomhet i trafikken', NDLA_R + 'normer-for-aktsomhet-i-trafikken/b8ec719370', 'Fagstoff'],
  passasjer:  ['Prioritering av passasjergrupper', NDLA_R + 'prioritering-av-passasjergrupper/9c4920c014', 'Oppgave'],
  vinning:    ['Personlig vinning', NDLA_R + 'personlig-vinning/9befc1087b', 'Oppgave'],
  skjult:     ['Skjulte skader ved transport', NDLA_R + 'skjulte-skader-ved-transport/cade2e49d9', 'Oppgave'],
  etikkOppg:  ['Yrkesetikk – oppgaver', NDLA_R + 'yrkesetikk/c3cc78897a', 'Oppgave'],
  etikkLaert: ['Yrkesetikk – hva har du lært?', NDLA_R + 'yrkesetikk---hva-har-du-lart/66bbc1467a', 'Oppgave'],
  etiskDil:   ['Etisk dilemma', NDLA_R + 'etisk-dilemma/8d46ee8fce', 'Oppgave']
};

/* ---------- UB-spor: felles forklaring som vises over UB-oppgavene ---------- */
const UB = (tekst) => `<div class="panel" style="border-left:5px solid #f2b84b"><b>UB-spor (valgfritt).</b> Er du med i en ungdomsbedrift, bruker du <b>din egen bedrift</b> i denne oppgaven. Er du ikke med i UB, bruker du <b>Ryfylke Nærfrakt AS</b> fra kapitlet – eller en bedrift du selv kunne tenke deg å starte. ${tekst} <a href="/ungdomsbedrift/">Les mer om ungdomsbedrift →</a></div>`;

/* ---------- Forklaringstegninger (tema.figur) – egne SVG-er laget for TLLfluenseren ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const fSvg = (w, h, label, innhold) => `<svg viewBox="0 0 ${w} ${h}" ${S} role="img" aria-label="${label}"><rect width="${w}" height="${h}" fill="#ffffff"/>${innhold}</svg>`;
const boks = (x, y, w, h, fill, stroke, tekst, fs = 14, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;

const FIGUR = {
  t1: { tekst: 'Lovhierarkiet: Jo høyere opp regelen står, jo sterkere er den. Står to regler mot hverandre, vinner den som står høyest.',
    svg: fSvg(600, 300, 'Trapp med Grunnloven øverst, deretter alminnelige lover, provisoriske anordninger og forskrifter nederst',
      `${boks(200, 20, 200, 46, F.blaL, F.bla, 'Grunnloven', 16)}
       ${boks(150, 82, 300, 46, F.gulL, F.gul, 'Alminnelige lover (Stortinget)', 14)}
       ${boks(100, 144, 400, 46, F.gronnL, F.gronn, 'Provisoriske anordninger (regjeringen)', 14)}
       ${boks(50, 206, 500, 46, '#f4f4f4', F.gra, 'Forskrifter (departement, direktorat, kommune)', 14)}
       <path d="M570 240V40" stroke="${F.ink}" stroke-width="3"/><path d="M562 52l8-14 8 14" fill="${F.ink}"/>
       <text x="560" y="280" text-anchor="end" font-size="12" fill="${F.gra}">Pila viser hvilken regel som går foran</text>`) },
  t2: { tekst: 'Domstolene har tre nivåer. Er du uenig i dommen, kan saken ankes ett nivå opp.',
    svg: fSvg(600, 220, 'Tingrett, lagmannsrett og Høyesterett med piler for anke',
      `${boks(20, 80, 160, 56, F.gronnL, F.gronn, 'Tingretten')}
       ${boks(220, 80, 160, 56, F.gulL, F.gul, 'Lagmannsretten')}
       ${boks(420, 80, 160, 56, F.blaL, F.bla, 'Høyesterett')}
       <g stroke="${F.ink}" stroke-width="2" fill="none"><path d="M180 108h36M380 108h36"/></g>
       <path d="M208 102l10 6-10 6z M408 102l10 6-10 6z" fill="${F.ink}"/>
       <text x="200" y="70" text-anchor="middle" font-size="12" fill="${F.gra}">anke</text><text x="400" y="70" text-anchor="middle" font-size="12" fill="${F.gra}">anke</text>
       <text x="100" y="160" text-anchor="middle" font-size="12" fill="${F.gra}">første nivå</text>
       <text x="500" y="160" text-anchor="middle" font-size="12" fill="${F.gra}">siste ord</text>
       <text x="300" y="200" text-anchor="middle" font-size="13" fill="${F.ink}">Mange saker avgjøres også av forvaltningen (vedtak), uten domstol.</text>`) },
  t6: { tekst: 'Forsikringsprinsippet: Mange betaler litt hver inn i et premiefond. De få som får en skade, får erstatning fra fondet.',
    svg: fSvg(600, 280, 'Mange forsikringstakere betaler premie inn i et premiefond, og noen få får utbetalt erstatning',
      `${[0,1,2,3,4,5].map(i => `<circle cx="${50 + i * 36}" cy="60" r="14" fill="${F.blaL}" stroke="${F.bla}" stroke-width="2"/>`).join('')}
       <text x="140" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="${F.ink}">Mange betaler premie</text>
       <path d="M140 80v40" stroke="${F.ink}" stroke-width="2"/><path d="M134 112l6 10 6-10z" fill="${F.ink}"/>
       ${boks(60, 126, 300, 60, F.gulL, F.gul, 'Premiefond', 18, 800)}
       <path d="M360 156h70" stroke="${F.ink}" stroke-width="2"/><path d="M424 150l10 6-10 6z" fill="${F.ink}"/>
       ${boks(440, 126, 140, 60, F.rodL, F.rod, 'Få får erstatning', 13)}
       <path d="M210 186v34" stroke="${F.gra}" stroke-width="2" stroke-dasharray="5 4"/>
       <text x="210" y="240" text-anchor="middle" font-size="12" fill="${F.gra}">En liten del går til drift og fortjeneste for selskapet</text>`) }
};

TLL.registrer({
  id: 'bl-kap2',
  fag: 'Bransjelære',
  nr: 2,
  tittel: 'Lover, regler, forsikringsordninger og yrkesetiske normer',
  kortTittel: 'Lover, forsikring og etikk',
  oppsett: 'fokus',
  ingress: 'Hvorfor vi har lover, hvordan de henger sammen og tolkes, hvilke lover du møter i jobben, hvordan du opptrer etisk – og hvilke forsikringer og pensjonsordninger som gjelder i transport og logistikk. Elever med ungdomsbedrift kan bruke sin egen bedrift i UB-sporet.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'gjøre rede for sentrale lover og regler innenfor person- og godstransport, logistikk og løfteoperasjoner og beskrive forsikringsordninger i faget' },
    { kode: 'TOL02-01 · Bransjelære', tekst: 'reflektere over og følge yrkesetiske normer' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster (se transport-logistikk-lofteoperasjoner/felles/README.md):
     lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Avatarvideo kommer. */
  fastePoster: {
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:2',
    spill: '/spill/kjapt/?k=bl-kap2',
    ovelsesbank: false
  },
  exitTicket: [
    'Forklar med egne ord hva lovhierarkiet er, og hva som skjer hvis en forskrift og en lov sier forskjellige ting.',
    'En transportør skader 10 kg gods på en tur i Norge. Hvorfor får eieren kanskje ikke hele verdien dekket, og hva kunne eieren gjort for å få det?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    // KUN egenprodusert materiell her (f.eks. egne lysark).
    presentasjon: 'https://gamma.app/docs/Lover-regler-forsikringsordninger-og-yrkesetiske-normer-4y8dltm0yibv55n',
    laerebok: 'Bransjelære, kapittel 2 (s. 47–76)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 2 (oppgave 2.1 og utover)',
    ndlaEmne: N.lover[1],
    ndlaEmneNavn: 'Emnet «Lover og regler» på NDLA (se også «Forsikring» og «Yrkesetikk»)'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Rettsregler og lovhierarkiet',
    figur: FIGUR.t1,
    kort: 'Hvorfor samfunnet trenger rettsregler, hvordan arbeidslivets regler vokste fram, og hvilken regel som er sterkest.',
    bok: 'Læreboka 2.1 og 2.2 (s. 48–50)',
    mal: ['forklare hvorfor et samfunn trenger rettsregler','beskrive hvordan lover og tariffavtaler i arbeidslivet vokste fram','sette lover og forskrifter i riktig rekkefølge i lovhierarkiet'],
    punkter: [
      'Et samfunn trenger <b>rettsregler</b> for å beskytte arbeidstakere, forbrukere og miljøet, for å skaffe skatteinntekter til veier, skoler og sykehus, og for at konkurransen skal være rettferdig.',
      'Bryter du eller bedriften en rettsregel, får det en <b>sanksjon</b>: forenklet forelegg for små brudd, bot for større brudd og fengsel for grove brudd. I verste fall må bedriften legges ned.',
      'Du har selv <b>plikt til å kjenne reglene</b>. «Jeg visste det ikke» er ingen unnskyldning.',
      'Da fabrikkene kom på 1800-tallet, bestemte eierne alt i arbeidsavtalene. Svaret ble <b>vernelover</b> fra staten og <b>fagforeninger</b>. LO kom i 1899 og arbeidsgiverforeningen (i dag NHO) i 1900. Sammen lager de <b>tariffavtaler</b> om lønn og arbeidsvilkår.',
      '<b>Justitia</b> er symbolet for lov og rett: sverdet (reglene håndheves), vekta (vi dømmes når vi bryter dem) og bind for øynene (alle er like for loven).',
      'Lovene finner du gratis på <b>Lovdata</b> (lovdata.no).',
      '<b>Lovhierarkiet</b> fra sterkest til svakest: Grunnloven → alminnelige lover (vedtatt av Stortinget) → provisoriske anordninger (regjeringen når Stortinget ikke er samlet) → forskrifter.',
      'En <b>forskrift</b> er detaljerte regler som et departement, et direktorat eller en kommune lager med hjemmel i en lov. Forskrifter fra Kongen i statsråd kalles <b>kongelige resolusjoner</b>, og kommunale forskrifter kalles <b>vedtekter</b>.'
    ],
    ndla: [N.lovforskr, N.lover],
    arbeidsbok: '2.12, 2.13, 2.21',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Regler som gjør deg fri', tekst:['Det kan føles som om regler bare stopper deg. Men tenk på trafikken uten regler: ingen ville turt å kjøre.','Regler gjør at du kan stole på andre – at sjåføren i motsatt kjørefelt holder seg på sin side, at sjefen betaler lønna, at kunden betaler regningen.','En god fagarbeider kan reglene så godt at de sitter i ryggmargen. Da har du hodet ledig til å gjøre jobben godt.'], sporsmal:['Hvilken regel i hverdagen din er du egentlig glad for at finnes?','Når har du opplevd at noen brøt en regel, og hvordan påvirket det andre?'], handling:'Skriv ned én regel fra jobb eller skole som du synes er unødvendig, og finn ut hvorfor den finnes.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: rettsregler', kort:[
        ['Rettsregel','Regel som samfunnet håndhever, og som det følger en sanksjon av å bryte.'],
        ['Sanksjon','Reaksjonen når du bryter en rettsregel: forenklet forelegg, bot eller fengsel.'],
        ['Forenklet forelegg','En bot for små lovbrudd som du kan vedta på stedet, for eksempel i en fartskontroll.'],
        ['Tariffavtale','Avtale om lønn og arbeidsvilkår mellom en arbeidsgiverorganisasjon og en fagforening.'],
        ['Lovdata','Nettstedet der alle norske lover og forskrifter ligger gratis.'],
        ['Lovhierarkiet','Rangeringen av reglene: Grunnloven, lover, provisoriske anordninger, forskrifter.'],
        ['Grunnloven','Fundamentet for alle andre regler i Norge.'],
        ['Alminnelig lov','Skriftlig regel som Stortinget har vedtatt.'],
        ['Provisorisk anordning','Regel som regjeringen kan gi når Stortinget ikke er samlet.'],
        ['Forskrift','Detaljerte regler som forvaltningen lager med hjemmel i en lov.'],
        ['Kongelig resolusjon','Forskrift som er gitt av Kongen i statsråd.'],
        ['Vedtekt','Forskrift som er gitt av en kommune.'],
        ['Justitia','Symbolet for lov og rett, med sverd, vekt og bind for øynene.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Hva er rettsregler?', sp:[
        { q:'Hva skiller en rettsregel fra en vanlig vane?', a:['Det følger en sanksjon av å bryte den','Den er alltid muntlig','Den gjelder bare for bedrifter','Den kan bare brukes i retten'], r:0, f:'Rettsregler håndheves av samfunnet. Bryter du dem, får du en sanksjon.' },
        { q:'Hvilken regel er sterkest i lovhierarkiet?', a:['Forskrift om bruk av kjøretøy','Arbeidsmiljøloven','Grunnloven','En kommunal vedtekt'], r:2, f:'Grunnloven er fundamentet og går foran alle andre regler.' },
        { q:'Hvem vedtar de alminnelige lovene?', a:['Regjeringen','Stortinget','Statens vegvesen','Kommunestyret'], r:1, f:'Alminnelige lover vedtas av Stortinget.' },
        { q:'Hva kaller vi en forskrift som en kommune har laget?', a:['Kongelig resolusjon','Provisorisk anordning','Tariffavtale','Vedtekt'], r:3, f:'Kommunale forskrifter kalles vedtekter.' },
        { q:'Hvor finner du norske lover og forskrifter på nettet?', a:['Lovdata','Altinn','Brønnøysundregistrene','NAV'], r:0, f:'Lovdata har alle lover og forskrifter gratis.' },
        { q:'Hva symboliserer bindet for øynene til Justitia?', a:['At dommerne er trøtte','At alle er like for loven','At loven er hemmelig','At straffen er streng'], r:1, f:'Bindet viser at retten skal være upartisk.' }
      ]},
      { type:'order', id:'t1-o1', nivaa:1, tittel:'Lovhierarkiet', instr:'Sett reglene i rekkefølge fra sterkest (øverst) til svakest.', steg:[
        'Grunnloven','Alminnelige lover','Provisoriske anordninger','Forskrifter'
      ], f:'En regel høyere opp går foran en regel lenger ned.' },
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Rettsregler i praksis', sp:[
        { q:'En sjåfør i Ryfylke Nærfrakt blir tatt i fartskontroll og sier at han ikke så skiltet. Hva gjelder?', a:['Han slipper unna fordi han ikke visste det','Han har selv plikt til å kjenne reglene og får sanksjon','Bedriften må betale for ham','Saken går rett til Høyesterett'], r:1, f:'Alle har plikt til å sette seg inn i reglene som gjelder.' },
        { q:'Hvilken sanksjon er vanlig ved en liten fartsovertredelse?', a:['Fengsel','Forenklet forelegg','Tap av løyve for bedriften','Ingen reaksjon'], r:1, f:'Små brudd gir ofte forenklet forelegg som kan vedtas på stedet.' },
        { q:'Detaljreglene om lastsikring står ikke i vegtrafikkloven selv. Hvor står de?', a:['I Grunnloven','I en tariffavtale','I en forskrift med hjemmel i vegtrafikkloven','I bedriftens etiske retningslinjer'], r:2, f:'Stortinget overlater detaljene til forvaltningen, som lager forskrifter.' },
        { q:'Hvorfor lager Stortinget ofte rammelover og lar forvaltningen skrive forskrifter?', a:['Fordi forskrifter er gratis','For å slippe å vedta detaljerte regler selv, og fordi fagfolk kjenner detaljene','Fordi forskrifter ikke trenger å følges','Fordi Grunnloven forbyr detaljer i lover'], r:1, f:'Forskrifter gir detaljregler med samme rettsvirkning som om Stortinget hadde vedtatt dem.' },
        { q:'Hvorfor ble fagforeninger og arbeidsgiverforeninger viktige på slutten av 1800-tallet?', a:['For å lage trafikkregler','Fordi eierne alene bestemte arbeidsvilkårene, og partene trengte å forhandle','For å drive forsikringsselskaper','For å kontrollere skatten'], r:1, f:'Organisasjonene skulle forhandle fram tariffavtaler i stedet for at eierne dikterte alt.' },
        { q:'Hvilken av disse er IKKE et interessefelt samfunnet trenger rettsregler for?', a:['Rettferdig konkurranse','Vern av arbeidstakere og miljø','At alle skal like den samme musikken','Skatteinntekter til felles tjenester'], r:2, f:'Rettsregler skal sikre viktige samfunnsinteresser – ikke smak.' }
      ]},
      { type:'tf', id:'t1-tf', nivaa:2, tittel:'Sant eller usant: regler og sanksjoner', ps:[
        ['En forskrift kan gå foran en lov hvis forskriften er nyere.', false, 'En regel lavere i hierarkiet kan ikke sette til side en regel høyere opp.'],
        ['Alvorlige lovbrudd kan føre til at en bedrift må legges ned.', true, 'Sanksjonene kan bli så store at bedriften ikke kan drive videre.'],
        ['Tariffavtaler forhandles mellom arbeidsgiverorganisasjoner og fagforeninger.', true, 'Det er partene i arbeidslivet som avtaler lønn og vilkår.'],
        ['Lovene på Lovdata koster penger for vanlige folk.', false, 'Lover og forskrifter er gratis tilgjengelige.'],
        ['En forskrift har samme rettsvirkning som om Stortinget hadde vedtatt regelen.', true, 'Derfor må forskrifter følges like nøye som lover.'],
        ['Regjeringen kan gi provisoriske anordninger når Stortinget ikke er samlet.', true, 'Det er en sjelden, men viktig mulighet.']
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder reglene', sp:[
        { q:'En kommune vedtar en vedtekt som strider mot en lov Stortinget har vedtatt. Hva gjelder?', a:['Vedtekten, fordi kommunen er nærmest','Loven, fordi den står høyere i lovhierarkiet','Den som er nyest','Den som er strengest'], r:1, f:'Lex superior: regelen på høyest nivå går foran.' },
        { q:'Ryfylke Nærfrakt vil spare penger ved å droppe en sikkerhetsrutine som forskriften krever. Daglig leder sier: «Det er bare en forskrift, ikke en lov.» Hva er riktig vurdering?', a:['Han har rett – forskrifter er frivillige','Forskriften er like bindende som en lov, og bruddet kan gi sanksjoner og omdømmetap','Det går bra så lenge ingen blir skadet','Bedriften kan velge mellom lov og forskrift'], r:1, f:'Forskrifter er rettsregler. Brudd gir sanksjoner og svekker tilliten.' },
        { q:'Hvorfor er det viktig for en transportbedrift å følge med på endringer i regelverket?', a:['Fordi regler endres, og bedriften er ansvarlig for å følge de nye reglene','Fordi gamle regler alltid går foran','Fordi kundene skriver lovene','Det er ikke viktig'], r:0, f:'Samfunnet blir mer spesialisert, og regelverket endres stadig. Uvitenhet fritar ikke.' },
        { q:'Hva er den beste forklaringen på hvorfor tariffavtaler ikke kan gi dårligere vilkår enn loven?', a:['Fordi tariffavtaler alltid er nyere','Fordi lovens minstekrav gjelder uansett hva partene avtaler','Fordi fagforeningene bestemmer over Stortinget','Fordi tariffavtaler står over Grunnloven'], r:1, f:'Loven setter minstekrav. Avtaler kan gi bedre vilkår, men ikke dårligere.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Uten regler?', q:'Tenk deg en dag på en godsterminal uten noen regler – ingen arbeidstid, ingen trafikkregler for truck, ingen krav til verneutstyr. Beskriv hva som kunne skjedd, og forklar hvorfor samfunnet har valgt å lage rettsregler.', punkter:[
        'Minst to ting som kunne gått galt for de ansatte',
        'Minst én ting som kunne gått galt for kundene eller miljøet',
        'Hvorfor det må finnes sanksjoner når regler brytes',
        'Hva fagforeninger og tariffavtaler betyr for arbeidstakerne'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Tolkning av regler og rettsapparatet',
    figur: FIGUR.t2,
    kort: 'Hva som gjelder når regler kolliderer, hvordan uklare regler tolkes, hvordan en lov blir til, og domstolenes tre nivåer.',
    bok: 'Læreboka 2.3 (s. 50–52)',
    mal: ['bruke de tre tolkningsreglene når to regler sier forskjellig','nevne rettskildene som brukes når en regel er uklar','beskrive hvordan en lov blir til og hvordan domstolene er bygd opp'],
    punkter: [
      'Når to regler gir forskjellig svar, brukes tre tolkningsregler: <b>lex superior</b> (høyere regel går foran lavere), <b>lex specialis</b> (spesialregel går foran generell regel) og <b>lex posterior</b> (ny lov går foran gammel).',
      'Gjennom <b>EØS-avtalen</b> har Norge tatt inn mange EU-regler, for eksempel reglene om kjøre- og hviletid. EØS-reglene skal gå foran norske regler som strider mot dem.',
      'Er en regel uklar, bruker vi <b>rettskildene</b>: selve loven, lovforarbeidene, rettspraksis (dommer), forvaltningspraksis, sedvanerett og reelle hensyn.',
      '<b>Slik blir en lov til:</b> Et utvalg utreder saken og skriver en NOU → saken sendes på høring → departementet lager en proposisjon → Stortinget vedtar loven.',
      '<b>Rettsapparatet</b> er politiet, påtalemyndigheten og domstolene. Domstolene har tre nivåer: <b>tingretten → lagmannsretten → Høyesterett</b>. En dom kan ankes ett nivå opp.',
      'Mange saker avgjøres av forvaltningen gjennom <b>vedtak</b>, for eksempel når Statens vegvesen gir eller nekter et løyve.',
      '<b>Sedvanerett:</b> En praksis som er fulgt fast og regelmessig over lang tid, kan bli en rettsregel selv om den ikke er skrevet ned.',
      'Gir verken lov eller sedvane svar, ser domstolen på <b>lovens formål</b>. Arbeidsmiljøloven skal verne arbeidstakerne, så ved tvil tolkes den til fordel for dem.'
    ],
    ndla: [N.lovforskr, N.lover],
    arbeidsbok: '2.6',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Å tåle at noen er uenige', tekst:['Rettssystemet er bygd for at folk skal kunne være uenige på en ordnet måte. Du får si din sak, den andre får si sin, og en nøytral dommer avgjør.','Taper du, kan du anke. Men til slutt må alle godta avgjørelsen.','Det samme gjelder på jobben: Det er lov å være uenig, men måten du er uenig på, avgjør om du blir tatt på alvor.'], sporsmal:['Hvordan reagerer du når noen avgjør noe du er uenig i?','Hva hjelper deg å si fra på en måte som gjør at andre lytter?'], handling:'Neste gang du er uenig i noe, prøv å si: «Jeg ser det annerledes fordi …» – og gi én grunn.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: tolkning og domstoler', kort:[
        ['Lex superior','Regelen som står høyest i lovhierarkiet, går foran.'],
        ['Lex specialis','En spesialregel går foran en generell regel.'],
        ['Lex posterior','En ny lov går foran en gammel lov.'],
        ['EØS-avtalen','Avtalen som gjør at mange EU-regler også gjelder i Norge.'],
        ['Rettskilder','Det vi bruker for å finne ut hva som er gjeldende rett: lov, forarbeider, dommer, praksis, sedvane og reelle hensyn.'],
        ['Lovforarbeider','Dokumentene som ble skrevet før loven ble vedtatt, for eksempel NOU og proposisjon.'],
        ['NOU','Norges offentlige utredninger – et utvalg utreder en sak før en ny lov.'],
        ['Proposisjon','Departementets forslag til Stortinget om en ny lov eller lovendring.'],
        ['Rettspraksis','Tidligere dommer, særlig fra Høyesterett, som viser hvordan reglene skal forstås.'],
        ['Sedvanerett','Uskrevet praksis som er fulgt fast og lenge, og som har fått rettskraft.'],
        ['Anke','Å be et høyere domstolsnivå se på saken på nytt.'],
        ['Forvaltningsvedtak','En avgjørelse fra et offentlig organ, for eksempel om løyve.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Tolkningsregler og domstoler', sp:[
        { q:'Hva betyr «lex specialis»?', a:['En ny lov går foran en gammel','En spesialregel går foran en generell regel','Grunnloven går foran alt','Den strengeste regelen gjelder'], r:1, f:'Den regelen som er laget for akkurat den situasjonen, går foran.' },
        { q:'Hva betyr «lex posterior»?', a:['En ny lov går foran en gammel lov','En forskrift går foran en lov','Den eldste loven gjelder','Kommunen bestemmer'], r:0, f:'Posterior betyr «senere». Den nyeste loven går foran.' },
        { q:'Hva er det laveste nivået i domstolene?', a:['Høyesterett','Lagmannsretten','Tingretten','Stortinget'], r:2, f:'Saken starter vanligvis i tingretten.' },
        { q:'Hva heter det når du ber et høyere domstolsnivå se på dommen på nytt?', a:['Å anke','Å forelegge','Å klage til NAV','Å forhandle'], r:0, f:'Du anker fra tingrett til lagmannsrett og videre til Høyesterett.' },
        { q:'Hva er en NOU?', a:['En type bot','En utredning som ofte kommer før en ny lov','En domstol','En forsikring'], r:1, f:'NOU står for Norges offentlige utredninger.' },
        { q:'Hvilken av disse er en rettskilde?', a:['Lovforarbeider','Reklame','Avisinnlegg','Sosiale medier'], r:0, f:'Forarbeidene forklarer hva lovgiveren mente med loven.' }
      ]},
      { type:'order', id:'t2-o1', nivaa:2, tittel:'Slik blir en lov til', instr:'Sett stegene i riktig rekkefølge.', steg:[
        'Regjeringen tar opp en sak','Et utvalg utreder saken og skriver en NOU','Utredningen sendes på høring til dem som berøres','Departementet lager en proposisjon','Stortinget behandler og vedtar loven'
      ], f:'Høringen gir de som berøres, mulighet til å si sin mening før Stortinget bestemmer.' },
      { type:'match', id:'t2-m1', nivaa:2, tittel:'Hvilken tolkningsregel?', instr:'Koble situasjonen med riktig regel.', par:[
        ['En lov og en forskrift sier forskjellig','Lex superior – loven går foran'],
        ['En generell regel for alle kjøretøy og en egen regel for tunge kjøretøy','Lex specialis – spesialregelen går foran'],
        ['En lov fra 1970 og en ny lov fra 2024 om det samme','Lex posterior – den nye loven går foran'],
        ['Loven er uklar, og ingen dom finnes','Se på lovens formål og reelle hensyn'],
        ['En EU-regel tatt inn gjennom EØS strider mot en eldre norsk regel','EØS-regelen skal gå foran']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Bruk tolkningsreglene', sp:[
        { q:'Vegtrafikkloven har en generell regel om fart. Det finnes en egen regel om lavere fartsgrense for tunge lastebiler. Hvilken gjelder for en lastebil?', a:['Den generelle','Den egne regelen for tunge kjøretøy','Den sjåføren velger','Ingen av dem'], r:1, f:'Lex specialis: spesialregelen går foran den generelle.' },
        { q:'Ryfylke Nærfrakt får avslag på søknad om løyve fra Statens vegvesen. Hva slags avgjørelse er dette?', a:['En dom fra tingretten','Et forvaltningsvedtak','En tariffavtale','En sedvane'], r:1, f:'Et offentlig organ har fattet et vedtak, uten at saken har vært i retten.' },
        { q:'En sjåfør er uenig i dommen fra tingretten. Hvor kan saken ankes?', a:['Til lagmannsretten','Rett til Høyesterett','Til Stortinget','Til arbeidsgiveren'], r:0, f:'Neste nivå etter tingretten er lagmannsretten.' },
        { q:'Arbeidsmiljøloven er uklar i en sak mellom sjåfør og arbeidsgiver. Hvordan tolkes den ved tvil?', a:['Til fordel for arbeidsgiveren','Til fordel for arbeidstakeren, fordi loven skal verne dem','Det avgjøres ved loddtrekning','Saken avvises'], r:1, f:'Lovens formål er å verne arbeidstakerne.' },
        { q:'Hvorfor gjelder reglene om kjøre- og hviletid likt i hele EØS?', a:['Fordi Norge har tatt dem inn gjennom EØS-avtalen','Fordi hvert land har laget like regler tilfeldig','Fordi de står i Grunnloven','De gjelder ikke i Norge'], r:0, f:'EØS-avtalen gjør at felles EU-regler også gjelder i Norge.' },
        { q:'Hva er sedvanerett?', a:['Regler i en ny forskrift','Uskrevet praksis som er fulgt fast og lenge, og som har fått rettskraft','En dom fra Høyesterett','En regel bedriften har skrevet selv'], r:1, f:'Praksisen må være konsekvent og regelmessig over lang tid.' }
      ]},
      { type:'tf', id:'t2-tf', nivaa:1, tittel:'Sant eller usant: rettsapparatet', ps:[
        ['Høyesterett er det øverste nivået i domstolene.', true, 'Høyesterett har det siste ordet.'],
        ['Alle saker må gjennom tingretten før de avgjøres.', false, 'Mange saker avgjøres av forvaltningen gjennom vedtak.'],
        ['Politiet og påtalemyndigheten er en del av rettsapparatet.', true, 'Rettsapparatet er politi, påtalemyndighet og domstoler.'],
        ['En høring betyr at saken behandles i Høyesterett.', false, 'En høring er når de som berøres av en ny lov, får si sin mening før den vedtas.'],
        ['Tidligere dommer kan brukes for å forstå hvordan en regel skal tolkes.', true, 'Det kalles rettspraksis.'],
        ['Lagmannsretten er nivået mellom tingretten og Høyesterett.', true, 'Tingrett → lagmannsrett → Høyesterett.']
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder tolkningen', sp:[
        { q:'En ny forskrift fra 2025 sier noe annet enn en lov fra 1990. Hvilken gjelder, og hvorfor?', a:['Forskriften, fordi den er nyest (lex posterior)','Loven, fordi lex superior går foran – forskriften står lavere','Den som gir minst kostnader','Begge gjelder like mye'], r:1, f:'Lex posterior gjelder mellom regler på samme nivå. Mellom lov og forskrift avgjør nivået.' },
        { q:'En godsterminal har i 30 år latt sjåfører vente gratis i kantina. Ny ledelse vil ta betalt. Hvorfor kan sjåførene ikke uten videre kreve at det fortsetter som sedvanerett?', a:['Fordi en praksis må være en rettslig forpliktelse som partene har følt seg bundet av, ikke bare en vane eller vennlighet','Fordi sedvanerett ikke finnes i Norge','Fordi 30 år er for kort tid','Fordi kantiner alltid er unntatt'], r:0, f:'Det kreves mer enn at noe har skjedd lenge. Partene må ha oppfattet det som en plikt.' },
        { q:'Hvorfor er høringen viktig før en ny lov blir vedtatt?', a:['Den gjør loven raskere å vedta','De som berøres, kan peke på problemer og konsekvenser før loven gjelder','Den erstatter Stortingets behandling','Den er bare en formalitet'], r:1, f:'En god høring gir bedre lover som fungerer i praksis.' },
        { q:'En sjåfør vant i lagmannsretten, men arbeidsgiveren anket til Høyesterett. Hvorfor kan dommen fra Høyesterett få betydning for andre bedrifter også?', a:['Fordi Høyesteretts dommer blir rettspraksis som andre domstoler følger','Fordi alle bedrifter må betale saksomkostningene','Fordi Høyesterett lager nye lover','Den får ikke betydning for andre'], r:0, f:'Høyesteretts tolkning blir en viktig rettskilde i senere saker.' }
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Uenighet om overtid', intro:'Lise kjører for Ryfylke Nærfrakt. Hun mener hun har krav på overtidsbetaling for ventetid på terminalen. Daglig leder er uenig og sier ventetid ikke er arbeid.', steg:[
        { q:'Hvor bør Lise begynne for å finne ut hva som gjelder?', valg:[
          { t:'Lese hva arbeidsmiljøloven, tariffavtalen og arbeidsavtalen sier om arbeidstid', ok:true, f:'Riktig. Hun starter med de skriftlige reglene som gjelder for henne.' },
          { t:'Spørre kollegaer hva de tror', ok:false, f:'Det kan gi gode tips, men det er ikke en rettskilde.' },
          { t:'Gå rett til Høyesterett', ok:false, f:'Saker starter ikke i Høyesterett.' }
        ]},
        { q:'Reglene er uklare. Hva kan hjelpe med å tolke dem?', valg:[
          { t:'Tidligere dommer om ventetid, forarbeidene og lovens formål', ok:true, f:'Riktig. Det er rettskildene.' },
          { t:'Hva daglig leder synes er rimelig', ok:false, f:'Den ene parten kan ikke alene avgjøre hva regelen betyr.' },
          { t:'Hva som er billigst for bedriften', ok:false, f:'Økonomi er ikke det som avgjør hva loven sier.' }
        ]},
        { q:'De blir ikke enige. Hva er en god neste fremgangsmåte?', valg:[
          { t:'Ta kontakt med tillitsvalgt eller fagforening, som kan hjelpe med forhandling før en eventuell rettssak', ok:true, f:'Riktig. De fleste uenigheter løses gjennom forhandlinger.' },
          { t:'Slutte å møte på jobb', ok:false, f:'Det kan gi grunnlag for oppsigelse og løser ikke saken.' },
          { t:'Legge ut saken på sosiale medier', ok:false, f:'Det skader relasjonen og omdømmet, og løser ikke saken.' }
        ]},
        { q:'Saken går til tingretten, og Lise taper. Hva kan hun gjøre?', valg:[
          { t:'Vurdere å anke til lagmannsretten', ok:true, f:'Riktig. Dommen kan ankes ett nivå opp.' },
          { t:'Be Stortinget endre dommen', ok:false, f:'Stortinget lager lover, men endrer ikke dommer.' },
          { t:'Ingenting – tingretten er siste nivå', ok:false, f:'Tingretten er første nivå.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Lovene du møter i jobben',
    kort: 'De viktigste lovene og forskriftene for yrkessjåfører og logistikkoperatører – og hvilke som gjelder hvor.',
    bok: 'Læreboka 2.4 (s. 52–53)',
    mal: ['nevne de viktigste lovene og forskriftene for yrkessjåfører og logistikkoperatører','forklare hva arbeidsmiljøloven, vegtrafikkloven, vegfraktloven og yrkestransportloven handler om','velge hvilke regler som gjelder i en konkret arbeidssituasjon'],
    punkter: [
      'Hvilke regler du må kunne, avhenger av hvor du jobber: på buss, på lastebil, på lager eller på terminal. Noen lover gjelder <b>alle</b>, for eksempel arbeidsmiljøloven, ferieloven, folketrygdloven og yrkesskadeforsikringsloven.',
      '<b>Arbeidsmiljøloven</b> skal gi et trygt arbeidsmiljø, regulerer arbeidstid og gir vern mot usaklig oppsigelse. Under den ligger blant annet <b>internkontrollforskriften</b> (HMS-systemet) og <b>forskrift om utførelse av arbeid</b> (bl.a. krav om dokumentert opplæring på truck og kran).',
      '<b>Vegtrafikkloven</b> er en rammelov. Detaljene står i forskrifter: trafikkreglene, førerkortforskriften, kjøretøyforskriften (tekniske krav), bruksforskriften (bl.a. lastsikring, vekt og dimensjoner) og forskriften om kjøre- og hviletid.',
      '<b>Grunnregelen for trafikk</b> (vegtrafikkloven § 3): Alle skal ferdes hensynsfullt og aktsomt, så det ikke oppstår fare eller skade, og uten å hindre annen trafikk unødig.',
      '<b>Yrkestransportloven</b> sier at du må ha <b>løyve</b> for å drive gods- eller persontransport mot betaling. <b>Yrkessjåførforskriften</b> krever <b>yrkessjåførkompetanse (YSK)</b>, som må fornyes hvert femte år.',
      '<b>Vegfraktloven</b> (ikke det samme som vegtrafikkloven) regulerer selve fraktavtalen: plikter og ansvar for avsender, fraktfører og mottaker, og hvor mye transportøren må betale hvis godset blir skadet.',
      '<b>ADR-forskriften</b> gjelder transport av farlig gods på offentlig vei. På et lukket område, som inne på terminalen, gjelder internkontrollforskriften.',
      'Andre lover du kan møte: <b>bilansvarsloven</b> (trafikkforsikring), <b>forurensningsloven</b>, <b>hittegodsloven</b> (gjenglemte ting på bussen), <b>kjøpsloven</b> og <b>forsikringsavtaleloven</b>.'
    ],
    ndla: [N.aml, N.amlkrav, N.ik, N.ikadr, N.utforelse, N.vtl, N.trafikk, N.forerkort, N.hviletid, N.hviletidEOS, N.kjoretoy, N.bruk, N.loyve, N.fellesskap, N.ysk, N.vegfrakt, N.skatt, N.vtlOppg, N.ikOppg, ['Tverrfaglig: Hvem bestemmer over arbeidsdagen din?', 'https://tllfluenseren.no/fellesfag/tverrfaglig/hvem-bestemmer/', 'Tverrfaglig']],
    arbeidsbok: '2.14',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Den profesjonelle sjåføren', tekst:['Kunder, politi og kolleger ser fort hvem som kan faget sitt. Det er ikke den som kjører fortest, men den som vet hva som gjelder – og gjør det riktig også når ingen ser på.','Å kunne regelverket gir deg trygghet. Du kan si nei til et oppdrag som bryter loven, og forklare hvorfor.','Ingen kan alle paragrafer utenat. Men en fagarbeider vet hvor svaret står, og slår det opp.'], sporsmal:['Hvilket regelverk føler du deg tryggest på i dag?','Hvor ville du sett etter svaret hvis du var usikker på en regel på jobb?'], handling:'Finn én forskrift på Lovdata som gjelder for yrket du ønsker deg, og les første paragraf.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: lovene i yrket', kort:[
        ['Arbeidsmiljøloven','Loven om arbeidsmiljø, arbeidstid og stillingsvern.'],
        ['Internkontrollforskriften','Forskriften om HMS-system i bedriften. Kalles også HMS-forskriften.'],
        ['Forskrift om utførelse av arbeid','Krav til bruk av arbeidsutstyr, f.eks. dokumentert opplæring på truck og kran.'],
        ['Vegtrafikkloven','Rammeloven for all trafikk på vei. Detaljene står i forskrifter.'],
        ['Rammelov','En lov med generelle regler, der detaljene står i forskrifter.'],
        ['Trafikkreglene','Forskrift med reglene alle trafikanter må følge.'],
        ['Bruksforskriften','Forskrift om bruk av kjøretøy, bl.a. lastsikring, vekt, dimensjoner og dekk.'],
        ['Kjøretøyforskriften','Tekniske krav til kjøretøy for å bli godkjent og registrert.'],
        ['Kjøre- og hviletid','Felles EØS-regler om hvor lenge en sjåfør kan kjøre og hvor lenge hen må hvile.'],
        ['Fartsskriver','Utstyr i tunge kjøretøy som registrerer kjøre- og hviletid.'],
        ['Yrkestransportloven','Krav om løyve for å drive gods- eller persontransport mot betaling.'],
        ['Løyve','Tillatelse fra myndighetene til å drive yrkestransport.'],
        ['YSK','Yrkessjåførkompetanse. Kreves for å kjøre tunge kjøretøy i yrket. Fornyes hvert femte år.'],
        ['Vegfraktloven','Loven om fraktavtaler: ansvar for avsender, fraktfører og mottaker.'],
        ['ADR-forskriften','Reglene for transport av farlig gods på offentlig vei.'],
        ['Hittegodsloven','Regler for hva som skal skje med ting folk har glemt eller mistet.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Hvilken lov handler om hva?', sp:[
        { q:'Hvilken lov regulerer arbeidstid og vern mot usaklig oppsigelse?', a:['Vegtrafikkloven','Arbeidsmiljøloven','Vegfraktloven','Hittegodsloven'], r:1, f:'Arbeidsmiljøloven handler om arbeidsmiljø, arbeidstid og stillingsvern.' },
        { q:'Hva krever yrkestransportloven for å drive godstransport mot betaling?', a:['Løyve','Truckførerbevis','Fagbrev i salg','Medlemskap i NHO'], r:0, f:'Løyvet er «billetten» inn i bransjen.' },
        { q:'Hva regulerer vegfraktloven?', a:['Fartsgrensene','Fraktavtalen og ansvaret for godset','Skatt for bedrifter','Førerkortklassene'], r:1, f:'Vegfraktloven handler om selve fraktavtalen – ikke trafikken.' },
        { q:'Hvor ofte må yrkessjåførkompetansen (YSK) fornyes?', a:['Hvert år','Hvert femte år','Hvert tiende år','Aldri'], r:1, f:'YSK fornyes med et etterutdanningskurs hvert femte år.' },
        { q:'Hva registrerer fartsskriveren?', a:['Kjøre- og hviletid','Drivstofforbruket','Vekten på lasten','Antall passasjerer'], r:0, f:'Fartsskriveren viser om reglene for kjøre- og hviletid er fulgt.' },
        { q:'Hvilken forskrift inneholder reglene om sikring av last?', a:['Førerkortforskriften','Bruksforskriften','Internkontrollforskriften','Yrkessjåførforskriften'], r:1, f:'Lastsikring står i forskrift om bruk av kjøretøy (bruksforskriften).' }
      ]},
      { type:'sort', id:'t3-s1', nivaa:2, tittel:'Hvem må kunne regelen?', instr:'Sorter regelverket etter hvem det er MEST relevant for. Noen lover gjelder alle.', kat:['Gjelder alle i bransjen','Mest for yrkessjåfører','Mest for lager og terminal'], items:[
        ['Arbeidsmiljøloven',0,'Gjelder alle arbeidstakere.'],
        ['Folketrygdloven',0,'Gjelder alle som tjener penger i Norge.'],
        ['Yrkesskadeforsikringsloven',0,'Alle arbeidsgivere må forsikre de ansatte.'],
        ['Forskrift om kjøre- og hviletid',1,'Gjelder sjåfører av tunge kjøretøy.'],
        ['Førerkortforskriften',1,'Handler om retten til å kjøre.'],
        ['Kjøretøyforskriften',1,'Tekniske krav til kjøretøyene.'],
        ['Kjøpsloven',2,'Relevant når lageret kjøper og selger varer.'],
        ['Forskrift om utførelse av arbeid (truck)',2,'Krav til opplæring på truck og annet arbeidsutstyr.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Hvilken regel gjelder her?', sp:[
        { q:'Ryfylke Nærfrakt skal ansette en ny lagermedarbeider som skal kjøre truck. Hvilket regelverk krever dokumentert opplæring?', a:['Vegfraktloven','Forskrift om utførelse av arbeid','Hittegodsloven','Yrkestransportloven'], r:1, f:'Forskriften krever dokumentert sikkerhetsopplæring for arbeidsutstyr som truck.' },
        { q:'En kunde mener at godset ble skadet under transporten. Hvilken lov avgjør ansvaret til transportøren?', a:['Vegfraktloven','Vegtrafikkloven','Arbeidsmiljøloven','Folketrygdloven'], r:0, f:'Vegfraktloven regulerer ansvar for skade på gods.' },
        { q:'En passasjer har glemt en sekk på bussen. Hvilken lov sier hva sjåføren skal gjøre?', a:['Forurensningsloven','Hittegodsloven','Kjøpsloven','Bilansvarsloven'], r:1, f:'Hittegodsloven har regler om gjenglemte ting.' },
        { q:'En truck med farlig gods kjører inne på et inngjerdet terminalområde. Hvilket regelverk gjelder der?', a:['ADR-forskriften','Internkontrollforskriften','Yrkestransportloven','Ingen regler'], r:1, f:'ADR gjelder på offentlig vei. På et lukket område gjelder HMS-reglene i internkontrollforskriften.' },
        { q:'Daglig leder vil starte busstransport i tillegg til godstransport. Hva må bedriften ha?', a:['Løyve for persontransport','Bare førerkort klasse B','En kollektiv forsikring','Ingen ting ekstra'], r:0, f:'Yrkestransportloven krever løyve også for persontransport mot betaling.' },
        { q:'En sjåfør kjører uten å ta pausene sine. Hvilket regelverk bryter han?', a:['Forskrift om kjøre- og hviletid','Vegfraktloven','Kjøpsloven','Hittegodsloven'], r:0, f:'Pauser og hvile er regulert i forskriften om kjøre- og hviletid.' }
      ]},
      { type:'fill', id:'t3-fill', nivaa:1, tittel:'Fyll inn: grunnregelen for trafikk', tekst:'Grunnregelen for trafikk står i [[vegtrafikkloven]] § 3. Den sier at alle skal ferdes [[hensynsfullt]] og være aktpågivende og varsom, så det ikke oppstår [[fare]] eller skade, og slik at annen trafikk ikke unødig blir [[hindret]].', ekstra:['vegfraktloven','raskt','forsinket','arbeidsmiljøloven'], f:'Grunnregelen gjelder alle trafikanter – også når ingen andre regler passer.' },
      { type:'tf', id:'t3-tf', nivaa:2, tittel:'Sant eller usant: lovene i yrket', ps:[
        ['Vegtrafikkloven og vegfraktloven er to navn på samme lov.', false, 'Vegtrafikkloven handler om trafikken. Vegfraktloven handler om fraktavtalen og godset.'],
        ['Reglene om kjøre- og hviletid er felles i EØS.', true, 'De bygger på EU-regler som Norge har tatt inn.'],
        ['Arbeidsmiljøloven gjelder både for sjåfører og lagerarbeidere.', true, 'Den gjelder alle arbeidstakere.'],
        ['Vegtrafikkloven inneholder alle detaljregler om skilt og dekk selv.', false, 'Den er en rammelov – detaljene står i forskrifter.'],
        ['Det er nok å ha førerkort for å kjøre lastebil i yrket.', false, 'Du trenger også yrkessjåførkompetanse (YSK).'],
        ['Kjøretøyforskriften har tekniske krav som må oppfylles for at et kjøretøy kan registreres.', true, 'Derfor må ombygginger godkjennes.']
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder regelverket', sp:[
        { q:'Kunden ber en sjåfør i Ryfylke Nærfrakt kjøre ekstra lenge for å rekke en levering, og tilbyr bonus. Hva er den beste vurderingen?', a:['Si ja, fordi kunden betaler','Si nei – reglene om kjøre- og hviletid gjelder uansett hva kunden vil, og bruddet kan gi bøter og ulykker','Si ja hvis ingen kontrollerer','Slå av fartsskriveren'], r:1, f:'Lovkrav kan ikke avtales bort. Hvile handler om sikkerheten til alle på veien.' },
        { q:'Hvorfor er arbeidsmiljøloven relevant også for en sjåfør som er alene i bilen hele dagen?', a:['Den er ikke relevant','Fordi bilen er arbeidsplassen, og loven gjelder arbeidstid, sikkerhet og helse der','Bare hvis sjåføren har passasjerer','Bare på terminalen'], r:1, f:'Arbeidsmiljøloven gjelder arbeidsplassen – også førerhuset.' },
        { q:'Ryfylke Nærfrakt skal kjøre en tur til Sverige. Hva endrer seg for erstatningen hvis godset blir skadet?', a:['Ingenting endrer seg','Internasjonale sendinger har lavere maksimal erstatning per kg enn sendinger i Norge','Hittegodsloven gjelder ikke i Sverige','Sjåføren trenger ikke YSK i utlandet'], r:1, f:'Vegfraktloven gir 8,33 SDR per kg for internasjonale sendinger og 17 SDR per kg innenlands.' },
        { q:'En ny lagerarbeider skal kjøre truck dagen etter at hen ble ansatt, uten opplæring. Hvem har ansvaret, og hva er riktig?', a:['Arbeidstakeren alene','Arbeidsgiveren må sørge for dokumentert opplæring før trucken brukes','Leverandøren av trucken','Ingen – det er en vanlig praksis'], r:1, f:'Arbeidsgiveren har ansvaret for at arbeidsutstyr bare brukes av folk med dokumentert opplæring.' }
      ]},
      { type:'reflect', id:'t3-r1', nivaa:2, tittel:'UB-spor: Regelverket for bedriften vår', vis: UB('Lag en oversikt over regelverket bedriften må følge.'), q:'Lag en oversikt over de viktigste lovene og forskriftene som gjelder for bedriften din (UB-en eller Ryfylke Nærfrakt). Skriv én setning om hvorfor hver regel er viktig for akkurat denne bedriften. Bruk gjerne NDLA-lenkene.', punkter:[
        'Minst fem lover eller forskrifter',
        'Minst én regel om arbeidsmiljø eller HMS',
        'Minst én regel om kjøp, salg, frakt eller kunder',
        'Én setning om hvorfor hver regel er viktig for bedriften',
        'Hvor dere finner reglene (f.eks. Lovdata eller NDLA)'
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'C-01', tittel: 'Etikk og yrkesetiske normer',
    kort: 'Hva etikk og yrkesetikk er, de ni yrkesetiske kravene i transport og logistikk, og hvorfor vi ikke skal bruke hersketeknikker.',
    bok: 'Læreboka 2.5 (s. 53–60)',
    mal: ['forklare forskjellen på «rett og galt» og «god skikk og bruk»','gi eksempler på de yrkesetiske kravene i transport og logistikk','kjenne igjen hersketeknikker og forklare hvorfor vi ikke skal bruke dem'],
    punkter: [
      '<b>Etikk</b> (gresk) og <b>moral</b> (latin) betyr begge «vane» eller «sedvane». Vi opptrer etisk når vi følger det samfunnet mener er <b>rett og galt</b>, og det som er <b>god skikk og bruk</b>.',
      'Bryter du normene, mister du og bedriften <b>tillit</b> og får dårlig <b>omdømme</b>. Alle bedrifter er avhengige av tillit i markedet.',
      '<b>Handlingsberedskap</b> betyr å ha tenkt gjennom på forhånd hva du skal gjøre. Kommer du først til en ulykke, har du plikt til å varsle, sikre stedet og hjelpe – det er lovfestet.',
      '<b>Yrkesetikk</b> er skikk og bruk i arbeidslivet. I transport og logistikk skal vi opptre: <b>ansvarlig for HMS</b>, <b>lovlydig</b>, <b>omsorgsfullt</b>, <b>presist</b> (holde avtaler), <b>redelig og lojalt</b>, <b>høflig</b>, <b>respektfullt</b>, <b>hensynsfullt og aktsomt</b> i trafikken og <b>i samsvar med kundens kvalitetskrav</b>.',
      '<b>Omsorg for godset</b> er lovfestet i vegfraktloven. Nekter mottakeren å ta imot godset, må transportøren ta vare på det og spørre vareeieren hva som skal skje.',
      '<b>Redelig:</b> Etter avtaleloven kan en avtale bli ugyldig hvis den ene parten bevisst lurer den andre. <b>Lojal:</b> Du skal ikke bruke jobben til å skaffe deg private fordeler. Mange bedrifter har <b>etiske retningslinjer</b>, for eksempel om å takke nei til gaver fra leverandører.',
      '<b>Høflig:</b> Smil, hils, ha øyekontakt, åpen kroppsholdning og tydelig stemme. Tilpass deg kunden – har kunden det travelt, er du rask.',
      '<b>Respektfull:</b> Ikke bruk de fem <b>hersketeknikkene</b> (Berit Ås): usynliggjøre, latterliggjøre, holde tilbake informasjon, «bare fordømme» (dobbeltstraff – uansett hva du gjør, er det feil) og påføre skyld og skam.'
    ],
    ndla: [N.etikk, N.krav, N.forberedt, N.lovlydig, N.omsorg, N.avtaler, N.arlighet, N.hoflighet, N.respekt, N.aktsomhet, N.etikkLaert],
    arbeidsbok: '2.11, 2.22, 2.23',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Ryktet ditt kommer før deg', tekst:['Transportbransjen er mindre enn du tror. Sjåfører, terminalfolk og kunder kjenner hverandre – og de husker hvem som var hyggelig, presis og ærlig.','Et godt rykte tar år å bygge og kan ødelegges på en dag.','Du bygger det i de små tingene: at du hilser, at du sier fra når du blir forsinket, at du innrømmer en feil.'], sporsmal:['Hva vil du at kolleger og kunder skal si om deg om fem år?','Hvilken liten vane kan du starte med allerede denne uka?'], handling:'Velg én av de ni yrkesetiske normene og gjør noe konkret med den på skolen eller jobben i morgen.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: etikk', kort:[
        ['Etikk','Reglene for hva som er rett og galt, og hva som er god skikk og bruk.'],
        ['Moral','Brukes ofte om det samme som etikk. Kommer fra latin og betyr sedvane.'],
        ['Yrkesetikk','Regler for skikk og bruk i arbeidslivet.'],
        ['Omdømme','Hva andre mener om deg eller bedriften.'],
        ['Handlingsberedskap','Evnen til å handle riktig fordi du har tenkt gjennom situasjonen på forhånd.'],
        ['Redelig','Ærlig – du lurer ikke andre.'],
        ['Lojal','Du handler til beste for arbeidsgiveren og bruker ikke jobben til private fordeler.'],
        ['Etiske retningslinjer','Skriftlige regler bedriften har laget for hvordan de ansatte skal oppføre seg.'],
        ['Hersketeknikk','Måte å skaffe seg makt over andre på ved å nedvurdere dem.'],
        ['Usynliggjøring','Når noen blir oversett, glemt eller «overkjørt».'],
        ['Latterliggjøring','Når noens innsats blir hånet eller ledd av.'],
        ['Tilbakeholding av informasjon','Når noen konsekvent ikke får den informasjonen andre får.'],
        ['Dobbeltstraff','«Bare fordømme» – uansett hva du gjør, er det feil.'],
        ['Påføre skyld og skam','Å få noen til å føle seg skyldige eller flaue, ofte ved å blottstille dem.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Hva er etikk?', sp:[
        { q:'Når opptrer vi etisk?', a:['Når vi følger reglene for rett og galt og god skikk og bruk','Når vi tjener mest mulig penger','Når ingen ser oss','Når vi gjør som venner sier'], r:0, f:'Etikk handler om både rett og galt og god skikk og bruk.' },
        { q:'Hva er yrkesetikk?', a:['Regler for skikk og bruk i arbeidslivet','Regler for skatt','En type forsikring','En domstol'], r:0, f:'Yrkesetikk er etikk i jobben.' },
        { q:'Hva skjer ofte når en bedrift bryter etiske normer?', a:['Den får bedre omdømme','Den mister tillit og får dårligere omdømme','Ingenting','Den får skattefradrag'], r:1, f:'Tillit og omdømme er avgjørende for å få oppdrag.' },
        { q:'Hva er handlingsberedskap?', a:['En type forsikring','Å ha tenkt gjennom på forhånd hva du skal gjøre i ulike situasjoner','Å ha mye verktøy i bilen','Å kunne alle lover utenat'], r:1, f:'Da er du klar til å handle riktig når noe skjer.' },
        { q:'Hvem har beskrevet de fem hersketeknikkene?', a:['Berit Ås','Justitia','Statens vegvesen','NHO'], r:0, f:'Sosialpsykologen Berit Ås beskrev de fem hersketeknikkene.' },
        { q:'Hva kaller vi det når noen blir oversett og glemt i et møte?', a:['Latterliggjøring','Usynliggjøring','Dobbeltstraff','Omdømme'], r:1, f:'Usynliggjøring er å bli bortglemt, forbigått eller «overkjørt».' }
      ]},
      { type:'match', id:'t4-m1', nivaa:2, tittel:'Hvilken norm viser situasjonen?', instr:'Koble situasjonen med den yrkesetiske normen den viser best.', par:[
        ['Bussen går nøyaktig kl. 09.00 slik ruta sier','Presis – holder inngåtte avtaler'],
        ['Sjåføren tar vare på godset når mottakeren ikke er hjemme','Omsorgsfull'],
        ['Selgeren forteller om feilene på den brukte bilen','Redelig'],
        ['Innkjøperen takker nei til gave fra en leverandør','Lojal mot arbeidsgiveren'],
        ['Sjåføren senker farten ved skolen selv om skiltet sier 50','Hensynsfull og aktsom'],
        ['Terminalarbeideren hilser og ser kunden i øynene','Høflig']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Normene i praksis', sp:[
        { q:'Et lager har ikke varen kunden har bestilt, men har en som ligner. Hva er riktig etter normen om presishet?', a:['Sende den som ligner uten å si noe','Gi kunden beskjed og la kunden velge','Sende ingenting og ikke si noe','Sende begge og fakturere begge'], r:1, f:'Kunden skal få nøyaktig det som er bestilt – eller selv få velge.' },
        { q:'En mottaker nekter å ta imot en pall. Hva krever omsorgsplikten i vegfraktloven?', a:['Sette pallen igjen på gata','Ta vare på godset og kontakte vareeieren for beskjed','Kaste godset','Selge det med en gang'], r:1, f:'Transportøren skal ta vare på godset og spørre hva som skal skje.' },
        { q:'På lunsjen ler noen kolleger hver dag av hvordan en ny lærling snakker. Hvilken hersketeknikk er dette?', a:['Usynliggjøring','Latterliggjøring','Tilbakeholding av informasjon','Lojalitet'], r:1, f:'Å håne eller le av noen er latterliggjøring.' },
        { q:'En skiftleder gir beskjeder om endringer til alle unntatt én ansatt. Hvilken hersketeknikk er dette?', a:['Tilbakeholding av informasjon','Høflighet','Dobbeltstraff','Omsorg'], r:0, f:'Å holde informasjon tilbake fra noen gjør dem usikre og maktesløse.' },
        { q:'Ryfylke Nærfrakt selger en gammel lastebil og vet at girkassa er dårlig, men sier ingenting. Hva kan skje?', a:['Ingenting – kjøper har selv ansvaret','Kjøperen kan kreve å heve avtalen fordi selgeren har vært uredelig','Bedriften får bonus','Kjøperen må betale mer'], r:1, f:'Avtaleloven: en avtale kan bli ugyldig når den ene parten bevisst lurer den andre.' },
        { q:'«Du er for stille i møtene – men når du sier noe, er det feil.» Hvilken hersketeknikk er dette?', a:['Dobbeltstraff (bare fordømme)','Usynliggjøring','Latterliggjøring','Høflighet'], r:0, f:'Uansett hva personen gjør, blir det kritisert.' }
      ]},
      { type:'tf', id:'t4-tf', nivaa:2, tittel:'Sant eller usant: yrkesetikk', ps:[
        ['Plikten til å hjelpe ved en trafikkulykke er lovfestet.', true, 'Du skal varsle, sikre skadestedet og hjelpe etter beste evne.'],
        ['Etiske normer gjelder bare når kunden ser deg.', false, 'Yrkesetikk handler om hvordan du opptrer hele tiden.'],
        ['En bussjåfør som kjører fem minutter før rutetiden, er presis.', false, 'Presis betyr nøyaktig til avtalt tid – ikke for tidlig og ikke for sent.'],
        ['Det kan være brudd på lojalitetsplikten å ta imot dyre gaver fra en leverandør.', true, 'Gaver kan påvirke valg du tar på vegne av arbeidsgiveren.'],
        ['Kroppsspråket ditt har ingen betydning for kunden.', false, 'Kunder reagerer både på det du sier og hvordan du står og ser ut.'],
        ['Grensene for hva som er akseptabelt, kan endre seg over tid.', true, 'Før var det vanlig å dumpe avfall i naturen. I dag er det forbudt.']
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder opptredenen', sp:[
        { q:'En sjåfør holder alltid avtalt tid, men er ofte frekk mot kundene. Hvorfor er det likevel et problem for bedriften?', a:['Det er ikke et problem så lenge tiden holdes','Fordi kvalitet og tillit handler om flere normer samtidig – også høflighet og respekt','Fordi sjåføren kjører for sakte','Fordi frekkhet er ulovlig'], r:1, f:'Kunden vurderer hele opplevelsen. Én sterk side veier ikke opp for en dårlig.' },
        { q:'Hvorfor lager mange bedrifter skriftlige etiske retningslinjer?', a:['Fordi det er påbudt i Grunnloven','Fordi det kan være vanskelig å se hvor grensen går, og retningslinjene gjør den tydelig for alle','For å slippe å følge loven','For å få lavere skatt'], r:1, f:'Retningslinjer gir felles svar på vanskelige gråsoner, for eksempel om gaver.' },
        { q:'En lærling sier: «Det er jo lovlig, så da er det greit.» Hva er den beste motforestillingen?', a:['Det stemmer alltid','Noe kan være lovlig, men likevel bryte god skikk og bruk og skade tilliten','Det som er lovlig, er alltid etisk','Etikk gjelder bare privat'], r:1, f:'Etikk handler om mer enn loven. Skikk og bruk påvirker omdømmet.' },
        { q:'Hvorfor kan hersketeknikker på en arbeidsplass også bli et sikkerhetsproblem?', a:['De kan ikke det','Folk som blir latterliggjort eller holdt utenfor, sier sjeldnere fra om feil og farer','Fordi de krever mer verneutstyr','Fordi de gir lavere lønn'], r:1, f:'Et godt HMS-arbeid krever at alle tør å si fra.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:2, tittel:'UB-spor: Våre etiske retningslinjer', vis: UB('Lag etiske retningslinjer for bedriften.'), q:'Lag 4–6 korte etiske retningslinjer for bedriften din (UB-en eller Ryfylke Nærfrakt). Hver retningslinje skal vise til en av de yrkesetiske normene, og gi et konkret eksempel på hva den betyr i praksis.', punkter:[
        'Minst fire retningslinjer',
        'Hver retningslinje er knyttet til en yrkesetisk norm (f.eks. redelig, presis, respektfull)',
        'Én retningslinje handler om gaver eller private fordeler',
        'Én retningslinje handler om hvordan dere behandler hverandre (ingen hersketeknikker)',
        'Et konkret eksempel for hver retningslinje'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-02', tittel: 'Etiske dilemmaer i yrket',
    kort: 'Når to gode hensyn står mot hverandre: Hvordan tenker du gjennom et dilemma, og hva gjør du?',
    bok: 'Læreboka 2.5 (s. 61–64)',
    mal: ['forklare hva et etisk dilemma er','vurdere ulike løsninger på et dilemma og konsekvensene for kunder, kolleger og bedriften','begrunne hva jeg selv ville gjort i et dilemma fra transport og logistikk'],
    punkter: [
      'Et <b>etisk dilemma</b> er en situasjon der du må velge mellom løsninger som alle har ulemper, eller der to gode hensyn står mot hverandre.',
      'Still deg fire spørsmål: <b>1)</b> Hva sier loven og avtalene? <b>2)</b> Hvem blir berørt? <b>3)</b> Hva er konsekvensene av hvert valg? <b>4)</b> Kunne jeg forklart valget mitt åpent til sjefen, kunden og familien?',
      'En <b>avtale går foran</b> et ønske. Har en passasjer kjøpt billett, har hen rett til transport. Den som ikke har billett ennå, har ikke den samme retten.',
      'Godset tilhører kunden. Å ta noe fra lasten, selv «bare en banan», er <b>tyveri fra kunden</b>.',
      'Gjør du en skade, skal du <b>si fra og gjøre opp for deg</b>. Å skjule en skade gjør at transportøren eller mottakeren kan få skylda.',
      'Ser du en kollega gjøre noe galt, er det ofte best å <b>si fra direkte først</b>. Hjelper ikke det, eller er saken alvorlig, sier du fra til leder. Det kalles å <b>varsle</b>, og arbeidsmiljøloven beskytter den som varsler på en forsvarlig måte.',
      'Det finnes ofte flere enn to løsninger. Den beste løsningen er den som følger <b>loven og avtalene</b> og samtidig tar vare på <b>tilliten</b> til kunder og kolleger.'
    ],
    ndla: [N.passasjer, N.vinning, N.skjult, N.etiskDil, N.etikkOppg, N.etikk],
    arbeidsbok: '2.22',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Mot til å si fra', tekst:['Det er lett å vite hva som er rett når du leser om det. Det er vanskeligere når det er kollegaen du spiser lunsj med som gjør noe galt.','Å si fra krever mot. Men å tie er også et valg – og det sier noe om hva du godtar.','Du trenger ikke være perfekt. Du trenger bare å være litt modigere enn i går.'], sporsmal:['Når har du latt være å si fra, og hvorfor?','Hva ville gjort det lettere for deg å si fra neste gang?'], handling:'Tenk ut én setning du kan bruke for å si fra på en vennlig måte, for eksempel: «Jeg blir litt ukomfortabel når …»' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: dilemmaer', kort:[
        ['Etisk dilemma','En situasjon der du må velge mellom løsninger som alle har ulemper.'],
        ['Konsekvens','Det som skjer som følge av et valg.'],
        ['Varsling','Å si fra om kritikkverdige forhold på arbeidsplassen til noen som kan gjøre noe med det.'],
        ['Transportvilkår','Busselskapets eller transportørens vilkår for reisen eller frakten.'],
        ['Masseavtale','Samme avtale for mange kunder, f.eks. en bussbillett. Billetten er beviset på avtalen.'],
        ['Skjult skade','En skade som ikke synes på emballasjen, men som oppdages når kunden pakker opp.'],
        ['Skadelapp','Merking av et kolli som forteller mottakeren at det kan være skadet.'],
        ['Erstatningsplikt','Plikten til å betale for skade eller tap du eller bedriften har skyld i.'],
        ['Omdømmetap','Når bedriften mister tillit og blir dårligere omtalt.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Hva er et dilemma?', sp:[
        { q:'Hva er et etisk dilemma?', a:['En situasjon der du må velge mellom løsninger som alle har ulemper','En vanlig arbeidsoppgave','En type forsikring','En lov om transport'], r:0, f:'I et dilemma finnes det ingen løsning uten ulemper.' },
        { q:'Hvem eier godset en transportør frakter?', a:['Transportøren','Sjåføren','Kunden (avsender eller mottaker)','Terminalen'], r:2, f:'Transportøren bare frakter godset for kunden.' },
        { q:'En kollega tar en brus fra en pall i lasten. Hva er dette?', a:['Helt greit hvis den er billig','Tyveri fra kunden','En fordel i jobben','Kundeservice'], r:1, f:'Også små ting fra lasten tilhører kunden.' },
        { q:'Du har skadet et kolli på terminalen. Hva er riktig å gjøre?', a:['Si fra og merke kolliet så mottakeren og transportøren vet om skaden','Sende det videre og håpe ingen merker det','Kaste kolliet','Skylde på sjåføren'], r:0, f:'Si fra og gjør opp for deg.' },
        { q:'Hva heter det å si fra om kritikkverdige forhold på arbeidsplassen?', a:['Varsling','Anke','Forelegg','Reklamasjon'], r:0, f:'Arbeidsmiljøloven beskytter den som varsler på en forsvarlig måte.' },
        { q:'Hva er en masseavtale?', a:['En avtale som er lik for mange kunder, f.eks. en bussbillett','En avtale om massevis av gods','En tariffavtale','En forsikring'], r:0, f:'Busselskapet kan ikke lage egne avtaler med hver passasjer. Vilkårene står i transportvilkårene.' }
      ]},
      { type:'order', id:'t5-o1', nivaa:2, tittel:'Slik tenker du gjennom et dilemma', instr:'Sett stegene i en fornuftig rekkefølge.', steg:[
        'Beskriv situasjonen og hva du må velge mellom','Finn ut hva loven og avtalene sier','Tenk på hvem som blir berørt','Vurder konsekvensene av hvert valg','Velg løsningen du kan forklare åpent til alle','Gjør det, og følg opp etterpå'
      ], f:'Loven og avtalene først, deretter menneskene og konsekvensene.' },
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Hva ville du gjort?', sp:[
        { q:'Bussen er full. En passasjer med billett er sterkt allergisk mot hunder. På neste holdeplass står en mann med hund og vil kjøpe billett. Hva er hovedregelen?', a:['Den som har kjøpt billett, har rett til transporten – mannen med hund må avvises eller få et annet tilbud','Mannen med hund går foran fordi han har hastverk','Sjåføren må alltid betale drosje til den ene','Den allergiske passasjeren må gå av'], r:0, f:'En inngått avtale går foran. Transportvilkårene kan ha egne regler om dyr og allergi.' },
        { q:'Du ser at en kollega jevnlig tar litt mat fra lasten. Hva er ofte best å gjøre først?', a:['Si fra direkte til kollegaen at dette er tyveri fra kunden','Tie for å være en god kollega','Legge ut det på sosiale medier','Ta litt selv'], r:0, f:'Å si fra direkte gir kollegaen en sjanse til å slutte. Hjelper det ikke, går du til leder.' },
        { q:'Kollegaen fortsetter etter at du har sagt fra. Hva bør du gjøre da?', a:['Si fra til leder','Ingenting','Gjøre det samme','Slutte i jobben'], r:0, f:'Når direkte beskjed ikke hjelper, er det riktig å varsle leder.' },
        { q:'Hvorfor er det uetisk å sende et kolli du vet er skadet videre uten å si fra?', a:['Fordi mottakeren og sjåføren ikke kan vite hvem som skadet det, og feil person kan få skylda','Det er ikke uetisk','Fordi kolliet blir tyngre','Fordi det tar lengre tid'], r:0, f:'Å skjule en skade flytter ansvaret over på andre.' },
        { q:'En leverandør tilbyr deg to konsertbilletter «som takk for samarbeidet» rett før en ny anbudsrunde. Hva er best?', a:['Ta imot og si ingenting','Takke nei og følge bedriftens etiske retningslinjer om gaver','Ta imot og velge leverandøren i anbudet','Selge billettene'], r:1, f:'Gaver kan påvirke valget ditt. Det er lojalt mot arbeidsgiveren å takke nei.' },
        { q:'En sjåfør løser et dilemma med en løsning som koster hen egne penger (f.eks. en drosje til en passasjer). Hva bør hen vite?', a:['At bedriften alltid betaler','At bedriften ikke nødvendigvis har plikt til å dekke det, så hen bør avklare med leder','At det er ulovlig','At passasjeren må betale'], r:1, f:'Gode løsninger er bra, men avklar med leder hvem som betaler.' }
      ]},
      { type:'tf', id:'t5-tf', nivaa:2, tittel:'Sant eller usant: dilemmaer', ps:[
        ['I et etisk dilemma finnes det alltid én løsning helt uten ulemper.', false, 'Det er nettopp det som gjør det til et dilemma.'],
        ['Det er alltid best å tie for å beskytte en kollega.', false, 'Å tie betyr at det gale fortsetter, og bedriften kan få dårlig omdømme.'],
        ['Det kan finnes flere enn to løsninger på et dilemma.', true, 'Tenk kreativt, men innenfor loven og avtalene.'],
        ['Arbeidsmiljøloven beskytter den som varsler på en forsvarlig måte.', true, 'Det skal være trygt å si fra.'],
        ['Hvis en skade ikke synes på emballasjen, trenger du ikke si fra.', false, 'Du vet om skaden – da skal du si fra.'],
        ['Et dårlig valg i et dilemma kan føre til at bedriften må betale erstatning.', true, 'For eksempel hvis en passasjer med billett ikke får reisen sin.']
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Begrunn valget', sp:[
        { q:'Hvorfor er «Kunne jeg forklart valget mitt åpent til sjefen og kunden?» en god test i et dilemma?', a:['Fordi valg du må skjule, ofte bryter normer eller regler','Fordi sjefen alltid har rett','Fordi kunden alltid har rett','Det er ikke en god test'], r:0, f:'Åpenhetstesten avslører valg som tåler dårlig å bli kjent.' },
        { q:'Ryfylke Nærfrakt oppdager at en sjåfør har skjult en skade over lengre tid. Hva er den beste reaksjonen fra ledelsen?', a:['Sparke sjåføren uten samtale','Snakke med sjåføren, rette opp overfor kundene, og gjøre det tryggere å melde skader i framtida','Ingenting – det er for sent','Skylde på kundene'], r:1, f:'Finn årsaken. Kanskje folk ikke tør å melde skader. Da må kulturen endres.' },
        { q:'En kollega ber deg «dekke over» at han kom en time for sent ved å føre feil tid. Hvorfor er dette et dilemma, og hva er best?', a:['Det er ikke et dilemma – bare gjør det','Lojalitet til kollegaen står mot redelighet overfor arbeidsgiveren. Det beste er å si nei og oppfordre ham til å være ærlig selv','Det er best å føre feil tid','Det er best å varsle politiet'], r:1, f:'Du kan være en god kollega og likevel si nei til å lure arbeidsgiveren.' },
        { q:'Hvorfor bør en transportbedrift ha klare transportvilkår, for eksempel om dyr og allergi på bussen?', a:['Slik at sjåføren slipper å avgjøre vanskelige dilemmaer alene, og alle passasjerer vet hva som gjelder','For å tjene mer penger','For å kunne nekte alle med dyr','Det trengs ikke'], r:0, f:'Klare vilkår gjør det lettere å handle riktig og rettferdig.' }
      ]},
      { type:'case', id:'t5-case', nivaa:3, tittel:'Case: Den knuste kassen', intro:'Jonas jobber på terminalen til Ryfylke Nærfrakt. En kasse med keramikk glir av gaffelen på trucken. Han hører at noe knuser, men kassen ser hel ut. Det er stress, og bilen skal gå om ti minutter.', steg:[
        { q:'Hva gjør Jonas med kassen?', valg:[
          { t:'Stopper og sier fra til skiftleder, selv om det haster', ok:true, f:'Riktig. Ærlighet først – tidspresset er ikke en grunn til å skjule en skade.' },
          { t:'Setter kassen på bilen og sier ingenting', ok:false, f:'Da kan sjåføren eller mottakeren få skylda.' },
          { t:'Gjemmer kassen bakerst på lageret', ok:false, f:'Kunden får ikke varene, og skaden blir skjult.' }
        ]},
        { q:'Skiftleder spør hvordan det skjedde. Hva svarer Jonas?', valg:[
          { t:'Forteller ærlig at kassen gled av gaffelen fordi han kjørte for fort i svingen', ok:true, f:'Riktig. Da kan bedriften finne årsaken og hindre at det skjer igjen.' },
          { t:'Sier at kassen sikkert var skadet da den kom inn', ok:false, f:'Det er uredelig og flytter ansvaret til leverandøren.' },
          { t:'Sier at han ikke vet', ok:false, f:'Han vet – og uten forklaring kan ingen lære av feilen.' }
        ]},
        { q:'Hva gjør terminalen med sendingen?', valg:[
          { t:'Merker kassen med skadelapp, gir mottakeren beskjed og melder skaden til reklamasjonsavdelingen', ok:true, f:'Riktig. Alle vet hva som har skjedd, og saken kan gjøres opp.' },
          { t:'Sender den videre og håper mottakeren ikke klager', ok:false, f:'Det skader tilliten når skaden oppdages.' },
          { t:'Kaster kassen og sier den er borte', ok:false, f:'Det er uredelig og kan være straffbart.' }
        ]},
        { q:'Hva bør skje etterpå?', valg:[
          { t:'Avviket registreres, og bedriften ser på om truckrutinene eller tidspresset må endres', ok:true, f:'Riktig. Kontinuerlig forbedring – og en kultur der det er trygt å si fra.' },
          { t:'Jonas får skrape og alle glemmer saken', ok:false, f:'Da lærer ingen av det, og folk tør mindre å si fra neste gang.' },
          { t:'Ingenting', ok:false, f:'Uten oppfølging kan det samme skje igjen.' }
        ]}
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Ditt eget dilemma', q:'Beskriv et etisk dilemma du kan møte i transport, lager eller på en buss (lag et eget eller bruk et du har opplevd). Beskriv minst tre mulige løsninger, og begrunn hva du selv ville gjort.', punkter:[
        'Situasjonen er beskrevet kort og tydelig',
        'Hvem som blir berørt (kunde, kollega, bedrift, deg selv)',
        'Minst tre mulige løsninger',
        'Konsekvenser av hver løsning',
        'Hva loven, avtalen eller normene sier',
        'Ditt valg og en begrunnelse du kunne sagt høyt til sjefen'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'D-01', tittel: 'Forsikringer i transport og logistikk',
    figur: FIGUR.t6,
    kort: 'Hvordan forsikring fungerer, og hvilke forsikringer som gjelder for kjøretøy, gods, ansatte og reiser.',
    bok: 'Læreboka 2.6 (s. 64–74)',
    mal: ['forklare forsikringsprinsippet og premiefondet','skille mellom individuelle og kollektive forsikringer og mellom skade-, livs- og pensjonsforsikring','beskrive trafikk-, bil-, yrkesskade-, godsansvars-, transport- og reiseforsikring','regne ut transportørens erstatningsansvar for skadet gods'],
    punkter: [
      'En <b>forsikring</b> er en avtale mellom en <b>forsikringstaker</b> og et <b>forsikringsselskap</b>. Du betaler en årlig <b>forsikringspremie</b>, og selskapet betaler <b>erstatning</b> hvis du får skade eller tap.',
      '<b>Premiefond:</b> Mange betaler litt hver. De få som får en skade, får erstatning fra fondet. Slik deles risikoen. En liten del går til drift og fortjeneste.',
      '<b>Individuell forsikring</b> har to parter (forsikringstaker og selskap). <b>Kollektiv forsikring</b> har tre: forsikringstaker (f.eks. arbeidsgiver), de forsikrede (de ansatte) og selskapet. Alle i en kollektiv ordning har samme vilkår.',
      '<b>Skadeforsikring</b> gir erstatning for skade på ting eller personer. <b>Livsforsikring</b> gir etterlatte penger hvis du dør (arbeidsgivere har ofte <b>gruppeliv</b> for de ansatte). <b>Pensjonsforsikring</b> er sparing til pensjon.',
      '<b>Trafikkforsikring</b> (ansvarsforsikring) er <b>lovpålagt</b> etter bilansvarsloven. Den dekker skade på personer og andres ting. Har du kjørt i ruspåvirket tilstand, med vilje eller grovt uaktsomt, kan selskapet kreve pengene tilbake av deg.',
      '<b>Bilforsikring (kasko)</b> er frivillig og dekker skade på eget kjøretøy. <b>Delkasko</b> (brann, tyveri, glass) er vanlig for eldre biler. En <b>flåteforsikring</b> dekker alle bilene i en bedrift. Ved uhell fyller du ut en <b>europeisk skademelding</b>.',
      '<b>Yrkesskadeforsikring</b> er lovpålagt for alle arbeidsgivere. Den dekker skade og sykdom som skyldes arbeidet. Arbeidsgiveren melder yrkesskader til NAV.',
      '<b>Godsansvar</b> (vegfraktloven): Transportøren må betale for skadet eller tapt gods, men høyst <b>17 SDR per kg</b> i Norge og <b>8,33 SDR per kg</b> ved internasjonale sendinger. Transportøren dekker dette med en <b>godsansvarsforsikring</b>. Vil vareeieren ha <b>full verdi</b>, må hen tegne <b>transportforsikring</b>.',
      '<b>Slik regner du:</b> SDR-kurs × 17 = maks kr per kg. Ganger med antall kg skadet gods. Eksempel: 1 SDR = 14 kr → 14 × 17 = 238 kr per kg. 6 kg skadet → 238 × 6 = 1 428 kr. Er varen verdt mindre, får du bare verdien.',
      '<b>Reiseforsikring</b> dekker blant annet sykdom og hjemtransport på reise. Den gjelder ofte bare et visst antall dager per reise. Ha med <b>europeisk helsetrygdkort</b> (fra Helfo) når du reiser i EØS.'
    ],
    ndla: [N.forsikring, N.premiefond, N.indkoll, N.skadeliv, N.trafikkfors, N.bilfors, N.godsansvar, N.transportf, N.reise, N.forsOppg],
    arbeidsbok: '2.8, 2.10, 2.15–2.20',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Trygghet koster litt – hele tiden', tekst:['Mange tenker at forsikring er bortkastede penger – helt til noe skjer.','Forsikring handler om å bytte en stor, uforutsigbar risiko mot en liten, fast kostnad. Det er klokt, ikke pessimistisk.','Som voksen og som bedriftseier må du ta stilling til hvilken risiko du tåler å bære selv.'], sporsmal:['Hva ville skjedd med økonomien din hvis mobilen, PC-en eller mopeden ble stjålet i morgen?','Hvilken risiko i livet ditt er du villig til å bære selv?'], handling:'Spør en voksen hjemme hvilke forsikringer husstanden har, og hva de koster i året.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: forsikring', kort:[
        ['Forsikringstaker','Den som inngår forsikringsavtalen og betaler premien.'],
        ['Forsikringspremie','Beløpet du betaler for forsikringen, ofte per år.'],
        ['Erstatning','Pengene du får fra selskapet ved skade eller tap.'],
        ['Premiefond','Fondet der premiene samles, og som erstatningene betales fra.'],
        ['Kollektiv forsikring','Forsikring med tre parter, f.eks. arbeidsgiver, ansatte og selskap. Alle har samme vilkår.'],
        ['Skadeforsikring','Forsikring som gir erstatning for skade på ting eller personer.'],
        ['Gruppelivsforsikring','Kollektiv livsforsikring som arbeidsgiveren tegner for de ansatte.'],
        ['Trafikkforsikring','Lovpålagt forsikring for motorvogn. Dekker skade på andre og deres ting.'],
        ['Kasko','Frivillig forsikring som dekker skade på eget kjøretøy.'],
        ['Delkasko','Begrenset kasko, ofte brann, tyveri og glass.'],
        ['Flåteforsikring','Én forsikringsavtale for alle kjøretøyene i en bedrift.'],
        ['Europeisk skademelding','Skjema som begge førerne fyller ut og signerer etter et trafikkuhell.'],
        ['Yrkesskadeforsikring','Lovpålagt for arbeidsgivere. Dekker skade og sykdom fra arbeidet.'],
        ['Godsansvarsforsikring','Transportørens forsikring for erstatningsansvaret for godset.'],
        ['SDR','Spesielle trekkrettigheter – en internasjonal regneenhet som brukes for å sette grensen for godsansvaret.'],
        ['Transportforsikring','Vareeierens forsikring som gir full verdi hvis godset blir skadet eller tapt.'],
        ['Europeisk helsetrygdkort','Kort som viser at du har rett til nødvendig helsehjelp når du reiser i EØS.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Grunnleggende om forsikring', sp:[
        { q:'Hva kaller vi beløpet du betaler til forsikringsselskapet?', a:['Erstatning','Forsikringspremie','Egenkapital','Trygdeavgift'], r:1, f:'Premien er det du betaler. Erstatningen er det du får.' },
        { q:'Hvilken forsikring er lovpålagt for alle motorvogner?', a:['Kasko','Trafikkforsikring','Reiseforsikring','Livsforsikring'], r:1, f:'Trafikkforsikringen er lovpålagt etter bilansvarsloven.' },
        { q:'Hvem må tegne yrkesskadeforsikring?', a:['Alle arbeidsgivere','Bare store bedrifter','Bare arbeidstakerne selv','Ingen – den er frivillig'], r:0, f:'Den er lovpålagt for alle som har ansatte.' },
        { q:'Hvor mange parter har en kollektiv forsikring normalt?', a:['To','Tre','Fire','Én'], r:1, f:'Forsikringstaker, de forsikrede og forsikringsselskapet.' },
        { q:'Hva dekker en kaskoforsikring?', a:['Skade på eget kjøretøy','Skade på andres hus','Pensjonen din','Godset til kunden'], r:0, f:'Kasko dekker ditt eget kjøretøy. Trafikkforsikringen dekker andre.' },
        { q:'Hva fyller du ut etter et trafikkuhell med materielle skader?', a:['Europeisk skademelding','Fraktbrev','Selvangivelse','Avviksmelding til NAV'], r:0, f:'Begge førerne fyller ut og signerer skademeldingen.' }
      ]},
      { type:'sort', id:'t6-s1', nivaa:1, tittel:'Lovpålagt eller frivillig?', instr:'Sorter forsikringene.', kat:['Lovpålagt','Frivillig'], items:[
        ['Trafikkforsikring for lastebilen',0,'Bilansvarsloven krever trafikkforsikring.'],
        ['Yrkesskadeforsikring for de ansatte',0,'Yrkesskadeforsikringsloven krever det av arbeidsgivere.'],
        ['Kaskoforsikring for lastebilen',1,'Kasko er frivillig.'],
        ['Transportforsikring på en verdifull last',1,'Vareeieren velger selv å tegne den.'],
        ['Reiseforsikring',1,'Frivillig, men lurt.'],
        ['Individuell livsforsikring',1,'Frivillig. Særlig aktuelt for selvstendig næringsdrivende med familie.']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Forsikring og godsansvar i praksis', sp:[
        { q:'1 SDR = 14 kr. En sending i Norge på 20 kg blir totalskadet. Varen er verdt 20 000 kr. Hvor mye må transportøren høyst betale?', a:['20 000 kr','4 760 kr','2 332 kr','238 kr'], r:1, f:'14 × 17 = 238 kr per kg. 238 × 20 = 4 760 kr.' },
        { q:'1 SDR = 14 kr. En internasjonal sending på 10 kg blir tapt. Hva er transportørens maksimale ansvar?', a:['2 380 kr','1 166,20 kr','833 kr','140 kr'], r:1, f:'14 × 8,33 = 116,62 kr per kg. 116,62 × 10 = 1 166,20 kr.' },
        { q:'Ryfylke Nærfrakt har 8 lastebiler. Hvilken forsikringsløsning er praktisk for skade på egne biler?', a:['Flåteforsikring','Reiseforsikring','Gruppeliv','Yrkesskadeforsikring'], r:0, f:'Flåteforsikringen dekker alle kjøretøyene i én avtale.' },
        { q:'En sjåfør skader ryggen da han løftet en tung kolli på jobb. Hvilken forsikring er aktuell?', a:['Yrkesskadeforsikring','Kasko','Transportforsikring','Reiseforsikring'], r:0, f:'Skade som skjer i arbeidet, dekkes av yrkesskadeforsikringen.' },
        { q:'En sjåfør kjørte ruspåvirket og skadet en syklist. Trafikkforsikringen betalte erstatning. Hva kan selskapet gjøre?', a:['Ingenting mer','Kreve pengene tilbake fra sjåføren','Kreve pengene fra syklisten','Si opp alle bilforsikringer i Norge'], r:1, f:'Bilansvarsloven gir selskapet rett til å kreve tilbake ved rus, forsett eller grov uaktsomhet.' },
        { q:'En kunde sender dyre PC-er og vil være sikker på å få full verdi ved skade. Hva bør kunden gjøre?', a:['Stole på transportørens godsansvar','Tegne transportforsikring','Tegne trafikkforsikring','Tegne gruppeliv'], r:1, f:'Godsansvaret er begrenset per kg. Transportforsikring gir full verdi.' }
      ]},
      { type:'tf', id:'t6-tf', nivaa:2, tittel:'Sant eller usant: forsikring', ps:[
        ['Alle som er med i en kollektiv forsikring, har samme vilkår.', true, 'Det er et kjennetegn ved kollektive ordninger.'],
        ['Trafikkforsikringen dekker skade på ditt eget kjøretøy.', false, 'Den dekker skade på andre personer og deres ting. Eget kjøretøy dekkes av kasko.'],
        ['En motorvogn uten trafikkforsikring kan bli avskiltet.', true, 'Forsikringen er et krav for å bruke kjøretøyet på vei.'],
        ['Godsansvaret per kg er høyere for sendinger i Norge enn for internasjonale sendinger.', true, '17 SDR per kg innenlands mot 8,33 SDR per kg internasjonalt.'],
        ['Arbeidsgiveren melder yrkesskader til NAV.', true, 'Meldingen sendes elektronisk.'],
        ['Hele premien går alltid tilbake til kundene som erstatning.', false, 'En del går til drift og fortjeneste for forsikringsselskapet.']
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder forsikringene', sp:[
        { q:'1 SDR = 14 kr. En pall med verktøy på 50 kg er verdt 9 000 kr og blir totalskadet på en tur i Norge. Hva får eieren fra transportøren?', a:['11 900 kr','9 000 kr – varens verdi er lavere enn grensen','4 165 kr','700 kr'], r:1, f:'Grensen er 238 × 50 = 11 900 kr, men erstatningen kan ikke bli høyere enn verdien: 9 000 kr.' },
        { q:'Hvorfor kan det lønne seg for en bedrift å ha delkasko i stedet for full kasko på en gammel varebil?', a:['Fordi premien er lavere, og bilen er verdt lite – en stor kaskopremie gir lite igjen','Fordi delkasko er lovpålagt','Fordi delkasko dekker mer','Det lønner seg aldri'], r:0, f:'Forsikringen bør stå i forhold til verdien på det som forsikres.' },
        { q:'En arbeidsgiver har glemt å tegne yrkesskadeforsikring, og en ansatt blir skadet på jobb. Hva er konsekvensen?', a:['Den ansatte får ingenting','Arbeidsgiveren må selv betale erstatningen den ansatte har krav på','NAV betaler alt','Forsikringsselskapet betaler likevel'], r:1, f:'Forsikringen er lovpålagt. Uten den må arbeidsgiveren betale av egen lomme.' },
        { q:'Hvorfor tegner godstransportører godsansvarsforsikring?', a:['For å få full verdi for kundens gods','For å dekke erstatningsansvaret de har etter vegfraktloven, slik at én skade ikke velter bedriften','Fordi den er lovpålagt for alle bilister','For å dekke sjåførens pensjon'], r:1, f:'Ansvarsforsikringen beskytter transportøren mot store utbetalinger.' }
      ]},
      { type:'reflect', id:'t6-r1', nivaa:2, tittel:'UB-spor: Forsikringer for bedriften vår', vis: UB('Finn ut hvilke forsikringer bedriften trenger.'), q:'Hvilke forsikringer trenger bedriften din (UB-en eller Ryfylke Nærfrakt)? Lag en liste der du skriver om forsikringen er lovpålagt eller frivillig, hva den dekker, og hvorfor dere trenger den. Er dere en ungdomsbedrift, sjekk med læreren eller Ungt Entreprenørskap hvilken forsikring UB-en allerede har.', punkter:[
        'Minst fire forsikringer',
        'Om hver forsikring er lovpålagt eller frivillig',
        'Hva hver forsikring dekker',
        'Én risiko bedriften velger å bære selv, og hvorfor',
        'Hvem i bedriften som har ansvaret for forsikringene'
      ]}
    ]
  },
  /* ================================================================ T7 */
  {
    id: 't7', lok: 'D-02', tittel: 'Folketrygd og pensjon',
    kort: 'Hvordan folketrygden finansieres, hva tjenestepensjon og AFP er, og hvorfor selvstendig næringsdrivende må tenke ekstra på pensjon.',
    bok: 'Læreboka 2.6 (s. 74–76)',
    mal: ['forklare hvordan folketrygden finansieres og hva den dekker','beskrive forskjellen på ytelsesbasert og innskuddsbasert tjenestepensjon','forklare hvorfor selvstendig næringsdrivende bør spare til pensjon selv'],
    punkter: [
      '<b>Folketrygden</b> er en kollektiv forsikring for alle. Den gir alderspensjon og hjelp ved sykdom, skade, uførhet, arbeidsledighet, svangerskap og fødsel, og dekker deler av medisinsk behandling og rehabilitering.',
      'Folketrygden finansieres av <b>trygdeavgift</b> fra deg, <b>arbeidsgiveravgift</b> fra bedriften (hovedregel 14,1 % av lønna) og penger over statsbudsjettet.',
      '<b>Trygdeavgiften i 2026</b> er <b>7,6 %</b> av lønnsinntekt og <b>10,8 %</b> av næringsinntekt for selvstendig næringsdrivende (kilde: Skatteetaten). Læreboka bruker 8,2 %, som var satsen fram til 2021.',
      'Jo mer du har tjent i arbeidslivet, jo mer pensjon får du fra folketrygden. Likevel må de fleste regne med lavere inntekt som pensjonist.',
      '<b>Obligatorisk tjenestepensjon (OTP)</b> har vært påbudt siden 2006. Arbeidsgiveren må spare til pensjon for de ansatte, i tillegg til folketrygden.',
      '<b>Ytelsesbasert</b> pensjon: Du får et fast nivå (en prosent av lønna) livet ut. <b>Innskuddsbasert</b> pensjon: Arbeidsgiveren setter inn et avtalt beløp hvert år, og det du har spart, betales ut over et visst antall år. Mange private bedrifter har innskuddspensjon.',
      '<b>AFP</b> (avtalefestet pensjon) er en ordning i tariffavtalen. Den gir et tillegg til pensjonen for dem som jobber i bedrifter med AFP og oppfyller kravene.',
      '<b>Selvstendig næringsdrivende</b> (f.eks. en sjåfør med eget enkeltpersonforetak) har ingen arbeidsgiver som sparer tjenestepensjon for dem. De bør derfor spare selv, for eksempel i en <b>individuell pensjonsforsikring</b> eller pensjonssparing, og vurdere livsforsikring.'
    ],
    ndla: [N.folketrygd, N.pensjon, N.ytelse, N.afp, N.indpensjon, N.skadeliv],
    arbeidsbok: '2.5 (avtalefestet pensjon) og pensjonsspørsmålene i kapittel 2',
    aktiviteter: [
      { type:'voks', id:'t7-voks', tittel:'Fremtids-deg', tekst:['Pensjon føles uendelig langt unna når du er 17. Men den du blir om 50 år, er avhengig av valgene du tar nå.','Hvor du jobber, om bedriften har god pensjonsordning, og om du sparer litt selv, kan bety mye for hvordan du har det som gammel.','Du trenger ikke forstå alt nå. Men lær deg å spørre: «Hva slags pensjonsordning har dere?» når du får jobbtilbud.'], sporsmal:['Hvordan vil du at livet ditt skal være når du er 70?','Hva vet du om pensjonsordningen der foreldrene dine eller du selv jobber?'], handling:'Logg inn på Nav.no sammen med en voksen og se hvordan pensjonsoversikten ser ut (eller se på et eksempel).' },
      { type:'flash', id:'t7-flash', tittel:'Begrepskort: pensjon', kort:[
        ['Folketrygden','Den offentlige, kollektive trygden som alle i Norge er med i.'],
        ['Trygdeavgift','Avgift av lønna di som går til folketrygden. 7,6 % av lønnsinntekt i 2026.'],
        ['Arbeidsgiveravgift','Avgift bedriften betaler av de ansattes lønn til folketrygden. Hovedregel 14,1 %.'],
        ['Alderspensjon','Pensjonen du får når du slutter å jobbe på grunn av alder.'],
        ['Uføretrygd','Penger fra folketrygden hvis du ikke kan jobbe på grunn av sykdom eller skade.'],
        ['Tjenestepensjon','Pensjon som arbeidsgiveren sparer for deg, i tillegg til folketrygden.'],
        ['OTP','Obligatorisk tjenestepensjon – påbudt for arbeidsgivere siden 2006.'],
        ['Ytelsesbasert pensjon','Du får et fast pensjonsnivå livet ut, f.eks. en prosent av lønna.'],
        ['Innskuddsbasert pensjon','Arbeidsgiveren setter inn et fast beløp hvert år. Det du har spart, betales ut over et visst antall år.'],
        ['AFP','Avtalefestet pensjon – en ordning i tariffavtalen som gir et tillegg til pensjonen.'],
        ['Selvstendig næringsdrivende','En som driver egen bedrift, f.eks. et enkeltpersonforetak, og ikke er ansatt.'],
        ['Individuell pensjonsforsikring','Pensjonssparing du avtaler og betaler selv.']
      ]},
      { type:'quiz', id:'t7-q1', nivaa:1, tittel:'Folketrygd og pensjon', sp:[
        { q:'Hva er folketrygden?', a:['En kollektiv trygd for alle i Norge','En privat bilforsikring','En tariffavtale','En bank'], r:0, f:'Folketrygden er samfunnets sikkerhetsnett.' },
        { q:'Hva er trygdeavgiften av lønnsinntekt i 2026?', a:['14,1 %','7,6 %','22 %','2 %'], r:1, f:'7,6 % av lønnsinntekten (Skatteetaten 2026).' },
        { q:'Hvem betaler arbeidsgiveravgift?', a:['Arbeidstakeren','Bedriften','Forsikringsselskapet','NAV'], r:1, f:'Bedriften betaler en prosent av lønna til de ansatte.' },
        { q:'Hva står OTP for?', a:['Offentlig trafikkplan','Obligatorisk tjenestepensjon','Organisert transportpolitikk','Ordinær trygdepremie'], r:1, f:'Arbeidsgivere har plikt til å spare tjenestepensjon for de ansatte.' },
        { q:'Hva er AFP?', a:['Avtalefestet pensjon fra tariffavtalen','En type bilforsikring','En skatt','En domstol'], r:0, f:'AFP er avtalt mellom partene i arbeidslivet.' },
        { q:'Hva dekker folketrygden blant annet?', a:['Alderspensjon og hjelp ved sykdom og uførhet','Skade på lastebilen','Tapt gods','Reiser i utlandet utenfor EØS'], r:0, f:'Folketrygden dekker mange situasjoner i livet, men ikke ting.' }
      ]},
      { type:'match', id:'t7-m1', nivaa:2, tittel:'Koble pensjonsordningen', instr:'Koble ordningen med riktig beskrivelse.', par:[
        ['Folketrygden','Alle er med, finansiert av avgifter og staten'],
        ['Ytelsesbasert pensjon','Fast pensjonsnivå livet ut'],
        ['Innskuddsbasert pensjon','Fast beløp spares hvert år, betales ut over et antall år'],
        ['AFP','Tillegg avtalt i tariffavtalen'],
        ['Individuell pensjonsforsikring','Sparing den næringsdrivende avtaler selv']
      ]},
      { type:'quiz', id:'t7-q2', nivaa:2, tittel:'Pensjon i praksis', sp:[
        { q:'Nora er sjåfør med lønn 520 000 kr i 2026. Omtrent hvor mye betaler hun i trygdeavgift?', a:['39 520 kr','73 320 kr','14 100 kr','5 200 kr'], r:0, f:'520 000 × 0,076 = 39 520 kr.' },
        { q:'Ryfylke Nærfrakt betaler Nora 520 000 kr i lønn. Hvor mye arbeidsgiveravgift betaler bedriften med 14,1 %?', a:['73 320 kr','39 520 kr','52 000 kr','7 332 kr'], r:0, f:'520 000 × 0,141 = 73 320 kr.' },
        { q:'Amir starter som sjåfør med eget enkeltpersonforetak. Hva bør han tenke på når det gjelder pensjon?', a:['Ingenting – arbeidsgiveren sparer for ham','At han ikke har noen arbeidsgiver som sparer tjenestepensjon, så han bør spare selv','At han ikke får noe fra folketrygden','At pensjon er lovpålagt å kjøpe privat'], r:1, f:'Han har ingen arbeidsgiver med OTP. Egen sparing blir viktig.' },
        { q:'Hva skjer med pensjonen fra folketrygden hvis du har hatt høy lønn i mange år?', a:['Den blir lavere','Den blir høyere enn for en med lav lønn','Den blir lik for alle','Du mister den'], r:1, f:'Pensjonen bygges opp etter hvor mye du har tjent.' },
        { q:'En jobbsøker får to tilbud med lik lønn. Den ene bedriften har god tjenestepensjon og AFP. Hvorfor bør det telle?', a:['Det betyr ingenting','Det gir mer penger som pensjonist og kan bety mye over et langt arbeidsliv','Det gir høyere skatt','Det gir kortere ferie'], r:1, f:'Pensjonsordningen er en del av lønna – du får den bare senere.' },
        { q:'Hvorfor innførte myndighetene obligatorisk tjenestepensjon?', a:['Fordi folk lever lenger og folketrygden blir dyrere, så arbeidsgiverne må bidra mer','For å stoppe bilkjøp','Fordi folketrygden ble lagt ned','For å øke trygdeavgiften'], r:0, f:'Økende levealder gjør at folketrygden alene ikke er nok.' }
      ]},
      { type:'tf', id:'t7-tf', nivaa:1, tittel:'Sant eller usant: pensjon', ps:[
        ['Folketrygden dekker også hjelp ved arbeidsledighet.', true, 'Den gir blant annet dagpenger.'],
        ['Selvstendig næringsdrivende betaler høyere trygdeavgift enn lønnsmottakere.', true, '10,8 % av næringsinntekt mot 7,6 % av lønn i 2026.'],
        ['Arbeidsgivere kan selv velge om de vil ha tjenestepensjon for de ansatte.', false, 'Tjenestepensjon har vært påbudt siden 2006.'],
        ['Innskuddsbasert pensjon gir et fast pensjonsnivå livet ut.', false, 'Det er ytelsesbasert. Innskuddspensjon avhenger av hva som er spart.'],
        ['AFP er avtalt mellom partene i arbeidslivet.', true, 'Det er en del av tariffavtalen.'],
        ['Trygdeavgiften er alltid den samme hvert år.', false, 'Stortinget kan endre satsen. Den har gått ned fra 8,2 % til 7,6 % siden 2021.']
      ]},
      { type:'quiz', id:'t7-q3', nivaa:3, tittel:'Vurder pensjonsvalgene', sp:[
        { q:'Hvorfor er det viktigere for en sjåfør med enkeltpersonforetak enn for en ansatt sjåfør å ha både livsforsikring og pensjonssparing?', a:['Fordi han ikke har arbeidsgiver med gruppeliv og tjenestepensjon, så familien og han selv står uten ekstra sikring','Fordi han betaler mindre skatt','Fordi folketrygden ikke gjelder ham','Det er ikke viktigere'], r:0, f:'Den ansatte får ofte gruppeliv og OTP gjennom jobben. Den næringsdrivende må ordne det selv.' },
        { q:'Hva er en ulempe med innskuddsbasert pensjon sett fra arbeidstakerens side?', a:['Pensjonen avhenger av hvor mye som er spart og avkastningen, så den er usikker','Den er alltid lavere enn folketrygden','Den betales aldri ut','Den er ulovlig'], r:0, f:'Arbeidstakeren bærer mer av risikoen i innskuddsordninger.' },
        { q:'Trygdeavgiften har gått ned fra 8,2 % til 7,6 % siden 2021. Hva betyr det for en sjåfør med 500 000 kr i lønn?', a:['Hun betaler 3 000 kr mindre i året','Hun betaler 3 000 kr mer i året','Ingen forskjell','Hun betaler 30 000 kr mindre'], r:0, f:'500 000 × (0,082 − 0,076) = 500 000 × 0,006 = 3 000 kr.' },
        { q:'Hvorfor sier vi at folketrygden er et «sosialt sikkerhetsnett»?', a:['Fordi den sikrer en grunntrygghet for alle, uansett hvor de jobber','Fordi den bare gjelder for rike','Fordi den erstatter all annen forsikring','Fordi den bare gjelder sjåfører'], r:0, f:'Alle er med, og den fanger opp folk når livet går dårlig.' }
      ]},
      { type:'reflect', id:'t7-r1', nivaa:2, tittel:'UB-spor: Lønn, avgifter og pensjon', vis: UB('Regn på hva en ansatt koster bedriften.'), q:'Tenk deg at bedriften din (UB-en eller Ryfylke Nærfrakt) skal ansette én person til 480 000 kr i årslønn. Regn ut trygdeavgiften den ansatte betaler (7,6 %) og arbeidsgiveravgiften bedriften betaler (14,1 %). Forklar også hvilke pensjons- og forsikringsplikter bedriften får.', punkter:[
        'Trygdeavgift for den ansatte er regnet ut riktig (36 480 kr)',
        'Arbeidsgiveravgift for bedriften er regnet ut riktig (67 680 kr)',
        'Bedriften må ha obligatorisk tjenestepensjon (OTP)',
        'Bedriften må ha yrkesskadeforsikring',
        'En vurdering av hva det betyr for prisene eller budsjettet til bedriften'
      ]}
    ]
  }
  ]
});
})();
