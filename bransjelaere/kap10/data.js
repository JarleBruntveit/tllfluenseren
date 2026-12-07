/* =====================================================================
   KAPITTELDATA – Bransjelære kap 10 Et likeverdig og inkluderende yrkesfellesskap
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk),
   NDLA-emnet «Plikter og rettigheter i arbeidslivet» (CC BY-SA, lenket til – ikke kopiert),
   arbeidsmiljøloven, ferieloven og likestillings- og diskrimineringsloven (Lovdata).
   Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift, samme som i kap 1–3).
   Tverrfaglig kobling: Samfunnskunnskap → Arbeidsliv (/fellesfag/samfunnskunnskap/arbeidsliv/).
   Faglige presiseringer i forhold til læreboka:
   - Plikten til å ha skriftlige rutiner for intern varsling gjelder virksomheter med minst
     fem arbeidstakere (aml. § 2A-3), ikke alle arbeidsgivere.
   - Tvist om oppsigelse går til domstolene (tingretten), ikke Arbeidsretten.
   - Detaljer om foreldrepermisjon endres ofte og er derfor holdt på et overordnet nivå.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/';
const N = {
  emne:       ['Plikter og rettigheter i arbeidslivet', 'https://ndla.no/e/bransjelare-tp-tol-vg2---ressurssamling/plikter-og-rettigheter-i-arbeidslivet/e7ae78ef91', 'Emne'],
  likeverd:   ['Likeverd og inkludering i arbeidslivet', NDLA_R + 'likeverd-og-inkludering-i-arbeidslivet/bb1788fd77', 'Fagstoff'],
  stedAVaere: ['Jobben – et sted å være', NDLA_R + 'jobben---et-sted-a-vare/b74a5d4e17', 'Fagstoff'],
  aml:        ['Arbeidsmiljøloven', NDLA_R + 'arbeidsmiljoloven/1e62455559', 'Fagstoff'],
  rettPlikt:  ['Rettigheter og plikter i arbeidslivet', NDLA_R + 'rettigheter-og-plikter-i-arbeidslivet/ea3e9251ba', 'Fagstoff'],
  godtMiljo:  ['Bidra til et godt arbeidsmiljø', NDLA_R + 'bidra-til-et-godt-arbeidsmiljo/ebfd0c20f8', 'Fagstoff'],
  trepart:    ['Trepartssamarbeidet', NDLA_R + 'trepartssamarbeidet/622638a8b7', 'Fagstoff'],
  fagforening:['Hvilken fagforening passer for meg?', NDLA_R + 'hvilken-fagforening-passer-for-meg/e64a9a8573', 'Film'],
  fagorg:     ['Fagorganisert eller ikke?', NDLA_R + 'fagorganisert-eller-ikke/372ce67ff5', 'Oppgave'],
  varsling:   ['Varsling', NDLA_R + 'varsling/2cfe98c78f', 'Fagstoff'],
  verneutstyr:['Personlig verneutstyr', NDLA_R + 'personlig-verneutstyr/cb30ea1759', 'Fagstoff'],
  kravAml:    ['Krav i arbeidsmiljøloven', NDLA_R + 'krav-i-arbeidsmiljoloven/2dea56ca1e', 'Fagstoff'],
  lovdataAml: ['Arbeidsmiljøloven på Lovdata', 'https://lovdata.no/dokument/NL/lov/2005-06-17-62', 'Kilde'],
  lovdataFerie:['Ferieloven på Lovdata', 'https://lovdata.no/dokument/NL/lov/1988-04-29-21', 'Kilde'],
  arbtilsynet:['Arbeidstilsynet: Varsling', 'https://www.arbeidstilsynet.no/arbeidsforhold/varsling/', 'Kilde'],
  sakArbeidsliv:['Samfunnskunnskap på TLLfluenseren: Arbeidsliv', '/fellesfag/samfunnskunnskap/arbeidsliv/', 'Fellesfag'],
  ubIA:       ['Inkluderende arbeidsliv i ungdomsbedrift', '/ungdomsbedrift/inkluderende-arbeidsliv/', 'TLLfluenseren']
};

/* ---------- Tverrfaglig kobling: vises i tema som henger sammen med samfunnskunnskap ---------- */
const SAK = (tekst) => `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Samfunnskunnskap.</b> ${tekst} <a href="/fellesfag/samfunnskunnskap/arbeidsliv/">Gå til Samfunnskunnskap → Arbeidsliv →</a></div>`;

/* ---------- UB-spor: felles forklaring som vises over UB-oppgavene ---------- */
const UB = (tekst) => `<div class="panel" style="border-left:5px solid #f2b84b"><b>UB-spor (valgfritt).</b> Er du med i en ungdomsbedrift, bruker du <b>din egen bedrift</b> i denne oppgaven. Er du ikke med i UB, bruker du <b>Ryfylke Nærfrakt AS</b> fra kapitlet. ${tekst} <a href="/ungdomsbedrift/inkluderende-arbeidsliv/">Les mer om inkluderende arbeidsliv i UB →</a></div>`;

/* ---------- Forklaringstegninger (tema.figur) – egne SVG-er laget for TLLfluenseren ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const fSvg = (w, h, label, innhold) => `<svg viewBox="0 0 ${w} ${h}" ${S} role="img" aria-label="${label}"><rect width="${w}" height="${h}" fill="#ffffff"/>${innhold}</svg>`;
const boks = (x, y, w, h, fill, stroke, tekst, fs = 14, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;
const pil = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${F.ink}" stroke-width="2.5" marker-end="url(#pil)"/>`;
const pilDef = `<defs><marker id="pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${F.ink}"/></marker></defs>`;

const FIGUR = {
  t1: { tekst: 'Likeverd betyr at alle har samme verdi. Inkludering er det vi gjør for at alle skal høre til. Hersketeknikker og diskriminering trekker i motsatt retning.',
    svg: fSvg(600, 260, 'To piler: inkludering med tilhørighet, mestring og læring mot venstre, utestenging med diskriminering og hersketeknikker mot høyre',
      `${pilDef}
       ${boks(220, 20, 160, 46, F.gulL, F.gul, 'Arbeidsfellesskapet', 14, 800)}
       ${boks(30, 110, 230, 46, F.gronnL, F.gronn, 'Inkludering', 15, 800)}
       ${boks(340, 110, 230, 46, F.rodL, F.rod, 'Utestenging', 15, 800)}
       ${pil(270, 66, 180, 106)}${pil(330, 66, 420, 106)}
       <g font-size="13" fill="${F.ink}"><text x="145" y="188" text-anchor="middle">tilhørighet · mestring</text><text x="145" y="208" text-anchor="middle">læring · trygghet</text>
       <text x="455" y="188" text-anchor="middle">diskriminering</text><text x="455" y="208" text-anchor="middle">hersketeknikker · mobbing</text></g>
       <text x="300" y="246" text-anchor="middle" font-size="13" fill="${F.gra}">Alle på arbeidsplassen påvirker hvilken vei fellesskapet går.</text>`) },
  t2: { tekst: 'Arbeidsavtalen er en avtale med plikter på begge sider. Det arbeidsgiveren har plikt til, har arbeidstakeren rett til – og omvendt.',
    svg: fSvg(600, 270, 'Arbeidsavtalen i midten med arbeidsgivers plikter til venstre og arbeidstakers plikter til høyre',
      `${boks(215, 20, 170, 50, F.gulL, F.gul, 'Arbeidsavtalen', 16, 800)}
       <text x="140" y="104" text-anchor="middle" font-size="14" font-weight="800" fill="${F.bla}">Arbeidsgiver skal</text>
       <text x="460" y="104" text-anchor="middle" font-size="14" font-weight="800" fill="${F.gronn}">Arbeidstaker skal</text>
       ${boks(40, 118, 200, 38, F.blaL, F.bla, 'betale lønn', 13)}
       ${boks(40, 166, 200, 38, F.blaL, F.bla, 'gi arbeid', 13)}
       ${boks(40, 214, 200, 38, F.blaL, F.bla, 'ta vare på de ansatte', 13)}
       ${boks(360, 118, 200, 38, F.gronnL, F.gronn, 'gjøre jobben', 13)}
       ${boks(360, 166, 200, 38, F.gronnL, F.gronn, 'følge ordre', 13)}
       ${boks(360, 214, 200, 38, F.gronnL, F.gronn, 'være lojal', 13)}
       <path d="M300 70V250" stroke="${F.gra}" stroke-width="2" stroke-dasharray="6 6"/>`) },
  t5: { tekst: 'I trepartssamarbeidet møtes arbeidstakernes organisasjoner, arbeidsgivernes organisasjoner og staten. På hver arbeidsplass møtes tillitsvalgte og ledelsen.',
    svg: fSvg(600, 290, 'Trekant med arbeidstakerorganisasjoner, arbeidsgiverorganisasjoner og staten i hjørnene',
      `<path d="M300 70L110 230H490z" fill="${F.gulL}" stroke="${F.gul}" stroke-width="2"/>
       ${boks(200, 20, 200, 50, F.blaL, F.bla, 'Staten', 15, 800)}
       ${boks(20, 210, 220, 56, F.gronnL, F.gronn, 'Arbeidstakerne', 15, 800)}
       ${boks(360, 210, 220, 56, F.rodL, F.rod, 'Arbeidsgiverne', 15, 800)}
       <g font-size="12" fill="${F.gra}"><text x="130" y="284" text-anchor="middle">fagforeninger · LO, YS, Unio, Akademikerne</text>
       <text x="470" y="284" text-anchor="middle">NHO, Virke, Spekter, KS</text></g>
       <text x="300" y="160" text-anchor="middle" font-size="15" font-weight="700" fill="${F.ink}">Samarbeid og</text>
       <text x="300" y="180" text-anchor="middle" font-size="15" font-weight="700" fill="${F.ink}">forhandlinger</text>`) }
};

TLL.registrer({
  id: 'bl-kap10',
  fag: 'Bransjelære',
  nr: 10,
  tittel: 'Et likeverdig og inkluderende yrkesfellesskap',
  kortTittel: 'Likeverd og arbeidsliv',
  oppsett: 'fokus',
  ingress: 'Hva likeverd og inkludering betyr på jobben, hvilke plikter og rettigheter arbeidsgiver og arbeidstaker har, hva som gjelder ved oppsigelse og avskjed, hvordan du medvirker og varsler, hvem tillitsvalgte og fagforeninger er, og hva du har krav på av ferie og permisjon. Kapitlet henger tett sammen med samfunnskunnskap.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'drøfte hvilke krav og forventninger som stilles til et likeverdig og inkluderende yrkesfellesskap, og beskrive hvilke plikter og rettigheter arbeidsgiver og arbeidstaker har i arbeidslivet' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster (se transport-logistikk-lofteoperasjoner/felles/README.md):
     lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Lysark, avatarvideo og spill kommer. */
  fastePoster: {
    spill: '/spill/kjapt/?k=bl-kap10',
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:10',
    ovelsesbank: false
  },
  exitTicket: [
    'Nevn to plikter arbeidsgiveren har og to plikter arbeidstakeren har etter arbeidsavtalen.',
    'Hva er forskjellen på en oppsigelse og en avskjed?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    laerebok: 'Bransjelære, kapittel 10 (s. 271–293)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 10 (oppgave 10.1 og utover)',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Plikter og rettigheter i arbeidslivet» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Likeverd og inkludering',
    figur: FIGUR.t1,
    kort: 'Hva likeverd og inkludering betyr, hva diskriminering er, hvilke lover som beskytter deg, og hvordan hersketeknikker utestenger.',
    bok: 'Læreboka 10.1 (s. 272–276)',
    mal: ['forklare hva likeverd og et inkluderende yrkesfellesskap betyr','skille mellom direkte og indirekte diskriminering og nevne grunnlag det er forbudt å diskriminere på','kjenne igjen hersketeknikker og vite hva du kan gjøre når du ser dem'],
    punkter: [
      '<b>Likeverd</b> betyr at alle mennesker har samme verdi, uansett kjønn, alder, hudfarge, religion, funksjonsevne eller bakgrunn. Du skal møte alle med samme respekt.',
      'Et <b>inkluderende yrkesfellesskap</b> er en arbeidsplass der alle får høre til, lære og mestre. Yrkesfellesskapet ditt er ikke bare andre sjåfører eller lagerarbeidere – det er alle du møter i jobben: kolleger, kunder, passasjerer og folk fra andre bedrifter.',
      '<b>Diskriminering</b> er å behandle noen dårligere på grunn av hvem de er. <b>Direkte</b> diskriminering er når noen behandles dårligere enn andre. <b>Indirekte</b> diskriminering er når en regel ser lik ut for alle, men i praksis stenger noen ute.',
      '<b>Arbeidsmiljøloven</b> forbyr diskriminering på grunn av politisk syn, medlemskap i fagforening og alder, og forbyr at deltidsansatte og midlertidig ansatte behandles dårligere uten grunn.',
      '<b>Likestillings- og diskrimineringsloven</b> forbyr blant annet diskriminering på grunn av kjønn, graviditet, etnisitet, religion, livssyn, funksjonsnedsettelse, seksuell orientering og kjønnsidentitet.',
      'Arbeidsmiljøloven krever også et godt <b>psykososialt arbeidsmiljø</b>: Ingen skal utsettes for trakassering, og arbeidet skal legges til rette slik at du får kontakt med andre.',
      'Berit Ås beskrev fem <b>hersketeknikker</b>: usynliggjøring, latterliggjøring, tilbakeholding av informasjon, dobbeltstraff (du får skylda uansett hva du gjør) og påføring av skyld og skam. De får folk til å føle seg mindre verdt.',
      'Du kan gjøre mye selv: inkludere nye, si fra når noen blir holdt utenfor, og melde fra til leder eller verneombud om trakassering.'
    ],
    ekstra: SAK('Diskriminering, rasisme og utenforskap er også tema i samfunnskunnskap. Der drøfter du årsaker og tiltak i hele samfunnet.'),
    ndla: [N.emne, N.likeverd, N.stedAVaere, N.godtMiljo],
    arbeidsbok: '10.20, 10.21, 10.22',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Hvem holder døra?', tekst:['Første dag på en ny arbeidsplass er det mange som husker resten av livet. Hvem som sa hei. Hvem som viste vei. Hvem som ikke gjorde det.','Du trenger ikke være sjef for å skape et godt arbeidsmiljø. Det holder å se de andre.','Å inkludere koster nesten ingenting. Å bli holdt utenfor koster mye.'], sporsmal:['Hvordan var det å være ny i klassen eller i praksis?','Hva gjorde noen som fikk deg til å føle deg velkommen?'], handling:'Denne uka: Snakk med én person i klassen eller i praksis som du vanligvis ikke snakker med.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: likeverd og inkludering', kort:[
        ['Likeverd','At alle mennesker har samme verdi.'],
        ['Inkludering','Å legge til rette for at alle skal høre til og delta.'],
        ['Yrkesfellesskap','Alle du møter i yrket ditt: kolleger, kunder, passasjerer og andre yrkesgrupper.'],
        ['Diskriminering','Å behandle noen dårligere på grunn av hvem de er.'],
        ['Direkte diskriminering','Når noen behandles dårligere enn andre i samme situasjon.'],
        ['Indirekte diskriminering','Når en regel som ser nøytral ut, i praksis stenger noen ute.'],
        ['Trakassering','Handlinger som skremmer, krenker eller plager noen.'],
        ['Psykososialt arbeidsmiljø','Hvordan folk har det med hverandre og med arbeidet sitt på jobben.'],
        ['Hersketeknikk','En måte å undertrykke eller holde andre nede på, ofte uten at det sies rett ut.'],
        ['Usynliggjøring','Å overse noen, for eksempel ved å glemme dem eller ikke lytte når de snakker.'],
        ['Latterliggjøring','Å gjøre narr av noen eller arbeidet deres.'],
        ['Likestillings- og diskrimineringsloven','Loven som forbyr diskriminering på grunn av blant annet kjønn, etnisitet og funksjonsnedsettelse.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Likeverd og diskriminering', sp:[
        { q:'Hva betyr likeverd?', a:['At alle får lik lønn','At alle mennesker har samme verdi','At alle har samme jobb','At alle må være like'], r:1, f:'Likeverd handler om verdi og respekt, ikke om at alle skal være eller få det samme.' },
        { q:'Hva er direkte diskriminering?', a:['At noen behandles dårligere enn andre på grunn av hvem de er','At alle får samme regler','At noen får mer ansvar fordi de er flinke','At en leder gir tydelige ordre'], r:0, f:'Direkte diskriminering er å behandle noen dårligere enn andre i samme situasjon.' },
        { q:'Hvilken lov forbyr diskriminering på grunn av medlemskap i fagforening?', a:['Vegtrafikkloven','Arbeidsmiljøloven','Ferieloven','Forbrukerkjøpsloven'], r:1, f:'Arbeidsmiljøloven verner mot diskriminering på grunn av politisk syn, fagforeningsmedlemskap og alder.' },
        { q:'Hvem står bak de fem hersketeknikkene?', a:['Gro Harlem Brundtland','Berit Ås','Abraham Maslow','Henrik Ibsen'], r:1, f:'Sosialpsykologen Berit Ås beskrev de fem hersketeknikkene.' },
        { q:'Hva er usynliggjøring?', a:['Å overse noen, for eksempel når de snakker','Å ha på seg refleksvest','Å jobbe nattskift','Å være taus om bedriftshemmeligheter'], r:0, f:'Den som blir oversett, kan føle seg uviktig og utenfor.' },
        { q:'Hvem hører til yrkesfellesskapet ditt?', a:['Bare de som har samme yrke som deg','Bare lederen din','Alle du møter i jobben, også kunder og andre yrkesgrupper','Bare de som er i samme fagforening'], r:2, f:'Læreplanen ser yrkesfellesskapet bredt: Alle du møter i yrkeslivet.' }
      ]},
      { type:'tf', id:'t1-tf', nivaa:1, tittel:'Sant eller usant: likeverd', ps:[
        ['Det er lov å behandle midlertidig ansatte dårligere enn fast ansatte uten grunn.', false, 'Arbeidsmiljøloven verner også deltidsansatte og midlertidig ansatte.'],
        ['Latterliggjøring er en hersketeknikk.', true, 'Det er en av de fem hersketeknikkene til Berit Ås.'],
        ['Indirekte diskriminering kan skje selv om regelen er lik for alle.', true, 'Regelen kan likevel stenge noen grupper ute i praksis.'],
        ['Arbeidsmiljøloven sier noe om hvordan vi skal ha det med hverandre på jobben.', true, 'Reglene om psykososialt arbeidsmiljø står i arbeidsmiljøloven.'],
        ['Hersketeknikker brukes bare av menn mot kvinner.', false, 'Alle kan bruke dem, og alle kan bli utsatt for dem.'],
        ['Det er forbudt å diskriminere på grunn av graviditet.', true, 'Likestillings- og diskrimineringsloven forbyr det.']
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Kjenn igjen hersketeknikken', instr:'Koble situasjonen på lageret med riktig hersketeknikk.', par:[
        ['Usynliggjøring','Lærlingen kommer med et forslag i morgenmøtet, men ingen svarer, og møtet går videre'],
        ['Latterliggjøring','En kollega gjør narr av hvordan den nye kjører trucken, mens andre ler'],
        ['Tilbakeholding av informasjon','Alle unntatt én får beskjed om at skiftet starter en time tidligere'],
        ['Dobbeltstraff','Spør du om hjelp, er du treg. Spør du ikke, får du kjeft for feilen'],
        ['Påføring av skyld og skam','Sjefen sier foran alle at «sånne som deg» aldri blir gode fagarbeidere']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Likeverd i praksis', sp:[
        { q:'Ryfylke Nærfrakt krever at alle sjåfører skal snakke flytende norsk, også de som bare kjører gods og aldri møter kunder. Hva kan dette være?', a:['Indirekte diskriminering','Godt HMS-arbeid','Styringsrett uten problemer','Lojalitetsplikt'], r:0, f:'Kravet ser likt ut for alle, men kan stenge ute folk med annen bakgrunn uten at jobben krever det.' },
        { q:'En søker får ikke jobb på terminalen fordi hun er gravid. Hva er dette?', a:['Lovlig, fordi jobben er fysisk','Direkte diskriminering','Indirekte diskriminering','En hersketeknikk'], r:1, f:'Hun blir behandlet dårligere på grunn av graviditet. Det er forbudt.' },
        { q:'Du ser at en kollega stadig blir holdt utenfor i lunsjen. Hva er det beste du kan gjøre først?', a:['Ingenting, det er ikke ditt ansvar','Invitere kollegaen med og si fra om det fortsetter','Klage til Arbeidstilsynet med en gang','Le med de andre'], r:1, f:'Alle kan bidra til inkludering. Fortsetter det, sier du fra til leder eller verneombud.' },
        { q:'Hva er et eksempel på inkludering på en terminal?', a:['Nye ansatte får en fast fadder de første ukene','Bare erfarne får delta på møter','Informasjon gis bare muntlig til dem som er på jobb','Lærlinger spiser alene'], r:0, f:'Fadderordning hjelper nye å lære og høre til.' },
        { q:'En lagerarbeider på 58 år blir ikke tilbudt kurs i det nye lagersystemet «fordi han snart skal pensjonere seg». Hva er problemet?', a:['Ingenting, det er sparsommelig','Det kan være diskriminering på grunn av alder','Det er brudd på ferieloven','Det er hans eget valg'], r:1, f:'Arbeidsmiljøloven verner mot diskriminering på grunn av alder.' },
        { q:'Hvorfor er det viktig at du kjenner igjen hersketeknikker?', a:['For å kunne bruke dem selv','For å kunne si fra og stoppe dem når du ser dem','Fordi de står i fraktbrevet','Fordi de gir høyere lønn'], r:1, f:'Når du ser hva som skjer, kan du gripe inn og hjelpe.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Drøft inkludering', sp:[
        { q:'Ryfylke Nærfrakt vil ansette en sjåfør som bruker høreapparat. Hva er den beste vurderingen?', a:['Bedriften bør vurdere hva sjåføren faktisk trenger for å gjøre jobben trygt, og legge til rette der det er mulig','Bedriften kan avslå fordi det er enklest','Søkeren må skjule høreapparatet','Det er ikke lov å spørre om noe'], r:0, f:'Funksjonsnedsettelse er et vernet grunnlag. Det avgjørende er om personen kan gjøre jobben, eventuelt med tilrettelegging.' },
        { q:'Hvorfor kan en arbeidsplass med mye «intern humor» likevel ha et dårlig psykososialt arbeidsmiljø?', a:['Fordi humor som går på bekostning av enkeltpersoner kan være latterliggjøring og holde folk utenfor','Fordi all humor er forbudt på jobb','Fordi humor gjør folk trege','Det kan den ikke'], r:0, f:'Det som er moro for noen, kan være krenkende for andre. Det avgjørende er hvordan det oppleves.' },
        { q:'Hva er den sterkeste grunnen til at bedrifter tjener på et inkluderende yrkesfellesskap?', a:['Folk som trives, lærer mer, er mindre syke og blir lenger i jobben','Det er billigere å ansette færre','Det gir automatisk høyere priser','Det fjerner behovet for HMS'], r:0, f:'Trivsel og tilhørighet gir bedre helse, lavere sykefravær og bedre arbeid.' },
        { q:'En kunde nekter å snakke med en sjåfør på grunn av hudfargen hans. Hva bør bedriften gjøre?', a:['Stille seg bak sjåføren, ta saken på alvor og vurdere kundeforholdet','Bytte sjåfør så kunden blir fornøyd','Be sjåføren ignorere det','Ingenting, kunden har alltid rett'], r:0, f:'Arbeidsgiveren skal beskytte ansatte mot trakassering, også fra kunder.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Drøft: Hva krever et likeverdig yrkesfellesskap?', q:'Drøft hvilke krav og forventninger som stilles til deg, kollegene dine og arbeidsgiveren for at yrkesfellesskapet skal være likeverdig og inkluderende. Bruk eksempler fra lager, terminal eller transport.', punkter:[
        'Forklar hva likeverd og inkludering betyr',
        'Minst ett krav fra loven (arbeidsmiljøloven eller likestillings- og diskrimineringsloven)',
        'Minst én forventning som ikke står i loven, men som kolleger har til hverandre',
        'Et eksempel på en hersketeknikk og hvordan den kan stoppes',
        'Argumenter fra flere sider og en kort konklusjon med din egen mening'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Arbeidsavtalen og pliktene på begge sider',
    figur: FIGUR.t2,
    kort: 'Forskjellen på individuell og kollektiv arbeidsavtale, hva arbeidsgiveren skal, hva du som arbeidstaker skal, og hva styringsretten er.',
    bok: 'Læreboka 10.2 (s. 276–279)',
    mal: ['forklare forskjellen på en individuell arbeidsavtale og en tariffavtale','beskrive pliktene til arbeidsgiver og arbeidstaker etter arbeidsavtalen','forklare hva styringsretten gir arbeidsgiveren lov til'],
    punkter: [
      'Pliktene og rettighetene i arbeidslivet står i <b>lover</b> (særlig arbeidsmiljøloven), i <b>tariffavtaler</b> og i din egen <b>arbeidsavtale</b>.',
      'Alle ansatte skal ha en <b>skriftlig arbeidsavtale</b>. Loven sier hva den minst skal inneholde, for eksempel arbeidssted, arbeidsoppgaver, arbeidstid, lønn, oppsigelsesfrister og eventuell prøvetid.',
      'En <b>tariffavtale</b> er en <b>kollektiv</b> avtale mellom en fagforening og en arbeidsgiver eller arbeidsgiverforening. Den fastsetter lønn og arbeidsvilkår for en hel gruppe ansatte.',
      '<b>Arbeidsgiver</b> har blant annet <b>lønnsplikt</b> (betale lønn for arbeidet), <b>sysselsettingsplikt</b> (gi deg arbeid, også i oppsigelsestiden) og <b>omsorgsplikt</b> (ta vare på sikkerhet og helse, og ha yrkesskadeforsikring).',
      '<b>Arbeidstaker</b> har <b>arbeidsplikt</b> (møte presist og gjøre jobben så godt du kan), <b>lydighetsplikt</b> (følge rimelige ordre) og <b>lojalitetsplikt</b> (ivareta arbeidsgiverens interesser).',
      '<b>Styringsretten</b> gir arbeidsgiveren rett til å lede, fordele og kontrollere arbeidet, og til å ansette og si opp – men bare innenfor lover og avtaler. En ordre om å kjøre med overlast er ikke en lovlig ordre.',
      'Lojalitetsplikten betyr blant annet at du ikke sprer bedriftshemmeligheter, ikke jobber for en konkurrent ved siden av, og er forsiktig med å henge ut bedriften i sosiale medier. Du har likevel <b>ytringsfrihet</b> og rett til å <b>varsle</b>.',
      'Kan du ikke jobbe fordi noe arbeidsgiveren har ansvar for stopper driften (for eksempel at trucken er i stykker), har du som hovedregel fortsatt krav på lønn.'
    ],
    ekstra: SAK('I samfunnskunnskap lærer du hvordan arbeidslivet i Norge er organisert, og hvorfor lover og avtaler beskytter arbeidstakerne.'),
    ndla: [N.emne, N.rettPlikt, N.aml, N.kravAml],
    arbeidsbok: '10.1–10.5 (flervalg), 10.23, 10.24',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Les før du signerer', tekst:['Mange signerer sin første arbeidsavtale uten å lese den. Det er som å kjøre en ny rute uten å se på kartet.','Arbeidsavtalen er din beskyttelse. Står det noe rart, er det lov å spørre.','Voksne fagarbeidere spør før de signerer – ikke etterpå.'], sporsmal:['Har du hatt en deltidsjobb eller sommerjobb? Fikk du skriftlig arbeidsavtale?','Hvem kan du spørre hvis du er usikker på noe i en avtale?'], handling:'Finn en mal for arbeidsavtale på nettet (for eksempel hos Arbeidstilsynet), og finn de fem viktigste punktene.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: arbeidsavtalen', kort:[
        ['Arbeidsavtale','Skriftlig avtale mellom deg og arbeidsgiveren om jobben, lønna og arbeidstiden.'],
        ['Individuell arbeidsavtale','Avtalen mellom én arbeidstaker og arbeidsgiveren.'],
        ['Tariffavtale','Kollektiv avtale mellom fagforening og arbeidsgiver om lønn og arbeidsvilkår for en gruppe.'],
        ['Prøvetid','En periode i starten av ansettelsen med kortere oppsigelsesfrist.'],
        ['Lønnsplikt','Arbeidsgiverens plikt til å betale lønn for arbeidet.'],
        ['Sysselsettingsplikt','Arbeidsgiverens plikt til å gi deg arbeid.'],
        ['Omsorgsplikt','Arbeidsgiverens plikt til å ta vare på helse og sikkerhet til de ansatte.'],
        ['Arbeidsplikt','Din plikt til å møte og gjøre jobben så godt du kan.'],
        ['Lydighetsplikt','Din plikt til å følge rimelige og lovlige ordre.'],
        ['Lojalitetsplikt','Din plikt til å ta vare på arbeidsgiverens interesser.'],
        ['Styringsrett','Arbeidsgiverens rett til å lede, fordele og kontrollere arbeidet.'],
        ['Overtid','Arbeid ut over den avtalte arbeidstiden, innenfor grensene i loven.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Arbeidsavtalen', sp:[
        { q:'Hvordan skal en arbeidsavtale være?', a:['Muntlig','Skriftlig','Den trengs bare for sjefer','Den trengs bare ved deltid'], r:1, f:'Alle arbeidstakere skal ha skriftlig arbeidsavtale.' },
        { q:'Hva er en tariffavtale?', a:['En avtale om bompenger','En kollektiv avtale mellom fagforening og arbeidsgiver om lønn og vilkår','Et fraktbrev','En forsikring på bilen'], r:1, f:'Tariffavtalen gjelder en hel gruppe arbeidstakere.' },
        { q:'Hvilken plikt har arbeidsgiveren?', a:['Lojalitetsplikt','Lønnsplikt','Lydighetsplikt','Arbeidsplikt'], r:1, f:'Arbeidsgiveren skal betale lønn for arbeidet du gjør.' },
        { q:'Hvilken plikt har arbeidstakeren?', a:['Sysselsettingsplikt','Omsorgsplikt','Lojalitetsplikt','Lønnsplikt'], r:2, f:'Arbeidstakeren skal ivareta arbeidsgiverens interesser.' },
        { q:'Hva betyr styringsrett?', a:['At arbeidstakeren bestemmer arbeidstiden','At arbeidsgiveren kan lede, fordele og kontrollere arbeidet','At staten styrer alle bedrifter','At sjåføren styrer bilen'], r:1, f:'Styringsretten gjelder bare innenfor lover og avtaler.' },
        { q:'Hvilken lov er viktigst for plikter og rettigheter på jobben?', a:['Arbeidsmiljøloven','Vegtrafikkloven','Opplæringsloven','Plan- og bygningsloven'], r:0, f:'Arbeidsmiljøloven regulerer arbeidsmiljø, arbeidstid, ansettelse og oppsigelse.' }
      ]},
      { type:'sort', id:'t2-s1', nivaa:1, tittel:'Hvem har plikten?', instr:'Sorter pliktene etter hvem som har dem.', kat:['Arbeidsgiver','Arbeidstaker'], items:[
        ['Betale lønn',0,'Lønnsplikt.'],
        ['Gi deg arbeidsoppgaver',0,'Sysselsettingsplikt.'],
        ['Ha yrkesskadeforsikring',0,'En del av omsorgsplikten.'],
        ['Sørge for trygt arbeidsmiljø',0,'Arbeidsgiveren har hovedansvaret for HMS.'],
        ['Møte presist',1,'Arbeidsplikt.'],
        ['Følge lovlige ordre',1,'Lydighetsplikt.'],
        ['Ikke dele bedriftshemmeligheter',1,'Lojalitetsplikt.'],
        ['Bruke påbudt verneutstyr',1,'Medvirkningsplikt.']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Plikter i praksis', sp:[
        { q:'Lederen på terminalen ber deg kjøre en bil som du vet er overlastet. Hva gjelder?', a:['Du må lyde, fordi han har styringsrett','Ordren er ikke lovlig, så du skal ikke følge den','Du må kjøre, men sakte','Du kan kjøre hvis du får overtidsbetalt'], r:1, f:'Styringsretten gjelder bare innenfor loven. Lydighetsplikten gjelder ikke ulovlige ordre.' },
        { q:'Trucken er i stykker, og du kan ikke jobbe resten av dagen. Har du krav på lønn?', a:['Nei, du jobbet ikke','Ja, som hovedregel, fordi det er arbeidsgiverens ansvar','Bare hvis du har tariffavtale','Bare hvis du reparerer trucken'], r:1, f:'Når arbeidshindringen skyldes forhold arbeidsgiveren har ansvar for, faller ikke lønnsplikten bort.' },
        { q:'En sjåfør i Ryfylke Nærfrakt kjører også for en konkurrent i helgene uten å si fra. Hvilken plikt kan han bryte?', a:['Lojalitetsplikten','Lønnsplikten','Sysselsettingsplikten','Omsorgsplikten'], r:0, f:'Arbeid for en konkurrent kan skade arbeidsgiverens interesser.' },
        { q:'Lederen bestemmer at du skal jobbe på pakkeavdelingen i stedet for i varemottaket denne uka. Er det lov?', a:['Ja, det er innenfor styringsretten hvis det passer med arbeidsavtalen','Nei, du bestemmer selv','Bare hvis fagforeningen godtar det','Bare med tre måneders varsel'], r:0, f:'Å fordele arbeidet er en del av styringsretten.' },
        { q:'Du legger ut en video på TikTok der du gjør narr av kundene til bedriften. Hva kan det være brudd på?', a:['Lojalitetsplikten','Ferieloven','Sysselsettingsplikten','Lønnsplikten'], r:0, f:'Du må være forsiktig med å skade bedriftens omdømme offentlig.' },
        { q:'Hvorfor er det lurt å lese tariffavtalen hvis bedriften har en?', a:['Den kan gi deg bedre lønn og vilkår enn loven','Den bestemmer hvilken bil du får','Den erstatter arbeidsmiljøloven helt','Den gjelder bare for sjefer'], r:0, f:'Tariffavtalen gir ofte rettigheter ut over minstekravene i loven.' }
      ]},
      { type:'tf', id:'t2-tf', nivaa:2, tittel:'Sant eller usant: styringsrett og lojalitet', ps:[
        ['Styringsretten gir arbeidsgiveren rett til å gi ordre som bryter loven.', false, 'Styringsretten gjelder bare innenfor lover og avtaler.'],
        ['Lojalitetsplikten betyr at du aldri kan varsle om kritikkverdige forhold.', false, 'Retten til å varsle står i arbeidsmiljøloven.'],
        ['Arbeidsgiveren har plikt til å gi deg arbeid også i oppsigelsestiden.', true, 'Det er en del av sysselsettingsplikten.'],
        ['En tariffavtale er en avtale mellom én arbeidstaker og sjefen.', false, 'Den er kollektiv og gjelder en gruppe.'],
        ['Arbeidsplikten innebærer å bruke arbeidstiden til jobb.', true, 'Du skal utnytte arbeidstiden og gjøre så godt du kan.'],
        ['Prøvetid må stå i arbeidsavtalen for å gjelde.', true, 'Prøvetid må være avtalt skriftlig.']
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder situasjonen', sp:[
        { q:'En lærling får beskjed om å «bare ta» en tur ekstra hver dag uten at det registreres som overtid. Hva er den beste vurderingen?', a:['Arbeid ut over avtalt tid er overtid og skal registreres og betales etter loven og avtalen','Lærlinger har ikke krav på overtid','Det er greit hvis lærlingen er lojal','Det er bare lederens sak'], r:0, f:'Arbeidstiden skal registreres, og overtid gir rett til tillegg. Lojalitet betyr ikke å godta lovbrudd.' },
        { q:'Hvordan henger arbeidsplikt og lønnsplikt sammen?', a:['Lønna er betaling for arbeidet – faller arbeidet bort av grunner du selv har ansvar for, kan lønnsplikten falle bort','De har ingenting med hverandre å gjøre','Lønnsplikten gjelder uansett hva du gjør','Arbeidsplikten gjelder bare med tariffavtale'], r:0, f:'Avtalen er gjensidig: Du stiller arbeidskraften din til rådighet, arbeidsgiveren betaler.' },
        { q:'En sjåfør er uenig i en ny rutine for lasting. Hva er den mest profesjonelle måten å bruke ytringsfriheten på?', a:['Ta det opp med leder eller tillitsvalgt og følge rutinen mens saken behandles, så lenge den er trygg','Nekte å laste til rutinen er endret','Skrive et sint innlegg på Facebook om sjefen','Gjøre som før uten å si noe'], r:0, f:'Du kan si fra og påvirke, samtidig som du følger lovlige ordre.' },
        { q:'Hvorfor beskytter loven arbeidstakeren mer enn arbeidsgiveren på noen områder?', a:['Fordi arbeidstakeren ofte er den svake parten i forholdet','Fordi arbeidsgivere ikke betaler skatt','Fordi arbeidstakere alltid har rett','Det gjør den ikke'], r:0, f:'Arbeidsmiljøloven ble laget for å verne arbeidstakerne, som har mindre makt enn arbeidsgiveren.' }
      ]},
      { type:'reflect', id:'t2-ub', nivaa:2, tittel:'UB-spor: Arbeidsavtale i bedriften', vis: UB('Lag en enkel arbeidsavtale for én rolle i bedriften (for eksempel lagermedarbeider eller daglig leder).'), q:'Lag en enkel arbeidsavtale for én rolle i bedriften din (eller i Ryfylke Nærfrakt AS). Forklar kort hvorfor hvert punkt er med.', punkter:[
        'Navn på partene og arbeidssted',
        'Arbeidsoppgaver og stillingstittel',
        'Arbeidstid og lønn',
        'Prøvetid og oppsigelsesfrist',
        'Minst én plikt for hver av partene'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Oppsigelse og avskjed',
    kort: 'Oppsigelsesfrister, hva en oppsigelse skal inneholde, fortrinnsrett, og når arbeidsgiveren kan bruke avskjed.',
    bok: 'Læreboka 10.2, oppsigelse og avskjed (s. 280–282)',
    mal: ['finne riktig oppsigelsesfrist ut fra ansettelsestid og alder','forklare hva en skriftlig oppsigelse skal inneholde','forklare forskjellen på oppsigelse og avskjed'],
    punkter: [
      'En <b>oppsigelse</b> må ha <b>saklig grunn</b>, for eksempel arbeidsmangel eller gjentatte pliktbrudd. Arbeidstakeren kan kreve å få grunnen skriftlig.',
      'Oppsigelse fra arbeidsgiveren skal være <b>skriftlig</b> og leveres personlig eller sendes rekommandert. Den skal blant annet si noe om retten til å kreve forhandlinger, reise søksmål og stå i stillingen mens saken pågår.',
      '<b>Oppsigelsesfristen</b> løper fra den første dagen i måneden etter at oppsigelsen er gitt. I <b>prøvetiden</b> er fristen 14 dager hvis ikke noe annet er avtalt.',
      'Lovens minstefrister: ansatt under 5 år = <b>1 måned</b>, 5–10 år = <b>2 måneder</b>, 10 år eller mer = <b>3 måneder</b>.',
      'Har du vært ansatt i minst 10 år, får du lengre frist når arbeidsgiveren sier deg opp: fra 50 år <b>4 måneder</b>, fra 55 år <b>5 måneder</b> og fra 60 år <b>6 måneder</b>. Sier du opp selv, er fristen da 3 måneder.',
      'Blir du sagt opp på grunn av arbeidsmangel og har vært ansatt i til sammen minst 12 måneder de siste to årene, har du <b>fortrinnsrett</b> til ny stilling i bedriften i ett år.',
      '<b>Avskjed</b> brukes ved <b>grove pliktbrudd</b>, for eksempel å møte beruset, stjele eller gjentatte ganger nekte lovlige ordre. Da må du slutte med en gang.',
      'Mener du at oppsigelsen er usaklig, kan du kreve forhandlinger og eventuelt gå til søksmål. Fagforeningen kan hjelpe deg.'
    ],
    ndla: [N.emne, N.rettPlikt, N.lovdataAml],
    arbeidsbok: '10.13, 10.14, 10.25',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Rykte følger deg', tekst:['Bransjen er mindre enn du tror. Sjåfører, terminalsjefer og transportledere kjenner hverandre.','Måten du slutter i en jobb på, blir husket like godt som måten du begynte på.','Å si opp ordentlig, å gjøre jobben ut fristen og å takke for seg er også fagkompetanse.'], sporsmal:['Hva vil du at en tidligere sjef skal si om deg når en ny arbeidsgiver ringer?','Hva gjør du hvis du blir urettferdig behandlet – og hvem kan hjelpe?'], handling:'Skriv tre setninger om hvordan du vil avslutte en jobb på en god måte.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: oppsigelse og avskjed', kort:[
        ['Oppsigelse','Når arbeidsforholdet avsluttes med en oppsigelsesfrist.'],
        ['Oppsigelsesfrist','Tiden fra oppsigelsen til arbeidsforholdet slutter.'],
        ['Saklig grunn','En god og lovlig grunn til oppsigelse, for eksempel arbeidsmangel.'],
        ['Avskjed','Når en arbeidstaker må slutte med en gang på grunn av grove pliktbrudd.'],
        ['Grovt pliktbrudd','Alvorlig brudd på pliktene, for eksempel tyveri eller å møte beruset.'],
        ['Fortrinnsrett','Rett til å få tilbud om ny stilling før andre etter oppsigelse på grunn av arbeidsmangel.'],
        ['Rekommandert brev','Brev der mottakeren må kvittere, slik at det kan bevises at det kom fram.'],
        ['Søksmål','Å ta en sak til domstolen.'],
        ['Arbeidsmangel','Når bedriften ikke har nok arbeid til alle de ansatte.'],
        ['Permittering','Midlertidig fritak fra arbeid og lønn fordi bedriften mangler arbeid for en periode.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Oppsigelse og avskjed', sp:[
        { q:'Hvordan skal en oppsigelse fra arbeidsgiveren være?', a:['Muntlig','På SMS','Skriftlig','På Snapchat'], r:2, f:'Oppsigelsen skal være skriftlig og leveres personlig eller sendes rekommandert.' },
        { q:'Hva er oppsigelsesfristen i prøvetiden hvis ikke noe annet er avtalt?', a:['14 dager','1 måned','3 måneder','Ingen frist'], r:0, f:'I prøvetiden er fristen 14 dager.' },
        { q:'Hva er minste oppsigelsesfrist for en som har vært ansatt i 2 år?', a:['14 dager','1 måned','2 måneder','3 måneder'], r:1, f:'Under 5 år gir 1 måned.' },
        { q:'Hva er avskjed?', a:['At du slutter med en gang på grunn av grove pliktbrudd','At du går av med pensjon','At du tar ferie','At du bytter avdeling'], r:0, f:'Ved avskjed må du forlate jobben straks.' },
        { q:'Hva må en oppsigelse ha?', a:['Saklig grunn','Underskrift fra fagforeningen','Godkjenning fra NAV','Ingen grunn'], r:0, f:'Arbeidsgiveren kan ikke si opp uten saklig grunn.' },
        { q:'Når begynner oppsigelsesfristen å løpe?', a:['Samme dag','Dagen etter','Første dag i måneden etter oppsigelsen','Etter ett år'], r:2, f:'Fristen løper fra og med den første dagen i måneden etter.' }
      ]},
      { type:'match', id:'t3-m1', nivaa:2, tittel:'Finn oppsigelsesfristen', instr:'Arbeidsgiveren sier opp disse arbeidstakerne. Koble med riktig minstefrist etter loven.', par:[
        ['Ansatt i prøvetid','14 dager'],
        ['Ansatt 3 år, 30 år gammel','1 måned'],
        ['Ansatt 7 år, 45 år gammel','2 måneder'],
        ['Ansatt 12 år, 40 år gammel','3 måneder'],
        ['Ansatt 15 år, 57 år gammel','5 måneder'],
        ['Ansatt 20 år, 61 år gammel','6 måneder']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Oppsigelse i praksis', sp:[
        { q:'Ryfylke Nærfrakt sier opp en sjåfør 12. mars. Han har vært ansatt i 3 år. Når er siste arbeidsdag?', a:['12. april','31. mars','30. april','31. mai'], r:2, f:'Fristen på 1 måned løper fra 1. april og ut april.' },
        { q:'En lagerarbeider på 52 år har vært ansatt i 11 år og blir sagt opp. Hva er minstefristen?', a:['2 måneder','3 måneder','4 måneder','6 måneder'], r:2, f:'Minst 10 års ansettelse og fylt 50 år gir 4 måneder.' },
        { q:'Sjefen sier opp en ansatt på telefon og sier «du trenger ikke komme i morgen». Hva er galt?', a:['Ingenting','Oppsigelsen er ikke skriftlig og har ikke riktig innhold','Den skulle vært sendt på e-post','Bare tillitsvalgte kan si opp'], r:1, f:'En oppsigelse som ikke følger formkravene, kan bli kjent ugyldig.' },
        { q:'En sjåfør møter beruset på jobb og skal kjøre lastebil. Hva kan arbeidsgiveren bruke?', a:['Avskjed','Permisjon','Ferie','Lønnsøkning'], r:0, f:'Å møte beruset er et grovt pliktbrudd som kan gi avskjed.' },
        { q:'Bedriften må si opp tre ansatte på grunn av for lite oppdrag. Et halvt år senere trenger de en ny lagermedarbeider. Hvem bør få tilbudet først?', a:['En venn av sjefen','En av de oppsagte som har fortrinnsrett','Den som søker først på nettet','Ingen, de må utlyse'], r:1, f:'Oppsagte med minst 12 måneders ansettelse de siste to årene har fortrinnsrett i ett år.' },
        { q:'Hvem kan hjelpe deg hvis du mener du er sagt opp urettferdig?', a:['Tillitsvalgt eller fagforeningen','Kundene','Vegvesenet','Ingen'], r:0, f:'Fagforeningen kan gi råd og hjelpe deg i forhandlinger.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder oppsigelsen', sp:[
        { q:'En arbeidstaker på 61 år har vært ansatt i 22 år og vil selv slutte. Hvor lang frist har han?', a:['3 måneder','6 måneder','1 måned','14 dager'], r:0, f:'De lengre fristene gjelder når arbeidsgiveren sier opp. Sier arbeidstakeren opp selv, er fristen 3 måneder.' },
        { q:'Hvorfor bruker de fleste bedrifter ferdige maler når de sier opp ansatte?', a:['Fordi en oppsigelse med feil i innholdet kan bli ugyldig selv om grunnen er saklig','Fordi det er raskere å skrive','Fordi NAV krever det','Fordi det er pent'], r:0, f:'Formkravene er strenge. Feil kan gjøre at bedriften må starte på nytt.' },
        { q:'En truckfører kjører gjentatte ganger for fort inne på lageret etter flere skriftlige advarsler. Hva er den beste vurderingen?', a:['Gjentatte brudd som kan sette liv og helse i fare, kan gi grunnlag for oppsigelse og i alvorlige tilfeller avskjed','Det har ingen følger','Det er bare en sak for politiet','Han må få lønnsøkning for å bli motivert'], r:0, f:'Gjentatte forseelser som kan skade liv og helse, regnes som alvorlige pliktbrudd.' },
        { q:'Hva er den viktigste forskjellen på oppsigelse og avskjed for arbeidstakeren?', a:['Ved oppsigelse kan du som hovedregel stå i stillingen ut fristen, ved avskjed må du slutte straks','Det er ingen forskjell','Avskjed gir lengre frist','Oppsigelse gir ingen lønn'], r:0, f:'Avskjed får derfor store følger og krever grove pliktbrudd.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Oppsigelsen på terminalen', intro:'Ryfylke Nærfrakt har mistet en stor kunde og må redusere bemanningen på terminalen. Daglig leder spør deg som HMS- og personalansvarlig om hjelp til å gjøre det riktig.', steg:[
        { q:'Hva må være på plass før noen sies opp?', valg:[
          { t:'En saklig grunn – her arbeidsmangel – og en rettferdig vurdering av hvem som skal sies opp', ok:true, f:'Riktig. Grunnen og utvelgelsen må kunne forsvares.' },
          { t:'At de som er minst populære, sies opp først', ok:false, f:'Det er ikke saklig og kan være usaklig forskjellsbehandling.' },
          { t:'Ingenting, bedriften bestemmer selv', ok:false, f:'Arbeidsmiljøloven krever saklig grunn.' }
        ]},
        { q:'Hvordan skal oppsigelsen gis?', valg:[
          { t:'Skriftlig, levert personlig eller sendt rekommandert, med informasjon om rettighetene', ok:true, f:'Riktig. Da oppfyller den formkravene.' },
          { t:'På SMS for å spare tid', ok:false, f:'Det oppfyller ikke kravene i loven.' },
          { t:'Muntlig på morgenmøtet', ok:false, f:'Muntlig oppsigelse er ikke nok.' }
        ]},
        { q:'Hva skal stå i oppsigelsen når grunnen er arbeidsmangel?', valg:[
          { t:'At arbeidstakeren kan ha fortrinnsrett til ny stilling i bedriften', ok:true, f:'Riktig. Det gjelder ved oppsigelse på grunn av arbeidsmangel.' },
          { t:'At arbeidstakeren må slutte i dag', ok:false, f:'Det ville vært avskjed, som krever grove pliktbrudd.' },
          { t:'At ingen kan få jobb der igjen', ok:false, f:'Det er feil. Fortrinnsretten gjelder i ett år.' }
        ]},
        { q:'Hvem bør bedriften snakke med før oppsigelsene?', valg:[
          { t:'De tillitsvalgte, slik at saken blir drøftet', ok:true, f:'Riktig. Nedbemanning skal drøftes med de tillitsvalgte.' },
          { t:'Bare kundene', ok:false, f:'Kundene har ingen rolle her.' },
          { t:'Ingen, det er hemmelig', ok:false, f:'Arbeidsgiveren har informasjons- og drøftingsplikt.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Medvirkning, HMS og varsling',
    kort: 'Din plikt til å medvirke i HMS-arbeidet, arbeidsgiverens ansvar for innleide, verneombudet og retten til å varsle om kritikkverdige forhold.',
    bok: 'Læreboka 10.3–10.5 og 10.8 (s. 282–286 og 288)',
    mal: ['beskrive hva medvirkningsplikten innebærer for deg på lager og i transport','forklare hva et kritikkverdig forhold er og hvordan du kan varsle','forklare forskjellen på å melde avvik og å varsle'],
    punkter: [
      'Arbeidsgiveren har hovedansvaret for <b>systematisk HMS-arbeid</b>: sette mål, kartlegge farer, vurdere risiko og sette i gang tiltak. Mer om dette i kapittel 4.',
      'Du har <b>medvirkningsplikt</b>: Du skal delta i HMS-arbeidet, bruke påbudt verneutstyr og være aktsom.',
      'Du skal <b>straks si fra</b> til arbeidsgiver og verneombud om feil og mangler som kan gi fare for liv eller helse, og du skal <b>avbryte arbeidet</b> hvis du mener det ikke kan fortsette uten fare.',
      'Du skal si fra om <b>trakassering eller diskriminering</b> du blir kjent med, og melde fra hvis du blir skadet eller syk på grunn av jobben.',
      'Arbeidsgiveren skal også sørge for et forsvarlig arbeidsmiljø for <b>innleide</b> og andre som jobber i bedriften, og samarbeide med andre arbeidsgivere på samme arbeidsplass.',
      '<b>Verneombudet</b> passer på arbeidsmiljøet på vegne av de ansatte. Virksomheter med minst ti ansatte skal ha verneombud. Mindre virksomheter kan avtale en annen ordning skriftlig.',
      'Du har rett til å <b>varsle om kritikkverdige forhold</b>: brudd på lover, på etiske retningslinjer i bedriften eller på etiske normer som de fleste er enige om. Eksempler er fare for liv og helse, miljøkriminalitet, korrupsjon og uforsvarlig arbeidsmiljø.',
      'Du skal varsle på en <b>forsvarlig måte</b>, for eksempel til leder, verneombud, tillitsvalgt eller tilsynsmyndigheter. Det er <b>forbudt å straffe</b> den som varsler. Virksomheter med minst fem ansatte skal ha skriftlige rutiner for varsling.',
      'Et <b>avvik</b> er en feil eller mangel du melder i bedriftens system (for eksempel en ødelagt pall). En <b>varsling</b> gjelder mer alvorlige, kritikkverdige forhold.'
    ],
    ndla: [N.emne, N.varsling, N.verneutstyr, N.arbtilsynet],
    arbeidsbok: '10.15, 10.26',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Å si fra er å bry seg', tekst:['Mange ulykker på lager og i transport kunne vært unngått hvis noen hadde sagt fra tidligere.','Å si fra er ikke å sladre. Det er å ta vare på kollegene dine – og deg selv.','Den som tør å si fra, gjør arbeidsplassen tryggere for alle.'], sporsmal:['Hva gjør det vanskelig å si fra når noe er galt?','Hvordan kan en leder gjøre det lettere for ansatte å si fra?'], handling:'Finn ut hvem som er verneombud der du er i praksis eller på skolens verksted.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: medvirkning og varsling', kort:[
        ['Medvirkningsplikt','Din plikt til å delta i HMS-arbeidet og bidra til et trygt arbeidsmiljø.'],
        ['Systematisk HMS-arbeid','Arbeidsgiverens faste arbeid med mål, risiko og tiltak for helse, miljø og sikkerhet.'],
        ['Verneombud','Ansatt som passer på arbeidsmiljøet på vegne av kollegene.'],
        ['Avvik','En feil eller mangel som meldes i bedriftens system.'],
        ['Varsling','Å si fra om kritikkverdige forhold til noen som kan gjøre noe med det.'],
        ['Kritikkverdig forhold','Brudd på lover, interne etiske regler eller allment godtatte etiske normer.'],
        ['Gjengjeldelse','Straff eller dårlig behandling av den som har varslet. Det er forbudt.'],
        ['Innleid arbeidstaker','En som er ansatt i et bemanningsbyrå, men jobber hos en annen bedrift.'],
        ['Arbeidstilsynet','Statlig etat som fører tilsyn med at arbeidsmiljøloven følges.'],
        ['Verneutstyr','Utstyr som beskytter deg mot skader, for eksempel vernesko og hjelm.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Medvirkning og varsling', sp:[
        { q:'Hva er medvirkningsplikt?', a:['At du skal delta i HMS-arbeidet og bidra til et trygt arbeidsmiljø','At du skal bestemme lønna','At du skal ansette nye','At du skal føre regnskap'], r:0, f:'Alle ansatte har plikt til å bidra til et godt og trygt arbeidsmiljø.' },
        { q:'Hva skal du gjøre hvis du mener arbeidet ikke kan fortsette uten fare for liv eller helse?', a:['Fortsette og håpe det går bra','Avbryte arbeidet og si fra','Vente til neste uke','Gå hjem uten å si noe'], r:1, f:'Du har plikt til å avbryte arbeidet og si fra.' },
        { q:'Hvem passer på arbeidsmiljøet på vegne av de ansatte?', a:['Verneombudet','Kunden','Regnskapsføreren','Speditøren'], r:0, f:'Verneombudet er de ansattes representant i HMS-saker.' },
        { q:'Hva er et kritikkverdig forhold?', a:['Brudd på lover, etiske retningslinjer eller etiske normer','At du er uenig i fargen på bilene','At lunsjen er kort','At du ikke liker en kollega'], r:0, f:'Det må dreie seg om brudd på regler eller normer, ikke bare uenighet.' },
        { q:'Er det lov å straffe en arbeidstaker som har varslet på en forsvarlig måte?', a:['Ja','Nei','Bare i private bedrifter','Bare hvis det er sant'], r:1, f:'Gjengjeldelse mot varslere er forbudt.' },
        { q:'Hvilken etat passer på at arbeidsmiljøloven følges?', a:['Arbeidstilsynet','Statens vegvesen','Tolletaten','Skatteetaten'], r:0, f:'Arbeidstilsynet fører tilsyn med arbeidsmiljøet.' }
      ]},
      { type:'sort', id:'t4-s1', nivaa:2, tittel:'Avvik eller varsling?', instr:'Sorter situasjonene: Er det mest et avvik som meldes i systemet, eller et kritikkverdig forhold som kan varsles?', kat:['Avvik','Varsling'], items:[
        ['En pall har knekt bord',0,'Feil på utstyr meldes som avvik.'],
        ['Lyset over port 4 er gått',0,'Meldes som avvik så det kan fikses.'],
        ['En stropp er slitt',0,'Meldes som avvik og tas ut av bruk.'],
        ['Kjøreseddelen mangler en underskrift',0,'Et avvik i rutinen.'],
        ['Lederen ber sjåførene jukse med kjøre- og hviletiden',1,'Lovbrudd som setter liv i fare.'],
        ['Farlig avfall dumpes i naturen bak terminalen',1,'Miljøkriminalitet.'],
        ['En innkjøper tar imot penger fra en leverandør',1,'Korrupsjon.'],
        ['En kollega blir trakassert over lang tid uten at noe skjer',1,'Uforsvarlig arbeidsmiljø.']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'HMS og varsling i praksis', sp:[
        { q:'Du oppdager at bremsene på en truck virker dårlig. Hva gjør du?', a:['Kjører forsiktig resten av dagen','Stopper bruken, merker trucken og sier straks fra','Sier fra neste uke','Låner den bort til en kollega'], r:1, f:'Feil som kan gi fare for liv eller helse, skal meldes straks.' },
        { q:'En innleid lagerarbeider fra et bemanningsbyrå får ikke vernesko. Hvem har ansvar for arbeidsmiljøet hans på lageret?', a:['Ingen, han er ikke ansatt der','Bedriften han jobber hos skal sørge for et forsvarlig arbeidsmiljø, i samarbeid med byrået','Bare han selv','Bare NAV'], r:1, f:'Arbeidsgiveren skal sørge for forsvarlig arbeidsmiljø også for innleide.' },
        { q:'Hvem er det forsvarlig å varsle til først om et kritikkverdig forhold?', a:['Avisen','Leder, verneombud eller tillitsvalgt','Sosiale medier','Konkurrenten'], r:1, f:'Det er alltid forsvarlig å varsle internt i tråd med rutinene, og til tilsynsmyndigheter.' },
        { q:'Du ser en kollega som bærer tunge kasser uten hjelpemidler hver dag og har vondt i ryggen. Hva er medvirkningsplikten din her?', a:['Ingenting','Si fra til leder eller verneombud så arbeidet kan legges om','Si til kollegaen at han må tåle det','Ta over jobben hans'], r:1, f:'Du skal bidra til at farer for helsen blir oppdaget og rettet.' },
        { q:'Ryfylke Nærfrakt har 12 ansatte. Må bedriften ha skriftlige rutiner for varsling?', a:['Ja, fordi den har minst fem ansatte','Nei, bare store konsern','Bare hvis noen ber om det','Nei, det er frivillig'], r:0, f:'Virksomheter med minst fem arbeidstakere skal ha slike rutiner.' },
        { q:'Hva er forskjellen på et avvik og en varsling?', a:['Et avvik er en feil som meldes i systemet, en varsling gjelder mer alvorlige, kritikkverdige forhold','De er det samme','Avvik er alltid alvorligere','Varsling gjelder bare ødelagt utstyr'], r:0, f:'Begge er viktige, men varsling gjelder brudd på lover og etiske normer.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder varslingen', sp:[
        { q:'Du har sagt fra internt om at sjåfører presses til å bryte kjøre- og hviletiden, men ingenting skjer. Hva er den beste neste handlingen?', a:['Varsle videre, for eksempel til daglig leder, styret eller tilsynsmyndighet','Gi opp','Legge ut navn på sjefen på nettet','Slutte å bruke fartsskriveren selv'], r:0, f:'Når intern varsling ikke fører fram, kan du gå videre, og det er alltid forsvarlig å varsle til tilsynsmyndigheter.' },
        { q:'Hvorfor er det bra for bedriften at ansatte varsler?', a:['Fordi kritikkverdige forhold kan rettes opp før de gir ulykker, bøter eller dårlig omdømme','Fordi det gir mer papirarbeid','Fordi kundene liker konflikter','Det er ikke bra for bedriften'], r:0, f:'Varslere er en ressurs som hjelper bedriften å bli bedre.' },
        { q:'En sjåfør blir flyttet til dårligere vakter rett etter at han varslet om et lovbrudd. Hva kan dette være?', a:['Gjengjeldelse, som er forbudt','Vanlig styringsrett uten problemer','Et avvik','Lojalitetsplikt'], r:0, f:'Negative reaksjoner som følge av varsling er gjengjeldelse og er forbudt.' },
        { q:'Hvorfor har arbeidstakeren plikt til å avbryte arbeid ved fare, selv om arbeidsgiveren har hovedansvaret for HMS?', a:['Fordi den som står i situasjonen, ofte ser faren først og kan hindre en ulykke','Fordi arbeidsgiveren ikke har ansvar','Fordi det sparer penger','Fordi verneombudet ikke finnes'], r:0, f:'Sikkerhet er et felles ansvar. Den som ser faren, må handle.' }
      ]},
      { type:'case', id:'t4-case', nivaa:3, tittel:'Case: Dumpingen bak terminalen', intro:'Du er lærling i Ryfylke Nærfrakt. En kveld ser du at en kollega tømmer kanner med gammel motorolje i grøfta bak terminalen. Han sier: «Sjefen vet om det. Det sparer oss for gebyr.»', steg:[
        { q:'Hva slags forhold er dette?', valg:[
          { t:'Et kritikkverdig forhold – miljøkriminalitet og fare for miljøet', ok:true, f:'Riktig. Farlig avfall skal leveres til godkjent mottak.' },
          { t:'Et lite avvik som ikke betyr noe', ok:false, f:'Ulovlig dumping av farlig avfall er alvorlig.' },
          { t:'Greit, siden sjefen vet om det', ok:false, f:'At ledelsen vet om det, gjør det ikke lovlig.' }
        ]},
        { q:'Hva er en forsvarlig første handling?', valg:[
          { t:'Følge varslingsrutinen, for eksempel si fra til verneombud, tillitsvalgt eller daglig leder', ok:true, f:'Riktig. Intern varsling etter rutinen er forsvarlig.' },
          { t:'Filme kollegaen og legge det ut på nettet', ok:false, f:'Det kan skade deg selv og andre, og løser ikke saken.' },
          { t:'Holde tett for å være lojal', ok:false, f:'Lojalitetsplikten gjelder ikke lovbrudd.' }
        ]},
        { q:'Ledelsen gjør ingenting. Hva kan du gjøre?', valg:[
          { t:'Varsle til en tilsynsmyndighet, for eksempel kommunen eller Miljødirektoratet', ok:true, f:'Riktig. Det er alltid forsvarlig å varsle til tilsynsmyndigheter.' },
          { t:'Ingenting mer', ok:false, f:'Du har rett til å gå videre.' },
          { t:'Tømme olje i grøfta selv', ok:false, f:'Da bryter du også loven.' }
        ]},
        { q:'Hva sier loven om hvordan du skal behandles etterpå?', valg:[
          { t:'Du skal ikke straffes eller behandles dårligere fordi du varslet', ok:true, f:'Riktig. Gjengjeldelse er forbudt.' },
          { t:'Bedriften kan si deg opp for illojalitet', ok:false, f:'Forsvarlig varsling er ikke illojalitet.' },
          { t:'Du må betale gebyret', ok:false, f:'Det har du ikke ansvar for.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Tillitsvalgte, fagforeninger og tariff',
    figur: FIGUR.t5,
    kort: 'Arbeidsgiverens plikt til å informere og drøfte, hva tillitsvalgte gjør, hvorfor folk er fagorganisert, og hvordan trepartssamarbeidet fungerer.',
    bok: 'Læreboka 10.6 og 10.7 (s. 286–288)',
    mal: ['forklare hva tillitsvalgte og fagforeninger gjør','forklare hva en tariffavtale og trepartssamarbeidet er','drøfte fordeler og ulemper ved å være fagorganisert'],
    punkter: [
      'Du har <b>rett, men ikke plikt</b>, til å være medlem av en <b>fagforening</b>. Medlemmene betaler kontingent og får blant annet hjelp i arbeidssaker, forsikringer og en stemme i lønnsoppgjøret.',
      'Fagforeningene er samlet i <b>hovedorganisasjoner</b>: LO, YS, Unio og Akademikerne. På arbeidsgiversiden finner du blant annet NHO, Virke, Spekter og KS.',
      'I lønnsoppgjøret forhandler partene om <b>tariffavtaler</b>: lønn, arbeidstid, ferie, pensjon og andre vilkår. Blir de ikke enige, kan <b>Riksmekleren</b> hjelpe. Fører ikke det fram, kan det bli streik.',
      'I bedrifter med tariffavtale velger de organiserte arbeidstakerne <b>tillitsvalgte</b> etter <b>Hovedavtalen</b>. De tillitsvalgte representerer de ansatte overfor ledelsen og kan hjelpe enkeltansatte i saker med bedriften.',
      'Arbeidsgiveren skal ha en ansvarlig representant som de tillitsvalgte kan gå til, og skal svare <b>uten unødig opphold</b>.',
      'Virksomheter med minst 50 ansatte har lovpålagt plikt til å <b>informere og drøfte</b> med de tillitsvalgte om økonomi, bemanning og store endringer.',
      '<b>Trepartssamarbeidet</b> er samarbeidet mellom arbeidstakernes organisasjoner, arbeidsgivernes organisasjoner og staten. Det er en viktig del av <b>den nordiske modellen</b>, sammen med velferdsstaten og blandingsøkonomien.',
      'Høy organisering og tillit mellom partene har gitt små lønnsforskjeller og få konflikter i Norge sammenliknet med mange andre land.'
    ],
    ekstra: SAK('Den nordiske modellen og trepartssamarbeidet er sentrale i kompetansemålet om hvordan arbeidslivet i Norge er organisert.'),
    ndla: [N.emne, N.trepart, N.fagforening, N.fagorg],
    arbeidsbok: '10.16, 10.17',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Sterkere sammen', tekst:['Rettighetene du har i dag – åtte timers arbeidsdag, ferie og sykelønn – kom ikke av seg selv. Noen kjempet for dem.','Én sjåfør alene har liten makt overfor et stort firma. Tusen sjåfører sammen har mye.','Å forstå hvordan arbeidslivet er organisert, gjør deg til en tryggere arbeidstaker og en bedre samfunnsborger.'], sporsmal:['Hvilken rettighet på jobben tror du er viktigst for deg?','Vet du om noen i familien din er fagorganisert, og hvorfor?'], handling:'Finn ut hvilken fagforening som organiserer sjåfører eller lagerarbeidere, og hva elever kan få som medlemmer.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: partene i arbeidslivet', kort:[
        ['Fagforening','Organisasjon som arbeidstakere er medlemmer i for å stå sterkere sammen.'],
        ['Hovedorganisasjon','En samling av mange fagforeninger, for eksempel LO eller YS.'],
        ['Arbeidsgiverorganisasjon','Organisasjon for bedrifter, for eksempel NHO eller Virke.'],
        ['Tillitsvalgt','Arbeidstaker som er valgt til å representere kollegene overfor ledelsen.'],
        ['Hovedavtalen','Avtale mellom partene i arbeidslivet om samarbeid, tillitsvalgte og regler i lønnsoppgjør.'],
        ['Tariffavtale','Avtale om lønn og arbeidsvilkår for en gruppe arbeidstakere.'],
        ['Lønnsoppgjør','Forhandlingene om lønn og vilkår som skjer hvert år.'],
        ['Riksmekleren','Statlig mekler som hjelper partene å bli enige hvis forhandlingene stopper opp.'],
        ['Streik','Når arbeidstakere legger ned arbeidet for å presse fram en avtale.'],
        ['Trepartssamarbeidet','Samarbeidet mellom arbeidstakerne, arbeidsgiverne og staten.'],
        ['Den nordiske modellen','Samfunnsmodell med trepartssamarbeid, velferdsstat og blandingsøkonomi.'],
        ['Kontingent','Medlemsavgiften du betaler til fagforeningen.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Partene i arbeidslivet', sp:[
        { q:'Har du plikt til å være med i en fagforening?', a:['Ja, alltid','Nei, du har rett, men ikke plikt','Bare hvis du er lærling','Bare i private bedrifter'], r:1, f:'Det er frivillig å være fagorganisert.' },
        { q:'Hva gjør en tillitsvalgt?', a:['Representerer de ansatte overfor ledelsen','Kjører de største bilene','Fører regnskapet','Bestemmer hvem som skal ansettes'], r:0, f:'Den tillitsvalgte er de ansattes talsperson.' },
        { q:'Hvilke tre parter er med i trepartssamarbeidet?', a:['Arbeidstakerne, arbeidsgiverne og staten','Kunder, sjåfører og politiet','Lærere, elever og foreldre','NAV, Skatteetaten og Vegvesenet'], r:0, f:'De tre partene samarbeider om reglene i arbeidslivet.' },
        { q:'Hvilken av disse er en hovedorganisasjon for arbeidstakere?', a:['NHO','LO','Virke','KS'], r:1, f:'LO er Norges største hovedorganisasjon for arbeidstakere. NHO, Virke og KS er på arbeidsgiversiden.' },
        { q:'Hvem kan hjelpe partene hvis lønnsforhandlingene stopper opp?', a:['Riksmekleren','Statsministeren','Politiet','Arbeidstilsynet'], r:0, f:'Riksmekleren mekler mellom partene.' },
        { q:'Hva heter avtalen som blant annet gir regler for tillitsvalgte?', a:['Hovedavtalen','Fraktavtalen','CMR-konvensjonen','Ferieloven'], r:0, f:'Hovedavtalen er grunnmuren i samarbeidet mellom partene.' }
      ]},
      { type:'match', id:'t5-m1', nivaa:2, tittel:'Hvem gjør hva?', instr:'Koble aktøren med det den gjør.', par:[
        ['Tillitsvalgt','Tar opp saker for kollegene med ledelsen'],
        ['Verneombud','Passer på helse, miljø og sikkerhet på arbeidsplassen'],
        ['Fagforening','Forhandler om lønn og gir råd og hjelp til medlemmene'],
        ['Arbeidsgiverorganisasjon','Forhandler på vegne av bedriftene'],
        ['Riksmekleren','Hjelper partene å bli enige før en streik'],
        ['Arbeidstilsynet','Kontrollerer at arbeidsmiljøloven blir fulgt']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Organisert arbeidsliv i praksis', sp:[
        { q:'Ryfylke Nærfrakt har 60 ansatte og skal flytte terminalen til en annen kommune. Hva må ledelsen gjøre?', a:['Informere og drøfte med de tillitsvalgte før beslutningen tas','Bare sende en e-post til alle etterpå','Ingenting, det er styringsrett','Spørre kundene'], r:0, f:'Med minst 50 ansatte gjelder plikten til å informere og drøfte større endringer.' },
        { q:'En lagerarbeider mener han får for lite lønn i forhold til tariffavtalen. Hvem bør han kontakte først?', a:['Den tillitsvalgte','Arbeidstilsynet','Kunden','Politiet'], r:0, f:'Den tillitsvalgte kjenner tariffavtalen og kan ta saken med ledelsen.' },
        { q:'Hva er en fordel for arbeidsgiveren med tillitsvalgte?', a:['Ledelsen kan forhandle med noen få representanter i stedet for med alle ansatte hver for seg','Det gir lavere lønn','Det fjerner arbeidsmiljøloven','Det er ingen fordel'], r:0, f:'Det gjør samarbeidet enklere og mer ryddig.' },
        { q:'Hvorfor kan streik være lovlig i Norge?', a:['Fordi det er et lovlig virkemiddel når forhandlinger og mekling ikke fører fram','Fordi alle kan streike når de vil','Fordi det er ulovlig å forhandle','Det er aldri lovlig'], r:0, f:'Streik er lovlig etter regler om forhandling og mekling.' },
        { q:'Hva er et argument for å være fagorganisert som lærling?', a:['Du får råd og hjelp hvis det oppstår problemer, og en stemme i lønnsoppgjøret','Du slipper å jobbe','Du får alltid høyest lønn','Du kan ikke bli sagt opp'], r:0, f:'Fagforeningen gir støtte og innflytelse.' },
        { q:'Hva er et argument som noen bruker mot å være fagorganisert?', a:['Medlemskapet koster penger, og noen mener de får like gode vilkår uten','Det er forbudt','Fagforeninger har ingen rettigheter','Du mister fagbrevet'], r:0, f:'Det finnes argumenter på begge sider. Du må vurdere selv.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Drøft den norske modellen', sp:[
        { q:'Hvorfor regnes trepartssamarbeidet som en viktig del av den nordiske modellen?', a:['Fordi samarbeid mellom partene og staten gir få konflikter, små lønnsforskjeller og høy tillit','Fordi staten bestemmer all lønn alene','Fordi det ikke finnes fagforeninger','Fordi bedriftene ikke betaler skatt'], r:0, f:'Modellen bygger på at partene forhandler og tar ansvar sammen.' },
        { q:'Hva kan bli en utfordring for modellen hvis færre er fagorganisert?', a:['Fagforeningene får mindre makt, og tariffavtalene dekker færre arbeidstakere','Det blir flere tillitsvalgte','Lønnsforskjellene forsvinner','Ingenting endrer seg'], r:0, f:'Høy organisering er en forutsetning for at modellen fungerer.' },
        { q:'Utenlandske lastebilsjåfører kjører i Norge til mye lavere lønn enn norske. Hvordan kan dette utfordre modellen?', a:['Det kan presse lønninger og vilkår ned og gi urettferdig konkurranse','Det har ingen betydning','Det gir høyere lønn for alle','Det fjerner behovet for regler'], r:0, f:'Derfor finnes det regler om minstelønn (allmenngjort tariffavtale) i godstransport på vei.' },
        { q:'Hva er den beste beskrivelsen av forholdet mellom lov og tariffavtale?', a:['Loven gir minstekrav, mens tariffavtalen ofte gir bedre vilkår for en gruppe','Tariffavtalen kan gi dårligere vilkår enn loven','De sier alltid det samme','Loven gjelder bare uten tariffavtale'], r:0, f:'En avtale kan ikke gi dårligere vilkår enn de ufravikelige reglene i loven.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Fagorganisert eller ikke?', q:'Drøft om du vil være fagorganisert når du begynner som lærling eller fagarbeider i transport og logistikk. Finn ut hvilken fagforening som passer for yrket ditt.', punkter:[
        'Navnet på en aktuell fagforening og hovedorganisasjon',
        'Minst to argumenter for å være organisert',
        'Minst ett argument mot',
        'Hvordan tillitsvalgte kan hjelpe deg på arbeidsplassen',
        'Din egen konklusjon med begrunnelse'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Ferie, permisjon og forsikringer',
    kort: 'Retten til ferie og feriepenger, lovbestemte permisjoner og velferdspermisjoner, og forsikringene arbeidsgiveren må ha for deg.',
    bok: 'Læreboka 10.9–10.11 (s. 289–293)',
    mal: ['forklare hvordan feriepenger tjenes opp og regne ut feriepenger','nevne eksempler på lovbestemte permisjoner og velferdspermisjoner','nevne forsikringene arbeidsgiveren har plikt til å ha'],
    punkter: [
      '<b>Ferieloven</b> gir alle arbeidstakere rett til <b>25 virkedager</b> ferie i året (fire uker og én dag). Fyller du 60 år, får du én uke ekstra.',
      'Feriepengene tjenes opp i <b>opptjeningsåret</b> og betales ut i <b>ferieåret</b> – året etter. Feriepengene erstatter vanlig lønn i ferien.',
      'Etter loven er feriepengene <b>10,2 %</b> av bruttolønna. Er det avtalt fem ukers ferie, for eksempel i en tariffavtale, er satsen <b>12 %</b>. Over 60 år kommer et tillegg på <b>2,3 %</b>.',
      '<b>Regneeksempel:</b> Du tjener 400 000 kr i år med 10,2 % feriepenger: 400 000 · 0,102 = <b>40 800 kr</b> i feriepenger neste år.',
      'Arbeidsmiljøloven gir rett til <b>permisjon</b> i mange situasjoner, for eksempel ved fødsel og omsorg for barn, når barn er syke, ved pleie av nærstående, ved utdanning, militærtjeneste og offentlige verv. Mange lovbestemte permisjoner er uten lønn fra arbeidsgiveren.',
      'Tariffavtaler gir ofte <b>velferdspermisjon med lønn</b> i korte perioder, for eksempel ved dødsfall i nær familie, flytting, legetime som ikke kan legges utenfor arbeidstiden og når barn starter i barnehage.',
      'Du har rett til <b>utdanningspermisjon</b> hvis du har jobbet minst tre år, de to siste hos samme arbeidsgiver.',
      'Arbeidsgiveren må ha <b>yrkesskadeforsikring</b> for alle ansatte og en <b>tjenestepensjonsordning</b> (obligatorisk tjenestepensjon, OTP). Les mer om forsikringer i kapittel 2.'
    ],
    ndla: [N.emne, N.aml, N.lovdataFerie],
    arbeidsbok: '10.18, 10.19',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Hvile er også jobb', tekst:['Sjåfører og lagerarbeidere har fysiske jobber med tidlige morgener og lange dager. Kroppen trenger pauser for å holde i mange år.','Ferie er ikke en premie. Det er en rett som skal sørge for at du er trygg og opplagt på jobb.','Å planlegge økonomien slik at feriepengene holder, er en del av å bli voksen.'], sporsmal:['Hva gjør du for å hente deg inn etter en lang uke?','Hvordan kan du planlegge økonomien i året du får lite feriepenger, for eksempel første år i jobb?'], handling:'Regn ut hvor mye feriepenger du ville fått neste år hvis du tjente 300 000 kr i år.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: ferie og permisjon', kort:[
        ['Ferieloven','Loven som gir rett til ferie og feriepenger.'],
        ['Opptjeningsår','Året du tjener opp feriepengene.'],
        ['Ferieår','Året feriepengene betales ut og ferien tas.'],
        ['Feriepenger','Penger du får i stedet for lønn når du har ferie, beregnet av fjorårets lønn.'],
        ['Virkedager','Alle dager unntatt søndager og helligdager. 25 virkedager er fire uker og én dag.'],
        ['Permisjon','Avtalt eller lovbestemt fri fra jobben.'],
        ['Velferdspermisjon','Kort permisjon med lønn, ofte etter tariffavtalen, for eksempel ved dødsfall i familien.'],
        ['Utdanningspermisjon','Rett til fri for å ta utdanning etter minst tre år i arbeidslivet.'],
        ['Yrkesskadeforsikring','Forsikring arbeidsgiveren må ha som dekker skader du får i arbeidet.'],
        ['Tjenestepensjon (OTP)','Pensjon arbeidsgiveren sparer til deg i tillegg til folketrygden.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Ferie og forsikring', sp:[
        { q:'Hvor mange virkedager ferie gir ferieloven?', a:['15','20','25','30'], r:2, f:'25 virkedager, det vil si fire uker og én dag.' },
        { q:'Hva er den vanlige feriepengesatsen etter loven?', a:['5 %','10,2 %','12 %','25 %'], r:1, f:'10,2 % av bruttolønna i opptjeningsåret.' },
        { q:'Når får du utbetalt feriepengene du tjener i år?', a:['I år','Neste år','Om fem år','Når du slutter'], r:1, f:'Feriepengene tjenes opp i opptjeningsåret og betales ut i ferieåret.' },
        { q:'Hvilken forsikring må arbeidsgiveren ha for de ansatte?', a:['Reiseforsikring','Yrkesskadeforsikring','Innboforsikring','Dyreforsikring'], r:1, f:'Yrkesskadeforsikring er lovpålagt.' },
        { q:'Hva står OTP for?', a:['Obligatorisk tjenestepensjon','Offentlig transportplan','Ordinær truckprøve','Organisert tariffperiode'], r:0, f:'Arbeidsgiveren må spare til pensjon for de ansatte.' },
        { q:'Hvor finner du regler om permisjon?', a:['I arbeidsmiljøloven og i tariffavtaler','I vegtrafikkloven','I fraktbrevet','I ferieloven alene'], r:0, f:'Loven gir de lovbestemte permisjonene, tariffavtalene gir velferdspermisjoner.' }
      ]},
      { type:'tf', id:'t6-tf', nivaa:2, tittel:'Sant eller usant: ferie og permisjon', ps:[
        ['Feriepenger er en del av lønna di.', true, 'Feriepengene er lønn du har tjent opp, men får utbetalt senere.'],
        ['Det første året i fast jobb rett etter skolen får du som regel lite feriepenger.', true, 'Feriepengene beregnes av fjorårets lønn, og den var kanskje lav.'],
        ['Over 60 år får du en ekstra ferieuke.', true, 'Ferieloven gir en ekstra uke fra du fyller 60 år.'],
        ['Alle lovbestemte permisjoner gir full lønn fra arbeidsgiveren.', false, 'Mange er uten lønn fra arbeidsgiveren. Noen dekkes av NAV.'],
        ['Med fem ukers ferie avtalt i tariffavtalen er feriepengesatsen 12 %.', true, 'Satsen øker når ferien er lengre.'],
        ['Yrkesskadeforsikring er frivillig for arbeidsgiveren.', false, 'Den er lovpålagt.']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Regn og bruk', sp:[
        { q:'En sjåfør tjente 450 000 kr i fjor. Satsen er 10,2 %. Hvor mye får han i feriepenger?', a:['45 000 kr','45 900 kr','54 000 kr','10 200 kr'], r:1, f:'450 000 · 0,102 = 45 900 kr.' },
        { q:'En lagerarbeider tjente 500 000 kr. Hun har fem ukers ferie etter tariffavtalen. Hvor mye får hun i feriepenger?', a:['51 000 kr','60 000 kr','50 000 kr','12 000 kr'], r:1, f:'500 000 · 0,12 = 60 000 kr.' },
        { q:'En lærling har jobbet i bedriften i ett år og vil ta en treårig utdanning. Har hun rett på utdanningspermisjon?', a:['Ja, alltid','Nei, du må ha jobbet minst tre år, de to siste i samme bedrift','Bare med tariffavtale','Bare hvis sjefen vil'], r:1, f:'Retten krever minst tre år i arbeidslivet.' },
        { q:'Moren til en sjåfør dør. Hva gir ofte rett til fri med lønn?', a:['Velferdspermisjon etter tariffavtalen','Ferieloven','Sysselsettingsplikten','Lojalitetsplikten'], r:0, f:'Tariffavtaler gir ofte velferdspermisjon med lønn ved dødsfall i nær familie.' },
        { q:'En lagerarbeider skader foten når en pall faller ned. Hvilken forsikring er viktig her?', a:['Yrkesskadeforsikringen','Bilforsikringen','Reiseforsikringen','Innboforsikringen'], r:0, f:'Yrkesskader dekkes av yrkesskadeforsikringen arbeidsgiveren må ha.' },
        { q:'En sjåfør på 62 år tjente 500 000 kr med vanlig sats. Hvor mye får han i feriepenger med 60-årstillegget?', a:['51 000 kr','62 500 kr','62 000 kr','52 300 kr'], r:1, f:'10,2 % + 2,3 % = 12,5 %. 500 000 · 0,125 = 62 500 kr.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder rettighetene', sp:[
        { q:'Hvorfor kan det være lurt av en arbeidsgiver å sette av feriepengene på en egen konto?', a:['Fordi feriepengene er de ansattes lønn og må kunne betales ut selv om bedriften får dårlig råd','Fordi det gir høyere rente til sjefen','Fordi loven krever det for alle','Fordi bankene tar det ellers'], r:0, f:'Det er ikke lovpålagt, men det er god økonomistyring.' },
        { q:'En ungdom begynner i fast jobb i august etter læretiden. Hvorfor kan første sommerferie bli trang økonomisk?', a:['Fordi feriepengene beregnes av fjorårets inntekt, som var lærlingelønn','Fordi nye ikke får ferie','Fordi feriepengene alltid er null','Fordi lønna ikke kommer i juli'], r:0, f:'Lav inntekt i opptjeningsåret gir lite feriepenger året etter.' },
        { q:'Hvorfor har vi lovpålagt yrkesskadeforsikring?', a:['For at arbeidstakere skal få erstatning ved skader i jobben uansett om bedriften har skyld eller råd','For at bedrifter skal tjene penger','For at NAV skal slippe å betale noe','For at kundene skal få rabatt'], r:0, f:'Den sikrer arbeidstakeren, også når det ikke er noen å legge skylda på.' },
        { q:'Hvorfor kan rettigheter som ferie og permisjon sees som en del av et inkluderende arbeidsliv?', a:['De gjør det mulig å kombinere jobb med familie, helse og utdanning, slik at flere kan stå i jobb','De gjør arbeidslivet dyrere uten nytte','De gjelder bare for sjefer','De har ingen sammenheng'], r:0, f:'Rettighetene hjelper folk å bli i arbeid gjennom ulike livsfaser.' }
      ]},
      { type:'case', id:'t6-case', nivaa:3, tittel:'Case: Første sommer som fagarbeider', intro:'Amir har nettopp fått fagbrev og fast jobb i Ryfylke Nærfrakt. I fjor tjente han 210 000 kr som lærling. Nå tjener han 470 000 kr i året. Han lurer på ferien sin.', steg:[
        { q:'Hvor mye får Amir i feriepenger i år (10,2 %)?', valg:[
          { t:'21 420 kr – beregnet av fjorårets lønn', ok:true, f:'Riktig. 210 000 · 0,102 = 21 420 kr.' },
          { t:'47 940 kr – beregnet av den nye lønna', ok:false, f:'Feriepengene beregnes av inntekten i opptjeningsåret, altså i fjor.' },
          { t:'Ingenting, han er ny', ok:false, f:'Han har tjent opp feriepenger som lærling.' }
        ]},
        { q:'Hvor mange virkedager ferie har han rett til?', valg:[
          { t:'25 virkedager', ok:true, f:'Riktig. Det gjelder alle arbeidstakere etter ferieloven.' },
          { t:'Ingen, fordi feriepengene er lave', ok:false, f:'Retten til ferie avhenger ikke av feriepengene.' },
          { t:'10 virkedager', ok:false, f:'Loven gir 25 virkedager.' }
        ]},
        { q:'Hva er det smarteste Amir kan gjøre?', valg:[
          { t:'Sette opp et budsjett og spare litt hver måned for å dekke ferien', ok:true, f:'Riktig. Da blir ferien ikke en økonomisk overraskelse.' },
          { t:'Ta forbrukslån for ferien', ok:false, f:'Det gir dyre renter og kan gi gjeldsproblemer.' },
          { t:'Droppe ferien helt', ok:false, f:'Hvile er viktig, og ferie er en rett.' }
        ]},
        { q:'Hvor mye får han i feriepenger neste år hvis han tjener 470 000 kr hele året?', valg:[
          { t:'47 940 kr', ok:true, f:'Riktig. 470 000 · 0,102 = 47 940 kr.' },
          { t:'21 420 kr', ok:false, f:'Det var feriepengene fra lærlingeåret.' },
          { t:'56 400 kr', ok:false, f:'Det ville vært 12 %, som krever avtale om fem ukers ferie.' }
        ]}
      ]}
    ]
  }
  ]
});
})();
