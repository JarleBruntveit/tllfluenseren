/* Oversikt over ADR-delene i Bransjeteknikk (de som bruker den felles motoren og prøvesiden).
   Grunnkurset er det alle tar. Tank, klasse 1 og klasse 7 er valgfrie spesialiseringer.
   Stien er relativ til fagmappen. Brukes av prøvesiden (bransjeteknikk/prove/) og fremdriftsrapporten.
   Motoren ligger i /transport-logistikk-lofteoperasjoner/felles/. */
window.TLL = window.TLL || {};
TLL.FAG = { id: 'bransjeteknikk', navn: 'Bransjeteknikk', delNavn: 'ADR-kurs' };
TLL.KAPITLER = [
  { id: 'adr', nr: 'ADR', kortnavn: 'ADR grunnkurs', tittel: 'Transport av farlig gods – grunnkurs', sti: 'adr/' },
  { id: 'adr-tank', nr: 'ADR-T', kortnavn: 'ADR tank', tittel: 'Spesialisering: transport i tank (valgfri)', sti: 'adr-tank/' },
  { id: 'adr-klasse1', nr: 'ADR-1', kortnavn: 'ADR klasse 1', tittel: 'Spesialisering: eksplosiver (valgfri)', sti: 'adr-klasse1/' },
  { id: 'adr-klasse7', nr: 'ADR-7', kortnavn: 'ADR klasse 7', tittel: 'Spesialisering: radioaktivt materiale (valgfri)', sti: 'adr-klasse7/' }
];
