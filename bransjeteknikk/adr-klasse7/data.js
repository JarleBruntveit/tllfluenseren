/* ADR spesialisering klasse 7 (radioaktivt materiale) – egenprodusert læringsinnhold (valgfritt tillegg til ADR grunnkurs).
   Faglig grunnlag: ADR/RID 2025 (2.2.7, 5.1.5.3, 5.2.2, 7.5.11 CV33, 1.7.2) og DSBs «Læreplan ADR-kompetansebevis», kapittel 4.
   OPPDATERING ved ADR 2027: kontroller grensene for kategorier (5.1.5.3.4), transportindeks og doserater (CV33) og 1.7.2.5. */
(() => {
const DSB_ADR = 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/';
const DSB_PLAN = 'https://www.dsb.no/farlige-stoffer/transport-av-farlig-gods/adrrid/lareplan-adr-kompetansebevis/';
const L = {
  adr: ['ADR/RID 2025 og skriftlige instruksjoner', DSB_ADR, 'DSB'],
  plan: ['Læreplan ADR-kompetansebevis (kapittel 4: klasse 7)', DSB_PLAN, 'DSB'],
  dsa: ['Direktoratet for strålevern og atomsikkerhet', 'https://dsa.no/', 'DSA']
};
const Q = (q, ok, feil, f) => { const a = feil.slice(); const r = (q.length * 7 + ok.length) % (feil.length + 1); a.splice(r, 0, ok); return { q, a, r, f }; };
const quiz = (id, nivaa, tittel, sp) => ({ type: 'quiz', id, nivaa, tittel, sp });
const tf = (id, nivaa, tittel, ps) => ({ type: 'tf', id, nivaa, tittel, ps });

TLL.registrer({
  id: 'adr-klasse7',
  fag: 'Bransjeteknikk',
  kortnavn: 'ADR klasse 7',
  kortTittel: 'Radioaktivt – valgfri spesialisering',
  oppsett: 'fokus',
  nr: 'ADR-7',
  tittel: 'Spesialisering: radioaktivt materiale (valgfri)',
  ingress: 'Dette er et valgfritt tillegg til ADR grunnkurs – det er ikke en del av prøven i klassen. Her lærer du om stråling, kolli og kategorier, transportindeks, merking, lasting og hva du gjør ved uhell.',
  ressursomrade: 'bransjeteknikk',
  kompetansemal: [
    { kode: 'TOL02-01 · KV426', tekst: 'gjøre rede for innholdet i forskrift om landtransport av farlig gods og bruke dette til å planlegge transport av farlig gods i ulike klasser' },
    { kode: 'TOL02-01 · KV426', tekst: 'gjøre rede for rutiner og konsekvenser knyttet til uhell ved håndtering av farlig gods' }
  ],
  ressurser: { presentasjon: 'dokumenter/adr-klasse7-2025-lysark.pptx', laerebok: 'ADR/RID 2025 – 1.7, 2.2.7, 5.1.5, 5.2.2 og 7.5.11', arbeidsbok: '', ndlaEmne: DSB_ADR, ndlaEmneTag: 'DSB', ndlaEmneNavn: 'ADR/RID 2025 hos DSB', ordliste: DSB_PLAN, ordlisteTag: 'DSB', ordlisteNavn: 'Læreplan ADR-kompetansebevis hos DSB' },
  fastePoster: { avatarvideo: 'kommer', spill: 'kommer', ovelsesbank: false },
  exitTicket: ['Hva betyr tid, avstand og skjerming?', 'Hva forteller transportindeksen?', 'Hva har du lært i dag, og hva er du fortsatt usikker på?'],
  tilleggsdeler: {
    overskrift: 'Resten av ADR',
    undertekst: 'Grunnkurset er obligatorisk',
    tekst: 'Spesialiseringen bygger på <b>grunnkurset</b>. Har du ikke tatt det ennå, start der.',
    kort: [
      { merke: 'GRUNN', tag: 'Obligatorisk', tittel: 'ADR grunnkurs', tekst: 'Det alle må kunne før ADR-prøven.', href: '../adr/' },
      { merke: 'TANK', tag: 'Valgfritt', tittel: 'ADR tank', tekst: 'Tankbil, stabilitet og fylling.', href: '../adr-tank/' },
      { merke: 'KL 1', tag: 'Valgfritt', tittel: 'ADR klasse 1 – eksplosiver', tekst: 'Faregrupper, EX-kjøretøy og sikringsplan.', href: '../adr-klasse1/' }
    ]
  },
  fotnote: 'ADR klasse 7 (valgfri spesialisering) · Læringsstøtte bygget på ADR/RID 2025 og DSBs læreplan. Det er ikke et godkjent ADR-kurs. Resultater lagres bare i nettleseren på denne enheten – <a href="#/lagring">les om lagring</a> · <a href="#/rapport">lever fremdrift</a>.',
  temaer: [
    {
      id: 't1', lok: 'A-01', tittel: 'Stråling og farer',
      kort: 'Hva radioaktivt materiale er, dose og doserate, og hvordan du beskytter deg: tid, avstand, skjerming.',
      bok: 'ADR 2.2.7 og DSBs læreplan 4.1',
      mal: ['forklare hva radioaktivt og spaltbart materiale er', 'skille mellom stråledose og doserate', 'bruke tid, avstand og skjerming til å begrense stråling', 'kjenne begrepene spesiell form, LSA og overflateforurenset gjenstand'],
      punkter: [
        '<b>Radioaktivt materiale</b> sender ut stråling som kan skade celler i kroppen. Du kan ikke se, lukte eller kjenne strålingen.',
        '<b>Stråledose</b> måles i sievert (Sv) – ofte millisievert (mSv). <b>Doserate</b> er dose per tid, for eksempel mSv per time (mSv/h).',
        'Beskytt deg med <b>tid</b> (vær kort tid nær kilden), <b>avstand</b> (strålingen avtar raskt med avstand) og <b>skjerming</b> (materiale mellom deg og kilden).',
        '<b>Spaltbart materiale</b> (for eksempel visse typer uran og plutonium) kan gi en kjedereaksjon – <b>kritikalitet</b>. Noe materiale utvikler også <b>varme</b>.',
        '<b>Spesiell form</b>: radioaktivt materiale som er innkapslet så det ikke kan spres. <b>LSA</b>: materiale med lav spesifikk aktivitet. <b>Overflateforurenset gjenstand (SCO)</b>: ikke-radioaktiv gjenstand med radioaktivt stoff på overflaten.',
        '<b>Forurensning</b> betyr at radioaktivt stoff har kommet på overflater eller hud. Det kan spres videre.',
        'Radioaktive kilder med høy aktivitet kan <b>misbrukes</b> (for eksempel i en «skitten bombe»). Derfor er sikring viktig.'
      ],
      ndla: [L.dsa, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't1-flash', tittel: 'Begrepskort: stråling', kort: [
          ['Sievert (Sv)', 'Enhet for stråledose. 1 Sv = 1000 mSv.'], ['Doserate', 'Dose per tid, f.eks. mSv/h.'], ['Tid', 'Kort tid nær kilden gir lavere dose.'], ['Avstand', 'Strålingen avtar raskt når du går lenger unna.'],
          ['Skjerming', 'Materiale mellom deg og kilden som stopper stråling.'], ['Spaltbart materiale', 'Kan gi kjedereaksjon (kritikalitet).'], ['Spesiell form', 'Innkapslet radioaktivt materiale som ikke kan spres.'], ['LSA', 'Materiale med lav spesifikk aktivitet.'], ['SCO', 'Overflateforurenset gjenstand.']
        ]},
        quiz('t1-q1', 1, 'Grunnbegreper', [
          Q('Hvilken enhet brukes for stråledose?', 'Sievert (Sv)', ['Becquerel per liter', 'Kilogram', 'Desibel'], 'Dose måles i sievert, ofte mSv.'),
          Q('Hva er doserate?', 'Dose per tid, f.eks. mSv/h', ['Hvor tung kilden er', 'Hvor gammel kilden er', 'Hvor stor emballasjen er'], 'Doserate = hvor raskt du får dose.'),
          Q('Hvilke tre ting beskytter deg mot stråling?', 'Tid, avstand og skjerming', ['Vann, mat og søvn', 'Fart, lys og lyd', 'Hansker, lue og vest'], 'Huskeregelen for strålevern.'),
          Q('Kan du kjenne når du blir utsatt for stråling?', 'Nei, du kan ikke se, lukte eller kjenne den', ['Ja, det blir varmt', 'Ja, det lukter', 'Ja, det klør'], 'Derfor er merking og måling viktig.'),
          Q('Hva betyr kritikalitet?', 'Spaltbart materiale starter en kjedereaksjon', ['At kolliet er skadet', 'At det er kaldt', 'At det er mye papirarbeid'], 'Gjelder spaltbart materiale.'),
          Q('Hva er radioaktivt materiale i spesiell form?', 'Innkapslet materiale som ikke kan spres', ['Flytende materiale', 'Materiale i pulverform', 'Materiale uten emballasje'], 'Kapslingen hindrer spredning.')
        ]),
        tf('t1-tf', 2, 'Sant eller usant: stråling', [
          ['Dobbelt så stor avstand gir mye mindre stråling.', true, 'Strålingen avtar raskt med avstand.'],
          ['Kort oppholdstid nær kilden gir lavere dose.', true, 'Dose = doserate × tid.'],
          ['Forurensning kan spres videre med klær og hender.', true, 'Derfor skal du ikke røre lekkende kolli.'],
          ['Stråling fra radioaktivt materiale kan ses som et svakt lys.', false, 'Den er usynlig.']
        ]),
        quiz('t1-q2', 2, 'Bruk tid, avstand og skjerming', [
          Q('Du skal vente på mottakeren. Hvor står du?', 'Unna lasten, ikke rett ved kolliene', ['Lener deg mot kolliene', 'Sitter i lasterommet', 'Spiser lunsj ved kolliene'], 'Avstand reduserer dosen.'),
          Q('Doseraten er 0,05 mSv/h der du står. Hvor stor dose får du på 2 timer?', '0,1 mSv', ['0,025 mSv', '1 mSv', '2 mSv'], '0,05 × 2 = 0,1 mSv.')
        ]),
        quiz('t1-q3', 3, 'Vurder strålingen', [
          Q('Hvorfor er lekkasje farligere enn bare stråling fra et helt kolli?', 'Stoffet kan spres, pustes inn eller komme på huden og gi stråling inne i kroppen', ['Det er ikke farligere', 'Fordi det lukter', 'Fordi det blir varmt'], 'Forurensning kan gi indre stråling.'),
          Q('Du må flytte et kolli. Hvordan gjør du det med minst dose?', 'Raskt og effektivt, med god planlegging og uten å stå lenge nær kolliet', ['Sakte og nøye med kolliet tett inntil kroppen', 'Bære det på skulderen', 'Vente til strålingen går over'], 'Tid og avstand.'),
          Q('Hvorfor er sikring viktig for radioaktive kilder med høy aktivitet?', 'De kan stjeles og misbrukes til å skade mange', ['Fordi de er dyre', 'Fordi de er tunge', 'De er ikke viktige'], 'Sikring mot tyveri og misbruk.'),
          Q('Hvilket materiale gir best skjerming mot gammastråling?', 'Tett og tungt materiale, som bly eller betong', ['Papir', 'Luft', 'Plastfolie'], 'Tette materialer skjermer best.')
        ]),
        { type: 'reflect', id: 't1-r1', nivaa: 3, tittel: 'Forklar strålevern', q: 'Forklar en kollega hvordan tid, avstand og skjerming beskytter deg under transport av radioaktivt materiale. Gi et eksempel for hver.', punkter: ['tid med eksempel', 'avstand med eksempel', 'skjerming med eksempel', 'forskjellen på stråling og forurensning', 'hvorfor du ikke skal røre skadet kolli'] },
        { type: 'voks', id: 't1-voks', tittel: 'Ro rundt det usynlige', tekst: ['Stråling er usynlig, og det kan gjøre folk redde. Kunnskap gjør at du kan være rolig og gjøre det riktige.', 'Rolige folk tar bedre valg.'], sporsmal: ['Hva gjør deg urolig når du ikke kan se faren?', 'Hvordan kan du roe ned andre?'], handling: 'Forklar tid, avstand og skjerming til noen hjemme.' }
      ]
    },
    {
      id: 't2', lok: 'A-02', tittel: 'Kolli, kategorier og merking',
      kort: 'Unntatte kolli, type A og B, kategoriene I-HVIT, II-GUL og III-GUL, transportindeks og faresedler.',
      bok: 'ADR 2.2.7, 5.1.5.3, 5.2.1.7, 5.2.2.1.11 og 5.3.1',
      mal: ['kjenne typene emballasje for radioaktivt materiale', 'forklare hvordan kategori og transportindeks bestemmes', 'kjenne igjen faresedlene 7A, 7B, 7C, 7D og 7E', 'vite hvordan kjøretøyet skal merkes'],
      punkter: [
        'Emballasjen er tilpasset hvor farlig innholdet er: <b>unntatte kolli</b>, <b>industrikolli (IP)</b>, <b>type A</b>, <b>type B</b> og <b>type C</b>. Type B tåler alvorlige ulykker.',
        '<b>Transportindeks (TI)</b> = høyeste doserate 1 meter fra kolliet i mSv/h, ganget med 100. Høyere TI betyr mer stråling.',
        'Kategorier (5.1.5.3.4): <b>I-HVIT</b> (TI 0, svært lav stråling ved overflaten), <b>II-GUL</b> (TI høyst 1), <b>III-GUL</b> (TI høyst 10 – høyere er bare lov under eneansvar).',
        'Faresedler: <b>7A</b> hvit (I-HVIT, én rød strek), <b>7B</b> gul øvre halvdel (II-GUL, to streker), <b>7C</b> gul øvre halvdel (III-GUL, tre streker). Sedlene viser innhold og aktivitet – 7B og 7C viser også TI.',
        '<b>7E</b> brukes for spaltbart materiale og viser <b>kritikalitetssikkerhetsindeks (CSI)</b>.',
        'Kjøretøyet skal ha <b>stor fareseddel 7D</b> (eller forstørret 7A–7C) på begge sider og bak, og oransje skilt foran og bak.',
        '<b>Unntatte kolli</b> har mye færre krav – men skal fortsatt håndteres riktig. Tom, ikke rengjort emballasje har egne merkeregler.'
      ],
      ndla: [L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't2-flash', tittel: 'Begrepskort: kolli og merking', kort: [
          ['Transportindeks (TI)', 'Høyeste doserate 1 m fra kolliet i mSv/h × 100.'], ['I-HVIT', 'Kategori med TI 0. Fareseddel 7A.'], ['II-GUL', 'TI høyst 1. Fareseddel 7B.'], ['III-GUL', 'TI høyst 10. Fareseddel 7C.'],
          ['7D', 'Stor fareseddel på kjøretøy og container.'], ['7E', 'Fareseddel for spaltbart materiale med CSI.'], ['CSI', 'Kritikalitetssikkerhetsindeks – brukes for spaltbart materiale.'], ['Type B', 'Kolli som tåler alvorlige ulykker.']
        ]},
        { type: 'match', id: 't2-match', nivaa: 1, tittel: 'Koble fareseddel og kategori', par: [['7A', 'I-HVIT'], ['7B', 'II-GUL'], ['7C', 'III-GUL'], ['7D', 'Stor fareseddel på kjøretøy'], ['7E', 'Spaltbart materiale']] },
        quiz('t2-q1', 1, 'Kategorier og merking', [
          Q('Hva viser transportindeksen (TI)?', 'Hvor mye stråling det er 1 m fra kolliet', ['Hvor tungt kolliet er', 'Hvor gammelt kolliet er', 'Hvor mange kolli det er'], 'TI = doserate 1 m unna × 100.'),
          Q('Hvilken fareseddel har kategori I-HVIT?', '7A', ['7B', '7C', '7E'], '7A er hvit.'),
          Q('Hvilken kategori har høyest stråling?', 'III-GUL', ['I-HVIT', 'II-GUL', 'Unntatt kolli'], 'III-GUL kan ha TI opptil 10.'),
          Q('Hva viser fareseddel 7E?', 'At kolliet har spaltbart materiale, med CSI', ['At kolliet er tomt', 'At kolliet er hvitt', 'At kolliet er type A'], '7E = spaltbart materiale.'),
          Q('Hvilken emballasjetype tåler alvorlige ulykker?', 'Type B', ['Unntatt kolli', 'Industrikolli', 'Vanlig papp-kasse'], 'Type B er laget for å tåle ulykker.'),
          Q('Hva er TI for et kolli i kategori I-HVIT?', '0', ['1', '10', '50'], 'I-HVIT har TI 0.')
        ]),
        tf('t2-tf', 2, 'Sant eller usant: merking', [
          ['Et kjøretøy med kolli i klasse 7 skal ha store faresedler på begge sider og bak.', true, 'Se 5.3.1.'],
          ['Kategori II-GUL kan ha TI opptil 10.', false, 'II-GUL har TI høyst 1. III-GUL har høyst 10.'],
          ['Fareseddel 7A har felt for transportindeks.', false, '7A (I-HVIT) har TI 0 og ikke eget TI-felt. 7B og 7C viser TI.'],
          ['Unntatte kolli har like mange krav som type B.', false, 'Unntatte kolli har mye færre krav.']
        ]),
        quiz('t2-q2', 2, 'Les seddelen', [
          Q('Doseraten 1 m fra et kolli er 0,008 mSv/h. Hva er TI?', '0,8', ['8', '0,08', '80'], '0,008 × 100 = 0,8.'),
          Q('Et kolli har TI 0,8. Hvilken kategori kan det høyst være i ut fra TI?', 'II-GUL', ['I-HVIT', 'III-GUL', 'Unntatt'], 'TI over 0 og høyst 1 gir II-GUL (overflatedoseraten må også sjekkes).')
        ]),
        quiz('t2-q3', 3, 'Vurder kolliene', [
          Q('Hvorfor er det viktig at føreren kan lese faresedlene for klasse 7?', 'For å vite hvor mye stråling det er, og kunne planlegge lasting og avstand', ['For å regne ut prisen', 'For å vite hvem som eier kolliet', 'Det er ikke viktig'], 'TI og kategori styrer lasting og avstand.'),
          Q('Hva bestemmer kategorien til et kolli?', 'Både transportindeksen og doseraten ved overflaten', ['Bare vekten', 'Bare fargen på kassen', 'Bare innholdet'], 'Se 5.1.5.3.4.'),
          Q('Et kolli i III-GUL har bare fareseddel 7A. Hva gjør du?', 'Avviser eller avklarer med avsender – merkingen er feil', ['Kjører – hvit er tryggest', 'Maler den gul', 'Fjerner seddelen'], 'Feil merking kan gi feil vurdering av stråling.'),
          Q('Hva er hensikten med CSI på fareseddel 7E?', 'Å styre hvor mye spaltbart materiale som kan samles, slik at kjedereaksjon unngås', ['Å vise prisen', 'Å vise vekten', 'Å vise temperaturen'], 'Kritikalitetssikkerhet.')
        ]),
        { type: 'reflect', id: 't2-r1', nivaa: 3, tittel: 'Forklar fareseddelen', q: 'Du får et kolli med fareseddel 7B. Forklar hva fareseddelen forteller deg, og hvordan du bruker informasjonen.', punkter: ['kategori II-GUL', 'transportindeks og hva den betyr', 'innhold og aktivitet', 'hvordan TI brukes når du laster', 'hvordan kjøretøyet skal merkes'] },
        { type: 'voks', id: 't2-voks', tittel: 'Les før du handler', tekst: ['En fareseddel er en beskjed fra den som pakket kolliet. Den sier hva du har med å gjøre.', 'Å ta deg tid til å lese, er å ta beskjeden på alvor.'], sporsmal: ['Hvor ofte leser du instruksjoner før du starter?', 'Hva skjer når du ikke gjør det?'], handling: 'Les én fareseddel nøye i dag og forklar den for noen.' }
      ]
    },
    {
      id: 't3', lok: 'B-01', tittel: 'Lasting, transport og tilsyn',
      kort: 'Summen av transportindekser, doserater rundt kjøretøyet, avstand til folk og dosekontroll.',
      bok: 'ADR 1.7.2, 7.5.11 CV33, 8.4, 8.5 S11 og 1.10.3',
      mal: ['vite grensen for summen av transportindekser på et kjøretøy', 'kjenne grensene for doserate rundt kjøretøyet', 'forklare krav til avstand fra folk og atskillelse', 'vite når yrkeseksponerte skal ha dosekontroll'],
      punkter: [
        'Summen av <b>transportindeksene</b> på et kjøretøy som ikke er under <b>eneansvar</b> (komplett last), skal være høyst <b>50</b> (7.5.11 CV33).',
        'Doseraten skal ikke være over <b>2 mSv/h</b> på kjøretøyets yttersider, og ikke over <b>0,1 mSv/h</b> 2 meter fra kjøretøyet.',
        'Kolli i kategori II-GUL og III-GUL skal holdes på <b>avstand</b> fra steder der folk oppholder seg, og fra uframkalt film (CV33 har tabeller).',
        'Kollier skal <b>sikres</b> så de ikke flytter seg. Plasser dem slik at strålingen mot førerhuset blir lavest mulig.',
        '<b>Dosekontroll</b>: kan en person få mellom 1 og 6 mSv i året, skal dosen vurderes. Over 6 mSv i året kreves individuell dosemåling (1.7.2.5).',
        'Kjøretøy med radioaktivt materiale kan ha krav om <b>tilsyn</b> (8.4 og S-kodene). Høyaktive kilder krever <b>sikringsplan</b> (1.10.3).',
        '<b>Avsender</b> skal instruere transportøren om ekstra forholdsregler og forhåndsvarsling. Transportøren skal avvise forsendelser med mangelfull dokumentasjon.'
      ],
      ndla: [L.adr, L.dsa],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't3-flash', tittel: 'Begrepskort: transport', kort: [
          ['Sum TI høyst 50', 'Grense per kjøretøy som ikke er under eneansvar.'], ['Eneansvar', 'Én avsender har hele kjøretøyet (komplett last).'], ['2 mSv/h', 'Største doserate på kjøretøyets yttersider.'], ['0,1 mSv/h', 'Største doserate 2 m fra kjøretøyet.'],
          ['1–6 mSv/år', 'Dosen skal vurderes.'], ['Over 6 mSv/år', 'Individuell dosemåling.']
        ]},
        quiz('t3-q1', 1, 'Grenser', [
          Q('Hva er største sum av transportindekser på et kjøretøy som ikke er under eneansvar?', '50', ['10', '100', '1000'], 'Se 7.5.11 CV33.'),
          Q('Hva er største doserate på kjøretøyets yttersider?', '2 mSv/h', ['0,1 mSv/h', '10 mSv/h', '50 mSv/h'], 'Se CV33.'),
          Q('Hva er største doserate 2 m fra kjøretøyet?', '0,1 mSv/h', ['2 mSv/h', '1 mSv/h', '0,001 mSv/h'], 'Se CV33.'),
          Q('Når kreves individuell dosemåling for en yrkeseksponert?', 'Når dosen kan bli over 6 mSv i året', ['Alltid', 'Aldri', 'Over 100 mSv i året'], 'Se 1.7.2.5.'),
          Q('Hvem skal gi transportøren instrukser om ekstra forholdsregler?', 'Avsender', ['Mottaker', 'Statens vegvesen', 'Kunden på neste stopp'], 'Avsenders plikt.'),
          Q('Hvorfor skal kolli med 7B og 7C holdes unna steder der folk oppholder seg?', 'For å begrense stråledosen til folk', ['For at de ikke skal bli stjålet', 'For at de skal holde seg kalde', 'Det trengs ikke'], 'Avstand reduserer dose.')
        ]),
        tf('t3-tf', 2, 'Sant eller usant: lasting', [
          ['Kolli med høyest TI bør plasseres lengst unna førerhuset.', true, 'Det gir lavest dose til føreren.'],
          ['Summen av TI kan være 70 hvis kjøreturen er kort.', false, 'Grensen er 50 uten eneansvar.'],
          ['Transportøren skal avvise forsendelser med mangelfull dokumentasjon.', true, 'Se læreplanen 4.3.'],
          ['Uframkalt film kan skades av stråling og skal holdes unna.', true, 'CV33 har krav til avstand.']
        ]),
        quiz('t3-q2', 2, 'Regn og vurder', [
          Q('Kolli med TI 12, 15, 8 og 10 skal på samme kjøretøy (ikke eneansvar). Hva er summen, og er den innenfor?', '45 – innenfor grensen på 50', ['45 – over grensen', '55 – over grensen', '35 – innenfor'], '12 + 15 + 8 + 10 = 45.'),
          Q('Du vil legge til et kolli med TI 7 på lasten med sum 45. Hva gjør du?', 'Lar være – summen blir 52, over 50', ['Legger det til', 'Legger det i førerhuset', 'Legger det i en annen kasse'], '45 + 7 = 52.')
        ]),
        quiz('t3-q3', 3, 'Vurder transporten', [
          Q('Hvorfor finnes grensen for summen av TI på et kjøretøy?', 'For å begrense strålingen rundt kjøretøyet og dosen til fører og publikum', ['For å begrense vekten', 'For toll', 'For å spare drivstoff'], 'Mange kolli gir mer stråling til sammen.'),
          Q('Du kjører ofte radioaktivt materiale. Hvordan vet du at dosen din er trygg?', 'Arbeidsgiveren vurderer dosen og bruker dosemåler når det kreves', ['Du kjenner det på kroppen', 'Det er alltid trygt', 'Du kan ikke vite det'], 'Se 1.7.2.5.'),
          Q('Dokumentet fra avsender mangler opplysninger om aktivitet og TI. Hva gjør du?', 'Tar ikke imot forsendelsen før dokumentasjonen er i orden', ['Tar den med og spør senere', 'Gjetter verdiene', 'Skriver inn verdier fra et annet kolli'], 'Transportøren skal avvise mangelfull dokumentasjon.'),
          Q('Hvorfor er sikringsplan viktig for høyaktive kilder?', 'De kan stjeles og misbrukes til å spre radioaktivt stoff', ['For å finne fram', 'For å planlegge pauser', 'Det er ikke viktig'], 'Se 1.10.3.')
        ]),
        { type: 'reflect', id: 't3-r1', nivaa: 3, tittel: 'Lag en lasteplan', q: 'Du skal frakte fem kolli: to II-GUL (TI 0,5 og 0,8) og tre III-GUL (TI 6, 9 og 10). Kontroller summen av TI og beskriv hvordan du plasserer kolliene.', punkter: ['regner ut summen (26,3) og sammenligner med 50', 'plasserer III-GUL lengst fra førerhuset', 'sikrer kolliene', 'nevner doserate 2 mSv/h og 0,1 mSv/h', 'nevner merking av kjøretøyet'] },
        { type: 'voks', id: 't3-voks', tittel: 'Tenk på de rundt deg', tekst: ['Når du kjører radioaktivt materiale, påvirker du også folk som står ved siden av bilen.', 'Ansvar handler om å tenke på dem du ikke ser.'], sporsmal: ['Hvem kan bli påvirket av jobben din uten å vite det?', 'Hvordan kan du ta hensyn til dem?'], handling: 'Tenk gjennom hvor du parkerer neste gang – hvem står nær bilen?' }
      ]
    },
    {
      id: 't4', lok: 'B-02', tittel: 'Uhell, skadet kolli og varsling',
      kort: 'Hva du gjør ved skadet eller lekkende kolli, ulykke og når forsendelser ikke kan leveres.',
      bok: 'ADR 1.7.6, 7.5.11 CV33 og skriftlige instruksjoner for fareseddel 7',
      mal: ['handle riktig ved mistanke om skadet eller lekkende kolli', 'vite hvem som skal varsles ved ulykke og unormale hendelser', 'begrense spredning av forurensning', 'vite hva som gjelder når en forsendelse ikke kan leveres'],
      punkter: [
        'Ved mistanke om <b>skadet eller lekkende kolli</b>: ikke rør det, hold avstand, sperr av området og hindre at noen går inn.',
        'Varsle <b>110</b> og arbeidsgiveren. <b>DSA</b> skal varsles ved ulykker og unormale hendelser – og når en forsendelse ikke kan leveres.',
        'Ikke spis, drikk eller røyk i området. Personer som kan være forurenset, skal holdes igjen til de er kontrollert.',
        'Skriftlige instruksjoner for fareseddel 7: fare for opptak av stoff og ytre stråling. <b>Begrens tiden</b> du er utsatt.',
        'Avsender skal ha gitt instrukser om forholdsregler. Følg dem.',
        'Kjøretøyet og utstyr som kan være forurenset, skal kontrolleres og <b>rengjøres</b> før det brukes igjen.'
      ],
      ndla: [L.dsa, L.adr, L.plan],
      arbeidsbok: '',
      aktiviteter: [
        { type: 'flash', id: 't4-flash', tittel: 'Begrepskort: uhell', kort: [
          ['DSA', 'Skal varsles ved ulykker, unormale hendelser og når forsendelser ikke kan leveres.'], ['Sperre av', 'Hindre at folk går nær skadet kolli.'], ['Forurensning', 'Radioaktivt stoff på overflater, klær eller hud.'], ['Rengjøring', 'Forurenset kjøretøy skal kontrolleres og rengjøres før bruk.']
        ]},
        { type: 'order', id: 't4-order', nivaa: 1, tittel: 'Skadet kolli – riktig rekkefølge', steg: ['Ikke rør kolliet, og trekk deg unna', 'Sperr av og hold folk unna', 'Varsle 110 og arbeidsgiveren', 'Varsle DSA etter rutinen', 'Følg instruksene fra nødetatene og avsender'] },
        quiz('t4-q1', 1, 'Første tiltak', [
          Q('Hva gjør du først ved et skadet kolli med radioaktivt materiale?', 'Holder avstand og rører det ikke', ['Løfter det opp', 'Tørker det av', 'Åpner det'], 'Ikke rør – trekk deg unna.'),
          Q('Hvilken myndighet skal varsles ved ulykker med radioaktivt materiale?', 'DSA', ['Mattilsynet', 'NAV', 'Skatteetaten'], 'DSA – Direktoratet for strålevern og atomsikkerhet.'),
          Q('Skal DSA varsles når en forsendelse ikke kan leveres?', 'Ja', ['Nei', 'Bare utenlands', 'Bare for 7E'], 'Læreplanen 4.3.'),
          Q('Kan du spise matpakken nær et skadet kolli?', 'Nei, du kan få radioaktivt stoff i deg', ['Ja', 'Ja, hvis du vasker hendene etterpå', 'Ja, hvis kolliet er hvitt'], 'Unngå opptak.'),
          Q('Hva gjør du med personer som kan være forurenset?', 'Holder dem igjen til de er kontrollert', ['Sender dem hjem', 'Sender dem på jobb', 'Ingenting'], 'Hindre spredning.'),
          Q('Hva skal skje med et forurenset kjøretøy?', 'Kontrolleres og rengjøres før det brukes igjen', ['Brukes som vanlig', 'Selges', 'Vaskes med hageslange i gata'], 'Rengjøring etter regler.')
        ]),
        tf('t4-tf', 2, 'Sant eller usant: uhell', [
          ['Det er greit å flytte et skadet kolli med hendene hvis du har hansker.', false, 'Ikke rør skadet kolli – vent på fagfolk.'],
          ['Begrens tiden du er nær et skadet kolli.', true, 'Tid er en del av strålevernet.'],
          ['Avsender skal ha gitt instrukser om forholdsregler.', true, 'Følg dem.'],
          ['Du skal varsle DSA bare hvis noen er skadet.', false, 'Også ved unormale hendelser og når forsendelsen ikke kan leveres.']
        ]),
        quiz('t4-q2', 2, 'Handle ved ulykke', [
          Q('Du har kollidert, og et kolli med 7C ligger knust på vegen. Det er folk i nærheten. Hva gjør du?', 'Holder folk unna, sperrer av, varsler 110 og DSA, og holder selv avstand', ['Samler bitene', 'Kjører videre', 'Ber folk hjelpe deg å rydde'], 'Hindre eksponering og spredning.'),
          Q('Mottakeren er stengt, og du kan ikke levere. Hva gjør du?', 'Varsler arbeidsgiveren og DSA, og oppbevarer lasten trygt etter instrukser', ['Setter kolliene utenfor døra', 'Kjører hjem med dem i garasjen', 'Kaster dem'], 'Forsendelse som ikke kan leveres, skal varsles.')
        ]),
        quiz('t4-q3', 3, 'Vurder hendelsen', [
          Q('Hvorfor er det farlig å «rydde opp» selv etter et uhell med klasse 7?', 'Du kan få høy dose og spre forurensning til deg selv og andre', ['Det er ikke farlig', 'Det tar for lang tid', 'Du får ikke betalt'], 'La fagfolk med måleutstyr håndtere det.'),
          Q('Hvorfor er type B-kolli laget for å tåle ulykker?', 'Innholdet er så aktivt at det ikke må slippe ut selv ved kraftig kollisjon eller brann', ['For å være pene', 'For å være lette', 'For å spare penger'], 'Krav til emballasje etter hvor farlig innholdet er.'),
          Q('Hva er den viktigste grunnen til at føreren skal varsle raskt?', 'Fagfolk med måleutstyr kan komme og begrense skadene', ['For å få ny last', 'For forsikringen', 'Det haster ikke'], 'Rask varsling gir raske tiltak.'),
          Q('En forbipasserende vil hjelpe og går mot det knuste kolliet. Hva gjør du?', 'Stopper ham tydelig og forklarer at området er farlig', ['Lar ham hjelpe', 'Ber ham ta bilde', 'Gir ham hansker'], 'Hold folk unna.')
        ]),
        { type: 'reflect', id: 't4-r1', nivaa: 3, tittel: 'Lag en 110-melding', q: 'Skriv en øvingsmelding til 110 etter en ulykke der et kolli med fareseddel 7B er skadet. Ikke ring et virkelig nødnummer.', punkter: ['sted og tilkomst', 'at det gjelder radioaktivt materiale, fareseddel 7B', 'om kolliet er skadet eller lekker', 'om personer er skadet eller kan være forurenset', 'at området er sperret og folk holdes unna', 'at DSA og arbeidsgiver varsles'] },
        { type: 'voks', id: 't4-voks', tittel: 'Lede uten å være sjef', tekst: ['Ved en ulykke er det ofte den som er roligst, som får de andre til å gjøre det riktige.', 'Du trenger ingen tittel for å ta ansvar og si «hold avstand».'], sporsmal: ['Når har du tatt ansvar uten å bli bedt om det?', 'Hva gjør det lettere å ta ledelsen i en krise?'], handling: 'Øv på å si rolig og tydelig: «Hold avstand. Jeg har varslet.»' }
      ]
    }
  ]
});
})();
