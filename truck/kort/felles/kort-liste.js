/* Liste over alle truckkort. Oversiktssiden og forrige/neste-lenkene leser denne.
   Nytt kort: legg det til i riktig del med nr, tittel og mappe (slug). */
window.TK_DELER = [
  { nr: 1, tittel: 'Regler og ansvar', tekst: 'Hvem som kan kjøre, hvem som har ansvar for hva, og hvordan opplæringen foregår.', kort: [
    { nr: '1.1', tittel: 'Hvem kan kjøre truck?', slug: '1-1-hvem-kan-kjore' },
    { nr: '1.2', tittel: 'Hvem har ansvar for hva?', slug: '1-2-ansvar' },
    { nr: '1.3', tittel: 'Slik foregår opplæringen', slug: '1-3-opplaeringen' }
  ] },
  { nr: 2, tittel: 'Trucktypene', tekst: 'Truckklassene, motvektstruckens deler, masten og freeløft, drivlinje og aggregater.', kort: [
    { nr: '2.1', tittel: 'Truckklassene', slug: '2-1-truckklassene' },
    { nr: '2.2', tittel: 'Motvektstruckens deler', slug: '2-2-truckens-deler' },
    { nr: '2.3', tittel: 'Masten og freeløft', slug: '2-3-masten' },
    { nr: '2.4', tittel: 'El, diesel eller gass, og aggregater', slug: '2-4-drift-og-aggregater' }
  ] },
  { nr: 3, tittel: 'Stabilitet', tekst: 'Hvorfor trucken står, og hva som får den til å velte.', kort: [
    { nr: '3.1', tittel: 'Tyngdepunkt', slug: '3-1-tyngdepunkt' },
    { nr: '3.2', tittel: 'Trucken som vektstang', slug: '3-2-vektstang' },
    { nr: '3.3', tittel: 'Stabilitetstrekanten', slug: '3-3-stabilitetstrekanten' },
    { nr: '3.4', tittel: 'Statisk og dynamisk stabilitet', slug: '3-4-statisk-dynamisk' },
    { nr: '3.5', tittel: 'Lastsenter', slug: '3-5-lastsenter' },
    { nr: '3.6', tittel: 'Lastskilt og lastdiagram', slug: '3-6-lastskilt' },
    { nr: '3.7', tittel: 'Når trucken velter', slug: '3-7-velting' }
  ] },
  { nr: 4, tittel: 'Kontroll før bruk', tekst: 'Daglig kontroll, funksjonstest, når trucken skal settes ut av drift, og hvem som gjør hva.', kort: [
    { nr: '4.1', tittel: 'Daglig kontroll før skiftet', slug: '4-1-daglig-kontroll' },
    { nr: '4.2', tittel: 'Funksjonstest', slug: '4-2-funksjonstest' },
    { nr: '4.3', tittel: 'Feil: ut av drift', slug: '4-3-ut-av-drift' },
    { nr: '4.4', tittel: 'Vedlikehold og sakkyndig kontroll', slug: '4-4-vedlikehold' }
  ] },
  { nr: 5, tittel: 'Kjøring', tekst: 'Sikt og rygging, svinger, ramper, fotgjengere, parkering og lasterampe.', kort: [
    { nr: '5.1', tittel: 'Sikt og rygging', slug: '5-1-sikt-og-rygging' },
    { nr: '5.2', tittel: 'Hekkutslag i svinger', slug: '5-2-hekkutslag' },
    { nr: '5.3', tittel: 'Ramper og helling', slug: '5-3-ramper' },
    { nr: '5.4', tittel: 'Trafikk og fotgjengere', slug: '5-4-fotgjengere' },
    { nr: '5.5', tittel: 'Parkering', slug: '5-5-parkering' },
    { nr: '5.6', tittel: 'Lasterampe og lastebil', slug: '5-6-lasterampe' }
  ] },
  { nr: 6, tittel: 'Last', tekst: 'Ta opp og sette fra seg last, gaffelavstand, pallreoler, vanskelige laster og personer på trucken.', kort: [
    { nr: '6.1', tittel: 'Ta opp en last', slug: '6-1-ta-opp-last' },
    { nr: '6.2', tittel: 'Gaffelavstand og sentrert last', slug: '6-2-gaffelavstand' },
    { nr: '6.3', tittel: 'Sette lasten i reolen', slug: '6-3-sette-i-reol' },
    { nr: '6.4', tittel: 'Pallreoler og skader', slug: '6-4-pallreoler' },
    { nr: '6.5', tittel: 'Paller og vanskelige laster', slug: '6-5-paller-og-laster' },
    { nr: '6.6', tittel: 'Personer på trucken', slug: '6-6-personer-pa-trucken' }
  ] },
  { nr: 7, tittel: 'Sikkerhet og miljø', tekst: 'Batterilading, verneutstyr, signaler, skilt, gass og avgasser, ulykker og nødsituasjoner.', kort: [
    { nr: '7.1', tittel: 'Batterilading', slug: '7-1-batterilading' },
    { nr: '7.2', tittel: 'Personlig verneutstyr', slug: '7-2-verneutstyr' },
    { nr: '7.3', tittel: 'Håndsignaler og kommunikasjon', slug: '7-3-handsignaler' },
    { nr: '7.4', tittel: 'Sikkerhetsskilt', slug: '7-4-sikkerhetsskilt' },
    { nr: '7.5', tittel: 'Gasstruck, avgasser og fylling', slug: '7-5-gass-og-avgasser' },
    { nr: '7.6', tittel: 'Ulykker og nødsituasjoner', slug: '7-6-ulykker-og-nod' }
  ] }
];
