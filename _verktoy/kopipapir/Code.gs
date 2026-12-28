/**
 * Kopipapirlageret – felles logg for TLLfluenseren.no/yff/kopipapir/
 *
 * Limes inn i Google Apps Script (Utvidelser → Apps Script) i et eget Google-regneark.
 * Kjør funksjonen «oppsett» én gang, sett klassekoden i fanen «Innstillinger»,
 * og publiser som nettapp (Utfør som: meg, Tilgang: Alle). Se README.md i samme mappe.
 *
 * Nettsiden sender alt som POST med JSON-tekst. Klassekoden sjekkes her, ikke i nettleseren,
 * og den sendes aldri tilbake til nettsiden.
 */

const FANE_LOGG = 'Logg';
const FANE_MASKINER = 'Maskiner';
const FANE_INNST = 'Innstillinger';
const LOGG_KOLONNER = ['ID', 'Registrert', 'Dato', 'Type', 'Maskin', 'Esker', 'Referanse', 'Merknad', 'Registrert av'];
const TYPER = ['utlevering', 'varemottak', 'bestilling', 'varetelling', 'annullert'];

function oppsett() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let logg = ss.getSheetByName(FANE_LOGG);
  if (!logg) {
    logg = ss.insertSheet(FANE_LOGG);
    logg.appendRow(LOGG_KOLONNER);
    logg.setFrozenRows(1);
    logg.getRange('A:A').setNumberFormat('@');
    logg.getRange('C:C').setNumberFormat('@');
  }
  let m = ss.getSheetByName(FANE_MASKINER);
  if (!m) {
    m = ss.insertSheet(FANE_MASKINER);
    m.appendRow(['ID', 'Navn', 'Plassering', 'Etasje', 'Aktiv (ja/nei)']);
    m.setFrozenRows(1);
    for (let i = 1; i <= 8; i++) m.appendRow(['M' + i, 'Maskin ' + i, 'Plassering kommer', '', 'ja']);
  }
  let s = ss.getSheetByName(FANE_INNST);
  if (!s) {
    s = ss.insertSheet(FANE_INNST);
    s.appendRow(['Innstilling', 'Verdi', 'Forklaring']);
    s.appendRow(['Klassekode', 'BYTT-MEG', 'Koden elevene skriver inn. Del den bare med klassen. Sendes aldri til nettsiden.']);
    s.appendRow(['Ark per eske', 2500, 'Vanlig: 5 pakker à 500 ark = 2500 ark']);
    s.appendRow(['Bestillingspunkt (esker)', 10, 'Når lageret er på eller under dette, varsler siden at dere må bestille']);
    s.appendRow(['Ledetid (dager)', 5, 'Hvor mange dager det vanligvis tar fra bestilling til levering']);
    s.setFrozenRows(1);
  }
}

function doGet() {
  return json({ ok: true, melding: 'Kopipapir-API kjører. Bruk nettsiden.' });
}

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const innst = lesInnstillinger();
    const kode = String(innst['Klassekode'] || '').trim().toLowerCase();
    if (!kode || kode === 'bytt-meg') return json({ ok: false, feil: 'Læreren har ikke satt klassekode ennå.' });
    if (String(b.kode || '').trim().toLowerCase() !== kode) return json({ ok: false, feil: 'Feil klassekode.' });

    if (b.handling === 'registrer') {
      const lock = LockService.getScriptLock();
      lock.waitLock(15000);
      try { registrer(b.rad || {}, String(b.navn || '').trim()); }
      finally { lock.releaseLock(); }
    }
    return json({ ok: true, data: lesAlt(innst) });
  } catch (err) {
    return json({ ok: false, feil: String(err && err.message || err) });
  }
}

function registrer(r, navn) {
  if (!navn || navn.length > 40) throw new Error('Skriv navnet ditt (maks 40 tegn).');
  const type = String(r.type || '');
  if (TYPER.indexOf(type) < 0) throw new Error('Ukjent type.');
  const dato = String(r.dato || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dato)) throw new Error('Ugyldig dato.');
  const esker = Number(r.esker || 0);
  if (type !== 'annullert' && (!Number.isInteger(esker) || esker < 0 || esker > 500)) throw new Error('Antall esker må være et heltall 0–500.');
  if (type !== 'varetelling' && type !== 'annullert' && esker < 1) throw new Error('Antall esker må være minst 1.');
  const maskin = String(r.maskin || '');
  if (type === 'utlevering') {
    const ider = lesMaskiner().map(function (x) { return x.id; });
    if (ider.indexOf(maskin) < 0) throw new Error('Velg en maskin.');
  }
  if (type === 'annullert' && !r.referanse) throw new Error('Mangler hvilken rad som skal annulleres.');
  const id = Utilities.getUuid().slice(0, 8);
  SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FANE_LOGG).appendRow([
    id, new Date(), dato, type, type === 'utlevering' ? maskin : '',
    type === 'annullert' ? '' : esker,
    String(r.referanse || '').slice(0, 60), String(r.merknad || '').slice(0, 200), navn
  ]);
}

function lesAlt(innst) {
  const ark = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FANE_LOGG);
  const verdier = ark.getDataRange().getValues().slice(1);
  const tz = Session.getScriptTimeZone();
  const logg = verdier.filter(function (v) { return v[0]; }).map(function (v) {
    return {
      id: String(v[0]),
      registrert: v[1] instanceof Date ? Utilities.formatDate(v[1], tz, "yyyy-MM-dd'T'HH:mm:ss") : String(v[1]),
      dato: v[2] instanceof Date ? Utilities.formatDate(v[2], tz, 'yyyy-MM-dd') : String(v[2]),
      type: String(v[3]), maskin: String(v[4]), esker: Number(v[5] || 0),
      referanse: String(v[6]), merknad: String(v[7]), av: String(v[8])
    };
  });
  return {
    maskiner: lesMaskiner(),
    innstillinger: {
      arkPerEske: Number(innst['Ark per eske']) || 2500,
      bestillingspunkt: Number(innst['Bestillingspunkt (esker)']) || 0,
      ledetid: Number(innst['Ledetid (dager)']) || 0
    },
    logg: logg
  };
}

function lesMaskiner() {
  const v = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FANE_MASKINER).getDataRange().getValues().slice(1);
  return v.filter(function (r) { return r[0] && String(r[4]).toLowerCase() !== 'nei'; })
    .map(function (r) { return { id: String(r[0]), navn: String(r[1]), plassering: String(r[2]), etasje: String(r[3]) }; });
}

function lesInnstillinger() {
  const v = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(FANE_INNST).getDataRange().getValues().slice(1);
  const o = {};
  v.forEach(function (r) { o[String(r[0])] = r[1]; });
  return o;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
