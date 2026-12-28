/* Havnesjefen – elevens forslag bygges i 3D og prøves ut. Egenprodusert for TLLfluenseren.
   Reglene ligger i regler.js. Scenen er en ren funksjon av tiden t (se 3d/felles/grunn.js). */
import { THREE, Scene3D, Avspiller, KONT, KONT_GEO, konteinerMat, trekkvogn, konteinerhenger, traer, lagTilfeldig, start, klem, myk } from '/transport-logistikk-lofteoperasjoner/3d/felles/grunn.js';
import { lagreResultat, lagreTekst } from '/transport-logistikk-lofteoperasjoner/3d/felles/til-fremdrift.js';
import { NIVAA, STROM, RAD, lagLast, tomme, stable, feil, hent, beste, meldingFor, medMelding, kode, lesKode } from './regler.js';

const MELLOM = 4.4, LASTEPLAN = 1.36, OPPE = 12.2, FARGER = [0xa8452f, 0x2f5f86, 0x3e7a5e, 0xc08a35, 0x7a3440, 0x5a88a5];
const LENKE = 'https://tllfluenseren.no/spill/havnesjefen/';
const $ = id => document.getElementById(id);
const lagre = (n, v) => { try { const a = JSON.parse(localStorage.getItem('tll-havnesjefen') || '{}'); if (v > (a[n] || 0)) { a[n] = v; localStorage.setItem('tll-havnesjefen', JSON.stringify(a)); } return a; } catch (e) { return {}; } };

start(vert => {
  const S = new Scene3D(vert, { kamera: [36, 17, 6], mal: [0, 3.1, 3.6], skygge: 34, sol: [34, 46, 22], taake: [90, 300], minAvstand: 14, maksAvstand: 110 }), sc = S.scene, rnd = lagTilfeldig(9);
  const m = { asfalt: S.mat(0x8f958f), felt: S.mat(0x7a827e), hvit: S.mat(0xf2f0e6), gress: S.mat(0x7f9266), kran: S.mat(0xe9ecea), kranF: S.mat(0xc4553a), stal: S.mat(0x59636a), strom: S.mat(0x2d7fb8), gul: S.mat(0xe0a92e) };
  S.flate(500, 500, m.gress, -60, 0, -0.05); S.flate(260, 64, m.asfalt, 0, 0, 0);
  const pk = []; for (let i = 0; i < 170; i++) pk.push([-150 - rnd() * 90, (rnd() - 0.5) * 300]); for (let i = 0; i < 90; i++) pk.push([-130 + rnd() * 150, (rnd() < 0.5 ? -1 : 1) * (42 + rnd() * 60)]); traer(S, pk, rnd);
  const kmat = {}, matFor = c => c.type === 'kjol' ? (kmat.k ??= konteinerMat(S).map(x => x)) : (kmat[c.id % 6 + c.type] ??= (l => { const f = new THREE.Color(c.type ? 0x3d464d : FARGER[c.id % 6]); l.forEach(x => x.color.copy(f)); return l; })(konteinerMat(S)));

  /* Faste ting i bakgrunnen: naboblokker */
  for (const x of [-32, -48, -64]) for (let r = 0; r < 8; r++) for (let h = 0; h < 1 + Math.floor(rnd() * 3); h++) { const o = new THREE.Mesh(KONT_GEO, matFor({ id: Math.floor(rnd() * 6), type: '' })); o.position.set(x, KONT.h * (h + 0.5), (r - 3.5) * 2.9); o.castShadow = o.receiveShadow = true; sc.add(o); }

  /* ---------- Det som bygges på nytt for hver last ---------- */
  let verden = null, W = null;
  const zRad = r => ((NIVAA[W.niva].rader - 1) / 2 - r) * MELLOM, ute = () => (NIVAA[W.niva].rader - 1) / 2 * MELLOM + 6.4;
  function skiltTex(c) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d'), k = c.type === 'kjol';
    g.fillStyle = c.sen ? '#ff7d66' : k ? '#bfe4ff' : '#ffffff'; g.beginPath(); g.roundRect(8, 8, 240, 240, 34); g.fill();
    g.fillStyle = '#0b1a24'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${c.type ? 140 : 176}px system-ui,sans-serif`; g.fillText(c.nr, 128, c.type ? 98 : 138);
    if (c.type) { g.font = '800 54px system-ui,sans-serif'; g.fillText(k ? 'KJØL' : 'TUNG', 128, 206); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function byggVerden() {
    if (verden) sc.remove(verden); verden = new THREE.Group(); sc.add(verden); [...S.lapper.domElement.children].forEach(e => e.remove());
    const N = NIVAA[W.niva], G = verden, L = ute(); W.kont = W.last.map(c => {
      const g = new THREE.Group(), o = new THREE.Mesh(KONT_GEO, matFor(c)); o.position.y = KONT.h / 2; o.castShadow = o.receiveShadow = true; g.add(o);
      const mt = new THREE.MeshBasicMaterial({ map: skiltTex(c), transparent: true }), pl = new THREE.PlaneGeometry(1.95, 1.95);
      for (const [x, y, z, rx, ry, rz] of [[KONT.l / 2 + 0.03, KONT.h / 2, 0, 0, Math.PI / 2, 0], [3.6, KONT.h / 2, KONT.b / 2 + 0.03, 0, 0, 0], [3.6, KONT.h / 2, -KONT.b / 2 - 0.03, 0, Math.PI, 0], [4.6, KONT.h + 0.03, 0, -Math.PI / 2, 0, Math.PI / 2]]) { const q = new THREE.Mesh(pl, mt); q.position.set(x, y, z); q.rotation.set(rx, ry, rz); g.add(q); }
      G.add(g); return { g, mt };
    });
    // Radene
    W.felt = []; W.neste = []; W.radLapp = [];
    for (let r = 0; r < N.rader; r++) {
      S.flate(13.4, 3.4, m.hvit, 0, zRad(r), 0.03, G); S.flate(13, 3, m.felt, 0, zRad(r), 0.05, G);
      const f = new THREE.Mesh(new THREE.BoxGeometry(13.4, N.hoyde * KONT.h + 0.5, 4), new THREE.MeshBasicMaterial({ visible: false })); f.position.set(0, N.hoyde * KONT.h / 2, zRad(r)); f.userData.rad = r; G.add(f); W.felt.push(f);
      const o = new THREE.LineSegments(new THREE.EdgesGeometry(KONT_GEO), new THREE.LineBasicMaterial({ color: 0xf2b84b })); G.add(o); W.neste.push(o);
      const harStrom = N.kjol && STROM.includes(r); if (harStrom) { S.boks(G, 0.6, 2.2, 0.6, m.strom, 7.4, 1.1, zRad(r) + 1.5); }
      const l = S.lapp(G, smal() ? RAD[r] + (harStrom ? ' strøm' : '') : `Rad ${RAD[r]}${harStrom ? ' · strøm' : ''}`, 8.4, 0.2, zRad(r), 'valgbar'); l.element.onclick = () => velg(r); W.radLapp.push(l);
    }
    // Kran over radene og kjørefeltene
    const b = L + 3.4, kran = new THREE.Group(); G.add(kran);
    for (const x of [-7.4, 7.4]) { for (const z of [-b, b]) { S.boks(kran, 0.9, 16, 0.8, m.kran, x, 8.6, z); [-1, 1].forEach(d => S.hjul(kran, 0.7, 0.6, x + d, 0.7, z, m.stal)); } S.boks(kran, 1, 1.3, 2 * b + 1, m.kran, x, 17, 0); }
    for (const z of [-b, b]) S.boks(kran, 15, 0.8, 0.7, m.kran, 0, 1.9, z);
    W.vogn = new THREE.Group(); S.boks(W.vogn, 15.6, 0.8, 2.4, m.kranF, 0, 18, 0); S.boks(W.vogn, 1.8, 1.8, 1.8, m.kranF, -5, 16.4, 0); kran.add(W.vogn);
    W.aak = new THREE.Group(); [0.8, -0.8].forEach(z => S.boks(W.aak, 12.1, 0.35, 0.5, m.gul, 0, 0.25, z)); [-5.9, 0, 5.9].forEach(x => S.boks(W.aak, 0.5, 0.4, 2.4, m.gul, x, 0.25, 0)); W.vaier = [[-2, 1], [2, 1], [-2, -1], [2, -1]].map(([x, z]) => S.boks(W.aak, 0.09, 1, 0.09, m.stal, x, 1, z)); G.add(W.aak);
    // Biler: to inn, to ut
    const bil = farge => { const g = new THREE.Group(), v = trekkvogn(S, farge), h = konteinerhenger(S); v.position.x = 7.8; g.add(h, v); G.add(g); return g; };
    W.inn = [bil(0xd9dedb), bil(0xd9dedb)]; W.ut = [bil(0xf2b84b), bil(0x4f9bd6)];
    S.flate(150, 4.4, m.felt, 0, L, 0.03, G); S.flate(150, 4.4, m.felt, 0, -L, 0.03, G);
    S.lapp(G, 'Fra skipet', 5, 7.4, L); S.lapp(G, 'Til kunden', 9, 0.3, -L);
    W.lNaa = S.lapp(G, 'Hentes nå', 0, 0, 0, 'maal'); W.lVei = S.lapp(G, 'Står i veien', 0, 0, 0, 'stopp');
  }

  /* ---------- Tidsplan ut fra forslaget ---------- */
  const TI = 2.3;
  function planlegg() {
    const L = ute(), last = W.naa, P = { k: W.last.map(() => []), kran: [{ t: 0, v: [L, OPPE] }], inn: [[], []], ut: [[{ t: 0, v: [-90] }], [{ t: 0, v: [-90] }]], steg: [], merk: [], teller: [[0, 0]] };
    const plass = (r, h) => [0, h * KONT.h, zRad(r)], K = (l, t, ...v) => l.push({ t, v });
    const loft = (t, l, fra, til) => { // krana flytter en konteiner, ferdig etter 1,85 s
      const tr = P.kran; K(tr, t, ...tr.at(-1).v); K(tr, t + 0.35, fra[2], OPPE); K(tr, t + 0.7, fra[2], fra[1]); K(l, t + 0.7, ...fra); K(tr, t + 1.05, fra[2], OPPE); K(l, t + 1.05, 0, OPPE, fra[2]); K(tr, t + 1.5, til[2], OPPE); K(l, t + 1.5, 0, OPPE, til[2]); K(tr, t + 1.85, til[2], til[1]); K(l, t + 1.85, ...til); K(tr, t + 2.15, til[2], OPPE); return t + 1.85;
    };
    const H = tomme(W.niva).map(() => 0), sett = [];
    last.forEach((c, i) => {
      const T = i * TI, l = P.k[i], bil = P.inn[i % 2];
      if (i === 0) { K(l, 0, 0, LASTEPLAN, L); K(bil, 0, 0); } else { K(l, T - 1.1, -90, LASTEPLAN, L); K(l, T - 0.05, 0, LASTEPLAN, L); K(bil, T - 1.1, -90); K(bil, T - 0.05, 0); }
      if (i < W.forslag.length) { const r = W.forslag[i], p = plass(r, H[r]++); loft(T, l, [0, LASTEPLAN, L], p); K(bil, T + 0.85, 0); K(bil, T + 2.1, 90); sett[i] = p; }
    });
    if (!P.inn[1].length) K(P.inn[1], 0, -90);
    P.lagt = W.forslag.length * TI;
    if (W.forslag.length === last.length) {
      const res = P.res = hent(W.niva, stable(W.niva, last, W.forslag)); let T = P.lagt + 0.5, e = 0; P.hentFra = T;
      res.trekk.forEach((tr, j) => {
        const ut = P.ut[j % 2], l = P.k[tr.c.id], a = T; K(ut, T, -90); K(ut, T + 1.2, 0); let t = T + 0.5;
        P.steg.push({ t: a, tittel: `Nr. ${tr.c.nr}: ${tr.flytt.length ? tr.flytt.length + ' ekstra løft' : 'rett ut'}`, om: tr.flytt.length ? `Konteiner ${tr.flytt.map(f => f.c.nr).join(' og ')} står oppå nummer ${tr.c.nr} i rad ${RAD[tr.fra]} og må flyttes først.` : `Nummer ${tr.c.nr} står øverst i rad ${RAD[tr.fra]}. Ett løft, og bilen kan kjøre.` });
        for (const f of tr.flytt) { loft(t, P.k[f.c.id], plass(tr.fra, f.fraH), plass(f.til, f.h)); P.merk.push({ fra: a, til: t + 1.85, id: f.c.id, vei: 1 }); P.teller.push([t + 1.85, ++e]); t += 2.15; }
        const f = loft(t, l, plass(tr.fra, tr.h), [0, LASTEPLAN, -L]); P.merk.push({ fra: a, til: f, id: tr.c.id });
        K(l, f + 0.15, 0, LASTEPLAN, -L); K(l, f + 1.5, 90, LASTEPLAN, -L); K(ut, f + 0.15, 0); K(ut, f + 1.5, 90); T = f + 0.5;
      });
      P.slutt = T + 1.4;
    }
    W.plan = P;
  }
  const verdi = (l, t) => { let i = 0; while (i < l.length - 1 && l[i + 1].t <= t) i++; const a = l[i], b = l[i + 1]; if (!b || t <= a.t) return a.v; const k = myk((t - a.t) / (b.t - a.t)); return a.v.map((x, j) => x + (b.v[j] - x) * k); };
  const X = v => { const s = Math.sign(v); return s * Math.min(1, Math.abs(v) / 90) ** 1.4 * 90; };
  function vis(t) {
    if (!W?.plan) return; const P = W.plan, L = ute();
    W.kont.forEach((k, i) => { const l = P.k[i], p = verdi(l, t); k.g.visible = t >= l[0].t - 0.001 && Math.abs(p[0]) < 85 && i <= W.forslag.length; k.g.position.set(X(p[0]), p[1], p[2]); });
    const [z, y] = verdi(P.kran, t); W.vogn.position.z = z; W.aak.position.set(0, y + KONT.h, z); const h = Math.max(0.2, 17.6 - y - KONT.h); W.vaier.forEach(v => { v.scale.y = h; v.position.y = 0.4 + h / 2; });
    [[W.inn, P.inn, L], [W.ut, P.ut, -L]].forEach(([b, p, zz]) => b.forEach((g, i) => { const x = p[i].length ? verdi(p[i], t)[0] : -90; g.visible = Math.abs(x) < 88 && (p[i].length > 0); g.position.set(X(x), 0, zz); }));
    const velger = W.fase === 'laster'; if (velger) { const S0 = stable(W.niva, W.naa, W.forslag), c = W.naa[W.forslag.length]; W.neste.forEach((o, r) => { o.visible = !!c && !feil(W.niva, S0, c, r); o.position.set(0, (S0[r].length + 0.5) * KONT.h, zRad(r)); }); } else W.neste.forEach(o => { o.visible = false; });
    const naa = P.merk.find(q => !q.vei && t >= q.fra && t < q.til), vei = P.merk.find(q => q.vei && t >= q.fra && t < q.til); W.lNaa.visible = !!naa; W.lVei.visible = !!vei;
    for (const [l, q] of [[W.lNaa, naa], [W.lVei, vei]]) if (q) { const p = W.kont[q.id].g.position; l.position.set(p.x + 6.4, p.y + (q.vei ? 2.5 : 0.35), p.z); }
    if (W.fase === 'henter') { let e = 0; for (const [a, n] of P.teller) if (a <= t) e = n; const o = $('teller'); if (o && o.textContent !== String(e)) o.textContent = e; }
  }
  const av = new Avspiller(S, { vis });

  /* ---------- Spillet ---------- */
  const smal = () => vert.clientWidth < 700;
  function kamera() { const n = NIVAA[W.niva]; S.folg(null); if (smal()) S.fly([50 + n.rader * 2, 27, 2], [0, 7.5, 0], 0.8); else S.fly([29 + n.rader * 2.2, 15 + n.hoyde, 8], [0, 3.1, 3.6], 0.8); }
  function nyLast(niva, fro, forslag = [], fase = 'laster') {
    const last = lagLast(niva, fro); W = { niva, fro, last, naa: last, forslag: [], fase, tips: null, meldt: false, egen: fase === 'laster' && !forslag.length };
    document.querySelectorAll('[data-niva]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.niva === niva));
    byggVerden(); $('etter').hidden = true; $('begrunn').value = ''; kamera(); W.forslag = [...forslag]; sjekkMelding(); planlegg(); av.fart = 1; av.knapper(); av.sett(0, Math.max(0.1, W.plan.lagt), [], W.plan.lagt); av.spill(false); vert.classList.add('laster');
    if (fase === 'laster') be(); else { av.si('Et forslag til plassering', 'Se på stabelen før du starter hentingen. Hvor blir det ekstra løft?'); panel(); }
  }
  const navn = c => `nummer ${c.nr}${c.type === 'kjol' ? ' (kjøl)' : c.type === 'tung' ? ' (tung)' : ''}`;
  function sjekkMelding() {
    const ml = meldingFor(W.niva, W.last), gjelder = !!ml && W.forslag.length >= ml.etter; if (!ml || gjelder === W.meldt) return false;
    W.meldt = gjelder; W.naa = gjelder ? medMelding(W.niva, W.last) : W.last; const k = W.kont[ml.id]; k.mt.map.dispose(); k.mt.map = skiltTex(W.naa[ml.id]); return gjelder;
  }
  function be(ekstra) {
    const i = W.forslag.length, c = W.naa[i]; panel();
    if (ekstra) return av.si(...ekstra);
    if (c) av.si(`Hvor skal ${navn(c)} stå?`, i ? 'Klikk på en rad. Det som hentes først, bør stå øverst.' : 'Tallet viser når konteineren hentes. Nummer 1 hentes først. Klikk på en rad i 3D eller på knappene.');
    else av.si('Forslaget ditt er klart', 'Snu og se på stabelen. Hvor mange ekstra løft tror du det blir?');
  }
  function velg(r) {
    if (W.fase !== 'laster') return; const i = W.forslag.length, c = W.naa[i]; if (!c) return;
    const S0 = stable(W.niva, W.naa, W.forslag), f = feil(W.niva, S0, c, r); if (f) return av.si('Det går ikke her', f);
    W.forslag.push(r); const ml = sjekkMelding(), gammel = W.last[meldingFor(W.niva, W.last)?.id]?.nr; planlegg();
    av.t = Math.max(av.t, i * TI); av.til = W.plan.lagt + 0.01; av.fart = 1; av.spill(true);
    const neste = W.naa[i + 1], S1 = stable(W.niva, W.naa, W.forslag);
    if (ml) be(['Melding: bilen er forsinket', `Konteiner nummer ${gammel} hentes ikke først lenger, men sist. Den har fått nummer ${W.naa.length + 1}. Tilpass resten av planen.`]);
    else if (neste && S1.every((_, q) => feil(W.niva, S1, neste, q))) be(['Ingen lovlig plass igjen', `Det er ikke plass til ${navn(neste)}. Angre noen valg og prøv en annen løsning.`]);
    else be();
  }
  function angre() { if (!W.forslag.length) return; W.forslag.pop(); sjekkMelding(); planlegg(); av.til = Math.max(0.1, W.plan.lagt); av.t = W.plan.lagt; av.spill(false); be(); }
  function kjor(tips) { W.tips = tips; W.fase = 'henter'; planlegg(); vert.classList.remove('laster'); av.fart = 2; av.knapper(); av.sett(W.plan.hentFra - 0.4, W.plan.slutt, W.plan.steg); av.spill(true); panel(); }
  av.ferdig = () => { if (W.fase === 'henter') ferdig(); };
  function ferdig() {
    W.fase = 'ferdig'; const e = W.plan.res.ekstra, b = W.beste = beste(W.niva, W.naa, W.forslag.slice(0, NIVAA[W.niva].melding ?? 0)); W.stjerner = e <= b.ekstra ? 3 : e <= b.ekstra + 2 ? 2 : 1;
    if (W.egen) { visRekord(lagre(W.niva, W.stjerner)); lagreResultat('kap1', 't4-3d1', [0, 40, 70, 100][W.stjerner], $('iFremdrift')); $('etter').hidden = false; $('kvitt').textContent = ''; $('manuell').hidden = true; }
    av.naa = av.steg.length - 1; av.si(e ? `Ferdig: ${e} ekstra løft` : 'Ferdig uten ekstra løft', e <= b.ekstra ? (e ? 'Bedre går det ikke etter meldingen. God tilpasning!' : 'Alle konteinerne kunne løftes rett ut. Det er slik havna vil ha det.') : `Beste mulige er ${b.ekstra}. Trykk på et steg under for å se hvor det ble trøbbel.`); panel();
  }

  /* ---------- Panel ---------- */
  function panel() {
    const L = $('laste'); L.hidden = false; const el = (t, tekst, kl = '') => { const e = document.createElement(t); e.textContent = tekst; e.className = kl; return e; }, kn = (tekst, fn, kl = '', av_ = false) => { const b = el('button', tekst, kl); b.type = 'button'; b.disabled = av_; b.onclick = fn; return b; }, rad = (...k) => { const r = el('div', '', 'rad'); r.append(...k); return r; };
    const fokus = L.contains(document.activeElement) ? document.activeElement.textContent : null, i = W.forslag.length, N = NIVAA[W.niva], ut = [];
    if (W.fase === 'laster' && i < W.naa.length) {
      ut.push(el('p', `Konteiner ${i + 1} av ${W.naa.length}. Kommer nå og etterpå:`));
      const ko = el('ol', '', 'ko'); W.naa.slice(i, i + (N.ser === 99 ? 99 : N.ser + 1)).forEach((c, j) => { const li = el('li', c.nr, `${c.type}${j ? '' : ' naa'}`); li.setAttribute('aria-label', navn(c)); if (c.type) li.append(el('small', c.type === 'kjol' ? 'kjøl' : 'tung')); ko.append(li); }); if (i + N.ser + 1 < W.naa.length) ko.append(el('li', '…', 'mer')); ut.push(ko);
      ut.push(rad(...tomme(W.niva).map((_, r) => kn(`Rad ${RAD[r]}`, () => velg(r), 'primary')))); ut.push(rad(kn('Angre', angre, '', !i), kn('Ny last', ny)));
    } else if (W.fase === 'laster') { ut.push(el('p', 'Hvor mange ekstra løft tror du det blir?')); ut.push(rad(...[0, 1, 2, 3, 4].map(n => kn(String(n), () => kjor(n), 'primary')), kn('5+', () => kjor(5), 'primary'))); ut.push(rad(kn('Angre siste', angre))); }
    else if (W.fase === 'delt') { ut.push(el('p', `Dette er et forslag på nivå ${N.navn}. Klarer du å se hva som skjer?`)); ut.push(rad(kn('Start hentingen', () => kjor(null), 'primary'), kn('Lag mitt eget', () => nyLast(W.niva, W.fro)))); }
    else if (W.fase === 'henter') { const p = el('p', 'Ekstra løft: ', 'stor'), t = el('b', '0'); t.id = 'teller'; p.append(t); ut.push(p, rad(kn('Hopp til resultatet', () => { av.t = av.til; av.spill(false); ferdig(); }))); }
    else {
      const e = W.plan.res.ekstra, s = el('p', '★'.repeat(W.stjerner) + '☆'.repeat(3 - W.stjerner), 'stjerner'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', `${W.stjerner} av 3 stjerner`); if (W.egen) ut.push(s);
      ut.push(el('p', `${e} ekstra løft. Beste mulige${W.meldt ? ' etter meldingen' : ''}: ${W.beste.ekstra}.` + (W.tips == null ? '' : (W.tips === 5 ? e >= 5 : W.tips === e) ? ' Du tippet riktig!' : ` Du tippet ${W.tips === 5 ? '5 eller flere' : W.tips}.`)));
      ut.push(rad(kn('Prøv samme last igjen', () => nyLast(W.niva, W.fro), e > W.beste.ekstra ? 'primary' : ''), kn('Ny last', ny, e > W.beste.ekstra ? '' : 'primary')));
      if (e > W.beste.ekstra) ut.push(rad(kn('Vis en bedre løsning', visBeste)));
    }
    L.replaceChildren(...ut); if (fokus) [...L.querySelectorAll('button')].find(b => !b.disabled && b.textContent === fokus)?.focus();
  }
  function visBeste() { const f = W.beste.forslag, { niva, fro } = W; nyLast(niva, fro, f, 'delt'); av.si('En løsning med færre løft', 'Sammenlign med ditt eget forslag. Hva er gjort annerledes?'); }
  const ny = () => nyLast(W.niva, 1 + Math.floor(Math.random() * 900));
  function visRekord(a) { document.querySelectorAll('[data-niva]').forEach(b => { const s = a[b.dataset.niva]; b.querySelector('span').textContent = s ? ' ' + '★'.repeat(s) : ''; }); }

  /* ---------- Del og lever ---------- */
  const lenke = () => LENKE + '#' + kode(W.niva, W.fro, W.forslag);
  async function kopier(tekst, kvitt) { try { await navigator.clipboard.writeText(tekst); $('kvitt').textContent = kvitt; } catch (e) { const t = $('manuell'); t.hidden = false; t.value = tekst; t.focus(); t.select(); $('kvitt').textContent = 'Marker teksten under og kopier den.'; } }
  $('begrunn').oninput = () => { $('tekstLagret').textContent = lagreTekst('kap1', 't4-3d1', $('begrunn').value, `Nivå ${NIVAA[W.niva].navn}, ${W.plan.res.ekstra} ekstra løft. Se forslaget: ${lenke()}`) ? 'Teksten lagres i nettleseren din og blir med når du leverer fremdriften.' : 'Teksten lagres ikke på denne PC-en. Kopier rapporten hvis du vil levere den.'; };
  $('delLenke').onclick = () => kopier(lenke(), 'Lenka er kopiert. Den viser forslaget ditt i 3D.');
  $('delRapport').onclick = () => kopier(['Havnesjefen – rapport', `Nivå: ${NIVAA[W.niva].navn}`, `Ekstra løft: ${W.plan.res.ekstra} (beste mulige: ${W.beste.ekstra})`, W.tips == null ? '' : `Jeg tippet: ${W.tips === 5 ? '5 eller flere' : W.tips}`, `Min begrunnelse: ${$('begrunn').value.trim() || '(ikke skrevet)'}`, `Se forslaget i 3D: ${lenke()}`].filter(Boolean).join('\n'), 'Rapporten er kopiert. Lim den inn i oppgaven i Teams.');

  document.querySelectorAll('[data-niva]').forEach(b => b.onclick = () => nyLast(+b.dataset.niva, 1 + Math.floor(Math.random() * 900)));
  S.vedKlikk(r => { const t = r.intersectObjects(W.felt, false)[0]; if (t) velg(t.object.userData.rad); });
  const fraLenke = () => { const k = lesKode(location.hash); if (!k) return false; nyLast(k.niva, k.fro, k.forslag, k.forslag.length === NIVAA[k.niva].antall ? 'delt' : 'laster'); return true; };
  addEventListener('hashchange', fraLenke); visRekord(lagre(0, 0)); if (!fraLenke()) nyLast(1, 1 + Math.floor(Math.random() * 900));
  window.tll3d = { S, av, nyLast, velg, kjor, W: () => W, regler: { beste, kode } };   // brukes av testen
});
