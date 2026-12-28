/* 3D: Konteinerhavna. Egenprodusert for TLLfluenseren.
   Havna simuleres én gang når siden åpnes: kraner, traktorer og konteinere følger faste regler.
   Resultatet lagres som et opptak, og animasjonen spiller av opptaket. */
import { THREE, Scene3D, Avspiller, Veg, KONT, KONT_GEO, KONT_FARGER, konteinerMat, trekkvogn, konteinerhenger, traer, bolger, lagTilfeldig, faner, start, klem, bland, myk } from '../felles/grunn.js';

const KAI_Z = 9, LAGER_Z = 38;                         // kjørefeltene
const FELT = [20, 33, 46, 59, 72];                     // midten av hvert konteinerfelt
const RADER = [43.2, 46, 48.8, 51.6, 54.4];            // rader i lagerblokka
const SKIP_Y = 3.2, LASTEPLAN = 1.36, OPPE_KAI = 21, OPPE_LAGER = 12.4;
const KATEGORI = [
  { navn: 'Videre med bil', farge: 0xf2b84b, lag: 0, felt: 33 }, { navn: 'Videre med tog', farge: 0x4f9bd6, lag: 0, felt: 59 },
  { navn: 'Over til et annet skip', farge: 0x5cc08f, lag: 1, felt: 33 }, { navn: 'Kjølekonteiner, må ha strøm', farge: 0xf4f6f5, lag: 1, felt: 59 },
];
const START_HOYDE = [1, 1, 2, 2, 1];                   // høyden i mottaksfeltene før skipet losses
const PLASSER = [[0, 1], [1, 1], [2, 2], [1, 2], [3, 2], [1, 3], [4, 1], [0, 2]];   // [rad, høyde] i rekkefølge

/* ---------- 1. Simulering ---------- */
function simuler() {
  const rnd = lagTilfeldig(11), faste = [], flytt = [];
  const farge = () => KONT_FARGER[Math.floor(rnd() * KONT_FARGER.length)];
  const lossFelt = [59, 46];
  for (const lag of [0, 1]) {
    const f = lag ? -1 : 1;
    // Skipet: 5 felt på hver side av brua, 8 rader, inntil 4 høyder
    for (const x of FELT) for (let r = 0; r < 8; r++) {
      const topp = lossFelt.includes(x) ? 3 : 2 + Math.floor(rnd() * 2.4);
      for (let h = 0; h < topp; h++) faste.push({ p: [f * x, SKIP_Y + h * KONT.h, -27.3 + r * 2.52], farge: farge(), skip: true });
    }
    // Lagerblokka
    for (const x of FELT) RADER.forEach((z, r) => {
      const n = [33, 59].includes(x) ? START_HOYDE[r] : 1 + Math.floor(rnd() * 3.6);
      for (let h = 0; h < Math.min(n, 4); h++) faste.push({ p: [f * x, h * KONT.h, z], farge: farge(), lager: true });
    });
    // Blokkene bak
    for (const z0 of [70, 92]) for (const x of FELT) for (let r = 0; r < 5; r++) { const n = Math.floor(rnd() * 4.3); for (let h = 0; h < n; h++) faste.push({ p: [f * x, h * KONT.h, z0 + r * 2.8], farge: farge(), lager: true }); }
    // Konteinerne som skal losses: øverste lag i to felt
    const brukt = [0, 0];
    lossFelt.forEach((x, b) => { for (let r = 0; r < 8; r++) {
      const i = b * 8 + r, kat = lag * 2 + (i % 2 ? 0 : 1), pl = PLASSER[brukt[i % 2]++];
      flytt.push({ lag, i, kat, farge: farge(), fra: [f * x, SKIP_Y + 3 * KONT.h, -27.3 + (7 - r) * 2.52], til: [f * KATEGORI[kat].felt, pl[1] * KONT.h, RADER[pl[0]]], ev: [], m: {} });
    } });
  }
  flytt.forEach(c => c.ev.push({ t: 0, h: 'fast', p: c.fra }));

  const veg = [1, -1].map(f => new Veg([[5 * f, KAI_Z], [86 * f, KAI_Z], [86 * f, LAGER_Z], [5 * f, LAGER_Z]], 8, true));
  const bilveg = new Veg([[190, 62], [150, 62], [120, LAGER_Z], [0, LAGER_Z], [0, 160]], 12);
  const sKai = x => veg[0].ved(x, KAI_Z), sLager = x => veg[0].ved(x, LAGER_Z), L = veg[0].l;
  const neste = (s, base) => { let v = base; while (v < s - 0.5) v += L; return v; };

  const linjer = [0, 1].map(lag => {
    const jobber = flytt.filter(c => c.lag === lag);
    const tr = [44, 20, -6].map((s, i) => ({ i, s, v: 0, maal: s, jobb: null, fase: 'ledig' }));
    return { lag, jobber, nesteJobb: 0, tr, klar: [], kai: { x: 59, z: -8, y: OPPE_KAI, q: [] }, port: { x: 33, z: LAGER_Z, y: OPPE_LAGER, q: [] }, ferdig: 0 };
  });
  const bil = { s: 0, v: 0, maal: 0, fase: 'venter' }, sHent = bilveg.ved(33, LAGER_Z), historie = flytt.find(c => c.lag === 0 && c.i === 3);
  const opptak = [], DT = 0.05, tid = {}; let t = 0, slutt = Infinity;
  const mot = (c, k, maal, v) => { const d = maal - c[k], s = v * DT; if (Math.abs(d) <= s) { c[k] = maal; return true; } c[k] += Math.sign(d) * s; return false; };
  const kjor = (o, foran, a = 7, vm = 13) => { const d = Math.max(0, Math.min(o.maal, foran - 19.5) - o.s); o.v = Math.min(vm, o.v + a * DT, Math.sqrt(2 * a * d)); o.s += Math.min(o.v * DT, d); };
  const kran = (c, vH, vL) => {
    const o = c.q[0]; if (!o) return; let ok;
    if ('y' in o) ok = mot(c, 'y', o.y, vH);
    else if ('x' in o) { const a = mot(c, 'x', o.x, 7), b = mot(c, 'z', o.z, vL); ok = a && b; }
    else if ('vent' in o) ok = (o.vent -= DT) <= 0; else ok = o.kall() !== false;
    if (ok) c.q.shift();
  };
  const hent = (c, x, z, y, topp, naar) => c.q.push({ y: topp }, { x, z }, { y }, { vent: 0.7 }, { kall: naar }, { y: topp });
  const sett = (c, x, z, y, topp, naar) => c.q.push({ x, z }, { y }, { vent: 0.7 }, { kall: naar }, { y: topp });

  for (let n = 0; t < 900 && t < slutt; n++, t = n * DT) {
    for (const l of linjer) {
      const { kai, port, tr, lag } = l;
      // Kaikranen tar neste konteiner fra skipet
      if (!kai.q.length && l.nesteLoft !== l.jobber.length) {
        const c = l.jobber[l.nesteLoft = l.nesteLoft ?? 0]; l.nesteLoft++;
        const x = Math.abs(c.fra[0]);
        hent(kai, x, c.fra[2], c.fra[1], OPPE_KAI, () => { c.ev.push({ t, h: 'kai', lag }); c.m.loft = t; });
        kai.q.push({ x, z: KAI_Z }, { kall: () => { const v = tr.find(v => v.jobb === c); return !!v && v.fase === 'kai' && v.s >= v.maal - 0.05; } });
        sett(kai, x, KAI_Z, LASTEPLAN, OPPE_KAI, () => { const v = tr.find(v => v.jobb === c); c.ev.push({ t, h: 'traktor', lag, i: v.i }); c.m.bil = t; v.fase = 'lager'; v.maal = neste(v.s, sLager(Math.abs(c.til[0]))); });
      }
      kran(kai, 11, 13);
      // Terminaltraktorene kjører i ring
      for (const v of tr) {
        if (v.fase === 'ledig' && l.nesteJobb < l.jobber.length && !tr.some(u => u.fase === 'ledig' && u.s > v.s)) { v.jobb = l.jobber[l.nesteJobb++]; v.fase = 'kai'; v.maal = neste(v.s, sKai(Math.abs(v.jobb.fra[0]))); }
        else if (v.fase === 'ledig' && l.nesteJobb >= l.jobber.length && !v.park) { v.park = true; v.maal = neste(v.s, sKai([60, 38, 17][l.parkert = (l.parkert ?? -1) + 1])); }
        const foran = Math.min(...tr.filter(u => u !== v).map(u => { let s = u.s; while (s <= v.s) s += L; while (s - L > v.s) s -= L; return s; }));
        kjor(v, foran);
        if (v.fase === 'lager' && v.s >= v.maal - 0.05) { v.fase = 'venterPort'; l.klar.push(v); }
      }
      // Portalkranen setter konteineren på plassen sin
      if (!port.q.length && l.klar.length) {
        const v = l.klar.shift(), c = v.jobb, x = Math.abs(c.til[0]);
        hent(port, x, LAGER_Z, LASTEPLAN, OPPE_LAGER, () => { c.ev.push({ t, h: 'port', lag }); c.m.port = t; v.fase = 'ledig'; v.jobb = null; });
        sett(port, x, c.til[2], c.til[1], OPPE_LAGER, () => { c.ev.push({ t, h: 'fast', p: c.til }); c.m.stabel = t; l.ferdig++; });
      }
      kran(port, 8, 9);
    }
    // Del 2: bilen kommer for å hente historiekonteineren, men to står oppå
    const A = linjer[0];
    if (!tid.hent && linjer.every(l => l.ferdig === 16 && !l.port.q.length)) {
      tid.hent = t; bil.fase = 'inn'; bil.maal = sHent;
      const oppaa = flytt.filter(c => c.til[0] === historie.til[0] && c.til[2] === historie.til[2] && c.til[1] > historie.til[1]).sort((a, b) => b.til[1] - a.til[1]);
      tid.oppaa = oppaa;
      oppaa.forEach((c, j) => {
        const ny = [33, (2 + j) * KONT.h, RADER[4]];
        hent(A.port, 33, c.til[2], c.til[1], OPPE_LAGER, () => { c.ev.push({ t, h: 'port', lag: 0 }); });
        sett(A.port, 33, ny[2], ny[1], OPPE_LAGER, () => { c.ev.push({ t, h: 'fast', p: ny }); });
      });
      hent(A.port, 33, historie.til[2], historie.til[1], OPPE_LAGER, () => { historie.ev.push({ t, h: 'port', lag: 0 }); tid.ut = t; });
      A.port.q.push({ kall: () => bil.s >= sHent - 0.05 });
      sett(A.port, 33, LAGER_Z, LASTEPLAN, OPPE_LAGER, () => { historie.ev.push({ t, h: 'bil' }); tid.kjor = t; bil.maal = bilveg.l - 8; slutt = t + 13; });
    }
    if (bil.fase === 'inn') kjor(bil, Infinity, 5, 15);
    if (n % 2 === 0) opptak.push(linjer.flatMap(l => [l.kai.x, l.kai.z, l.kai.y, l.port.x, l.port.z, l.port.y, ...l.tr.map(v => v.s)]).concat(bil.s));
  }
  return { faste, flytt, opptak, veg, bilveg, historie, tid, slutt: t };
}

/* ---------- 2. Scenen ---------- */
start(vert => {
  const sim = simuler(), { faste, flytt, historie, tid } = sim;
  const S = new Scene3D(vert, { kamera: [96, 66, -104], mal: [6, 0, 18], skygge: 125, taake: [230, 620] });
  const sc = S.scene, rnd = lagTilfeldig(5);

  // Grunn og sjø
  const m = {
    asfalt: S.mat(0x8f958f, { spok: 0.16 }), felt: S.mat(0x7c837f, { spok: 0.16 }), kai: S.mat(0xb9b4a6, { spok: 0.5 }), hvit: S.mat(0xf2f0e6, { spok: 0.35 }), gress: S.mat(0x7f9266, { spok: 0.07 }),
    kran: S.mat(0x1f6a86), kranL: S.mat(0xe9ecea), port: S.mat(0xe9ecea), portF: S.mat(0xc4553a), skrog: S.mat(0x25333d, { spok: 0.3 }), bunn: S.mat(0x9a3d30, { spok: 0.3 }), dekk: S.mat(0x7d5a4c, { spok: 0.2 }), bru: S.mat(0xf3f2ec, { spok: 0.12 }), skorstein: S.mat(0xd08b2e, { spok: 0.12 }), stal: S.mat(0x59636a), bygg: S.mat(0xd9d3c3, { spok: 0.15 }), tak: S.mat(0x6d5548, { spok: 0.15 }), fjell: S.mat(0x7f948f, { flatShading: true, spok: 0.12 }),
  };
  const bt = bolger(); bt.repeat.set(26, 20);
  const sjo = S.mat(0x3f7f8c, { map: bt, roughness: 0.35, spok: 0.2 }); S.flate(1400, 900, sjo, 0, -450 + 0.5, -2.6);
  S.flate(620, 240, m.asfalt, 0, 120, 0); S.boks(sc, 620, 6, 2, m.kai, 0, -2.98, 0.4);
  S.flate(1400, 500, m.gress, 0, 385, -0.1); S.flate(400, 900, m.gress, 505, 250, -0.12); S.flate(400, 900, m.gress, -505, 250, -0.12);
  for (const f of [1, -1]) {
    for (const [z, d] of [[48.8, 15.5], [75.6, 15.5], [97.6, 15.5]]) S.flate(68, d, m.felt, f * 46, z, 0.03);
    for (const z of [KAI_Z - 2.2, KAI_Z + 2.2, LAGER_Z - 2.2, LAGER_Z + 2.2]) S.flate(82, 0.22, m.hvit, f * 46, z, 0.04);
  }
  for (const z of [2.6, 17]) S.flate(190, 0.35, m.stal, 0, z, 0.05);
  for (let x = -90; x <= 90; x += 15) S.hjul(sc, 0.5, 1.1, x, 0.5, 1, m.stal).rotation.x = Math.PI / 2;
  // Øyer i horisonten
  for (const [x, z, r, h] of [[-190, -300, 95, 32], [-60, -370, 120, 46], [120, -350, 100, 30], [250, -290, 80, 38]]) { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 9, 6), m.fjell); o.scale.set(r, h, r * 0.5); o.position.set(x, -6, z); sc.add(o); }
  // Jernbane, bygg og trær
  for (const z of [119, 120.5, 125, 126.5]) S.flate(360, 0.2, m.stal, 0, z, 0.06);
  for (let i = 0; i < 9; i++) { S.boks(sc, 14, 0.4, 2.4, m.stal, -92 + i * 16, 1.05, 119.7); [-5, 5].forEach(d => S.hjul(sc, 0.45, 2, -92 + i * 16 + d, 0.45, 119.7, m.stal)); faste.push({ p: [-92 + i * 16, 1.3, 119.7], farge: KONT_FARGER[i % 9] }); }
  S.boks(sc, 11, 4, 2.9, m.portF, -110, 2.3, 119.7);
  for (const [x, z, w, d, h] of [[-60, 150, 90, 26, 11], [70, 152, 70, 30, 9], [150, 95, 34, 40, 8]]) { S.boks(sc, w, h, d, m.bygg, x, h / 2, z); S.boks(sc, w + 1, 0.8, d + 1, m.tak, x, h + 0.4, z); }
  const pk = []; for (let i = 0; i < 260; i++) pk.push([(rnd() - 0.5) * 560, 180 + rnd() * 120]); for (let i = 0; i < 40; i++) { pk.push([168 + rnd() * 100, 20 + rnd() * 120]); pk.push([-130 - rnd() * 140, 20 + rnd() * 130]); } traer(S, pk, rnd);
  // Lysmaster
  for (const x of [-92, 0, 92]) for (const z of [27, 84]) { S.boks(sc, 0.5, 24, 0.5, m.stal, x + 3.4, 12, z); S.boks(sc, 3.4, 0.5, 0.9, m.kranL, x + 3.4, 24, z); }

  // Skipet
  const form = new THREE.Shape(); form.moveTo(-88, -13); form.lineTo(74, -13); form.quadraticCurveTo(92, -11, 101, 0); form.quadraticCurveTo(92, 11, 74, 13); form.lineTo(-88, 13); form.quadraticCurveTo(-91, 0, -88, -13);
  const skrog = (h, y, mt) => { const s = new THREE.Mesh(new THREE.ExtrudeGeometry(form, { depth: h, bevelEnabled: false, curveSegments: 10 }), mt); s.rotation.x = -Math.PI / 2; s.position.set(0, y, -18.4); s.castShadow = s.receiveShadow = true; sc.add(s); };
  skrog(1.6, -3.4, m.bunn); skrog(4.6, -1.8, m.skrog); skrog(0.25, 2.8, m.dekk);
  S.boks(sc, 7, 19, 21, m.bru, 0, 12.5, -18.4); S.boks(sc, 5, 2.4, 27, m.bru, 1, 23, -18.4); S.boks(sc, 0.1, 1.2, 26, S.mat(0x24394a, { spok: 0.12 }), 3.55, 23.2, -18.4); S.boks(sc, 3.4, 6, 5, m.skorstein, -1.4, 25, -18.4); S.boks(sc, 0.4, 7, 0.4, m.bru, 1.8, 27, -18.4);

  const glass = S.mat(0x30475a, { spok: 0.1, roughness: 0.25 });
  for (let y = 6; y < 21; y += 2.6) for (let z = -8.4; z <= 8.5; z += 2.4) for (const x of [-3.52, 3.52]) S.boks(sc, 0.08, 0.95, 1.2, glass, x, y, -18.4 + z);
  for (let z = -11; z <= 11; z += 22) S.boks(sc, 1.6, 1.8, 5, S.mat(0xe0752f, { spok: 0.12 }), -1, 8, -18.4 + z * 1.06);

  // Kaikranene
  const kaikran = [1, -1].map(f => {
    const g = new THREE.Group(), v = new THREE.Group(), b = m.kran; sc.add(g);
    for (const x of [-8.5, 8.5]) {
      S.boks(g, 1.3, 27, 1.3, b, x, 14.5, 2.6); S.boks(g, 1.3, 27, 1.3, b, x, 14.5, 17); S.boks(g, 1.1, 1.3, 15, b, x, 12.6, 9.8); S.boks(g, 1.1, 1.4, 16, b, x, 28, 9.8);
      S.bjelke(g, [x, 27.5, 2.6], [x * 0.35, 47, 4], 0.8, b); S.bjelke(g, [x, 27.5, 17], [x * 0.35, 47, 4], 0.7, b);
      S.boks(g, 5, 0.9, 1.5, m.stal, x, 0.7, 2.6); S.boks(g, 5, 0.9, 1.5, m.stal, x, 0.7, 17);
    }
    S.boks(g, 17, 1.2, 1.1, b, 0, 27.6, 2.6); S.boks(g, 17, 1.2, 1.1, b, 0, 27.6, 17); S.boks(g, 7, 0.9, 0.9, b, 0, 47, 4);
    for (const x of [-2.2, 2.2]) { S.boks(g, 0.8, 1.7, 66, b, x, 30.2, -4); S.bjelke(g, [x, 47, 4], [x, 31, -34], 0.35, b); S.bjelke(g, [x, 47, 4], [x, 31, -15], 0.35, b); S.bjelke(g, [x, 47, 4], [x, 31, 27], 0.35, b); }
    S.boks(g, 5.4, 3.6, 8, m.kranL, 0, 33, 21);
    S.boks(v, 5, 0.8, 3.2, m.kranL, 0, 29.2, 0); S.boks(v, 2, 2.2, 2, m.kranL, 4.2, 27.6, 0); g.add(v);
    return { f, g, v, aak: lagAak(29) };
  });
  // Portalkranene over lagerblokkene
  const portalkran = [1, -1].map(f => {
    const g = new THREE.Group(), v = new THREE.Group(); sc.add(g);
    for (const x of [-7.6, 7.6]) { for (const z of [34.2, 57.4]) { S.boks(g, 1, 17, 0.9, m.port, x, 9.4, z); [-1, 1].forEach(d => S.hjul(g, 0.8, 0.7, x + d, 0.8, z, m.stal)); } S.boks(g, 1.2, 1.5, 25, m.port, x, 18.2, 45.8); }
    for (const z of [34.2, 57.4]) { S.boks(g, 16, 0.9, 0.9, m.port, 0, 2, z); S.boks(g, 16, 0.8, 0.8, m.port, 0, 17.8, z); }
    S.boks(v, 16.4, 0.9, 2.6, m.portF, 0, 19.3, 0); S.boks(v, 2, 2, 2, m.portF, 5, 17.3, 0); g.add(v);
    return { f, g, v, aak: lagAak(19) };
  });
  function lagAak(topp) {
    const g = new THREE.Group(), gul = S.mat(0xe0a92e, { spok: 0.25 }); sc.add(g);
    S.boks(g, 12.1, 0.35, 0.5, gul, 0, 0.3, 0.8); S.boks(g, 12.1, 0.35, 0.5, gul, 0, 0.3, -0.8); [-5.9, 0, 5.9].forEach(x => S.boks(g, 0.5, 0.4, 2.4, gul, x, 0.3, 0));
    const vaier = [[-2, 1], [2, 1], [-2, -1], [2, -1]].map(([x, z]) => S.boks(g, 0.09, 1, 0.09, m.stal, x, 1, z));
    return { g, sett(x, y, z) { g.position.set(x, y + KONT.h, z); const l = Math.max(0.2, topp - y - KONT.h); vaier.forEach(v => { v.scale.y = l; v.position.y = 0.4 + l / 2; }); } };
  }
  // Traktorer og bil
  const traktor = [0, 1].map(l => [0, 1, 2].map(() => { const v = trekkvogn(S, 0xd9dedb), h = konteinerhenger(S); sc.add(v, h); return { v, h }; }));
  const bil = { v: trekkvogn(S, 0xc4553a), h: konteinerhenger(S) }; sc.add(bil.v, bil.h);
  const settVogn = (o, veg, s) => { veg.sett(o.h, s, 5); veg.sett(o.v, s + 7.8, 1.5); };

  // Konteinerne
  const D = new THREE.Object3D(), F = new THREE.Color();
  const lagInst = (n, mat) => { const i = new THREE.InstancedMesh(KONT_GEO, mat, n); i.castShadow = i.receiveShadow = true; i.frustumCulled = false; sc.add(i); return i; };
  const fMat = konteinerMat(S, { spok: 0.11 }), lMat = konteinerMat(S, { spok: 0.11 });
  const iF = lagInst(faste.length, fMat), iL = lagInst(flytt.length, lMat);
  const legg = (inst, i, p, ry = 0, skala = 1) => { D.position.set(p[0], p[1] + KONT.h / 2, p[2]); D.rotation.y = ry; D.scale.setScalar(skala); D.updateMatrix(); inst.setMatrixAt(i, D.matrix); };
  faste.forEach((c, i) => { legg(iF, i, c.p); iF.setColorAt(i, F.set(c.farge)); });
  const fargelegg = etterKat => { flytt.forEach((c, i) => iL.setColorAt(i, F.set(etterKat ? KATEGORI[c.kat].farge : c.farge))); iL.instanceColor.needsUpdate = true; };
  fargelegg(false);
  // Framhevede konteinere (synlige i røntgen)
  const lagFrem = (farge, lys) => { const o = new THREE.Mesh(KONT_GEO, konteinerMat({ mat: (c, v) => { const { spok, op, ...r } = v; return new THREE.MeshStandardMaterial({ color: farge, emissive: farge, emissiveIntensity: lys, ...r }); } })); o.add(new THREE.LineSegments(new THREE.EdgesGeometry(KONT_GEO), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 }))); o.visible = false; sc.add(o); return o; };
  const valgtM = lagFrem(0xf2a52b, 0.35), hinderM = [0, 1, 2, 3].map(() => lagFrem(0xf0614a, 0.35));
  const omriss = (c, op) => { const l = new THREE.LineSegments(new THREE.EdgesGeometry(KONT_GEO), new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: op })); l.visible = false; sc.add(l); return l; };
  const maalO = omriss(0xf2b84b, 0.95), tomme = flytt.map(c => { const o = omriss(KATEGORI[c.kat].farge, 0.8); o.position.set(c.til[0], c.til[1] + KONT.h / 2, c.til[2]); return o; });

  // Navnelapper
  const navn = [['Konteinerskip', -76, 14, -18], ['Kaikran', 59, 49, 4], ['Terminaltraktor', 0, 0, 0], ['Portalkran', 33, 22, 46], ['Lagerblokk', -72, 13, 49], ['Konteinertog', -40, 7, 120]].map(([n, ...p]) => S.lapp(sc, n, ...p));
  const lValgt = S.lapp(sc, '', 0, 0, 0, 'maal'), lMaal = S.lapp(sc, 'Skal hit', 0, 0, 0), lHinder = S.lapp(sc, '', 0, 0, 0, 'stopp');
  const forklar = document.getElementById('forklar'); forklar.replaceChildren(...KATEGORI.map(k => { const li = document.createElement('li'); li.style.setProperty('--c', '#' + new THREE.Color(k.farge).getHexString()); li.textContent = k.navn; return li; }));

  /* ---------- 3. Avspilling av opptaket ---------- */
  let naa = [], modus = 'havn', valgt = historie, posF = new Map();
  const hendelse = (c, t) => { let e = c.ev[0]; for (const x of c.ev) if (x.t <= t) e = x; return e; };
  function pose(c, t) {
    if (c.p) return { p: c.p, ry: 0 };
    const e = hendelse(c, t), f = e.lag ? -1 : 1, o = (e.lag ?? 0) * 9;
    if (e.h === 'fast') return { p: e.p, ry: 0 };
    if (e.h === 'kai') return { p: [f * naa[o], naa[o + 2], naa[o + 1]], ry: 0 };
    if (e.h === 'port') return { p: [f * naa[o + 3], naa[o + 5], naa[o + 4]], ry: 0 };
    const h = (e.h === 'bil' ? bil : traktor[e.lag][e.i]).h; return { p: [h.position.x, LASTEPLAN, h.position.z], ry: h.rotation.y };
  }
  function vis(t) {
    // Etter at konteineren er satt i stabelen, spoler vi raskt fram til bilen kommer
    if (modus === 'folg' && valgt === historie && t > historie.m.stabel + 7 && t < tid.hent - 0.5) { if (av.gaar) av.t = t = Math.min(tid.hent, t + 0.35 * av.fart); }
    const i = klem(t * 10, 0, sim.opptak.length - 1), a = sim.opptak[Math.floor(i)], b = sim.opptak[Math.ceil(i)], k = i % 1; naa = a.map((v, j) => bland(v, b[j], k));
    [0, 1].forEach(l => {
      const o = l * 9, kk = kaikran[l], p = portalkran[l];
      kk.g.position.x = kk.f * naa[o]; kk.v.position.z = naa[o + 1]; kk.aak.sett(kk.f * naa[o], naa[o + 2], naa[o + 1]);
      p.g.position.x = p.f * naa[o + 3]; p.v.position.z = naa[o + 4]; p.aak.sett(p.f * naa[o + 3], naa[o + 5], naa[o + 4]);
      traktor[l].forEach((v, j) => settVogn(v, sim.veg[l], naa[o + 6 + j]));
    });
    settVogn(bil, sim.bilveg, Math.max(8, naa[18])); bil.v.visible = bil.h.visible = t > (tid.hent ?? 0);
    bt.offset.set(t * 0.004, t * 0.002);
    const ser = modus === 'folg' || (modus === 'stabel' && valgt), pv = valgt && pose(valgt, t);
    // Hvem står oppå den valgte?
    let hinder = [];
    if (modus === 'stabel' && valgt) hinder = [...faste, ...flytt].filter(c => { const q = pose(c, t).p; return c !== valgt && Math.abs(q[0] - pv.p[0]) < 1 && Math.abs(q[2] - pv.p[2]) < 0.6 && q[1] > pv.p[1] + 0.5; });
    if (modus === 'folg' && valgt === historie && t >= tid.hent) hinder = tid.oppaa.filter(c => { const e = hendelse(c, t); return e.p?.[2] !== RADER[4]; });
    posF.forEach((_, c) => { if (c !== valgt && !hinder.includes(c)) { legg(iF, faste.indexOf(c), c.p); posF.delete(c); iF.instanceMatrix.needsUpdate = true; } });
    if (ser) [valgt, ...hinder].forEach(c => { if (c.p && !posF.has(c)) { legg(iF, faste.indexOf(c), c.p, 0, 0); posF.set(c, 1); iF.instanceMatrix.needsUpdate = true; } });
    flytt.forEach((c, j) => { const q = pose(c, t); legg(iL, j, q.p, q.ry, ser && (c === valgt || hinder.includes(c)) ? 0 : 1); }); iL.instanceMatrix.needsUpdate = true;
    const frem = (o, q) => { o.visible = true; o.position.set(q.p[0], q.p[1] + KONT.h / 2, q.p[2]); o.rotation.y = q.ry; };
    valgtM.visible = false; if (ser) { frem(valgtM, pv); lValgt.position.set(pv.p[0], pv.p[1] + KONT.h + 1.1 + (hinder.some(c => Math.abs(pose(c, t).p[2] - pv.p[2]) < 1 && Math.abs(pose(c, t).p[0] - pv.p[0]) < 1) ? -3.6 : 0), pv.p[2]); }
    hinderM.forEach((o, j) => { o.visible = false; if (hinder[j]) frem(o, pose(hinder[j], t)); });
    lValgt.visible = modus === 'folg'; lHinder.visible = hinder.length > 0; if (hinder.length) { const h = pose(hinder.reduce((x, y) => pose(x, t).p[1] > pose(y, t).p[1] ? x : y), t).p; lHinder.position.set(h[0], h[1] + KONT.h + 1.4, h[2]); lHinder.element.textContent = 'Må flyttes først'; }
    const paaVei = modus === 'folg' && valgt.til && t < valgt.m.stabel; maalO.visible = lMaal.visible = paaVei; if (paaVei) { maalO.position.set(valgt.til[0], valgt.til[1] + KONT.h / 2, valgt.til[2]); lMaal.position.set(valgt.til[0], valgt.til[1] + 4, valgt.til[2]); }
    tomme.forEach((o, j) => { o.visible = modus === 'skip' && t < flytt[j].m.stabel; });
    const tr = traktor[1][0].h.position; navn[2].position.set(tr.x, 6, tr.z); navn[1].position.x = kaikran[0].g.position.x; navn[3].position.x = portalkran[0].g.position.x; navn.forEach(l => { l.visible = modus === 'havn'; });
    if (modus === 'havn' || modus === 'skip') {
      const n = flytt.filter(c => t >= c.m.stabel).length;
      if (modus === 'havn') av.si(t < tid.hent ? `${n} av 32 konteinere er på plass på land` : 'Skipet er losset. Nå kommer bilene og henter', 'To kaikraner løfter konteinerne i land. Terminaltraktorer kjører dem til lagerblokka, og portalkraner stabler dem.');
      else av.si(`${32 - n} av 32 konteinere er ikke på plass ennå`, 'Fargen viser hvor konteineren skal videre. Omrissene er ledige plasser som venter. Slik slipper havna å flytte konteinerne mer enn nødvendig.');
    }
    if (modus === 'stabel') {
      if (!valgt) av.si('Klikk på en konteiner', 'Se hvor mange løft som skal til for å få tak i akkurat den.');
      else if (hinder.length) av.si(`${hinder.length + 1} løft for å hente én konteiner`, `${hinder.length === 1 ? 'Én konteiner står' : hinder.length + ' konteinere står'} oppå og må flyttes først. Det tar tid og koster penger, men gir ingen ny verdi. Klikk på en annen og sammenlign.`);
      else av.si('Ett løft er nok', 'Ingen står oppå. Konteinere som skal hentes snart, bør stå øverst. Klikk på en annen og sammenlign.');
    }
  }
  const av = new Avspiller(S, { vis, fart: 1 });
  const midt = () => { const q = pose(valgt, av.t).p; return new THREE.Vector3(q[0], q[1] + 1, q[2]); };
  function stegFor(c) {
    const kat = KATEGORI[c.kat].navn.toLowerCase(), s = [
      { t: Math.max(0, c.m.loft - 4), tittel: 'Om bord på skipet', om: 'Lasteplanen viser nøyaktig hvor konteineren står. De øverste må losses først.' },
      { t: c.m.loft, tittel: 'Kaikranen løfter', om: 'Løfteåket låser seg i de fire øvre hjørnekassene. Kranføreren sitter høyt oppe og ser rett ned.' },
      { t: c.m.bil, tittel: 'Terminaltraktoren kjører', om: 'Traktoren går i ring mellom kaia og lageret. Er den for sen, må hele kranen vente.' },
      { t: c.m.port, tittel: 'Portalkranen tar over', om: 'Havnas datasystem har allerede valgt plassen. Omrisset viser hvor konteineren skal.' },
      { t: c.m.stabel, tittel: 'På plass i lagerblokka', om: `Konteineren har fått en adresse: blokk, felt, rad og høyde. Den skal ${c.kat === 3 ? 'stå på strøm til den hentes' : kat}.` },
    ];
    if (c === historie) s.push(
      { t: tid.hent, tittel: 'Bilen kommer. To står i veien', om: 'Mens konteineren sto på lager, ble to andre satt oppå. De må flyttes først. Dette kalles omstabling.' },
      { t: tid.ut, tittel: 'Endelig på bilen', om: 'Tre løft måtte til, men bare ett av dem flyttet konteineren videre til kunden.' },
      { t: tid.kjor, tittel: 'Ut til kunden', om: 'Sjåføren kontrollerer konteinernummer, plombe og konteinerlåser før bilen kjører ut porten.' });
    return s;
  }
  function velgModus(ny) {
    modus = ny; S.folg(null); S.flytur = null; fargelegg(ny === 'skip'); S.settSpok(lMat, ny === 'skip' ? 1 : 0.11); forklar.hidden = ny !== 'skip';
    const stor = vert.clientWidth < 700 ? 1.35 : 1;
    if (ny === 'havn') { S.rontgen(false); av.sett(0, sim.slutt); S.fly([96 * stor, 66 * stor, -104 * stor], [6, 0, 18]); }
    if (ny === 'folg') { if (!valgt?.ev) valgt = historie; S.rontgen(true); const s = stegFor(valgt); av.sett(s[0].t, valgt === historie ? sim.slutt : valgt.m.stabel + 7, s); lValgt.element.textContent = valgt === historie ? 'Følg meg' : KATEGORI[valgt.kat].navn; vis(av.t); S.folg(midt, [30, 23, -38]); }
    if (ny === 'skip') { S.rontgen(true); av.sett(0, tid.hent); S.fly([70 * stor, 88 * stor, -92 * stor], [0, 0, 16]); }
    if (ny === 'stabel') { av.sett(0, tid.hent, [], tid.hent - 0.2); av.spill(false); valgt = faste.find(c => c.lager && c.p[2] < 60 && c.p[0] === 46 && c.p[1] === 0 && faste.filter(d => d.p[0] === 46 && d.p[2] === c.p[2]).length > 2) ?? null; S.rontgen(!!valgt); S.fly([84 * stor, 34 * stor, 6], [46, 3, 50]); }
    if (ny !== 'stabel') av.spill(true);
  }
  const sett = faner(m => { if (m === 'folg') valgt = historie; velgModus(m); });
  S.vedKlikk(r => {
    const tr = r.intersectObjects([iF, iL, valgtM], false)[0]; if (!tr) return;
    const c = tr.object === iF ? faste[tr.instanceId] : tr.object === iL ? flytt[tr.instanceId] : valgt;
    if (modus === 'stabel') { valgt = c; S.rontgen(true); }
    else if (c.ev && c !== valgt || c.ev && modus !== 'folg') { sett('folg'); valgt = c; velgModus('folg'); }
    else if (!c.ev) { sett('stabel'); valgt = c; const q = c.p; S.fly([q[0] + 34, q[1] + 26, q[2] + (q[2] < 0 ? -36 : 36) * (q[2] < 60 && q[2] > 0 ? -1 : 1)], q); }
  });
  sett('havn'); S.flytur = null; S.camera.position.set(96, 66, -104); if (vert.clientWidth < 700) S.camera.position.multiplyScalar(1.35);
  window.tll3d = { S, av, sim, velgModus: sett, velg: c => { valgt = c; } };   // brukes av skjermbildetesten
});
