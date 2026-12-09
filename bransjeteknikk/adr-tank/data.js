/* ADR spesialisering tank – egenprodusert læringsinnhold (valgfritt tillegg til ADR grunnkurs).
   Faglig grunnlag: ADR/RID 2025 og DSBs «Læreplan ADR-kompetansebevis», kapittel 5 (tanktransport).
   OPPDATERING ved ADR 2027: kontroller 8.2.1.3, 4.3.2.2.4, 5.3.1, 5.3.2.1, 6.8.2.4, 8.5 S2 og 9.1.3.
   Alt ligger inne i en funksjon slik at prøvesiden kan laste flere ADR-deler samtidig. */
(() => {
const DSB_ADR = 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/';
const DSB_PLAN = 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/lareplan-adr-kompetansebevis/';
const L = {
  adr: ['ADR/RID 2025 og skriftlige instruksjoner', DSB_ADR, 'DSB'],
  plan: ['Læreplan ADR-kompetansebevis (kapittel 5: tank)', DSB_PLAN, 'DSB'],
  svv: ['Transport av farlig gods – kjøretøy', 'https://www.vegvesen.no/nn/koyretoy/yrkestransport/farlig-gods/', 'Statens vegvesen'],
  prove: ['Teoriprøve ADR', 'https://www.vegvesen.no/forerkort/ta-forerkort/teoriprove/adr-teoriprove/', 'Statens vegvesen']
};
const Q = (q, ok, feil, f) => { const a = feil.slice(); const r = (q.length * 7 + ok.length) % (feil.length + 1); a.splice(r, 0, ok); return { q, a, r, f }; };
const quiz = (id, nivaa, tittel, sp) => ({ type: 'quiz', id, nivaa, tittel, sp });
const tf = (id, nivaa, tittel, ps) => ({ type: 'tf', id, nivaa, tittel, ps });

const S = 'font-family="Inter,system-ui,sans-serif"';
const SVG_TANK = `<svg viewBox="0 0 600 220" ${S} role="img" aria-label="Tank sett fra siden, delt i tre tankrom med skvalpeskott. Væsken skvalper mot fronten ved bremsing">
  <rect width="600" height="220" fill="#ffffff"/>
  <rect x="40" y="40" width="520" height="120" rx="60" fill="#e8eef3" stroke="#333" stroke-width="4"/>
  <path d="M60 110 Q 150 95 200 70 L 200 155 L 60 155 Z" fill="#7fb3e0"/>
  <path d="M215 120 L 385 120 L 385 155 L 215 155 Z" fill="#7fb3e0"/>
  <path d="M400 125 L 540 125 L 540 140 Q 540 155 525 155 L 400 155 Z" fill="#7fb3e0"/>
  <line x1="207" y1="42" x2="207" y2="158" stroke="#333" stroke-width="4"/>
  <line x1="392" y1="42" x2="392" y2="158" stroke="#333" stroke-width="4"/>
  <line x1="300" y1="55" x2="300" y2="145" stroke="#555" stroke-width="3" stroke-dasharray="8 6"/>
  <text x="60" y="30" font-size="15" fill="#333">← kjøreretning: væsken skyves fram ved bremsing</text>
  <text x="215" y="190" font-size="15" fill="#333">skillevegger mellom tankrom · stiplet = skvalpeskott</text>
</svg>`;

TLL.registrer({
  id: 'adr-tank',
  fag: 'Bransjeteknikk',
  kortnavn: 'ADR tank',
  kortTittel: 'Tank – valgfri spesialisering',
  oppsett: 'fokus',
  nr: 'ADR-T',
  tittel: 'Spesialisering: transport i tank (valgfri)',
  ingress: 'Dette er et valgfritt tillegg til ADR grunnkurs – det er ikke en del av prøven i klassen. Her lærer du det som trengs for å kjøre farlig gods i tank: tankene, stabilitet, fylling og tømming, merking og uhell.',
  ressursomrade: 'bransjeteknikk',
  kompetansemal: [
    { kode: 'TOL02-01 · KV426', tekst: 'gjøre rede for innholdet i forskrift om landtransport av farlig gods og bruke dette til å planlegge transport av farlig gods i ulike klasser' },
    { kode: 'TOL02-01 · KV426', tekst: 'gjøre rede for rutiner og konsekvenser knyttet til uhell ved håndtering av farlig gods' }
  ],
  ressurser: { presentasjon: 'dokumenter/adr-tank-2025-lysark.pptx', laerebok: 'ADR/RID 2025 – del 4, 6.8, 8 og 9', arbeidsbok: '', ndlaEmne: DSB_ADR, ndlaEmneTag: 'DSB', ndlaEmneNavn: 'ADR/RID 2025 hos DSB', ordliste: DSB_PLAN, ordlisteTag: 'DSB', ordlisteNavn: 'Læreplan ADR-kompetansebevis hos DSB' },
  fastePoster: { avatarvideo: 'kommer', spill: 'kommer', ovelsesbank: false },
  exitTicket: ['Hvorfor er en halvfull tank vanskeligere å kjøre enn en full?', 'Hva gjør du hvis det begynner å renne over under fylling?', 'Hva har du lært i dag, og hva er du fortsatt usikker på?'],
  tilleggsdeler: {
    overskrift: 'Resten av ADR',
    undertekst: 'Grunnkurset er obligatorisk',
    tekst: 'Spesialiseringen bygger på <b>grunnkurset</b>. Har du ikke tatt det ennå, start der.',
    kort: [
      { merke: 'GRUNN', tag: 'Obligatorisk', tittel: 'ADR grunnkurs', tekst: 'Det alle må kunne før ADR-prøven.', href: '../adr/' },
      { merke: 'KL 1', tag: 'Valgfritt', tittel: 'ADR klasse 1 – eksplosiver', tekst: 'Faregrupper, EX-kjøretøy og sikringsplan.', href: '../adr-klasse1/' },
      { merke: 'KL 7', tag: 'Valgfritt', tittel: 'ADR klasse 7 – radioaktivt', tekst: 'Stråling, transportindeks og varsling.', href: '../adr-klasse7/' }
    ]
  },
  fotnote: 'ADR tank (valgfri spesialisering) · Læringsstøtte bygget på ADR/RID 2025 og DSBs læreplan. Det er ikke et godkjent ADR-kurs. Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a>.',
  temaer: [
    {
      id: 't1', lok: 'A-01', tittel: 'Tanker, tankkjøretøy og godkjenning',
      kort: 'Hva som regnes som tank, kjøretøytypene FL og AT, tankskiltet og kontrollene.',
      bok: 'ADR 1.2.1, 6.8.2.4, 6.8.2.5, 8.2.1.3, 9.1.1.2 og 9.1.3',
      mal: ['forklare hva tank, tankcontainer, MEGC, batterikjøretøy, slamsuger og MEMU er', 'vite når føreren må ha ADR-kompetansebevis for tank', 'kjenne kravene til godkjenningssertifikat og tankkontroller', 'forstå hva tankskiltet og tankkoden forteller'],
      punkter: [
        'Du trenger <b>spesialisering tank</b> når du kjører fast tank eller løstank over <b>1 m³</b>, batterikjøretøy over 1 m³, eller tankcontainer, multimodal tank eller MEGC over <b>3 m³</b> hver (8.2.1.3).',
        'Begreper: <b>tankcontainer</b> (tank i container-ramme), <b>MEGC</b> (flere gassbeholdere koblet sammen), <b>batterikjøretøy</b> (gassbeholdere fast på kjøretøyet), <b>slamsuger</b> (tank for avfall, 4.5), <b>MEMU</b> (mobil enhet som lager sprengstoff).',
        'Tankkjøretøy er godkjent som <b>FL</b> (brannfarlige væsker med flammepunkt inntil 60 °C og brannfarlige gasser) eller <b>AT</b> (andre stoffer). Godkjenningssertifikatet fornyes ved <b>årlig kontroll hos Statens vegvesen</b> (9.1.3).',
        'Tanken skal ha <b>periodisk kontroll minst hvert 6. år</b> og <b>mellomliggende kontroll minst hvert 3. år</b> (6.8.2.4). Kontroll med innvendig inspeksjon krever at tanken er tom og rengjort.',
        '<b>Tankskiltet</b> (6.8.2.5) viser blant annet godkjenningsnummer, produsent, volum, prøvetrykk og dato for siste kontroll. Godkjenningssertifikatet for tanken viser hvilke stoffer den er godkjent for.',
        '<b>Tankkoden</b> starter med en bokstav: L væske, S fast stoff, C komprimert gass, P flytende gass, R nedkjølt flytende gass.',
        'Føreren skal se etter <b>åpenbare feil, lekkasjer, sprekker</b> og manglende utstyr før kjøring. Les 4.3.2.3.7 om hva som gjelder for tank som har passert kontrolldatoen.'
      ],
      ndla: [L.plan, L.svv, L.adr],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't1-flash', tittel: 'Begrepskort: tank', kort: [
          ['Fast tank', 'Tank som er bygget fast på kjøretøyet (tankbil).'], ['Løstank', 'Tank som kan tas av kjøretøyet, men ikke er en tankcontainer.'], ['Tankcontainer', 'Tank i ramme som en container.'],
          ['MEGC', 'Flere gassbeholdere koblet sammen i én enhet.'], ['Batterikjøretøy', 'Kjøretøy med gassbeholdere koblet sammen og bygget fast.'], ['Slamsuger', 'Tank for transport av farlig avfall, med egne regler i 4.5.'],
          ['MEMU', 'Mobil enhet for produksjon av eksplosiver.'], ['FL', 'Kjøretøytype for brannfarlige væsker og gasser.'], ['AT', 'Kjøretøytype for andre stoffer i tank.'], ['Tankkode', 'Kode som viser hva tanken er bygget for, f.eks. L for væske.']
        ]},
        quiz('t1-q1', 1, 'Kjenn tanken', [
          Q('Når må du ha ADR-spesialisering tank for en fast tank?', 'Når tanken er over 1 m³', ['Alltid ved farlig gods', 'Når tanken er over 10 m³', 'Bare for gass'], 'Se 8.2.1.3.'),
          Q('Hva er en MEGC?', 'Flere gassbeholdere koblet sammen i én enhet', ['En liten kanne', 'En tankbil for diesel', 'Et slokkeapparat'], 'Multiple-element gas container.'),
          Q('Hvilken kjøretøytype brukes for bensin i tank?', 'FL', ['AT', 'EX/II', 'MEMU'], 'FL for brannfarlige væsker med lavt flammepunkt og brannfarlige gasser.'),
          Q('Hvor ofte skal tankkjøretøyet til årlig kontroll hos Statens vegvesen?', 'Hvert år', ['Hvert 6. år', 'Hvert 3. år', 'Aldri'], 'Godkjenningssertifikatet gjelder i inntil ett år.'),
          Q('Hva betyr L først i tankkoden?', 'Tank for væske', ['Tank for gass', 'Tank for fast stoff', 'Lett tank'], 'L = liquid, væske.'),
          Q('Hvor ofte skal tanken ha periodisk kontroll?', 'Minst hvert 6. år', ['Hvert år', 'Hvert 10. år', 'Bare når den lekker'], 'Periodisk kontroll minst hvert 6. år, mellomliggende minst hvert 3. år.')
        ]),
        tf('t1-tf', 2, 'Sant eller usant: tank og kontroller', [
          ['En tankcontainer på 2 m³ krever spesialisering tank.', false, 'For tankcontainere gjelder grensen over 3 m³.'],
          ['Tanken må være tom og rengjort når kontrollen har innvendig inspeksjon.', true, 'Ellers kan kontrolløren ikke inspisere innsiden trygt.'],
          ['Godkjenningssertifikatet for tanken viser hvilke stoffer tanken er godkjent for.', true, 'Les det før du fyller et nytt stoff.'],
          ['Det er bare kontrollørens ansvar å se etter lekkasjer.', false, 'Føreren skal se etter åpenbare feil, lekkasjer og sprekker.']
        ]),
        quiz('t1-q2', 2, 'Bruk papirene', [
          Q('Du skal fylle et nytt stoff. Hvor ser du om tanken er godkjent for det?', 'I godkjenningssertifikatet for tanken', ['På oransje skilt', 'I CMR-fraktbrevet', 'På slokkeapparatet'], 'Sertifikatet og tankkoden viser hva tanken kan brukes til.'),
          Q('Du ser en sprekk ved en sveis på tanken. Hva gjør du?', 'Melder fra og kjører ikke før tanken er kontrollert', ['Kjører forsiktig', 'Maler over den', 'Fyller bare halvfull'], 'Åpenbare feil skal stoppes.')
        ]),
        quiz('t1-q3', 3, 'Vurder tanken', [
          Q('Hvorfor har tanker både periodiske og mellomliggende kontroller?', 'Materialtretthet, slitasje og korrosjon utvikler seg over tid og må oppdages før de gir lekkasje', ['For å tjene penger', 'Fordi tanker byttes ofte', 'Det er tilfeldig'], 'Langvarig påkjenning kan gi sprekker.'),
          Q('En AT-tankbil skal kjøre bensin. Hva er problemet?', 'Bensin krever FL-kjøretøy', ['Ingen problemer', 'AT er bare for gass', 'Bensin krever EX/III'], 'Brannfarlige væsker med lavt flammepunkt krever FL.'),
          Q('Hva er riktig om MEMU?', 'Det er en mobil enhet som lager eksplosiver – føreren trenger både tank og klasse 1', ['Det er en vanlig tankbil', 'Det er en containertype', 'Det er en tanktest'], 'Læreplanen sier at MEMU krever spesialisering tank i tillegg til klasse 1.'),
          Q('Tankskiltet viser at siste kontroll var for 7 år siden. Hva tenker du?', 'Periodisk kontroll er for gammel – sjekk 4.3.2.3.7 og transportøren før fylling', ['Det er i orden', 'Tanken kan fylles uten videre', 'Det gjelder bare gass'], 'Periodisk kontroll minst hvert 6. år.')
        ]),
        { type: 'reflect', id: 't1-r1', nivaa: 3, tittel: 'Morgenkontroll av tankbilen', q: 'Beskriv hva du kontrollerer på tankbilen og papirene før første tur. Bruk minst tre ADR-henvisninger.', punkter: ['godkjenningssertifikat (9.1.3)', 'tankkontroller og tankskilt (6.8.2.4–6.8.2.5)', 'lekkasjer, sprekker, ventiler og lokk', 'utstyr og slokkeapparater (8.1.4–8.1.5)', 'eget kompetansebevis for tank (8.2.1.3)'] },
        { type: 'voks', id: 't1-voks', tittel: 'Kjenn verktøyet ditt', tekst: ['En tankbil er et avansert verktøy. Den som kjører den, må kjenne den – ikke bare kunne kjøre den.', 'Nysgjerrighet på hvordan ting virker, gjør deg tryggere.'], sporsmal: ['Hva vet du lite om på kjøretøyene du bruker?', 'Hvem kan du spørre?'], handling: 'Finn én ting på en tankbil (eller et bilde) du ikke vet hva er, og finn ut av det.' }
      ]
    },
    {
      id: 't2', lok: 'A-02', tittel: 'Stabilitet og kjøring med flytende last',
      kort: 'Fyllingsgrad, skvalpeskott, tyngdepunkt, bremser og BLEVE.',
      bok: 'ADR 4.3.2.2 og DSBs læreplan 5.1',
      mal: ['forklare hvordan flytende last påvirker stabiliteten', 'kjenne regelen om fyllingsgrad for tanker uten skvalpeskott', 'forklare årsaker til bremsesvikt og varmgang', 'forklare hva en BLEVE er'],
      punkter: [
        'Flytende last <b>skvalper</b>: ved bremsing presses væsken fram, i svinger ut til siden. Det kan gi velt og lengre bremselengde.',
        '<b>Skvalpeskott</b> og <b>skillevegger</b> deler tanken i mindre rom og demper bevegelsen.',
        'Tanker for væske som ikke er delt i rom på <b>høyst 7500 liter</b>, skal være fylt <b>minst 80 %</b> eller <b>høyst 20 %</b> (4.3.2.2.4). Halvfull tank gir mest skvalping.',
        'Tanken skal aldri fylles over den <b>største fyllingsgraden</b>. Væsken utvider seg når den blir varm.',
        'Høy tank gir <b>høyt tyngdepunkt</b>. Kjør rolig i svinger og rundkjøringer, og hold avstand.',
        '<b>Varmgang i bremsene</b> kan gi bremsesvikt og brann. Bruk motorbrems i lange nedoverbakker.',
        '<b>BLEVE</b> (boiling liquid expanding vapour explosion): en trykktank med flytende gass, f.eks. propan, blir varmet opp av brann, trykket stiger og tanken revner med kraftig eksplosjon og ildkule. Hold stor avstand ved brann nær gasstank.'
      ],
      figur: { svg: SVG_TANK, tekst: 'Tank delt i tankrom med skvalpeskott. Ved bremsing presses væsken framover – jo mer fri væske, desto større kraft.' },
      ndla: [L.plan, L.adr],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't2-flash', tittel: 'Begrepskort: stabilitet', kort: [
          ['Skvalping', 'Væsken bølger i tanken når farten eller retningen endres.'], ['Skvalpeskott', 'Plate i tanken som demper bølgene.'], ['Fyllingsgrad', 'Hvor mange prosent av tanken som er fylt.'],
          ['80/20-regelen', 'Tank uten oppdeling i rom på høyst 7500 L: fyll minst 80 % eller høyst 20 %.'], ['Tyngdepunkt', 'Punktet der vekten «samler seg». Høyt tyngdepunkt gir større veltefare.'], ['BLEVE', 'Eksplosjon når en oppvarmet trykktank med flytende gass revner.']
        ]},
        quiz('t2-q1', 1, 'Flytende last', [
          Q('Hva skjer med væsken i tanken når du bremser?', 'Den presses fram mot fronten', ['Den står stille', 'Den presses bakover', 'Den fordamper'], 'Skvalping fram ved bremsing.'),
          Q('Hva er hensikten med skvalpeskott?', 'Dempe bevegelsen til væsken', ['Gjøre tanken lettere', 'Kjøle væsken', 'Øke fyllingsgraden'], 'Mindre bølger gir bedre stabilitet.'),
          Q('Hvilken fyllingsgrad gir mest skvalping?', 'Rundt halvfull', ['Helt full', 'Helt tom', 'Det er ingen forskjell'], 'Mest fri overflate når tanken er halvfull.'),
          Q('Hva er en BLEVE?', 'Eksplosjon når en oppvarmet trykktank med flytende gass revner', ['En type ventil', 'En tankkode', 'En kjøretøytype'], 'Typisk med propan eller annen flytende gass.'),
          Q('Hva kan varmgang i bremsene føre til?', 'Bremsesvikt og brann', ['Bedre bremser', 'Lavere drivstofforbruk', 'Ingenting'], 'Bruk motorbrems i lange bakker.'),
          Q('Hvorfor skal tanken ikke fylles helt til topps?', 'Væsken utvider seg når den blir varm', ['For å spare penger', 'For at den skal skvalpe', 'Det er bare tradisjon'], 'Største fyllingsgrad gir plass til utvidelse.')
        ]),
        tf('t2-tf', 2, 'Sant eller usant: stabilitet', [
          ['En tank uten oppdeling i rom på høyst 7500 L kan fylles 50 %.', false, 'Den skal være minst 80 % eller høyst 20 % fylt (4.3.2.2.4).'],
          ['Høyt tyngdepunkt øker veltefaren i svinger.', true, 'Kjør rolig i svinger og rundkjøringer.'],
          ['Motorbrems i lange nedoverbakker reduserer faren for varmgang i bremsene.', true, 'Det avlaster driftsbremsene.'],
          ['En BLEVE kan bare skje med diesel.', false, 'BLEVE gjelder trykktanker med flytende gass, f.eks. propan.']
        ]),
        quiz('t2-q2', 2, 'Kjør trygt', [
          Q('Du har levert halvparten av lasten fra et stort tankrom uten skvalpeskott. Hva bør du tenke på?', 'Væsken skvalper mer nå – kjør roligere og bremse tidligere', ['Ingenting', 'Kjør fortere fordi tanken er lettere', 'Fyll med vann'], 'Delvis fylt tank er mest ustabil.'),
          Q('En rundkjøring nærmer seg, og tanken er delvis fylt. Hva gjør du?', 'Senker farten i god tid og kjører jevnt gjennom', ['Bremser hardt i rundkjøringen', 'Kjører fort for å komme seg gjennom', 'Svinger brått'], 'Jevn kjøring reduserer sideveis skvalping.')
        ]),
        quiz('t2-q3', 3, 'Vurder risiko', [
          Q('Brann har startet ved en propantankbil. Hva er riktig?', 'Evakuere og holde stor avstand – fare for BLEVE', ['Prøve å slokke tanken selv', 'Kjøre bilen bort fra brannen', 'Åpne ventilene'], 'Hold avstand og varsle 110.'),
          Q('Hvorfor kan bremselengden bli lengre med flytende last?', 'Væsken som skvalper fram, skyver på kjøretøyet', ['Fordi væsken er lett', 'Fordi dekkene blir våte', 'Det blir den ikke'], 'Skvalpekraft virker mot bremsingen.'),
          Q('Kunden vil ha 9000 L levert fra et tankrom på 15 000 L uten skvalpeskott. Hvorfor er det et problem?', 'Tanken blir 60 % fylt – i strid med 80/20-regelen', ['Det er ikke et problem', 'Fordi 9000 L er for lite til å levere', 'Fordi tanken blir for tung'], '60 % ligger mellom 20 og 80 %.'),
          Q('Hva er det tryggeste tiltaket i en lang nedoverbakke med full tank?', 'Lavt gir og motorbrems, jevn fart', ['Fri og bremsing hele veien', 'Høy fart for å komme fort ned', 'Bremse bare på slutten'], 'Unngå varmgang i bremsene.')
        ]),
        { type: 'reflect', id: 't2-r1', nivaa: 3, tittel: 'Forklar stabiliteten', q: 'Forklar en ny kollega hvorfor en delvis fylt tankbil er vanskeligere å kjøre enn en full, og hvilke regler og kjøreteknikker som hjelper.', punkter: ['skvalping ved bremsing og i svinger', 'skvalpeskott og tankrom', '80/20-regelen i 4.3.2.2.4', 'høyt tyngdepunkt og veltefare', 'jevn kjøring, god avstand og motorbrems'] },
        { type: 'voks', id: 't2-voks', tittel: 'Tålmodighet på vegen', tekst: ['Med tankbil kan du ikke kjøre som med personbil. Andre trafikanter forstår ikke alltid hvorfor du kjører rolig.', 'Å kjøre etter lasten – ikke etter køen bak deg – er profesjonelt.'], sporsmal: ['Hvordan reagerer du når noen presser deg i trafikken?', 'Hva hjelper deg å holde roen?'], handling: 'Legg merke til hvordan du kjører neste gang noen kjører tett bak deg.' }
      ]
    },
    {
      id: 't3', lok: 'B-01', tittel: 'Fylling, tømming og overfylling',
      kort: 'Fyllerens og losserens plikter, statisk elektrisitet, sikre rutiner og tiltak ved overfylling.',
      bok: 'ADR 1.4.3.3, 1.4.3.7, 4.3, 7.5.10, 8.3.6 og 8.5 S2',
      mal: ['kjenne pliktene til fyller og losser', 'forklare forholdsregler mot statisk elektrisitet', 'følge sikre rutiner ved fylling og tømming', 'vite vanlige årsaker til overfylling og hva du gjør ved overfylling'],
      punkter: [
        '<b>Fylleren</b> skal blant annet kontrollere at tanken og utstyret er i orden, at tanken er godkjent for stoffet, ikke fylle over største fyllingsgrad og kontrollere at lokk og ventiler er lukket og tette etter fylling (1.4.3.3).',
        '<b>Losseren</b> skal blant annet kontrollere at riktig gods losses, og at ventiler og lokk er lukket etter tømming (1.4.3.7).',
        '<b>Statisk elektrisitet</b> kan gi gnister som antenner damp. FL-kjøretøy skal <b>jordes</b> før fylling og tømming (7.5.10 og del 9).',
        '<b>Motoren skal være av</b> under fylling og tømming, med mindre den driver pumpen (8.3.6). På FL-kjøretøy er <b>drivstoffbasert tilleggsvarme</b> forbudt under lasting og lossing (8.5 S2).',
        'Noen brannfarlige væsker og gasser har <b>begrenset påfyllingshastighet</b> for å hindre statisk oppladning.',
        'Vanlige årsaker til <b>overfylling</b>: feil tankrom valgt, feil mengde bestilt, svikt i nivåvarsler eller at føreren går fra fyllingen.',
        'Ved overfylling: <b>stopp pumpen</b> (nødstopp), hold deg unna dampen, unngå tennkilder, varsle etter anleggets rutine og 110 ved behov.'
      ],
      ndla: [L.plan, L.adr],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't3-flash', tittel: 'Begrepskort: fylling og tømming', kort: [
          ['Fyller', 'Virksomheten som fyller farlig gods i tanken (1.4.3.3).'], ['Losser', 'Virksomheten som tømmer tanken (1.4.3.7).'], ['Jording', 'Elektrisk forbindelse til jord som leder bort statisk elektrisitet.'],
          ['Statisk elektrisitet', 'Elektrisk ladning som kan gi gnist.'], ['Nødstopp', 'Bryter som stanser pumpen med en gang.'], ['S2', 'Særlige bestemmelser for brannfarlige væsker og gasser, blant annet forbud mot drivstoffbasert tilleggsvarme under lasting/lossing på FL-kjøretøy.']
        ]},
        { type: 'order', id: 't3-order', nivaa: 1, tittel: 'Rekkefølge ved tømming på bensinstasjon', steg: ['Parker riktig, sett på parkeringsbremsen og stopp motoren', 'Sett ut sperring og ha slokkeapparat klart', 'Koble til jording', 'Kontroller at riktig tankrom kobles til riktig tank på stasjonen', 'Start tømmingen og følg med hele tiden', 'Steng ventiler, koble fra og kontroller at alt er tett'] },
        quiz('t3-q1', 1, 'Fylling og tømming', [
          Q('Hvorfor jordes et FL-kjøretøy før fylling?', 'For å lede bort statisk elektrisitet som kan gi gnister', ['For å spare strøm', 'For å holde tanken kald', 'For å måle mengden'], 'Gnister kan antenne brannfarlig damp.'),
          Q('Skal motoren gå under fylling?', 'Nei, med mindre den driver pumpen', ['Ja, alltid', 'Ja, for å holde varmen', 'Bare om vinteren'], 'Se 8.3.6.'),
          Q('Hva er forbudt på FL-kjøretøy under lasting og lossing etter S2?', 'Drivstoffbasert tilleggsvarme', ['Å bruke hansker', 'Å ha på vest', 'Å bruke jording'], 'Se 8.5 S2.'),
          Q('Hvem skal sørge for at tanken ikke fylles over største fyllingsgrad?', 'Fylleren', ['Mottakeren', 'Kunden', 'Statens vegvesen'], 'Se 1.4.3.3.'),
          Q('Hva er det første du gjør ved overfylling?', 'Stopper pumpen med nødstopp', ['Ringer sjefen', 'Prøver å suge opp med klut', 'Starter motoren'], 'Stans tilførselen først.'),
          Q('Hva er en vanlig årsak til overfylling på bensinstasjon?', 'Feil tankrom koblet til feil lagertank, eller feil mengde', ['For lite trykk i dekkene', 'Regn', 'For mange slokkeapparater'], 'Kontroller kobling og mengde.')
        ]),
        tf('t3-tf', 2, 'Sant eller usant: rutiner', [
          ['Du kan gå fra tankbilen mens den fyller, hvis nivåvarselet virker.', false, 'Følg med hele tiden – nivåvarsler kan svikte.'],
          ['Lokk og ventiler skal kontrolleres lukket og tette etter fylling.', true, 'Det er en av fyllerens plikter.'],
          ['Noen stoffer har begrenset påfyllingshastighet for å hindre statisk oppladning.', true, 'Høy hastighet kan gi oppladning.'],
          ['Ved overfylling skal du starte motoren og kjøre unna.', false, 'Motoren er en tennkilde. Stans pumpen og hold avstand.']
        ]),
        quiz('t3-q2', 2, 'Handle riktig', [
          Q('Du kommer til en bensinstasjon og ser at ett av lokkene til lagertankene er feilmerket. Hva gjør du?', 'Avklarer med stasjonen før du kobler til', ['Gjetter riktig tank', 'Tømmer i den nærmeste', 'Tømmer halvparten'], 'Feil kobling er en vanlig årsak til overfylling og blanding.'),
          Q('Det renner bensin på bakken under fylling. Pumpen er stoppet. Hva gjør du videre?', 'Holder deg unna dampen, hindrer tennkilder og varsler etter rutinen', ['Spyler med vann', 'Tenner en lighter for å se', 'Kjører bort med en gang'], 'Unngå tennkilder og spredning.')
        ]),
        quiz('t3-q3', 3, 'Vurder fyllingen', [
          Q('Hvorfor skal du ikke forlate fyllingen selv om anlegget har automatisk stopp?', 'Automatikk kan svikte, og du må kunne stoppe straks', ['Fordi det er kjedelig å vente', 'Fordi stasjonen krever det for å få betalt', 'Det har ingen betydning'], 'Føreren er siste sikkerhetsbarriere.'),
          Q('Hvorfor er tilleggsvarmer som går på drivstoff et problem under lossing av bensin?', 'Den har flamme og varme som kan antenne damp', ['Den bruker for mye strøm', 'Den lager for mye støy', 'Den er ikke et problem'], 'Brannfarlig damp + tennkilde = brann.'),
          Q('Du er usikker på hvordan pumpen på en ny tankbil betjenes. Hva er riktig?', 'Be transportøren om opplæring før du bruker den', ['Prøve deg fram', 'Spørre kunden', 'Lese manualen under tømmingen'], 'Transportøren skal gi opplæring tilpasset oppgavene.'),
          Q('Hva er den viktigste grunnen til at fylleren kontrollerer at tanken er godkjent for stoffet?', 'Tanken må tåle stoffet og trykket – ellers kan den lekke eller revne', ['For å få riktig pris', 'For at skiltene skal se fine ut', 'Det er bare papirarbeid'], 'Materiale og konstruksjon må passe stoffet.')
        ]),
        { type: 'case', id: 't3-case', nivaa: 2, tittel: 'Overfylling på stasjonen', intro: 'Du tømmer bensin på en bensinstasjon. Plutselig renner det bensin ut av luftingsrøret til lagertanken.', steg: [
          { q: 'Hva gjør du først?', valg: [{ t: 'Stopper pumpen med nødstopp', ok: true, f: 'Stans tilførselen.' }, { t: 'Løper etter kluter', ok: false, f: 'Stopp pumpen først.' }, { t: 'Starter motoren for å flytte bilen', ok: false, f: 'Motoren er en tennkilde.' }] },
          { q: 'Hva gjør du deretter?', valg: [{ t: 'Varsler stasjonen og 110 ved behov, holder folk unna og hindrer tennkilder', ok: true, f: 'Sikre området og varsle.' }, { t: 'Fortsetter når det slutter å renne', ok: false, f: 'Årsaken må finnes først.' }, { t: 'Spyler det ned i sluket', ok: false, f: 'Ikke spre bensin til avløp.' }] }
        ]},
        { type: 'reflect', id: 't3-r1', nivaa: 3, tittel: 'Lag en sjekkliste for tømming', q: 'Lag en sjekkliste for trygg tømming av bensin på en bensinstasjon, og forklar hvorfor hvert punkt er viktig.', punkter: ['motor av og parkeringsbrems', 'jording', 'riktig tankrom til riktig lagertank', 'følge med hele tiden og vite hvor nødstoppen er', 'ingen tennkilder', 'lukke og kontrollere ventiler etterpå'] },
        { type: 'voks', id: 't3-voks', tittel: 'Bli når det er kjedelig', tekst: ['Fylling og tømming kan ta tid, og det er fristende å gjøre noe annet imens.', 'De fleste overfyllinger skjer når ingen følger med.'], sporsmal: ['Hva distraherer deg mest i rolige arbeidsøyeblikk?', 'Hvordan kan du holde fokus?'], handling: 'Legg bort mobilen neste gang du gjør en oppgave som krever oppmerksomhet.' }
      ]
    },
    {
      id: 't4', lok: 'B-02', tittel: 'Merking, dokumenter og særlige krav for tank',
      kort: 'Store faresedler, oransje skilt per tankrom, tom ikke rengjort tank, tilsyn og sikring.',
      bok: 'ADR 1.1.3.6, 1.10.3, 5.3.1, 5.3.2.1, 5.4.1.1.6, 8.4 og 8.5',
      mal: ['merke tankkjøretøy riktig med store faresedler og oransje skilt', 'kjenne den forenklede merkingen for drivstoff i 5.3.2.1.3', 'vite at tom, ikke rengjort tank har samme krav som full tank', 'vite at 1.1.3.6 ikke gjelder for tank'],
      punkter: [
        'Tankkjøretøy skal ha <b>store faresedler på begge sider og bak</b> (5.3.1).',
        'Det skal være <b>oransje skilt foran og bak</b>. I tillegg skal hvert tankrom ha <b>oransje skilt med farenummer og UN-nummer på sidene</b> (5.3.2.1.2).',
        '<b>Forenklet merking</b>: har tanken bare drivstoff som står i 5.3.2.1.3 (blant annet UN 1202, 1203, 1268 og 1863), kan skiltene foran og bak vise tallene for det farligste stoffet (lavest flammepunkt). Da trengs ikke sideskiltene (5.3.2.1.3).',
        'En <b>tom, ikke rengjort tank</b> er like farlig som en full. Den skal ha samme merking, og dokumentet skal vise at tanken er tom og hva siste last var (5.4.1.1.6).',
        'Mengdelempelsen i <b>1.1.3.6 gjelder ikke for tank</b> – bare for kolli.',
        'Kolonne 19 kan gi krav om <b>tilsyn</b> (8.4 og 8.5). For farlig gods med høy risiko gjelder <b>sikringsplan</b> (1.10.3) – for eksempel faste rutiner for stopp og rapportering.',
        'Transportøren skal gi deg opplæring i <b>pumper, ventiler og utstyr</b> på akkurat din bil.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't4-flash', tittel: 'Begrepskort: merking av tank', kort: [
          ['Store faresedler', 'På begge sider og bak av tankkjøretøyet.'], ['Sideskilt per tankrom', 'Oransje skilt med farenummer og UN-nummer for hvert tankrom.'],
          ['5.3.2.1.3', 'Forenklet merking for drivstoff, blant annet UN 1202, 1203, 1268 og 1863 (se full liste i avsnittet).'], ['Tom, ikke rengjort', 'Samme merking og krav som full tank.'], ['Siste last', 'Står i dokumentet for tom, ikke rengjort tank.']
        ]},
        quiz('t4-q1', 1, 'Merk tankbilen', [
          Q('Hvor skal store faresedler stå på en tankbil?', 'På begge sider og bak', ['Bare foran', 'Bare på taket', 'Ingen steder'], 'Se 5.3.1.'),
          Q('Hva skal stå på sideskiltene for hvert tankrom?', 'Farenummer og UN-nummer', ['Avsenders navn', 'Ingenting', 'Bare klassenummeret'], 'Se 5.3.2.1.2.'),
          Q('Gjelder mengdelempelsen i 1.1.3.6 for tank?', 'Nei', ['Ja', 'Bare for diesel', 'Bare under 1000 L'], '1.1.3.6 gjelder bare kolli.'),
          Q('Hvordan skal en tom, ikke rengjort tank merkes?', 'Som om den var full', ['Uten merking', 'Bare med oransje skilt', 'Med grønt skilt'], 'Rester og damp er farlige.'),
          Q('Hvilke stoffer kan bruke den forenklede merkingen i 5.3.2.1.3?', 'Drivstoff som diesel, bensin og flydrivstoff (se lista i 5.3.2.1.3)', ['Alle stoffer', 'Bare gasser', 'Bare syrer'], 'Se 5.3.2.1.3.'),
          Q('Hvem skal gi deg opplæring i pumpene på din tankbil?', 'Transportøren (arbeidsgiveren)', ['Statens vegvesen', 'Kunden', 'DSB'], 'Opplæring tilpasset oppgavene etter 1.3.')
        ]),
        tf('t4-tf', 2, 'Sant eller usant: tankbilen', [
          ['En tankbil med bare bensin og diesel kan vise 33/1203 foran og bak og droppe sideskiltene.', true, 'Forenklet merking etter 5.3.2.1.3 – tallene for stoffet med lavest flammepunkt.'],
          ['Etter tømming kan du ta ned faresedlene selv om tanken ikke er rengjort.', false, 'Tom, ikke rengjort tank skal merkes som full.'],
          ['Dokumentet for tom, ikke rengjort tank skal vise siste last.', true, 'Se 5.4.1.1.6.'],
          ['En tankbil med 500 L diesel trenger ikke oransje skilt fordi det er under 1000 poeng.', false, '1.1.3.6 gjelder ikke tank.']
        ]),
        quiz('t4-q2', 2, 'Kontroller merkingen', [
          Q('Tankbilen har bensin i rom 1 og diesel i rom 2. Hva viser skiltene foran og bak med forenklet merking?', '33 over 1203', ['30 over 1202', 'Ingenting', 'Begge stoffene'], 'Det farligste stoffet – lavest flammepunkt – er bensin.'),
          Q('Tankbilen har diesel i rom 1 og svovelsyre i rom 2. Kan du bruke forenklet merking?', 'Nei, svovelsyre er ikke blant stoffene i 5.3.2.1.3', ['Ja', 'Ja, hvis syren er bakerst', 'Bare om natta'], 'Da må hvert tankrom ha sideskilt.')
        ]),
        quiz('t4-q3', 3, 'Vurder merking og dokumenter', [
          Q('Du har tømt bensin, men ikke rengjort tanken. Hvorfor er den fortsatt farlig?', 'Rester og damp kan være brannfarlige og eksplosive', ['Den er ikke farlig', 'Bare fordi den er tung', 'Fordi den er tom'], 'En «tom» tank med damp kan være farligere enn en full.'),
          Q('Hvorfor er det viktig at sideskiltene viser innholdet i hvert tankrom?', 'Nødetatene må vite hva som lekker fra hvilket rom', ['For at det skal se ryddig ut', 'For tollen', 'Det er ikke viktig'], 'Ulike stoffer krever ulike tiltak.'),
          Q('Lasten krever sikringsplan. Hva betyr det for deg som fører?', 'Du følger planens rutiner for stopp, parkering og rapportering av sikringshendelser', ['Ingenting', 'Du kan kjøre som vanlig', 'Du må ha bevæpnet vakt'], 'Se 1.10.3.'),
          Q('Etter rengjøring av tanken – hva skjer med merkingen?', 'Den tildekkes eller fjernes', ['Den skal stå', 'Den byttes til grønn', 'Bare sideskiltene fjernes'], 'Rengjort og tom tank skal ikke vise farlig gods.')
        ]),
        { type: 'reflect', id: 't4-r1', nivaa: 3, tittel: 'Merk en tankbil', q: 'Tankbilen har tre rom: rom 1 bensin (33/1203), rom 2 diesel (30/1202), rom 3 tomt, ikke rengjort etter bensin. Beskriv hvordan bilen skal merkes, og om forenklet merking kan brukes.', punkter: ['store faresedler på sidene og bak', 'oransje skilt foran og bak', 'forenklet merking med 33/1203 kan brukes for drivstoff', 'tomt, ikke rengjort rom regnes som bensin', 'viser til 5.3.1 og 5.3.2.1'] },
        { type: 'voks', id: 't4-voks', tittel: 'Tomt er ikke ufarlig', tekst: ['Ordet «tom» får oss til å slappe av. Men en tom tank kan være full av farlig damp.', 'Å stille spørsmål ved det som virker opplagt, er en viktig del av sikkerhetsarbeid.'], sporsmal: ['Hvilke andre ting virker ufarlige, men er det ikke?', 'Hvordan kan du minne deg selv på det?'], handling: 'Forklar en medelev hvorfor en tom tank kan være farlig.' }
      ]
    }
  ]
});
})();
