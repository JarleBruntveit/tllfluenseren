# Felles motor for kapitlene i TLL

Alle kapittelsider, prøvesiden og lærersiden bruker de samme filene her.

| Fil | Hva den gjør |
| --- | --- |
| `kapitler.js` | Liste over kapitlene. Legg til en linje når et nytt kapittel er klart. |
| `fremdrift.js` | Lagring i elevens nettleser og elevrapporten (fil eller tekstkode). |
| `motor.js` | Alle oppgavetypene, kapittelsiden og prøvesiden. |
| `motor.css` | Felles utseende. |

## Nytt kapittel

1. Kopier mappen `kap1` til for eksempel `kap2` (uten `lyd/`-filene).
2. Endre `data-kapittel="kap1"` til `kap2` i `kap2/index.html`, og tittelen.
3. Skriv nytt innhold i `kap2/data.js` (samme oppbygging som kap 1, `id: 'kap2'`).
4. Legg til kapitlet i `kapitler.js`.
5. Legg til et kort på fagsiden (`../index.html`).

Prøvesiden og lærersiden finner det nye kapitlet automatisk.

## Oppgavetyper i data.js

`flash` (begrepskort), `quiz`, `tf` (sant/usant), `fill` (fyll inn med `[[ord]]`), `match` (koble),
`order` (rekkefølge), `sort` (sorter i kategorier), `calc` (regneoppgaver med generator),
`check` (avvikskontroll i et dokument), `hotspot` (trykk i en egen SVG-tegning), `case`,
`reflect` (skriveoppgave med sjekkpunkter), `sim` (lagersimulering), `voks` (60 sekunder).

Fasen (Lær, Øv, Tenk, Voks) settes automatisk ut fra oppgavetypen, men kan overstyres med `fase:'tenk'` osv.

## Opphavsrett

Alt innhold skal være egenprodusert. Bruk læreboka, arbeidsboka og fasiten bare som faglig grunnlag –
ikke kopier tekst, oppgaver, figurer eller bilder fra forlagets bøker. Lenk til NDLA i stedet for å kopiere.

## Andre fag enn TLL (for eksempel Norsk)

Motoren kan også brukes av sider utenfor TLL-mappen, se `norsk/soknadsbrev/`. Lenk til filene med
absolutt sti (`/transport-logistikk-lofteoperasjoner/felles/motor.js` osv.) og la være å laste `kapitler.js`.
Valgfrie felt i `data.js`:

| Felt | Hva det gjør |
| --- | --- |
| `kortnavn` | Brukes i brødsmulestien i stedet for «Kap 1» (f.eks. «Søknadsbrev»). |
| `prove: false` | Skjuler kortet for kapittelprøve. |
| `ressursomrade: false` | Skjuler blokken «Se og lær – flere kilder». Ellers viser kapittelsiden bare kilder som er knyttet til temaer i dette kapitlet (fra `ressursbank/katalog.json`), og blokken skjules når det ikke finnes noen. |
| `fotnote` | Egen bunntekst (HTML). |
| `kompetansemal` | Kan være en liste med flere mål. |
| `ressurser.ndlaEmneNavn` | Lenketekst for NDLA-emnet. `arbeidsbok` kan utelates. |
| `tema.figur` | Egen forklaringstegning under «Kort fortalt»: `{ svg, tekst }` eller en liste med flere. Tegningen er en egenprodusert SVG med `role="img"` og `aria-label`; `tekst` blir bildetekst. |
| `tema.ekstra` | HTML-panel under «Kort fortalt» (f.eks. en øvingsannonse). |
| `aktivitet.vis` | HTML-panel som vises over oppgaven. |
| `tema.ndla` | Lenker kan være hele URL-er (`https://…`), ikke bare TLL-stier. |

## Forsøk: enklere kapittelside (`oppsett: 'fokus'`)
Valgfritt felt i `data.js`. Prøves først i kap 5 (november 2026) etter tilbakemeldinger om at det er «så mange knapper».
- Kapittelsiden får én stor «Start/Fortsett»-knapp som peker på første tema som ikke er ferdig, og temaene vises som en liste med status.
- Nivålinjen øverst skjules. Eleven velger nivå inne i temaet («Hvor trygg er du på dette temaet?»), etter læringsmålene.
- Lagringsinfoen vises én gang med «Skjønner» (lagres som `lagringSett` i elevens nettleser). Kompetansemålene står under «Om kapitlet» nederst.
- `kortTittel` (valgfritt) gir kortere overskrift på kapittelsiden, f.eks. «Sikring av last».
Kapitler uten feltet ser ut som før. Hvis forsøket faller godt ut, kan feltet legges til i alle kapitler (eller bli standard).

## Faste poster i hvert kapittel (`fastePoster`)
Alle TLL-kapitler skal ha feltet `fastePoster` i `data.js`. Da viser kapittelsiden en kompakt stripe «Alt i kapitlet»
med de samme åtte postene i samme rekkefølge: **Læringsmål, Lysark, Avatarvideo, NDLA-lenker, Nøkkelbegreper,
Øvelsesbank, TLLpodden, Spill**. Prøver og innlevering ligger samlet under «Når du er ferdig med temaene»:
**Kapittelprøve (TEST) → Exit ticket (REFLEKTER) → Lever fremdrift (LEVER)** (avtalt med Jarle 10.12.2026).

| Verdi | Visning |
| --- | --- |
| lenke (`'/video/#…'`, `'https://…'`, `'#/…'`) | Klar – posten er klikkbar |
| utelatt eller `'kommer'` | Grå: «Kommer» |
| `false` | Grå: «Ikke tilgjengelig» (f.eks. `ovelsesbank: false` når kapitlet ikke skal ha øvelsesbank) |

Disse fylles ut automatisk og trenger ikke stå i feltet: `laeringsmal` (egen side `#/laeringsmal` med temaenes læringsmål),
`ndla` (egen side `#/ndla` med alle NDLA-lenkene), `lysark` (fra `ressurser.presentasjon`), `begreper`
(ordboka filtrert på kapitlet), `ovelsesbank` (hvis et tema har `ovelsesbank: true`), `podkast` (når en episode finnes i `lyd/`)
Alle kan overstyres. `exitTicket` i `fastePoster` styrer Exit ticket-kortet nederst: lenke = klar, `'kommer'` = grått kort,
`false` = skjult; utelatt = klar hvis kapitlet har `exitTicket`. (`prove` i `fastePoster` brukes ikke lenger – bruk `prove: false` på kapitlet.) Sider uten feltet (Norsk, bransjeteknikk) ser ut som før.

### Exit ticket (`exitTicket`)
Liste med tre korte spørsmål: to faglige og ett om hva eleven har lært og er usikker på. Gir siden `#/exit`.
Svarene lagres som tekst på PC-en (samme lagringsvalg som skriveoppgavene, nøkkel `tll-<kap>-txt-exit-ticket`)
og leveres som PDF med den felles innleveringsmalen.

### Innlevering: én mal for fremdrift, kapittelprøve og exit ticket (fra 10.12.2026)
- `rapportSkjema(el, tilbake, { innlevering: 'fremdrift' | 'prove' | 'exit', prove, exit })` i `motor.js` er det eneste
  innleveringsskjemaet. `rapport-pdf.js` lager PDF-en: topp med elev og kapittel, oppsummeringsboks, tabell per tema, detaljer.
- **Fremdrift gjelder bare kapitlet eleven står i.** Eleven kan krysse av for «Ta med alle kapitler» (f.eks. ved termin).
- Kapittelprøven lagrer svarene (`svar: [[spørsmål, svar, riktig, 1/0]]`) og en id (`pid`), og kan leveres rett fra resultatsiden.
- Filnavn: `kap2-fremdrift-…pdf`, `kap2-prove-…pdf`, `kap2-exitticket-…pdf`, `alle-kapitler-fremdrift-…pdf`.
- Alle tre er samme rapportformat (`type: 'tllfluenseren-fremdrift'`, `versjon: 2`, `innlevering`, `omfang`, ev. `exit`),
  så Elevfremdrift og kompetansemålsregnskapet leser dem som før. Tallene per tema teller ikke Voks og begrepskort (som Elevfremdrift).

## Bransjelære-kapitler (`bransjelaere/kapN/`)
Bransjelære bruker den samme motoren, men har egen kapittelliste og egen prøveside:
- `bransjelaere/felles/kapitler.js` – liste over Bransjelære-kapitlene (`TLL.FAG` = Bransjelære).
- `bransjelaere/prove/` – kapittelprøve for Bransjelære.
- `bransjelaere/kapN/index.html` lenker til motoren med absolutt sti (`/transport-logistikk-lofteoperasjoner/felles/…`).
- Kapittel-id er `bl-kapN` (ikke `kapN`), slik at fremdriften ikke blandes med TLL-kapitlene i elevens nettleser.
- `fastePoster.begreper` settes til `/transport-logistikk-lofteoperasjoner/ordbok/?kap=bl:N`, og `ressursomrade: 'bransjelaere'`.
- Kontroll: `node _verktoy/sjekk-kapitler.js --fag bransjelaere`.

## Oppgavelister (`type: 'bank'`) – lenke til én oppgave
Hver oppgave i en oppgaveliste kan åpnes alene med `#/<tema-id>/<del-id>/<nr>` (nr starter på 1), f.eks.
`kap5/#/t9/t9-del3/2`. Siden viser bare den oppgaven, med Forrige/Neste og «Alle oppgavene i delen».
Sett `lenker: true` på en `bank`-aktivitet for å vise «Åpne som egen side» og «Kopier lenke» under hver oppgave
(brukes i kap 5, praktisk lastsikring, slik at oppgavene kan lenkes fra Teams).

### `ekstraProve` (valgfritt)
`{ merke, tittel, tekst, href }` – et ekstra prøvekort under «Når du er ferdig med temaene», foran Kapittelprøve. Brukes f.eks. til eksamenstrening i ADR (25 spørsmål som på teoriprøven).

## Logistikk i 3D (`../3d/`)
Hver illustrasjon er `3d/<navn>/index.html` + én scenefil. `3d/felles/grunn.js` har lys, røntgen, kamera, kjøretøy, veg og avspiller,
og `3d/felles/3d.css` har stilen. Scenen tegnes som en funksjon av tiden `t`, så spoling og steg virker av seg selv.
Ny illustrasjon: lag scenen, legg kort i `3d/index.html` og bilde i `3d/bilder/`, og legg lenke i `filmLenker` i kapitlet,
`assistent/sider.js`, `ressursbank/katalog.json` og `sitemap.xml`. `lager-terminal/` er eldre og bruker ikke fellesfilene.

**I fremdriften:** en øvelse med eget resultat legges i kapitlets `data.js` som `{ type: 'spill3d', id, nivaa, tittel, url, intro, q, poeng }`.
Siden kaller `lagreResultat(kap, id, prosent, boks)` og `lagreTekst(...)` fra `3d/felles/til-fremdrift.js`. Da kommer den med i
fremdriftsrapporten, Elevfremdrift og kompetansemålsregnskapet uten endringer der. Modeller uten resultat får en vanlig `quiz` med lenke i `vis`.
