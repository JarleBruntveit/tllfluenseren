/* Utstyrsliste for YFF Vg1 – Smak på logistikk. Antall gjelder en klasse på ca. 15 elever i makkerpar.
   kilde: hvor utstyret vanligvis kommer fra. «Har vi»-avkryssingen lagres bare i nettleseren. */
window.VG1_UTSTYR = [
  { id: 'esker', navn: 'Pappesker i 3 størrelser', antall: '30–40', krav: 'ma', kilde: 'gratis', hvor: 'Matbutikk, kantine eller skolens varemottak', moduler: ['M1', 'M2', 'M3', 'M4', 'M5'] },
  { id: 'fyll', navn: 'Fyll til eskene (sand, bøker, vannflasker)', antall: 'Til 15 esker', krav: 'ma', kilde: 'gratis', hvor: 'Gjenbruk. Gir esker med ulik vekt', moduler: ['M1', 'M4'] },
  { id: 'malertape', navn: 'Malertape i 2 farger', antall: '3 ruller', krav: 'ma', kilde: 'skolen', hvor: 'Verksted eller kunst og håndverk', moduler: ['M2', 'M5'] },
  { id: 'tusj', navn: 'Sprittusj og etiketter', antall: '1 pakke', krav: 'ma', kilde: 'skolen', hvor: 'Kontor eller materialrom', moduler: ['M1', 'M2', 'M3'] },
  { id: 'hansker', navn: 'Arbeidshansker', antall: '1 par per elev', krav: 'ma', kilde: 'skolen', hvor: 'Verksted', moduler: ['M4', 'M5'] },
  { id: 'mobil', navn: 'Mobil (stoppeklokke, bilder, QR)', antall: '1 per par', krav: 'ma', kilde: 'elev', hvor: 'Elevenes egne', moduler: ['M1', 'M2'] },
  { id: 'utskrift', navn: 'Utskriftsark fra malpakken', antall: 'Vareetiketter, følgesedler, plukklister m.m.', krav: 'ma', kilde: 'skolen', hvor: 'Skriv ut fra Maler og utskriftsark', moduler: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'] },
  { id: 'egg', navn: 'Skjør vare: rå egg eller glass', antall: '1 per par + noen ekstra', krav: 'ma', kilde: 'kjop', hvor: 'Matbutikk (rimelig)', moduler: ['M3'] },
  { id: 'polstring', navn: 'Bobleplast, avispapir, eggekartonger', antall: 'En sekk', krav: 'ma', kilde: 'gratis', hvor: 'Gjenbruk fra hjem og skole', moduler: ['M3'] },
  { id: 'pakketeip', navn: 'Pakketeip', antall: '2 ruller', krav: 'ma', kilde: 'skolen', hvor: 'Kontor', moduler: ['M3'] },
  { id: 'symboler', navn: 'Håndteringssymboler (pil opp, skjørt, holdes tørt)', antall: '1 ark per par', krav: 'ma', kilde: 'skolen', hvor: 'Elevene kan tegne dem selv', moduler: ['M3'] },
  { id: 'sortering', navn: 'Beholdere for papp, plast og restavfall', antall: '3', krav: 'fint', kilde: 'skolen', hvor: 'Klasserom eller kantine', moduler: ['M3'] },
  { id: 'paller', navn: 'EUR-paller (1200 × 800 mm)', antall: '1–4', krav: 'ma', kilde: 'lan', hvor: 'Lokal butikk, byggevare eller skolens varemottak', moduler: ['M4', 'M5'] },
  { id: 'vekt', navn: 'Badevekt', antall: '1–2', krav: 'ma', kilde: 'lan', hvor: 'Hjemmefra eller kroppsøving', moduler: ['M4'] },
  { id: 'malebaand', navn: 'Målebånd', antall: '2', krav: 'ma', kilde: 'skolen', hvor: 'Verksted', moduler: ['M4', 'M5'] },
  { id: 'strekkfilm', navn: 'Strekkfilm (håndrull)', antall: '1 rull', krav: 'ma', kilde: 'kjop', hvor: 'Byggevare eller emballasjeforhandler', moduler: ['M4'] },
  { id: 'spennbaand', navn: 'Spennbånd med skralle', antall: '2–4', krav: 'ma', kilde: 'lan', hvor: 'Lån fra bilfag eller byggfag, eller kjøp på bilrekvisita', moduler: ['M5'] },
  { id: 'projektor', navn: 'Projektor eller storskjerm (NDLA-film)', antall: '1', krav: 'ma', kilde: 'skolen', hvor: 'Klasserommet', moduler: ['M5', 'Brusspillet'] },
  { id: 'kalkulator', navn: 'Kalkulator', antall: '1 per par', krav: 'ma', kilde: 'elev', hvor: 'Elevenes PC eller mobil', moduler: ['M6'] },
  { id: 'brikker', navn: 'Brikker som «brusekasser» (lego, små esker, papplapper)', antall: 'Ca. 150', krav: 'ma', kilde: 'gratis', hvor: 'Klipp papplapper eller lån lego', moduler: ['Brusspillet'] },
  { id: 'spilleark', navn: 'Spilleark og bestillingslapper', antall: '4 ark + post-it', krav: 'ma', kilde: 'skolen', hvor: 'Skriv ut fra Brusspillet-siden', moduler: ['Brusspillet'] },
  { id: 'vester', navn: 'Refleksvester', antall: '1 per elev', krav: 'fint', kilde: 'skolen', hvor: 'Verksted eller kroppsøving', moduler: ['M2', 'M4', 'M5'] },
  { id: 'hylle', navn: 'Enkel hylle eller reol (nivå 2 på lageret)', antall: '1–3', krav: 'fint', kilde: 'skolen', hvor: 'Klasserom eller lager. Esker på esker fungerer også', moduler: ['M2'] },
  { id: 'jekk', navn: 'Pallejekk eller sekketralle', antall: '1', krav: 'fint', kilde: 'lan', hvor: 'Vaktmester. Brukes bare etter instruksjon', moduler: ['M4'] },
  { id: 'skanner', navn: 'Strekkodeskanner eller QR-app', antall: '1–2', krav: 'fint', kilde: 'elev', hvor: 'Gratis app på mobilen', moduler: ['M1'] }
];
