/* =====================================================================
   KAPITTELDATA – Bransjelære kap 6 Transport- og logistikkbransjens grunnelementer
   Alle tekster, oppgaver og case er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk),
   NDLA-emnene «Transportnettverket» (Bransjelære) og «Trafikksikkerhet» (TLL) – lenket til, ikke kopiert –
   Meld. St. 14 (2023–2024) Nasjonal transportplan 2025–2036 (regjeringen.no) og Statens vegvesen.
   Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift, samme som i kap 1–3, 5 og 10).
   Tverrfaglig kobling: Samfunnskunnskap (/fellesfag/samfunnskunnskap/), TLL kap 7 (veggrep) og kap 8 (førstehjelp).
   Presiseringer i forhold til læreboka (som bygger på NTP 2018–2029):
   - Gjeldende plan er NTP 2025–2036. Overordnet mål: «et effektivt, miljøvennlig og trygt transportsystem
     i hele landet i 2050».
   - Etappemål for trafikksikkerhet: maksimalt 350 drepte og hardt skadde i 2030, hvorav maksimalt 50 drepte,
     og ingen drepte i vegtrafikken i 2050 (NTP 2025–2036).
   - Jernbaneverket finnes ikke lenger. Bane NOR har ansvaret for jernbanenettet, Jernbanedirektoratet kjøper
     togtilbud, og Nye Veier bygger en del store riksveger.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/';
const NDLA_T = 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
const N = {
  emne:      ['Trafikksikkerhet', 'https://ndla.no/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/trafikksikkerhet/4201ecd6af', 'Emne'],
  nettEmne:  ['Transportnettverket', 'https://ndla.no/e/bransjelare-tp-tol-vg2---ressurssamling/transportnettverket/6c031fee37', 'Emne'],
  ntp:       ['Nasjonal transportplan (NTP)', NDLA_R + 'nasjonal-transportplan-ntp/c42b3a086c', 'Fagstoff'],
  ntpFram:   ['Nasjonal transportplan og infrastrukturen framover', NDLA_R + 'nasjonal-transportplan-og-infrastrukturen-framover/caad626c5b', 'Fagstoff'],
  norskSam:  ['Norsk samferdselspolitikk', NDLA_R + 'norsk-samferdselspolitikk/c4955a7fc8', 'Fagstoff'],
  euSam:     ['Europeisk samferdselspolitikk', NDLA_R + 'europeisk-samferdselspolitikk/91fd07b9bb', 'Fagstoff'],
  regSam:    ['Regional samferdselspolitikk', NDLA_R + 'regional-samferdselspolitikk/c42cfa2ffe', 'Fagstoff'],
  komSam:    ['Kommunal samferdselspolitikk', NDLA_R + 'kommunal-samferdselspolitikk/bcaf37edc2', 'Fagstoff'],
  samf:      ['Samferdselspolitikk', NDLA_R + 'samferdselspolitikk/0a8ad8024f', 'Oppgave'],
  nettverk:  ['Transportnettverk', NDLA_R + 'transportnettverk/171f8331c4', 'Fagstoff'],
  struktur:  ['Strukturen i transportnettverkene', NDLA_R + 'strukturen-i-transportnettverkene/29a4947b0c', 'Fagstoff'],
  veinett:   ['Veinettet i Norge', NDLA_R + 'veinettet-i-norge/7ca1a732bd', 'Fagstoff'],
  ettersp:   ['Om etterspørselen etter veitransport', NDLA_R + 'om-ettersporselen-etter-veitransport/d8697f7443', 'Fagstoff'],
  ulemper:   ['Ulemper ved veitransport', NDLA_R + 'ulemper-ved-veitransport/36b1a1579f', 'Fagstoff'],
  forUlemp:  ['Fordeler og ulemper ved transportformer', NDLA_R + 'fordeler-og-ulemper-ved-transportformer/6c35ac96eb', 'Fagstoff'],
  jernbane:  ['Jernbanenettets struktur i dag', NDLA_R + 'jernbanenettets-struktur-i-dag/7debf9c9b5', 'Fagstoff'],
  sjo:       ['Strukturen i innenlandske sjøtransporter', NDLA_R + 'strukturen-i-innenlandske-sjotransporter/2ec88b9e3f', 'Fagstoff'],
  havner:    ['Utviklingen i bruken av havnene', NDLA_R + 'utviklingen-i-bruken-av-havnene/6dd7a62c01', 'Fagstoff'],
  fly:       ['Strukturen i flytransportsystemet', NDLA_R + 'strukturen-i-flytransportsystemet/2d47bac5cf', 'Fagstoff'],
  luftOppg:  ['Luftfart (interaktiv oppgave)', NDLA_R + 'luftfart-interaktiv-oppgave/689f940640', 'Oppgave'],
  nullvisjon:['Nullvisjon', NDLA_R + 'nullvisjon/871fdb927d', 'Fagstoff'],
  aktsomhet: ['Normer for aktsomhet i trafikken', NDLA_R + 'normer-for-aktsomhet-i-trafikken/b8ec719370', 'Fagstoff'],
  trafikk:   ['Trafikksikkerhet', NDLA_T + 'trafikksikkerhet/76610be654', 'Fagstoff'],
  risiko:    ['Risikoaksept', NDLA_T + 'risikoaksept/28354b7f1c', 'Fagstoff'],
  hektisk:   ['En hektisk hverdag', NDLA_T + 'en-hektisk-hverdag/97331dcb15', 'Film'],
  faktorer:  ['Viktige sikkerhetsfaktorer ved transportoppdrag', NDLA_T + 'viktige-sikkerhetsfaktorer-ved-transportoppdrag/3c6e08e677', 'Fagstoff'],
  tsTest:    ['Trafikksikkerhet – hva har du lært?', NDLA_T + 'trafikksikkerhet---hva-har-du-lart/43e120b437', 'Oppgave'],
  regjNtp:   ['Regjeringen: NTP 2025–2036 (pressemelding)', 'https://www.regjeringen.no/no/aktuelt/ntp-20252036-ein-transportplan-for-vedlikehald-og-fornying-i-heile-landet/id3031409/', 'Kilde'],
  svvTs:     ['Statens vegvesen: Trafikksikkerhet', 'https://www.vegvesen.no/fag/fokusomrader/trafikksikkerhet/', 'Kilde']
};

/* ---------- Koblinger til andre sider ---------- */
const SAK = (tekst) => `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Samfunnskunnskap.</b> ${tekst} <a href="/fellesfag/samfunnskunnskap/">Gå til Samfunnskunnskap →</a></div>`;
const TLL7 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med TLL.</b> Hvordan du selv holder veggrepet om vinteren, lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap7/">TLL kapittel 7 Arbeidsutstyr</a>. Hva du gjør hvis ulykken først har skjedd, lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap8/">TLL kapittel 8 Førstehjelp</a>.</div>`;
const GRONN = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Mer om miljø:</b> Hva bedriften selv kan gjøre for å kutte utslipp, lærer du i <a href="/bransjelaere/kap3/">Bransjelære kapittel 3 Grønn logistikk →</a></div>`;

/* ---------- Forklaringstegninger – egne SVG-er ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const boks = (x, y, w, h, fill, stroke, tekst, fs = 13, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;
const FIGUR = {
  t2: { tekst: 'Et nav-eike-system: Terminalen eller lageret er navet. Rutene ut til kundene er eikene. Knutepunktene kobler veg, bane, sjø og luft sammen.',
    svg: `<svg viewBox="0 0 600 240" ${S} role="img" aria-label="Nav-eike-system med en terminal i midten og ruter ut til fem steder, og koblinger til havn, jernbane og flyplass"><rect width="600" height="240" fill="#fff"/>
      <g stroke="${F.gra}" stroke-width="3"><path d="M300 120L120 40M300 120L90 160M300 120L210 215M300 120L400 215M300 120L500 40"/></g>
      <g stroke="${F.bla}" stroke-width="3" stroke-dasharray="7 6"><path d="M300 120L520 130"/></g>
      ${boks(240, 95, 120, 50, F.gulL, F.gul, 'Terminal (nav)', 14, 800)}
      ${boks(65, 22, 110, 34, F.blaL, F.bla, 'Butikk')}
      ${boks(35, 145, 110, 34, F.blaL, F.bla, 'Byggevare')}
      ${boks(150, 200, 110, 34, F.blaL, F.bla, 'Kunde')}
      ${boks(345, 200, 110, 34, F.blaL, F.bla, 'Kunde')}
      ${boks(445, 22, 110, 34, F.blaL, F.bla, 'Lager')}
      ${boks(470, 110, 120, 40, F.gronnL, F.gronn, 'Havn / bane / fly', 12)}
      <text x="300" y="80" text-anchor="middle" font-size="12" fill="${F.gra}">eikene = rutene</text></svg>` },
  t4: { tekst: 'Risiko = sannsynlighet × konsekvens. Du kan redusere risikoen ved å gjøre ulykken mindre sannsynlig – og ved å gjøre følgene mindre alvorlige. Farten påvirker begge deler.',
    svg: `<svg viewBox="0 0 600 220" ${S} role="img" aria-label="Risiko er sannsynlighet ganger konsekvens, med eksempler på tiltak for hver"><rect width="600" height="220" fill="#fff"/>
      ${boks(20, 20, 160, 54, F.blaL, F.bla, 'Sannsynlighet', 15, 800)}
      <text x="200" y="54" text-anchor="middle" font-size="26" font-weight="800" fill="${F.ink}">×</text>
      ${boks(220, 20, 160, 54, F.gulL, F.gul, 'Konsekvens', 15, 800)}
      <text x="400" y="54" text-anchor="middle" font-size="26" font-weight="800" fill="${F.ink}">=</text>
      ${boks(420, 20, 160, 54, F.rodL, F.rod, 'Risiko', 15, 800)}
      <text x="100" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="${F.ink}">Ned med:</text>
      <text x="100" y="125" text-anchor="middle" font-size="12" fill="${F.ink}">uthvilt sjåfør</text>
      <text x="100" y="143" text-anchor="middle" font-size="12" fill="${F.ink}">gode dekk og bremser</text>
      <text x="100" y="161" text-anchor="middle" font-size="12" fill="${F.ink}">lavere fart</text>
      <text x="100" y="179" text-anchor="middle" font-size="12" fill="${F.ink}">bedre veg og sikt</text>
      <text x="300" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="${F.ink}">Ned med:</text>
      <text x="300" y="125" text-anchor="middle" font-size="12" fill="${F.ink}">setebelte</text>
      <text x="300" y="143" text-anchor="middle" font-size="12" fill="${F.ink}">midtrekkverk</text>
      <text x="300" y="161" text-anchor="middle" font-size="12" fill="${F.ink}">sikret last</text>
      <text x="300" y="179" text-anchor="middle" font-size="12" fill="${F.ink}">lavere fart</text>
      <text x="300" y="210" text-anchor="middle" font-size="12" fill="${F.gra}">Dobbel fart gir fire ganger så mye bevegelsesenergi.</text></svg>` }
};

TLL.registrer({
  id: 'bl-kap6',
  fag: 'Bransjelære',
  nr: 6,
  tittel: 'Transport- og logistikkbransjens grunnelementer',
  kortTittel: 'Samferdsel og trafikksikkerhet',
  oppsett: 'fokus',
  ingress: 'Hvordan Norge planlegger veger, jernbane, havner og flyplasser, hvem som bestemmer hva, og hvordan transportnettet henger sammen. Du lærer om nullvisjonen og trafikksikkerhet, om miljøulempene ved transport – og om hva bane, sjø og fly betyr for bransjen.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'forklare hovedtrekkene i norsk samferdselspolitikk' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Lysark, avatarvideo og spill kommer. */
  fastePoster: {
    spill: '/spill/kjapt/?k=bl-kap6',
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:6',
    ovelsesbank: false
  },
  exitTicket: [
    'Hva er Nasjonal transportplan, og hvem vedtar den?',
    'Hva betyr nullvisjonen, og nevn ett tiltak som gjør vegene tryggere.',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    laerebok: 'Bransjelære, kapittel 6 (s. 135–179)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 6',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Trafikksikkerhet» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Nasjonal transportplan',
    kort: 'Hva NTP er, hvem som lager og vedtar den, og hvilke mål Norge har for transportsystemet.',
    bok: 'Bransjelære 6.1 (s. 136–140). NB: Boka viser NTP 2018–2029 – gjeldende plan er NTP 2025–2036.',
    mal: ['forklare hva Nasjonal transportplan er og hvordan den blir til','gjengi det overordnede målet for transportpolitikken med egne ord','forklare hvorfor transport over grensene henger sammen med EU og EØS'],
    punkter: [
      '<b>Nasjonal transportplan (NTP)</b> er regjeringens plan for veg, jernbane, sjø og luftfart. Den legges fram som en stortingsmelding og behandles i <b>Stortinget</b>.',
      'Gjeldende plan er <b>NTP 2025–2036</b>. Planen ser tolv år fram, med størst vekt på de første seks årene. Den <b>rulleres</b> (lages på nytt) hvert fjerde år.',
      'Det <b>overordnede målet</b>: et effektivt, miljøvennlig og trygt transportsystem i hele landet i 2050.',
      'Under dette ligger mål om <b>bedre framkommelighet</b> for folk og næringsliv, <b>klima og miljø</b>, <b>nullvisjonen</b> for drepte og hardt skadde, <b>ny teknologi</b> og <b>mer for pengene</b>.',
      'NTP 2025–2036 prioriterer <b>vedlikehold og fornying</b> av det vi allerede har, framfor mange nye store prosjekter.',
      '<b>Transportvirksomhetene</b> lager grunnlaget: Statens vegvesen og Nye Veier (veg), Bane NOR og Jernbanedirektoratet (bane), Kystverket (sjø) og Avinor (luft).',
      'Norge er med i <b>EØS</b>. EUs indre marked bygger på fri flyt av varer, tjenester, arbeidskraft og kapital. EU bygger et felles transportnett, <b>TEN-T</b>, som Norge er koblet til.'
    ],
    ekstra: SAK('I samfunnskunnskap lærer du hvordan Stortinget og regjeringen fungerer. NTP er et godt eksempel på hvordan politiske vedtak påvirker hverdagen din som sjåfør eller lagerarbeider.'),
    ndla: [N.ntp, N.ntpFram, N.norskSam, N.euSam, N.regjNtp],
    arbeidsbok: 'Flervalgsoppgavene 6.1–6.10',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Vegen du kjører på', tekst:['Hver gang du kjører gjennom en ny tunnel eller over en ny bru, har noen bestemt det for mange år siden.','Det startet kanskje med et innspill fra en kommune, en bedrift eller en tillitsvalgt.','Transportarbeidere har meninger om vegene – og de kan bli hørt.'], sporsmal:['Hvilken veg eller strekning i nærheten trenger en forbedring?','Hvem kunne du sagt fra til?'], handling:'Finn ut om det er et prosjekt fra NTP i ditt fylke, og hva det skal løse.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: samferdselspolitikk', kort:[
        ['Samferdsel','Transport av folk, gods og informasjon.'],
        ['Samferdselspolitikk','Politiske valg om hvordan transportsystemet skal være.'],
        ['NTP','Nasjonal transportplan – regjeringens langsiktige plan for transport.'],
        ['Stortingsmelding','Dokument der regjeringen legger fram en politikk for Stortinget.'],
        ['Rullere','Lage en plan på nytt med jevne mellomrom.'],
        ['Infrastruktur','Faste anlegg som veger, skinner, havner og flyplasser.'],
        ['Transportvirksomhet','Etat eller selskap som har ansvar for en del av transportsystemet.'],
        ['TEN-T','EUs felles transportnett i Europa.'],
        ['EØS','Avtalen som gjør Norge til en del av EUs indre marked.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'NTP', sp:[
        { q:'Hva er Nasjonal transportplan?', a:['Regjeringens langsiktige plan for veg, bane, sjø og luft','En rutetabell for bussen','En plan for én bedrift','En lov om fartsgrenser'], r:0, f:'NTP viser prioriteringene i transportpolitikken.' },
        { q:'Hvem behandler NTP?', a:['Stortinget','Kommunestyret','Statens vegvesen alene','Fylkeskommunen'], r:0, f:'Regjeringen legger den fram, Stortinget behandler den.' },
        { q:'Hvilken NTP gjelder nå?', a:['NTP 2025–2036','NTP 2018–2029','NTP 2010–2019','Det finnes ingen'], r:0, f:'Boka viser en eldre plan.' },
        { q:'Hvor ofte blir NTP laget på nytt?', a:['Hvert fjerde år','Hvert år','Hvert tiende år','Aldri'], r:0, f:'Planen rulleres hvert fjerde år.' },
        { q:'Hvem har ansvaret for sjø i transportvirksomhetene?', a:['Kystverket','Avinor','Bane NOR','Statens vegvesen'], r:0, f:'Kystverket har ansvar for farleder, fyr og los.' },
        { q:'Hva er det overordnede målet i NTP?', a:['Et effektivt, miljøvennlig og trygt transportsystem i hele landet','Flest mulig nye motorveger','Billigst mulig drivstoff','Flere flyplasser'], r:0, f:'Målet gjelder fram mot 2050.' }
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Hvem har ansvaret?', instr:'Koble transportvirksomheten med ansvarsområdet.', par:[
        ['Statens vegvesen','Riksveger, førerkort og kontroll av kjøretøy'],
        ['Bane NOR','Jernbanenettet: skinner, stasjoner og signaler'],
        ['Kystverket','Farleder, fyr, merking og los'],
        ['Avinor','De statlige lufthavnene og flysikring'],
        ['Nye Veier','Utbygging av en del store riksveger']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'NTP i praksis', sp:[
        { q:'Ryfylke Nærfrakt sliter med en smal og rasutsatt fylkesveg. Hvor kan bedriften påvirke?', a:['Gi innspill til fylkeskommunen og til arbeidet med neste NTP','Ingen steder','Bare til EU','Bare til politiet'], r:0, f:'Både fylket og staten tar imot innspill.' },
        { q:'NTP 2025–2036 prioriterer vedlikehold. Hva betyr det for en sjåfør?', a:['Flere strekninger blir utbedret, men det kan bli færre store nye prosjekter','At ingen veger blir bygget','At vegene blir dårligere','Ingenting'], r:0, f:'Planen vil ta vare på det vi har.' },
        { q:'Hvorfor er EØS-avtalen viktig for en norsk transportbedrift?', a:['Den gir felles regler og adgang til markedet i Europa','Den gjør drivstoff gratis','Den bestemmer bussrutene i kommunen','Den er ikke viktig'], r:0, f:'Fri flyt av varer og tjenester.' },
        { q:'Hvorfor ser NTP så langt fram som tolv år?', a:['Store prosjekter tar lang tid å planlegge og bygge','Fordi politikerne liker lange planer','Fordi det er lov','Det gjør den ikke'], r:0, f:'Infrastruktur varer i generasjoner.' },
        { q:'Hva er et eksempel på «mer for pengene» i transportpolitikken?', a:['Å velge tiltak som gir mest nytte for kostnaden','Å bygge så dyrt som mulig','Å la være å vedlikeholde','Å kutte all kollektivtransport'], r:0, f:'Samfunnsøkonomisk lønnsomhet.' },
        { q:'Hvilken av disse er en del av TEN-T?', a:['Øresundsbrua, som knytter Skandinavia til kontinentet','En kommunal boligveg','En gårdsveg','En skolegård'], r:0, f:'TEN-T skal binde Europa sammen.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder samferdselspolitikken', sp:[
        { q:'Hvorfor kan mål i NTP noen ganger komme i konflikt med hverandre?', a:['For eksempel kan ny veg gi bedre framkommelighet, men også mer utslipp og naturinngrep','De er aldri i konflikt','Fordi målene er like','Fordi Stortinget er uenig om alt'], r:0, f:'Politikk handler om å veie mål mot hverandre.' },
        { q:'Hva er det beste argumentet for å prioritere vedlikehold framfor nye store prosjekter?', a:['Mange flere strekninger blir tryggere og mer pålitelige for pengene','Det er billigere å bygge nytt','Folk liker ikke nye veger','Det finnes ikke gode argumenter'], r:0, f:'Men andre mener store prosjekter gir mer på lang sikt.' },
        { q:'Hvorfor er det viktig å vite at læreboka viser en eldre NTP?', a:['Mål og tall endrer seg, så du må sjekke gjeldende plan','Det spiller ingen rolle','Fordi boka er feil om alt','Fordi NTP aldri endres'], r:0, f:'Kildekritikk: sjekk om kilden er oppdatert.' },
        { q:'Hvordan kan transportbransjen påvirke samferdselspolitikken?', a:['Gjennom bransjeorganisasjoner, fagforeninger, innspill og høringer','Den kan ikke påvirke','Bare ved å streike','Bare gjennom EU'], r:0, f:'NTP har høringer der alle kan gi innspill.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Skriv et innspill til NTP', q:'Tenk deg at du jobber i Ryfylke Nærfrakt. Skriv et kort innspill (5–8 setninger) til neste NTP om en strekning eller et problem i Rogaland.', punkter:[
        'Hvilken strekning eller hvilket problem gjelder det?',
        'Hvem rammes, og hvordan?',
        'Hvilket NTP-mål henger det sammen med?',
        'Hva foreslår du?',
        'Hva kan være motargumenter?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Transportnettverket',
    figur: FIGUR.t2,
    kort: 'De fire fysiske nettverkene, knutepunkter og lenker, nav-eike-systemer og hvordan kollektivruter er bygget opp.',
    bok: 'Bransjelære 6.2 (s. 140–145)',
    mal: ['nevne de fire fysiske transportnettverkene i Norge','forklare hva knutepunkter, lenker og nav-eike-systemer er','beskrive ulike typer kollektivruter'],
    punkter: [
      'Transportsystemet består av fire fysiske nettverk: <b>vegnettet</b>, <b>jernbanenettet</b>, <b>havnenettet</b> med farleder og <b>flyplassnettet</b>. I tillegg kommer rør for olje og gass og nett for informasjon.',
      'Et nettverk består av <b>lenker</b> (strekninger) og <b>knutepunkter</b> (kryss, terminaler, havner, stasjoner). Sjåføren jobber mest på lenkene, logistikkarbeideren i knutepunktene.',
      'Offentlige veger deles i <b>europa- og riksveger</b> (staten), <b>fylkesveger</b> (fylkeskommunen) og <b>kommunale veger</b> (kommunen). Til sammen er det over 95 000 km offentlig veg.',
      'Godstransport er ofte bygget som <b>nav-eike-systemer</b>: Store biler kjører mellom terminaler (navene), mindre biler distribuerer ut til kundene (eikene).',
      'Kollektivruter kan være <b>radielle</b> (fra sentrum og ut), <b>pendelruter</b> (gjennom sentrum mellom to områder) og <b>ringruter</b> (rundt mellom flere områder).',
      'En bussrute trenger nok folk i <b>influensområdet</b> – de som bor innenfor gangavstand til holdeplassene. Tog og bybane trenger enda flere.',
      'I grisgrendte strøk er <b>skoleskyssen</b> ofte grunnlaget for kollektivtilbudet.'
    ],
    ndla: [N.nettverk, N.struktur, N.veinett, N.nettEmne],
    arbeidsbok: 'Oppgavene om transportnettverk i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Knutepunktet', tekst:['Et lager midt i et knutepunkt er som et hjerte. Gods pumpes inn og ut hele døgnet.','Stopper det ett sted, merkes det i butikkhyllene dagen etter.','Du er en del av blodomløpet i samfunnet.'], sporsmal:['Hva skjer i ditt nærområde hvis lastebilene stopper i tre dager?','Hvilke jobber i transport er viktigst for at samfunnet skal fungere?'], handling:'Tegn vegnettet rundt der du bor som et nav-eike-system.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: transportnettverk', kort:[
        ['Transportnettverk','Sammenhengende system av strekninger og knutepunkter.'],
        ['Lenke','En strekning mellom to knutepunkter.'],
        ['Knutepunkt','Sted der ruter eller transportformer møtes.'],
        ['Nav-eike-system','Struktur der ruter går ut fra et sentralt nav.'],
        ['Radiell rute','Rute mellom sentrum og et område utenfor.'],
        ['Pendelrute','Rute som går gjennom sentrum mellom to områder.'],
        ['Ringrute','Rute som går rundt mellom flere områder.'],
        ['Influensområde','Området der folk bor nær nok til å bruke en rute.'],
        ['Fylkesveg','Veg som fylkeskommunen har ansvaret for.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Nettverk', sp:[
        { q:'Hvilke fire fysiske nettverk har vi?', a:['Veg, jernbane, havn og flyplass','Veg, sykkel, gange og buss','Internett, telefon, TV og radio','Butikk, lager, terminal og kunde'], r:0, f:'I tillegg kommer rør og informasjonsnett.' },
        { q:'Hva er et knutepunkt?', a:['Et sted der ruter eller transportformer møtes','En lang veg','En lastebil','En type knute på stroppen'], r:0, f:'For eksempel en terminal eller stasjon.' },
        { q:'Hvem har ansvaret for fylkesvegene?', a:['Fylkeskommunen','Staten','Kommunen','EU'], r:0, f:'Navnet sier det.' },
        { q:'Hva er en radiell rute?', a:['En rute mellom sentrum og et område utenfor','En rute rundt byen','En rute mellom to land','En flyrute'], r:0, f:'Som en radius i en sirkel.' },
        { q:'Hva er navet i et nav-eike-system for gods?', a:['Terminalen eller lageret','Kunden','Lastebilen','Sjåføren'], r:0, f:'Rutene går ut fra navet.' },
        { q:'Hvor mye offentlig veg er det i Norge, omtrent?', a:['Over 95 000 km','Rundt 1 000 km','Rundt 10 000 km','Over 1 million km'], r:0, f:'Fordelt på stat, fylke og kommune.' }
      ]},
      { type:'sort', id:'t2-s1', nivaa:2, tittel:'Lenke eller knutepunkt?', instr:'Sorter eksemplene.', kat:['Lenke','Knutepunkt'], items:[
        ['E39 mellom Stavanger og Sandnes',0,'En strekning.'],
        ['Jernbanen mellom Stavanger og Egersund',0,'En strekning.'],
        ['Farleden inn Boknafjorden',0,'En strekning til sjøs.'],
        ['Risavika havn',1,'Her møtes sjø og veg.'],
        ['Alnabru godsterminal',1,'Her møtes tog og bil.'],
        ['Stavanger lufthavn Sola',1,'Her møtes fly og veg.'],
        ['En stor rundkjøring',1,'Her møtes flere veger.'],
        ['Ryfast-tunnelen',0,'En strekning.']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Nettverk i praksis', sp:[
        { q:'Ryfylke Nærfrakt kjører gods fra terminalen på Forus ut til butikker i Ryfylke. Hva slags system er det?', a:['Nav-eike-system','Ringrute','Punkt-til-punkt mellom land','Rørtransport'], r:0, f:'Terminalen er navet.' },
        { q:'Bussen går fra Sandnes, gjennom Stavanger sentrum og videre til Randaberg. Hva slags rute er det?', a:['Pendelrute','Radiell rute','Ringrute','Matebuss'], r:0, f:'Den pendler gjennom sentrum.' },
        { q:'Hvorfor er knutepunkter viktige for logistikkarbeidere?', a:['Det er der godset sorteres, lagres og lastes om','Det er der det er minst arbeid','Fordi sjåførene bor der','De er ikke viktige'], r:0, f:'Terminaler og lagre ligger i knutepunkter.' },
        { q:'En kommune vil ha buss til et nytt boligfelt. Hva avgjør om ruta lønner seg?', a:['Hvor mange som bor innenfor gangavstand til holdeplassene','Fargen på bussen','Hvor gammel sjåføren er','Været'], r:0, f:'Influensområdet gir trafikkgrunnlaget.' },
        { q:'Hvorfor er det ofte bare skolebusser i grisgrendte strøk?', a:['Elevene gir et trafikkgrunnlag som ellers mangler','Fordi voksne ikke får ta buss','Fordi det er billigere','Det er ikke slik'], r:0, f:'Utenom skoletider er tilbudet ofte lite.' },
        { q:'Hvorfor må kapasiteten i knutepunktene følge med når trafikken øker?', a:['Ellers blir det kø og forsinkelser selv om vegene er gode','Fordi det er pent','Det trenger den ikke','Fordi knutepunktene er små'], r:0, f:'Flaskehalser oppstår ofte i knutepunkter.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder nettverket', sp:[
        { q:'Hvorfor kan arealplanlegging avgjøre om en by får et godt kollektivtilbud?', a:['Boliger samlet langs en linje gir nok passasjerer til hyppige avganger','Den har ingen betydning','Fordi alle har bil','Fordi bussen kjører uansett'], r:0, f:'Tett utbygging gir trafikkgrunnlag.' },
        { q:'Hva er en fordel med nav-eike-systemer for godstransport?', a:['Store volumer samles og kjøres effektivt mellom terminaler','Godset kommer alltid raskere fram','De krever ingen terminaler','De er alltid billigst for en enkelt pakke'], r:0, f:'Men omlasting i navet tar tid.' },
        { q:'Hvorfor er det sårbart når et nettverk har få alternative ruter?', a:['Stenges én veg, for eksempel av ras, blir hele området isolert','Det er ikke sårbart','Fordi folk kjører mer','Fordi det blir flere ruter'], r:0, f:'Beredskap handler om alternative ruter.' },
        { q:'Hva skjer med transporten når et knutepunkt er en flaskehals?', a:['Det oppstår kø og forsinkelser som sprer seg i hele nettverket','Ingenting','Det blir raskere','Det blir mindre trafikk'], r:0, f:'Ett punkt kan påvirke hele systemet.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:2, tittel:'Finn rutetypene', q:'Finn et rutekart for Kolumbus eller en annen by du kjenner. Se etter rutetypene.', punkter:[
        'Finn én radiell rute',
        'Finn én pendelrute',
        'Finnes det en ringrute?',
        'Hvor er de viktigste knutepunktene?',
        'Hvor ville du lagt en ny rute, og hvorfor?'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Stat, fylke og kommune',
    kort: 'De tre forvaltningsnivåene i samferdsel: hvem som har ansvar for veger, kollektivtransport, skoleskyss, drosjer og havner.',
    bok: 'Bransjelære 6.3 (s. 145–147)',
    mal: ['forklare hvilket ansvar staten, fylkeskommunene og kommunene har i samferdsel','forklare hvordan kollektivtransport og skoleskyss blir organisert','finne riktig myndighet for et samferdselsproblem'],
    punkter: [
      '<b>Staten</b> har ansvaret for europa- og riksveger, jernbanen, farledene og de statlige lufthavnene. Styringen skjer gjennom NTP og statsbudsjettet.',
      '<b>Fylkeskommunen</b> har ansvaret for <b>fylkesvegene</b>, <b>kollektivtransporten</b>, <b>skoleskyss</b> for videregående skole, <b>drosjeløyver</b> og <b>fiskerihavnene</b>.',
      'Fylkeskommunen kan drive kollektivtransporten selv, men kjøper den oftest gjennom <b>anbud</b>. I Rogaland er det Kolumbus som organiserer kollektivtrafikken.',
      '<b>Kommunen</b> har ansvaret for <b>kommunale veger</b>, <b>arealplanlegging</b>, <b>kommunale havner</b> og <b>skyss for grunnskoleelever</b>.',
      'Hovedregelen for skoleskyss: <b>2 km</b> for 1. trinn, <b>4 km</b> for resten av grunnskolen og <b>6 km</b> for videregående. Farlig skoleveg kan også gi rett til skyss.',
      'Kommunale havner finansieres av <b>avgifter</b> fra skipene som bruker dem.',
      'Når du har et problem med en veg, er første spørsmål: <b>Hvem eier vegen?</b> Det står på skiltene (E, rv., fv.) og i kartløsninger.'
    ],
    ekstra: SAK('Fylkeskommunen og kommunen er en del av lokaldemokratiet. I samfunnskunnskap lærer du hvordan du kan påvirke lokalpolitikken – også samferdsel.'),
    ndla: [N.regSam, N.komSam, N.samf],
    arbeidsbok: 'Oppgavene om forvaltningsnivåene i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Hvem eier hullet?', tekst:['Et dypt hull i vegen ødela en felg på varebilen. Sjåføren ringte kommunen. Kommunen sa: «Det er fylkesveg.»','Fylket sa: «Send skjema.» Det tok tre uker.','Den som vet hvem som har ansvaret, får ting gjort raskere.'], sporsmal:['Har du opplevd at det var vanskelig å finne ut hvem som har ansvaret for noe?','Hvordan kan du finne ut av det?'], handling:'Finn ut om vegen utenfor skolen er riksveg, fylkesveg eller kommunal veg.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: forvaltningsnivåer', kort:[
        ['Forvaltningsnivå','Stat, fylkeskommune eller kommune.'],
        ['Fylkeskommune','Det regionale nivået, med ansvar blant annet for kollektivtransport og fylkesveger.'],
        ['Kommune','Det lokale nivået, med ansvar blant annet for kommunale veger og arealplanlegging.'],
        ['Anbud','Konkurranse der selskaper gir tilbud på å utføre et oppdrag.'],
        ['Løyve','Tillatelse til å drive persontransport eller godstransport mot betaling.'],
        ['Arealplan','Kommunens plan for hva områdene skal brukes til.'],
        ['Skoleskyss','Gratis transport til og fra skolen for elever som har rett til det.'],
        ['Fiskerihavn','Havn for fiskeflåten, som fylkeskommunen har ansvaret for.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Hvem har ansvaret?', sp:[
        { q:'Hvem har ansvaret for kollektivtransporten med buss i fylket?', a:['Fylkeskommunen','Staten','Kommunen','Bussjåføren'], r:0, f:'Ofte gjennom anbud.' },
        { q:'Hvem har ansvaret for skyss av grunnskoleelever?', a:['Kommunen','Fylkeskommunen','Staten','Foreldrene alene'], r:0, f:'Fylkeskommunen har ansvaret for videregående.' },
        { q:'Hvem har ansvaret for europavegene?', a:['Staten','Kommunen','Fylkeskommunen','EU'], r:0, f:'Statens vegvesen og Nye Veier.' },
        { q:'Hvem lager arealplanene?', a:['Kommunen','Staten','Avinor','Kystverket'], r:0, f:'Etter plan- og bygningsloven.' },
        { q:'Hvor langt må det være til skolen for å ha rett til skyss i videregående?', a:['6 km','2 km','4 km','10 km'], r:0, f:'Hovedregelen er 6 km.' },
        { q:'Hva er et anbud?', a:['En konkurranse der selskaper gir tilbud på et oppdrag','En gave','En lov','En type billett'], r:0, f:'Det laveste eller beste tilbudet vinner.' }
      ]},
      { type:'match', id:'t3-m1', nivaa:2, tittel:'Hvor sender du saken?', instr:'Koble problemet med riktig myndighet.', par:[
        ['Hull i en fylkesveg','Fylkeskommunen'],
        ['Bussruta til skolen går for sjelden','Fylkeskommunen (Kolumbus i Rogaland)'],
        ['Ny lastesone ved butikkene i sentrum','Kommunen'],
        ['Farlig kryss på E39','Statens vegvesen'],
        ['Søknad om drosjeløyve','Fylkeskommunen']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Ansvar i praksis', sp:[
        { q:'Ryfylke Nærfrakt vil legge inn anbud på skolekjøring i fylket. Hvem lyser ut oppdraget?', a:['Fylkeskommunen','Kommunen alene','Statens vegvesen','Skolen'], r:0, f:'Fylkeskommunen kjøper skyss og kollektivtransport.' },
        { q:'En elev i 1. trinn bor 2,5 km fra skolen. Har eleven rett til skyss?', a:['Ja, hovedregelen er 2 km for 1. trinn','Nei, grensen er 6 km','Nei, grensen er 4 km','Bare om vinteren'], r:0, f:'For de yngste er grensen kortere.' },
        { q:'Kommunen vil bygge et nytt boligfelt. Hvorfor er det viktig for transportbransjen?', a:['Det påvirker hvor det trengs veger, ruter og leveranser','Det har ingen betydning','Fordi boliger er dyre','Fordi det blir mindre trafikk'], r:0, f:'Arealplaner styrer transportbehovet.' },
        { q:'Hvorfor samordner fylket og kommunen skoleskyssen?', a:['Så samme buss kan kjøre både grunnskole- og vgs-elever, og det blir billigere','For å lage kø','For å gjøre det vanskelig','De samordner ikke'], r:0, f:'Også fridager blir ofte samordnet.' },
        { q:'Hvordan finner du ut om en veg er fylkesveg?', a:['Se på vegnummeret på skilt eller i kart (fv.)','Spør en tilfeldig person','Se på fargen på asfalten','Det går ikke'], r:0, f:'E = europaveg, rv. = riksveg, fv. = fylkesveg.' },
        { q:'Hvem må et drosjeselskap få løyve fra?', a:['Fylkeskommunen','Kommunen','Politiet','Kystverket'], r:0, f:'Fylkeskommunen er løyvemyndighet for drosje.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder ansvarsdelingen', sp:[
        { q:'Hva er en fordel med at fylkeskommunen har ansvaret for kollektivtransporten?', a:['De kjenner de regionale behovene og kan se ruter på tvers av kommunene','Ingen fordel','Fordi staten ikke kan kjøre buss','Fordi kommunene er for store'], r:0, f:'Reiser går ofte på tvers av kommunegrenser.' },
        { q:'Hva kan være en ulempe med anbud på kollektivtransport?', a:['Lavest pris kan gå ut over lønn, arbeidsvilkår eller kvalitet','Det blir alltid dyrere','Det er ulovlig','Ingen ulempe'], r:0, f:'Derfor stilles det krav i anbudene.' },
        { q:'Hvorfor er det en utfordring at ansvaret for vegene er delt på tre nivåer?', a:['Det kan bli ulik standard og uklart for brukerne hvem de skal kontakte','Det er ingen utfordring','Fordi det blir for få veger','Fordi staten bestemmer alt'], r:0, f:'Men det gir også lokal styring.' },
        { q:'Hvordan kan du som innbygger påvirke kollektivtilbudet der du bor?', a:['Gi innspill til fylkespolitikerne, delta i høringer eller kontakte Kolumbus','Det går ikke','Bare ved å kjøpe bil','Bare ved å flytte'], r:0, f:'Lokaldemokratiet er åpent for innspill.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Den farlige skolevegen', intro:'Ryfylke Nærfrakt har flere sjåfører som merker at barn går langs en smal fylkesveg uten fortau til skolen. Det er mørkt om morgenen, og vogntogene møter barna i 80 km/t.', steg:[
        { q:'Hvem bør bedriften kontakte om vegen?', valg:[
          { t:'Fylkeskommunen, som eier vegen, og kommunen, som har ansvar for skoleskyssen', ok:true, f:'Begge nivåene har ansvar i denne saken.' },
          { t:'Statens vegvesen, siden det er en veg', ok:false, f:'Fylkesveger er fylkeskommunens ansvar.' },
          { t:'Ingen – det er ikke bedriftens problem', ok:false, f:'Sjåførene er en del av trafikksikkerheten.' }
        ]},
        { q:'Hva kan være et raskt tiltak mens dere venter på svar?', valg:[
          { t:'Be sjåførene senke farten og være ekstra oppmerksomme på strekningen', ok:true, f:'Bedriften kan selv redusere risikoen.' },
          { t:'Be sjåførene tute på barna', ok:false, f:'Det skremmer og løser ikke noe.' },
          { t:'Kjøre en annen veg uten å si noe', ok:false, f:'Problemet forsvinner ikke.' }
        ]},
        { q:'Kommunen sier at barna kan ha rett til skyss fordi vegen er farlig. Hva betyr det?', valg:[
          { t:'Barn kan få skyss selv om de bor nærmere enn avstandsgrensen, hvis skolevegen er særlig farlig', ok:true, f:'Farlig skoleveg kan gi rett til skyss.' },
          { t:'At ingen barn får skyss', ok:false, f:'Farlig veg kan nettopp gi rett til skyss.' },
          { t:'At vegen blir stengt', ok:false, f:'Det er sjelden løsningen.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Trafikksikkerhet og nullvisjonen',
    figur: FIGUR.t4,
    kort: 'Nullvisjonen, målene for 2030 og 2050, hva som avgjør risikoen – og hvorfor farten betyr så mye.',
    bok: 'Bransjelære 6.4 og 6.5 (s. 147–155). NB: Tallene i boka er fra før NTP 2025–2036.',
    mal: ['forklare hva nullvisjonen er og hvilke mål Norge har for trafikksikkerhet','forklare at risiko er sannsynlighet ganger konsekvens','begrunne hvorfor fart, hvile og sikret last er viktig for yrkessjåfører'],
    punkter: [
      '<b>Nullvisjonen:</b> Ingen skal bli drept eller hardt skadd i trafikken. Transportsystemet skal tilpasses at mennesker gjør feil.',
      '<b>Målet i NTP 2025–2036:</b> Maksimalt <b>350 drepte og hardt skadde i 2030</b>, av dem maksimalt <b>50 drepte</b>. I <b>2050</b> skal ingen omkomme i vegtrafikken.',
      '<b>Risiko = sannsynlighet × konsekvens.</b> Se tegningen.',
      'Sannsynligheten for ulykker avhenger av <b>føreren</b> (trøtthet, rus, mobilbruk, erfaring), <b>kjøretøyet</b> (bremser, dekk), <b>føret</b>, <b>vegen</b> og <b>trafikkmiljøet</b>.',
      'Konsekvensen avhenger av <b>masse og fart</b>. Bevegelsesenergien øker med farten i andre: <b>Dobbel fart gir fire ganger så mye energi</b> – og omtrent fire ganger så lang bremselengde.',
      'Når et tungt kjøretøy er med i en ulykke, blir følgene ofte svært alvorlige fordi massen er så stor. Yrkessjåfører har derfor et <b>ekstra ansvar</b>.',
      'Myndighetene bruker mange tiltak: midtrekkverk, fartsgrenser, fotobokser, kontroller, krav til hviletid, opplæring og kampanjer.',
      '<b>Risikoaksept:</b> Hvor mye risiko vi godtar, påvirkes av tidspress og vaner. En god arbeidsplass gjør det lett å velge det trygge.'
    ],
    ekstra: TLL7,
    ndla: [N.nullvisjon, N.trafikk, N.risiko, N.hektisk, N.faktorer, N.aktsomhet, N.tsTest, N.svvTs],
    arbeidsbok: 'Oppgavene om trafikkulykker og nullvisjonen i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Ti minutter forsinket', tekst:['Kunden ringer. Du er ti minutter forsinket. Du kjenner at foten blir tyngre på gassen.','Men ti minutter kan ingen kunde kreve at du risikerer livet for.','En god sjåfør kommer litt for sent – men kommer alltid fram.'], sporsmal:['Når kjenner du press til å ta risiko?','Hva kan du si til en kunde eller sjef som presser deg?'], handling:'Skriv ned én setning du kan si neste gang noen presser deg til å kjøre fortere enn du bør.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: trafikksikkerhet', kort:[
        ['Nullvisjonen','Visjonen om at ingen skal bli drept eller hardt skadd i trafikken.'],
        ['Etappemål','Delmål på vei mot visjonen, for eksempel tallet for 2030.'],
        ['Risiko','Sannsynlighet ganger konsekvens.'],
        ['Sannsynlighet','Hvor lett det er at noe skjer.'],
        ['Konsekvens','Hvor alvorlige følgene blir.'],
        ['Bevegelsesenergi','Energien et kjøretøy har i fart. Øker med farten i andre.'],
        ['Risikoaksept','Hvor mye risiko en person eller et miljø godtar.'],
        ['Midtrekkverk','Rekkverk mellom kjørefeltene som hindrer møteulykker.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Nullvisjonen', sp:[
        { q:'Hva er nullvisjonen?', a:['At ingen skal bli drept eller hardt skadd i trafikken','At ingen skal kjøre bil','At det skal være null biler i byene','At det ikke skal bygges nye veger'], r:0, f:'Den ligger til grunn for trafikksikkerhetsarbeidet.' },
        { q:'Hva er målet for 2030?', a:['Maksimalt 350 drepte og hardt skadde, av dem maksimalt 50 drepte','Ingen trafikkulykker','Maksimalt 1000 drepte','Halvparten så mange biler'], r:0, f:'Etappemålet i NTP 2025–2036.' },
        { q:'Hva er risiko?', a:['Sannsynlighet ganger konsekvens','Bare hvor ofte noe skjer','Bare hvor ille det blir','Fart ganger tid'], r:0, f:'Begge deler teller.' },
        { q:'Hva skjer med bevegelsesenergien når farten dobles?', a:['Den blir fire ganger så stor','Den dobles','Den halveres','Den er lik'], r:0, f:'Energien øker med farten i andre.' },
        { q:'Hva er et eksempel på et tiltak som reduserer konsekvensen av en ulykke?', a:['Setebelte','Mobiltelefon','Høyere fart','Mørke klær'], r:0, f:'Setebeltet gjør ulykken mindre alvorlig.' },
        { q:'Når skal ingen omkomme i vegtrafikken ifølge NTP?', a:['I 2050','I 2026','I 2100','Aldri'], r:0, f:'Det langsiktige målet.' }
      ]},
      { type:'sort', id:'t4-s1', nivaa:2, tittel:'Sannsynlighet eller konsekvens?', instr:'Sorter tiltakene etter hva de først og fremst reduserer.', kat:['Sannsynlighet for ulykke','Konsekvens av ulykke'], items:[
        ['Ta pauser og hvile nok',0,'Trøtthet øker sannsynligheten.'],
        ['Legge bort mobilen',0,'Distraksjon gir ulykker.'],
        ['Kjettinger på glatt føre',0,'Bedre veggrep.'],
        ['Daglig kontroll av bremser',0,'Feil oppdages før de gir ulykker.'],
        ['Bruke setebelte',1,'Skadene blir mindre.'],
        ['Midtrekkverk',1,'Hindrer de verste møteulykkene.'],
        ['Sikre lasten',1,'Løs last kan drepe ved en ulykke.'],
        ['Kollisjonsputer',1,'Skadene blir mindre.']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Trafikksikkerhet i praksis', sp:[
        { q:'Du kjører et vogntog på 50 tonn. Hvorfor er farten viktigere for deg enn for en personbil?', a:['Massen er mye større, så energien og skadene ved en ulykke blir mye større','Det er den ikke','Fordi vogntog har dårligere bremser','Fordi du sitter høyere'], r:0, f:'Energi = masse og fart.' },
        { q:'Sjefen ber deg kjøre en tur til selv om du har kjørt maks tid i dag. Hva gjør du?', a:['Sier nei og viser til kjøre- og hviletidsreglene','Kjører fordi sjefen ber om det','Kjører uten sjåførkort','Kjører fort for å bli ferdig'], r:0, f:'Hvile er et sikkerhetstiltak og lovpålagt.' },
        { q:'Du kjenner deg trøtt på E39 en sen kveld. Hva er riktig?', a:['Stoppe på et trygt sted og hvile','Skru opp musikken og kjøre videre','Åpne vinduet og kjøre fortere','Drikke energidrikk og fortsette'], r:0, f:'Bare søvn hjelper mot trøtthet.' },
        { q:'Hvorfor er mobilbruk under kjøring så farlig?', a:['Du ser bort fra vegen, og hjernen er opptatt med noe annet','Fordi mobilen kan bli ødelagt','Det er ikke farlig med handsfree','Fordi det koster penger'], r:0, f:'Et par sekunder kan være nok.' },
        { q:'En kollega sier: «Jeg kjører alltid litt over fartsgrensen, det har gått fint i ti år.» Hva er problemet med tankegangen?', a:['At det har gått bra, betyr ikke at risikoen er borte – den er høy risikoaksept','At han har rett','At han kjører for sakte','Ingen problemer'], r:0, f:'Flaks er ikke sikkerhet.' },
        { q:'Hvordan kan sikret last redusere konsekvensen av en ulykke?', a:['Lasten blir liggende i stedet for å skyte fram mot førerhuset','Den kan ikke det','Bilen blir lettere','Lasten blir billigere'], r:0, f:'Løs last kan drepe føreren.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder trafikksikkerheten', sp:[
        { q:'Hvorfor sier nullvisjonen at systemet skal tilpasses at mennesker gjør feil?', a:['Fordi feil alltid vil skje, og vegen og bilen bør hindre at en feil blir dødelig','Fordi mennesker aldri gjør feil','Fordi sjåførene ikke har ansvar','Fordi det er billigere'], r:0, f:'For eksempel midtrekkverk.' },
        { q:'Hvordan kan en bedrift redusere risikoaksepten blant sjåførene?', a:['Realistiske ruter, ingen straff for å komme sent på grunn av sikkerhet, og opplæring','Bonus for å kjøre fort','Straff for forsinkelser','Ingenting'], r:0, f:'Kulturen styrer valgene.' },
        { q:'Hvorfor er det vanskelig å nå målet for 2030?', a:['Tallene må ned mye på få år, og mange tiltak tar tid å gjennomføre','Fordi målet allerede er nådd','Fordi det er for få biler','Fordi ingen bryr seg'], r:0, f:'Det krever innsats fra både myndigheter og trafikanter.' },
        { q:'Hva er sammenhengen mellom arbeidsvilkår og trafikksikkerhet for yrkessjåfører?', a:['Tidspress, lange dager og lav lønn kan gi trøtthet og risikovilje','Det er ingen sammenheng','Høy lønn gir flere ulykker','Bare været påvirker sikkerheten'], r:0, f:'Derfor er kjøre- og hviletid regulert.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:3, tittel:'Min egen risiko', q:'Tenk over en tur du ofte kjører eller sitter på. Gjør en enkel risikovurdering.', punkter:[
        'Hvor på turen er sannsynligheten for ulykke størst, og hvorfor?',
        'Hva kunne gjort konsekvensene alvorlige?',
        'Hva kan du selv gjøre for å redusere risikoen?',
        'Hva kan andre (vegeier, arbeidsgiver) gjøre?',
        'Hva er din egen risikoaksept – og er du fornøyd med den?'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Miljø og klima i transport',
    kort: 'Klimagasser, svevestøv, støy og naturinngrep – og hvordan nye energibærere og avgifter skal få ned utslippene.',
    bok: 'Bransjelære 6.6 (s. 155–161)',
    mal: ['nevne de viktigste miljøulempene ved vegtransport','forklare hvorfor svevestøv er verst på kalde vinterdager','sammenligne energibærere for kjøretøy'],
    punkter: [
      'Miljøulempene ved vegtransport: <b>klimagasser</b> (CO<sub>2</sub>), <b>lokal luftforurensning</b> (svevestøv og NO<sub>x</sub>), <b>støy</b> og <b>naturinngrep</b> som tar natur og stenger dyreliv ute.',
      '<b>Klimagasser:</b> Forbrenning av diesel og bensin gir CO<sub>2</sub>, som bidrar til global oppvarming.',
      '<b>Svevestøv</b> er små partikler som kan trenge ned i lungene. Piggdekk på bar asfalt gir mye støv. Ved <b>inversjon</b> – kald luft nær bakken og varmere luft over – blir forurensningen liggende lavt.',
      '<b>Euro-klassene</b> for motorer (Euro VI er strengest) setter grenser for utslipp. Nyere motorer slipper ut mindre, og avgiftene belønner renere kjøretøy.',
      '<b>Energibærere:</b> diesel, bensin, biodrivstoff, biogass, batteri (el) og hydrogen. Batterielektriske lastebiler er i rask vekst. Hydrogen kan passe for lange avstander og tung last, men har få fyllestasjoner.',
      'NTP har mål om å bidra til <b>Norges klima- og miljømål</b> og å <b>begrense tapet av natur</b>.',
      'Å flytte gods fra <b>veg til sjø og bane</b> kan gi lavere utslipp per tonn.'
    ],
    ekstra: GRONN,
    ndla: [N.ulemper, N.forUlemp, N.ettersp],
    arbeidsbok: 'Oppgavene om miljøulemper i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Lufta i Stavanger', tekst:['En kald, stille januardag kan lufta i byen bli så dårlig at folk med astma holder seg inne.','Mye av støvet kommer fra dekk mot asfalt.','Hver bil bidrar litt. Hver sjåfør kan også bidra litt til å gjøre det bedre.'], sporsmal:['Hvem rammes mest av dårlig luft?','Hva kan en sjåfør gjøre for å forurense mindre?'], handling:'Sjekk luftkvaliteten i nærmeste by på luftkvalitet.info.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: miljø', kort:[
        ['Klimagass','Gass som bidrar til global oppvarming, for eksempel CO<sub>2</sub>.'],
        ['Svevestøv','Små partikler i lufta som kan skade lungene.'],
        ['Inversjon','Kald luft ligger nær bakken under varmere luft, og forurensningen blir liggende.'],
        ['NO<sub>x</sub>','Nitrogenoksider fra forbrenning, som gir lokal forurensning.'],
        ['Euro VI','Den strengeste europeiske utslippsklassen for tunge motorer.'],
        ['Energibærer','Det som lagrer energien i kjøretøyet: diesel, batteri, hydrogen.'],
        ['Biogass','Gass laget av avfall, for eksempel matavfall og husdyrgjødsel.'],
        ['Naturmangfold','Variasjonen i natur, arter og landskap.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Miljøulemper', sp:[
        { q:'Hvilken gass gir mest bidrag til global oppvarming fra transport?', a:['CO<sub>2</sub>','Oksygen','Nitrogen i lufta','Helium'], r:0, f:'Den kommer fra forbrenning av fossilt drivstoff.' },
        { q:'Når er svevestøv verst?', a:['På kalde, tørre vinterdager med piggdekk på bar asfalt','På regnfulle sommerdager','Om natta i juli','Når det snør mye'], r:0, f:'Tørr, bar asfalt og piggdekk gir mye støv.' },
        { q:'Hva er inversjon?', a:['Kald luft nær bakken under varmere luft','Sterk vind','Mye regn','Varmt vær om vinteren'], r:0, f:'Da blir forurensningen liggende.' },
        { q:'Hvilken Euro-klasse er strengest?', a:['Euro VI','Euro I','Euro III','Euro II'], r:0, f:'Høyere tall = strengere krav.' },
        { q:'Hva er en energibærer?', a:['Det som lagrer energien i kjøretøyet','En type lastebil','En sjåfør','En type dekk'], r:0, f:'For eksempel diesel, batteri eller hydrogen.' },
        { q:'Hvilken av disse er en miljøulempe ved vegtransport?', a:['Støy','Bedre framkommelighet','Flere arbeidsplasser','Raskere levering'], r:0, f:'Også naturinngrep og utslipp.' }
      ]},
      { type:'match', id:'t5-m1', nivaa:2, tittel:'Energibærere', instr:'Koble energibæreren med en typisk fordel eller utfordring.', par:[
        ['Batteri (el)','Ingen utslipp fra eksosrøret, men lang ladetid og tunge batterier'],
        ['Hydrogen','Rask fylling og lang rekkevidde, men få fyllestasjoner'],
        ['Biogass','Kan lages av avfall, men krever egne tankanlegg'],
        ['Diesel','Lang rekkevidde og mange stasjoner, men høye CO<sub>2</sub>-utslipp'],
        ['Biodiesel (HVO)','Kan brukes i mange dieselmotorer, men råvarene er begrenset']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Miljø i praksis', sp:[
        { q:'Ryfylke Nærfrakt vurderer en elektrisk distribusjonsbil. Hva bør de sjekke først?', a:['Om rekkevidden og ladetiden passer rutene deres','Fargen på bilen','Om sjåføren liker musikk','Ingenting'], r:0, f:'Bilen må passe oppdraget.' },
        { q:'Kommunen innfører midlertidig forbud mot dieselbiler på en dag med svært dårlig luft. Hvorfor?', a:['For å redusere lokal luftforurensning når det er inversjon','For å tjene penger','For å straffe sjåfører','Det skjer aldri'], r:0, f:'Det kan brukes ved akutt dårlig luft.' },
        { q:'Hvordan kan en sjåfør redusere utslippene uten ny bil?', a:['Jevn kjøring, riktig dekktrykk, mindre tomgang og god ruteplanlegging','Kjøre fortere','Bruke mer klimaanlegg','Ha motoren i gang i pausene'], r:0, f:'Kjørestil betyr mye for forbruket.' },
        { q:'Hvorfor kan det være bedre for miljøet å sende gods med tog fra Oslo til Stavanger?', a:['Toget frakter mye gods med lavere utslipp per tonn','Toget er alltid raskest','Toget har ingen utslipp','Det er ikke bedre'], r:0, f:'Men det krever omlasting i terminalene.' },
        { q:'Hva kan gjøres for å redusere svevestøv fra trafikken?', a:['Vaske og binde støv på vegene, og redusere bruken av piggdekk i byene','Kjøre fortere','Bruke flere piggdekk','Ingenting'], r:0, f:'Mange byer har piggdekkgebyr.' },
        { q:'Hvorfor gir nyere Euro-klasse lavere avgifter i mange ordninger?', a:['For å belønne kjøretøy med lavere utslipp','For å gjøre det dyrere å ha nye biler','Fordi de er tyngre','Det gjør de ikke'], r:0, f:'Avgifter brukes som styringsmiddel.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder miljøtiltakene', sp:[
        { q:'Hvorfor er det ikke nok at nye biler er utslippsfrie for å løse alle miljøproblemer i transport?', a:['Svevestøv fra dekk, støy og naturinngrep fra nye veger blir ikke borte','Det er nok','Fordi elbiler forurenser mest','Fordi alle har gamle biler'], r:0, f:'Miljø er mer enn CO<sub>2</sub>.' },
        { q:'Hva er en ulempe med å flytte mer gods fra veg til bane?', a:['Det krever omlasting og terminaler, og toget kommer ikke helt fram til kunden','Det er ingen ulemper','Toget slipper ut mer','Det tar alltid kortere tid'], r:0, f:'Bil trengs ofte på første og siste del.' },
        { q:'Hvorfor kan ny veg både være bra og dårlig for miljøet?', a:['Den kan gi kortere kjøring og mindre kø, men også mer trafikk og tap av natur','Den er alltid bra','Den er alltid dårlig','Den påvirker ikke miljøet'], r:0, f:'Det kalles å veie fordeler mot ulemper.' },
        { q:'Hvorfor brukes avgifter som virkemiddel i miljøpolitikken?', a:['De gjør det lønnsomt å velge det miljøvennlige','De gjør alt dyrere uten effekt','For å straffe sjåfører','De brukes ikke'], r:0, f:'Pris påvirker valg.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:2, tittel:'Grønn transport for Ryfylke Nærfrakt', q:'Ryfylke Nærfrakt vil kutte utslippene sine med 30 prosent på fem år. Lag et forslag med tre tiltak.', punkter:[
        'Hvilke tre tiltak foreslår du?',
        'Hvilken miljøulempe reduserer hvert tiltak?',
        'Hva koster det, og hva sparer bedriften?',
        'Hva er utfordringene?',
        'Hvordan kan sjåførene og lagerarbeiderne bidra?'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Jernbane, sjø og luft',
    kort: 'Hvordan bane, sjø og fly er bygget opp i Norge, hvem som har ansvaret, og hva de betyr for gods og passasjerer.',
    bok: 'Bransjelære 6.7 (s. 161–179)',
    mal: ['beskrive hvordan jernbane-, sjø- og lufttransporten er organisert i Norge','forklare hva intermodal transport og TEU er','vurdere fordeler og ulemper ved ulike transportformer'],
    punkter: [
      '<b>Jernbane:</b> Den første banen, Hovedbanen fra Christiania til Eidsvoll, åpnet i 1854. <b>Bane NOR</b> har ansvaret for skinnene. <b>Alnabru</b> i Oslo er den største godsterminalen. <b>Ofotbanen</b> frakter mest gods målt i tonn.',
      'Tog er mest konkurransedyktig på <b>lange strekninger med store volumer</b>. Omlasting mellom tog og bil skjer i <b>intermodale terminaler</b>.',
      '<b>Sjø:</b> <b>Kystverket</b> har ansvaret for farleder, merking, fyr og los. Havnene er stort sett <b>kommunale</b>. Viktige skipstyper er roro-skip, konteinerskip, tankskip, hurtigbåter og ferjer.',
      '<b>TEU</b> = én 20-fots konteiner. En 40-fots konteiner = 2 TEU. Det brukes til å måle kapasitet i havner og på skip.',
      'Ferjer er en del av <b>vegnettet</b>. Hurtigbåter er et eget <b>kollektivtilbud</b>.',
      '<b>Luft:</b> <b>Avinor</b> driver over 40 statlige lufthavner, blant dem et unikt nett av <b>kortbaneflyplasser</b>. Fly brukes til passasjerer, post og gods som haster, for eksempel fersk sjømat til Asia.',
      '<b>Nettverksselskaper</b> (som SAS) sender passasjerer og bagasje videre via knutepunkter. <b>Punkt-til-punkt-selskaper</b> flyr direkte mellom to flyplasser.'
    ],
    ndla: [N.jernbane, N.sjo, N.havner, N.fly, N.luftOppg, N.forUlemp],
    arbeidsbok: 'Oppgavene om jernbane, sjø og luft i kapittel 6',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Laksen som flyr', tekst:['Laksen ble tatt opp av merden i Ryfylke i går. I morgen ligger den på et sushibrett i Seoul.','Den har vært med lastebil, terminal, fly og kanskje enda en bil på veien.','Hvert ledd må fungere. Det er det logistikk handler om.'], sporsmal:['Hvilke transportformer har en vare du har kjøpt i dag, vært innom?','Hvilket ledd tror du er mest sårbart?'], handling:'Velg en vare du har hjemme, og tegn hvilken vei den kan ha reist til deg.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: bane, sjø og luft', kort:[
        ['Bane NOR','Selskapet som har ansvaret for jernbanenettet.'],
        ['Intermodal transport','Transport der godset bytter transportform uten at lastbæreren åpnes.'],
        ['TEU','Twenty-foot Equivalent Unit – én 20-fots konteiner.'],
        ['Farled','Merket seilingsrute til sjøs.'],
        ['Roro-skip','Skip der kjøretøy kan rulle av og på.'],
        ['Kystverket','Etaten som har ansvaret for farleder, fyr og los.'],
        ['Avinor','Selskapet som driver de statlige lufthavnene.'],
        ['Kortbaneflyplass','Flyplass med kort rullebane, typisk i distriktene.'],
        ['Nettverksselskap','Flyselskap som sender passasjerer videre via knutepunkter.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Bane, sjø og luft', sp:[
        { q:'Hvem har ansvaret for jernbanenettet?', a:['Bane NOR','Avinor','Kystverket','Kommunen'], r:0, f:'Bane NOR eier og drifter skinner og stasjoner.' },
        { q:'Hva er en TEU?', a:['Én 20-fots konteiner','Én lastebil','Ett tonn','Én pall'], r:0, f:'En 40-fots konteiner er 2 TEU.' },
        { q:'Hvem har ansvaret for farleder og fyr?', a:['Kystverket','Avinor','Statens vegvesen','Bane NOR'], r:0, f:'Kystverket har også lostjenesten.' },
        { q:'Hvem driver de statlige lufthavnene?', a:['Avinor','SAS','Norwegian','Kystverket'], r:0, f:'Avinor er et statlig selskap.' },
        { q:'Hva er et roro-skip?', a:['Et skip der kjøretøy kan rulle av og på','Et tankskip','En robåt','Et cruiseskip'], r:0, f:'Roll-on, roll-off.' },
        { q:'Når åpnet den første jernbanen i Norge?', a:['1854','1754','1954','1904'], r:0, f:'Hovedbanen mellom Christiania (Oslo) og Eidsvoll.' }
      ]},
      { type:'match', id:'t6-m1', nivaa:2, tittel:'Velg transportform', instr:'Koble oppdraget med den transportformen som passer best.', par:[
        ['Fersk sjømat til Japan','Fly'],
        ['500 konteinere med varer fra Kina','Konteinerskip'],
        ['Matvarer fra Oslo til Stavanger hver natt','Godstog og lastebil'],
        ['Jernmalm fra Kiruna til Narvik','Ofotbanen'],
        ['Pakker til kunder i Sandnes','Varebil']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Transportformer i praksis', sp:[
        { q:'Ryfylke Nærfrakt skal sende en konteiner fra Stavanger til Rotterdam. Hva er mest sannsynlig?', a:['Bil til havna og skip videre','Fly hele veien','Tog under Nordsjøen','Varebil hele veien'], r:0, f:'Sjø er vanlig for konteinere til kontinentet.' },
        { q:'Hva er en intermodal terminal?', a:['Et sted der lastbæreren flyttes mellom for eksempel tog og bil','En flyplass for passasjerer','Et lager uten porter','En bensinstasjon'], r:0, f:'Godset blir i konteineren eller traileren.' },
        { q:'Hvorfor er hurtigbåten viktig for øyene i Ryfylke?', a:['Den gir et kollektivtilbud der det ikke er veg','Den er billigere enn bil','Den frakter mest gods','Den er ikke viktig'], r:0, f:'Mange øysamfunn er avhengige av båt.' },
        { q:'En havn oppgir at den håndterte 80 000 TEU i fjor. Hva betyr det?', a:['Den håndterte konteinere tilsvarende 80 000 tjuefots konteinere','80 000 tonn','80 000 skip','80 000 lastebiler'], r:0, f:'TEU måler konteinervolum.' },
        { q:'Hvorfor flyr mange via Oslo eller København til andre verdensdeler?', a:['Nettverksselskaper samler passasjerer i store knutepunkter','Fordi det er kortest','Fordi alle må innom Oslo','Det gjør de ikke'], r:0, f:'Nav-eike-systemer finnes også i luftfart.' },
        { q:'Hvorfor er tog lite brukt til korte godsoppdrag?', a:['Omlasting til og fra bil tar tid og koster, og lønner seg best på lange strekninger','Fordi tog er ulovlig','Fordi tog er for raske','Det er mye brukt'], r:0, f:'Tog er best på lange strekninger med store volumer.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder transportformene', sp:[
        { q:'Hvorfor er det vanskelig å få mer gods over fra veg til bane i Norge?', a:['Lange avstander, få innbyggere, enkeltspor og behov for omlasting gjør det krevende','Det er enkelt','Fordi toget er ulovlig for gods','Fordi alle bor ved jernbanen'], r:0, f:'Men det er et politisk mål.' },
        { q:'Hva er det beste argumentet for å beholde kortbaneflyplassene i distriktene?', a:['De gir rask tilgang til sykehus, arbeid og resten av landet der avstandene er store','De er billige å drive','Alle bruker dem hver dag','Det finnes ingen argumenter'], r:0, f:'Motargument: høye kostnader per passasjer.' },
        { q:'Hvorfor er sjøtransport viktig for et land som Norge?', a:['Lang kyst, mye eksport og import, og store volumer kan fraktes med lave utslipp per tonn','Fordi vi ikke har veger','Fordi fly er forbudt','Den er ikke viktig'], r:0, f:'Mye av importen kommer sjøveien.' },
        { q:'Hva er en svakhet ved at mange transportkjeder går gjennom noen få store knutepunkter?', a:['Stopper ett knutepunkt, rammes hele kjeden','Det er ingen svakhet','Det gjør transporten tregere hver dag','Det gir for mange ruter'], r:0, f:'Sårbarhet og beredskap.' }
      ]},
      { type:'case', id:'t6-case', nivaa:3, tittel:'Case: Laks til Seoul', intro:'Et oppdrettsselskap i Ryfylke spør Ryfylke Nærfrakt om hjelp til å få fersk laks til Seoul. Laksen må fram innen tre døgn.', steg:[
        { q:'Hvilken hovedtransportform velger dere for strekningen til Asia?', valg:[
          { t:'Fly', ok:true, f:'Ferskvare med kort holdbarhet til et annet kontinent krever fly.' },
          { t:'Skip', ok:false, f:'Skip bruker flere uker.' },
          { t:'Tog', ok:false, f:'Det finnes ingen praktisk togrute innen tre døgn.' }
        ]},
        { q:'Hvordan kommer laksen fra Ryfylke til flyet?', valg:[
          { t:'Termobil til en flyplass med fraktfly eller videre forbindelse', ok:true, f:'Kjeden starter og slutter med bil.' },
          { t:'Hurtigbåt med passasjerer', ok:false, f:'Hurtigbåten er ikke laget for store mengder kjølegods.' },
          { t:'Vanlig varebil uten kjøling', ok:false, f:'Fersk fisk må holdes kald hele veien.' }
        ]},
        { q:'Hva er den største risikoen i denne transportkjeden?', valg:[
          { t:'At kjølekjeden brytes eller at en forsinkelse gjør at flyet går uten laksen', ok:true, f:'Tid og temperatur er kritisk.' },
          { t:'At laksen blir for tung', ok:false, f:'Vekten er kjent på forhånd.' },
          { t:'At det er for mange flyplasser', ok:false, f:'Det er ikke problemet.' }
        ]}
      ]}
    ]
  }
  ]
});
})();
