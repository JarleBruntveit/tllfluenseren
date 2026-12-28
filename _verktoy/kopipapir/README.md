# Kopipapirlageret – oppsett av felles logg

Siden `yff/kopipapir/` virker i **demomodus** (lagrer bare i nettleseren) til `SKRIPT_URL` i
`yff/kopipapir/oppsett.js` er fylt ut. Da leser og skriver alle elever i ett felles Google-regneark.

## Engangsoppsett (ca. 10 minutter, gjøres av Jarle)
1. Lag et nytt Google-regneark, f.eks. «Kopipapir – logg».
2. **Utvidelser → Apps Script.** Slett innholdet og lim inn hele `Code.gs`. Lagre.
3. Velg funksjonen `oppsett` øverst og trykk **Kjør**. Godkjenn tilgang til regnearket.
   Nå finnes fanene `Logg`, `Maskiner` og `Innstillinger`.
4. I fanen **Innstillinger**: bytt `BYTT-MEG` til klassekoden. Sjekk ark per eske og bestillingspunkt.
5. I fanen **Maskiner**: skriv navn, plassering og etasje. `Aktiv = nei` skjuler en maskin.
6. **Distribuer → Ny distribusjon → Nettapp.** Utfør som: *Meg*. Hvem har tilgang: *Alle*. Kopier URL-en (slutter på `/exec`).
7. Gi URL-en til Claude, som legger den i `yff/kopipapir/oppsett.js` og publiserer.

## Godt å vite
- URL-en er ikke hemmelig, men uten riktig klassekode kan ingen lese eller skrive.
- Klassekoden ligger bare i regnearket, aldri i repoet.
- Feil rettes ved at elevene trykker «Annuller» i loggen (raden blir stående overstrøket – sporbarhet).
  Jarle kan også slette rader direkte i regnearket.
- Endrer du `Code.gs` senere: **Distribuer → Administrer distribusjoner → Rediger → Ny versjon**, ellers brukes den gamle.
- Elevene skriver bare fornavn. Ingen karakterer eller annen elevinfo skal inn i regnearket.
