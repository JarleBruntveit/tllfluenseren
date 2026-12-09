/* ADR spesialisering klasse 1 (eksplosiver) – egenprodusert læringsinnhold (valgfritt tillegg til ADR grunnkurs).
   Faglig grunnlag: ADR/RID 2025, landtransportforskriften kapittel 4 og DSBs «Læreplan ADR-kompetansebevis», kapittel 3.
   Ingen grenseverdier for mengder er gjengitt her – eleven slår dem opp i 7.5.5.2 og 8.5 S1.
   OPPDATERING ved ADR 2027: kontroller 2.2.1, 5.2.2, 5.3.1, 7.5.2.2, 7.5.5, 7.5.11 CV1, 8.5 S1 og 1.10.3. */
(() => {
const DSB_ADR = 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/';
const DSB_PLAN = 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/lareplan-adr-kompetansebevis/';
const L = {
  adr: ['ADR/RID 2025 og skriftlige instruksjoner', DSB_ADR, 'DSB'],
  plan: ['Læreplan ADR-kompetansebevis (kapittel 3: klasse 1)', DSB_PLAN, 'DSB'],
  forskrift: ['Forskrift om landtransport av farlig gods (kapittel 4 om eksplosiver)', 'https://lovdata.no/forskrift/2009-04-01-384', 'Lovdata'],
  svv: ['Transport av farlig gods – kjøretøy', 'https://www.vegvesen.no/nn/koyretoy/yrkestransport/farlig-gods/', 'Statens vegvesen']
};
const Q = (q, ok, feil, f) => { const a = feil.slice(); const r = (q.length * 7 + ok.length) % (feil.length + 1); a.splice(r, 0, ok); return { q, a, r, f }; };
const quiz = (id, nivaa, tittel, sp) => ({ type: 'quiz', id, nivaa, tittel, sp });
const tf = (id, nivaa, tittel, ps) => ({ type: 'tf', id, nivaa, tittel, ps });

TLL.registrer({
  id: 'adr-klasse1',
  fag: 'Bransjeteknikk',
  kortnavn: 'ADR klasse 1',
  kortTittel: 'Eksplosiver – valgfri spesialisering',
  oppsett: 'fokus',
  nr: 'ADR-1',
  tittel: 'Spesialisering: eksplosiver (valgfri)',
  ingress: 'Dette er et valgfritt tillegg til ADR grunnkurs – det er ikke en del av prøven i klassen. Her lærer du om farene ved eksplosiver, klassifiseringskodene, EX-kjøretøy, samlasting og sikring.',
  ressursomrade: 'bransjeteknikk',
  kompetansemal: [
    { kode: 'TOL02-01 · KV426', tekst: 'gjøre rede for innholdet i forskrift om landtransport av farlig gods og bruke dette til å planlegge transport av farlig gods i ulike klasser' },
    { kode: 'TOL02-01 · KV426', tekst: 'gjøre rede for rutiner og konsekvenser knyttet til uhell ved håndtering av farlig gods' }
  ],
  ressurser: { presentasjon: 'dokumenter/adr-klasse1-2025-lysark.pptx', laerebok: 'ADR/RID 2025 – 2.2.1, 5.2, 7.5 og 8.5 S1', arbeidsbok: '', ndlaEmne: DSB_ADR, ndlaEmneTag: 'DSB', ndlaEmneNavn: 'ADR/RID 2025 hos DSB', ordliste: DSB_PLAN, ordlisteTag: 'DSB', ordlisteNavn: 'Læreplan ADR-kompetansebevis hos DSB' },
  fastePoster: { avatarvideo: 'kommer', spill: 'kommer', ovelsesbank: false },
  exitTicket: ['Hva betyr klassifiseringskoden 1.1D?', 'Hvorfor kan sprengstoff og tennere ikke lastes sammen i Norge?', 'Hva har du lært i dag, og hva er du fortsatt usikker på?'],
  tilleggsdeler: {
    overskrift: 'Resten av ADR',
    undertekst: 'Grunnkurset er obligatorisk',
    tekst: 'Spesialiseringen bygger på <b>grunnkurset</b>. Har du ikke tatt det ennå, start der.',
    kort: [
      { merke: 'GRUNN', tag: 'Obligatorisk', tittel: 'ADR grunnkurs', tekst: 'Det alle må kunne før ADR-prøven.', href: '../adr/' },
      { merke: 'TANK', tag: 'Valgfritt', tittel: 'ADR tank', tekst: 'Tankbil, stabilitet og fylling.', href: '../adr-tank/' },
      { merke: 'KL 7', tag: 'Valgfritt', tittel: 'ADR klasse 7 – radioaktivt', tekst: 'Stråling, transportindeks og varsling.', href: '../adr-klasse7/' }
    ]
  },
  fotnote: 'ADR klasse 1 (valgfri spesialisering) · Læringsstøtte bygget på ADR/RID 2025, landtransportforskriften og DSBs læreplan. Det er ikke et godkjent ADR-kurs. Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a>.',
  temaer: [
    {
      id: 't1', lok: 'A-01', tittel: 'Farer og klassifisering i klasse 1',
      kort: 'Faregruppene 1.1–1.6, forenlighetsgruppene A–S og hva klassifiseringskoden betyr.',
      bok: 'ADR 2.2.1 og tabell A kolonne 3b',
      mal: ['forklare farene ved eksplosive stoffer og gjenstander', 'skille mellom faregruppene 1.1–1.6', 'forklare hva forenlighetsgruppen sier', 'lese en klassifiseringskode som 1.1D eller 1.4S'],
      punkter: [
        'Eksplosiver kan gi <b>trykkbølge, splinter, kraftig varme, brann, lys, støy og røyk</b>. De kan være følsomme for støt, slag og varme.',
        '<b>Faregruppe</b> (første del av koden): <b>1.1</b> masseeksplosjon · <b>1.2</b> splinter, men ikke masseeksplosjon · <b>1.3</b> brann og litt trykk eller splinter · <b>1.4</b> liten fare · <b>1.5</b> svært ufølsomme stoffer med masseeksplosjonsfare · <b>1.6</b> ekstremt ufølsomme gjenstander.',
        '<b>Forenlighetsgruppe</b> (bokstaven): viser hvilke eksplosiver som kan lastes sammen. Eksempler: <b>B</b> tennmidler (tennere), <b>C</b> drivladninger, <b>D</b> sprengstoff uten tennmiddel, <b>G</b> pyroteknikk (fyrverkeri), <b>S</b> virkningen holdes inne i kolliet.',
        '<b>Klassifiseringskoden</b> kombinerer de to: 1.1D = masseeksplosjonsfare, sprengstoff uten tennmiddel. <b>1.4S</b> er den minst farlige.',
        'Noen eksplosiver er så ustabile at de <b>ikke får transporteres</b> (2.2.1.2.2).',
        'Faregruppen og forenlighetsgruppen bestemmer merking, kjøretøytype, mengdegrenser og samlasting.'
      ],
      ndla: [L.plan, L.adr],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't1-flash', tittel: 'Begrepskort: klassifisering', kort: [
          ['1.1', 'Masseeksplosjon – hele lasten kan eksplodere nesten samtidig.'], ['1.2', 'Fare for splinter og prosjektiler, men ikke masseeksplosjon.'], ['1.3', 'Brannfare og liten fare for trykk eller splinter.'],
          ['1.4', 'Liten fare. Virkningen holder seg stort sett i kolliet.'], ['1.5', 'Svært ufølsomme stoffer med masseeksplosjonsfare.'], ['1.6', 'Ekstremt ufølsomme gjenstander uten masseeksplosjonsfare.'],
          ['B', 'Tennmidler, f.eks. sprengkapsler.'], ['D', 'Sprengstoff uten tennmiddel.'], ['G', 'Pyroteknikk, f.eks. fyrverkeri.'], ['S', 'Virkningen holdes inne i kolliet.']
        ]},
        { type: 'match', id: 't1-match', nivaa: 1, tittel: 'Koble faregruppe og fare', par: [
          ['1.1', 'Masseeksplosjon'], ['1.2', 'Splinter, ikke masseeksplosjon'], ['1.3', 'Brann, liten trykk- eller splintfare'], ['1.4', 'Liten fare'], ['1.5', 'Svært ufølsomt, men masseeksplosjonsfare'], ['1.6', 'Ekstremt ufølsomme gjenstander']
        ]},
        quiz('t1-q1', 1, 'Les koden', [
          Q('Hva betyr faregruppe 1.1?', 'Masseeksplosjonsfare', ['Liten fare', 'Bare brannfare', 'Ingen fare'], '1.1 er den farligste faregruppen.'),
          Q('Hvilken forenlighetsgruppe er tennmidler?', 'B', ['D', 'G', 'S'], 'B = tennmidler.'),
          Q('Hvilken forenlighetsgruppe er fyrverkeri (pyroteknikk)?', 'G', ['B', 'C', 'D'], 'G = pyroteknikk.'),
          Q('Hvilken klassifiseringskode er minst farlig?', '1.4S', ['1.1D', '1.2C', '1.3G'], '1.4S: liten fare, virkningen holdes inne i kolliet.'),
          Q('Hva står bokstaven i klassifiseringskoden for?', 'Forenlighetsgruppen', ['Faregruppen', 'Emballasjegruppen', 'Tunnelkategorien'], 'Bokstaven viser forenlighetsgruppen.'),
          Q('Hva betyr D i 1.1D?', 'Sprengstoff uten tennmiddel', ['Tennmiddel', 'Fyrverkeri', 'Drivladning'], 'D = sekundært sprengstoff uten eget tennmiddel.')
        ]),
        tf('t1-tf', 2, 'Sant eller usant: klasse 1', [
          ['Alle eksplosiver kan transporteres hvis de er godt pakket.', false, 'Noen er så ustabile at de ikke får transporteres (2.2.1.2.2).'],
          ['Forenlighetsgruppen brukes til å avgjøre hva som kan lastes sammen.', true, 'Se 7.5.2.2.'],
          ['1.4S betyr at virkningen i stor grad holdes inne i kolliet.', true, 'S = virkningen holdes inne, med mindre kolliet er skadet av brann.'],
          ['1.5 og 1.6 er lite følsomme, men 1.5 har likevel masseeksplosjonsfare.', true, '1.5 er svært ufølsomt, men kan masseeksplodere.']
        ]),
        quiz('t1-q2', 2, 'Bruk klassifiseringen', [
          Q('Du skal frakte kolli merket 1.1D og kolli merket 1.1B. Hva tenker du først?', 'Sprengstoff (D) og tennmidler (B) har strenge samlastingsregler – slå opp', ['Det går fint', 'Bare ta det med', 'De er like'], 'Tennmidler og sprengstoff skal som hovedregel ikke sammen – i Norge er det forbudt (§ 19).'),
          Q('Hvorfor er 1.1 farligere enn 1.4?', '1.1 kan eksplodere som én masse; 1.4 gir liten fare utenfor kolliet', ['1.1 er bare dyrere', '1.4 er farligere', 'Det er ingen forskjell'], 'Faregruppen viser hvor stor virkningen kan bli.')
        ]),
        quiz('t1-q3', 3, 'Vurder farene', [
          Q('Hvorfor kan et kolli med 1.4S likevel bli farlig?', 'Hvis kolliet blir skadet, f.eks. av brann, kan virkningen gå utenfor kolliet', ['Det kan det aldri', 'Fordi S betyr stor', 'Bare om vinteren'], 'S forutsetter at kolliet er helt.'),
          Q('Hva er den viktigste grunnen til at klassifiseringskoden har to deler?', 'Faregruppen sier hvor farlig det er, forenlighetsgruppen sier hva det kan lastes sammen med', ['For å gjøre det vanskelig', 'Det er bare historisk', 'For tollen'], 'To ulike typer informasjon.'),
          Q('Et kolli med eksplosiver er åpnet før du får det. Hva gjør du?', 'Tar kontakt med avsender – det kan påvirke klassifiseringen', ['Lukker det med teip', 'Tar det med', 'Kaster det'], 'Læreplanen: avsender skal kontaktes ved skadet eller åpnet kolli.'),
          Q('Hvilken faregruppe vil du være mest forsiktig med ved brann i nærheten?', '1.1', ['1.4', '1.6', 'Alle er like'], 'Masseeksplosjon gir størst virkning.')
        ]),
        { type: 'reflect', id: 't1-r1', nivaa: 3, tittel: 'Forklar klassifiseringskoden', q: 'Forklar hva kodene 1.1D, 1.3G og 1.4S betyr, og hva de har å si for føreren.', punkter: ['forklarer faregruppen i hver kode', 'forklarer forenlighetsgruppen', 'rangerer hvilken som er farligst', 'kobler koden til samlasting, kjøretøy eller merking'] },
        { type: 'voks', id: 't1-voks', tittel: 'Respekt uten frykt', tekst: ['Eksplosiver krever respekt. Men frykt gjør oss dårligere til å tenke klart.', 'Kunnskap er det som gjør at du kan være rolig og trygg.'], sporsmal: ['Hvordan påvirker frykt måten du jobber på?', 'Hva gjør deg trygg i en ny situasjon?'], handling: 'Lær deg tre klassifiseringskoder utenat og forklar dem for en medelev.' }
      ]
    },
    {
      id: 't2', lok: 'A-02', tittel: 'Merking og dokumenter for eksplosiver',
      kort: 'Faresedlene for klasse 1, merking av kjøretøyet og kontroll av lasten mot dokumentet.',
      bok: 'ADR 5.2.2, 5.3.1, 5.3.2 og 5.4.1.2.1',
      mal: ['kjenne igjen faresedlene for klasse 1 og informasjonen de gir', 'merke kjøretøy med eksplosiver riktig', 'kontrollere lasten mot transportdokumentet', 'vite hva du gjør med skadet eller åpnet kolli'],
      punkter: [
        'Fareseddel for 1.1, 1.2 og 1.3 er oransje med en <b>eksploderende bombe</b>. Faregruppe og forenlighetsgruppe står nederst, for eksempel «1.1D».',
        'Fareseddel for <b>1.4, 1.5 og 1.6</b> er oransje med tallet i stort, og forenlighetsgruppen nederst.',
        'Kjøretøy med kolli i klasse 1 skal ha <b>store faresedler på begge sider og bak</b>, og <b>oransje skilt foran og bak</b> (5.3.1 og 5.3.2).',
        'Transportdokumentet skal i tillegg vise <b>samlet nettomasse av eksplosivt stoff</b> (5.4.1.2.1).',
        'Kontroller at antall kolli, klassifiseringskoder og mengder stemmer med dokumentet før du kjører.',
        'Er et kolli <b>skadet eller åpnet</b>, skal avsender kontaktes – det kan endre klassifiseringen.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't2-flash', tittel: 'Begrepskort: merking klasse 1', kort: [
          ['Fareseddel 1', 'Oransje med eksploderende bombe. Koden (f.eks. 1.1D) står nederst.'], ['Fareseddel 1.4', 'Oransje med «1.4» i stort og forenlighetsgruppen nederst.'],
          ['Store faresedler', 'På sidene og bak når kjøretøyet frakter kolli i klasse 1.'], ['Nettomasse eksplosivt stoff', 'Skal stå i transportdokumentet for klasse 1.']
        ]},
        quiz('t2-q1', 1, 'Merking', [
          Q('Hva viser fareseddelen for 1.1, 1.2 og 1.3?', 'En eksploderende bombe på oransje bunn', ['En flamme på rød bunn', 'En hodeskalle', 'Et strålingssymbol'], 'Oransje med bombe.'),
          Q('Hvor står klassifiseringskoden på fareseddelen?', 'Nederst', ['Øverst', 'I midten', 'Den står ikke på'], 'For eksempel «1.1D» nederst.'),
          Q('Skal et kjøretøy med kolli i klasse 1 ha store faresedler?', 'Ja, på begge sider og bak', ['Nei', 'Bare foran', 'Bare på taket'], 'Se 5.3.1.'),
          Q('Hva skal transportdokumentet for eksplosiver vise i tillegg?', 'Samlet nettomasse av eksplosivt stoff', ['Prisen', 'Førerens adresse', 'Farge på emballasjen'], 'Se 5.4.1.2.1.'),
          Q('Hvordan ser fareseddelen for 1.4 ut?', 'Oransje med tallet 1.4 i stort', ['Rød med flamme', 'Hvit med hodeskalle', 'Gul med sirkel'], '1.4, 1.5 og 1.6 viser tallet.'),
          Q('Hvem kontakter du hvis et kolli med eksplosiver er åpnet?', 'Avsender', ['Mottaker', 'En kollega', 'Ingen'], 'Det kan påvirke klassifiseringen.')
        ]),
        tf('t2-tf', 2, 'Sant eller usant: kontroll', [
          ['Du skal kontrollere lasten mot transportdokumentet før avgang.', true, 'Antall, koder og mengder skal stemme.'],
          ['Oransje skilt kan sløyfes ved klasse 1 når du har store faresedler.', false, 'Både store faresedler og oransje skilt kreves.'],
          ['Et kolli med 1.4S er oransje med tallet 1.4.', true, 'Fareseddel 1.4.'],
          ['Et åpnet kolli kan sendes hvis det teipes igjen.', false, 'Avsender må kontaktes.']
        ]),
        quiz('t2-q2', 2, 'Kontroller lasten', [
          Q('Dokumentet sier 10 kolli 1.1D, men du teller 12. Hva gjør du?', 'Stopper og får avklart avviket med avsender før avgang', ['Kjører med 12', 'Lar 2 stå igjen uten å si fra', 'Endrer dokumentet selv'], 'Mengden påvirker kjøretøytype og sikring.'),
          Q('Hvorfor er nettomassen av eksplosivt stoff viktig?', 'Den avgjør blant annet kjøretøytype, tilsyn og hvor stor virkningen kan bli', ['Den er ikke viktig', 'Bare for prisen', 'Bare for vekten på bilen'], 'Se 7.5.5 og 8.5 S1.')
        ]),
        quiz('t2-q3', 3, 'Vurder', [
          Q('Hvorfor skal faresedlene vise både faregruppe og forenlighetsgruppe?', 'Nødetater og lastere må vite både hvor farlig det er og hva det kan stå sammen med', ['For pynt', 'Bare for toll', 'Det trengs ikke'], 'To typer informasjon.'),
          Q('Du har losset alt, men glemt å ta ned de store faresedlene. Hva er problemet?', 'Nødetatene kan tro at det er eksplosiver om bord og velge feil tiltak', ['Ingen problem', 'Det er bare stygt', 'Det gir bare bot'], 'Merkingen skal stemme med lasten.'),
          Q('Kunden vil at du skal ta med «noen ekstra esker» med fyrverkeri som ikke står i dokumentet. Hva svarer du?', 'Nei – alt farlig gods skal stå i dokumentet og være kontrollert', ['Ja, det er bare fyrverkeri', 'Ja, hvis det er lite', 'Ja, i førerhuset'], 'Udokumentert eksplosiv last er ulovlig og farlig.'),
          Q('Hva gjør du om et kolli lukter brent eller er varmt?', 'Stopper på trygt sted, holder avstand og varsler 110', ['Åpner det', 'Kjører raskere', 'Flytter det i førerhuset'], 'Følg skriftlige instruksjoner for fareseddel 1.')
        ]),
        { type: 'reflect', id: 't2-r1', nivaa: 3, tittel: 'Kontroll før avgang', q: 'Beskriv hvordan du kontrollerer en last med eksplosiver før avgang, og hva du gjør hvis noe ikke stemmer.', punkter: ['teller kolli og sjekker koder mot dokumentet', 'sjekker nettomasse eksplosivt stoff', 'sjekker at kolliene er hele', 'sjekker merking av kjøretøyet', 'kontakter avsender ved avvik'] },
        { type: 'voks', id: 't2-voks', tittel: 'Nøyaktighet er omsorg', tekst: ['Å telle og sjekke kan føles pirkete. Men med eksplosiver kan én feil få store følger.', 'Nøyaktighet er en måte å passe på andre.'], sporsmal: ['Hvor er du nøyaktig, og hvor slurver du?', 'Hva kan du lære av situasjoner der du var nøye?'], handling: 'Gjør en oppgave i dag ekstra nøye, og legg merke til hvordan det føles.' }
      ]
    },
    {
      id: 't3', lok: 'B-01', tittel: 'EX-kjøretøy, lasting og samlasting',
      kort: 'EX/II og EX/III, mengdegrenser, samlastingsforbud og regler for lasting og lossing.',
      bok: 'ADR 7.5.2.2, 7.5.5.2, 7.5.11 CV1, 9.1.3 og landtransportforskriften §§ 19–21',
      mal: ['vite at mengden eksplosiver bestemmer kjøretøytypen (EX/II eller EX/III)', 'bruke reglene for samlasting innenfor klasse 1', 'kjenne det norske forbudet mot samlasting av sprengstoff og tennere', 'kjenne reglene for lasting og lossing (CV1)'],
      punkter: [
        'Større mengder eksplosiver krever kjøretøy godkjent som <b>EX/II</b> eller <b>EX/III</b>. EX/III er det sterkeste. Mengdegrensene står i <b>7.5.5.2</b> – slå dem opp.',
        'EX-kjøretøy har <b>godkjenningssertifikat</b> (9.1.3) og <b>årlig kontroll hos Statens vegvesen</b>. EX-kjøretøy må fortsatt ha dieselmotor.',
        '<b>Samlasting</b> innenfor klasse 1 styres av forenlighetsgruppene (7.5.2.2). Samlasting med andre klasser styres av 7.5.2.1.',
        'I Norge er det <b>forbudt å laste sprengstoff og tennere sammen</b> (forskriften § 19).',
        '<b>CV1</b> (7.5.11): lasting og lossing på offentlig sted i tettbygd strøk krever særskilt tillatelse. Forskriften § 20 har norske lempelser.',
        'Transport av eksplosiver på <b>MEMU</b> krever i tillegg spesialisering tank.',
        'Det finnes egne begrensninger for klasse 1 på <b>ferjestrekninger</b> i Norge.'
      ],
      ndla: [L.forskrift, L.adr, L.svv],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't3-flash', tittel: 'Begrepskort: kjøretøy og lasting', kort: [
          ['EX/II', 'Kjøretøy godkjent for eksplosiver, for mellomstore mengder.'], ['EX/III', 'Kjøretøy godkjent for eksplosiver, for de største mengdene.'], ['7.5.5.2', 'Mengdegrenser per transportenhet for klasse 1.'],
          ['7.5.2.2', 'Samlasting innenfor klasse 1, styrt av forenlighetsgruppene.'], ['§ 19', 'Norsk forbud mot samlasting av sprengstoff og tennere.'], ['CV1', 'Regler for lasting og lossing av eksplosiver på offentlig sted.']
        ]},
        quiz('t3-q1', 1, 'Kjøretøy og samlasting', [
          Q('Hvilke kjøretøytyper er godkjent for større mengder eksplosiver?', 'EX/II og EX/III', ['FL og AT', 'MEMU og AT', 'Vanlig varebil'], 'Se 9.1.1.2 og 7.5.5.2.'),
          Q('Hvor finner du mengdegrensene for eksplosiver per transportenhet?', '7.5.5.2', ['1.1.3.6 bare', '8.1.4', '3.4.1'], 'Tabellen i 7.5.5.2.'),
          Q('Hva er forbudt i Norge etter forskriften § 19?', 'Å laste sprengstoff og tennere sammen', ['Å kjøre om natta', 'Å ha to førere', 'Å bruke diesel'], 'Nasjonalt forbud.'),
          Q('Hvilken avdeling i ADR styrer samlasting innenfor klasse 1?', '7.5.2.2', ['5.4.1', '8.6', '1.8.3'], 'Forenlighetsgruppene.'),
          Q('Hva kreves for lasting og lossing av eksplosiver på offentlig sted i tettbygd strøk?', 'Særskilt tillatelse (CV1)', ['Ingenting', 'Bare at det er dagslys', 'Bare at bilen er rengjort'], 'Se 7.5.11 CV1 og forskriften § 20.'),
          Q('Hvor ofte kontrolleres et EX-kjøretøy hos Statens vegvesen?', 'Hvert år', ['Hvert 5. år', 'Aldri', 'Hver måned'], 'Årlig kontroll og godkjenningssertifikat (9.1.3).')
        ]),
        tf('t3-tf', 2, 'Sant eller usant: lasting', [
          ['EX/III er godkjent for større mengder enn EX/II.', true, 'EX/III er den strengeste kjøretøytypen.'],
          ['Tennere og sprengstoff kan lastes sammen hvis kolliene er solide.', false, 'Forbudt i Norge etter § 19.'],
          ['Et EX-kjøretøy kan ha elektrisk drift etter ADR 2025.', false, 'DSB skriver at EX-kjøretøy fortsatt må ha diesel.'],
          ['Fører av MEMU med eksplosiver trenger også spesialisering tank.', true, 'Se læreplanen.']
        ]),
        quiz('t3-q2', 2, 'Planlegg lasten', [
          Q('Du skal frakte en større mengde 1.1D. Hva sjekker du for å velge kjøretøy?', 'Mengdegrensene i 7.5.5.2 for faregruppen', ['Bare hva som er ledig', 'Bare drivstoffet', 'Bare førerkortet'], 'Mengde og faregruppe bestemmer EX-typen.'),
          Q('En kunde vil ha sprengstoff og sprengkapsler levert i samme bil. Hva gjør du?', 'Avviser samlastingen og planlegger to transporter', ['Legger dem i hver sin ende', 'Legger kapslene i førerhuset', 'Pakker dem i samme kasse'], 'Forbudt i Norge etter § 19.')
        ]),
        quiz('t3-q3', 3, 'Vurder', [
          Q('Hvorfor er det forbudt å laste sprengstoff og tennere sammen?', 'Tennerne kan sette i gang sprengstoffet ved et uhell – virkningen blir mye større', ['Fordi de er dyre', 'Fordi de veier mye', 'Det er tilfeldig'], 'Tennmiddel + sprengstoff = full virkning.'),
          Q('Hvorfor krever lossing av eksplosiver på offentlig sted tillatelse?', 'Mange mennesker kan bli rammet ved et uhell', ['For å få betalt', 'Fordi det bråker', 'Det er bare formalitet'], 'Beskytte allmennheten.'),
          Q('Du har EX/II, men lasten er over grensen for EX/II. Hva er riktig?', 'Redusere lasten eller bruke EX/III', ['Kjøre likevel', 'Kjøre om natta', 'Dele lasten mellom bil og tilhenger'], 'Grensen gjelder per transportenhet.'),
          Q('Hvorfor gjelder egne regler for eksplosiver på ferje?', 'Brann eller eksplosjon om bord kan ramme mange og er vanskelig å komme unna', ['For å spare plass', 'For toll', 'Det gjør det ikke'], 'Ferjestrekninger er en del av riksvegnettet med egne begrensninger.')
        ]),
        { type: 'reflect', id: 't3-r1', nivaa: 3, tittel: 'Planlegg transporten', q: 'En entreprenør bestiller sprengstoff (1.1D) og sprengkapsler (1.1B) til et anlegg. Beskriv hvordan du planlegger transporten.', punkter: ['to transporter på grunn av § 19', 'slår opp mengdegrenser i 7.5.5.2', 'velger riktig EX-kjøretøy', 'sjekker CV1 for lossing', 'tenker på sikring og tilsyn'] },
        { type: 'voks', id: 't3-voks', tittel: 'Si nei til kunden', tekst: ['Det er ikke lett å si nei til en kunde. Men noen ganger er nei det eneste riktige svaret.', 'Et godt nei forklarer hvorfor, og tilbyr en løsning.'], sporsmal: ['Når har du sagt nei, og det var riktig?', 'Hvordan kan du si nei uten å miste kunden?'], handling: 'Øv på: «Det kan jeg ikke gjøre, fordi … Men jeg kan …»' }
      ]
    },
    {
      id: 't4', lok: 'B-02', tittel: 'Tilsyn, sikring og uhell med eksplosiver',
      kort: 'Tilleggsbestemmelsene i S1, farlig gods med høy risiko, sikringsplan og tiltak ved brann.',
      bok: 'ADR 1.10.3, 8.4, 8.5 S1 og skriftlige instruksjoner',
      mal: ['kjenne tilleggsbestemmelsene i 8.5 S1', 'forklare krav om sikringsplan for farlig gods med høy risiko', 'vite hva du gjør ved tap eller forsvinning av eksplosiver', 'handle riktig ved brann nær eller i en last med eksplosiver'],
      punkter: [
        '<b>8.5 S1</b> har tilleggsbestemmelser for klasse 1, blant annet om opplæring, tilsyn med kjøretøyet og forbud mot røyking og åpen ild.',
        'Kjøretøy med eksplosiver over visse mengder skal ha <b>tilsyn</b> når de står parkert (8.4 og S1). Slå opp grensene.',
        'Mange eksplosiver er <b>farlig gods med høy risiko</b> (1.10.3.1). Da kreves <b>sikringsplan</b> med ansvar, rutiner og varsling.',
        'Ved <b>tap eller forsvinning</b> av eksplosiver skal du varsle straks etter sikringsplanen – og politiet.',
        'Skriftlige instruksjoner for fareseddel 1: eksplosiver kan gi masseeksplosjon, splinter, kraftig brann og trykk. <b>Søk dekning, men hold deg unna vinduer.</b>',
        'Ved brann som kan nå lasten: <b>ikke prøv å slokke</b> – evakuer, hold stor avstand og varsle 110.'
      ],
      ndla: [L.adr, L.plan, L.forskrift],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't4-flash', tittel: 'Begrepskort: sikring og uhell', kort: [
          ['8.5 S1', 'Tilleggsbestemmelser for transport av eksplosiver.'], ['Tilsyn', 'Kjøretøyet skal passes på når det står parkert.'], ['Sikringsplan', 'Plan for å hindre tyveri og misbruk av gods med høy risiko.'],
          ['Tap av gods', 'Skal varsles straks etter sikringsplanen og til politiet.'], ['Søk dekning', 'Tiltak ved fare for eksplosjon – hold deg unna vinduer.']
        ]},
        quiz('t4-q1', 1, 'Tilsyn og uhell', [
          Q('Hvor står tilleggsbestemmelsene for eksplosiver?', '8.5 S1', ['3.4', '5.4.3', '1.1.3.6'], 'S1 gjelder klasse 1.'),
          Q('Hva kreves for farlig gods med høy risiko?', 'Sikringsplan', ['Ekstra hjul', 'Grønt skilt', 'Ingenting'], 'Se 1.10.3.2.'),
          Q('Hva gjør du hvis et kolli med eksplosiver forsvinner?', 'Varsler straks etter sikringsplanen og til politiet', ['Leter litt og glemmer det', 'Sier ingenting', 'Kjøper nytt'], 'Tap skal varsles.'),
          Q('Hva sier skriftlige instruksjoner om dekning ved fare for eksplosjon?', 'Søk dekning, men hold deg unna vinduer', ['Stå ved vinduet for å se', 'Gå nærmere', 'Legg deg ved bilen'], 'Trykkbølge kan knuse glass.'),
          Q('Skal du prøve å slokke brann som kan nå en last med eksplosiver?', 'Nei – evakuer og hold stor avstand', ['Ja, alltid', 'Ja, med vann', 'Ja, med pulver'], 'Faren for eksplosjon er for stor.'),
          Q('Hva krever ofte S1 når kjøretøyet står parkert med større mengder?', 'Tilsyn', ['At motoren går', 'At dørene står åpne', 'At skiltene tas ned'], 'Se 8.4 og S1.')
        ]),
        tf('t4-tf', 2, 'Sant eller usant: sikring', [
          ['Du kan fortelle venner hvor du kjører med eksplosiver i dag.', false, 'Informasjon om eksplosiver kan misbrukes.'],
          ['Røyking og åpen ild er forbudt ved transport av eksplosiver.', true, 'Se S1 og 8.3.5.'],
          ['En liten brann i dekket på en EX-bil kan du alltid slokke selv.', false, 'Vurder alltid om brannen kan nå lasten – da evakuer.'],
          ['Sikringsplanen sier hvem som skal varsles ved sikringshendelser.', true, 'Varsling er en del av planen.']
        ]),
        quiz('t4-q2', 2, 'Handle', [
          Q('Du må ta en pause, og lasten krever tilsyn. Hva gjør du?', 'Parkerer på sikret sted eller sørger for at noen har tilsyn', ['Låser og går på kafé', 'Parkerer i et boligfelt', 'Lar dørene stå åpne'], 'Se 8.4.'),
          Q('Det brenner i motorrommet på en EX-bil med 1.1D. Hva gjør du?', 'Evakuerer, holder folk unna og varsler 110 – fare for eksplosjon', ['Slokker og kjører videre', 'Åpner lasterommet', 'Venter ved bilen'], 'Brann nær eksplosiver: hold stor avstand.')
        ]),
        quiz('t4-q3', 3, 'Vurder', [
          Q('Hvorfor er eksplosiver ofte farlig gods med høy risiko?', 'De kan misbrukes til angrep som gir mange skadde eller døde', ['Fordi de er dyre', 'Fordi de er tunge', 'Fordi de er sjeldne'], 'Se 1.10.3.'),
          Q('Hvorfor skal du holde deg unna vinduer ved fare for eksplosjon?', 'Trykkbølgen kan knuse glass og gi alvorlige kutt', ['For å ikke bli sett', 'For å holde varmen', 'Det spiller ingen rolle'], 'Glassplinter er en stor fare.'),
          Q('Hva er det viktigste du gjør hvis noen prøver å stjele fra lasten?', 'Ikke sette deg selv i fare, men varsle politiet og følge sikringsplanen', ['Slåss med tyven', 'Kjøre etter', 'Se bort'], 'Egen sikkerhet og rask varsling.'),
          Q('Hvorfor krever ADR egen opplæring for eksplosiver?', 'Farene og reglene er spesielle, og konsekvensene ved feil er svært store', ['For at kurs skal selge', 'Det gjør den ikke', 'Bare for EX/III'], 'Spesialisering klasse 1.')
        ]),
        { type: 'reflect', id: 't4-r1', nivaa: 3, tittel: 'Lag en hendelsesplan', q: 'Beskriv hva du gjør hvis det begynner å brenne i bremsene på et EX-kjøretøy med eksplosiver på en landeveg.', punkter: ['stopper trygt unna bebyggelse', 'vurderer om brannen kan nå lasten', 'evakuerer og holder folk unna', 'søker dekning unna vinduer', 'varsler 110 med presise opplysninger'] },
        { type: 'voks', id: 't4-voks', tittel: 'Mot til å trekke seg unna', tekst: ['Å trekke seg unna kan føles feigt. Men ved eksplosiver er det det modigste og klokeste du kan gjøre.', 'Det handler om å ta vare på liv – også ditt eget.'], sporsmal: ['Hva gjør at folk går nærmere når de burde gå unna?', 'Hvordan kan du få andre til å holde avstand?'], handling: 'Øv på: «Alle sammen, gå unna – nå!»' }
      ]
    }
  ]
});
})();
