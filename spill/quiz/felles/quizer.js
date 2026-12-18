/* Oversikt over quizene i Quiz-rubrikken (/spill/quiz/).
   Kapittelquizene henter spørsmålene (quiz og sant/usant) direkte fra kapitlenes data.js,
   så de er alltid i takt med kapitlet. Ny temaquiz: legg til en linje i TEMAQUIZ. */
window.QUIZ = (function () {
  const TLLSTI = '/transport-logistikk-lofteoperasjoner/';
  const KAP = [
    ['kap1', 'TLL', 1, 'Lager og terminal'], ['kap2', 'TLL', 2, 'Planlegging av oppdrag'], ['kap3', 'TLL', 3, 'Service og kundebehandling'],
    ['kap4', 'TLL', 4, 'Emballering og merking'], ['kap5', 'TLL', 5, 'Sikring av last'], ['kap6', 'TLL', 6, 'Laste-, losse- og løfteoperasjoner'],
    ['kap7', 'TLL', 7, 'Arbeidsutstyr'], ['kap8', 'TLL', 8, 'Skadested og førstehjelp'], ['kap9', 'TLL', 9, 'Truck'],
    ['bl-kap1', 'BL', 1, 'Etablering og økonomi'], ['bl-kap2', 'BL', 2, 'Lover, forsikring og etikk'], ['bl-kap3', 'BL', 3, 'Bærekraft og grønn logistikk'],
    ['bl-kap4', 'BL', 4, 'HMS og kvalitet'], ['bl-kap5', 'BL', 5, 'Kosthold og helse'], ['bl-kap6', 'BL', 6, 'Bransjens grunnelementer'],
    ['bl-kap7', 'BL', 7, 'Internasjonale oppdrag'], ['bl-kap8', 'BL', 8, 'Verdikjeder og gjenvinning'], ['bl-kap9', 'BL', 9, 'Kalkyler og pris'],
    ['bl-kap10', 'BL', 10, 'Likeverd og arbeidsliv']
  ].map(([id, fag, nr, navn]) => ({ id, fag, nr, navn,
    fagNavn: fag === 'TLL' ? 'Transport, logistikk og løfteoperasjoner' : 'Bransjelære',
    sti: fag === 'TLL' ? `${TLLSTI}kap${nr}/` : `/bransjelaere/kap${nr}/` }));
  const TEMAQUIZ = [
    { id: 'julequiz-2026', navn: 'Julequiz 2026', ikon: '🎄', url: '/spill/julequiz/', tekst: '22 spørsmål om faget, jul, årets nyheter og litt av hvert.' }
  ];
  return { KAP, TEMAQUIZ };
})();
