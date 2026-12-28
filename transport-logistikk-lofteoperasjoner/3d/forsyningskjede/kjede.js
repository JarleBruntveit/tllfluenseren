/* 3D: Forsyningskjeden for laks. Egenprodusert for TLLfluenseren. */
import { THREE, Scene3D, Avspiller, Veg, trekkvogn, skaphenger, traer, bolger, vegbane, skilt, saltak, lagTilfeldig, faner, start, klem, myk } from '../felles/grunn.js';

const FARGE = { info: 0x62b8ee, penger: 0x5fd09a, retur: 0xf5875a };
const STASJON = [
  { navn: 'Oppdrettsanlegg', p: [-86, 0, -4], topp: 6, om: 'Laksen går i sjøen i over et år. Når den er stor nok, planlegges slaktingen ut fra bestillingene.' },
  { navn: 'Pakkeri', p: [-37, 0, 21], topp: 13, om: 'Fisken slaktes, sløyes og pakkes i kasser med is. Etiketten på kassa har partinummer og pakkedato.' },
  { navn: 'Godsterminal', p: [-7, 0, -21], topp: 12, om: 'Pallene står bare en kort stund på kjøl. De sorteres etter mottaker og lastes på neste bil.' },
  { navn: 'Grossistlager', p: [24, 0, 24], topp: 16, om: 'Butikkens ordre plukkes her, sammen med melk, frukt og alt det andre butikken trenger.' },
  { navn: 'Butikk', p: [53, 0, -20], topp: 11, om: 'Varemottaket sjekker antall, skader, dato og temperatur før fisken settes i kjøledisken.' },
  { navn: 'Kunde', p: [81, 0, 18], topp: 11, om: 'Kunden er grunnen til at hele kjeden finnes. Alle leddene skal ha betalt av prisen i butikken.' },
];
const VARE = [
  ['Laksen vokser i merden', STASJON[0].om, 'Levende laks'],
  ['Brønnbåten henter', 'Fisken fraktes levende i tanker med friskt sjøvann. Dette er den første transporten i kjeden.', 'Levende laks'],
  ['Pakking med is', STASJON[1].om, 'Pakkes i kasse'],
  ['Kjølebil til terminalen', 'Nå starter kjølekjeden på veg. Sjåføren sjekker temperaturen før lasting og følger den underveis.', 'Holdes nær 0 °C'],
  ['Sortering på terminalen', STASJON[2].om, 'Sorteres'],
  ['Langtransport til grossisten', 'Pallene samles i fulle biler. Høy fyllingsgrad gir lavere kostnad og mindre utslipp per kilo.', 'Holdes nær 0 °C'],
  ['Plukk hos grossisten', STASJON[3].om, 'Plukkes til ordre'],
  ['Distribusjon til butikken', 'Bilen har mange stopp. Den er lastet slik at varene til første butikk står nærmest døra.', 'Holdes nær 0 °C'],
  ['Varemottak i butikken', STASJON[4].om, 'Kontrolleres'],
  ['Den siste biten hjem', 'Kunden kjøper fisken, eller får den kjørt hjem. Den siste biten er ofte den dyreste per pakke.', 'Til kunden'],
  ['Middag', 'Seks ledd og fem transporter er over. Svikter ett ledd, merkes det i alle leddene etter.', 'Middag!'],
];
const STROM = {
  info: [
    [[[5, 4]], 'Kunden handler', 'Salget registreres i kassa, og beholdningen i butikken går ned.'],
    [[[4, 3]], 'Butikken bestiller', 'Når beholdningen når bestillingspunktet, går det en ordre til grossisten.'],
    [[[3, 1]], 'Grossisten bestiller videre', 'Ordre og prognoser forteller pakkeriet hvor mye fisk som trengs, og når.'],
    [[[1, 0]], 'Slaktingen planlegges', 'Pakkeriet avtaler mengde og tidspunkt med oppdrettsanlegget. Først nå begynner varene å gå.'],
    [[[1, 2], [2, 3], [3, 4]], 'Papirer og sporing følger varen', 'Fraktbrev, strekkoder og temperaturlogg følger sendingen, slik at neste ledd vet hva som kommer.'],
    [[[4, 3], [3, 1], [1, 0]], 'Sporing tilbake hvis noe er feil', 'Med partinummeret kan varen spores bakover, ett ledd om gangen, og resten av partiet kan stoppes.'],
  ],
  penger: [
    [[[5, 4]], 'Kunden betaler i butikken', 'Her kommer alle pengene inn i kjeden. Prisen må dekke kostnadene i alle leddene bak.'],
    [[[4, 3]], 'Butikken betaler grossisten', 'Grossisten sender faktura med betalingsfrist. Varene er ofte solgt før fakturaen forfaller.'],
    [[[3, 2]], 'Transportøren får betalt', 'Leveringsbetingelsen i kjøpsavtalen avgjør om det er selger eller kjøper som betaler frakten.'],
    [[[3, 1]], 'Grossisten betaler pakkeriet', 'Avvik ved varemottaket, som skader eller for få kasser, kan gi lavere betaling.'],
    [[[1, 0]], 'Pakkeriet betaler oppdretteren', 'Pengene har gått hele vegen bakover, motsatt av varene.'],
  ],
  retur: [
    [[[4, 3]], 'Tomme paller og bur tilbake', 'Sjåføren tar med tomme lastbærere fra butikken på samme tur. Antallet telles og noteres.'],
    [[[3, 2], [2, 1]], 'Pallene går i kretsløp', 'Pallene sorteres. Hele paller brukes igjen, ødelagte repareres eller tas ut.'],
    [[[4, 3]], 'Emballasje til gjenvinning', 'Plast og papp presses i baller og blir med bilen tilbake. Da slipper butikken egen henting.'],
    [[[5, 4], [4, 3]], 'Reklamasjoner og feilvarer', 'Returer må registreres og ha en årsak. Fersk fisk selges ikke på nytt, men varen må likevel kunne spores.'],
    [[[3, 1]], 'Returlast i stedet for tomkjøring', 'En bil som kjører tom tilbake, koster nesten like mye som en full. Derfor planlegges returlast.'],
  ],
};

start(vert => {
  const S = new Scene3D(vert, { kamera: [-6, 78, 118], mal: [-2, 0, 2], skygge: 118, sol: [-60, 95, 70], taake: [210, 560] }), sc = S.scene, rnd = lagTilfeldig(8);
  const m = { gress: S.mat(0x93a86f, { spok: 0.3 }), veg: S.mat(0x5e666a, { spok: 0.45 }), hvit: S.mat(0xf1efe6, { spok: 0.4 }), kai: S.mat(0xb9b4a6, { spok: 0.4 }), plass: S.mat(0xa9aaa0, { spok: 0.35 }), vegg: S.mat(0xeae6da, { spok: 0.35 }), vegg2: S.mat(0xcfd8da, { spok: 0.35 }), blaa: S.mat(0x2d6d8c, { spok: 0.4 }), roed: S.mat(0xb1452f, { spok: 0.4 }), tak: S.mat(0x5a5552, { spok: 0.35 }), gul: S.mat(0xe2aa3d, { spok: 0.4 }), port: S.mat(0x3a4a55, { spok: 0.4 }), glass: S.mat(0x7fb0c4, { roughness: 0.15, spok: 0.4 }), sort: S.mat(0x2a3238, { spok: 0.3 }), graa: S.mat(0x7d868a, { spok: 0.35 }), skap: S.mat(0xf6f6f2, { spok: 0.4 }) };
  const bt = bolger(); bt.repeat.set(14, 18); S.flate(612, 700, S.mat(0x3f8391, { map: bt, roughness: 0.35, spok: 0.3 }), -352, 0, -1.2);
  // Land med ujevn kystlinje
  const kyst = new THREE.Shape(); kyst.moveTo(-53, 340); [[-50, 60], [-57, 40], [-52, 27], [-52, 2], [-60, -14], [-49, -40], [-66, -80], [-50, -340]].forEach(([x, z], i, a) => { const f = a[i - 1] ?? [-53, 340]; kyst.quadraticCurveTo(f[0], (f[1] + z) / 2, x, z); }); kyst.lineTo(500, -340); kyst.lineTo(500, 340);
  const land = new THREE.Mesh(new THREE.ExtrudeGeometry(kyst, { depth: 3, bevelEnabled: false, curveSegments: 14 }), m.gress); land.rotation.x = Math.PI / 2; land.receiveShadow = true; sc.add(land);
  const veg = new Veg([[-47, 8], [-22, 8], [-22, -8], [8, -8], [8, 10], [39, 10], [39, -8], [67, -8], [67, 8], [96, 8]], 7);
  vegbane(S, veg, 6.4, m.veg, m.hvit);
  const STOPP = [veg.ved(-37, 8), veg.ved(-7, -8), veg.ved(24, 10), veg.ved(53, -8), veg.ved(81, 8)];

  // 0: Oppdrettsanlegg
  for (const [x, z] of [[-86, -4], [-104, -4], [-86, -22], [-104, -22]]) {
    for (const [r, y] of [[6.6, -0.9], [6, -0.9]]) { const o = new THREE.Mesh(new THREE.TorusGeometry(r, 0.32, 8, 40), m.sort); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); sc.add(o); }
    const topp = new THREE.Mesh(new THREE.TorusGeometry(6.3, 0.09, 6, 40), m.hvit); topp.rotation.x = Math.PI / 2; topp.position.set(x, 0.5, z); sc.add(topp);
    for (let i = 0; i < 14; i++) S.boks(sc, 0.12, 1.5, 0.12, m.sort, x + 6.3 * Math.cos(i * 0.449), -0.2, z + 6.3 * Math.sin(i * 0.449));
  }
  S.boks(sc, 9, 1, 6, m.graa, -95, -0.9, -13); S.boks(sc, 5, 3, 4, m.gul, -96, 1, -13); S.boks(sc, 5.6, 0.4, 4.6, m.tak, -96, 2.7, -13);
  // Brønnbåt
  const baat = new THREE.Group(), bf = new THREE.Shape(); bf.moveTo(-8, -2.6); bf.lineTo(5, -2.6); bf.quadraticCurveTo(8.6, -1.4, 9.6, 0); bf.quadraticCurveTo(8.6, 1.4, 5, 2.6); bf.lineTo(-8, 2.6); bf.closePath();
  const bs = new THREE.Mesh(new THREE.ExtrudeGeometry(bf, { depth: 2.4, bevelEnabled: false }), m.blaa); bs.rotation.x = -Math.PI / 2; bs.position.y = -1.6; bs.castShadow = true; baat.add(bs);
  S.boks(baat, 4, 3.4, 4, m.skap, -4.6, 2.5, 0); S.boks(baat, 4.1, 0.9, 3.6, m.glass, -4.5, 3.3, 0); S.boks(baat, 6.6, 0.8, 3.6, m.graa, 1.6, 1.2, 0); S.boks(baat, 0.25, 4, 0.25, m.gul, -4.6, 6, 0); sc.add(baat);
  const seilas = new Veg([[-78, -14], [-74, 10], [-61, 19]], 10);
  // 1: Pakkeri ved kaia
  S.flate(27, 26, m.plass, -40, 19, 0.02); S.boks(sc, 3, 2, 24, m.kai, -54, -0.4, 19);
  S.boks(sc, 20, 7, 12, m.vegg2, -37, 3.5, 24); S.boks(sc, 20.4, 0.7, 12.4, m.blaa, -37, 7.2, 24); S.boks(sc, 7, 3, 7, m.vegg2, -42, 9, 25); S.boks(sc, 7.4, 0.5, 7.4, m.blaa, -42, 10.6, 25);
  [-43, -38, -33].forEach(x => S.boks(sc, 3, 3.4, 0.3, m.port, x, 2.3, 17.95)); skilt(S, sc, 'PAKKERI', 7, 1.3, -33, 5.6, 17.9, '#2d6d8c', '#fff', Math.PI); skilt(S, sc, 'PAKKERI', 9, 1.6, -37, 5, 30.05, '#2d6d8c');
  // 2: Godsterminal
  S.flate(34, 13, m.plass, -7, -17.5, 0.02); S.boks(sc, 30, 6, 11, m.vegg, -7, 3, -24); S.boks(sc, 30.4, 0.6, 11.4, m.tak, -7, 6.2, -24);
  for (let i = 0; i < 6; i++) { S.boks(sc, 3.2, 3.4, 0.3, m.port, -19.5 + i * 5, 2.2, -18.4); S.boks(sc, 3.8, 0.5, 0.8, m.gul, -19.5 + i * 5, 4.2, -18.2); } skilt(S, sc, 'GODSTERMINAL', 12, 1.2, -7, 5.3, -18.4, '#17232e', '#f2b84b');
  // 3: Grossistlager, høyt
  S.flate(33, 15, m.plass, 24, 21, 0.02); S.boks(sc, 27, 10.5, 13, m.vegg2, 24, 5.25, 27); S.boks(sc, 27.4, 1.6, 13.4, m.roed, 24, 9.6, 27); for (let i = 0; i < 5; i++) S.boks(sc, 3.2, 3.5, 0.3, m.port, 14 + i * 5, 2.3, 20.4); skilt(S, sc, 'GROSSISTLAGER', 13, 1.7, 24, 5, 33.6, '#b1452f');
  // 4: Butikk
  S.flate(27, 13, m.plass, 53, -17, 0.02); S.boks(sc, 22, 5.6, 11, m.vegg, 53, 2.8, -23); S.boks(sc, 22.4, 0.5, 11.4, m.tak, 53, 5.8, -23); S.boks(sc, 14, 3, 0.2, m.glass, 50, 1.9, -17.45); S.boks(sc, 15, 0.35, 2.4, m.roed, 50, 3.8, -16.5); S.boks(sc, 3.4, 3.4, 0.3, m.port, 61, 1.9, -17.4); skilt(S, sc, 'BUTIKK', 7, 1.4, 50, 4.9, -17.4, '#b1452f');
  // 5: Hus hos kunden og naboer
  [[81, 19, m.roed], [93, 21, m.vegg], [69, 22, m.gul], [84, -8, m.vegg2], [97, -7, m.roed]].forEach(([x, z, mt]) => { S.boks(sc, 8, 5, 6.5, mt, x, 2.5, z); saltak(S, sc, 8.8, 3, 7.6, m.tak, x, 5, z); for (const dx of [-2.4, 0, 2.4]) for (const zz of [z - 3.3, z + 3.3]) S.boks(sc, 1.2, 1.4, 0.1, m.glass, x + dx, 3.2, zz); });
  const pk = []; while (pk.length < 330) { const x = -46 + rnd() * 190, z = -110 + rnd() * 200; const f = Math.abs(z) > 38 || x > 108; if (f && z < 62) pk.push([x, z]); }
  [[-26, 20], [-24, 26], [-27, -8], [-30, -14], [14, -22], [16, -12], [18, -26], [44, 26], [46, 19], [30, -14], [33, -22], [1, 22], [3, 28], [-2, 14], [-10, 6], [-12, 24], [74, -14], [73, -22], [60, 16], [58, 26]].forEach(p => pk.push(p)); traer(S, pk, rnd);

  // Kjøretøyene på hver etappe: [bygger, stopp fra, stopp til]
  const bil = (farge, l, aksler) => { const v = trekkvogn(S, farge), h = skaphenger(S, l, m.skap, aksler); sc.add(v, h); return { sett(s, retur) { veg.sett(h, s, l * 0.36); veg.sett(v, s + l / 2 + 1.7, 1.5); }, vis(p) { v.visible = h.visible = p; } }; };
  const varebil = () => { const g = new THREE.Group(), k = S.mat(0xf2b84b, { spok: 0.4 }); S.boks(g, 3.6, 2, 2, k, -0.7, 1.55, 0); S.boks(g, 1.6, 1.2, 2, k, 1.9, 1.15, 0); S.boks(g, 0.7, 0.8, 1.8, m.glass, 1.35, 2.05, 0); [-1.5, 1.7].forEach(x => [-0.9, 0.9].forEach(z => S.hjul(g, 0.42, 0.3, x, 0.42, z, m.sort))); sc.add(g); return { sett(s) { veg.sett(g, s, 1.6); }, vis(p) { g.visible = p; } }; };
  const biler = [bil(0x2d6d8c, 11, 3), bil(0x37424a, 13, 3), bil(0xb1452f, 7, 2), varebil()];

  // Kassa vi følger
  const kasse = new THREE.Group(), lys = (c, e = 0.25) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: e, roughness: 0.6 });
  const b = (w, h, d, mt, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mt); o.position.set(x, y, z); o.castShadow = true; kasse.add(o); };
  b(3, 1.5, 2, lys(0xffffff, 0.2), 0, 0, 0); b(3.15, 0.4, 2.15, lys(0xf08a5a, 0.4), 0, 0.2, 0); sc.add(kasse);
  const lKasse = S.lapp(kasse, '', 0, 2.1, 0, 'maal');
  const navn = STASJON.map((s, i) => { const l = S.lapp(sc, s.navn, s.p[0], s.topp, s.p[2], 'valgbar'); l.element.onclick = () => { av.spill(false); av.si(s.navn, s.om); S.folg(null); S.fly([s.p[0] - 6, 27, s.p[2] + (s.p[2] < 0 ? 46 : 42)], [s.p[0], 2, s.p[2] * 0.7]); }; return l; });

  // Buer for de usynlige strømmene
  const buer = {};
  for (const [type, stegene] of Object.entries(STROM)) buer[type] = stegene.map(([par]) => par.map(([fra, til]) => {
    const p = STASJON[fra], q = STASJON[til], a = new THREE.Vector3(p.p[0], p.topp - 2, p.p[2]), c = new THREE.Vector3(q.p[0], q.topp - 2, q.p[2]), h = a.distanceTo(c) * 0.42 + 6, midt = a.clone().lerp(c, 0.5).setY(h);
    const kurve = new THREE.QuadraticBezierCurve3(a, midt, c), g = new THREE.Group(), mt = lys(FARGE[type], 0.55); mt.transparent = true;
    const ror = new THREE.Mesh(new THREE.TubeGeometry(kurve, 40, 0.28, 8), mt); g.add(ror);
    const kuler = Array.from({ length: 6 }, () => { const o = new THREE.Mesh(type === 'info' ? new THREE.SphereGeometry(1, 16, 10) : type === 'penger' ? new THREE.CylinderGeometry(1.25, 1.25, 0.4, 24).rotateX(1.2) : new THREE.BoxGeometry(2, 0.5, 1.5), lys(FARGE[type], 0.9)); g.add(o); return o; });
    g.visible = false; sc.add(g); return { g, kurve, kuler, mt };
  }));

  /* Tidsplan for varen: vekselvis opphold (stasjon) og transport */
  const VENT = 5, KJOR = 7, SYKLUS = VENT + KJOR, SLUTT = SYKLUS * 5 + VENT, STEG = 8;
  let modus = 'vare';
  function vis(t, dt) {
    bt.offset.x += dt * 0.006; if (dt > 0 && !baat.f) baat.f = 0; baat.f += dt; const vare = modus === 'vare', n = Math.min(5, Math.floor(t / SYKLUS)), lok = t - n * SYKLUS, paaVeg = vare && lok > VENT && n < 5, k = paaVeg ? myk((lok - VENT) / KJOR) : 0;
    const sB = !vare || n > 0 ? seilas.l - 3 : 3 + (seilas.l - 6) * k; seilas.sett(baat, sB, 3, Math.sin(baat.f * 1.6) * 0.12);
    biler.forEach((v, i) => { const e = i + 1, her = vare && n === e; v.vis(true); const s = !vare || n < e ? STOPP[i] : n > e ? STOPP[i + 1] : STOPP[i] + (STOPP[i + 1] - STOPP[i]) * k; v.vis(vare ? n === e || (n === e - 1 && lok > VENT + 4) : i !== 1); v.sett(s); });
    kasse.visible = vare;
    if (vare) {
      const st = STASJON[n], fraVeg = i => i < 0 ? [st.p[0], st.p[2]] : (p => [p.x, p.z])(veg.p(STOPP[i]));
      let x, y, z;
      if (paaVeg) { const p = n === 0 ? { x: baat.position.x, z: baat.position.z } : veg.p(STOPP[n - 1] + (STOPP[n] - STOPP[n - 1]) * k); x = p.x; z = p.z; y = n === 4 ? 4.6 : 6.4; if (n === 0) y = 4.2; }
      else { // inn i bygget og ut igjen
        const inn = n === 0 ? [st.p[0], st.p[2]] : n === 1 ? [baat.position.x, baat.position.z] : fraVeg(n - 1), ut = n === 0 ? [baat.position.x, baat.position.z] : n === 5 ? [st.p[0], st.p[2]] : fraVeg(n - 1), h = lok / VENT, a = h < 0.4 ? myk(h / 0.4) : 1, c = h > 0.65 ? myk((h - 0.65) / 0.35) : 0, topp = st.topp - 1.5;
        x = inn[0] + (st.p[0] - inn[0]) * a + (ut[0] - st.p[0]) * c; z = inn[1] + (st.p[2] - inn[1]) * a + (ut[1] - st.p[2]) * c; y = 6.4 + (topp - 6.4) * a + (6.4 - topp) * c; if (n === 0) y = 1.5 + 2.7 * c;
      }
      kasse.position.set(x, y + Math.sin(t * 2.4) * 0.2, z); kasse.rotation.y = t * 0.5;
      const tekst = VARE[Math.min(10, n * 2 + (paaVeg ? 1 : 0))][2]; if (lKasse.element.textContent !== tekst) lKasse.element.textContent = tekst;
      Object.values(buer).flat(2).forEach(o => { o.g.visible = false; });
    } else {
      const naa = Math.min(STROM[modus].length - 1, Math.floor(t / STEG));
      for (const [type, liste] of Object.entries(buer)) liste.forEach((par, i) => par.forEach((o, j) => {
        o.g.visible = type === modus && i === naa; if (!o.g.visible) return;
        o.kuler.forEach((q, a) => { const u = ((t % STEG) * 0.22 + a / 6) % 1; o.kurve.getPoint(u, q.position); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)); q.rotation.y = t; });
      }));
      const aktiv = new Set(STROM[modus][naa][0].flat()); navn.forEach((l, i) => l.element.classList.toggle('maal', aktiv.has(i)));
    }
    if (vare) navn.forEach((l, i) => l.element.classList.toggle('maal', false));
  }
  const av = new Avspiller(S, { vis });
  function velg(ny) {
    modus = ny; S.folg(null); S.rontgen(ny !== 'vare');
    if (ny === 'vare') { av.sett(0, SLUTT, VARE.map(([tittel, om], i) => ({ t: Math.floor(i / 2) * SYKLUS + (i % 2 ? VENT : 0), tittel, om }))); vis(0, 0); S.folg(() => new THREE.Vector3(kasse.position.x, 3, kasse.position.z * 0.5), vert.clientWidth < 700 ? [-14, 62, 74] : [-12, 47, 58]); }
    else { const smal = vert.clientWidth < 700; av.sett(0, STROM[ny].length * STEG, STROM[ny].map(([, tittel, om], i) => ({ t: i * STEG, tittel, om }))); if (smal) S.folg(() => { const a = [...new Set(STROM[ny][Math.min(STROM[ny].length - 1, Math.floor(av.t / STEG))][0].flat())]; return new THREE.Vector3(a.reduce((x, i) => x + STASJON[i].p[0], 0) / a.length, 4, 6); }, [0, 92, 118]);
      else S.fly([0, 100, 138], [-1, 0, 10]); }
    av.spill(true);
  }
  const sett = faner(velg); sett('vare');
  window.tll3d = { S, av, velgModus: sett };
});
