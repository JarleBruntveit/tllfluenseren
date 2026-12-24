/* Mattebasen – oppgavegeneratorer. Alt er egenprodusert.
   Hver generator gir: q (oppgave), a (svar), opts (valg, ellers tastes svaret), hint, vis (SVG), steg (løsning),
   feller {svar: [kode, tilbakemelding]} – kjente tankefeil som gir en presis tilbakemelding. */
(function (rot) {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const P = a => a[R(0, a.length - 1)];
const S = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rund = x => Math.round(x * 1e6) / 1e6;
const T = n => { const s = String(Math.abs(rund(n))).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); return (n < 0 ? '−' : '') + s.join(','); };
const B = (t, n) => `<span class="br"><b>${t}</b><i>${n}</i></span>`;
const brHtml = s => { const m = /^(\d+)\/(\d+)$/.exec(s); return m ? B(m[1], m[2]) : s; };

/* ---------- tegninger ---------- */
const svg = (w, h, inn, tekst) => `<svg class="tegn" viewBox="0 0 ${w} ${h}" role="img" aria-label="${tekst}">${inn}</svg>`;
function prikker(rader, kol) {
  const d = 24, del = kol > 5 ? 10 : 0; let s = '';
  for (let r = 0; r < rader; r++) for (let k = 0; k < kol; k++)
    s += `<circle cx="${14 + k * d + (k >= 5 ? del : 0)}" cy="${14 + r * d}" r="8" class="${k < 5 ? 'f1' : 'f2'}"/>`;
  return svg(kol * d + del + 4, rader * d + 4, s, `${rader} rader med ${kol} prikker i hver`);
}
function stripe(deler, farget, tekst) {
  const w = 320, b = w / deler; let s = '';
  for (let i = 0; i < deler; i++) s += `<rect x="${2 + i * b}" y="2" width="${b}" height="52" class="${i < farget ? 'f1' : 'f0'} kant"/>`;
  if (tekst) for (let i = 0; i < deler; i++) s += `<text x="${2 + i * b + b / 2}" y="76" text-anchor="middle">${tekst}</text>`;
  return svg(w + 4, tekst ? 84 : 56, s, `En stripe delt i ${deler} like deler, ${farget} er farget`);
}
function linje(min, max, fra, til, steg) {
  steg = steg || 1; const w = 340, x = v => 16 + (v - min) / (max - min) * (w - 32); let s = `<path d="M8 50H${w - 8}" class="strek"/>`;
  const n = Math.round((max - min) / steg), hopp = n > 12 ? 2 : 1;
  for (let i = 0; i <= n; i++) { const v = rund(min + i * steg); s += `<path d="M${x(v)} 44v12" class="strek"/>`; if (i % hopp === 0 || v === 0) s += `<text x="${x(v)}" y="74" text-anchor="middle"${v === 0 ? ' class="null"' : ''}>${T(v)}</text>`; }
  s += `<circle cx="${x(fra)}" cy="50" r="7" class="f1"/>`;
  if (til != null && til !== fra) { const m = (x(fra) + x(til)) / 2, r = til > fra ? 1 : -1; s += `<path d="M${x(fra)} 40Q${m} 4 ${x(til)} 38" class="bue"/><path d="M${x(til) - 9 * r} 29L${x(til)} 39l${3 * r} -13" class="bue"/>`; }
  return svg(w, 80, s, `Tallinje fra ${T(min)} til ${T(max)}${til != null ? '. Hopp fra ' + T(fra) + ' mot ' + (til > fra ? 'høyre' : 'venstre') : ''}`);
}

/* ---------- hjelpere for tankefeil ---------- */
const utenMente = (a, b) => { let s = 0, p = 1; while (a || b) { s += (a % 10 + b % 10) % 10 * p; a = Math.floor(a / 10); b = Math.floor(b / 10); p *= 10; } return s; };
const minstFraStorst = (a, b) => { let s = 0, p = 1; while (a || b) { s += Math.abs(a % 10 - b % 10) * p; a = Math.floor(a / 10); b = Math.floor(b / 10); p *= 10; } return s; };
const F = { // kode: forklaring til voksne
  mente: 'Glemmer mente når tierne eller hundrerne blir fulle (pluss).',
  laan: 'Tar alltid minste siffer fra største i stedet for å veksle (minus).',
  regneart: 'Velger pluss eller minus der det skulle vært ganget eller delt.',
  engruppe: 'Er én gruppe unna i gangetabellen. Forstår ideen, men mister tellingen.',
  enere: 'Ganger tierne, men glemmer å gange enerne.',
  desantall: 'Tror at flere siffer etter komma betyr større tall.',
  deskomma: 'Regner desimalene som et eget helt tall (0,7 + 0,5 = 0,12).',
  desplass: 'Setter ikke komma under komma når tallene er ulikt lange.',
  desnull: 'Legger på en null i stedet for å flytte sifrene når det ganges med 10.',
  desvei: 'Flytter komma feil vei når det ganges eller deles med 10 og 100.',
  deshel: 'Glemmer at en hel er brukt opp når det trekkes fra et desimaltall.',
  prhalv: 'Finner halvparten når oppgaven spør om 25 %.',
  brdel: 'Blander farget del og ufarget del, eller sammenligner del med del.',
  brteller: 'Finner én del, men glemmer å gange med telleren.',
  brstor: 'Tror at størst nevner gir størst brøk.',
  brnevner: 'Legger sammen både tellere og nevnere.',
  brutvid: 'Utvider ikke teller og nevner like mye.',
  prtall: 'Trekker fra prosenttallet som om det var kroner.',
  prti: 'Finner 10 %, men glemmer å gange videre.',
  prrabatt: 'Finner rabatten, men glemmer å trekke den fra prisen.',
  negfort: 'Mister minustegnet eller hopper feil vei på tallinja.',
  negstor: 'Tror at −8 er større enn −3 fordi 8 er større enn 3.',
  negdobbel: 'Trekker fra i stedet for å legge til når det står to minus etter hverandre.',
  rekke: 'Regner fra venstre mot høyre og hopper over regnerekkefølgen.',
  likmotsatt: 'Gjør samme regneart i stedet for den motsatte når den ukjente skal finnes.',
  likdel: 'Stopper før siste steg i likningen (glemmer å dele).',
  monster: 'Glemmer startfiguren i mønsteret, eller teller ett steg for mye.'
};
const M = { // kode: tilbakemelding til eleven
  mente: 'Du er nær. Én av plassene ble mer enn 9, så én må flyttes til neste plass.',
  laan: 'Du har tatt minste siffer fra største. Når det er for lite å ta av, må du veksle en tier (eller en hundrer).',
  regneart: 'Du har brukt pluss eller minus. Her er det like store grupper.',
  engruppe: 'Du er bare én gruppe unna. Tell gruppene en gang til.',
  enere: 'Tierne er riktige. Enerne må også ganges.',
  desantall: 'Mange tenker det. Men se på første siffer etter komma først. Det er tideler.',
  deskomma: 'Når tidelene blir mer enn 9, har du fått en hel.',
  desplass: 'Riktige sifre, men de står på feil plass. Sett komma under komma.',
  desnull: 'En null bakerst endrer ikke tallet når det er desimaler. Flytt komma i stedet.',
  desvei: 'Riktige sifre, men komma gikk feil vei. Skal tallet bli større eller mindre?',
  deshel: 'Desimalene er riktige. Men du har brukt av en hel, så det er én mindre igjen.',
  prhalv: 'Det er halvparten, altså 50 %. Halver en gang til.',
  brdel: 'Se en gang til: Nederst står alle delene, øverst står de fargede.',
  brteller: 'Du fant én del. Bra! Oppgaven spør om flere deler.',
  brstor: 'Jo flere du deler på, jo mindre blir hver del.',
  brnevner: 'Bitene er like store hele tiden, så tallet nederst skal ikke legges sammen.',
  brutvid: 'Hva har nevneren blitt ganget med? Gjør det samme oppe.',
  prtall: 'Prosent er ikke kroner. Finn først hvor mye prosenten er verdt.',
  prti: 'Du fant 10 %. Det er rett start! Hvor mange tiere trenger du?',
  prrabatt: 'Det er rabatten, og den er riktig. Hva må du betale da?',
  negfort: 'Tallet stemmer nesten. Sjekk hvilken side av null du havner på.',
  negstor: 'På minussiden er det omvendt: Lengst fra null er minst.',
  negdobbel: 'Å ta bort noe negativt gjør tallet større. To minus blir pluss.',
  rekke: 'Du regnet fra venstre. Parentes først, så gange, og til slutt pluss.',
  likmotsatt: 'Gjør det motsatte: Pluss blir minus, og gange blir deling.',
  likdel: 'Du er ett steg unna! Nå vet du hva alle x-ene er til sammen.',
  monster: 'Økningen er riktig. Sjekk hvor mange ganger den legges til etter figur 1.'
};
const felle = (o, a) => { const u = {}; for (const [k, v] of o) { const n = typeof k === 'number' ? String(rund(k)) : k; if (n !== String(a) && !(n in u) && !(typeof k === 'number' && !isFinite(k))) u[n] = [v, M[v]]; } return u; };
const lag = (q, a, hint, vis, steg, feller, mer) => { a = typeof a === 'number' ? rund(a) : a; hint = hint.replace(/(\S+) · (\S+)/g, '$1\u00a0·\u00a0$2'); return Object.assign({ q, a, hint, vis: vis || '', steg, feller: felle(feller || [], a) }, mer); };

/* ---------- områdene ---------- */
const TING = [['esker', 'skruer'], ['pakker', 'fotballkort'], ['brett', 'boller'], ['poser', 'klinkekuler'], ['hyller', 'spill']];
function gange(a, b) { // a grupper med b
  const steg = b > 5 && a > 1 ? [`Del opp ${b} i 5 og ${b - 5}.`, `${a} · 5 = ${a * 5}`, b === 6 ? `${a} · 1 = ${a}` : `${a} · ${b - 5} = ${a * (b - 5)}`, `${a * 5} + ${a * (b - 5)} = ${a * b}`] : [`${a} · ${b} er ${a} grupper med ${b}.`, a > 1 ? `${Array(a).fill(b).join(' + ')} = ${a * b}` : `Én gruppe med ${b} er ${b}.`];
  const f = [[a + b, 'regneart'], [(a + 1) * b, 'engruppe'], [(a - 1) * b, 'engruppe']];
  if (R(0, 3) === 0 && a > 1) { const [g, t] = P(TING); return lag(`Du har ${a} ${g} med ${b} ${t} i hver. Hvor mange ${t} er det til sammen?`, a * b, `Like mange i hver betyr gange: ${a} · ${b}`, prikker(a, b), steg, f); }
  return lag(`${a} · ${b}`, a * b, b > 5 ? `Ta 5-gangen først: ${a} · 5. Legg så til resten.` : `Se for deg ${a} rader med ${b} i hver.`, prikker(a, b), steg, f);
}
function dele(b, q) {
  const n = b * q, steg = [`Snu det til gange: ${b} · ? = ${n}`, `${b} · ${q} = ${n}`, `${n} : ${b} = ${q}`], f = [[n - b, 'regneart'], [q + 1, 'engruppe'], [q - 1, 'engruppe']];
  if (R(0, 3) === 0) return lag(`${n} kroner skal deles likt på ${b} venner. Hvor mange kroner får hver?`, q, `Del likt betyr deling: ${n} : ${b}`, prikker(b, q), steg, f);
  return lag(`${n} : ${b}`, q, `Tenk gange baklengs: ${b} · ? = ${n}`, prikker(b, q), steg, f);
}
function pluss(a, b, q) {
  const deler = [100, 10, 1].map(p => [Math.floor(a / p) % 10 * p, Math.floor(b / p) % 10 * p]).filter(x => x[0] || x[1]);
  if (a >= 1000 || b >= 1000) deler.unshift([a - a % 1000, b - b % 1000]);
  return lag(q || `${T(a)} + ${T(b)}`, a + b, 'Ta de største først: hundrere, så tiere, så enere.', '', [...deler.map(([x, y]) => `${T(x)} + ${T(y)} = ${T(x + y)}`), deler.length > 1 ? `Legg sammen: ${deler.map(([x, y]) => T(x + y)).join(' + ')} = ${T(a + b)}` : `Svaret er ${T(a + b)}`], [[utenMente(a, b), 'mente']]);
}
function minus(a, b, q) {
  const steg = []; let v = a; for (const p of [1000, 100, 10, 1]) { const d = Math.floor(b / p) % 10 * p; if (d) { steg.push(`${T(v)} − ${T(d)} = ${T(v - d)}`); v -= d; } }
  return lag(q || `${T(a)} − ${T(b)}`, a - b, `Ta bort litt om gangen. Start med ${T(+String(b)[0] * 10 ** (String(b).length - 1))}.`, '', steg, [[minstFraStorst(a, b), 'laan']]);
}
const O = [
{ id: 'pm', sym: '+ −', navn: 'Pluss og minus', n: [
  { kan: 'regne pluss og minus med små tall', g: () => R(0, 1) ? pluss(R(14, 69), R(4, 9)) : minus(R(21, 79), R(4, 9)) },
  { kan: 'regne pluss og minus med tosifrede tall', g: () => { if (R(0, 1)) return pluss(R(25, 69), R(14, 58)); const b = R(14, 48); return minus(R(b + 12, 95), b); } },
  { kan: 'regne pluss og minus med tresifrede tall', g: () => { if (R(0, 1)) return pluss(R(145, 580), R(127, 390)); const b = R(118, 460); return minus(R(b + 60, 930), b); } },
  { kan: 'holde styr på penger i tusenvis', g: () => { const v = P(['et headset', 'et par sko', 'en hettegenser', 'et tastatur']); if (R(0, 1)) { const a = R(11, 39) * 100, b = R(349, 989); return minus(a, b, `Du har ${T(a)} kr og kjøper ${v} til ${b} kr. Hvor mye har du igjen?`); } const a = R(1150, 2890), b = R(249, 1290); return pluss(a, b, `Du har spart ${T(a)} kr og får ${T(b)} kr til. Hvor mye har du nå?`); } } ] },
{ id: 'ga', sym: '×', navn: 'Gange', n: [
  { kan: 'gange med 2, 5 og 10', g: () => gange(R(2, 10), P([2, 5, 10])) },
  { kan: 'gange med 3 og 4', g: () => gange(R(2, 10), P([3, 4])) },
  { kan: 'gange med 6, 7, 8 og 9', g: () => gange(R(3, 9), P([6, 7, 8, 9])) },
  { kan: 'gange store tall ved å dele dem opp', g: () => { const a = R(2, 9) * 10 + R(2, 9), b = R(3, 8), t = a - a % 10, e = a % 10; return lag(`${a} · ${b}`, a * b, `Del opp ${a} i ${t} og ${e}. Gang begge med ${b}.`, '', [`${t} · ${b} = ${t * b}`, `${e} · ${b} = ${e * b}`, `${t * b} + ${e * b} = ${a * b}`], [[t * b + e, 'enere'], [a + b, 'regneart'], [t * b + e * b % 10, 'mente']]); } } ] },
{ id: 'de', sym: '÷', navn: 'Dele', n: [
  { kan: 'dele på 2, 5 og 10', g: () => dele(P([2, 5, 10]), R(2, 10)) },
  { kan: 'dele på 3, 4 og 6', g: () => dele(P([3, 4, 6]), R(2, 10)) },
  { kan: 'dele på 7, 8 og 9', g: () => dele(P([7, 8, 9]), R(3, 9)) },
  { kan: 'dele store tall i to omganger', g: () => { const b = R(3, 7), t = R(1, 4) * 10, e = R(2, 9), q = t + e, n = q * b; return lag(`${n} : ${b}`, q, `Del opp ${n} i ${t * b} og ${e * b}. Del begge på ${b}.`, '', [`${t * b} : ${b} = ${t}`, `${e * b} : ${b} = ${e}`, `${t} + ${e} = ${q}`], [[n - b, 'regneart'], [q + 1, 'engruppe'], [q - 1, 'engruppe']]); } } ] },
{ id: 'ds', sym: '0,5', navn: 'Desimaltall', n: [
  { kan: 'se hvilket desimaltall som er størst', g: () => { const t = R(3, 9), u = R(1, t - 1), a = t / 10, k = u * 10 + R(1, 9), b = k / 100; return lag('Hvilket tall er størst?', T(a), 'Skriv begge med to desimaler. Du kan alltid legge til en null bakerst.', '', [`${T(a)} er det samme som ${T(a)}0`, `Sammenlign ${t * 10} og ${k} hundredeler.`, `${T(a)} er størst.`], [[T(b), 'desantall']], { opts: S([T(a), T(b), T(u / 10)]) }); } },
  { kan: 'legge sammen tideler', g: () => { const a = R(3, 9), b = R(11 - a, 9), h = R(0, 1) * R(1, 4); return lag(`${T(h + a / 10)} + ${T(b / 10)}`, h + (a + b) / 10, '10 tideler er det samme som 1 hel.', linje(h, h + 2, h + a / 10, h + (a + b) / 10, .2), [`${a} tideler + ${b} tideler = ${a + b} tideler`, `${a + b} tideler = ${T((a + b) / 10)}`, ...(h ? [`${h} + ${T((a + b) / 10)} = ${T(h + (a + b) / 10)}`] : [])], [[h + (a + b) / 100, 'deskomma'], [h + (a + b - 10) / 10, 'mente']]); } },
  { kan: 'regne med ulikt mange desimaler', g: () => { if (R(0, 1)) { const a = R(1, 4) * 100 + R(1, 4) * 10 + R(2, 9), b = R(2, 5); return lag(`${T(a / 100)} + ${T(b / 10)}`, (a + b * 10) / 100, 'Sett komma under komma. Fyll tomme plasser med 0.', '', [`Skriv ${T(b / 10)} som ${T(b / 10)}0.`, `${T(a / 100)} + ${T(b / 10)}0 = ${T((a + b * 10) / 100)}`], [[(a + b) / 100, 'desplass']]); }
      const h = R(2, 6), d = R(12, 88); if (d % 10 === 0) return O[3].n[2].g(); return lag(`${h} − ${T(d / 100)}`, h - d / 100, `Tenk penger: ${h} kroner er ${h},00.`, '', [`Fyll opp: Fra ${T(d / 100)} til 1 er det ${T((100 - d) / 100)}.`, h > 1 ? `Fra 1 til ${h} er det ${h - 1}.` : '', `${h - 1} + ${T((100 - d) / 100)} = ${T(h - d / 100)}`].filter(Boolean), [[h - d / 100 + 1, 'deshel']]); } },
  { kan: 'gange og dele desimaltall med 10 og 100', g: () => { const f = P([10, 100]); if (R(0, 1)) { const x = R(101, 989) / 100, a = rund(x * f), p = f === 10 ? 'én plass' : 'to plasser'; return lag(`${T(x)} · ${f}`, a, `Svaret blir ${f} ganger større. Flytt komma ${p}.`, '', [`Å gange med ${f} flytter komma ${p} mot høyre.`, `${T(x)} blir ${T(a)}`], [[x, 'desnull'], [rund(x / f), 'desvei']]); }
      const x = R(12, 98), a = x / f; return lag(`${x} : ${f}`, a, `Svaret blir ${f} ganger mindre.`, '', [`Tenk at ${x} er ${x},0.`, `Flytt komma ${f === 10 ? 'én plass' : 'to plasser'} mot venstre: ${T(a)}`], [[x * f, 'desvei']]); } } ] },
{ id: 'br', sym: '½', navn: 'Brøk', n: [
  { kan: 'se hvor stor del som er farget', g: () => { let n, f; do { n = P([3, 4, 5, 6, 8]); f = R(1, n - 1); } while (f * 2 === n); const a = `${f}/${n}`; const v = [a, `${n - f}/${n}`, `${f}/${n - f}`].filter((x, i, l) => l.indexOf(x) === i); if (v.length < 3 || f === n - f) v.push(`${n}/${f}`); return lag('Hvor stor del er farget?', a, 'Tell alle delene først. Det tallet skal stå nederst.', '', [`Det er ${n} like deler. ${n} skal stå nederst.`, `${f} er farget. ${f} skal stå øverst.`], [[`${n - f}/${n}`, 'brdel'], [`${f}/${n - f}`, 'brdel'], [`${n}/${f}`, 'brdel']], { opts: S(v), fig: stripe(n, f) }); } },
  { kan: 'finne en brøkdel av et antall', g: () => { const n = P([3, 4, 5]), t = R(1, n - 1), e = R(2, 8), h = n * e; return lag(`Hva er ${B(t, n)} av ${h}?`, t * e, `Del ${h} i ${n} like deler først.`, stripe(n, t, String(e)), [`Én del: ${h} : ${n} = ${e}`, t > 1 ? `${t} deler: ${t} · ${e} = ${t * e}` : `Du skal ha én del, altså ${e}.`], [...(t > 1 ? [[e, 'brteller']] : []), [h - n, 'regneart']], { si: `Hva er ${t} delt på ${n}, altså ${t} av ${n} deler, av ${h}?` }); } },
  { kan: 'sammenligne brøker', g: () => { if (R(0, 1)) { const [a, b] = S([2, 3, 4, 5, 6, 8, 10]).slice(0, 2).sort((x, y) => x - y); return lag('Hvilken brøk er størst?', `1/${a}`, 'Tenk pizza: Får du mest når dere er mange eller få som deler?', '', [`Med ${a} deler blir hver bit stor.`, `Med ${b} deler blir hver bit mindre.`, `Derfor er ${B(1, a)} størst.`], [[`1/${b}`, 'brstor']], { opts: S([`1/${a}`, `1/${b}`, 'like store']) }); }
      const [t, n] = P([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]), k = R(2, 4); return lag(`${B(t, n)} = ${B('?', n * k)}<small>Hvilket tall skal stå i stedet for spørsmålstegnet?</small>`, t * k, `Hva er ${n} ganget med for å bli ${n * k}?`, stripe(n, t) + stripe(n * k, t * k), [`${n} · ${k} = ${n * k}`, `Gjør det samme oppe: ${t} · ${k} = ${t * k}`], [[t, 'brutvid'], [n * k - n + t, 'brutvid']], { si: `${t} av ${n} deler er like mye som hvor mange av ${n * k} deler?` }); } },
  { kan: 'legge sammen brøker', g: () => { if (R(0, 1)) { const n = P([5, 7, 8, 9]), a = R(1, 2), b = R(2, n - a - 1), s = a + b; return lag(`${B(a, n)} + ${B(b, n)}`, `${s}/${n}`, 'Bitene er like store. Tell hvor mange biter det blir.', stripe(n, s), [`${a} biter + ${b} biter = ${s} biter`, `Alle bitene er ${n}-deler: ${B(s, n)}`], [[`${s}/${2 * n}`, 'brnevner']], { opts: S([`${s}/${n}`, `${s}/${2 * n}`, `${s + 1}/${n}`]), si: `${a} ${n}-deler pluss ${b} ${n}-deler` }); }
      const n = P([4, 6, 8]), h = n / 2, b = P([1, 3].filter(x => x < h)), s = h + b; return lag(`${B(1, 2)} + ${B(b, n)}`, `${s}/${n}`, `Gjør om en halv til ${n}-deler først.`, stripe(2, 1) + stripe(n, h), [`En halv er ${B(h, n)}`, `${B(h, n)} + ${B(b, n)} = ${B(s, n)}`], [[`${1 + b}/${2 + n}`, 'brnevner']], { opts: S([`${s}/${n}`, `${1 + b}/${2 + n}`, `${1 + b}/${n}`].filter((x, i, l) => l.indexOf(x) === i)), si: `En halv pluss ${b} ${n}-deler` }); } } ] },
{ id: 'pr', sym: '%', navn: 'Prosent', n: [
  { kan: 'finne 50 % og 25 % av et tall', g: () => { const p = P([50, 25]), d = 100 / p, a = R(2, 12) * (p === 50 ? 5 : 1), h = a * d; return lag(`Hva er ${p} % av ${h}?`, a, p === 50 ? '50 % er halvparten.' : '25 % er en firedel. Halver to ganger.', stripe(d, 1, T(a)), p === 50 ? [`50 % er halvparten.`, `${h} : 2 = ${a}`] : [`Halvparten av ${h} er ${h / 2}.`, `Halvparten av ${h / 2} er ${a}.`], [...(p === 25 ? [[h / 2, 'prhalv']] : []), [h - p, 'prtall']]); } },
  { kan: 'finne 10 % av et tall', g: () => { const h = R(3, 95) * 10; return lag(`Hva er 10 % av ${h}?`, h / 10, '10 % er en tidel. Del på 10.', stripe(10, 1), [`100 % er alt: ${h}`, `10 % er en tidel: ${h} : 10 = ${h / 10}`], [[h - 10, 'prtall']]); } },
  { kan: 'finne 20 %, 30 % og 40 % via 10 %', g: () => { const k = P([2, 3, 4, 6, 7]), t = R(2, 12) * (R(0, 1) ? 5 : 1), h = t * 10; return lag(`Hva er ${k * 10} % av ${h}?`, k * t, `Finn 10 % først. Du trenger ${k} slike.`, stripe(10, k), [`10 % av ${h} er ${t}`, `${k * 10} % er ${k} · ${t} = ${k * t}`], [[t, 'prti'], [h - k * 10, 'prtall']]); } },
  { kan: 'regne ut prisen på salg', g: () => { const k = P([2, 3, 4]), t = R(2, 9) * 10, h = t * 10, r = k * t, v = P(['En jakke', 'Et spill', 'En ball', 'En sykkelhjelm', 'En skjorte']); return lag(`${v} koster ${h} kr. Du får ${k * 10} % rabatt. Hva må du betale?`, h - r, `Finn rabatten først: ${k * 10} % av ${h}. Trekk den fra.`, stripe(10, 10 - k), [`10 % av ${h} er ${t}`, `${k * 10} % er ${k} · ${t} = ${r}`, `${h} − ${r} = ${h - r}`], [[r, 'prrabatt'], [h - k * 10, 'prtall']]); } } ] },
{ id: 'ne', sym: '−3', navn: 'Negative tall', n: [
  { kan: 'regne temperaturer under null', g: () => { const a = R(1, 6), b = a + R(1, 7); return lag(`Det er ${a} grader ute. Så blir det ${b} grader kaldere. Hvor mange grader er det nå?`, a - b, `Gå først ned til 0. Da har du brukt ${a}.`, linje(-8, 8, a, a - b), [`Fra ${a} ned til 0 er det ${a} grader.`, `Det er ${b - a} igjen å gå ned.`, `Da er du på ${T(a - b)}.`], [[b - a, 'negfort'], [a + b, 'negfort']]); } },
  { kan: 'se hvilket negativt tall som er størst', g: () => { const a = R(1, 5), b = a + R(1, 6), s = R(0, 1); return lag(s ? 'Hvilket tall er størst?' : 'Hva er kaldest?', s ? T(-a) : `${T(-b)} °C`, s ? 'Størst er lengst til høyre på tallinja.' : 'Kaldest er lengst under null.', linje(-12, 2, -b, -a), [`${T(-b)} ligger lengst til venstre på tallinja.`, `Derfor er ${T(-b)} minst og ${T(-a)} størst.`], [[s ? T(-b) : `${T(-a)} °C`, 'negstor']], { opts: S(s ? [T(-a), T(-b)] : [`${T(-a)} °C`, `${T(-b)} °C`, '0 °C']) }); } },
  { kan: 'legge til og trekke fra når du starter under null', g: () => { const a = R(2, 7); if (R(0, 1)) { const b = R(1, 9); return lag(`−${a} + ${b}`, b - a, `Start på −${a} og hopp ${b} mot høyre.`, linje(-8, 8, -a, b - a), b >= a ? [`Fra −${a} opp til 0 er det ${a}.`, `Da er det ${b - a} igjen: ${T(b - a)}`] : [`Start på −${a}.`, `${b} hopp mot høyre gir ${T(b - a)}.`], [[-(a + b), 'negfort'], [a + b, 'negfort'], [a - b, 'negfort']]); }
      const b = R(1, 6); return lag(`−${a} − ${b}`, -a - b, `Start på −${a} og hopp ${b} mot venstre.`, linje(-14, 2, -a, -a - b), [`Du er allerede under null, og går enda lenger ned.`, `−${a} − ${b} = ${T(-a - b)}`], [[a + b, 'negfort'], [b - a, 'negfort'], [a - b, 'negfort']]); } },
  { kan: 'trekke fra et negativt tall', g: () => { const b = R(2, 7), a = R(0, 1) ? R(1, 8) : -R(1, 8); return lag(`${T(a)} − (−${b})`, a + b, 'To minus rett etter hverandre blir pluss.', '', [`−(−${b}) blir + ${b}`, `${T(a)} + ${b} = ${T(a + b)}`], [[a - b, 'negdobbel'], [-(a + b), 'negfort']]); } } ] },
{ id: 'li', sym: 'x', navn: 'Likninger og uttrykk', n: [
  { kan: 'finne tallet som mangler', g: () => { const x = R(3, 15), b = R(4, 15); if (R(0, 1)) return lag(`? + ${b} = ${x + b}`, x, `Gjør det motsatte av pluss: ${x + b} − ${b}`, '', [`Noe pluss ${b} er ${x + b}.`, `${x + b} − ${b} = ${x}`], [[x + 2 * b, 'likmotsatt']]); return lag(`? − ${b} = ${x}`, x + b, 'Gjør det motsatte av minus: legg til.', '', [`Noe minus ${b} er ${x}.`, `${x} + ${b} = ${x + b}`], [[x - b, 'likmotsatt']]); } },
  { kan: 'regne i riktig rekkefølge', g: () => { const a = R(2, 9), b = R(2, 6), c = R(2, 6); if (R(0, 2)) return lag(`${a} + ${b} · ${c}`, a + b * c, 'Gange kommer før pluss, også når det står sist.', '', [`Gange først: ${b} · ${c} = ${b * c}`, `Så pluss: ${a} + ${b * c} = ${a + b * c}`], [[(a + b) * c, 'rekke']]); return lag(`(${a} + ${b}) · ${c}`, (a + b) * c, 'Parentesen skal alltid regnes først.', '', [`Parentes først: ${a} + ${b} = ${a + b}`, `Så gange: ${a + b} · ${c} = ${(a + b) * c}`], [[a + b * c, 'rekke']]); } },
  { kan: 'løse likninger med x', g: () => { const x = R(2, 9), k = R(2, 5), b = R(1, 12); if (!R(0, 2)) return lag(`${k}x = ${k * x}<small>Hva er x?</small>`, x, `${k}x betyr ${k} · x. Hva må x være?`, '', [`${k} · x = ${k * x}`, `x = ${k * x} : ${k} = ${x}`], [[k * x - k, 'likmotsatt']]); return lag(`${k}x + ${b} = ${k * x + b}<small>Hva er x?</small>`, x, `Fjern ${b} først. Trekk fra ${b} på begge sider.`, '', [`Trekk fra ${b}: ${k}x = ${k * x}`, `Del på ${k}: x = ${x}`], [[k * x, 'likdel'], [k * x + 2 * b, 'likmotsatt']]); } },
  { kan: 'finne regelen i et mønster', g: () => { const d = R(2, 6), s = R(1, 7), f = i => s + d * (i - 1), n = P([6, 8, 10]); return lag(`Et mønster vokser slik:<br>${f(1)}, ${f(2)}, ${f(3)}, ${f(4)} …<small>Figur 1 har ${f(1)}. Hvor mange har figur ${n}?</small>`, f(n), `Hvor mye øker det hver gang? Fra figur 1 til figur ${n} er det ${n - 1} hopp.`, '', [`Det øker med ${d} hver gang.`, `Fra figur 1 til figur ${n} er det ${n - 1} hopp: ${n - 1} · ${d} = ${(n - 1) * d}`, `Start + hopp: ${s} + ${(n - 1) * d} = ${f(n)}`], [[n * d, 'monster'], [s + n * d, 'monster'], [(n - 1) * d, 'monster'], [f(n - 1), 'monster'], [f(5), 'monster']]); } } ] }
];
rot.MATTE = { O, F, M, T, B, brHtml, rund, prikker, stripe, linje };
})(typeof window !== 'undefined' ? window : globalThis);
