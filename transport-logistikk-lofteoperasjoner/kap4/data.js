/* =====================================================================
   KAPITTELDATA – Kap 4 Emballering, merking og klargjøring av gods
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Transport, logistikk og løfteoperasjoner (Vg2),
   NDLA-emnet «Emballering og klargjøring» (lenket til, ikke kopiert), GS1 Norway og Mattilsynet.
   Ingenting er kopiert fra bøkene. Etikett-tegningen bruker oppdiktede numre.
   Presiseringer i forhold til læreboka:
   - Europallen tåler 1500 kg når lasten er jevnt fordelt (1000 kg når den ikke er det). Den nederste
     pallen i en stabel kan bære rundt 4000 kg på jevnt, fast underlag (EPAL).
   - Prefikset i et GTIN-nummer (for eksempel 70) viser hvilket lands GS1-kontor som har tildelt nummeret –
     ikke nødvendigvis hvor varen er laget.
   - Allergener skal være framhevet i ingredienslista (matinformasjonsforskriften).
   ===================================================================== */
(function(){
const NDLA_R = 'https://ndla.no/r/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/';
const NDLA_E = 'https://ndla.no/e/transport-logistikk-og-lofteoperasjonar-tp-tol-vg2---ressurssamling/emballering-og-klargjoring/0fce8b2cfc';
const N = {
  handtering:['Håndtering av varer under lagring og transport', NDLA_R + 'handtering-av-varer-under-lagring-og-transport/e42658f972', 'Fagstoff'],
  transMod:  ['Transportmoduler', NDLA_R + 'transportmoduler/b98be3a175', 'Fagstoff'],
  embMod:    ['Emballasjemoduler', NDLA_R + 'emballasjemoduler/6fba036a7c', 'Fagstoff'],
  skade:     ['Forebygging av transportskade', NDLA_R + 'forebygging-av-transportskade/9d111dea5e', 'Fagstoff'],
  stot:      ['Støtdempende emballasje', NDLA_R + 'stotdempende-emballasje/f68bc01e42', 'Fagstoff'],
  vann:      ['Vanntett emballasje', NDLA_R + 'vanntett-emballasje/571d80a858', 'Fagstoff'],
  lys:       ['Lysbeskyttende emballasje', NDLA_R + 'lysbeskyttende-emballasje/617e572e65', 'Fagstoff'],
  esd:       ['Emballasje som beskytter mot statisk elektrisitet', NDLA_R + 'emballasje-som-beskytter-mot-statisk-elektrisitet/936d63724a', 'Fagstoff'],
  ombruk:    ['Ombruksemballasje', NDLA_R + 'ombruksemballasje/96fac597b2', 'Fagstoff'],
  lastbarer: ['Lastbærere', NDLA_R + 'lastbarer/90b87438a7', 'Fagstoff'],
  merking:   ['Merking av varer og gods', NDLA_R + 'merking-av-varer-og-gods/e5e1a8cb61', 'Fagstoff'],
  vared:     ['Varedeklarasjon', NDLA_R + 'varedeklarasjon/3c1cd1d973', 'Fagstoff'],
  opprinn:   ['Opprinnelsesmerking', NDLA_R + 'opprinnelsesmerking/23a6f4e32a', 'Fagstoff'],
  bruksanv:  ['Bruksanvisning, advarselsmerking, sikkerhetssetninger', NDLA_R + 'bruksanvisning-advarselsmerking-sikkerhetssetninger/fe6f59be75', 'Fagstoff'],
  sortering: ['Merking for sortering av gods', NDLA_R + 'merking-for-sortering-av-gods/06b7485d07', 'Fagstoff'],
  sporing:   ['Merking for sporing av sendinger under transport', NDLA_R + 'merking-for-sporing-av-sendinger-under-transport/c98cf2d6bf', 'Fagstoff'],
  merkVarer: ['Merking av varer', NDLA_R + 'merking-av-varer/ad6218f7eb', 'Fagstoff'],
  merkGods:  ['Merking av gods for riktig håndtering under transport', NDLA_R + 'merking-av-gods-for-riktig-handtering-under-transport/30a9cce066', 'Fagstoff'],
  kilde:     ['Merking for kildesortering av emballasjeavfall', NDLA_R + 'merking-for-kildesortering-av-emballasjeavfall/783dd57e11', 'Fagstoff'],
  salg:      ['Klargjøring av emballasje for salg', NDLA_R + 'klargjoring-av-emballasje-for-salg/3c0b452060', 'Fagstoff'],
  embTest:   ['Emballering og klargjøring', NDLA_R + 'emballering-og-klargjoring/05e70b9d62', 'Oppgave'],
  gs1:       ['GS1 Norway: Strekkoder og standarder', 'https://www.gs1.no/', 'Kilde']
};

/* ---------- Koblinger til andre sider ---------- */
const KAP6 = `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med kapittel 6.</b> Hvordan du filmer en pall, bruker kantbeskyttere og blokkerer gods i lasterommet, lærer du i <a href="/transport-logistikk-lofteoperasjoner/kap6/#/t5">kapittel 6 → Stabile paller og skadefritt gods →</a></div>`;
const GRONN = `<div class="panel" style="border-left:5px solid #1d6fb8"><b>Dette henger sammen med Bransjelære.</b> Ombruk og mindre emballasje er en viktig del av grønn logistikk. <a href="/bransjelaere/kap3/">Gå til Bransjelære kapittel 3 Grønn logistikk →</a></div>`;

/* ---------- Forklaringstegninger – egne SVG-er ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8' };
const kartong = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${F.gulL}" stroke="${F.gul}" stroke-width="2"/>`;
const FIGUR = {
  t2: { tekst: 'Europallen er 80 × 120 cm. Kartonger med mål som går opp i pallens mål, fyller pallen helt. Her: fire kartonger på 60 × 40 cm i hvert lag. En kartong på 30 × 22 cm passer dårlig, fordi 22 ikke går opp i 80 eller 120.',
    svg: `<svg viewBox="0 0 600 260" ${S} role="img" aria-label="Europall sett ovenfra, 80 ganger 120 centimeter, fylt med fire kartonger på 60 ganger 40 centimeter"><rect width="600" height="260" fill="#fff"/>
      <rect x="40" y="40" width="300" height="200" fill="${F.blaL}" stroke="${F.bla}" stroke-width="3"/>
      ${kartong(40, 40, 150, 100)}${kartong(190, 40, 150, 100)}${kartong(40, 140, 150, 100)}${kartong(190, 140, 150, 100)}
      <text x="115" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">60 × 40</text>
      <text x="265" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">60 × 40</text>
      <text x="115" y="195" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">60 × 40</text>
      <text x="265" y="195" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">60 × 40</text>
      <text x="190" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="${F.bla}">120 cm</text>
      <text x="358" y="145" font-size="13" font-weight="700" fill="${F.bla}">80 cm</text>
      <text x="470" y="70" text-anchor="middle" font-size="14" font-weight="800" fill="${F.gronn}">Går opp:</text>
      <text x="470" y="92" text-anchor="middle" font-size="13" fill="${F.ink}">120 : 60 = 2</text>
      <text x="470" y="112" text-anchor="middle" font-size="13" fill="${F.ink}">80 : 40 = 2</text>
      <text x="470" y="160" text-anchor="middle" font-size="14" font-weight="800" fill="#c0392b">Går ikke opp:</text>
      <text x="470" y="182" text-anchor="middle" font-size="13" fill="${F.ink}">80 : 22 = 3,6</text>
      <text x="470" y="202" text-anchor="middle" font-size="13" fill="${F.ink}">120 : 22 = 5,5</text></svg>` },
  t6: { tekst: 'En transportetikett (eksempel med oppdiktede numre): avsender, mottaker og SSCC – kolliets unike nummer – både som tall og strekkode. Strekkoden leses på hvert lesepunkt, så sendingen kan spores.',
    svg: `<svg viewBox="0 0 600 270" ${S} role="img" aria-label="Eksempel på transportetikett med avsender, mottaker, SSCC-nummer og strekkode"><rect width="600" height="270" fill="#fff"/>
      <rect x="40" y="20" width="330" height="230" rx="6" fill="#fff" stroke="${F.ink}" stroke-width="2"/>
      <text x="56" y="46" font-size="11" fill="${F.gra}">FRA</text><text x="56" y="64" font-size="13" font-weight="700" fill="${F.ink}">Ryfylke Nærfrakt AS, Forus</text>
      <line x1="40" y1="76" x2="370" y2="76" stroke="${F.ink}"/>
      <text x="56" y="98" font-size="11" fill="${F.gra}">TIL</text><text x="56" y="116" font-size="13" font-weight="700" fill="${F.ink}">Sauda Byggevare, 4200 Sauda</text>
      <line x1="40" y1="128" x2="370" y2="128" stroke="${F.ink}"/>
      <text x="56" y="150" font-size="11" fill="${F.gra}">SSCC</text><text x="56" y="168" font-size="13" font-weight="700" fill="${F.ink}" font-family="monospace">(00) 3 7012345 000000123 4</text>
      <g fill="${F.ink}">${Array.from({length:46},(_, i)=>`<rect x="${58 + i * 6.4}" y="180" width="${[2,1,3,1,2,1,1,3][i % 8]}" height="52"/>`).join('')}</g>
      <text x="400" y="62" font-size="13" fill="${F.ink}">← Hvem sender</text>
      <text x="400" y="114" font-size="13" fill="${F.ink}">← Hvem skal ha det</text>
      <text x="400" y="160" font-size="13" fill="${F.ink}">← Kolliets unike</text><text x="416" y="178" font-size="13" fill="${F.ink}">nummer (18 siffer)</text>
      <text x="400" y="214" font-size="13" fill="${F.ink}">← Strekkoden som</text><text x="416" y="232" font-size="13" fill="${F.ink}">skannes underveis</text></svg>` }
};

TLL.registrer({
  id: 'kap4',
  fag: 'Transport, logistikk og løfteoperasjoner',
  nr: 4,
  tittel: 'Emballering, merking og klargjøring av gods',
  kortTittel: 'Emballering og merking',
  oppsett: 'fokus',
  ingress: 'Hvorfor varer emballeres, hvordan kartonger og paller passer sammen, hvordan emballasjen beskytter mot støt, fukt, lys og statisk elektrisitet – og hva all merkingen betyr: fra varedeklarasjon og strekkode til transportsymboler, SSCC og kildesortering.',
  kompetansemal: { kode: 'TOL02-01 · KV427', tekst: 'utføre emballering, merking og klargjøring av gods for forsendelse på en forsvarlig måte i henhold til godsets egenart og gjeldende bestemmelser' },
  visKapittelkilder: true,
  filmLenker: [],
  /* Faste poster: lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». */
  fastePoster: { spill: '/spill/kjapt/?k=kap4',},
  exitTicket: [
    'Nevn tre ting emballasjen skal beskytte godset mot.',
    'Hva er forskjellen på F-pak, D-pak og T-pak?',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    presentasjon: '',
    laerebok: 'Læreboka, kapittel 4 (s. 97–115)',
    arbeidsbok: 'Arbeidsboka, kapittel 4',
    ndlaEmne: NDLA_E,
    ndlaEmneNavn: 'Emnet «Emballering og klargjøring» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Hvorfor emballerer vi?',
    kort: 'Hva emballasjen skal gjøre, hvilke materialer som brukes, og hvorfor emballasjen kalles «den stille selgeren».',
    bok: 'Læreboka 4.1–4.2 (s. 98–99)',
    mal: ['forklare minst fem formål med emballasje','skille mellom emballert gods og bulk','vurdere emballasje ut fra både beskyttelse og miljø'],
    punkter: [
      'Nesten alt vi kjøper, er emballert. Varer som transporteres løst, som korn, sand og væsker, kalles <b>bulk</b>.',
      'Emballasjen skal gjøre varen <b>lett å håndtere</b>, <b>stabil</b> og <b>plassbesparende</b> i lasterommet.',
      'Den skal <b>beskytte</b> mot støt, fukt, lys, temperatur og statisk elektrisitet.',
      'Den skal gi <b>informasjon</b>: hva varen er, hvordan den skal håndteres, og hvor den skal.',
      'Den gjør det mulig å <b>spore</b> varen under transport.',
      'Butikkene kaller emballasjen <b>«den stille selgeren»</b>. Skadet emballasje kan gjøre en hel vare usalgbar.',
      'Materialene er glass, plast, papp og kartong, tre og metall. Mindre og riktig emballasje er bra for både <b>økonomi og miljø</b>.'
    ],
    ndla: [N.handtering, N.skade, N.embTest],
    arbeidsbok: 'Flervalgsoppgavene i kapittel 4',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Kunden ser esken først', tekst:['Det første kunden ser av varen, er ofte esken du har håndtert.','En bulket eske sier: «Her bryr ingen seg.»','Hver gang du løfter en kartong, bærer du også bedriftens rykte.'], sporsmal:['Hvordan reagerer du når en vare du har bestilt, kommer i en skadet eske?','Hva sier det om den som håndterte den?'], handling:'Finn tre ulike emballasjer hjemme. Hva er formålet med hver av dem?' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: emballasje', kort:[
        ['Emballasje','Det som omgir og beskytter en vare.'],
        ['Bulk','Gods som transporteres løst, uten emballasje.'],
        ['Den stille selgeren','At emballasjen hjelper til å selge varen i butikken.'],
        ['Fyllingsgrad','Hvor godt lasterommet er utnyttet.'],
        ['Sporing','Å kunne følge en sending underveis.'],
        ['Bølgepapp','Papp med bølgete lag inni, sterk og lett.'],
        ['Emballasjeavfall','Emballasje som blir avfall etter bruk.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Formål', sp:[
        { q:'Hva er bulk?', a:['Gods som transporteres løst, for eksempel korn eller sand','Gods på pall','Små pakker','Emballasje av plast'], r:0, f:'Bulk er uemballert.' },
        { q:'Hvorfor kalles emballasjen «den stille selgeren»?', a:['Den hjelper til å selge varen i butikken','Den lager ingen lyd','Den er billig','Den er hemmelig'], r:0, f:'Utseendet påvirker kunden.' },
        { q:'Hvilket av disse er et formål med emballasje?', a:['Beskytte varen mot støt','Gjøre varen tyngre','Gjøre varen dyrere','Skjule hva varen er'], r:0, f:'Beskyttelse er et hovedformål.' },
        { q:'Hva betyr god fyllingsgrad?', a:['At lasterommet utnyttes godt','At emballasjen er full av luft','At bilen er full av drivstoff','At kunden er fornøyd'], r:0, f:'Mindre luft = mindre kjøring.' },
        { q:'Hvilket materiale er mest vanlig i transportemballasje?', a:['Bølgepapp','Glass','Gull','Stein'], r:0, f:'Lett, sterkt og gjenvinnbart.' },
        { q:'Hvorfor er strekkoder på emballasjen nyttige?', a:['De gjør at varen kan skannes og spores','De er pynt','De gjør esken sterkere','De viser fargen'], r:0, f:'Informasjon og sporing.' }
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Formål i praksis', instr:'Koble emballasjen med hovedformålet.', par:[
        ['Isoporkasse med fersk fisk','Holde kulde og tåle vann'],
        ['Bobleplast rundt et glass','Dempe støt'],
        ['Antistatisk pose rundt en mobil','Beskytte mot statisk elektrisitet'],
        ['Mørk flaske for øl','Beskytte mot lys'],
        ['Fargerik eske med logo','Selge varen i butikken']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Velg emballasje', sp:[
        { q:'En kunde sender 200 kg løs sand. Hva slags gods er det?', a:['Bulk','Stykkgods','Pallegods','Farlig gods'], r:0, f:'Løs masse uten emballasje.' },
        { q:'En nettbutikk pakker en liten mobil i en stor eske full av luft. Hva er problemet?', a:['Dårlig fyllingsgrad gir mer transport og mer avfall','Ingen problemer','Esken blir for tung','Mobilen blir for kald'], r:0, f:'Riktig størrelse sparer plass og miljø.' },
        { q:'Esken til en dyr lampe er bulket, men lampen er hel. Hvorfor kan butikken likevel klage?', a:['Varen blir vanskeligere å selge når emballasjen er skadet','De kan ikke klage','Fordi lampen er ødelagt','Fordi den er for lett'], r:0, f:'Emballasjen er en del av produktet i butikken.' },
        { q:'Hvilken emballasje passer best for egg?', a:['Formstøpt kartong med hver sin plass','En løs plastpose','En metallboks uten innhold','Ingen'], r:0, f:'Den holder eggene på plass og demper støt.' },
        { q:'Du skal sende fersk fisk. Hva er viktigst ved emballasjen?', a:['At den isolerer, er vanntett og tåler stabling','At den er pen','At den er tynn','At den er gjennomsiktig'], r:0, f:'Fisk krever kulde, og isen smelter.' },
        { q:'Hvordan kan emballasjen gjøre lastingen raskere?', a:['Ved at mange små enheter kan løftes som én','Ved å være tung','Ved å være rund','Den kan ikke det'], r:0, f:'Moduler og enhetslaster sparer løft.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder emballasjen', sp:[
        { q:'Hvordan kan for lite emballasje bli dårlig for miljøet?', a:['Skadede varer må kastes og produseres på nytt, og det gir mye større utslipp','Det kan det ikke','Fordi det blir mindre avfall','Fordi det er billigere'], r:0, f:'Den mest miljøvennlige emballasjen er den som hindrer svinn uten å være overdreven.' },
        { q:'Hvorfor er det lønnsomt å utnytte lasterommet godt?', a:['Kunden betaler for hele lasterommet, og færre turer gir lavere kostnad og utslipp','Det er ikke lønnsomt','Fordi lasten blir lettere','Fordi bilen går fortere'], r:0, f:'Luft er dyr frakt.' },
        { q:'Hva er den viktigste avveiningen når du velger emballasje?', a:['Nok beskyttelse og informasjon, med minst mulig materiale og plass','Så billig som mulig uansett','Så mye som mulig','Så pen som mulig'], r:0, f:'Balansen mellom beskyttelse, kostnad og miljø.' },
        { q:'Hvorfor har bulktransport egne krav til utstyr?', a:['Godset ligger løst, så kjøretøyet selv må holde på det, for eksempel tank eller tipp','Det har ikke egne krav','Fordi bulk alltid er farlig','Fordi bulk er lett'], r:0, f:'Kjøretøyet blir emballasjen.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Emballasje-detektiv', q:'Velg en vare du har kjøpt på nett eller i butikk. Undersøk emballasjen.', punkter:[
        'Hvilke materialer er brukt?',
        'Hva skal emballasjen beskytte mot?',
        'Hvilken informasjon står på den?',
        'Er det for mye eller for lite emballasje?',
        'Hvordan skal den kildesorteres?'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Emballasjenivåer og moduler',
    figur: FIGUR.t2,
    kort: 'F-pak, D-pak og T-pak, europallen og modulmål – og hvorfor kartonger skal gå opp i pallens mål.',
    bok: 'Læreboka 4.3–4.5 (s. 99–102)',
    mal: ['forklare forskjellen på F-pak, D-pak og T-pak','vurdere om en kartong har riktige modulmål for europallen','forklare hvorfor samlastgods ofte stues i konteinere'],
    punkter: [
      'Dagligvarebransjen bruker tre nivåer: <b>F-pak</b> (forbrukerpakning, det du kjøper), <b>D-pak</b> (detaljistpakning, kartongen) og <b>T-pak</b> (transportenhet, pallen).',
      'Nivåene er laget som <b>moduler</b> som passer inn i hverandre. Da kan mange F-pak flyttes i én D-pak, og mange D-pak i én T-pak.',
      '<b>Europallen</b> er <b>80 × 120 cm</b>. Den tåler 1500 kg når lasten er jevnt fordelt. Den nederste pallen i en stabel kan bære rundt 4000 kg på jevnt, fast underlag.',
      'En D-pak har riktige mål når målene <b>går opp i 80 og 120 cm</b>, for eksempel 60 × 40 eller 40 × 30. Se tegningen.',
      'En D-pak bør <b>ikke veie mer enn 15 kg</b>, fordi den skal kunne løftes for hånd.',
      'Største tillatte bredde på kjøretøy er <b>2,55 m</b>, og <b>2,60 m</b> for kjøretøy med isolerte vegger (termo). Det bestemmer hvordan pallene kan stå i bilen.',
      '<b>Samlastgods</b> har ulike størrelser og former. Derfor <b>stues</b> det ofte løst i konteinere i stedet for på pall, for å utnytte plassen.'
    ],
    ndla: [N.handtering, N.transMod, N.embMod],
    arbeidsbok: 'Oppgavene om moduler og europall i kapittel 4',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Små tall, store tall', tekst:['To centimeter for mye på en kartong høres ikke ut som noe.','Men på et år kan det bli tusenvis av paller med luft – og hundrevis av ekstra turer med lastebil.','I logistikk betyr de små detaljene mye.'], sporsmal:['Hvor ellers kan små forskjeller gi store følger?','Hvordan kan du bli flinkere til å se detaljene?'], handling:'Mål en kartong og regn ut om den går opp i målene til en europall.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: nivåer og moduler', kort:[
        ['F-pak','Forbrukerpakning – det kunden kjøper.'],
        ['D-pak','Detaljistpakning – kartongen butikken får.'],
        ['T-pak','Transportenhet – pallen med kartonger.'],
        ['Modul','Standardmål som passer sammen med andre mål.'],
        ['Europall','Standardpall på 80 × 120 cm.'],
        ['Stue','Å plassere løse kolli tett i et lasterom.'],
        ['Forband','Ett lag med kartonger på pallen.'],
        ['Termobil','Kjøretøy med isolerte vegger og temperaturstyring.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Nivåer og moduler', sp:[
        { q:'Hva er en F-pak?', a:['Forbrukerpakningen kunden kjøper','En hel pall','En konteiner','En lastebil'], r:0, f:'F = forbruker.' },
        { q:'Hva er en D-pak?', a:['Kartongen butikken får','Det kunden kjøper','En pall','En sending'], r:0, f:'D = detaljist.' },
        { q:'Hvilke mål har en europall?', a:['80 × 120 cm','100 × 120 cm','60 × 40 cm','120 × 120 cm'], r:0, f:'Standardmålet i Europa.' },
        { q:'Hvor mye bør en D-pak høyst veie?', a:['15 kg','5 kg','35 kg','50 kg'], r:0, f:'Den skal kunne løftes for hånd.' },
        { q:'Hva er en T-pak?', a:['En transportenhet, vanligvis en pall','En tralle','En truck','Ett kolli'], r:0, f:'T = transport.' },
        { q:'Hva betyr det at målene «går opp» i pallen?', a:['Kartongene fyller pallen helt uten luft og uten å stikke utenfor','At kartongene er høye','At de er tunge','At de er runde'], r:0, f:'For eksempel 4 × 60 × 40.' }
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Regn på moduler', sp:[
        { q:'Går en kartong på 40 × 30 cm opp i en europall?', a:['Ja, 120 : 40 = 3 og 80 : 40 = 2, eller 120 : 30 = 4 og 80 : 40 = 2','Nei','Bare hvis den er tung','Bare på høykant'], r:0, f:'Begge målene går opp.' },
        { q:'Hvor mange kartonger på 60 × 40 cm får plass i ett lag på en europall?', a:['4','2','6','8'], r:0, f:'(120 : 60) × (80 : 40) = 2 × 2 = 4.' },
        { q:'En fabrikk vil lage en kartong på 30 × 22 cm. Hva bør du foreslå?', a:['Å endre 22 cm til 20 cm, så målene går opp i pallen','At den er perfekt','Å gjøre den rund','Å gjøre den 25 cm'], r:0, f:'80 : 20 = 4 og 120 : 30 = 4.' },
        { q:'Fire paller på 1000 kg skal stables. Hva tåler den nederste europallen omtrent?', a:['Rundt 4000 kg på jevnt, fast underlag','Bare 500 kg','10 000 kg','Ingenting'], r:0, f:'Tre paller oppå = 3000 kg, innenfor grensen.' },
        { q:'Hvorfor stuer samlastterminaler ofte godset løst i konteinere?', a:['Kolliene har ulike former og størrelser, og stuing utnytter plassen bedre','Fordi de ikke har paller','Fordi det er raskere å laste','Fordi det er lov'], r:0, f:'Paller med blandet gods gir mye luft.' },
        { q:'En termobil kan være 2,60 m bred, en vanlig bil 2,55 m. Hvorfor?', a:['De isolerte veggene er tykke, så bilen får være litt bredere for å få plass til paller innvendig','Fordi termobiler er tyngre','Fordi de kjører saktere','Det er ingen grunn'], r:0, f:'Innvendig bredde er det som teller for pallene.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder modulene', sp:[
        { q:'Hvorfor er det lønnsomt at hele bransjen bruker de samme modulmålene?', a:['Paller, reoler, biler og kartonger passer sammen overalt, og det sparer tid og plass','Fordi det er pent','Det er ikke lønnsomt','For å gjøre det vanskelig for nye bedrifter'], r:0, f:'Standarder gjør hele kjeden effektiv.' },
        { q:'To oljefat på 50 cm diameter står på en europall. Hva er problemet?', a:['Runde kolli gir mye luft i lasterommet og dårlig fyllingsgrad','De er for lette','De ruller aldri','Det er ingen problemer'], r:0, f:'Kunden betaler for hele lasterommet.' },
        { q:'Hvorfor kan sjøkonteinere kreve andre paller enn europallen?', a:['De har andre innvendige mål, så europaller utnytter ikke plassen like godt','Fordi sjø er vått','Fordi europaller er forbudt på skip','Det kan de ikke'], r:0, f:'Standarden må passe lastrommet.' },
        { q:'Hva kan skje hvis en D-pak veier 25 kg?', a:['Flere løft blir tunge, og risikoen for belastningsskader øker hos dem som plukker','Ingenting','Den blir lettere å selge','Den passer bedre på pallen'], r:0, f:'Vektgrensen beskytter arbeiderne.' }
      ]},
      { type:'reflect', id:'t2-r1', nivaa:2, tittel:'Bygg en pall på papiret', q:'Tegn en europall sett ovenfra (80 × 120 cm). Velg et kartongmål og tegn hvordan du vil plassere kartongene i ett lag.', punkter:[
        'Hvilket kartongmål valgte du?',
        'Går målene opp i 80 og 120?',
        'Hvor mange kartonger får plass i ett lag?',
        'Blir det luft eller overheng?',
        'Hvordan ville du bygget neste lag (forband)?'
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Beskytt godset',
    kort: 'Stablestyrke, støtdemping, vanntett emballasje, beskyttelse mot lys og mot statisk elektrisitet.',
    bok: 'Læreboka 4.6–4.10 (s. 103–107)',
    mal: ['regne ut hvor mye vekt det nederste kolliet må tåle','velge emballasje som beskytter mot støt, fukt, lys og statisk elektrisitet','forklare hva en støtindikator og ESD-merking forteller'],
    punkter: [
      '<b>Stablestyrke:</b> Det nederste kolliet må tåle vekten av alt som står oppå. Varer i metall tåler mye. Svak emballasje trenger ekstra beskyttelse.',
      '<b>Støt:</b> Glass, egg, frukt og elektronikk pakkes med støtdempende materiale: bobleplast, formstøpt isopor, bølgepapp eller formstøpt kartong. En <b>støtindikator</b> viser om kolliet har fått et kraftig støt.',
      '<b>Vann og fukt:</b> Fersk fisk med is pakkes i vanntette isoporkasser. Bølgepapp på kjølelager må være plastbelagt, ellers blir den myk. Lang sjøtransport i fuktig klima kan gi mugg.',
      '<b>Lys:</b> Poteter blir grønne og danner giftstoffet <b>solanin</b> i lys. Øl tåler ikke UV-lys. Plastrør av PE blir sprø i sola.',
      '<b>Statisk elektrisitet (ESD):</b> Elektronikk kan bli ødelagt av gnister fra kroppen din. Bruk <b>antistatisk emballasje</b>, og lad deg ut på et jordet metallpunkt før du tar på slike produkter.',
      'Tankbiler med brennbar væske skal <b>jordes</b> før tapping, fordi en gnist kan gi brann.'
    ],
    ekstra: KAP6,
    ndla: [N.skade, N.stot, N.vann, N.lys, N.esd],
    arbeidsbok: 'Oppgavene om beskyttelse og stablestyrke i kapittel 4',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Den nederste kartongen', tekst:['Den nederste kartongen på pallen bærer alle de andre. Ingen ser den, men alt hviler på den.','På et lag er det ofte noen som bærer mer enn andre.','Legg merke til dem – og ta din del av vekten.'], sporsmal:['Hvem bærer mye på laget ditt eller i klassen?','Hvordan kan du avlaste dem?'], handling:'Se på en pall: Hvilke kartonger bærer mest, og ser de ut til å tåle det?' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: beskyttelse', kort:[
        ['Stablestyrke','Hvor mye vekt emballasjen tåler oppå seg.'],
        ['Støtindikator','Merke som endrer seg hvis kolliet får et kraftig støt.'],
        ['Isopor','Lett skumplast som isolerer og demper støt.'],
        ['Plastbelagt bølgepapp','Papp som tåler fukt bedre.'],
        ['Solanin','Giftstoff som dannes i poteter som får lys.'],
        ['UV-stråling','Usynlig stråling fra sola som kan skade varer.'],
        ['ESD','Elektrostatisk utladning – gnist som kan ødelegge elektronikk.'],
        ['Jording','Å lede bort elektrisk ladning til bakken.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Beskyttelse', sp:[
        { q:'Hva skjer med poteter som får lys?', a:['De blir grønne og danner giftstoffet solanin','De blir søtere','Ingenting','De fryser'], r:0, f:'Poteter skal lagres mørkt.' },
        { q:'Hva er en støtindikator?', a:['Et merke som viser om kolliet har fått et kraftig støt','En type tape','En vekt','En termometer'], r:0, f:'Den sladrer om røff behandling.' },
        { q:'Hva brukes antistatisk emballasje til?', a:['Å beskytte elektronikk mot statisk elektrisitet','Å holde maten varm','Å gjøre esken sterkere','Å beskytte mot regn'], r:0, f:'ESD kan ødelegge komponenter.' },
        { q:'Hvorfor brukes isoporkasser til fersk fisk?', a:['De isolerer og er vanntette','De er tunge','De er gjennomsiktige','De er billigst'], r:0, f:'Isen smelter, og vannet må holdes inne.' },
        { q:'Hvilket materiale demper støt?', a:['Bobleplast','Strekkfilm','Papirlapper med tekst','Ståltråd'], r:0, f:'Også isopor og formstøpt kartong.' },
        { q:'Hvorfor skal en tankbil med bensin jordes før tapping?', a:['For å hindre gnister som kan gi brann','For å gjøre bensinen kaldere','For å tappe fortere','Det trengs ikke'], r:0, f:'Statisk elektrisitet kan gi gnist.' }
      ]},
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Regn og vurder', sp:[
        { q:'Fem kartonger på 10 kg står i en stabel. Hvor mye vekt bærer den nederste?', a:['40 kg','50 kg','10 kg','5 kg'], r:0, f:'Den bærer de fire som står oppå: 4 × 10 = 40 kg.' },
        { q:'Seks kartonger på 8 kg står i en stabel. Hvor mye bærer den nederste?', a:['40 kg','48 kg','8 kg','56 kg'], r:0, f:'5 × 8 = 40 kg.' },
        { q:'En pall med 60 kartonger på 5 kg skal få en like tung pall oppå (inkludert pallen på 25 kg). Hvor mye vekt kommer oppå den nederste pallens kartonger?', a:['325 kg','300 kg','25 kg','600 kg'], r:0, f:'60 × 5 + 25 = 325 kg.' },
        { q:'Støtindikatoren på en TV-kartong har skiftet farge. Hva gjør du?', a:['Noterer det på fraktbrevet og sier fra før mottaker kvitterer','Fjerner indikatoren','Leverer uten å si noe','Kaster TV-en'], r:0, f:'Det er tegn på at varen kan være skadet.' },
        { q:'Du skal lagre kartonger på et kjølelager i flere uker. Hva sjekker du?', a:['At kartongene er plastbelagt eller tåler fukt','At de er pene','At de er store','Ingenting'], r:0, f:'Vanlig papp blir myk i fukt.' },
        { q:'Du skal plukke kretskort i et elektronikklager. Hva gjør du først?', a:['Lader deg ut på et jordet punkt eller bruker jordingsarmbånd','Tar av deg skoene','Tar på hansker av ull','Ingenting'], r:0, f:'Det hindrer ESD-skader.' }
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder beskyttelsen', sp:[
        { q:'Hvorfor trenger malingsspann av metall nesten bare strekkfilm, mens potetgull trenger kraftig kartong?', a:['Metallspannene tåler stabling selv, mens potetgullposene har nesten ingen stablestyrke','Fordi potetgull er dyrere','Fordi maling er farlig','Det er motsatt'], r:0, f:'Emballasjen må passe varens styrke.' },
        { q:'Hvorfor kan lang sjøtransport fra Asia gi mugg i lasten?', a:['Varm, fuktig luft kan kondensere i konteineren når temperaturen endrer seg','Fordi sjøvann renner inn','Fordi det er mørkt','Det kan den ikke'], r:0, f:'Vanntett emballasje og fuktabsorbenter hjelper.' },
        { q:'Hvorfor er ESD-skader vanskelige å oppdage?', a:['Skaden kan være usynlig og vise seg først når produktet svikter senere','De er lette å se','De skjer aldri','De lukter'], r:0, f:'Derfor er forebygging så viktig.' },
        { q:'Når er det riktig å velge kraftigere emballasje, selv om det koster mer?', a:['Når varen er skjør eller dyr og skaderisikoen er stor','Aldri','Alltid','Bare om sommeren'], r:0, f:'Vurder kostnad mot risiko.' }
      ]},
      { type:'case', id:'t3-case', nivaa:3, tittel:'Case: Blandet pall til byggevarehuset', intro:'Du skal bygge en pall til en byggevarekunde: 10 spann maling (metall), 20 esker med fliser, 6 kartonger med glassvaser og 4 esker med elektroniske termostater.', steg:[
        { q:'Hva setter du nederst?', valg:[
          { t:'Malingsspannene og flisene – de er tunge og tåler stabling', ok:true, f:'Tungt og sterkt nederst.' },
          { t:'Glassvasene, så de står stødig', ok:false, f:'Glass tåler ikke vekt oppå seg.' },
          { t:'Termostatene', ok:false, f:'Elektronikk bør ikke bære tung last.' }
        ]},
        { q:'Hvordan beskytter du glassvasene?', valg:[
          { t:'Støtdempende emballasje, plassert øverst og merket med glass-symbolet', ok:true, f:'Skjørt gods øverst og tydelig merket.' },
          { t:'Uten emballasje, så de ikke tar plass', ok:false, f:'Stor risiko for knusing.' },
          { t:'Inni malingsspannene', ok:false, f:'Det går ikke.' }
        ]},
        { q:'Hva er viktig med termostatene?', valg:[
          { t:'At de ligger i antistatisk emballasje og ikke under tung last', ok:true, f:'Elektronikk tåler ikke ESD eller trykk.' },
          { t:'At de ligger løst for å spare plass', ok:false, f:'De kan bli skadet.' },
          { t:'At de står i sola', ok:false, f:'Varme og lys er ikke bra for elektronikk.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'B-02', tittel: 'Lastbærere og ombruksemballasje',
    kort: 'Paller, engangspaller, rullekonteinere og kasser som brukes om og om igjen – og hva som lønner seg.',
    bok: 'Læreboka 4.11–4.12 (s. 107–108)',
    mal: ['gi eksempler på lastbærere og når de brukes','forklare hva ombruksemballasje er og hvorfor den er bærekraftig','vurdere fordeler og ulemper ved ulike lastbærere'],
    punkter: [
      'En <b>lastbærer</b> samler mange kolli så de kan håndteres i ett løft: <b>europall</b>, <b>halvpall</b>, <b>engangspall</b>, <b>rullekonteiner</b>, bur og konteiner.',
      'Europaller er dyre. Får du dem ikke i retur, taper du verdien. Da kan en billigere <b>engangspall</b> lønne seg.',
      '<b>Rullekonteinere</b> er raske å laste og losse i nærdistribusjon, men de er tunge og tar plass. Egenvekten trekkes fra nyttelasten, og fyllingsgraden blir dårligere. Derfor brukes de sjelden på lange strekninger.',
      '<b>Ombruksemballasje</b> brukes mange ganger: plastkasser for frukt og grønt, flaskekasser, pantflasker, mellomlegg og topplater mellom lagene på pallen.',
      'Ombruk gir <b>mindre avfall</b>, men krever <b>retur, vask og systemer</b> for å holde oversikt.',
      'Lastbærerne må være <b>hele og rene</b>. En skadet pall kan knekke i et løft.'
    ],
    ekstra: GRONN,
    ndla: [N.lastbarer, N.ombruk],
    arbeidsbok: 'Oppgavene om lastbærere og ombruk i kapittel 4',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Pallen som kom tilbake', tekst:['En europall kan gå i ring mellom bedrifter i mange år.','Men bare hvis noen sender den tilbake, sorterer den og reparerer den.','Bærekraft er ofte ikke store ord, men mange små, kjedelige jobber gjort riktig.'], sporsmal:['Hvilke ting kaster vi som kunne vært brukt om igjen?','Hva skal til for at ombruk faktisk skjer?'], handling:'Finn ut hvordan skolen eller praksisbedriften din håndterer tomme paller og kasser.' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: lastbærere', kort:[
        ['Lastbærer','Det godset står på eller i, for eksempel pall eller bur.'],
        ['Engangspall','Billig pall som ikke skal returneres.'],
        ['Halvpall','Pall på 60 × 80 cm.'],
        ['Rullekonteiner','Bur med hjul for nærdistribusjon.'],
        ['Ombruksemballasje','Emballasje som brukes mange ganger.'],
        ['Pallbytte','Ordning der tomme paller byttes mot fulle.'],
        ['Egenvekt','Vekten av lastbæreren uten gods.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Lastbærere', sp:[
        { q:'Hva er en lastbærer?', a:['Det godset står på eller i, for eksempel en pall','En sjåfør','En lastebil','En kunde'], r:0, f:'Den gjør at mange kolli flyttes i ett løft.' },
        { q:'Hva er ombruksemballasje?', a:['Emballasje som brukes mange ganger','Emballasje som kastes etter én gang','Emballasje av gull','Emballasje til gaver'], r:0, f:'For eksempel plastkasser og pantflasker.' },
        { q:'Når kan en engangspall lønne seg?', a:['Når du ikke får pallen i retur','Alltid','Aldri','Når lasten er farlig'], r:0, f:'Da taper du verdien av en europall.' },
        { q:'Hvor brukes rullekonteinere mest?', a:['I nærdistribusjon','På lange strekninger til utlandet','På skip','I fly'], r:0, f:'De er raske å laste, men tunge.' },
        { q:'Hvilken av disse er ombruksemballasje?', a:['Plastkasse for frukt og grønt','Plastpose fra butikken','Strekkfilm','Isopor som knuses'], r:0, f:'Kassen vaskes og brukes igjen.' },
        { q:'Hva gjør du med en pall med en knekt kloss?', a:['Tar den ut av bruk','Bruker den til tung last','Bruker den i reolen','Maler den'], r:0, f:'Den kan knekke i løftet.' }
      ]},
      { type:'sort', id:'t4-s1', nivaa:2, tittel:'Ombruk eller engangs?', instr:'Sorter emballasjen.', kat:['Ombruk','Engangs'], items:[
        ['Plastkasse for grønnsaker',0,'Vaskes og brukes igjen.'],
        ['Flaskekasse for brus',0,'Går i retur til bryggeriet.'],
        ['Europall i pallbytteordning',0,'Byttes og brukes mange ganger.'],
        ['Rullekonteiner',0,'Går i retur til terminalen.'],
        ['Strekkfilm',1,'Kastes etter bruk, men kan gjenvinnes.'],
        ['Isopor-fyll i en pakke',1,'Kastes etter bruk.'],
        ['Engangspall til eksport',1,'Kommer ikke tilbake.']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Lastbærere i praksis', sp:[
        { q:'En semitrailer har plass til 33 rullekonteinere på 125 kg. Hvor mye trekkes fra nyttelasten?', a:['4125 kg','125 kg','33 kg','412 kg'], r:0, f:'33 × 125 = 4125 kg.' },
        { q:'En kunde i Polen sender aldri pallene tilbake. Hva bør dere bruke?', a:['Engangspaller','Nye europaller hver gang','Rullekonteinere','Ingen paller'], r:0, f:'Da taper dere ikke verdien.' },
        { q:'Hvorfor er rullekonteinere raske i nærdistribusjon?', a:['Sjåføren kan rulle dem rett inn i butikken uten truck','De er lette','De er billige','De tar liten plass'], r:0, f:'Effektivt på korte turer med mange stopp.' },
        { q:'Hva er en ulempe med ombruksemballasje?', a:['Den må returneres, vaskes og holdes oversikt over','Den er alltid dyrere for miljøet','Den kan aldri brukes på nytt','Den er ulovlig'], r:0, f:'Det krever et retursystem.' },
        { q:'Butikken har stablet tomme plastkasser og bur på rampa. Hva gjør du?', a:['Tar dem med i retur etter avtalen','Lar dem stå','Kaster dem','Selger dem'], r:0, f:'Ombruk krever at noen tar dem med.' },
        { q:'Hvorfor er topplater mellom lagene på en pall ombruksemballasje?', a:['De kan samles inn og brukes på neste pall','De kastes alltid','De er laget av is','De er ikke det'], r:0, f:'De sprer vekten og stabiliserer.' }
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder valget', sp:[
        { q:'Hvorfor er ombruk ofte bedre for miljøet enn gjenvinning?', a:['Produktet beholder formen og trenger ikke lages på nytt','Gjenvinning er alltid bedre','De er like','Ombruk gir mer avfall'], r:0, f:'Men transport og vask må også regnes med.' },
        { q:'Når kan engangsemballasje være det beste miljøvalget?', a:['Når returtransporten blir lang og nesten tom','Aldri','Alltid','Når den er av plast'], r:0, f:'Lange tomturer gir også utslipp.' },
        { q:'Hva er det beste argumentet for å bruke rullekonteinere til butikker i en by?', a:['Raskere lossing og færre tunge løft ved mange stopp','De er lettest','De er billigst å transportere langt','De fyller bilen best'], r:0, f:'Men ikke på lange strekninger.' },
        { q:'Hvorfor trenger et pallbyttesystem god dokumentasjon?', a:['Alle må vite hvor mange paller de har gitt og fått, ellers taper noen penger','Det trenger det ikke','For moro skyld','For at pallene skal bli pene'], r:0, f:'Paller har verdi.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:2, tittel:'Lastbærere i praksis', q:'Kartlegg lastbærerne på et lager, en terminal eller i en butikk du kjenner.', punkter:[
        'Hvilke lastbærere brukes?',
        'Hvilke går i retur, og hvilke kastes?',
        'Hvem har ansvar for returen?',
        'Hvor ser du skadde lastbærere?',
        'Hva kunne vært gjort mer bærekraftig?'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-01', tittel: 'Merking av varer',
    kort: 'Varedeklarasjon, opprinnelsesmerking, CE-merke og produktansvar, strekkoden GTIN og RFID.',
    bok: 'Læreboka 4.13–4.17 (s. 108–113)',
    mal: ['forklare hva som skal stå i en varedeklarasjon','forklare hva CE-merket og produktansvar betyr','lese et GTIN-nummer og forklare hva strekkoden brukes til'],
    punkter: [
      'Merkingen skal oppfylle krav fra myndighetene, veilede og advare brukeren, gjøre det mulig å sortere og spore godset og vise hvordan det skal håndteres.',
      '<b>Varedeklarasjon:</b> Ingrediensene står i rekkefølge etter mengde, med det det er mest av først. <b>Allergener</b> skal være framhevet, for eksempel med fet skrift.',
      '<b>Opprinnelsesmerking:</b> Frukt, grønt og kjøtt skal merkes med opprinnelsesland. Noen produkter har <b>beskyttet betegnelse</b> fordi de kommer fra et bestemt sted.',
      '<b>CE-merket</b> viser at produsenten erklærer at produktet oppfyller EUs krav, for eksempel for leker, elektriske produkter og verneutstyr. Sjekk merket ved import.',
      '<b>Produktansvar:</b> Produsenter og selgere har ansvar for at varen er trygg. Derfor følger det med bruksanvisning, advarsler og sikkerhetsinformasjon.',
      '<b>GTIN</b> (strekkodenummeret, ofte 13 siffer): <b>prefiks</b> (for eksempel 70 for GS1 Norge), <b>leverandørnummer</b>, <b>varenummer</b> og et <b>kontrollsiffer</b> til slutt. Strekkoden gjør at nummeret kan leses av maskiner.',
      '<b>RFID</b> er en liten brikke som kan lagre mer informasjon og leses uten at du må se den.'
    ],
    ndla: [N.merking, N.vared, N.opprinn, N.bruksanv, N.merkVarer, N.gs1],
    arbeidsbok: 'Oppgavene om merking av varer i kapittel 4',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'En liten skrift kan redde et liv', tekst:['For en person med nøtteallergi er ingredienslista ikke liten skrift. Den er livsviktig.','Merking kan virke kjedelig. Men noen er avhengige av at den er riktig.','Respekt for andre handler også om å ta små detaljer på alvor.'], sporsmal:['Kjenner du noen som må lese varedeklarasjoner nøye?','Hva kan skje hvis merkingen er feil?'], handling:'Les ingredienslista på en matvare hjemme. Hvilke allergener er framhevet?' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: merking av varer', kort:[
        ['Varedeklarasjon','Liste over hva varen inneholder.'],
        ['Allergen','Stoff som kan gi allergiske reaksjoner, for eksempel nøtter eller melk.'],
        ['Opprinnelsesland','Landet der varen kommer fra.'],
        ['CE-merke','Viser at produktet oppfyller EUs sikkerhetskrav.'],
        ['Produktansvar','Ansvaret for at et produkt er trygt å bruke.'],
        ['GTIN','Det globale varenummeret under strekkoden.'],
        ['Kontrollsiffer','Siste siffer, som brukes til å sjekke at nummeret er lest riktig.'],
        ['RFID','Brikke som sender informasjon med radiobølger.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Merking av varer', sp:[
        { q:'I hvilken rekkefølge står ingrediensene?', a:['Det det er mest av, først','Alfabetisk','Tilfeldig','Det det er minst av, først'], r:0, f:'Står sukker først, er det mest sukker.' },
        { q:'Hvordan skal allergener vises i ingredienslista?', a:['Framhevet, for eksempel med fet skrift','Skjult','Bare på engelsk','De skal ikke stå der'], r:0, f:'Så allergikere lett finner dem.' },
        { q:'Hva viser CE-merket?', a:['At produktet er erklært å oppfylle EUs krav','At det er laget i Kina','At det er billig','At det er økologisk'], r:0, f:'Det kreves for mange produktgrupper.' },
        { q:'Hva er siste siffer i et GTIN-nummer?', a:['Et kontrollsiffer','Prisen','Antall varer','Produksjonsåret'], r:0, f:'Det sjekker at nummeret er lest riktig.' },
        { q:'Hva betyr produktansvar?', a:['Produsent og selger har ansvar for at varen er trygg','Kunden har alt ansvar','Ingen har ansvar','Bare transportøren har ansvar'], r:0, f:'Den som blir skadet, kan kreve erstatning.' },
        { q:'Hva er RFID?', a:['En brikke som kan leses med radiobølger','En type strekkode på papir','En pall','En lov'], r:0, f:'Kan lagre mer enn en strekkode.' }
      ]},
      { type:'match', id:'t5-m1', nivaa:2, tittel:'Hva betyr merkingen?', instr:'Koble merkingen med betydningen.', par:[
        ['70 først i strekkodenummeret','Nummeret er tildelt av GS1 Norge'],
        ['«Inneholder: HVETE, MELK»','Allergener som må framheves'],
        ['CE','Produktet er erklært å oppfylle EUs krav'],
        ['«Opprinnelse: Spania»','Landet varen kommer fra'],
        ['Advarselssymbol og sikkerhetssetning','Hvordan varen kan skade og hva du gjør da']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Merking i praksis', sp:[
        { q:'Du tar imot en sending leker uten CE-merke. Hva gjør du?', a:['Melder avvik – lekene skal ikke selges før det er avklart','Setter dem rett i hylla','Lager et CE-merke selv','Kaster dem uten å si noe'], r:0, f:'Leker skal ha CE-merke.' },
        { q:'En strekkode lar seg ikke lese i kassen. Hva gjør kassemedarbeideren?', a:['Skriver inn tallene under strekkoden','Gir varen gratis','Kaster varen','Gjetter prisen'], r:0, f:'Tallene og strekkoden har samme informasjon.' },
        { q:'Hvorfor står det et kontrollsiffer i GTIN?', a:['Så systemet oppdager om nummeret er lest eller skrevet feil','For å vise prisen','For å vise vekten','For pynt'], r:0, f:'Det regnes ut fra de andre sifrene.' },
        { q:'En pall med epler mangler opprinnelsesland. Hva er riktig?', a:['Melde avvik – frukt skal merkes med opprinnelsesland','Det er greit','Skrive Norge','Selge dem som økologiske'], r:0, f:'Merkingen er et krav.' },
        { q:'Hvorfor er det lurt å lese bruksanvisningen for en ny truck eller maskin?', a:['Den forteller hvordan du bruker utstyret trygt og hva du ikke skal gjøre','Den er bare for selgeren','Den er alltid feil','Det er ikke lurt'], r:0, f:'Produsentens advarsler er der av en grunn.' },
        { q:'Hva er en fordel med RFID framfor strekkode på et lager?', a:['Mange brikker kan leses samtidig uten at du må se dem','Den er alltid billigere','Den trenger ingen leser','Den kan ikke brukes'], r:0, f:'Det gjør varetelling raskere.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder merkingen', sp:[
        { q:'Betyr 70 først i strekkoden at varen er laget i Norge?', a:['Ikke nødvendigvis – det viser at nummeret er tildelt av GS1 Norge','Ja, alltid','Nei, det betyr Kina','Det betyr at den koster 70 kr'], r:0, f:'Opprinnelsesland står i egen merking.' },
        { q:'Hvorfor er CE-merket ingen garanti for at et produkt er trygt?', a:['Det er produsentens egen erklæring, og falske merker finnes','Det er en garanti','Fordi det er rødt','Fordi det er lite'], r:0, f:'Derfor er kontroll ved import viktig.' },
        { q:'Hvorfor har mange land krav om opprinnelsesmerking?', a:['Forbrukerne skal kunne velge, og det har betydning for toll og handel','Det har ingen betydning','For å gjøre varer dyrere','Det kreves ikke'], r:0, f:'Opprinnelse betyr også noe for tollen.' },
        { q:'Hva kan konsekvensen bli hvis en transportør bytter emballasje og merkingen forsvinner?', a:['Varen kan ikke selges lovlig, og allergikere og kunder mister viktig informasjon','Ingenting','Varen blir bedre','Den blir billigere'], r:0, f:'Merkingen følger varen hele veien.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:3, tittel:'Les en vare', q:'Velg en matvare og en elektrisk vare. Gå gjennom merkingen på begge.', punkter:[
        'Hva står i varedeklarasjonen, og hvilke allergener er framhevet?',
        'Hvor kommer varen fra?',
        'Har den elektriske varen CE-merke og bruksanvisning?',
        'Hva forteller GTIN-nummeret?',
        'Mangler det noe du ville ønsket å vite?'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'C-02', tittel: 'Merking for transport og kildesortering',
    figur: FIGUR.t6,
    kort: 'Transportetiketten og SSCC, sporing ved lesepunkter, transportsymbolene og merking for sortering av emballasjeavfall.',
    bok: 'Læreboka 4.18–4.20 (s. 113–115)',
    mal: ['forklare hva som skal stå på en transportetikett og hva SSCC er','håndtere gods i tråd med transportsymbolene','sortere plastemballasje etter merkingen'],
    punkter: [
      'Hver sending har en <b>transportetikett</b> med minst <b>avsender</b>, <b>mottaker</b> og <b>SSCC</b> – et unikt nummer på 18 siffer – både som tall og strekkode. Se tegningen.',
      'SSCC står for <b>Serial Shipping Container Code</b>. Det følger kolliet eller pallen hele veien, også over landegrenser.',
      'Strekkoden <b>skannes på lesepunkter</b>: når godset leveres inn, når det går fra terminal til bil, fra bil til terminal, ut til distribusjon og ved levering. Da kan avsender og mottaker <b>spore</b> sendingen.',
      'Etiketten skal sitte <b>synlig</b> og ikke dekkes av strekkfilm eller andre kolli.',
      '<b>Transportsymbolene</b> er internasjonale: denne siden opp, ømfintlig (glass), holdes tørt, beskyttes mot varme, tyngdepunkt, løft her, ikke bruk krok, ikke rull, stablegrense, temperaturgrense og klem her.',
      '<b>Plastemballasje</b> er merket med tall i en trekant: 1 PET, 2 PE-HD, 3 PVC, 4 PE-LD (for eksempel strekkfilm), 5 PP, 6 PS og 7 andre. PVC og «andre» er vanskeligst å gjenvinne.',
      'Glass, metall og papp er lettere å sortere. <b>Riktig sortering</b> på lageret gir mindre restavfall og ofte lavere kostnader.'
    ],
    ndla: [N.sporing, N.sortering, N.merkGods, N.kilde, N.salg],
    arbeidsbok: 'Oppgavene om sporing, transportsymboler og kildesortering i kapittel 4',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Det siste pip-et', tekst:['Kunden sitter hjemme og trykker på sporingslenka. «Under transport.» Ingenting nytt på to dager.','Hver gang noen hopper over en skanning, blir kunden usikker.','Et lite pip fra skanneren er god kundeservice.'], sporsmal:['Hvordan føles det å vente på en pakke uten informasjon?','Hva betyr det for kunden at du skanner riktig?'], handling:'Spor en pakke du har fått, og se hvilke lesepunkter den har vært innom.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: transportmerking', kort:[
        ['Transportetikett','Etikett med avsender, mottaker og SSCC.'],
        ['SSCC','Unikt 18-sifret nummer som følger kolliet eller pallen.'],
        ['Lesepunkt','Sted der strekkoden skannes underveis.'],
        ['Sporing','Å kunne se hvor sendingen er.'],
        ['Transportsymbol','Internasjonalt symbol som viser hvordan kolliet skal håndteres.'],
        ['PE-LD','Myk plast, for eksempel strekkfilm og bæreposer (nr. 4).'],
        ['PET','Plast i brusflasker (nr. 1).'],
        ['Kildesortering','Å sortere avfall etter materiale der det oppstår.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Transportmerking', sp:[
        { q:'Hva er SSCC?', a:['Et unikt nummer som følger kolliet eller pallen','En type pall','En plasttype','En toll-lov'], r:0, f:'Serial Shipping Container Code.' },
        { q:'Hva skal minst stå på en transportetikett?', a:['Avsender, mottaker og SSCC','Bare prisen','Bare vekten','Bare logoen'], r:0, f:'Både som tall og strekkode.' },
        { q:'Hva betyr symbolet med en paraply?', a:['Holdes tørt','Ømfintlig','Denne siden opp','Ikke stable'], r:0, f:'Godset tåler ikke fukt.' },
        { q:'Hva betyr symbolet med et glass?', a:['Ømfintlig – håndteres forsiktig','Inneholder drikke','Kan stables','Holdes kaldt'], r:0, f:'Glasset betyr skjørt.' },
        { q:'Hvilket tall har PE-LD, for eksempel strekkfilm?', a:['4','1','3','7'], r:0, f:'Myk plast.' },
        { q:'Hvorfor skannes sendingen på flere lesepunkter?', a:['For at den skal kunne spores hele veien','For moro skyld','For å telle sjåfører','For å gjøre den tyngre'], r:0, f:'Hver skanning gir en ny status.' }
      ]},
      { type:'match', id:'t6-m1', nivaa:2, tittel:'Symbol og handling', instr:'Koble symbolet med det du skal gjøre.', par:[
        ['To piler som peker opp','Kolliet skal stå med pilene opp'],
        ['Paraply','Hold kolliet tørt og under tak'],
        ['Krok med kryss over','Ikke bruk krok når du løfter'],
        ['Kjetting med pil','Fest løfteutstyret her'],
        ['Termometer med grenser','Hold godset innenfor temperaturen']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Merking i praksis', sp:[
        { q:'Du filmer en pall og dekker transportetiketten. Hva gjør du?', a:['Flytter etiketten eller setter en ny utenpå filmen','Lar det være','Skriver adressen på filmen med tusj','Fjerner etiketten'], r:0, f:'Strekkoden må kunne skannes.' },
        { q:'En kunde klager over at sporingen ikke har endret seg på to dager, men pakka er levert. Hva har trolig skjedd?', a:['Noen har hoppet over skanning på et lesepunkt','Pakka er stjålet','Strekkoden har endret seg','Kunden har feil telefon'], r:0, f:'Manglende skanning gir hull i sporingen.' },
        { q:'Et kolli er merket med to piler opp, men står på siden. Hva gjør du?', a:['Setter det riktig vei og sjekker om det er skadet','Lar det stå','Snur det opp ned','Kaster det'], r:0, f:'Innholdet kan lekke eller bli skadet.' },
        { q:'Du har mye brukt strekkfilm på lageret. Hvor skal den?', a:['I plast til gjenvinning (myk plast, nr. 4)','I restavfall','I papp','I glass'], r:0, f:'Strekkfilm er godt egnet for gjenvinning.' },
        { q:'Kolliet har et symbol som viser tyngdepunktet. Hvorfor er det nyttig?', a:['Du vet hvor du skal løfte så kolliet ikke tipper','Det viser prisen','Det viser hvor det skal','Det er pynt'], r:0, f:'Viktig ved løft med truck og kran.' },
        { q:'Hvorfor er SSCC nyttig ved levering av en pall med mange ulike varer?', a:['Hele pallen kan skannes som én enhet, og systemet vet hva som er på den','Den viser prisen på hver vare','Den gjør pallen lettere','Den erstatter fraktbrevet'], r:0, f:'Mottaket går mye raskere.' }
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder merkingen', sp:[
        { q:'Hvorfor er transportsymbolene internasjonale bilder og ikke tekst?', a:['Alle skal forstå dem, uansett språk','Fordi tekst er dyrt','Fordi de er pene','Det er de ikke'], r:0, f:'Godset går gjennom mange land.' },
        { q:'Hva er sammenhengen mellom sporing og kundeservice?', a:['Kunden får vite hvor sendingen er, og avvik oppdages tidlig','Ingen sammenheng','Sporing gjør leveransen tregere','Bare sjåføren bruker sporing'], r:0, f:'Informasjon skaper trygghet.' },
        { q:'Hvorfor er PVC og «andre» plasttyper vanskeligere å gjenvinne?', a:['De inneholder stoffer eller blandinger som er vanskelige å skille og bruke på nytt','De er tyngre','De er ikke plast','De er lettere'], r:0, f:'Derfor bør de sorteres for seg.' },
        { q:'Et lager vil kutte avfallskostnadene. Hva er det beste første tiltaket?', a:['God kildesortering med tydelige stasjoner og opplæring','Kaste alt i restavfall','Brenne avfallet selv','Slutte å bruke emballasje'], r:0, f:'Sortert avfall er ofte billigere å levere.' }
      ]},
      { type:'reflect', id:'t6-r1', nivaa:2, tittel:'Tolk en etikett', q:'Finn en transportetikett på en pakke eller pall (eller bruk tegningen). Forklar hva alt betyr.', punkter:[
        'Hvem er avsender og mottaker?',
        'Finn SSCC-nummeret. Hvor mange siffer har det?',
        'Hvilke transportsymboler står på kolliet?',
        'Hvor sitter etiketten, og er den lett å skanne?',
        'Hvordan skal emballasjen sorteres etter bruk?'
      ]}
    ]
  }
  ]
});
})();
