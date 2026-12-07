/* =====================================================================
   KAPITTELDATA – Bransjelære kap 5 Kosthold, fysisk helse og livsstilssykdommer
   Alle tekster, oppgaver og case er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk),
   NDLA-emnet «Kosthold og helse» (CC BY-SA – lenket til, ikke kopiert), Helsedirektoratet og helsenorge.no.
   Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift, samme som i kap 1–3 og 10).
   Tverrfaglig kobling: Kroppsøving → Trening og helse i yrket (/fellesfag/kroppsoving/helse/).
   Faglige presiseringer i forhold til læreboka:
   - Blodtrykk på 140/90 eller høyere regnes som høyt. Det er ikke «normalverdien».
   - Kapitlet lærer om helse og balanse, ikke slanking. Det er bevisst ingen oppgaver om å telle kalorier
     eller regne ut eget kaloribehov.
   - Anbefalingene om fysisk aktivitet følger Helsedirektoratet.
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/bransjelare-tp-tol-vg2---ressurssamling/';
const N = {
  emne:      ['Kosthold og helse', 'https://ndla.no/e/bransjelare-tp-tol-vg2---ressurssamling/kosthold-og-helse/2a9ef4cddb', 'Emne'],
  sovnTren:  ['Søvn, trening og kosthold', NDLA_R + 'sovn-trening-og-kosthold/c68c7e919b', 'Film'],
  sovnSikk:  ['Søvn og sikkerhet', NDLA_R + 'sovn-og-sikkerhet/2a8e281f26', 'Fagstoff'],
  rus:       ['Rus', NDLA_R + 'rus/f606cbb621', 'Fagstoff'],
  alkohol:   ['Alkohol og arbeidsliv', NDLA_R + 'alkohol-og-arbeidsliv/4355556744', 'Fagstoff'],
  kosthold:  ['Kostholdet påvirker helsa di', NDLA_R + 'kostholdet-pavirker-helsa-di/e336568006', 'Fagstoff'],
  utforsk:   ['Utforsk ditt eget kosthold', NDLA_R + 'utforsk-ditt-eget-kosthold/07ef734aa6', 'Oppgave'],
  matvare:   ['Matvaretabellen (Mattilsynet)', 'https://www.matvaretabellen.no/', 'Kilde'],
  helsenorge:['Helsenorge: Kosthold og ernæring', 'https://www.helsenorge.no/kosthold-og-ernaring/', 'Kilde'],
  aktivitet: ['Helsedirektoratet: Råd om fysisk aktivitet', 'https://www.helsedirektoratet.no/faglige-rad/fysisk-aktivitet-i-forebygging-og-behandling', 'Kilde'],
  kropp:     ['Kroppsøving på TLLfluenseren: Trening og helse i yrket', '/fellesfag/kroppsoving/helse/', 'Fellesfag']
};

/* ---------- Tverrfaglig kobling til Kroppsøving ---------- */
const KRO = (tekst, tema) => `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Kroppsøving.</b> ${tekst} <a href="/fellesfag/kroppsoving/helse/${tema ? '#/' + tema : ''}">Gå til Kroppsøving → Trening og helse i yrket →</a></div>`;

/* ---------- Forklaringstegning – egen SVG ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const boks = (x, y, w, h, fill, stroke, tekst, fs = 14, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;
const FIGUR_T1 = { tekst: 'Helsa di bygges av mange små valg hver dag. Alle fire søylene påvirker hverandre – og hvor trygt og godt du gjør jobben.',
  svg: `<svg viewBox="0 0 600 260" ${S} role="img" aria-label="Fire søyler: mat, bevegelse, søvn og sosialt, som bærer et tak merket god helse"><rect width="600" height="260" fill="#fff"/>
    <path d="M60 70L300 20L540 70z" fill="${F.gulL}" stroke="${F.gul}" stroke-width="2"/>
    <text x="300" y="60" text-anchor="middle" font-size="16" font-weight="800" fill="${F.ink}">God helse</text>
    ${boks(70, 80, 100, 130, F.gronnL, F.gronn, 'Mat', 15, 800)}
    ${boks(190, 80, 100, 130, F.blaL, F.bla, 'Bevegelse', 14, 800)}
    ${boks(310, 80, 100, 130, F.blaL, F.bla, 'Søvn', 15, 800)}
    ${boks(430, 80, 100, 130, F.gronnL, F.gronn, 'Sosialt', 15, 800)}
    <path d="M40 220H560" stroke="${F.ink}" stroke-width="4"/>
    <text x="300" y="248" text-anchor="middle" font-size="13" fill="${F.gra}">Grunnmuren: dine egne valg – og å unngå rus og røyk</text></svg>` };

TLL.registrer({
  id: 'bl-kap5',
  fag: 'Bransjelære',
  nr: 5,
  tittel: 'Kosthold, fysisk helse og livsstilssykdommer',
  kortTittel: 'Kosthold og helse',
  oppsett: 'fokus',
  ingress: 'Hva god helse er, hva maten din består av, hvordan kosthold og aktivitet henger sammen med livsstilssykdommer, hvorfor trening er bra for hodet – og hvorfor søvn og rus har så mye å si for sikkerheten i et transportyrke.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'forklare sammenhengen mellom kosthold, fysisk helse og livsstilssykdommer og reflektere over betydningen av å ivareta egen helse' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Lysark, avatarvideo og spill kommer. */
  fastePoster: {
    spill: '/spill/kjapt/?k=bl-kap5',
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:5',
    ovelsesbank: false
  },
  exitTicket: [
    'Nevn to livsstilssykdommer og to ting du kan gjøre for å forebygge dem.',
    'Hvorfor er søvn og rusfrihet ekstra viktig for en sjåfør eller truckfører?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    laerebok: 'Bransjelære, kapittel 5 (s. 123–133)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 5',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Kosthold og helse» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Hva er god helse?',
    figur: FIGUR_T1,
    kort: 'Hva helse betyr, hvorfor du har ansvar for egne valg, og hvor du finner pålitelig informasjon om helse.',
    bok: 'Læreboka 5.1 og 5.2 (s. 124–125)',
    mal: ['forklare hva god helse kan bety','gi eksempler på valg i hverdagen som påvirker helsa','finne pålitelige kilder om kosthold og helse'],
    punkter: [
      'Helse er ikke bare å være uten sykdom. Legen Peter F. Hjort beskrev god helse som å ha <b>overskudd til å mestre</b> hverdagens krav og livets vanskeligheter.',
      'Helsa påvirkes av mange ting du ikke kan styre, som arv og ulykker – men også av <b>valg du tar hver dag</b>.',
      'Gode valg er blant annet variert mat, <b>fysisk aktivitet</b>, nok <b>søvn</b>, gode <b>venner og fellesskap</b>, og å holde seg unna røyk, snus og mye alkohol.',
      'Valg du tar nå, påvirker risikoen for <b>livsstilssykdommer</b> senere i livet.',
      'Yrker i transport og logistikk har egne utfordringer: lange dager, sitting i bilen, tunge løft, skift og mat på farten.',
      'Finn helseinformasjon fra <b>pålitelige kilder</b>, for eksempel helsenorge.no, Helsedirektoratet, Folkehelseinstituttet og Mattilsynets matvaretabell – ikke fra tilfeldige influensere.'
    ],
    ekstra: KRO('I kroppsøving reflekterer du over hvordan trening kan gi god helse også i arbeidslivet.', 't1'),
    ndla: [N.emne, N.sovnTren, N.helsenorge],
    arbeidsbok: 'Kapittel 5',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Kroppen er arbeidsverktøyet ditt', tekst:['En snekker tar vare på verktøyet sitt. En sjåfør sjekker bilen hver morgen.','Men det viktigste verktøyet du har i jobben, er deg selv.','Å ta vare på helsa er ikke forfengelighet. Det er fagkunnskap.'], sporsmal:['Hva gir deg mest energi i hverdagen?','Hva tapper deg for energi?'], handling:'Velg én liten ting du vil gjøre for helsa di denne uka – og gjør den tre dager på rad.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: helse', kort:[
        ['Helse','Å ha det bra fysisk, psykisk og sosialt, og ha overskudd til hverdagen.'],
        ['Fysisk helse','Hvordan kroppen fungerer.'],
        ['Psykisk helse','Hvordan du har det med tankene og følelsene dine.'],
        ['Livsstil','Summen av vanene og valgene dine, for eksempel mat, aktivitet og søvn.'],
        ['Livsstilssykdom','Sykdom som henger sammen med levevaner, for eksempel diabetes type 2.'],
        ['Forebygge','Å gjøre noe på forhånd for å hindre at noe skjer.'],
        ['Pålitelig kilde','Kilde som bygger på fagkunnskap, for eksempel helsenorge.no.'],
        ['Folkehelse','Helsa i befolkningen som helhet.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Helse og valg', sp:[
        { q:'Hva er god helse ifølge Peter F. Hjort?', a:['Å ha overskudd til å mestre hverdagens krav','Å aldri være syk','Å trene hver dag','Å veie lite'], r:0, f:'Helse handler om mestring og overskudd, ikke bare om å være frisk.' },
        { q:'Hva er en livsstilssykdom?', a:['En sykdom som henger sammen med levevaner','En sykdom du får av virus','En skade fra en ulykke','En arvelig sykdom alene'], r:0, f:'Diabetes type 2 og høyt blodtrykk er eksempler.' },
        { q:'Hvilken kilde er mest pålitelig om helse?', a:['helsenorge.no','En tilfeldig influenser','Et reklameinnlegg','En kommentar på TikTok'], r:0, f:'Helsenorge er den offentlige helseportalen.' },
        { q:'Hvilket valg er bra for helsa?', a:['Nok søvn','Røyking','Lite bevegelse','Energidrikk i stedet for mat'], r:0, f:'Søvn er en av grunnpilarene for god helse.' },
        { q:'Hvilken utfordring er typisk for sjåføryrket?', a:['Mye sitting','For lite tid ute','For mye trening','For lite å gjøre'], r:0, f:'Lange dager bak rattet krever at du er bevisst på bevegelse.' },
        { q:'Hva betyr å forebygge?', a:['Å gjøre noe på forhånd for å hindre at noe skjer','Å behandle en sykdom','Å ta medisin','Å gå til lege'], r:0, f:'Forebygging er bedre enn behandling.' }
      ]},
      { type:'tf', id:'t1-tf', nivaa:2, tittel:'Sant eller usant: helse', ps:[
        ['Helse handler bare om kroppen.', false, 'Helse handler også om psykisk og sosialt velvære.'],
        ['Valg du tar som ung, kan påvirke helsa når du blir eldre.', true, 'Mange livsstilssykdommer utvikler seg over mange år.'],
        ['Venner og fellesskap kan påvirke helsa.', true, 'Sosial støtte er bra både for psykisk og fysisk helse.'],
        ['Alt du leser om kosthold på sosiale medier, er riktig.', false, 'Sjekk alltid kilden.'],
        ['Arv kan påvirke risikoen for sykdom.', true, 'Men levevanene dine betyr også mye.'],
        ['En sjåfør trenger ikke tenke på helsa så lenge bilen er i orden.', false, 'Sjåførens helse er avgjørende for sikkerheten.']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Helse i praksis', sp:[
        { q:'En lærling i Ryfylke Nærfrakt spiser bare energidrikk og sjokolade i bilen. Hva er det beste rådet?', a:['Ta med matpakke med brød, pålegg og frukt, og drikke vann','Spise mer sjokolade','Droppe mat helt','Drikke mer energidrikk'], r:0, f:'Variert mat gir jevn energi og bedre konsentrasjon.' },
        { q:'Du har sittet i bilen i fire timer. Hva kan du gjøre i pausen?', a:['Gå en tur og strekke på deg','Sitte i bilen og se på mobilen','Spise en stor pose chips','Sove i 2 timer'], r:0, f:'Bevegelse i pausene motvirker stivhet og trøtthet.' },
        { q:'Hvilket utsagn viser god kildekritikk?', a:['«Jeg sjekker om rådet også står hos helsenorge.»','«Han har mange følgere, så det stemmer.»','«Det sto i en reklame.»','«Alle sier det.»'], r:0, f:'Sammenlign med pålitelige kilder.' },
        { q:'Hva kan gi bedre psykisk helse på jobben?', a:['Godt samhold med kolleger','Å holde seg for seg selv','Å jobbe uten pauser','Å aldri si fra'], r:0, f:'Fellesskap og støtte er viktig.' },
        { q:'Hvorfor er god helse viktig for sikkerheten på et lager?', a:['Uthvilte og opplagte medarbeidere gjør færre feil og har færre ulykker','Det har ingen betydning','Fordi syke får lavere lønn','Fordi trucken går fortere'], r:0, f:'Helse og sikkerhet henger tett sammen.' },
        { q:'Hva er et realistisk første steg for en som vil leve sunnere?', a:['Endre én liten vane om gangen','Endre alt på én dag','Slutte å spise','Trene hardt hver dag fra i morgen'], r:0, f:'Små endringer som varer, er bedre enn store som ikke holder.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Reflekter over helse', sp:[
        { q:'Hvorfor er Hjorts definisjon av helse nyttig for folk med kroniske sykdommer?', a:['Fordi man kan ha god helse og mestre hverdagen selv om man har en sykdom','Fordi den sier at alle er syke','Fordi den bare gjelder unge','Den er ikke nyttig'], r:0, f:'Helse handler om mestring, ikke om å være perfekt frisk.' },
        { q:'Hvorfor kan det være vanskelig å leve sunt i et transportyrke?', a:['Uregelmessige arbeidstider, mye sitting og lite tilgang til sunn mat underveis','Fordi det er forbudt å spise i bilen','Fordi sjåfører ikke trenger mat','Det er ikke vanskelig'], r:0, f:'Derfor må man planlegge – for eksempel matpakke og bevegelse i pausene.' },
        { q:'Hva er den beste vurderingen av en arbeidsgiver som tilbyr trening i arbeidstiden?', a:['Det kan gi friskere ansatte, mindre sykefravær og bedre trivsel','Det er bortkastede penger','Det er ulovlig','Det har ingen effekt'], r:0, f:'Mange bedrifter ser at det lønner seg.' },
        { q:'Hvem har ansvaret for helsa di?', a:['Først og fremst deg selv, men arbeidsgiver og samfunnet kan legge til rette','Bare legen','Bare arbeidsgiveren','Ingen'], r:0, f:'Du tar valgene, men omgivelsene påvirker hvor lett det er.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Min hverdag', q:'Beskriv en vanlig dag for deg (eller en dag i praksis). Hva gjør du som er bra for helsa, og hva kunne vært bedre? Velg én ting du vil endre.', punkter:[
        'Mat og drikke i løpet av dagen',
        'Bevegelse og pauser',
        'Søvn',
        'Venner og fellesskap',
        'Én konkret endring og hvordan du skal få den til'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Hva maten består av',
    kort: 'Proteiner, fett og karbohydrater, energi i maten, sunt og mindre sunt fett, sukker, stivelse og fiber – og hvordan du bruker matvaretabellen.',
    bok: 'Læreboka 5.4 og 5.5 (s. 128–131)',
    mal: ['forklare hva proteiner, fett og karbohydrater gjør i kroppen','skille mellom sunt og mindre sunt fett','forklare hvorfor fiber og jevne måltider gir jevn energi'],
    punkter: [
      'Maten gir oss <b>energi</b> og <b>byggesteiner</b>. De tre hovedgruppene er <b>proteiner</b>, <b>fett</b> og <b>karbohydrater</b>.',
      'Energi måles i kilokalorier (kcal). 1 gram protein eller karbohydrat gir omtrent 4 kcal, 1 gram fett gir omtrent 9 kcal.',
      '<b>Proteiner</b> bygger og reparerer kroppen, for eksempel musklene. Du finner dem i fisk, kjøtt, egg, melk, ost, bønner og korn.',
      '<b>Fett</b> er nødvendig, blant annet for å ta opp vitaminer. <b>Umettet fett</b> (fet fisk, oljer, nøtter, myk margarin) er sunnere enn <b>mettet fett</b> (mye i fett kjøtt, smør og harde fettstoffer).',
      '<b>Karbohydrater</b> er kroppens viktigste drivstoff. <b>Sukker</b> tas raskt opp og gir rask stigning i blodsukkeret. <b>Stivelse og fiber</b> (grovt brød, havregryn, grønnsaker, frukt) gir jevnere energi.',
      'Mye sukker gir mange kalorier med lite næring («tomme kalorier»), for eksempel brus, energidrikk og godteri.',
      '<b>Matvaretabellen</b> fra Mattilsynet viser hva ulike matvarer inneholder per 100 gram.',
      'For en som jobber fysisk, gir <b>jevne måltider</b> – frokost, matpakke og middag – bedre konsentrasjon og færre «energidropp» enn småspising av søtsaker.'
    ],
    ndla: [N.kosthold, N.utforsk, N.matvare],
    arbeidsbok: 'Kapittel 5',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Drivstoff for en lang dag', tekst:['Ingen sjåfør ville fylt bilen med feil drivstoff.','Men mange starter arbeidsdagen uten frokost og håper at en energidrikk redder dagen.','Kroppen din fortjener minst like god behandling som lastebilen.'], sporsmal:['Hva spiser du vanligvis til frokost?','Når på dagen merker du at du blir sliten og ukonsentrert?'], handling:'Ta med en matpakke tre dager denne uka, og legg merke til om du har mer energi.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: næringsstoffer', kort:[
        ['Næringsstoff','Stoff i maten som kroppen trenger.'],
        ['Protein','Næringsstoff som bygger og reparerer kroppen.'],
        ['Fett','Næringsstoff som gir mye energi og hjelper kroppen å ta opp vitaminer.'],
        ['Mettet fett','Fett som finnes mye i fett kjøtt, smør og harde fettstoffer. Bør begrenses.'],
        ['Umettet fett','Sunnere fett i fisk, oljer, nøtter og myk margarin.'],
        ['Karbohydrat','Næringsstoff som er kroppens viktigste drivstoff.'],
        ['Sukker','Karbohydrat som tas raskt opp i blodet.'],
        ['Stivelse','Karbohydrat som brytes ned langsommere, for eksempel i brød og poteter.'],
        ['Fiber','Karbohydrat som gir metthet og jevnere blodsukker.'],
        ['Kilokalori (kcal)','Mål for energi i mat.'],
        ['Blodsukker','Mengden sukker (glukose) i blodet.'],
        ['Matvaretabellen','Oversikt fra Mattilsynet over hva maten inneholder.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Næringsstoffene', sp:[
        { q:'Hvilket næringsstoff bygger og reparerer musklene?', a:['Protein','Sukker','Vann','Salt'], r:0, f:'Proteiner er byggesteiner.' },
        { q:'Hvilket næringsstoff gir mest energi per gram?', a:['Fett','Protein','Karbohydrat','Fiber'], r:0, f:'Fett gir omtrent 9 kcal per gram, de andre omtrent 4.' },
        { q:'Hvilket fett er sunnest?', a:['Umettet fett, for eksempel i fet fisk','Mettet fett i smør','Fett i pølser','Fett i kjeks'], r:0, f:'Umettet fett er bra for hjertet.' },
        { q:'Hva gir jevnest energi?', a:['Grovt brød','Brus','Godteri','Energidrikk'], r:0, f:'Fiber og stivelse gir langsom og jevn blodsukkerstigning.' },
        { q:'Hva viser matvaretabellen?', a:['Hva matvarene inneholder per 100 gram','Hvor maten er laget','Prisen på maten','Hvem som har laget maten'], r:0, f:'Den er laget av Mattilsynet.' },
        { q:'Hva er «tomme kalorier»?', a:['Mat med mye energi, men lite næring, som brus','Mat uten kalorier','Vann','Grønnsaker'], r:0, f:'Brus gir energi, men nesten ingen vitaminer eller mineraler.' }
      ]},
      { type:'sort', id:'t2-s1', nivaa:1, tittel:'Hva er mest av hva?', instr:'Sorter matvarene etter hvilket næringsstoff de har mest av.', kat:['Protein','Fett','Karbohydrat'], items:[
        ['Torsk',0,'Mager fisk er nesten bare protein og vann.'],
        ['Kyllingfilet',0,'Rikt på protein.'],
        ['Egg',0,'Mye protein (og noe fett).'],
        ['Smør',1,'Nesten bare fett.'],
        ['Olivenolje',1,'Rent fett.'],
        ['Ris',2,'Mest stivelse.'],
        ['Pasta',2,'Mest stivelse.'],
        ['Banan',2,'Mest karbohydrat.']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Mat i arbeidshverdagen', sp:[
        { q:'Du skal ha en lang kjøredag. Hvilken matpakke gir jevnest energi?', a:['Grove brødskiver med pålegg, frukt og vann','Boller og brus','Sjokolade og energidrikk','Ingenting – du spiser middag'], r:0, f:'Fiber, protein og vann holder deg mett og opplagt.' },
        { q:'Hvorfor kan du bli sliten en stund etter å ha drukket en brus?', a:['Blodsukkeret stiger raskt og faller raskt igjen','Fordi brus inneholder protein','Fordi brus er salt','Det skjer ikke'], r:0, f:'Raske karbohydrater gir et «energidropp».' },
        { q:'Hvilken middag har mest sunt fett?', a:['Laks med poteter og grønnsaker','Pølser med lomper','Pizza med ekstra ost','Hamburger med pommes frites'], r:0, f:'Fet fisk inneholder umettet fett, blant annet omega-3.' },
        { q:'100 g av en matvare inneholder 10 g fett. Omtrent hvor mange kcal kommer fra fettet?', a:['90 kcal','40 kcal','10 kcal','900 kcal'], r:0, f:'10 g · 9 kcal = 90 kcal.' },
        { q:'Hva kan du bruke matvaretabellen til?', a:['Sammenligne hva ulike matvarer inneholder','Finne prisen på mat','Bestille mat','Se hvor maten er dyrket'], r:0, f:'Den viser innholdet per 100 gram.' },
        { q:'Hvorfor er frokost viktig for en som starter på terminalen kl. 06?', a:['Kroppen trenger energi for å være konsentrert og trygg i jobben','Fordi det er påbudt','Fordi sjefen sier det','Det er ikke viktig'], r:0, f:'Uten mat blir du fort ukonsentrert – og det øker risikoen for feil.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder kostholdet', sp:[
        { q:'En kollega sier: «Fett er alltid usunt.» Hva er den beste motforestillingen?', a:['Kroppen trenger fett, og umettet fett fra fisk, nøtter og oljer er bra – det er mengden og typen som betyr noe','Han har helt rett','Alt fett er like sunt','Fett gir ingen energi'], r:0, f:'Nyanser er viktige i kostholdsråd.' },
        { q:'Hvorfor gir fiberrik mat bedre konsentrasjon gjennom en lang arbeidsdag?', a:['Fiberen gjør at sukkeret tas opp langsommere, så energien blir jevnere','Fiber inneholder koffein','Fiber gir mye protein','Det gjør det ikke'], r:0, f:'Jevnt blodsukker gir jevn energi.' },
        { q:'En ungdom drikker to energidrikker hver dag i stedet for å spise. Hva er den beste vurderingen?', a:['Hun får mye sukker og koffein, men lite næring, og kan få dårligere søvn og konsentrasjon','Det er et sunt valg','Energidrikk erstatter mat fullt ut','Det har ingen betydning'], r:0, f:'Energidrikk er ikke mat, og koffein kan gå ut over søvnen.' },
        { q:'Hvorfor er det lurt å se på hele kostholdet over tid, ikke på ett enkelt måltid?', a:['Fordi helsa påvirkes av vanene, ikke av én pizza en fredag','Fordi enkeltmåltider ikke finnes','Fordi bare frokost betyr noe','Det er ikke lurt'], r:0, f:'Det er vanene som teller.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Planlegg en arbeidsdag', q:'Lag en plan for mat og drikke en arbeidsdag som sjåfør eller lagermedarbeider fra kl. 06 til 15. Forklar valgene dine med det du har lært om næringsstoffer.', punkter:[
        'Frokost, matpakke og eventuelle mellommåltider',
        'Drikke gjennom dagen',
        'Hvorfor valgene gir jevn energi',
        'Hva du gjør hvis du bare har en bensinstasjon å kjøpe mat på',
        'Én ting du vil unngå, og hvorfor'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Livsstilssykdommer',
    kort: 'Diabetes type 2, høyt blodtrykk og høyt kolesterol – hva de er, hva som øker risikoen, og hvordan de kan forebygges.',
    bok: 'Læreboka 5.3 (s. 125–127)',
    mal: ['forklare hva diabetes type 2, høyt blodtrykk og høyt kolesterol er','nevne faktorer som øker risikoen for livsstilssykdommer','forklare hvordan kosthold og aktivitet kan forebygge dem'],
    punkter: [
      'Livsstilssykdommer utvikler seg ofte <b>sakte over mange år</b>, uten at man merker det. De kan føre til <b>hjerteinfarkt</b> og <b>hjerneslag</b>.',
      '<b>Diabetes type 2</b>: Kroppen lager for lite insulin, eller insulinet virker dårlig. Blodsukkeret blir for høyt. Over tid kan det skade blodårer, øyne, nyrer og nerver.',
      '<b>Høyt blodtrykk</b>: Blodet presser for hardt mot veggene i blodårene. Et blodtrykk på <b>140/90 eller høyere</b> regnes som høyt. Det merkes ofte ikke, men kan skade hjerte, hjerne og nyrer.',
      '<b>Kolesterol</b> er et fettstoff kroppen trenger. For mye <b>LDL</b> («det dårlige») øker risikoen for hjerte- og karsykdom. <b>HDL</b> («det gode») beskytter.',
      'Risikoen øker med blant annet <b>røyking</b>, lite fysisk aktivitet, mye salt, mye mettet fett og sukker, mye alkohol, mye stress og overvekt. Arv og alder spiller også inn.',
      'Mye kan <b>forebygges</b>: røykfrihet, regelmessig aktivitet, variert kosthold med grønnsaker, frukt, grove kornprodukter og fisk, mindre salt og mindre alkohol.',
      'Mange livsstilssykdommer kan oppdages tidlig ved å <b>måle blodtrykk og blodprøver</b> hos legen.'
    ],
    ndla: [N.kosthold, N.helsenorge],
    arbeidsbok: 'Kapittel 5',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Det du ikke merker', tekst:['Høyt blodtrykk gjør ikke vondt. Høyt blodsukker merkes ofte ikke på mange år.','Derfor kalles noen av disse sykdommene «snikende».','Den beste medisinen er vaner som du kan leve med hele livet.'], sporsmal:['Kjenner du noen som har fått en livsstilssykdom? Hva endret de?','Hvilken vane tror du er lettest å endre for deg?'], handling:'Finn ut hvor du kan måle blodtrykket gratis (for eksempel på apoteket) – og når det er lurt å gjøre det.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: livsstilssykdommer', kort:[
        ['Diabetes type 2','Sykdom der kroppen ikke klarer å regulere blodsukkeret godt nok.'],
        ['Insulin','Hormon som hjelper sukkeret fra blodet inn i cellene.'],
        ['Blodtrykk','Trykket blodet har mot veggene i blodårene.'],
        ['Høyt blodtrykk','Blodtrykk på 140/90 eller høyere.'],
        ['Kolesterol','Fettstoff i blodet. For mye LDL øker risikoen for hjertesykdom.'],
        ['LDL','«Det dårlige» kolesterolet.'],
        ['HDL','«Det gode» kolesterolet.'],
        ['Hjerteinfarkt','Når en del av hjertemuskelen ikke får nok blod og skades.'],
        ['Hjerneslag','Når en del av hjernen ikke får nok blod, eller det blør i hjernen.'],
        ['Åreforkalkning','Avleiringer i blodårene som gjør dem trangere.'],
        ['Risikofaktor','Noe som øker sjansen for å få en sykdom.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Sykdommene', sp:[
        { q:'Hva skjer ved diabetes type 2?', a:['Blodsukkeret blir for høyt fordi insulinet ikke virker godt nok','Blodtrykket blir for lavt','Kroppen lager for mye vann','Beina brekker lett'], r:0, f:'Insulin regulerer blodsukkeret.' },
        { q:'Hvilket blodtrykk regnes som høyt?', a:['140/90 eller høyere','100/60','120/80','90/50'], r:0, f:'Grensen for høyt blodtrykk er 140/90.' },
        { q:'Hvilket kolesterol kalles «det gode»?', a:['HDL','LDL','Begge','Ingen'], r:0, f:'HDL beskytter mot hjerte- og karsykdom.' },
        { q:'Hvilken av disse øker risikoen for høyt blodtrykk?', a:['Mye salt','Mye grønnsaker','Fysisk aktivitet','Nok søvn'], r:0, f:'Salt kan øke blodtrykket.' },
        { q:'Hva kan høyt blodtrykk over tid føre til?', a:['Hjerneslag og hjerteinfarkt','Bedre kondisjon','Sterkere bein','Ingenting'], r:0, f:'Det skader blodårene over tid.' },
        { q:'Hva er en risikofaktor?', a:['Noe som øker sjansen for å få en sykdom','En medisin','En type trening','En lege'], r:0, f:'Røyking er en kjent risikofaktor.' }
      ]},
      { type:'sort', id:'t3-s1', nivaa:2, tittel:'Øker eller minsker risikoen?', instr:'Sorter vanene.', kat:['Øker risikoen','Minsker risikoen'], items:[
        ['Røyking',0,'Skader blodårene.'],
        ['Mye salt',0,'Kan gi høyere blodtrykk.'],
        ['Mye sukker i drikke',0,'Gir mange tomme kalorier.'],
        ['Sitte stille hele dagen',0,'Lite aktivitet øker risikoen.'],
        ['Gå eller sykle til jobb',1,'Daglig aktivitet er god forebygging.'],
        ['Fet fisk et par ganger i uka',1,'Sunt fett.'],
        ['Grovt brød i stedet for loff',1,'Mer fiber.'],
        ['Mindre alkohol',1,'Senker blodtrykket.']
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Forebygging i praksis', sp:[
        { q:'En sjåfør på 45 år har fått høyt blodtrykk. Hva kan han gjøre selv?', a:['Slutte å røyke, bevege seg mer og spise mindre salt','Spise mer salt','Trene mindre','Ingenting – det er bare arv'], r:0, f:'Levevaner kan senke blodtrykket.' },
        { q:'Hvorfor er røykestopp et av de viktigste tiltakene?', a:['Røyking skader blodårene og øker risikoen for hjerteinfarkt, slag og kreft','Røyking gir mer energi','Røyking senker blodtrykket','Det har ingen betydning'], r:0, f:'Røykfrihet er god forebygging uansett alder.' },
        { q:'Hvorfor er det lurt å måle blodtrykket av og til, selv om man føler seg frisk?', a:['Fordi høyt blodtrykk ofte ikke gir symptomer','Fordi det er gøy','Fordi det er påbudt hver uke','Det er ikke lurt'], r:0, f:'Tidlig oppdagelse gjør at man kan gjøre noe med det.' },
        { q:'Hvilket bytte senker inntaket av mettet fett?', a:['Myk margarin i stedet for smør','Mer bacon','Fløtesaus i stedet for tomatsaus','Mer ost'], r:0, f:'Myke fettstoffer har mer umettet fett.' },
        { q:'Ryfylke Nærfrakt vil forebygge sykdom blant sjåførene. Hvilket tiltak er best?', a:['Sunne alternativer i kantina og tid til bevegelse i pausene','Brusautomat på terminalen','Lengre skift uten pauser','Ingenting'], r:0, f:'Arbeidsgivere kan gjøre det lettere å velge sunt.' },
        { q:'Hvorfor kan stress påvirke blodtrykket?', a:['Kroppen lager stresshormoner som øker puls og blodtrykk','Stress senker blodtrykket','Stress har ingen effekt på kroppen','Fordi stress er salt'], r:0, f:'Langvarig stress kan bidra til høyt blodtrykk.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Drøft livsstilssykdommer', sp:[
        { q:'Hvorfor kalles disse sykdommene «livsstilssykdommer», selv om arv også betyr noe?', a:['Fordi levevaner påvirker risikoen mye, og mange tilfeller kan forebygges','Fordi bare livsstil betyr noe','Fordi de smitter','Fordi de rammer bare eldre'], r:0, f:'Arv og livsstil virker sammen.' },
        { q:'Hva er den største utfordringen ved sykdommer som ikke gir symptomer tidlig?', a:['Mange oppdager dem for sent, når skadene allerede har skjedd','De er lette å oppdage','De forsvinner av seg selv','Det finnes ingen utfordring'], r:0, f:'Derfor er forebygging og kontroller viktig.' },
        { q:'Hvorfor er livsstilssykdommer også et samfunnsproblem?', a:['De gir sykefravær og store kostnader for helsevesenet og arbeidslivet','De rammer bare enkeltpersoner','De er billige å behandle','De angår ikke samfunnet'], r:0, f:'Folkehelse er viktig for velferdsstaten.' },
        { q:'Hva er den beste begrunnelsen for at samfunnet bør gjøre sunne valg enklere, for eksempel med sykkelveier og skolemat?', a:['Når det sunne valget er det lette valget, endrer flere vanene sine','Fordi folk ikke vil ha valg','Fordi det er billig','Det bør samfunnet ikke'], r:0, f:'Omgivelsene påvirker valgene våre.' }
      ]},
      { type:'reflect', id:'t3-r1', nivaa:3, tittel:'Forklar sammenhengen', q:'Forklar sammenhengen mellom kosthold, fysisk aktivitet og én livsstilssykdom (diabetes type 2, høyt blodtrykk eller høyt kolesterol). Gi råd til en sjåfør som vil redusere risikoen.', punkter:[
        'Hva sykdommen er',
        'Hvordan kosthold påvirker risikoen',
        'Hvordan fysisk aktivitet påvirker risikoen',
        'Minst tre konkrete råd som passer i et transportyrke',
        'Hvorfor tidlig oppdagelse er viktig'
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Fysisk aktivitet og psykisk helse',
    kort: 'Hvorfor bevegelse er bra for både kroppen og hodet, hva som anbefales, og hvordan aktivitet hjelper mot stress.',
    bok: 'Læreboka 5.6 (s. 131–133)',
    mal: ['forklare hvordan fysisk aktivitet påvirker fysisk og psykisk helse','kjenne til anbefalingene for fysisk aktivitet','kjenne igjen tegn på stress og utbrenthet'],
    punkter: [
      'Fysisk aktivitet <b>forebygger</b> livsstilssykdommer: Den bedrer blodsukker, blodtrykk og kolesterol og styrker hjertet og musklene.',
      'Helsedirektoratet anbefaler at <b>ungdom</b> er aktive minst <b>60 minutter hver dag</b>, og at <b>voksne</b> er moderat aktive minst <b>150 minutter i uka</b> (eller hard aktivitet halvparten så lenge). Styrketrening anbefales minst to ganger i uka.',
      'All bevegelse teller: å gå til jobben, bære, sykle eller gå tur i pausen.',
      'Trening er bra for <b>hodet</b>: Den kan bedre humøret, konsentrasjonen og søvnen, og den kan dempe stress og nedstemthet. Kroppen skiller ut stoffer som gir godfølelse, blant annet <b>dopamin</b>.',
      '<b>Stress</b> over lang tid kan gjøre deg sliten, nedstemt og irritabel. <b>Utbrenthet</b> er å være fysisk, følelsesmessig og mentalt utslitt etter lang tid med for store krav.',
      'Er du lenge nedstemt eller sliten, bør du <b>snakke med noen</b> – en venn, kontaktlærer, helsesykepleier eller lege.',
      'I fysiske yrker gir <b>styrke og bevegelighet</b> en kropp som tåler løft, vibrasjoner og mye sitting bedre.'
    ],
    ekstra: KRO('I kroppsøving lager du din egen treningsplan og prøver ut aktiviteter som gir styrke, utholdenhet og bevegelighet.', 't2'),
    ndla: [N.sovnTren, N.aktivitet],
    arbeidsbok: 'Kapittel 5',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'En tur til', tekst:['Det finnes et gammelt råd: Er du i dårlig humør, gå en tur. Er du fortsatt i dårlig humør, gå en tur til.','Du trenger ikke treningssenter eller dyre klær for å begynne.','Det viktigste er å finne noe du liker – og gjøre det ofte.'], sporsmal:['Hvilken aktivitet blir du glad av?','Hva stopper deg fra å bevege deg mer?'], handling:'Gå eller sykle i minst 20 minutter tre dager denne uka. Kjenn etter hvordan du har det etterpå.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: aktivitet og psykisk helse', kort:[
        ['Fysisk aktivitet','All bevegelse som gjør at du bruker mer energi enn i hvile.'],
        ['Trening','Planlagt aktivitet for å bli sterkere eller få bedre kondisjon.'],
        ['Kondisjon','Hvor godt hjertet og lungene tåler langvarig innsats.'],
        ['Styrke','Hvor mye kraft musklene kan gi.'],
        ['Bevegelighet','Hvor langt du kan bevege leddene.'],
        ['Moderat aktivitet','Aktivitet der du blir litt andpusten, for eksempel rask gange.'],
        ['Stress','Kroppens reaksjon på press og krav.'],
        ['Utbrenthet','Å være utslitt fysisk, følelsesmessig og mentalt etter lang tid med for store krav.'],
        ['Dopamin','Signalstoff i hjernen som gir godfølelse og motivasjon.'],
        ['Mestring','Følelsen av å klare noe.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Aktivitet og helse', sp:[
        { q:'Hvor mye fysisk aktivitet anbefales for ungdom?', a:['Minst 60 minutter hver dag','10 minutter i uka','Bare i gymtimene','Ingen anbefaling'], r:0, f:'Helsedirektoratet anbefaler minst 60 minutter daglig for barn og unge.' },
        { q:'Hvor mye moderat aktivitet anbefales for voksne?', a:['Minst 150 minutter i uka','10 minutter i uka','Fem timer hver dag','Ingenting'], r:0, f:'Eller minst 75 minutter med hard aktivitet.' },
        { q:'Hvordan påvirker fysisk aktivitet psykisk helse?', a:['Den kan bedre humøret og dempe stress','Den gjør deg alltid trøtt og trist','Den har ingen effekt','Den gjør deg mer stresset'], r:0, f:'Trening er bra for hodet.' },
        { q:'Hva er utbrenthet?', a:['Å være utslitt fysisk, følelsesmessig og mentalt etter lang tid med for store krav','Å være varm etter trening','En type forbrenning','Å trene for lite'], r:0, f:'Utbrenthet kan ramme alle yrkesgrupper.' },
        { q:'Hva er kondisjon?', a:['Hvor godt hjertet og lungene tåler langvarig innsats','Hvor sterk du er','Hvor smidig du er','Hvor mye du veier'], r:0, f:'Kondisjon trenes med for eksempel løping og sykling.' },
        { q:'Hvem kan du snakke med hvis du er lenge nedstemt?', a:['Helsesykepleier, kontaktlærer, lege eller en du stoler på','Ingen','Bare deg selv','En tilfeldig på nett'], r:0, f:'Det er sterkt å be om hjelp.' }
      ]},
      { type:'match', id:'t4-m1', nivaa:2, tittel:'Hvilken treningsform?', instr:'Koble aktiviteten med hva den mest trener.', par:[
        ['Løping','Kondisjon'],
        ['Knebøy og markløft','Styrke'],
        ['Tøying og yoga','Bevegelighet'],
        ['Balanseøvelser på én fot','Koordinasjon og balanse'],
        ['Rask gange i pausen','Moderat aktivitet i hverdagen']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Aktivitet i yrket', sp:[
        { q:'En lagermedarbeider har ofte vondt i ryggen. Hva kan forebygge dette?', a:['Styrketrening for rygg og mage, og riktig løfteteknikk','Å sitte mer','Å slutte å bevege seg','Å bære tyngre'], r:0, f:'Sterke muskler og god teknikk beskytter ryggen.' },
        { q:'En sjåfør har mange stille timer bak rattet. Hva er et godt tiltak?', a:['Gå en tur og strekke seg i pausene','Spise mer i bilen','Kjøre uten pauser','Sove i bilen hele pausen'], r:0, f:'Bevegelse motvirker stivhet og trøtthet.' },
        { q:'En lærling føler seg stresset før en prøve. Hva kan hjelpe?', a:['En tur ut og nok søvn','Energidrikk hele natta','Ikke sove','Isolere seg'], r:0, f:'Bevegelse og søvn hjelper mot stress.' },
        { q:'Hvilken aktivitet teller som hverdagsaktivitet?', a:['Å sykle til skolen','Å se på TV','Å sitte i bilen','Å spille på mobilen'], r:0, f:'All bevegelse teller.' },
        { q:'Hvorfor er styrketrening ekstra viktig i et fysisk yrke?', a:['Sterke muskler tåler løft og belastninger bedre, så du får færre skader','Fordi det ser bra ut','Fordi sjefen krever det','Det er ikke viktig'], r:0, f:'Styrke gir en kropp som tåler jobben over mange år.' },
        { q:'En kollega har vært sliten og nedstemt i flere uker. Hva kan du gjøre?', a:['Spørre hvordan det går, lytte og oppfordre ham til å snakke med noen som kan hjelpe','Late som ingenting','Si at han må ta seg sammen','Le av ham'], r:0, f:'Å bry seg kan bety mye.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Reflekter over aktivitet', sp:[
        { q:'Hvorfor sier mange at trening kan virke som «medisin» for psykisk helse?', a:['Forskning viser at regelmessig aktivitet kan dempe stress og nedstemthet og bedre søvn og konsentrasjon','Fordi trening erstatter all behandling','Fordi det er reklame','Det er ikke sant'], r:0, f:'Trening kan hjelpe, men erstatter ikke behandling ved alvorlig sykdom.' },
        { q:'Hva er den største utfordringen for mange som vil begynne å trene?', a:['Å holde det ved like over tid','Å finne en aktivitet som finnes','At trening er ulovlig','At det koster mye å gå'], r:0, f:'Derfor er det lurt å velge noe du liker og starte i det små.' },
        { q:'Hvorfor kan skiftarbeid gjøre det vanskeligere å være fysisk aktiv?', a:['Varierende arbeidstider gjør det vanskelig å ha faste vaner og nok søvn','Fordi skiftarbeidere ikke kan trene','Fordi treningssentre er stengt','Det gjør det ikke'], r:0, f:'Planlegging og fleksible aktiviteter hjelper.' },
        { q:'Hva er en god grunn til at en arbeidsgiver bør bry seg om ansattes psykiske helse?', a:['Det påvirker trivsel, sikkerhet, sykefravær og hvor godt folk gjør jobben','Det er ikke arbeidsgivers sak','Fordi det er billig','Det har ingen betydning'], r:0, f:'Arbeidsmiljøloven sier også at arbeidsmiljøet skal være forsvarlig – også psykisk.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:3, tittel:'Aktivitet som passer meg', q:'Lag en realistisk ukeplan for fysisk aktivitet som passer med skole, praksis eller jobb. Forklar hvordan planen kan påvirke både fysisk og psykisk helse.', punkter:[
        'Hvilke aktiviteter du velger, og hvorfor',
        'Når i uka du skal gjøre dem',
        'Hvordan planen dekker kondisjon og styrke',
        'Hvordan aktiviteten kan påvirke humør og stress',
        'Hva du gjør hvis du får en uke med mye jobb'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Søvn, rus og sikkerhet i yrket',
    kort: 'Hvorfor søvn og rusfrihet er avgjørende for sikkerheten når du kjører, løfter og kjører truck.',
    bok: 'NDLA: «Søvn og sikkerhet», «Rus» og «Alkohol og arbeidsliv»',
    mal: ['forklare hvordan søvnmangel påvirker sikkerheten i yrket','forklare hvordan alkohol og andre rusmidler påvirker deg, også dagen derpå','vurdere hva du gjør hvis du eller en kollega ikke er skikket til å kjøre'],
    punkter: [
      'Ungdom trenger vanligvis <b>8–10 timer søvn</b>, voksne <b>7–9 timer</b>. For lite søvn gir dårligere konsentrasjon, langsommere reaksjoner og flere feil.',
      'Å kjøre veldig trøtt kan være like farlig som å kjøre påvirket. <b>Mikrosøvn</b> – noen sekunder søvn uten at du merker det – kan gi alvorlige ulykker.',
      'Skiftarbeid og tidlige morgener krever at du <b>planlegger søvnen</b>: faste rutiner, mørkt soverom og lite skjerm og koffein før leggetid.',
      'I Norge er <b>promillegrensen for å kjøre 0,2</b>. Mange bedrifter har <b>nulltoleranse</b> for alkohol på jobb. Alkoholen kan fortsatt være i blodet <b>dagen derpå</b>.',
      'Andre rusmidler, og noen <b>medisiner</b> (merket med rød varseltrekant), kan også gjøre deg uskikket til å kjøre eller bruke truck og kran.',
      'Rus svekker konsentrasjon og vurderingsevne og gjør deg mer impulsiv. Gjentatt bruk kan gi <b>avhengighet</b>.',
      'Er du ikke skikket til å kjøre, skal du <b>ikke kjøre</b>. Ser du at en kollega er påvirket, skal du si fra til leder. Det handler om liv.',
      'Mange bedrifter har en <b>AKAN-ordning</b> som hjelper ansatte med rusproblemer.'
    ],
    ndla: [N.sovnSikk, N.rus, N.alkohol],
    arbeidsbok: 'Kapittel 5',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Ett sekund for lenge', tekst:['I 80 km/t kjører du over 20 meter på ett sekund.','Lukker du øynene i to sekunder på grunn av trøtthet, har du kjørt nesten 50 meter blindt.','Søvn er ikke latskap. For en sjåfør er søvn en del av jobben.'], sporsmal:['Hvor mange timer sover du vanligvis en skoleuke?','Hva stjeler mest av søvnen din?'], handling:'Legg bort mobilen 30 minutter før du skal sove tre kvelder denne uka.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: søvn og rus', kort:[
        ['Søvnmangel','Når du sover mindre enn kroppen trenger.'],
        ['Mikrosøvn','Noen sekunder søvn som du ikke merker selv.'],
        ['Døgnrytme','Kroppens indre klokke som styrer når du blir trøtt og våken.'],
        ['Promille','Mengden alkohol i blodet.'],
        ['Promillegrense','Lovens grense for alkohol i blodet når du kjører. I Norge 0,2.'],
        ['Nulltoleranse','At ingen mengde rus er godtatt.'],
        ['Rød varseltrekant','Merke på medisiner som kan svekke evnen til å kjøre.'],
        ['Avhengighet','Når man ikke klarer å slutte med et rusmiddel selv om det skader.'],
        ['AKAN','Ordning på arbeidsplassen for å forebygge og hjelpe ved rusproblemer.'],
        ['Skiftarbeid','Arbeid til ulike tider på døgnet.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Søvn og rus', sp:[
        { q:'Hva er promillegrensen for å kjøre bil i Norge?', a:['0,2','0,5','0,8','1,0'], r:0, f:'Grensen er 0,2 promille.' },
        { q:'Hva betyr en rød varseltrekant på en medisinpakke?', a:['At medisinen kan svekke evnen til å kjøre','At medisinen er utgått','At den er gratis','At den er for barn'], r:0, f:'Les pakningsvedlegget og spør legen eller apoteket.' },
        { q:'Hva er mikrosøvn?', a:['Noen sekunder søvn uten at du merker det','En lang lur','Søvn på dagtid','En type drøm'], r:0, f:'Mikrosøvn bak rattet kan gi alvorlige ulykker.' },
        { q:'Omtrent hvor mye søvn trenger ungdom?', a:['8–10 timer','4–5 timer','12–14 timer','2–3 timer'], r:0, f:'Ungdom trenger ofte mer søvn enn voksne.' },
        { q:'Hva er AKAN?', a:['En ordning som hjelper ansatte med rusproblemer','En type truck','Et lastsikringsutstyr','En fagforening'], r:0, f:'AKAN forebygger og hjelper ved rus og avhengighet.' },
        { q:'Hva gjør alkohol med reaksjonsevnen?', a:['Gjør den dårligere','Gjør den bedre','Ingenting','Gjør deg mer oppmerksom'], r:0, f:'Alkohol demper hjernen og svekker reaksjoner og vurderinger.' }
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Søvn og rus på jobben', sp:[
        { q:'Du har vært på fest og drukket mye til kl. 03. Du skal kjøre truck kl. 07. Hva gjør du?', a:['Sier fra til leder at du ikke kan kjøre, fordi du kan ha alkohol i blodet','Kjører forsiktig','Drikker kaffe og kjører','Tar en dusj og kjører'], r:0, f:'Kroppen bryter ned alkohol sakte. Kaffe og dusj hjelper ikke.' },
        { q:'En kollega lukter alkohol og skal kjøre lastebil. Hva gjør du?', a:['Sier fra til leder med en gang','Lar det være','Tar et bilde og legger det ut','Kjører bak ham'], r:0, f:'Det kan redde liv – også hans.' },
        { q:'Du kjenner at du er i ferd med å sovne bak rattet. Hva er riktig?', a:['Stoppe på et trygt sted og ta en kort hvil','Skru opp musikken og kjøre videre','Åpne vinduet og kjøre fortere','Ringe en venn og fortsette'], r:0, f:'Det eneste som virker mot trøtthet, er hvile.' },
        { q:'Legen har gitt deg en medisin med rød varseltrekant. Hva bør du gjøre før du kjører?', a:['Spørre lege eller apotek om du kan kjøre, og si fra til arbeidsgiver','Kjøre som vanlig','Ta dobbel dose','Ikke ta medisinen og ikke si noe'], r:0, f:'Medisiner kan gjøre deg uskikket.' },
        { q:'Hvilket råd gir bedre søvn før en tidlig vakt?', a:['Faste leggetider og lite skjerm og koffein om kvelden','Energidrikk kl. 22','Gaming til kl. 02','Sove med TV på'], r:0, f:'Rutiner og mørke hjelper kroppen å sovne.' },
        { q:'Hvorfor har mange transportbedrifter nulltoleranse for alkohol på jobb?', a:['Fordi selv små mengder kan svekke sikkerheten når du kjører eller løfter','Fordi alkohol er dyrt','Fordi sjefen ikke liker alkohol','Det har de ikke'], r:0, f:'Sikkerheten er viktigere enn alt annet.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder ansvaret', sp:[
        { q:'Hvorfor er det vanskelig å vurdere selv om man er trøtt eller påvirket?', a:['Fordi både trøtthet og rus svekker evnen til å vurdere egen tilstand','Fordi man alltid kjenner det godt','Fordi man er ekspert','Det er ikke vanskelig'], r:0, f:'Derfor må du være føre var.' },
        { q:'En kollega ber deg holde tett om at han ofte kommer bakfull på jobb. Hva er den beste vurderingen?', a:['Å holde tett kan sette liv i fare, og han kan trenge hjelp – si fra til leder eller bruk AKAN','Lojalitet mot kollegaen er viktigst','Det er hans sak','Du bør drikke med ham'], r:0, f:'Å si fra er å bry seg – både om ham og andre.' },
        { q:'Hvorfor er søvnmangel ekstra farlig for en truckfører på et travelt lager?', a:['Mange folk og kjøretøy i bevegelse krever rask reaksjon og god oppmerksomhet','Fordi trucken går fortere','Det er ikke farlig','Fordi lagre er mørke'], r:0, f:'Små feil kan få store følger.' },
        { q:'Hva er den beste begrunnelsen for at bedrifter tilbyr AKAN i stedet for bare å si opp folk med rusproblemer?', a:['Mange kan få hjelp og bli friske, og bedriften beholder dyktige folk','Fordi det er billigere å ignorere','Fordi loven forbyr oppsigelse','Det er ingen grunn'], r:0, f:'Hjelp og oppfølging gir ofte bedre resultat for alle.' }
      ]},
      { type:'case', id:'t5-case', nivaa:3, tittel:'Case: Fredagskvelden', intro:'Jonas (19) er lærling i Ryfylke Nærfrakt. Lørdag morgen kl. 06 skal han kjøre varebil med leveranser. Fredag kveld er det bursdagsfest hos en venn.', steg:[
        { q:'Hva er det smarteste Jonas kan gjøre fredag kveld?', valg:[
          { t:'Holde seg unna alkohol og legge seg i god tid', ok:true, f:'Riktig. Da er han uthvilt og edru.' },
          { t:'Drikke litt og stoppe kl. 02', ok:false, f:'Alkoholen kan fortsatt være i blodet kl. 06, og han får for lite søvn.' },
          { t:'Drikke og håpe det går bra', ok:false, f:'Det er en stor risiko for ham og andre.' }
        ]},
        { q:'Jonas har likevel drukket en del. Hva gjør han lørdag morgen?', valg:[
          { t:'Ringer leder og sier at han ikke kan kjøre', ok:true, f:'Riktig. Det er det eneste ansvarlige.' },
          { t:'Kjører forsiktig og sakte', ok:false, f:'Forsiktig kjøring hjelper ikke når reaksjonsevnen er svekket.' },
          { t:'Drikker mye kaffe først', ok:false, f:'Kaffe fjerner ikke alkoholen fra blodet.' }
        ]},
        { q:'Hvordan bør lederen reagere?', valg:[
          { t:'Takke for at han sa fra, finne en løsning for dagen og ta en prat om rutiner etterpå', ok:true, f:'Riktig. Å si fra skal ikke straffes – det er riktig valg.' },
          { t:'Be ham kjøre likevel', ok:false, f:'Det er ulovlig og farlig.' },
          { t:'Si ham opp på stedet', ok:false, f:'Han tok et ansvarlig valg ved å si fra.' }
        ]},
        { q:'Hva kan Jonas lære av dette?', valg:[
          { t:'Å planlegge kvelden før en tidlig vakt, slik at han er uthvilt og edru', ok:true, f:'Riktig. Planlegging er en del av å være profesjonell.' },
          { t:'At det går fint å kjøre etter fest', ok:false, f:'Det er feil og farlig.' },
          { t:'At han aldri skal fortelle noe til lederen', ok:false, f:'Åpenhet er riktig.' }
        ]}
      ]}
    ]
  }
  ]
});
})();
