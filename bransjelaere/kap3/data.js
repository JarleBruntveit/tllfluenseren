/* =====================================================================
   KAPITTELDATA – Bransjelære kap 3 Bærekraftig utvikling, miljøvennlig drift og grønn logistikk
   Alle tekster, oppgaver, case og tegninger er egenprodusert for TLLfluenseren.
   Faglig grunnlag: læreboka og arbeidsboka i Bransjelære (Vg2 transport og logistikk),
   NDLA-emnet «Bærekraftig utvikling, miljøvennlig drift og grønn logistikk», FN-sambandet
   og Utdanningsdirektoratet. Ingenting er kopiert fra bøkene.
   Gjennomgående case: Ryfylke Nærfrakt AS (oppdiktet bedrift, samme som i kap 1 og 2).
   UB-spor: valgfrie oppgaver der elever med ungdomsbedrift bruker sin egen bedrift.
   Faglige presiseringer i forhold til læreboka:
   - PM10/PM2,5 betyr partikler mindre enn 10 og 2,5 mikrometer (ikke «de minste er 2,5»).
   - Vannavtrykk og CO₂-ekvivalenter er oppgitt som avrundede tall.
   - Økokjøring er skrevet for moderne lastebiler (mange ruller av seg selv / har automatgir).
   ===================================================================== */
(function(){
const NDLA_E = 'https://ndla.no/nb/e/bransjelare-tp-tol-vg2---ressurssamling/';
const NDLA_SUB = 'https://ndla.no/nb/subject:1:67a5a464-ee5b-4b21-b383-fb744460dce4/topic:878097af-9236-47e5-a2af-ced906bcd0c8/';
const N = {
  emne:        ['Bærekraftig utvikling, miljøvennlig drift og grønn logistikk', NDLA_E + 'barekraftig-utvikling-miljovennlig-drift-og-gronn-logistikk/aa59fd57fe', 'Emne'],
  framtida:    ['Hvordan vil framtida for transport- og logistikkbransjen se ut?', 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---beta/hvordan-vil-framtida-for-transport--og-logistikkbransjen-se-ut/c54b45a15a', 'Podkast'],
  gronnLog:    ['Grønn logistikk', 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---beta/gronn-logistikk/8838cd4ba0', 'Fagstoff'],
  definisjon:  ['Definisjoner av viktige begreper', 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---ressurssamling/definisjoner-av-viktige-begreper/56d6d0c78f', 'Fagstoff'],
  avfallTyper: ['Ulike typer avfall', NDLA_SUB + 'resource:1:111921', 'Fagstoff'],
  hovedinndel: ['Hovedinndelinger av avfall', NDLA_SUB + 'resource:1:112074', 'Fagstoff'],
  emballasje:  ['Emballasjeavfall', 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---beta/emballasjeavfall/f837af0fa1', 'Fagstoff'],
  naering:     ['Metall-, kartong og plastavfall fra næringslivet', NDLA_SUB + 'resource:1:112195', 'Fagstoff'],
  gronnOppg:   ['Grønn logistikk: Hva har du lært?', 'https://ndla.no/nb/r/bransjelare-tp-tol-vg2---beta/gronn-logistikk-hva-har-du-lart/9516978235', 'Oppgave'],
  lonner:      ['Lønner bærekraft seg?', 'https://ndla.no/nb/r/markedsforing-og-ledelse-1/lonner-barekraft-seg/3f7c039aa7', 'Fagstoff'],
  fn:          ['FN-sambandet: FNs bærekraftsmål', 'https://www.fn.no', 'Kilde'],
  luft:        ['Luftkvalitet i Norge – målestasjoner', 'https://luftkvalitet.miljostatus.no/', 'Kilde']
};

/* ---------- UB-spor: felles forklaring som vises over UB-oppgavene ---------- */
const UB = (tekst) => `<div class="panel" style="border-left:5px solid #f2b84b"><b>UB-spor (valgfritt).</b> Er du med i en ungdomsbedrift, bruker du <b>din egen bedrift</b> i denne oppgaven. Er du ikke med i UB, bruker du <b>Ryfylke Nærfrakt AS</b> fra kapitlet – eller en bedrift du selv kunne tenke deg å starte. ${tekst} <a href="/ungdomsbedrift/">Les mer om ungdomsbedrift →</a></div>`;

/* ---------- Forklaringstegninger (tema.figur) – egne SVG-er laget for TLLfluenseren ---------- */
const S = 'font-family="Inter,system-ui,sans-serif"';
const F = { ink:'#1b2128', gra:'#5c6670', bla:'#1d6fb8', blaL:'#e3eefa', gul:'#f2b84b', gulL:'#fdf3dc', gronn:'#1f8a4c', gronnL:'#e3f3e8', rod:'#c0392b', rodL:'#fbe7e4' };
const fSvg = (w, h, label, innhold) => `<svg viewBox="0 0 ${w} ${h}" ${S} role="img" aria-label="${label}"><rect width="${w}" height="${h}" fill="#ffffff"/>${innhold}</svg>`;
const boks = (x, y, w, h, fill, stroke, tekst, fs = 14, fw = 700) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="${fs}" font-weight="${fw}" fill="${F.ink}">${tekst}</text>`;
const pil = (x1, y1, x2, y2, farge = F.ink) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${farge}" stroke-width="2.5" marker-end="url(#pil)"/>`;
const pilDef = `<defs><marker id="pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${F.ink}"/></marker></defs>`;

const FIGUR = {
  t1: { tekst: 'Bærekraftig utvikling er en balanse: Vi skal dekke behovene våre i dag uten å ta fra dem som kommer etter oss – og uten å gå over grensen for hva naturen tåler.',
    svg: fSvg(600, 260, 'Vektskål i balanse mellom dagens behov og neste generasjons behov, stående på naturens tålegrense',
      `<path d="M300 70V190" stroke="${F.ink}" stroke-width="4"/>
       <path d="M110 90H490" stroke="${F.ink}" stroke-width="4"/>
       <path d="M110 90l-40 60h80z M490 90l-40 60h80z" fill="none" stroke="${F.gra}" stroke-width="2"/>
       ${boks(40, 150, 140, 50, F.blaL, F.bla, 'Dagens behov', 14)}
       ${boks(420, 150, 140, 50, F.gronnL, F.gronn, 'Neste generasjon', 14)}
       <path d="M250 230L300 190L350 230z" fill="${F.gulL}" stroke="${F.gul}" stroke-width="2"/>
       <text x="300" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="${F.ink}">Naturens tålegrense</text>
       <text x="300" y="40" text-anchor="middle" font-size="16" font-weight="800" fill="${F.ink}">Bærekraftig utvikling</text>`) },
  t2: { tekst: 'En energibærer lagrer energi slik at et kjøretøy kan ta den med seg. Lager og terminaler kan få strøm direkte fra nettet eller egne solceller.',
    svg: fSvg(600, 280, 'Energikilder til venstre, energibærere i midten og kjøretøy til høyre',
      `${pilDef}
       <text x="90" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Energikilde</text>
       <text x="300" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Energibærer</text>
       <text x="510" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="${F.ink}">Bruk</text>
       ${boks(20, 50, 140, 44, F.gronnL, F.gronn, 'Vann, sol, vind', 13)}
       ${boks(20, 120, 140, 44, F.gronnL, F.gronn, 'Strøm + vann', 13)}
       ${boks(20, 190, 140, 44, F.rodL, F.rod, 'Olje (fossil)', 13)}
       ${boks(230, 50, 140, 44, F.blaL, F.bla, 'Batteri', 14)}
       ${boks(230, 120, 140, 44, F.blaL, F.bla, 'Hydrogen', 14)}
       ${boks(230, 190, 140, 44, F.gulL, F.gul, 'Diesel', 14)}
       ${pil(160, 72, 226, 72)}${pil(160, 142, 226, 142)}${pil(160, 212, 226, 212)}
       ${boks(440, 120, 140, 44, '#f4f4f4', F.gra, 'Lastebil / buss', 13)}
       ${pil(370, 72, 436, 132)}${pil(370, 142, 436, 142)}${pil(370, 212, 436, 152)}
       <text x="300" y="268" text-anchor="middle" font-size="12" fill="${F.gra}">Hydrogen lages ved elektrolyse av vann. Det krever strøm.</text>`) },
  t5: { tekst: 'Fra vugge til grav og tilbake til vugge: Varene går nedstrøms til kunden (logistikk). Emballasje, retur og avfall går oppstrøms tilbake (returlogistikk) og blir nye råvarer.',
    svg: fSvg(600, 300, 'Kretsløp fra råvare via produsent, grossist og butikk til forbruker, og tilbake via sortering og gjenvinning',
      `${pilDef}
       ${boks(20, 40, 120, 44, F.gronnL, F.gronn, 'Råvare', 13)}
       ${boks(170, 40, 120, 44, F.blaL, F.bla, 'Produsent', 13)}
       ${boks(320, 40, 120, 44, F.blaL, F.bla, 'Grossist', 13)}
       ${boks(460, 40, 120, 44, F.blaL, F.bla, 'Butikk', 13)}
       ${boks(460, 200, 120, 44, F.gulL, F.gul, 'Forbruker', 13)}
       ${boks(250, 200, 150, 44, F.rodL, F.rod, 'Sortering', 13)}
       ${boks(20, 200, 140, 44, F.gronnL, F.gronn, 'Gjenvinning', 13)}
       ${pil(140, 62, 166, 62)}${pil(290, 62, 316, 62)}${pil(440, 62, 456, 62)}${pil(520, 84, 520, 196)}
       ${pil(460, 222, 404, 222)}${pil(250, 222, 164, 222)}${pil(80, 200, 80, 88)}
       <text x="300" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="${F.bla}">Nedstrøms vareflyt = logistikk →</text>
       <text x="300" y="275" text-anchor="middle" font-size="13" font-weight="700" fill="${F.rod}">← Oppstrøms vareflyt = returlogistikk</text>`) },
  t6: { tekst: 'Bærekraftig utvikling er målet. Miljøvennlig drift og grønn logistikk er to måter transport- og logistikkbransjen kan bidra på.',
    svg: fSvg(600, 300, 'Trekant med bærekraftig utvikling øverst og miljøvennlig drift og grønn logistikk nederst',
      `<path d="M300 70L120 230H480z" fill="${F.gronnL}" stroke="${F.gronn}" stroke-width="2"/>
       ${boks(190, 20, 220, 50, F.gulL, F.gul, 'Bærekraftig utvikling (målet)', 14, 800)}
       ${boks(20, 220, 220, 56, F.blaL, F.bla, 'Miljøvennlig drift', 14, 800)}
       ${boks(360, 220, 220, 56, F.blaL, F.bla, 'Grønn logistikk', 14, 800)}
       <text x="130" y="296" text-anchor="middle" font-size="12" fill="${F.gra}">kjøretøy, truck, bygg, energi</text>
       <text x="470" y="296" text-anchor="middle" font-size="12" fill="${F.gra}">vareflyt, retur, avfall</text>
       <text x="300" y="170" text-anchor="middle" font-size="15" font-weight="700" fill="${F.ink}">Alt henger sammen</text>`) }
};

TLL.registrer({
  id: 'bl-kap3',
  fag: 'Bransjelære',
  nr: 3,
  tittel: 'Bærekraftig utvikling, miljøvennlig drift og grønn logistikk',
  kortTittel: 'Bærekraft og grønn logistikk',
  oppsett: 'fokus',
  ingress: 'Hva bærekraftig utvikling betyr, hvilke av FNs bærekraftsmål du kan bidra til i jobben, hvordan vi måler klimaavtrykk, hvordan du kjører og arbeider miljøvennlig, og hva grønn logistikk er. Til slutt ser du hvordan alt henger sammen. Elever med ungdomsbedrift kan bruke sin egen bedrift i UB-sporet.',
  kompetansemal: [
    { kode: 'TOL02-01 · Bransjelære', tekst: 'gjøre rede for begrepene og forklare sammenhengen mellom bærekraftig utvikling, miljøvennlig drift og grønn logistikk' }
  ],
  ressursomrade: 'bransjelaere',
  /* Faste poster (se transport-logistikk-lofteoperasjoner/felles/README.md):
     lenke = klar, false = ikke tilgjengelig, utelatt = «Kommer». Lysark, avatarvideo og spill kommer. */
  fastePoster: {
    spill: '/spill/kjapt/?k=bl-kap3',
    begreper: '/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:3',
    ovelsesbank: false
  },
  exitTicket: [
    'Forklar med egne ord hva bærekraftig utvikling betyr, og gi ett eksempel fra transport eller lager.',
    'Hva er forskjellen på miljøvennlig drift og grønn logistikk? Gi ett eksempel på hver.',
    'Hva er det viktigste du har lært i dette kapitlet, og hva er du fortsatt usikker på?'
  ],
  ressurser: {
    presentasjon: 'https://gamma.app/docs/Brekraftig-utvikling-miljvennlig-drift-og-grnn-logistikk-gusgnnvyjcjjif8',
    laerebok: 'Bransjelære, kapittel 3 (s. 77–96)',
    arbeidsbok: 'Arbeidsboka i bransjelære, kapittel 3 (oppgave 3.1 og utover)',
    ndlaEmne: N.emne[1],
    ndlaEmneNavn: 'Emnet «Bærekraftig utvikling, miljøvennlig drift og grønn logistikk» på NDLA'
  },
  temaer: [
  /* ================================================================ T1 */
  {
    id: 't1', lok: 'A-01', tittel: 'Bærekraftig utvikling og bærekraftsmålene',
    figur: FIGUR.t1,
    kort: 'Hva bærekraftig utvikling betyr, hvor begrepet kommer fra, FNs 17 bærekraftsmål og hvorfor felles ressurser må reguleres.',
    bok: 'Læreboka 3.1 og 3.2 (s. 78–87)',
    mal: ['forklare hva bærekraftig utvikling betyr og hvor begrepet kommer fra','nevne bærekraftsmål som er viktige for transport og logistikk, og gi eksempler fra yrket','forklare allmenningens tragedie og hvorfor felles ressurser må reguleres'],
    punkter: [
      'Begrepet <b>bærekraftig utvikling</b> ble kjent gjennom rapporten «Vår felles framtid» fra 1987. Kommisjonen som skrev den, ble ledet av Gro Harlem Brundtland og kalles ofte <b>Brundtland-kommisjonen</b>.',
      'Bærekraftig utvikling betyr at vi <b>dekker behovene våre i dag uten å ødelegge mulighetene</b> for dem som kommer etter oss. To ting er viktige: Fattige må få dekket grunnleggende behov, og naturen har en grense for hva den tåler.',
      'I 2015 vedtok FN <b>17 bærekraftsmål</b> med <b>169 delmål</b> som skal nås innen 2030. Målene handler blant annet om å utrydde fattigdom, minske ulikhet og stoppe klimaendringene.',
      'Mål som er særlig viktige i transport og logistikk: <b>3</b> god helse (færre trafikkulykker), <b>4</b> god utdanning (livslang læring), <b>7</b> ren energi, <b>9</b> infrastruktur, <b>12</b> ansvarlig forbruk og produksjon og <b>13</b> stoppe klimaendringene.',
      'Mål 9 handler også om <b>universell utforming</b>: Samfunnet skal lages slik at flest mulig kan delta, uansett funksjonsevne – for eksempel lavgulvbusser og trinnfrie holdeplasser.',
      'Sjåfører og logistikkoperatører jobber i to kretsløp: <b>varekretsløpet</b> (råvare → produksjon → handel → forbruker → avfall → gjenvinning) og <b>personkretsløpet</b> (bosted → jobb eller skole → butikk → fritid).',
      '<b>Regneeksempel:</b> En time har 3 600 sekunder. Med 3 sekunder mellom hver bil kommer 3 600 : 3 = <b>1 200 biler i timen</b> gjennom ett felt. Kommer det flere, blir det kø – og køer gir mer luftforurensning. En buss tar mange flere personer i det samme feltet.',
      '<b>Allmenningens tragedie</b>: Når mange bruker en felles ressurs (lufta, havet, vegen) og hver bare tenker på sin egen gevinst, blir ressursen overbelastet for alle. Derfor må myndighetene regulere bruken.'
    ],
    ndla: [N.emne, N.framtida, N.lonner, N.fn],
    arbeidsbok: '3.14, 3.17, 3.18, 3.26, 3.32',
    aktiviteter: [
      { type:'voks', id:'t1-voks', tittel:'Hva etterlater du deg?', tekst:['Tenk på campingplassen: Den beste regelen er å forlate plassen litt finere enn du fant den.','Bærekraft er den samme tanken for hele jorda. Du låner den bare – av dem som kommer etter deg.','Ingen kan redde verden alene. Men summen av små valg fra millioner av mennesker er det som faktisk endrer noe.'], sporsmal:['Hva vil du at verden skal ha mer av når du er 50 år?','Hvilket lite valg i hverdagen din tror du betyr mest for miljøet?'], handling:'Velg ett av de 17 bærekraftsmålene som du bryr deg om, og fortell én person hvorfor.' },
      { type:'flash', id:'t1-flash', tittel:'Begrepskort: bærekraftig utvikling', kort:[
        ['Bærekraftig utvikling','Utvikling som dekker behovene i dag uten å ødelegge mulighetene for dem som kommer etter oss.'],
        ['«Vår felles framtid»','Rapport fra 1987 som gjorde begrepet bærekraftig utvikling kjent.'],
        ['Brundtland-kommisjonen','FN-kommisjonen som skrev «Vår felles framtid», ledet av Gro Harlem Brundtland.'],
        ['Bærekraftsmålene','FNs 17 mål for en bærekraftig verden innen 2030.'],
        ['Delmål','Mer konkrete mål under hvert bærekraftsmål. Det finnes 169 delmål.'],
        ['2030-agendaen','FNs plan fra 2015 med de 17 bærekraftsmålene.'],
        ['Varekretsløpet','Veien en vare går fra råvare til forbruker og tilbake som avfall og gjenvinning.'],
        ['Personkretsløpet','Reisene vi gjør mellom bosted, jobb eller skole, butikker og fritid.'],
        ['Allmenningens tragedie','En felles ressurs blir overbelastet fordi hver enkelt bare tenker på sin egen gevinst.'],
        ['Universell utforming','Å lage samfunnet slik at flest mulig kan bruke det, uansett funksjonsevne.'],
        ['Livslang læring','Å fortsette å lære nye ting gjennom hele arbeidslivet.'],
        ['Livsstil','Summen av levevanene og valgene dine, for eksempel kosthold, aktivitet og døgnrytme.']
      ]},
      { type:'quiz', id:'t1-q1', nivaa:1, tittel:'Hva er bærekraftig utvikling?', sp:[
        { q:'Hva betyr bærekraftig utvikling?', a:['At vi dekker behovene i dag uten å ødelegge for dem som kommer etter oss','At alle skal kjøre elbil','At økonomien skal vokse så fort som mulig','At vi skal slutte å bruke naturressurser helt'], r:0, f:'Det handler om balanse mellom behovene våre i dag og mulighetene til neste generasjon.' },
        { q:'Hvem ledet kommisjonen som gjorde begrepet bærekraftig utvikling kjent?', a:['Erna Solberg','Gro Harlem Brundtland','Jens Stoltenberg','Greta Thunberg'], r:1, f:'Gro Harlem Brundtland ledet kommisjonen bak rapporten «Vår felles framtid» (1987).' },
        { q:'Hvor mange bærekraftsmål har FN?', a:['10','12','17','169'], r:2, f:'Det er 17 mål. 169 er antallet delmål.' },
        { q:'Hvilket år skal bærekraftsmålene være nådd?', a:['2025','2030','2040','2050'], r:1, f:'Målene ble vedtatt i 2015 og gjelder fram til 2030.' },
        { q:'Hvilket bærekraftsmål handler om å stoppe klimaendringene?', a:['Mål 3','Mål 9','Mål 13','Mål 17'], r:2, f:'Mål 13 handler om å handle raskt mot klimaendringene og følgene av dem.' },
        { q:'Hva er universell utforming?', a:['At alle busser skal ha samme farge','At samfunnet lages slik at flest mulig kan bruke det, uansett funksjonsevne','At alle varer skal ha strekkode','At alle veier skal ha fire felt'], r:1, f:'For eksempel lavgulvbusser, ramper og tydelige skilt.' }
      ]},
      { type:'tf', id:'t1-tf', nivaa:1, tittel:'Sant eller usant: bærekraft', ps:[
        ['Bærekraftsmålene har 169 delmål.', true, '17 hovedmål og 169 delmål til sammen.'],
        ['Bærekraftig utvikling handler bare om miljø, ikke om fattigdom.', false, 'Begrepet handler også om at fattige skal få dekket grunnleggende behov.'],
        ['Rapporten «Vår felles framtid» kom i 1987.', true, 'Den gjorde begrepet bærekraftig utvikling kjent over hele verden.'],
        ['Allmenningens tragedie betyr at en felles ressurs blir overbelastet.', true, 'Når ingen tar ansvar for helheten, blir ressursen ødelagt for alle.'],
        ['Mål 3 om god helse har ingenting med trafikk å gjøre.', false, 'Ett av delmålene handler om å få ned antall drepte og skadde i trafikken.'],
        ['Sjåfører jobber både i varekretsløpet og i personkretsløpet.', true, 'Godssjåfører frakter varer, bussjåfører frakter personer.']
      ]},
      { type:'match', id:'t1-m1', nivaa:2, tittel:'Bærekraftsmål i yrket', instr:'Koble bærekraftsmålet med et eksempel fra transport og logistikk.', par:[
        ['Mål 3 – God helse','Sjåføren holder fartsgrensen og tar pauser'],
        ['Mål 4 – God utdanning','Sjåføren tar etterutdanning for yrkessjåførkompetanse (YSK)'],
        ['Mål 7 – Ren energi','Terminalen får solceller på taket'],
        ['Mål 9 – Infrastruktur','Holdeplassen bygges uten trinn, så rullestolbrukere kommer om bord'],
        ['Mål 12 – Ansvarlig forbruk og produksjon','Lageret bruker returpaller og mindre plastfolie'],
        ['Mål 13 – Stoppe klimaendringene','Bedriften bytter dieselbiler med utslippsfrie biler']
      ]},
      { type:'quiz', id:'t1-q2', nivaa:2, tittel:'Bærekraft i praksis', sp:[
        { q:'Ryfylke Nærfrakt lar sjåførene ta etterutdanning hvert femte år. Hvilket bærekraftsmål bidrar det mest til?', a:['Mål 4 – god utdanning og livslang læring','Mål 14 – livet i havet','Mål 2 – utrydde sult','Mål 16 – fred og rettferdighet'], r:0, f:'Etterutdanning er livslang læring, som er en del av mål 4.' },
        { q:'Med 3 sekunder mellom bilene, hvor mange biler kan passere i ett felt på en time?', a:['600','1 200','3 600','10 800'], r:1, f:'3 600 sekunder : 3 sekunder = 1 200 biler.' },
        { q:'Hvorfor kan kollektivtransport være mer bærekraftig enn privatbil i byer?', a:['Fordi bussen kjører fortere','Fordi én buss frakter mange personer og tar mindre vegkapasitet per person','Fordi busser aldri slipper ut noe','Fordi det er gratis'], r:1, f:'Flere personer per kjøretøy gir mindre kø og mindre utslipp per reise.' },
        { q:'Fiskere tar så mye fisk at bestanden nesten forsvinner. Hva er dette et eksempel på?', a:['Universell utforming','Allmenningens tragedie','Livslang læring','Grønn logistikk'], r:1, f:'Havet er en felles ressurs. Hver fisker tjener på å ta mer, men alle taper til slutt.' },
        { q:'En kommune bygger lavgulvbusser og trinnfrie holdeplasser. Hvilket bærekraftsmål støtter dette?', a:['Mål 9 – infrastruktur og universell utforming','Mål 7 – ren energi','Mål 15 – livet på land','Mål 1 – utrydde fattigdom'], r:0, f:'God infrastruktur skal kunne brukes av alle.' },
        { q:'Hvorfor regulerer myndighetene for eksempel utslipp og fiske?', a:['For å tjene mer penger på avgifter','For at felles ressurser ikke skal brukes opp av noen få','Fordi EU krever det i alle saker','For å gjøre det vanskelig for bedrifter'], r:1, f:'Uten regler kan kortsiktig gevinst gå foran langsiktige felles interesser.' }
      ]},
      { type:'quiz', id:'t1-q3', nivaa:3, tittel:'Vurder bærekraften', sp:[
        { q:'En vegstrekning har kø hver morgen. Hvilket tiltak er mest bærekraftig på lang sikt?', a:['Bygge ett felt til for privatbiler','Bedre kollektivtilbud og sykkelveg, slik at flere kan la bilen stå','Fjerne fartsgrensen','Flytte køen til en annen veg'], r:1, f:'Flere felt fyller seg ofte opp igjen. Færre biler per reisende løser problemet bedre.' },
        { q:'Hvorfor er det ikke nok at ett land alene tar vare på lufta og havet?', a:['Fordi forurensning ikke stopper ved grensene, og felles ressurser krever enighet mellom mange land','Fordi andre land ikke har hav','Fordi det er ulovlig','Fordi Norge er for lite til å forurense'], r:0, f:'Allmenningens tragedie gjelder også mellom land. Derfor trengs FN-avtaler.' },
        { q:'Hvorfor er livslang læring viktig for en logistikkoperatør, sett fra et bærekraftsperspektiv?', a:['Fordi bransjen endrer seg med ny teknologi, nye drivstoff og nye regler','Fordi fagbrevet går ut på dato etter to år','Fordi det gir mindre lønn','Det er ikke viktig'], r:0, f:'Nye løsninger for energi og logistikk krever at du lærer nytt hele tiden.' },
        { q:'Hvilken påstand beskriver best forholdet mellom fattigdom og bærekraft?', a:['Bærekraft handler bare om natur, fattigdom er et annet tema','Bærekraftig utvikling skal både verne naturen og gi alle mennesker mulighet til et godt liv','Fattige land må slutte å utvikle seg','Rike land trenger ikke tenke på bærekraft'], r:1, f:'Definisjonen legger vekt på både grunnleggende behov og naturens tålegrense.' }
      ]},
      { type:'reflect', id:'t1-r1', nivaa:2, tittel:'Allmenningens tragedie i trafikken', q:'Vegene inn til byen er en felles ressurs. Forklar hvordan allmenningens tragedie kan oppstå i rushtrafikken, og foreslå tiltak som kan løse problemet.', punkter:[
        'Forklar hva allmenningens tragedie er',
        'Bruk regneeksempelet med 1 200 biler i timen',
        'Minst to konsekvenser av kø (for miljø, økonomi eller sjåfører)',
        'Minst to tiltak, for eksempel kollektivtransport, sykkel eller bompenger',
        'Hvem som har ansvar for å gjennomføre tiltakene'
      ]}
    ]
  },
  /* ================================================================ T2 */
  {
    id: 't2', lok: 'A-02', tittel: 'Energi og energibærere',
    figur: FIGUR.t2,
    kort: 'Forskjellen på fossil og fornybar energi, hvorfor Norge står i en særstilling, og hvilke energibærere kjøretøyene kan bruke.',
    bok: 'Læreboka 3.2, bærekraftsmål 7 (s. 84–86)',
    mal: ['skille mellom fossile og fornybare energikilder','forklare hva en energibærer er, og nevne energibærere for kjøretøy','vurdere fordeler og ulemper ved diesel, batteri og hydrogen i transport'],
    punkter: [
      'Bærekraftsmål 7 handler om <b>ren energi til alle</b>: mer fornybar energi og bedre utnyttelse av energien vi har.',
      '<b>Fossil energi</b> (olje, gass og kull) er dannet av organisk materiale over millioner av år. Når vi brenner den, slipper vi ut CO₂ og andre stoffer som forurenser lufta og varmer opp kloden.',
      '<b>Fornybar energi</b> kommer fra kilder som ikke tar slutt: vannkraft, solkraft, vindkraft, bølge- og tidevannskraft og jordvarme.',
      'Norge står i en <b>særstilling</b>: Vi har mye vannkraft fra vannmagasiner i fjellet, og vi har samtidig olje og gass.',
      'Lager og terminaler står på faste steder og kan få strøm fra nettet, fra egne solcellepaneler på taket eller fra et aggregat i reserve.',
      'Kjøretøy trenger en <b>energibærer</b> – noe som lagrer energi og kan tas med: <b>diesel og bensin</b>, <b>batteri</b>, <b>hydrogen</b> eller <b>biodrivstoff</b> (for eksempel biogass).',
      '<b>Batterielektriske</b> kjøretøy har ingen utslipp fra eksosrøret, men produksjonen av batteriet gir utslipp, og lading tar tid. <b>Hydrogen</b> lages ved elektrolyse av vann, som krever strøm. I en brenselcelle blir hydrogen og oksygen til strøm og vann.',
      'Alle kjøretøy lager <b>svevestøv</b> fra dekk, bremser og vegbane – også elektriske kjøretøy.'
    ],
    ndla: [N.emne, N.framtida, N.definisjon],
    arbeidsbok: '3.16, 3.27, 3.28',
    aktiviteter: [
      { type:'voks', id:'t2-voks', tittel:'Du er med på det grønne skiftet', tekst:['Om noen år kjører kanskje de fleste lastebilene på strøm eller hydrogen. Det betyr nye rutiner for lading, fylling og planlegging.','De som lærer det nye først, blir de som andre spør om råd.','Nysgjerrighet er en arbeidsferdighet – ikke bare en egenskap.'], sporsmal:['Hva vet du om hvordan en elektrisk lastebil skiller seg fra en dieselbil?','Hvem kan du spørre for å lære mer?'], handling:'Finn ut om bedriften du er i praksis hos (eller en bedrift du kjenner), har kjøretøy eller truck som går på strøm eller hydrogen.' },
      { type:'flash', id:'t2-flash', tittel:'Begrepskort: energi', kort:[
        ['Fossil energi','Energi fra olje, gass og kull, som er dannet over millioner av år.'],
        ['Fornybar energi','Energi fra kilder som ikke tar slutt, som vann, sol og vind.'],
        ['Vannkraft','Strøm som lages når vann fra et magasin driver en turbin.'],
        ['Solcellepanel','Panel som gjør sollys om til strøm.'],
        ['Jordvarme','Varme fra jordas indre. Kalles også geotermisk energi.'],
        ['Energibærer','Noe som lagrer energi og kan tas med, for eksempel batteri, diesel eller hydrogen.'],
        ['Batterielektrisk kjøretøy','Kjøretøy som går på strøm fra et oppladbart batteri.'],
        ['Hydrogen','Gass som kan lages av vann med strøm, og som kan gi strøm igjen i en brenselcelle.'],
        ['Elektrolyse','Å spalte vann til hydrogen og oksygen ved hjelp av strøm.'],
        ['Brenselcelle','Del i kjøretøyet som lager strøm av hydrogen og oksygen. Det eneste utslippet er vann.'],
        ['Biodrivstoff','Drivstoff laget av biologisk materiale, for eksempel biogass fra matavfall.'],
        ['Aggregat','Generator som lager strøm, ofte brukt som reservestrøm.']
      ]},
      { type:'sort', id:'t2-s1', nivaa:1, tittel:'Fossil eller fornybar?', instr:'Sorter energikildene.', kat:['Fossil','Fornybar'], items:[
        ['Olje',0,'Olje er dannet over millioner av år og tar slutt.'],
        ['Naturgass',0,'Gass fra Nordsjøen er fossil.'],
        ['Kull',0,'Kull er fossilt.'],
        ['Vannkraft',1,'Regnet fyller magasinene igjen.'],
        ['Vindkraft',1,'Vinden tar ikke slutt.'],
        ['Solkraft',1,'Sola skinner hver dag.'],
        ['Jordvarme',1,'Varmen fra jordas indre fornyes hele tiden.'],
        ['Bølgekraft',1,'Bølgene lages av vind og tidevann.']
      ]},
      { type:'quiz', id:'t2-q1', nivaa:1, tittel:'Energi og energibærere', sp:[
        { q:'Hva er en energibærer?', a:['Noe som lagrer energi og kan tas med, for eksempel et batteri','En person som bærer drivstoff','En kraftlinje','Et vannkraftverk'], r:0, f:'Kjøretøy trenger en energibærer fordi de ikke kan kobles til strømnettet mens de kjører.' },
        { q:'Hvilken energikilde er fossil?', a:['Vindkraft','Diesel laget av råolje','Vannkraft','Solkraft'], r:1, f:'Diesel lages av råolje, som er fossil.' },
        { q:'Hva gjør Norge spesielt når det gjelder energi?', a:['Vi har verken olje eller vannkraft','Vi har mye vannkraft og samtidig olje og gass','Vi har bare kullkraft','Vi kjøper all strøm fra utlandet'], r:1, f:'Norge har både fornybar vannkraft og fossil olje og gass.' },
        { q:'Hvordan lager vi hydrogen fra vann?', a:['Ved å fryse vannet','Ved elektrolyse, der strøm spalter vannet','Ved å koke vannet','Ved å blande vannet med diesel'], r:1, f:'Elektrolyse spalter vann til hydrogen og oksygen. Det krever strøm.' },
        { q:'Hva kommer ut av eksosen på et hydrogenkjøretøy med brenselcelle?', a:['CO₂','Svoveldioksid','Vann','Diesel'], r:2, f:'Brenselcellen lager strøm av hydrogen og oksygen, og utslippet er vann.' },
        { q:'Hvilket bærekraftsmål handler om ren energi?', a:['Mål 3','Mål 7','Mål 12','Mål 15'], r:1, f:'Mål 7 handler om ren og rimelig energi til alle.' }
      ]},
      { type:'tf', id:'t2-tf', nivaa:2, tittel:'Sant eller usant: energi i transport', ps:[
        ['Elektriske lastebiler lager ikke svevestøv.', false, 'Svevestøv kommer også fra dekk, bremser og vegbane.'],
        ['Produksjonen av batterier gir utslipp, selv om bilen ikke har utslipp fra eksosen.', true, 'Derfor ser vi på hele livsløpet når vi vurderer miljøeffekten.'],
        ['Hydrogen er bare så rent som strømmen som brukes til å lage det.', true, 'Lages hydrogenet med fornybar strøm, blir det mye renere enn med fossil strøm.'],
        ['En terminal kan ikke produsere strøm selv.', false, 'Den kan for eksempel ha solcellepaneler på taket.'],
        ['Biogass kan lages av matavfall.', true, 'Biogass er et eksempel på biodrivstoff.'],
        ['Fossil energi er like raskt fornybar som vannkraft.', false, 'Fossil energi har tatt millioner av år å danne.']
      ]},
      { type:'quiz', id:'t2-q2', nivaa:2, tittel:'Velg energi i praksis', sp:[
        { q:'Ryfylke Nærfrakt kjører korte ruter i byen og står på terminalen hver natt. Hvilken energibærer passer ofte godt?', a:['Batteri, fordi bilen kan lades om natta','Hydrogen, fordi det finnes fyllestasjoner overalt','Diesel, fordi det ikke finnes alternativer','Kull'], r:0, f:'Korte, faste ruter og lading om natta passer godt for batterielektriske biler.' },
        { q:'En sjåfør kjører langtransport fra Stavanger til Trondheim. Hvilken utfordring er størst med batteri i dag?', a:['At bilen blir for lett','Lang ladetid og behov for ladestasjoner langs ruta','At batteriet slipper ut CO₂ mens det kjører','At batteriet ikke virker om sommeren'], r:1, f:'Lange turer krever planlegging av lading og tid til å lade.' },
        { q:'Terminalen har stort, flatt tak og mye strømforbruk om dagen. Hva kan være et godt tiltak?', a:['Solcellepaneler på taket','Et dieselaggregat i drift hele dagen','Å slå av all belysning','Å flytte terminalen'], r:0, f:'Solcellepaneler gir fornybar strøm der den brukes.' },
        { q:'Hvorfor har sykehus og andre viktige institusjoner aggregater?', a:['For å spare penger','For å ha reservestrøm hvis strømmen går','For å lade elbiler','Fordi det er pent'], r:1, f:'Et aggregat kobles inn når strømnettet faller ut.' },
        { q:'Hvilken energibærer gir raskest fylling for en tung lastebil uten fossilt utslipp fra eksosen?', a:['Batteri','Hydrogen','Diesel','Bensin'], r:1, f:'Hydrogen fylles omtrent like raskt som diesel, men det finnes foreløpig få fyllestasjoner.' },
        { q:'En dieselbil kjører på tomgang i 20 minutter mens sjåføren venter. Hva er riktig?', a:['Det bruker ikke drivstoff','Det bruker drivstoff og gir utslipp uten at bilen flytter seg','Det lader batteriet til en elbil','Det er påbudt'], r:1, f:'Tomgang er bortkastet energi og forurenser lokalt.' }
      ]},
      { type:'quiz', id:'t2-q3', nivaa:3, tittel:'Vurder energivalgene', sp:[
        { q:'Hvorfor er det ikke nok å se bare på utslippet fra eksosrøret når vi vurderer hvor miljøvennlig et kjøretøy er?', a:['Fordi produksjon av kjøretøy, batteri og drivstoff også gir utslipp','Fordi eksosrøret er vanskelig å måle','Fordi utslipp fra eksos ikke er farlig','Fordi alle kjøretøy slipper ut like mye'], r:0, f:'Vi må se på hele livsløpet: produksjon, bruk og gjenvinning.' },
        { q:'Hydrogen lages med strøm fra et kullkraftverk. Hva er den beste vurderingen?', a:['Hydrogenet er helt utslippsfritt uansett','Kjøretøyet har ikke utslipp fra eksosen, men produksjonen av hydrogenet gir store utslipp','Det er bedre enn alt annet','Det er umulig å lage hydrogen med kullkraft'], r:1, f:'Hvor ren energibæreren er, avhenger av hvordan energien ble laget.' },
        { q:'Hvorfor kan Norge ha en fordel når transporten skal over på strøm?', a:['Fordi strømmen vår i stor grad kommer fra fornybar vannkraft','Fordi Norge har kortest veier','Fordi det ikke er vinter i Norge','Fordi Norge ikke har dieselbiler'], r:0, f:'Elektriske kjøretøy blir mer miljøvennlige når strømmen er fornybar.' },
        { q:'Ryfylke Nærfrakt skal bytte ut en dieselbil. Hvilken opplysning er MINST viktig for valget?', a:['Hvor lange rutene er','Om det finnes lading eller fylling der bilen står','Hvilken farge bilen har','Hva bilen og energien koster over hele levetiden'], r:2, f:'Rutelengde, infrastruktur og totalkostnad avgjør. Fargen spiller ingen rolle.' }
      ]},
      { type:'case', id:'t2-case', nivaa:3, tittel:'Case: Ny distribusjonsbil', intro:'Ryfylke Nærfrakt skal kjøpe en ny lastebil til varelevering i Stavanger sentrum. Bilen kjører 150 km om dagen og står på terminalen om natta. Daglig leder vil ha et miljøvennlig valg som også fungerer i praksis.', steg:[
        { q:'Hva bør bedriften finne ut først?', valg:[
          { t:'Hvor langt bilen kjører, og hvor og når den kan lades eller fylles', ok:true, f:'Riktig. Kjøremønsteret avgjør hvilken energibærer som passer.' },
          { t:'Hvilken bil naboen har', ok:false, f:'Det sier lite om behovet til bedriften.' },
          { t:'Hvilket merke som har finest logo', ok:false, f:'Utseende er ikke viktig for miljø og drift.' }
        ]},
        { q:'Bilen kjører 150 km og står stille om natta. Hvilken energibærer passer best?', valg:[
          { t:'Batteri, med lading på terminalen om natta', ok:true, f:'Riktig. Korte, faste ruter og nattlading passer godt for batterielektrisk drift.' },
          { t:'Diesel, fordi det er det vanlige', ok:false, f:'Det gir utslipp, og det finnes gode utslippsfrie alternativer for denne bruken.' },
          { t:'Hydrogen, selv om nærmeste fyllestasjon er langt unna', ok:false, f:'Uten fyllestasjon i nærheten blir hydrogen upraktisk.' }
        ]},
        { q:'Hva gjør valget enda mer bærekraftig?', valg:[
          { t:'At terminalen bruker fornybar strøm og sjåførene kjører økonomisk', ok:true, f:'Riktig. Ren strøm og god kjørestil gir lavere utslipp og kostnader.' },
          { t:'At bilen står på tomgang for å holde varmen', ok:false, f:'Det sløser energi.' },
          { t:'At bilen kjører flere tomturer', ok:false, f:'Tomturer gir unødig energibruk.' }
        ]},
        { q:'Hvilken ulempe må bedriften fortsatt regne med?', valg:[
          { t:'Bilen lager svevestøv fra dekk og veg, og batteriet ga utslipp da det ble produsert', ok:true, f:'Riktig. Ingen løsning er helt uten miljøpåvirkning.' },
          { t:'Ingen – bilen har null miljøpåvirkning', ok:false, f:'Alle kjøretøy påvirker miljøet noe.' },
          { t:'Bilen slipper ut mer CO₂ enn en dieselbil', ok:false, f:'Ved bruk har den ikke utslipp fra eksosen.' }
        ]}
      ]}
    ]
  },
  /* ================================================================ T3 */
  {
    id: 't3', lok: 'B-01', tittel: 'Bærekraftig forbruk og klimaavtrykk',
    kort: 'Hva bærekraftig forbruk og produksjon er, hvordan vi måler karbonavtrykk og vannavtrykk, hva en klimakvote er – og hva du selv kan gjøre.',
    bok: 'Læreboka 3.2, bærekraftsmål 12 og 13 (s. 87–92)',
    mal: ['forklare hva bærekraftig forbruk og bærekraftig produksjon er','forklare karbonavtrykk, CO₂-ekvivalenter, klimakvote og vannavtrykk','gi eksempler på valg på jobb og privat som reduserer avtrykket ditt'],
    punkter: [
      'Bærekraftsmål 12 handler om <b>bærekraftig forbruk og produksjon</b>: å dekke behovene våre med minst mulig bruk av naturressurser, giftige stoffer, avfall og utslipp.',
      '<b>Bærekraftig forbruk</b> er å bruke varer og tjenester til det vi trenger, uten at det går ut over neste generasjon. <b>Bærekraftig produksjon</b> er å bruke minst mulig ressurser og miljøgifter gjennom hele livsløpet til et produkt.',
      'Maslows <b>behovspyramide</b> viser behovene våre fra bunnen: kroppslige behov (mat, søvn) → trygghet → sosiale behov → anerkjennelse → selvrealisering. Grunnleggende behov må dekkes først.',
      'Eksempler på delmål: <b>halvere matsvinnet</b>, ta bedre vare på kjemikalier og avfall, redusere avfall gjennom gjenbruk og gjenvinning, og sørge for at alle vet hva en bærekraftig livsstil er.',
      'Du kan bidra ved å kjøpe det du trenger, spise opp maten, bruke handleposen flere ganger, reservere deg mot reklame og velge <b>Svanemerket</b> (blant annet tannkrem uten mikroplast).',
      '<b>Karbonavtrykket</b> måles i <b>CO₂-ekvivalenter</b>. Andre klimagasser regnes om til den mengden CO₂ som gir like mye oppvarming. Lystgass er nesten 300 ganger sterkere enn CO₂, og noen gamle kjølegasser er over 10 000 ganger sterkere.',
      'En <b>klimakvote</b> er en tillatelse til å slippe ut ett tonn CO₂-ekvivalenter. Kvotene kan kjøpes og selges i Europa, og det gir utslipp en pris.',
      '<b>Vannavtrykket</b> viser hvor mye vann som går med til å lage varene vi bruker, både fra eget land og fra andre land. Eksempler: 1 kg storfekjøtt ca. 15 000 liter, 1 kg kylling ca. 4 000 liter, én bomullsgenser ca. 2 700 liter.',
      'Bærekraftsmål 13 handler om å <b>handle nå</b> mot klimaendringene. På jobb kan du for eksempel komme med forbedringsforslag til bedriften.'
    ],
    ndla: [N.emne, N.lonner, N.avfallTyper, N.fn],
    arbeidsbok: '3.11, 3.12, 3.19, 3.20, 3.21, 3.23, 3.24, 3.29, 3.31, 3.33',
    aktiviteter: [
      { type:'voks', id:'t3-voks', tittel:'Trenger jeg dette?', tekst:['Butikkene er laget for at du skal kjøpe mer enn du planla – særlig ved kassa.','Et lite stopp før du kjøper – «trenger jeg dette, eller har jeg bare lyst?» – sparer både penger og miljø.','Det handler ikke om å si nei til alt. Det handler om å velge selv, i stedet for at noen andre velger for deg.'], sporsmal:['Hva kjøpte du sist som du egentlig ikke trengte?','Hvilket kjøp er du glad for at du tenkte deg om før du gjorde?'], handling:'Neste gang du handler, still deg selv spørsmålet «trenger jeg dette?» før du legger noe ekstra i kurven.' },
      { type:'flash', id:'t3-flash', tittel:'Begrepskort: forbruk og avtrykk', kort:[
        ['Bærekraftig forbruk','Å bruke varer og tjenester til det vi trenger, uten at det går ut over neste generasjon.'],
        ['Bærekraftig produksjon','Å lage varer med minst mulig ressursbruk, miljøgifter og avfall gjennom hele livsløpet.'],
        ['Maslows behovspyramide','Modell som viser menneskets behov fra kroppslige behov nederst til selvrealisering øverst.'],
        ['Matsvinn','Mat som kastes, selv om den kunne vært spist.'],
        ['Karbonavtrykk','Hvor mye klimagasser et produkt, en tjeneste eller en person slipper ut.'],
        ['CO₂-ekvivalent','Måleenhet som regner om alle klimagasser til den mengden CO₂ som gir like mye oppvarming.'],
        ['Klimagass','Gass som holder på varmen i atmosfæren, for eksempel CO₂, metan og lystgass.'],
        ['Klimakvote','Tillatelse til å slippe ut ett tonn CO₂-ekvivalenter. Kan kjøpes og selges.'],
        ['Vannavtrykk','Hvor mye vann som går med til å lage varene vi bruker.'],
        ['Svanemerket','Det offisielle nordiske miljømerket.'],
        ['Mikroplast','Svært små plastbiter som kan havne i naturen og i havet.'],
        ['Impulskjøp','Kjøp du ikke hadde planlagt, ofte fristet av plasseringen i butikken.']
      ]},
      { type:'quiz', id:'t3-q1', nivaa:1, tittel:'Forbruk og avtrykk', sp:[
        { q:'Hva måler vi karbonavtrykket i?', a:['Liter vann','CO₂-ekvivalenter','Kilowattimer','Kroner'], r:1, f:'Alle klimagasser regnes om til CO₂-ekvivalenter.' },
        { q:'Hva er en klimakvote?', a:['En bot for å kjøre for fort','En tillatelse til å slippe ut ett tonn CO₂-ekvivalenter','En billett til kollektivtransport','En skatt på vann'], r:1, f:'Kvotene gir utslipp en pris og kan kjøpes og selges.' },
        { q:'Hva viser vannavtrykket?', a:['Hvor mye vann du drikker','Hvor mye vann som går med til å lage varene du bruker','Hvor mye regn som faller','Hvor mye vann det er i havet'], r:1, f:'Det tar med vann brukt i produksjonen, også i andre land.' },
        { q:'Hva er nederst i Maslows behovspyramide?', a:['Selvrealisering','Anerkjennelse','Kroppslige behov som mat og søvn','Sosiale behov'], r:2, f:'De kroppslige behovene må dekkes først.' },
        { q:'Hvilket miljømerke er det offisielle nordiske?', a:['Svanemerket','CE-merket','Nøkkelhullet','Fairtrade'], r:0, f:'Svanemerket stiller miljøkrav til produkter og tjenester.' },
        { q:'Hvilket bærekraftsmål handler om ansvarlig forbruk og produksjon?', a:['Mål 4','Mål 7','Mål 12','Mål 16'], r:2, f:'Mål 12 handler om bærekraftige forbruks- og produksjonsmønstre.' }
      ]},
      { type:'order', id:'t3-o1', nivaa:1, tittel:'Maslows behovspyramide', instr:'Sett behovene i rekkefølge fra bunnen (øverst i lista) til toppen.', steg:[
        'Kroppslige behov (mat, drikke, søvn)','Trygghet','Sosiale behov (tilhørighet)','Anerkjennelse','Selvrealisering'
      ], f:'Behovene nederst må dekkes før de neste blir viktige.' },
      { type:'fill', id:'t3-fill', nivaa:2, tittel:'Fyll inn: klimaavtrykk', tekst:'Karbonavtrykket måles i [[CO₂-ekvivalenter]]. En [[klimakvote]] gir lov til å slippe ut ett tonn. Hvor mye vann som brukes til å lage varene våre, kalles [[vannavtrykket]]. Kjøper du [[storfekjøtt]] i stedet for kylling, bruker du omtrent fire ganger så mye vann.', ekstra:['kilowattimer','fartsgrense','svevestøv','poteter'], f:'Begge avtrykkene hjelper oss å sammenligne valg.' },
      { type:'quiz', id:'t3-q2', nivaa:2, tittel:'Bærekraftige valg', sp:[
        { q:'1 kg storfekjøtt bruker ca. 15 000 liter vann, 1 kg kylling ca. 4 000 liter. Omtrent hvor mange ganger mer vann bruker storfekjøttet?', a:['Under 2 ganger','Nesten 4 ganger','10 ganger','100 ganger'], r:1, f:'15 000 : 4 000 ≈ 3,75 – nesten fire ganger så mye.' },
        { q:'Lageret bestiller alltid mer melk enn det selger, og mye må kastes. Hvilket delmål bryter dette mest med?', a:['Halvere matsvinnet','Bygge solid infrastruktur','Fred og rettferdighet','Rent vann'], r:0, f:'Overbestilling gir matsvinn.' },
        { q:'Hvorfor regner vi om metan og lystgass til CO₂-ekvivalenter?', a:['For å kunne sammenligne og legge sammen utslipp av ulike gasser','Fordi de er ufarlige','Fordi de luktet vondt','Fordi loven krever at alle gasser heter CO₂'], r:0, f:'Med én felles enhet kan vi sammenligne og summere utslippene.' },
        { q:'Hvorfor gir klimakvoter bedrifter et insentiv til å kutte utslipp?', a:['Fordi utslipp koster penger, og kutt gjør at de kan selge kvoter','Fordi kvotene er gratis','Fordi de da slipper skatt','Fordi kvotene bare gjelder privatpersoner'], r:0, f:'Når utslipp har en pris, lønner det seg å kutte der det er billigst.' },
        { q:'Hva er et bærekraftig valg på jobb?', a:['Å legge et forbedringsforslag om mindre plastfolie i forslagskassa','Å kaste paller som kan brukes igjen','Å la lyset stå på i hele lageret om natta','Å bestille mer enn behovet for sikkerhets skyld'], r:0, f:'Forbedringsforslag er en konkret måte å påvirke produksjonen på.' },
        { q:'Hvorfor kan klær produsert i tørre land gi et stort vannavtrykk?', a:['Fordi det går mye vann til å dyrke bomull, i land der vann er en knapp ressurs','Fordi klærne er våte når de sendes','Fordi det regner mye i Norge','Fordi klær ikke inneholder vann'], r:0, f:'Vannavtrykket tar med vann brukt i andre land.' }
      ]},
      { type:'tf', id:'t3-tf', nivaa:2, tittel:'Sant eller usant: forbruk', ps:[
        ['En svanemerket tannkrem inneholder ikke mikroplast.', true, 'Svanemerket stiller krav til innholdet i produktet.'],
        ['Lystgass gir mindre oppvarming enn CO₂ per kilo.', false, 'Lystgass gir nesten 300 ganger så mye oppvarming.'],
        ['En klimakvote gjelder for ett tonn CO₂-ekvivalenter.', true, 'Det er enheten kvotene handles i.'],
        ['Vannavtrykket tar bare med vann fra Norge.', false, 'Det tar også med vann brukt i andre land.'],
        ['Å reservere seg mot uadressert reklame kan gi mindre avfall.', true, 'Mindre papir i postkassa gir mindre avfall.'],
        ['Impulskjøp er alltid bærekraftige.', false, 'Impulskjøp fører ofte til at vi kjøper ting vi ikke trenger.']
      ]},
      { type:'quiz', id:'t3-q3', nivaa:3, tittel:'Vurder avtrykket', sp:[
        { q:'Hvilket tiltak gir trolig størst reduksjon i karbonavtrykket for et grossistlager?', a:['Å bytte til fornybar strøm og redusere matsvinn','Å kjøpe nye skilt','Å male lageret grønt','Å bruke flere plastposer'], r:0, f:'Energibruk og svinn er store kilder til utslipp i et lager.' },
        { q:'Hvorfor kan det være feil å bare telle utslipp i Norge når vi vurderer forbruket vårt?', a:['Fordi mange varer lages i andre land, der utslippene og vannbruken skjer','Fordi Norge ikke har utslipp','Fordi utslipp i utlandet ikke påvirker klimaet','Fordi loven sier det'], r:0, f:'Klimaet og vannressursene er globale. Forbruket vårt gir utslipp der varene lages.' },
        { q:'En kollega mener at én person ikke kan påvirke noe. Hva er det beste motargumentet?', a:['Summen av mange små valg avgjør, og en ansatt kan også påvirke bedriftens rutiner','Han har helt rett','Bare politikere kan gjøre noe','Det hjelper bare å kjøpe elbil'], r:0, f:'Individuelle valg og forslag på jobb gir effekt når mange gjør det samme.' },
        { q:'Hvorfor er det viktig å kjenne både kortsiktige og langsiktige konsekvenser av valgene dine (mål 13)?', a:['Fordi et valg som virker billig nå, kan gi store kostnader for miljø og helse senere','Fordi bare kortsiktige konsekvenser teller','Fordi langsiktige konsekvenser ikke kan måles','Det er ikke viktig'], r:0, f:'Handlingsberedskap betyr å velge riktig ut fra hele bildet.' }
      ]},
      { type:'reflect', id:'t3-r1', nivaa:2, tittel:'UB-spor: Grønt forbruk i bedriften', vis: UB('Finn ut hvor bedriften kan redusere forbruk og avtrykk.'), q:'Gå gjennom hva bedriften din (UB-en eller Ryfylke Nærfrakt) kjøper inn og bruker i løpet av en måned. Finn tre steder der bedriften kan redusere forbruk, avfall eller utslipp, og lag et forbedringsforslag.', punkter:[
        'Tre konkrete områder (for eksempel energi, emballasje, transport eller innkjøp)',
        'Hva som er problemet i dag på hvert område',
        'Et konkret tiltak for hvert område',
        'Hvilket bærekraftsmål hvert tiltak støtter',
        'Om tiltaket også sparer penger'
      ]}
    ]
  },
  /* ================================================================ T4 */
  {
    id: 't4', lok: 'C-01', tittel: 'Miljøvennlig drift',
    kort: 'Hvordan du kjører, bruker truck og tar vare på utstyret slik at du bruker minst mulig energi – og hvorfor det sparer både miljø og penger.',
    bok: 'Læreboka 3.3 (s. 92–93)',
    mal: ['forklare hva miljøvennlig drift er','bruke prinsippene for en drivstofføkonomisk kjørestil','forklare hvorfor vedlikehold, dekktrykk og planlegging sparer miljø og penger'],
    punkter: [
      '<b>Miljøvennlig drift</b> handler om å redusere miljøskaden i arbeidet ditt: bruke minst mulig energi, unngå unødige utslipp og ta vare på utstyret.',
      'For dieselbiler gjelder <b>«hver dråpe teller»</b>. For batteribiler gjelder <b>«hver kilowattime teller»</b>, og for hydrogenbiler «hver kilo hydrogen teller».',
      'Truckene på lager og terminal har lenge vært <b>batteridrevne</b> og utslippsfrie. Miljøvennlig drift der handler om riktig lading, å slå av og å unngå unødig kjøring.',
      '<b>Drivstofføkonomisk kjørestil:</b> Se langt fram og planlegg. Hold jevn fart. Akselerer bestemt opp til ønsket fart. Velg riktig gir før bakken, så du slipper å gire ned.',
      'Slipp gassen før bakketoppen og la tyngden ta bilen ned. Bruk motorbremsen i nedoverbakker. La bilen rulle mot kryss og rødt lys i stedet for å bremse helt ned og starte på nytt.',
      'Mange nye lastebiler har automatgir og funksjoner som lar bilen rulle av seg selv. Følg produsentens råd.',
      '<b>Unngå tomgang.</b> En bil som står på tomgang, bruker energi og forurenser uten å flytte seg.',
      '<b>Forebyggende vedlikehold</b> og <b>riktig dekktrykk</b> er viktig. For lavt trykk gir mer rullemotstand, høyere forbruk og mer slitasje. God <b>ruteplanlegging</b> og fulle biler gir færre tomme kilometer.',
      'Miljøvennlig drift <b>lønner seg</b>: Drivstoff og energi er store kostnader for en transportbedrift.'
    ],
    ndla: [N.emne, N.framtida],
    arbeidsbok: '3.22',
    aktiviteter: [
      { type:'voks', id:'t4-voks', tittel:'Den rolige sjåføren', tekst:['De beste sjåførene ser ikke stresset ut. De ser langt fram, ruller inn mot rødt lys og kommer fram på tida.','Rolig kjøring sparer drivstoff, bremser og dekk – og den gjør deg tryggere.','Det er en ferdighet du kan trene på, akkurat som å rygge med henger.'], sporsmal:['Hvordan kjører du når du er stresset, sammenlignet med når du er rolig?','Hva kan du gjøre for å planlegge deg bort fra stress på jobb?'], handling:'Neste gang du sitter i en bil eller buss: Se om sjåføren ruller inn mot kryss eller bremser hardt. Hva sparer den ene måten?' },
      { type:'flash', id:'t4-flash', tittel:'Begrepskort: miljøvennlig drift', kort:[
        ['Miljøvennlig drift','Å redusere miljøskaden i arbeidet, særlig ved å bruke minst mulig energi.'],
        ['Drivstofføkonomisk kjørestil','En rolig og planlagt kjørestil som gir lavt forbruk. Kalles også økokjøring.'],
        ['Tomgang','Når motoren går uten at kjøretøyet flytter seg.'],
        ['Motorbrems','Å bremse ved hjelp av motoren i stedet for bremsene, for eksempel i nedoverbakker.'],
        ['Rullemotstand','Kraften som bremser et hjul som ruller. Øker når dekktrykket er for lavt.'],
        ['Forebyggende vedlikehold','Vedlikehold som gjøres før noe går i stykker, etter en fast plan.'],
        ['Dekktrykk','Lufttrykket i dekkene. Riktig trykk gir lavere forbruk og mindre slitasje.'],
        ['Fyllingsgrad','Hvor stor del av lasterommet som er fylt.'],
        ['Tomkjøring','Kjøring uten last, for eksempel på vei tilbake fra en levering.'],
        ['Ruteplanlegging','Å planlegge rekkefølgen på leveringene slik at bilen kjører kortest mulig.']
      ]},
      { type:'quiz', id:'t4-q1', nivaa:1, tittel:'Miljøvennlig drift', sp:[
        { q:'Hva handler miljøvennlig drift mest om?', a:['Å bruke minst mulig energi og unngå unødige utslipp i arbeidet','Å vaske bilen ofte','Å kjøre så fort som mulig','Å kjøpe nye kjøretøy hvert år'], r:0, f:'Det handler om energi, utslipp og god bruk av utstyret.' },
        { q:'Hva gjør for lavt dekktrykk?', a:['Gir lavere forbruk','Gir mer rullemotstand og høyere forbruk','Gjør bilen raskere','Har ingen betydning'], r:1, f:'Dekket deformeres mer og bremser bilen.' },
        { q:'Hva bør du gjøre i en lang nedoverbakke med en tung lastebil?', a:['Bruke motorbremsen','Holde inne kløtsjen hele veien','Bremse hardt hele tiden','Gi gass'], r:0, f:'Motorbremsen sparer bremsene og drivstoff.' },
        { q:'Hva er tomgang?', a:['Når motoren går uten at bilen flytter seg','Når bilen kjører uten last','Når bilen står på verksted','Når sjåføren har pause'], r:0, f:'Tomgang bruker energi uten nytte.' },
        { q:'Hvorfor er de fleste truckene på et lager utslippsfrie?', a:['Fordi de er batteridrevne','Fordi de går på diesel','Fordi de aldri brukes','Fordi de er laget av tre'], r:0, f:'Elektriske trucker har vært vanlige innendørs i mange år.' },
        { q:'Hva betyr «hver dråpe teller»?', a:['At små besparelser i drivstofforbruket blir store over tid','At du skal fylle drivstoff ofte','At bilen lekker','At du skal drikke vann'], r:0, f:'Mange små besparelser blir mye over et år.' }
      ]},
      { type:'sort', id:'t4-s1', nivaa:1, tittel:'Bra eller dårlig for forbruket?', instr:'Sorter vanene.', kat:['Senker forbruket','Øker forbruket'], items:[
        ['Ruller inn mot rødt lys',0,'Bilen holder farten og trenger mindre energi for å komme i gang igjen.'],
        ['Holder jevn fart',0,'Jevn fart gir lavt forbruk.'],
        ['Sjekker dekktrykket hver uke',0,'Riktig trykk gir lav rullemotstand.'],
        ['Planlegger ruta før avreise',0,'Kortere kjørelengde gir mindre forbruk.'],
        ['Lar motoren gå på tomgang i pausen',1,'Tomgang bruker energi uten nytte.'],
        ['Bremser hardt og gir mye gass',1,'Rykkete kjøring sløser energi.'],
        ['Kjører med for lavt dekktrykk',1,'Gir mer rullemotstand.'],
        ['Kjører halvtom fordi ingen planla samlasting',1,'Lav fyllingsgrad gir flere turer.']
      ]},
      { type:'quiz', id:'t4-q2', nivaa:2, tittel:'Økokjøring i praksis', sp:[
        { q:'En lastebil bruker 40 000 liter diesel i året. Sjåføren kjører økonomisk og sparer 10 %. Hvor mange liter blir spart?', a:['400 liter','4 000 liter','10 000 liter','36 000 liter'], r:1, f:'40 000 × 0,10 = 4 000 liter.' },
        { q:'Bedriften sparer 4 000 liter diesel. Dieselen koster 20 kr per liter. Hvor mye sparer bedriften?', a:['8 000 kr','20 000 kr','80 000 kr','800 000 kr'], r:2, f:'4 000 × 20 kr = 80 000 kr.' },
        { q:'Én liter diesel gir omtrent 2,7 kg CO₂. Hvor mye CO₂ sparer 4 000 liter?', a:['Ca. 1 tonn','Ca. 10,8 tonn','Ca. 108 tonn','Ca. 270 kg'], r:1, f:'4 000 × 2,7 kg = 10 800 kg = 10,8 tonn.' },
        { q:'Du ser at lyset blir rødt 300 meter foran deg. Hva er mest økonomisk?', a:['Slippe gassen og la bilen rulle inn mot lyset','Holde farten og bremse hardt til slutt','Gi gass for å rekke det','Stoppe midt i vegen'], r:0, f:'Kanskje blir det grønt før du må stoppe, og du har sluppet å bruke energi.' },
        { q:'Du venter 15 minutter på lasting ved en rampe om sommeren. Hva gjør du?', a:['Slår av motoren','Lar motoren gå for sikkerhets skyld','Gir gass med jevne mellomrom','Kjører en runde rundt kvartalet'], r:0, f:'Unødig tomgang er sløsing og forurenser lokalt.' },
        { q:'Hvorfor gir god ruteplanlegging mindre miljøbelastning?', a:['Fordi bilen kjører kortere og med færre tomme kilometer','Fordi sjåføren slipper pause','Fordi bilen blir lettere','Det gir ikke mindre belastning'], r:0, f:'Kortere kjørelengde og høyere fyllingsgrad gir lavere forbruk per levering.' }
      ]},
      { type:'tf', id:'t4-tf', nivaa:2, tittel:'Sant eller usant: drift og vedlikehold', ps:[
        ['Forebyggende vedlikehold kan redusere drivstofforbruket.', true, 'Et kjøretøy i god stand bruker mindre energi.'],
        ['Økonomisk kjøring betyr at du må kjøre mye saktere enn de andre.', false, 'Det handler om å kjøre jevnt og planlagt, ikke om å sinke trafikken.'],
        ['Miljøvennlig drift sparer bare miljøet, ikke penger.', false, 'Lavere forbruk gir lavere kostnader.'],
        ['Det er lurt å velge riktig gir før en motbakke.', true, 'Da slipper du å gire ned midt i bakken.'],
        ['Batteritrucker bør lades etter fast rutine for å vare lenge.', true, 'Riktig lading gir lengre levetid på batteriet.'],
        ['Tomkjøring er bra for miljøet.', false, 'Tomkjøring bruker energi uten å frakte noe.']
      ]},
      { type:'quiz', id:'t4-q3', nivaa:3, tittel:'Vurder driften', sp:[
        { q:'Ryfylke Nærfrakt vil kutte drivstofforbruket. Hvilken pakke med tiltak gir trolig best resultat?', a:['Kurs i økokjøring, fast kontroll av dekktrykk og bedre ruteplanlegging','Nye seteputer til sjåførene','Å vaske bilene oftere','Å kjøre om natta uten lys'], r:0, f:'Kjørestil, vedlikehold og planlegging virker sammen.' },
        { q:'Hvorfor kan miljøvennlig drift også gi bedre trafikksikkerhet?', a:['Fordi rolig og planlagt kjøring gir færre farlige situasjoner','Fordi bilen blir lettere','Fordi andre bilister kjører saktere','Det har ingen sammenheng'], r:0, f:'Den samme kjørestilen sparer energi og reduserer risiko.' },
        { q:'En sjåfør sier: «Bilen går på strøm, så det spiller ingen rolle hvordan jeg kjører.» Hva er riktig svar?', a:['Han har rett','Kjørestilen påvirker strømforbruket, rekkevidden og slitasjen på dekk og bremser','Elbiler har ikke dekk','Strøm er gratis'], r:1, f:'«Hver kilowattime teller» også på batteribiler.' },
        { q:'Bedriften måler drivstofforbruket per sjåfør. Hva er den beste måten å bruke tallene på?', a:['Gi opplæring og tilbakemelding, og belønne forbedring','Si opp den som bruker mest','Holde tallene hemmelig','Ikke bruke tallene til noe'], r:0, f:'Måling er nyttig når den brukes til læring og forbedring.' }
      ]},
      { type:'reflect', id:'t4-r1', nivaa:2, tittel:'Sjekkliste for miljøvennlig drift', q:'Lag en sjekkliste med 8–10 punkter som en sjåfør eller truckfører kan bruke for å drive mest mulig miljøvennlig. Del lista i «før turen», «under turen» og «etter turen».', punkter:[
        'Minst to punkter før turen (for eksempel dekktrykk og ruteplan)',
        'Minst tre punkter under turen (kjørestil, tomgang, motorbrems)',
        'Minst ett punkt etter turen (for eksempel lading eller avviksmelding)',
        'Forklaring på hvorfor hvert punkt sparer energi',
        'Minst ett punkt som også gjør arbeidet tryggere'
      ]}
    ]
  },
  /* ================================================================ T5 */
  {
    id: 't5', lok: 'C-02', tittel: 'Grønn logistikk',
    figur: FIGUR.t5,
    kort: 'Hva grønn logistikk er, forskjellen på logistikk og returlogistikk, «fra vugge til vugge», svevestøv og hvordan avfall sorteres og samles inn.',
    bok: 'Læreboka 3.4 (s. 93–96)',
    mal: ['forklare hva grønn logistikk er, og skille mellom logistikk og returlogistikk','forklare tankegangen «fra vugge til grav og tilbake til vugge»','forklare hva svevestøv er, og hvordan avfall sorteres og samles inn'],
    punkter: [
      '<b>Logistikk</b> er å styre vare-, penge- og informasjonsflyten mellom selgere og kjøpere. Varer som går fra råvare til sluttbruker, kalles <b>nedstrøms vareflyt</b>.',
      '<b>Returlogistikk</b> er <b>oppstrøms vareflyt</b>: Paller, emballasje, returvarer og avfall går tilbake i kjeden.',
      'Før ca. 1990 tenkte vi <b>«fra vugge til grav»</b>: Et brukt produkt ble avfall på en fylling. I dag tenker vi <b>«fra vugge til grav og tilbake til vugge»</b>: Avfall er en ressurs som kan bli nye råvarer.',
      '<b>Grønn logistikk</b> i produksjon betyr å hindre at det oppstår avfall og forurensning gjennom hele livet til et produkt. Produktet skal kunne brukes om igjen eller gjenvinnes.',
      'I forsyningskjeden betyr grønn logistikk å <b>fjerne sløsing</b> (slank produksjon, på engelsk «lean») og å bruke transport med fornybar energi og lave utslipp.',
      '<b>Svevestøv</b> er små partikler fra dekk, bremser og veg – mest fra piggdekk på tørr asfalt. <b>PM10</b> og <b>PM2,5</b> betyr partikler mindre enn 10 og 2,5 mikrometer. De minste kommer langt ned i lungene og kan skade helsa. Luftkvaliteten måles på faste stasjoner.',
      'For <b>husholdninger</b> betyr grønn logistikk <b>kildesortering</b> etter kommunens avfallskalender. Ordningene er ulike fra kommune til kommune.',
      'Bedrifter har ansvar for sitt eget <b>næringsavfall</b>, for eksempel papp, plastfolie og paller, og må levere det til godkjent mottak.',
      'Aktørene som samler inn og behandler avfall, er kommunale og interkommunale selskaper, private innsamlere og avfallsorganisasjoner. Sammen er de en del av <b>det grønne skiftet</b>.'
    ],
    ndla: [N.gronnLog, N.definisjon, N.avfallTyper, N.hovedinndel, N.emballasje, N.naering, N.gronnOppg, N.luft, ['Tverrfaglig: Debatt om utslippsfrie lastebiler', 'https://tllfluenseren.no/fellesfag/tverrfaglig/gronn-transport/', 'Tverrfaglig']],
    arbeidsbok: '3.13, 3.15',
    aktiviteter: [
      { type:'voks', id:'t5-voks', tittel:'Det du kaster, forsvinner ikke', tekst:['Det finnes ikke noe «bort». Alt du kaster, havner et sted – på et sorteringsanlegg, i en ovn eller i naturen.','På et lager ser du hvor mye emballasje som går gjennom hver dag. Der kan én god rutine gjøre en stor forskjell.','Å sortere riktig er ikke bare miljø. Det er orden, respekt for kollegaene og god fagkunnskap.'], sporsmal:['Hvor mye emballasje har du sett kastet på en arbeidsplass?','Hva ville gjort det lettere å sortere riktig der?'], handling:'Finn avfallskalenderen for kommunen din og se hvilke fraksjoner dere skal sortere hjemme.' },
      { type:'flash', id:'t5-flash', tittel:'Begrepskort: grønn logistikk', kort:[
        ['Logistikk','Å styre vare-, penge- og informasjonsflyten mellom selgere og kjøpere.'],
        ['Nedstrøms vareflyt','Varer som går fra råvare og produsent mot sluttbrukeren.'],
        ['Returlogistikk','Varer, emballasje og avfall som går tilbake i kjeden (oppstrøms).'],
        ['Grønn logistikk','Tiltak i hele vareflyten som hindrer avfall og forurensning og sørger for gjenbruk og gjenvinning.'],
        ['Fra vugge til grav','Gammel tankegang: produktet ender som avfall på fyllinga.'],
        ['Fra vugge til vugge','Ny tankegang: avfallet blir råvare til nye produkter.'],
        ['Slank produksjon (lean)','Produksjon der all sløsing fjernes.'],
        ['Svevestøv','Små partikler i lufta, blant annet fra dekk, bremser og veg.'],
        ['PM2,5','Svevestøv med partikler mindre enn 2,5 mikrometer. Kommer langt ned i lungene.'],
        ['Kildesortering','Å sortere avfallet der det oppstår, for eksempel hjemme eller på lageret.'],
        ['Avfallsfraksjon','En type avfall som sorteres for seg, for eksempel papp, plast eller matavfall.'],
        ['Næringsavfall','Avfall fra bedrifter og offentlige virksomheter.'],
        ['Det grønne skiftet','Overgangen fra et samfunn basert på fossil energi til et bærekraftig samfunn.']
      ]},
      { type:'quiz', id:'t5-q1', nivaa:1, tittel:'Hva er grønn logistikk?', sp:[
        { q:'Hva kaller vi vareflyten fra råvare til sluttbruker?', a:['Returlogistikk','Nedstrøms vareflyt','Oppstrøms vareflyt','Kildesortering'], r:1, f:'Varene «renner» nedover kjeden mot kunden.' },
        { q:'Hva er returlogistikk?', a:['At varer, emballasje og avfall går tilbake i kjeden','At sjåføren kjører samme vei tilbake','At kunden ringer kundeservice','At lageret har to porter'], r:0, f:'Returlogistikk er oppstrøms vareflyt.' },
        { q:'Hva betyr «fra vugge til grav og tilbake til vugge»?', a:['At avfall blir til nye råvarer','At produkter skal vare evig','At alt skal kastes på fyllinga','At barn skal lære om avfall'], r:0, f:'Kretsløpet lukkes, og avfall blir en ressurs.' },
        { q:'Hva betyr PM2,5?', a:['Svevestøv med partikler mindre enn 2,5 mikrometer','Et drivstoff','En type pall','En miljøavgift'], r:0, f:'PM står for «particulate matter», altså partikler.' },
        { q:'Hvor finner du ut hvordan avfallet skal sorteres hjemme?', a:['I avfallskalenderen fra kommunen','I vegtrafikkloven','I fraktbrevet','Hos Statens vegvesen'], r:0, f:'Kommunen bestemmer hvilke fraksjoner som sorteres.' },
        { q:'Hva kalles det når vi fjerner all sløsing i produksjonen?', a:['Slank produksjon (lean)','Returlogistikk','Fra vugge til grav','Svevestøv'], r:0, f:'Lean betyr slank – ingen unødig bruk av tid, materialer eller energi.' }
      ]},
      { type:'sort', id:'t5-s1', nivaa:2, tittel:'Nedstrøms eller oppstrøms?', instr:'Sorter vareflyten.', kat:['Nedstrøms (logistikk)','Oppstrøms (returlogistikk)'], items:[
        ['Grossisten sender varer til butikken',0,'Varene går mot kunden.'],
        ['Produsenten sender ferdigvarer til grossisten',0,'Varene går mot kunden.'],
        ['Butikken bestiller nye varer fra lageret',0,'Bestillingen gjør at varene går mot kunden.'],
        ['Tomme paller sendes tilbake til lageret',1,'Pallene går tilbake i kjeden.'],
        ['Pappballer sendes til gjenvinning',1,'Avfallet går tilbake og blir råvare.'],
        ['Kunden returnerer en feil vare',1,'Varen går tilbake i kjeden.'],
        ['Brukte batterier samles inn fra butikkene',1,'Batteriene går til gjenvinning.']
      ]},
      { type:'tf', id:'t5-tf', nivaa:1, tittel:'Sant eller usant: grønn logistikk', ps:[
        ['Før ca. 1990 ble brukte produkter oftest lagt på fyllinger.', true, 'Det var «fra vugge til grav»-tankegangen.'],
        ['I dag ser vi på avfall som en ressurs.', true, 'Avfall kan bli nye råvarer.'],
        ['Svevestøv kommer bare fra dieselbiler.', false, 'Det kommer også fra dekk, bremser og vegbane.'],
        ['Alle kommuner sorterer avfallet på samme måte.', false, 'Ordningene er forskjellige fra kommune til kommune.'],
        ['Piggdekk på tørr asfalt gir mye svevestøv.', true, 'Piggene river opp asfalten.'],
        ['Bedrifter kan kaste næringsavfall hvor de vil.', false, 'Næringsavfall skal leveres til godkjent mottak.']
      ]},
      { type:'quiz', id:'t5-q2', nivaa:2, tittel:'Grønn logistikk på lager og terminal', sp:[
        { q:'Terminalen får hver dag mye plastfolie og papp fra pallene. Hva er det beste tiltaket?', a:['Sortere folie og papp for seg, presse det og levere det til gjenvinning','Brenne det bak terminalen','Kaste alt i restavfallet','Sende det tilbake til kunden uten avtale'], r:0, f:'Sortert papp og folie kan bli nye råvarer.' },
        { q:'Hvorfor lønner det seg å bruke returpaller?', a:['Pallene brukes mange ganger, så det trengs færre nye paller og blir mindre avfall','Fordi returpaller er tyngre','Fordi de ikke kan stables','Det lønner seg ikke'], r:0, f:'Gjenbruk sparer materialer, penger og avfall.' },
        { q:'Måleren viser høye verdier av svevestøv en kald, tørr vinterdag. Hva kan myndighetene gjøre?', a:['Begrense trafikken eller innføre tiltak mot piggdekk','Øke fartsgrensen','Ikke gjøre noe','Stenge lagrene'], r:0, f:'Mindre trafikk og færre piggdekk gir mindre svevestøv.' },
        { q:'En produsent lager en vare som lett kan tas fra hverandre og gjenvinnes. Hva er dette et eksempel på?', a:['Grønn logistikk i produksjon','Nedstrøms vareflyt','Svevestøv','Impulskjøp'], r:0, f:'Produktet er planlagt for gjenvinning fra starten.' },
        { q:'Hvem har ansvaret for næringsavfallet fra et lager?', a:['Bedriften som eier lageret','Kommunen alltid','Kundene','Statens vegvesen'], r:0, f:'Bedrifter må selv sørge for at næringsavfallet leveres til godkjent mottak.' },
        { q:'Hvilken sjåfør bidrar mest til grønn logistikk?', a:['Den som tar med tomme paller og pappballer tilbake i stedet for å kjøre tom','Den som kjører tom tilbake','Den som kaster emballasjen hos kunden','Den som kjører en omvei'], r:0, f:'Returlast utnytter turen og sørger for at materialene går tilbake i kretsløpet.' }
      ]},
      { type:'quiz', id:'t5-q3', nivaa:3, tittel:'Vurder vareflyten', sp:[
        { q:'Hvorfor er det bedre å hindre at avfall oppstår enn å gjenvinne det etterpå?', a:['Fordi gjenvinning også krever energi og transport, og det beste avfallet er det som aldri oppstår','Fordi gjenvinning er ulovlig','Fordi avfall ikke kan gjenvinnes','Det er ikke bedre'], r:0, f:'Forebygging gir størst miljøgevinst.' },
        { q:'En nettbutikk har mange returer. Hvordan kan den gjøre returlogistikken grønnere?', a:['Gi bedre produktinfo så færre varer returneres, og samle returene i færre transporter','Sende hver retur med egen bil','Kaste alle returvarer','Slutte å ta imot returer'], r:0, f:'Færre returer og samlet transport gir mindre utslipp.' },
        { q:'Hvorfor gir elektriske lastebiler fortsatt litt lokal luftforurensning?', a:['Fordi dekk, bremser og vegbane lager svevestøv','Fordi batteriet lekker','Fordi de har eksos','De gir ingen forurensning'], r:0, f:'Svevestøv kommer fra friksjon, ikke bare fra motoren.' },
        { q:'Hva er den viktigste forskjellen mellom «fra vugge til grav» og «fra vugge til vugge»?', a:['Om produktet ender som avfall eller blir til nye råvarer','Hvor lenge produktet varer','Hvem som eier produktet','Hvor mye produktet koster'], r:0, f:'Den nye tankegangen lukker kretsløpet.' }
      ]},
      { type:'reflect', id:'t5-r1', nivaa:2, tittel:'UB-spor: Avfallsplan for bedriften', vis: UB('Lag en enkel avfallsplan for bedriften.'), q:'Lag en avfallsplan for bedriften din (UB-en eller terminalen til Ryfylke Nærfrakt). Hvilket avfall oppstår, hvordan skal det sorteres, og hvor skal det leveres?', punkter:[
        'Minst fem avfallsfraksjoner som oppstår i bedriften',
        'Hvordan hver fraksjon skal sorteres og oppbevares',
        'Hvem som leverer avfallet, og til hvem',
        'Minst ett tiltak som hindrer at avfall oppstår',
        'Minst ett eksempel på returlogistikk (for eksempel paller)'
      ]}
    ]
  },
  /* ================================================================ T6 */
  {
    id: 't6', lok: 'D-01', tittel: 'Alt henger sammen',
    figur: FIGUR.t6,
    kort: 'Hvordan bærekraftig utvikling, miljøvennlig drift og grønn logistikk henger sammen – og hvorfor gode valg krever avveininger.',
    bok: 'Læreboka 3.5 (s. 96)',
    mal: ['forklare sammenhengen mellom bærekraftig utvikling, miljøvennlig drift og grønn logistikk','vurdere fordeler og ulemper ved miljøtiltak i transport og logistikk','begrunne valg ut fra både kortsiktige og langsiktige konsekvenser'],
    punkter: [
      '<b>Bærekraftig utvikling</b> er målet. <b>Miljøvennlig drift</b> og <b>grønn logistikk</b> er måter transport- og logistikkbransjen kan bidra på.',
      '<b>Miljøvennlig drift</b> handler om hvordan du bruker kjøretøy, truck, bygg og energi i det daglige arbeidet.',
      '<b>Grønn logistikk</b> handler om hvordan hele vareflyten, returen og avfallet organiseres – fra vugge til vugge.',
      'Gro Harlem Brundtland sa: «Alt henger sammen med alt.» Et tiltak på ett område får følger på andre områder.',
      'Eksempler: Fornybar energi fjerner utslippene fra eksos, men ikke svevestøvet. Mer tog og båt gir mindre svevestøv og utslipp, men lengre leveringstid og mer omlasting. Elbiler har ingen eksos, men batteriproduksjonen gir utslipp.',
      'Derfor må politikere og bedrifter gjøre <b>avveininger</b> mellom miljø, økonomi, tid og behovene til folk. Valg som ikke er bærekraftige, gjør det vanskeligere for neste generasjon.',
      'Læreplanen sier at bærekraft i transport og logistikk handler om å <b>minimere energibruk og miljøbelastning</b> gjennom riktig valg av emballasje, optimal kjøring og god drift.'
    ],
    ndla: [N.emne, N.gronnLog, N.lonner, N.gronnOppg],
    arbeidsbok: '3.1–3.10 (flervalg) og 3.33',
    aktiviteter: [
      { type:'voks', id:'t6-voks', tittel:'Ingen fasit – men gode grunner', tekst:['I mange miljøspørsmål finnes det ikke én riktig løsning. Det finnes gode og dårlige begrunnelser.','En fagarbeider kan si: «Jeg velger dette fordi …» – og vise at hen har tenkt på flere sider.','Å tåle at noe er komplisert, er en del av å bli voksen og profesjonell.'], sporsmal:['Når har du måttet velge mellom to ting som begge hadde fordeler?','Hvordan forklarte du valget ditt for andre?'], handling:'Velg ett miljøtiltak du har hørt om, og skriv én fordel og én ulempe med det.' },
      { type:'flash', id:'t6-flash', tittel:'Begrepskort: sammenhengen', kort:[
        ['Bærekraftig utvikling','Målet: å dekke behovene i dag uten å ødelegge for neste generasjon.'],
        ['Miljøvennlig drift','Å bruke kjøretøy, truck, bygg og energi med minst mulig miljøskade.'],
        ['Grønn logistikk','Å organisere vareflyt, retur og avfall slik at det blir minst mulig avfall og forurensning.'],
        ['Avveining','Å veie fordeler og ulemper mot hverandre før du velger.'],
        ['Livsløpsvurdering','Å se på miljøpåvirkningen fra et produkt fra produksjon til gjenvinning.'],
        ['Kortsiktig konsekvens','Det som skjer med en gang, for eksempel at noe er billig nå.'],
        ['Langsiktig konsekvens','Det som skjer om mange år, for eksempel klimaendringer.'],
        ['Omlasting','Å flytte gods fra ett transportmiddel til et annet, for eksempel fra båt til bil.']
      ]},
      { type:'quiz', id:'t6-q1', nivaa:1, tittel:'Begrepene i sammenheng', sp:[
        { q:'Hvilket av begrepene er selve målet?', a:['Bærekraftig utvikling','Miljøvennlig drift','Grønn logistikk','Returlogistikk'], r:0, f:'Miljøvennlig drift og grønn logistikk er måter å nå målet på.' },
        { q:'En sjåfør sjekker dekktrykket og unngår tomgang. Hva er dette et eksempel på?', a:['Miljøvennlig drift','Grønn logistikk','Allmenningens tragedie','Vannavtrykk'], r:0, f:'Det handler om hvordan utstyret brukes i det daglige.' },
        { q:'Et lager sender pappballer og tomme paller tilbake til gjenvinning og gjenbruk. Hva er dette et eksempel på?', a:['Grønn logistikk','Miljøvennlig drift','Universell utforming','Livslang læring'], r:0, f:'Det handler om vareflyt, retur og avfall.' },
        { q:'Hva mente Brundtland med «alt henger sammen med alt»?', a:['At et tiltak på ett område får følger på andre områder','At alle varer skal pakkes sammen','At alle land skal ha like lover','At alle må kjøre samme vei'], r:0, f:'Derfor må vi se på helheten.' },
        { q:'Hva betyr avveining?', a:['Å veie fordeler og ulemper mot hverandre','Å veie godset på vekt','Å kjøre med for tung last','Å kaste avfall'], r:0, f:'Gode valg krever at du ser flere sider.' },
        { q:'Hva sier læreplanen at bærekraft i transport og logistikk handler om?', a:['Å minimere energibruk og miljøbelastning gjennom riktig emballasje, optimal kjøring og god drift','Å kjøre fortest mulig','Å bruke mest mulig emballasje','Å bygge flere veier'], r:0, f:'Det er det tverrfaglige temaet bærekraftig utvikling i faget ditt.' }
      ]},
      { type:'sort', id:'t6-s1', nivaa:2, tittel:'Drift eller logistikk?', instr:'Sorter tiltakene etter hva de mest handler om.', kat:['Miljøvennlig drift','Grønn logistikk'], items:[
        ['Kurs i økokjøring',0,'Handler om hvordan kjøretøyet brukes.'],
        ['Lade trucken etter fast rutine',0,'Handler om bruken av utstyret.'],
        ['Solceller på terminaltaket',0,'Handler om energien i den daglige driften.'],
        ['Slå av motoren ved rampa',0,'Handler om bruken av kjøretøyet.'],
        ['Returpaller i stedet for engangspaller',1,'Handler om vareflyt og gjenbruk.'],
        ['Sortere papp og plast på terminalen',1,'Handler om avfall og gjenvinning.'],
        ['Samlaste varer fra flere kunder',1,'Handler om å organisere vareflyten.'],
        ['Produkt som lett kan gjenvinnes',1,'Handler om hele livsløpet til varen.']
      ]},
      { type:'quiz', id:'t6-q2', nivaa:2, tittel:'Fordeler og ulemper', sp:[
        { q:'Mer gods flyttes fra lastebil til båt langs kysten. Hva er en sannsynlig ulempe?', a:['Lengre tid fra bestilling til levering','Mer svevestøv i byene','Høyere utslipp per tonn','Flere trafikkulykker på land'], r:0, f:'Båt er miljøvennlig per tonn, men ofte tregere og krever omlasting.' },
        { q:'Alle lastebiler blir elektriske. Hvilket problem er fortsatt ikke løst?', a:['Svevestøv fra dekk og veg','Utslipp fra eksosen','Lyden av dieselmotoren','Behovet for diesel'], r:0, f:'Svevestøv kommer fra friksjon, ikke fra motoren.' },
        { q:'Hvorfor er det ikke nok at bare sjåføren kjører økonomisk, hvis bilen er halvtom på alle turer?', a:['Fordi dårlig planlagt vareflyt gir mange unødige turer','Fordi halvtomme biler er ulovlige','Fordi økokjøring ikke virker','Fordi sjåføren da må kjøre fortere'], r:0, f:'Miljøvennlig drift og grønn logistikk må virke sammen.' },
        { q:'Hva er en kortsiktig fordel med engangspaller for en bedrift?', a:['De er enkle, fordi ingen trenger å sende dem tilbake','De gir mindre avfall','De sparer miljøet','De kan brukes mange ganger'], r:0, f:'Kortsiktig enkelt – men langsiktig gir det mer avfall og kostnader.' },
        { q:'En kunde vil ha levering innen to timer. Hvordan påvirker det miljøet?', a:['Det gir ofte flere og halvtomme turer','Det gir alltid mindre utslipp','Det har ingen betydning','Det gir mindre emballasje'], r:0, f:'Rask levering gjør det vanskeligere å samlaste.' },
        { q:'Hvorfor må politikere gjøre avveininger i transportpolitikken?', a:['Fordi tiltakene påvirker miljø, økonomi, tid og folks behov på ulike måter','Fordi de ikke vet noe om transport','Fordi alle tiltak har bare fordeler','Fordi FN bestemmer alt'], r:0, f:'Ulike grupper har ulike behov, og tiltak har både fordeler og ulemper.' }
      ]},
      { type:'tf', id:'t6-tf', nivaa:2, tittel:'Sant eller usant: sammenhengen', ps:[
        ['Grønn logistikk og miljøvennlig drift er to måter å bidra til bærekraftig utvikling på.', true, 'Begge er virkemidler for å nå målet.'],
        ['Et miljøtiltak har alltid bare fordeler.', false, 'De fleste tiltak har også ulemper som må vurderes.'],
        ['Fornybar energi fjerner alt svevestøv fra trafikken.', false, 'Svevestøvet kommer fra dekk og veg.'],
        ['Et billig valg i dag kan bli dyrt for neste generasjon.', true, 'Derfor må vi se på langsiktige konsekvenser.'],
        ['Riktig valg av emballasje er en del av bærekraft i faget ditt.', true, 'Det står i læreplanens tverrfaglige tema.'],
        ['Det vi gjør i transportbransjen, påvirker bare transportbransjen.', false, 'Alt henger sammen – for eksempel helse, økonomi og klima.']
      ]},
      { type:'quiz', id:'t6-q3', nivaa:3, tittel:'Vurder helheten', sp:[
        { q:'Ryfylke Nærfrakt har elektriske biler, men kjører halvtomme og kaster all emballasje i restavfallet. Hva er den beste vurderingen?', a:['Driften er delvis miljøvennlig, men logistikken er ikke grønn, så bedriften bidrar mindre til bærekraft enn den kunne','Bedriften er helt bærekraftig fordi bilene er elektriske','Emballasje har ingen betydning','Halvtomme biler er bra for miljøet'], r:0, f:'Drift og logistikk må begge være på plass.' },
        { q:'Hvorfor kan et tiltak som er bra for klimaet, være dårlig for lokalmiljøet?', a:['Et vindkraftverk gir fornybar strøm, men kan ødelegge natur der det bygges','Klimaet og lokalmiljøet er det samme','Det kan aldri skje','Fordi vind er fossil energi'], r:0, f:'Derfor må vi vurdere både globale og lokale følger.' },
        { q:'Hva er den beste begrunnelsen for at sjåfører og lagerarbeidere bør lære om bærekraft?', a:['De tar mange daglige valg om energi, kjøring, emballasje og avfall som til sammen gir stor effekt','Det er bare et skolefag uten betydning i jobben','Bare ledere tar beslutninger','Fordi det står i fraktbrevet'], r:0, f:'Små valg i det daglige arbeidet summeres opp.' },
        { q:'En kunde velger levering «når det passer» i stedet for ekspress. Hvordan henger det sammen med bærekraft?', a:['Det gir transportøren mulighet til å samlaste, slik at det blir færre turer og lavere utslipp','Det gir flere turer','Det har ingen betydning','Det øker svevestøvet'], r:0, f:'Fleksible kunder gjør grønn logistikk lettere.' }
      ]},
      { type:'case', id:'t6-case', nivaa:3, tittel:'Case: Grønn plan for Ryfylke Nærfrakt', intro:'Daglig leder i Ryfylke Nærfrakt vil at bedriften skal bli grønnere. Hun har budsjett til ett stort tiltak i år og ber deg om råd.', steg:[
        { q:'Hva bør du gjøre før du foreslår et tiltak?', valg:[
          { t:'Kartlegge hvor bedriften bruker mest energi og lager mest avfall', ok:true, f:'Riktig. Da vet du hvor tiltakene gir størst effekt.' },
          { t:'Velge det tiltaket som ser best ut på sosiale medier', ok:false, f:'Det er ikke sikkert det gir størst miljøeffekt.' },
          { t:'Kopiere det en annen bedrift har gjort', ok:false, f:'Andre bedrifter kan ha helt andre behov.' }
        ]},
        { q:'Kartleggingen viser at bilene kjører tomme tilbake på halvparten av turene. Hva gir størst effekt?', valg:[
          { t:'Bedre ruteplanlegging og returlast, for eksempel paller og papp tilbake', ok:true, f:'Riktig. Færre tomme kilometer gir lavere utslipp og kostnader.' },
          { t:'Nye seter i bilene', ok:false, f:'Det påvirker ikke energibruken.' },
          { t:'Kjøre fortere for å bli ferdig tidligere', ok:false, f:'Det gir høyere forbruk og mer risiko.' }
        ]},
        { q:'Hvordan kan du vise at tiltaket virker?', valg:[
          { t:'Måle drivstofforbruk, kjørte kilometer og fyllingsgrad før og etter', ok:true, f:'Riktig. Uten målinger vet du ikke om tiltaket virker.' },
          { t:'Spørre sjåførene om de føler seg grønnere', ok:false, f:'Det er nyttig å spørre, men det er ikke et mål på effekten.' },
          { t:'Ikke måle noe', ok:false, f:'Da kan dere ikke forbedre dere.' }
        ]},
        { q:'Hvilken forklaring viser best sammenhengen i kapitlet?', valg:[
          { t:'Bedre logistikk (grønn logistikk) og økonomisk kjøring (miljøvennlig drift) gir lavere utslipp, som bidrar til bærekraftig utvikling', ok:true, f:'Riktig. Begge virkemidlene bidrar til målet.' },
          { t:'Bærekraft handler bare om å kjøpe elbiler', ok:false, f:'Det er bare ett av mange tiltak.' },
          { t:'Grønn logistikk og bærekraft er det samme', ok:false, f:'Grønn logistikk er et virkemiddel. Bærekraftig utvikling er målet.' }
        ]}
      ]},
      { type:'reflect', id:'t6-r1', nivaa:3, tittel:'Forklar sammenhengen', q:'Forklar med egne ord sammenhengen mellom bærekraftig utvikling, miljøvennlig drift og grønn logistikk. Bruk eksempler fra lager, terminal eller transport. Ta med minst én avveining der et miljøtiltak også har en ulempe.', punkter:[
        'Riktig forklaring av alle tre begrepene',
        'Hvordan miljøvennlig drift og grønn logistikk bidrar til bærekraftig utvikling',
        'Minst to konkrete eksempler fra yrket',
        'Minst én avveining med både fordel og ulempe',
        'En kort konklusjon med din egen vurdering'
      ]}
    ]
  }
  ]
});
})();
