/* 3D: Last i riktig rekkefølge (LIFO). Egenprodusert for TLLfluenseren. */
import { THREE, Scene3D, Avspiller, trekkvogn, traer, skilt, saltak, lagTilfeldig, faner, start, klem, bland, myk } from '../felles/grunn.js';
import { lagreResultat, lagreTekst } from '../felles/til-fremdrift.js';

const STOPP_FARGE = [0xf2b84b, 0x5fb0e6, 0x6fcf97], HEX = ['#f2b84b', '#5fb0e6', '#6fcf97'], ANTALL = [3, 3, 2], N = 8;
const RIKTIG = [3, 3, 2, 2, 2, 1, 1, 1], FEIL = [1, 1, 1, 2, 2, 2, 3, 3];
const X0 = 0, STOPPX = [48, 96, 144], GULV = 1.25, RADL = 1.75;       // bilens bakdør står på X0 / STOPPX
const plass = j => [6.15 - Math.floor(j / 2) * RADL, GULV, j % 2 ? 0.62 : -0.62];   // lokalt fra bakdøra, innerst først
const venteplass = i => [-3.4 - (i % 4) * 1.9, 0, -3.6 - Math.floor(i / 4) * 1.6];
const levert = (stopp, i) => [STOPPX[stopp - 1] - 3 - i * 1.9, 0, -5.4];

/* Regner ut hele turen: hvor er hver pall til enhver tid, og hvor mange ekstra løft ble det? */
function planlegg(rekke, medLasting) {
  const pall = rekke.map((s, i) => ({ s, i, n: rekke.slice(0, i).filter(v => v === s).length, k: [] }));
  const bil = [[0, X0]], steg = []; let t = 0, ekstra = 0; const teller = [[0, 0]];
  const B = p => ({ h: 'bil', p }), V = p => ({ h: 'fast', p });
  const flytt = (p, veg, d = 1.1) => { p.k.push({ t, ...p.naa }); veg.forEach((q, i) => p.k.push({ t: t + d * (i + 1) / veg.length, ...q })); p.naa = veg.at(-1); t += d; };
  pall.forEach((p, j) => { p.naa = medLasting ? V(venteplass(j)) : B(plass(j)); p.k.push({ t: 0, ...p.naa }); });
  if (medLasting) { steg.push({ t: 0, tittel: 'Lasting på terminalen' }); t = 1; pall.forEach((p, j) => { const q = plass(j); flytt(p, [V([X0 - 1.6, GULV, q[2]]), B(q)], 1.2); }); t += 0.6; }
  const inne = [[], []]; pall.forEach((p, j) => inne[j % 2].push(p));        // rekker, innerst først
  for (let n = 1; n <= 3; n++) {
    bil.push([t, bil.at(-1)[1]]); t += 4.5; bil.push([t, STOPPX[n - 1]]);
    const x = STOPPX[n - 1], foer = ekstra; steg.push({ t: t - 0.4, n, foer }); t += 0.5; let ledig = 0;
    for (const kol of [0, 1]) {
      const r = inne[kol], z = kol ? 0.62 : -0.62, dyp = r.findIndex(p => p.s === n); if (dyp < 0) continue;
      const ut = r.splice(dyp).reverse(), tilbake = [];
      for (const p of ut) {
        const dor = V([x - 1.4, GULV, z]);
        if (p.s === n) flytt(p, [dor, V(levert(n, p.n))]);
        else { flytt(p, [dor, V([x - 3 - ledig++ * 1.9, 0, 2.7])]); tilbake.push(p); ekstra++; teller.push([t, ekstra]); }
      }
      for (const p of tilbake.reverse()) { const q = plass(0); q[0] -= r.length * RADL; q[2] = z; r.push(p); flytt(p, [V([x - 1.4, GULV, z]), B(q)]); ekstra++; teller.push([t, ekstra]); ledig--; }
    }
    steg.at(-1).etter = ekstra; t += 0.7;
  }
  return { pall, bil, steg, teller, ekstra, slutt: t + 1.5 };
}
const vedTid = (k, t) => { let i = 0; while (i < k.length - 1 && k[i + 1][0] <= t) i++; return i; };

start(vert => {
  const S = new Scene3D(vert, { kamera: [-17, 11, 19], mal: [1, 2, 0], skygge: 40, sol: [-22, 48, 30], taake: [80, 260], minAvstand: 8, maksAvstand: 120 }), sc = S.scene, rnd = lagTilfeldig(3);
  const m = { gress: S.mat(0x93a86f), veg: S.mat(0x666e72), hvit: S.mat(0xf1efe6), fortau: S.mat(0xbdb9ad), vegg: S.mat(0xeae6da), tak: S.mat(0x5a5552), glass: S.mat(0x7fb0c4, { roughness: 0.15 }), port: S.mat(0x3a4a55), gul: S.mat(0xe2aa3d), tre: S.mat(0xb98a52), sort: S.mat(0x2a3238) };
  S.flate(500, 300, m.gress, 80, 0, -0.03); S.flate(420, 9, m.veg, 80, 1.6, 0.01); S.flate(420, 3.6, m.fortau, 80, -4.8, 0.05); S.flate(420, 2, m.fortau, 80, 7.2, 0.05);
  for (let x = -120; x < 280; x += 6) S.flate(2.6, 0.16, m.hvit, x, 3, 0.03);
  // Terminalen
  S.flate(30, 9, m.fortau, -4, 9.5, 0.04); S.boks(sc, 26, 7, 12, m.vegg, -4, 3.5, -14); S.boks(sc, 26.4, 0.6, 12.4, m.tak, -4, 7.2, -14); for (let i = 0; i < 5; i++) S.boks(sc, 3, 3.4, 0.2, m.port, -14 + i * 5, 1.9, -7.95); skilt(S, sc, 'TERMINAL', 9, 1.4, -4, 5.4, -7.9, '#17232e', '#f2b84b');
  // Butikkene
  STOPPX.forEach((x, i) => { const f = S.mat(STOPP_FARGE[i]); S.boks(sc, 17, 5.4, 9, m.vegg, x - 3, 2.7, -12); S.boks(sc, 17.4, 0.5, 9.4, m.tak, x - 3, 5.6, -12); S.boks(sc, 11, 2.7, 0.15, m.glass, x - 1.5, 1.7, -7.5); S.boks(sc, 12, 0.3, 2, f, x - 1.5, 3.5, -6.7); skilt(S, sc, `BUTIKK ${i + 1}`, 7, 1.2, x - 1.5, 4.6, -7.4, HEX[i], '#111820'); });
  for (let x = -90; x < 230; x += 15) { if ([-4, ...STOPPX].some(q => Math.abs(x - q) < 19)) continue; S.boks(sc, 8, 5, 7, [m.vegg, m.gul, m.glass][Math.floor(rnd() * 2)], x, 2.5, -14); saltak(S, sc, 8.8, 2.8, 8, m.tak, x, 5, -14); }
  const pk = []; for (let i = 0; i < 260; i++) pk.push([-110 + rnd() * 370, rnd() < 0.75 ? -24 - rnd() * 60 : 34 + rnd() * 40]); for (let x = 22; x < 220; x += 24) if (!STOPPX.some(q => Math.abs(q - 3 - x) < 13)) pk.push([x, -8.2]); traer(S, pk, rnd);

  // Bilen med gjennomsiktig skap. Origo ligger ved bakdøra.
  const bil = new THREE.Group(); sc.add(bil); const v = trekkvogn(S, 0xe9eceb); v.position.x = 7.35; bil.add(v);
  S.boks(bil, 7.4, 0.22, 2.55, S.mat(0x39444b), 3.7, GULV - 0.12, 0); [1.3, 2.6].forEach(x => [-1, 1].forEach(z => S.hjul(bil, 0.5, 0.34, x, 0.5, z, m.sort)));
  const skap = new THREE.Mesh(new THREE.BoxGeometry(7.4, 2.7, 2.55), S.mat(0xdfeaf0, { op: 0.17, side: THREE.DoubleSide, depthWrite: false })); skap.position.set(3.7, GULV + 1.35, 0); skap.renderOrder = 2; bil.add(skap);
  const kant = new THREE.LineSegments(new THREE.EdgesGeometry(skap.geometry), new THREE.LineBasicMaterial({ color: 0xffffff })); kant.position.copy(skap.position); bil.add(kant);
  const dorer = [-1, 1].map(z => { const h = new THREE.Group(); h.position.set(0, GULV + 1.35, z * 1.27); S.boks(h, 1.25, 2.6, 0.07, m.hvit, -0.62, 0, 0); bil.add(h); return { h, z }; });
  const lEkstra = S.lapp(bil, '', 3.7, 5, 0, 'stopp');

  // Pallene
  const fm = STOPP_FARGE.map(f => S.mat(f)), nr = HEX.map((h, i) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#111820'; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.fill(); g.fillStyle = h; g.font = '800 78px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i + 1, 64, 69); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshBasicMaterial({ map: t, transparent: true }); });
  const lagPall = s => { const g = new THREE.Group(); S.boks(g, 1.55, 0.05, 1.12, m.tre, 0, 0.15, 0); [-0.65, 0, 0.65].forEach(x => S.boks(g, 0.14, 0.12, 1.1, m.tre, x, 0.06, 0)); S.boks(g, 1.45, 1.25, 1.04, fm[s - 1], 0, 0.82, 0); S.boks(g, 1.47, 0.05, 1.06, m.hvit, 0, 0.82, 0);
    const pl = new THREE.PlaneGeometry(0.8, 0.8); [[0, 1.46, 0, -Math.PI / 2, 0], [0, 0.85, 0.54, 0, 0], [0, 0.85, -0.54, 0, Math.PI], [-0.74, 0.85, 0, 0, -Math.PI / 2]].forEach(([x, y, z, rx, ry]) => { const q = new THREE.Mesh(pl, nr[s - 1]); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); g.add(q); }); sc.add(g); return g; };
  let meshes = [];
  const nyePaller = rekke => { meshes.forEach(g => sc.remove(g)); meshes = rekke.map(lagPall); };

  /* ---------- Tilstand ---------- */
  let plan = null, egen = [], fase = 'demo', kx = 0;
  function vis(t, dt) {
    if (fase === 'laster') { bil.position.x = kx = X0; dorer.forEach(d => { d.h.rotation.y = d.z * -1.75; }); lEkstra.visible = false; return; }
    const i = vedTid(plan.bil, t), a = plan.bil[i], b = plan.bil[i + 1] ?? a, k = b[0] > a[0] ? klem((t - a[0]) / (b[0] - a[0]), 0, 1) : 0, x = bland(a[1], b[1], myk(k)), kjorer = b[1] !== a[1] && k > 0 && k < 1;
    bil.position.x = kx = x; const apen = kjorer ? Math.max(0, 1 - Math.min(k, 1 - k) * 12) : 1; dorer.forEach(d => { d.h.rotation.y = d.z * -1.75 * apen; });
    plan.pall.forEach((p, j) => {
      let q = 0; while (q < p.k.length - 1 && p.k[q + 1].t <= t) q++;
      const A = p.k[q], B = p.k[q + 1] ?? A, u = B.t > A.t ? myk((t - A.t) / (B.t - A.t)) : 0, w = o => [o.p[0] + (o.h === 'bil' ? x : 0), o.p[1], o.p[2]], c = w(A), d = A.h === B.h && A.p === B.p ? c : w(B);
      meshes[j].position.set(bland(c[0], d[0], u), bland(c[1], d[1], u), bland(c[2], d[2], u));
    });
    const e = plan.teller[vedTid(plan.teller, t)][1]; lEkstra.visible = e > 0; if (e) lEkstra.element.textContent = `${e} ekstra løft`;
  }
  const av = new Avspiller(S, { vis });
  const L = document.getElementById('laste');
  function panel() {
    L.hidden = fase === 'demo'; if (L.hidden) return; const knapp = (tekst, fn, kl = '', av_ = false) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = tekst; b.className = kl; b.disabled = av_; b.onclick = fn; return b; }, rad = (...k) => { const r = document.createElement('div'); r.className = 'rad'; r.append(...k); return r; }, p = document.createElement('p');
    if (fase === 'laster') {
      p.textContent = egen.length < N ? `Ruta er butikk 1, 2 og 3. Velg pall nummer ${egen.length + 1} av ${N}. Den første havner innerst.` : 'Bilen er full. Klar til å kjøre?';
      L.replaceChildren(p, rad(...[1, 2, 3].map(s => { const n = ANTALL[s - 1] - egen.filter(e => e === s).length, b = knapp(`Butikk ${s} (${n})`, () => { egen.push(s); tegnEgen(); }, 'stoppvalg', n === 0); b.style.setProperty('--c', HEX[s - 1]); return b; })),
        rad(knapp('Angre', () => { egen.pop(); tegnEgen(); }, '', !egen.length), knapp('Kjør ruta', kjorEgen, 'primary', egen.length < N)));
    } else {
      const e = plan.ekstra; p.textContent = fase === 'ferdig' ? (e === 0 ? 'Ingen ekstra løft! Alt sto i riktig rekkefølge.' : `${e} ekstra løft. ${e > 6 ? 'Tenk bakover: Hva skal av sist?' : 'Nesten. Hvilken pall sto i veien?'}`) : 'Se om noe står i veien ved stoppene.';
      L.replaceChildren(p, rad(knapp('Last på nytt', () => { egen = []; startEgen(); }, fase === 'ferdig' ? 'primary' : ''), ...(fase === 'ferdig' && e ? [knapp('Endre siste valg', () => { egen.pop(); startEgen(); })] : [])));
    }
  }
  function tegnEgen() {
    const igjen = ANTALL.flatMap((n, s) => Array(n - egen.filter(e => e === s + 1).length).fill(s + 1)); nyePaller([...egen, ...igjen]);
    meshes.forEach((g, j) => { const p = j < egen.length ? plass(j) : venteplass(j - egen.length); g.position.set(p[0] + (j < egen.length ? X0 : 0), p[1], p[2]); });
    const fokus = document.activeElement?.textContent; panel(); if (fokus) [...L.querySelectorAll('button')].find(b => !b.disabled && b.textContent.slice(0, 8) === fokus.slice(0, 8))?.focus();
  }
  const punkt = () => new THREE.Vector3(kx + (vert.clientWidth < 700 ? 1 : 0.2), 0.1, 0.6);
  const kam = () => vert.clientWidth < 700 ? [-19, 14, 21] : [-13, 10, 16];
  function startEgen() { fase = 'laster'; plan = null; av.sett(0, 1); av.spill(false); vert.classList.add('laster'); av.si('Last bilen', 'Velg hvilken butikk neste pall skal til.'); vis(0, 0); tegnEgen(); S.folg(punkt, kam()); }
  function stegTekst(p) { return p.steg.map(s => s.n ? { t: s.t, tittel: `Stopp ${s.n}: Butikk ${s.n}`, om: s.etter === s.foer ? 'Pallene til denne butikken står nærmest døra. Rett ut.' : `${s.etter - s.foer} ekstra løft her. Paller til andre butikker står i veien og må ut og inn igjen.` } : { t: s.t, tittel: s.tittel, om: fase === 'demo' && p.ekstra === 0 ? 'Det som skal av sist, lastes først og havner innerst: butikk 3, så 2, så 1.' : 'Pallene til butikk 1 lastes først og havner innerst. Det virker logisk, men se hva som skjer.' }); }
  function kjor(rekke, lasting) { plan = planlegg(rekke, lasting); nyePaller(rekke); vert.classList.remove('laster'); const s = stegTekst(plan); s.push({ t: plan.slutt - 1.4, tittel: plan.ekstra ? `Ferdig: ${plan.ekstra} ekstra løft` : 'Ferdig uten ekstra løft', om: plan.ekstra ? 'Hvert ekstra løft tar tid og øker faren for skader på gods og folk.' : 'Lastes sist, losses først. Åtte paller, åtte løft ut.' }); av.sett(0, plan.slutt, s); vis(0, 0); S.folg(punkt, kam()); av.spill(true); }
  function kjorEgen() { fase = 'kjorer'; kjor(egen, false); panel(); av.si('Ut på ruta', 'Første stopp er butikk 1.'); }
  av.ferdig = () => { if (fase === 'kjorer') { fase = 'ferdig'; panel(); const e = plan.ekstra; sisteEgen = `Rekkefølge, innerst først: butikk ${egen.join(', ')}. Ekstra løft: ${e}.`; lagreResultat('kap6', 't1-3d1', e === 0 ? 100 : e <= 4 ? 70 : 40, document.getElementById('iFremdrift')); document.getElementById('etter').hidden = false; } };
  let sisteEgen = ''; const tx = document.getElementById('begrunn');
  tx.oninput = () => { document.getElementById('tekstLagret').textContent = lagreTekst('kap6', 't1-3d1', tx.value, sisteEgen) ? 'Teksten lagres i nettleseren din og blir med når du leverer fremdriften.' : 'Teksten lagres ikke på denne PC-en.'; };
  const sett = faner(ny => { if (ny === 'selv') { egen = []; startEgen(); } else { fase = 'demo'; panel(); kjor(ny === 'riktig' ? RIKTIG : FEIL, true); } });
  sett('selv');
  window.tll3d = { S, av, velgModus: sett, planlegg, egen: r => { egen = r; tegnEgen(); }, kjorEgen };
});
