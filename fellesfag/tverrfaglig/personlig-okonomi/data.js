/* =====================================================================
   TVERRFAGLIG – Fra lærlinglønn til første leilighet (fellesfag, yrkesfag Vg2 TLL)
   Alle tekster, oppgaver og eksempler er egenprodusert for TLLfluenseren.
   NRK-serien «Personlig økonomi» og NRK Skoles opplegg om russeindustrien er lenket til, ikke kopiert.
   Tverrfaglig tema i overordnet del: Folkehelse og livsmestring.
   Kobling: Samfunnskunnskap, matematikk, Bransjelære kap 1 (budsjett) og kap 9 (kalkyler).
   Lønns- og skattetall er forenklede eksempler, ikke tariffsatser. Personer og firma er oppdiktet.
   ===================================================================== */
(function(){
TLL.FAG = TLL.FAG || { id: 'tverrfaglig', navn: 'Tverrfaglig' };
const N = {
  nrkOk:     ['NRK TV: Personlig økonomi (serie)', 'https://tv.nrk.no/serie/personlig-oekonomi', 'NRK · Serie'],
  nrkRuss:   ['NRK Skole: Hvordan opererer russeindustrien?', 'https://www.nrk.no/skole/hvordan-opererer-russeindustrien_-undervisningsopplegg-1.16864154', 'NRK Skole'],
  nrkLiv:    ['NRK: Dette er ditt liv i millioner', 'https://www.nrk.no/1.17727579', 'NRK · Artikkel'],
  bl1:       ['Bransjelære kap 1: Budsjett og økonomisk styring på TLLfluenseren', '/bransjelaere/kap1/', 'Bransjelære'],
  bl9:       ['Bransjelære kap 9: Økonomiske kalkyler på TLLfluenseren', '/bransjelaere/kap9/', 'Bransjelære']
};
const KOBLING = (tekst, href, navn) => `<div class="panel" style="border-left:5px solid #1f8a4c"><b>Dette henger sammen med programfagene.</b> ${tekst} <a href="${href}">${navn} →</a></div>`;

TLL.registrer({
  id: 'tv-personlig-okonomi',
  fag: 'Tverrfaglig',
  nr: 3,
  kortnavn: 'Personlig økonomi',
  prove: false,
  ressursomrade: false,
  tittel: 'Fra lærlinglønn til første leilighet',
  ingress: 'Hva har du igjen når husleie, mat og mobil er betalt – som lærling og som ferdig fagarbeider? Lær å sette opp et budsjett, forstå lønnsslippen og stå imot kjøpepress. Tverrfaglig tema: folkehelse og livsmestring.',
  kompetansemal: [
    { kode: 'SAK01-01 · Samfunnskunnskap', tekst: 'drøfte hvordan personlig økonomi, kommersiell påvirkning og forbruk påvirker enkeltpersoner, grupper og samfunnet' },
    { kode: 'TOL02-01 · Bransjelære', tekst: 'beskrive sentrale områder ved etablering, ledelse og økonomisk styring av en virksomhet' }
  ],
  fotnote: 'Tverrfaglig · Personlig økonomi. Tekster, oppgaver og eksempler er egenprodusert. Lønns- og skattetall er forenklede eksempler, ikke tariffsatser. Personer og firma i oppgavene er oppdiktet. NRK-innhold er lenket til, ikke kopiert. Kompetansemål fra Utdanningsdirektoratet (NLOD). Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a> · <a href="/laererrom/tverrfaglig/#personlig-okonomi">For lærere: lærerveiledning</a>.',
  ressurser: {
    presentasjon: '',
    ndlaEmne: N.nrkOk[1],
    ndlaEmneTag: 'NRK',
    ndlaEmneNavn: 'NRK TV: Personlig økonomi'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Lønn, skatt og budsjett',
    kort: 'Forskjellen på brutto og netto lønn, faste og variable utgifter, og hvordan du setter opp et månedsbudsjett som lærling og som fagarbeider.',
    bok: 'Bransjelære kap 1 (budsjett) og kap 9 (kalkyler) · NRK TV: Personlig økonomi',
    mal: ['forklare forskjellen på brutto og netto lønn','sette opp et månedsbudsjett med inntekter og faste og variable utgifter','vurdere hva fagbrevet betyr for økonomien min'],
    punkter: [
      '<b>Bruttolønn</b> er lønna før skatt. <b>Nettolønn</b> er det du faktisk får utbetalt.',
      'Arbeidsgiveren trekker <b>skatt</b> fra lønna hver måned etter <b>skattekortet</b> ditt. Skatten betaler for skole, sykehus, veier og trygd.',
      'Som <b>lærling</b> får du en del av lønna til en fagarbeider. Andelen øker gjennom læretida. Med <b>fagbrev</b> får du fagarbeiderlønn.',
      'Et <b>budsjett</b> er en plan over inntekter og utgifter. <b>Faste utgifter</b> er like hver måned (husleie, mobil). <b>Variable utgifter</b> varierer (mat, klær, fritid).',
      'Budsjettet går i <b>overskudd</b> når inntektene er større enn utgiftene, og i <b>underskudd</b> når utgiftene er størst.',
      'Det lønner seg å ha en <b>buffer</b> – penger på konto til uventede utgifter, som en tannlegeregning eller en ødelagt mobil.',
      'En bedrift lager budsjett på samme måte, bare med større tall: inntekter fra oppdrag og kostnader til biler, drivstoff og lønn.'
    ],
    ekstra: KOBLING('Budsjett for en bedrift lærer du i Bransjelære kap 1, og kalkyler for et transportoppdrag i kap 9. Tenkemåten er den samme som i ditt eget budsjett.', '/bransjelaere/kap9/', 'Gå til Bransjelære kap 9'),
    ndla: [N.nrkOk, N.nrkLiv, N.bl1, N.bl9],
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Oversikt gir ro', tekst:['Mange unge stresser med penger fordi de ikke vet hvor pengene blir av.','Et enkelt budsjett er ikke for å bli gjerrig. Det er for å få oversikt, slik at du kan bruke penger på det som betyr noe for deg.','Den som har kontroll på egen økonomi, er også en trygg ansatt å gi ansvar for bedriftens penger.'], sporsmal:['Vet du hvor mye du brukte i forrige måned?','Hva ville du spart til hvis du hadde 1 000 kr ekstra hver måned?'], handling:'Sjekk nettbanken eller appen din og finn de tre største utgiftene dine siste måned.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: lønn og budsjett', kort:[
        ['Bruttolønn','Lønn før skatt.'],
        ['Nettolønn','Lønna du får utbetalt etter skatt.'],
        ['Skattekort','Viser hvor mye skatt arbeidsgiveren skal trekke.'],
        ['Skattetrekk','Skatten som trekkes fra lønna hver måned.'],
        ['Lærlinglønn','En del av fagarbeiderlønna. Øker gjennom læretida.'],
        ['Budsjett','En plan over inntekter og utgifter.'],
        ['Fast utgift','Samme beløp hver måned, for eksempel husleie.'],
        ['Variabel utgift','Utgift som varierer, for eksempel mat og fritid.'],
        ['Overskudd','Inntektene er større enn utgiftene.'],
        ['Buffer','Sparepenger til uventede utgifter.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Lønn og budsjett', sp:[
        { q:'Hva er nettolønn?', a:['Lønna før skatt','Lønna du får utbetalt etter skatt','Lønna til sjefen','Feriepenger'], r:1, f:'Netto = det som kommer inn på kontoen.' },
        { q:'Hvilken utgift er fast?', a:['Husleie','Kino','Klær','Gave'], r:0, f:'Husleia er den samme hver måned.' },
        { q:'Hva viser skattekortet?', a:['Hvor mye skatt som skal trekkes av lønna','Hvor mye du har på konto','Hvor du bor','Hvilken bil du har'], r:0, f:'Skattekortet hentes på Skatteetaten og sendes digitalt til arbeidsgiveren.' },
        { q:'Hva betyr det at budsjettet går i underskudd?', a:['Du har penger igjen','Utgiftene er større enn inntektene','Du har betalt for mye skatt','Du har fått lønnsøkning'], r:1, f:'Underskudd over tid fører ofte til gjeld.' },
        { q:'Hva er en buffer?', a:['Sparepenger til uventede utgifter','En type lån','En del av lastebilen','En kredittkortregning'], r:0, f:'En buffer gjør at du slipper å låne når noe uventet skjer.' }
      ]},
      { type:'sort', id:'t1-s1', nivaa:2, tittel:'Fast eller variabel?', instr:'Sorter utgiftene.', kat:['Fast utgift','Variabel utgift'], items:[
        ['Husleie',0,'Samme beløp hver måned.'],
        ['Mobilabonnement',0,'Fast pris i måneden.'],
        ['Strømmetjeneste',0,'Fast pris så lenge du abonnerer.'],
        ['Forsikring på bilen',0,'Betales fast per måned eller år.'],
        ['Mat',1,'Varierer etter hva du kjøper.'],
        ['Klær',1,'Noen måneder mye, andre måneder ingenting.'],
        ['Drivstoff',1,'Avhenger av hvor mye du kjører.'],
        ['Kino og kafé',1,'Avhenger av hva du gjør.']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Regn ut budsjettet', sp:[
        { q:'Ali er lærling med 18 000 kr i bruttolønn. Skattetrekket er 15 % (forenklet eksempel). Hva er nettolønna?', a:['15 300 kr','16 200 kr','2 700 kr','18 000 kr'], r:0, f:'18 000 × 0,85 = 15 300 kr.' },
        { q:'Ali betaler 7 000 kr i husleie, 4 000 kr for mat og 600 kr for mobil. Hvor mye er igjen av 15 300 kr?', a:['4 300 kr','3 700 kr','11 600 kr','2 700 kr'], r:1, f:'15 300 − 11 600 = 3 700 kr til sparing, transport og fritid.' },
        { q:'Etter fagbrevet tjener Ali 42 000 kr brutto. Skattetrekket er 28 % (forenklet). Hva er nettolønna?', a:['30 240 kr','11 760 kr','32 000 kr','28 000 kr'], r:0, f:'42 000 × 0,72 = 30 240 kr.' },
        { q:'Som fagarbeider har Ali utgifter på 22 300 kr i måneden. Hvor mye er igjen av 30 240 kr?', a:['7 940 kr','8 940 kr','6 940 kr','52 540 kr'], r:0, f:'30 240 − 22 300 = 7 940 kr – over dobbelt så mye som i læretida.' },
        { q:'Ali får en uventet tannlegeregning på 3 000 kr i læretida. Hva er best?', a:['Ta forbrukslån','Bruke av bufferen','Ikke betale','Låne av en kollega uten avtale'], r:1, f:'Derfor er det smart å bygge en buffer, selv om den er liten.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder økonomien', sp:[
        { q:'Ali vil kjøpe bil i læretida. Bilen koster 6 000 kr i måneden med lån, forsikring og drivstoff. Hva er den beste vurderingen?', a:['Det går fint, han har 3 700 kr igjen','Budsjettet vil gå i underskudd, så han bør vente, kjøpe billigere eller kutte andre utgifter','Han bør ta forbrukslån for å dekke resten','Det spiller ingen rolle'], r:1, f:'3 700 − 6 000 = −2 300 kr i måneden. Det blir gjeld.' },
        { q:'Hvorfor er fagbrev viktig for økonomien din?', a:['Det gir fagarbeiderlønn, tryggere jobb og flere muligheter','Det gir lavere skatt','Det gir gratis bil','Det har ingen betydning'], r:0, f:'Fagarbeidere tjener mer og er mer ettertraktet enn ufaglærte.' },
        { q:'Hva har et personlig budsjett og en kalkyle for et transportoppdrag til felles?', a:['Begge viser om inntektene dekker kostnadene','Begge handler bare om skatt','Begge lages bare av banker','Ingenting'], r:0, f:'Bransjelære kap 9 bruker samme tenkemåte for oppdrag.' },
        { q:'Hvorfor betaler vi skatt?', a:['For at staten skal tjene penger','For å betale for felles goder som skole, sykehus, veier og trygd','For å straffe dem som jobber','Fordi bankene krever det'], r:1, f:'Les NRK-artikkelen «Dette er ditt liv i millioner» om hva fellesskapet betaler for deg.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:3, tittel:'Lag ditt eget budsjett', q:'Sett opp et realistisk månedsbudsjett for deg selv det første året som lærling, med egen hybel. Finn ekte tall for husleie (for eksempel på finn.no) der du vil bo.', punkter:[
        'Inntekt (anslått lærlinglønn, og hvor du fant tallet)',
        'Minst fire faste utgifter med beløp',
        'Minst fire variable utgifter med beløp',
        'Hvor mye som er igjen, og hva du vil bruke det til',
        'Hva du kan kutte hvis budsjettet går i underskudd'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'B-01', tittel: 'Lån, kreditt og kjøpepress',
    kort: 'Hvordan markedsføring, sosiale medier og «kjøp nå – betal senere» påvirker deg, hva lån og renter koster, og hvordan du unngår gjeld.',
    bok: 'NRK Skole: «Hvordan opererer russeindustrien?» · NRK TV: Personlig økonomi',
    mal: ['forklare hva rente og gebyrer betyr for hva et lån koster','gi eksempler på kommersiell påvirkning rettet mot unge','vurdere hvordan jeg kan unngå å havne i gjeld'],
    punkter: [
      '<b>Kommersiell påvirkning</b> er reklame og markedsføring som skal få deg til å kjøpe. Influensere, rabattkoder og «bare i dag»-tilbud er vanlige eksempler.',
      'Markedsføring mot unge bruker ofte <b>status</b> og <b>gruppepress</b>: Alle de andre har det, så da må du også.',
      '<b>Forbrukslån</b> og <b>kredittkort</b> er lån uten sikkerhet. De har høy <b>rente</b>, og ofte gebyrer i tillegg.',
      '<b>«Kjøp nå – betal senere»</b> gjør det lett å handle, men regningen kommer. Betaler du for sent, kommer gebyrer og purringer.',
      'Ubetalte regninger kan gå til <b>inkasso</b>. Da blir beløpet større, og det kan bli vanskelig å få lån senere, for eksempel til bil eller bolig.',
      'Et <b>billån</b> eller <b>boliglån</b> har sikkerhet i det du kjøper, og lavere rente. Det kan være fornuftig når budsjettet tåler det.',
      'Gode vaner: <b>vent før du kjøper</b>, sammenlign priser, betal regninger i tide og ha en buffer.'
    ],
    ekstra: KOBLING('Rente og finansiering for en bedrift er tema i Bransjelære kap 1 (kapitalbehov og finansiering).', '/bransjelaere/kap1/', 'Gå til Bransjelære kap 1'),
    ndla: [N.nrkRuss, N.nrkOk, N.bl1],
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Du bestemmer over pengene dine', tekst:['Hver dag prøver noen å få deg til å bruke penger. Det er jobben deres.','Det er ikke galt å kjøpe ting du har lyst på. Men det er lurt å vite når det er du som bestemmer – og når det er reklamen.','Å si nei til et kjøp du ikke har råd til, er et tegn på styrke, ikke på at du er gjerrig.'], sporsmal:['Hvilken reklame eller influenser påvirker deg mest?','Har du kjøpt noe fordi «alle andre» hadde det?'], handling:'Tell hvor mange reklamer eller rabattkoder du ser på sosiale medier i løpet av én dag.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: lån og påvirkning', kort:[
        ['Kommersiell påvirkning','Reklame og markedsføring som skal få deg til å kjøpe.'],
        ['Rente','Prisen du betaler for å låne penger, oppgitt i prosent per år.'],
        ['Forbrukslån','Lån uten sikkerhet, med høy rente.'],
        ['Kredittkort','Kort der du handler for lånte penger. Høy rente hvis du ikke betaler i tide.'],
        ['Kjøp nå – betal senere','Betalingsløsning der du får regningen etterpå.'],
        ['Gebyr','Ekstra kostnad, for eksempel for å etablere et lån eller betale for sent.'],
        ['Inkasso','Når et inkassoselskap krever inn en ubetalt regning, med ekstra kostnader.'],
        ['Sikkerhet','Noe banken kan ta hvis lånet ikke blir betalt, for eksempel bilen.']
      ]},
      { type:'tf', id:'t2-tf', nivaa:1, tittel:'Sant eller usant: lån og kreditt', ps:[
        ['Forbrukslån har vanligvis høyere rente enn billån.', true, 'Forbrukslån har ingen sikkerhet, så banken tar høyere rente.'],
        ['«Kjøp nå – betal senere» betyr at varen er gratis.', false, 'Du må betale – og betaler du for sent, kommer gebyrer.'],
        ['En ubetalt regning kan bli sendt til inkasso.', true, 'Da blir beløpet større.'],
        ['Influensere får aldri betalt for å vise fram produkter.', false, 'Mange får betalt eller gratis varer. Reklame skal merkes.'],
        ['Det er lurt å vente litt før du kjøper noe dyrt du ikke trenger med en gang.', true, 'Ofte går lysten over.']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Hva koster lånet?', sp:[
        { q:'Du låner 10 000 kr med 20 % rente i ett år. Hvor mye betaler du i rente (forenklet)?', a:['200 kr','2 000 kr','20 000 kr','1 000 kr'], r:1, f:'10 000 × 0,20 = 2 000 kr i rente det første året.' },
        { q:'Du kjøper en mobil til 8 000 kr med «betal senere» og glemmer regningen. Purregebyr og inkassosalær kommer til. Hva skjer?', a:['Mobilen blir billigere','Du betaler mer enn 8 000 kr til slutt','Regningen forsvinner','Butikken gir deg mobilen gratis'], r:1, f:'Gebyrer og salærer gjør gjelden større.' },
        { q:'Hvilken er et eksempel på kommersiell påvirkning?', a:['En influenser med rabattkode','En lærebok','Et fraktbrev','Et skattekort'], r:0, f:'Rabattkoder skal få deg til å kjøpe nå.' },
        { q:'I NRK-opplegget om russeindustrien kalles selskapene «sponsorer». Hvorfor kan ordet pynte på sannheten?', a:['Fordi selskapene ofte tjener penger på russen, ikke bare gir bort ting','Fordi sponsorer alltid gir penger','Fordi ordet er engelsk','Fordi russen er sponsorer'], r:0, f:'Det kan se ut som en gave, men det er markedsføring.' }
      ]},
      { type:'match', id:'t2-m1', nivaa:2, tittel:'Situasjon og godt valg', instr:'Koble situasjonen med det beste valget.', par:[
        ['Du ser en jakke på salg «bare i dag»','Vent til i morgen og se om du fortsatt vil ha den'],
        ['Venner vil leie en dyr russebuss','Sett opp et budsjett før du sier ja'],
        ['Du har en regning du ikke klarer å betale','Kontakt den du skylder og avtal en betalingsplan'],
        ['Du får tilbud om forbrukslån på SMS','Si nei og slett meldingen'],
        ['Du vil kjøpe bil som lærling','Regn på hva bilen koster i måneden før du bestemmer deg']
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Emmas første år i lære', intro:'Emma (18) er lærling i et transportfirma i Stavanger. Hun har 3 500 kr igjen hver måned etter faste utgifter. Velg det beste i hver situasjon.', steg:[
        { q:'En influenser Emma følger, reklamerer for nye øretelefoner til 3 000 kr. Hva gjør hun?', valg:[
          { t:'Venter en uke, sammenligner priser og sjekker om hun har råd etter sparingen', ok:true, f:'Riktig. Hun tar valget selv i stedet for reklamen.' },
          { t:'Kjøper med en gang med «betal senere»', ok:false, f:'Da bruker hun nesten hele månedens rest og får en regning senere.' },
          { t:'Tar et forbrukslån', ok:false, f:'Høy rente for noe hun ikke trenger.' }
        ]},
        { q:'Emma får en strømregning som er dobbelt så høy som vanlig. Hva er best?', valg:[
          { t:'Betale av bufferen og se over strømforbruket', ok:true, f:'Riktig. Bufferen er til slike uventede utgifter.' },
          { t:'La regningen ligge og håpe den går bort', ok:false, f:'Da kommer purregebyr og kanskje inkasso.' },
          { t:'Betale med kredittkort og ikke tenke mer på det', ok:false, f:'Da flytter hun bare problemet og betaler rente.' }
        ]},
        { q:'Emma vil spare til lappen på lastebil etter fagbrevet. Hva er den beste planen?', valg:[
          { t:'Sette av et fast beløp hver måned på en egen sparekonto', ok:true, f:'Riktig. Fast sparing hver måned gir resultater over tid.' },
          { t:'Spare det som er igjen på slutten av måneden', ok:false, f:'Det er ofte ingenting igjen. Spar først, bruk etterpå.' },
          { t:'Låne alt når hun trenger det', ok:false, f:'Da betaler hun rente på noe hun kunne spart til.' }
        ]}
      ]},
      { type:'reflect', id:'t2-r1', nivaa:3, tittel:'Drøft: Hvem har ansvaret?', q:'Drøft hvem som har ansvaret når unge havner i gjeld: den unge selv, foreldrene, bankene, selskapene som markedsfører, eller politikerne.', punkter:[
        'Minst ett eksempel på kommersiell påvirkning mot unge',
        'Argumenter for at den unge selv har ansvaret',
        'Argumenter for at selskaper, banker eller politikere har ansvaret',
        'Minst ett tiltak som kan hjelpe unge å unngå gjeld',
        'Din egen konklusjon med begrunnelse'
      ]}
    ]
  }
  ]
});
})();
