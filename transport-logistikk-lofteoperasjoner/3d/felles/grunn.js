/* =====================================================================
   Felles grunnlag for «Logistikk i 3D» på TLLfluenseren.
   Egenprodusert. Bygget med three.js (MIT). Alle modeller er enkle former laget i kode.

   Prinsipp: hver scene er en ren funksjon av tiden t. Da kan elever og lærere
   spole fram og tilbake, og hoppe rett til et steg.
   ===================================================================== */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/CSS2DRenderer.js';
export { THREE };

export const roligBevegelse = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const klem = (v, a, b) => Math.max(a, Math.min(b, v));
export const bland = (a, b, k) => a + (b - a) * k;
export const myk = k => { k = klem(k, 0, 1); return k * k * (3 - 2 * k); };
/* Tilfeldig, men likt hver gang siden åpnes */
export function lagTilfeldig(fro) {
  let s = fro >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const ENHET = new THREE.BoxGeometry(1, 1, 1);
const HJUL = new THREE.CylinderGeometry(1, 1, 1, 18).rotateX(Math.PI / 2);   // aksel langs z

export class Scene3D {
  constructor(host, { himmel = 0xc3d6df, taake = [170, 520], skygge = 110, sol = [-70, 110, -60], mal = [0, 0, 0], kamera = [60, 50, 60], minAvstand = 10, maksAvstand = 260 } = {}) {
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    host.prepend(this.renderer.domElement);
    this.lapper = new CSS2DRenderer();
    this.lapper.domElement.className = 'lapplag';
    this.renderer.domElement.after(this.lapper.domElement);

    this.scene = new THREE.Scene();
    this.dag = new THREE.Color(himmel); this.natt = new THREE.Color(0x0b1a24);
    this.scene.background = this.dag.clone();
    this.scene.fog = new THREE.Fog(himmel, ...taake);
    this.camera = new THREE.PerspectiveCamera(38, 1, 1, 900);
    this.camera.position.set(...kamera);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    Object.assign(this.controls, { enableDamping: true, maxPolarAngle: Math.PI * 0.485, minDistance: minAvstand, maxDistance: maksAvstand });
    this.controls.target.set(...mal);
    this.controls.addEventListener('start', () => { this.flytur = null; });

    this.scene.add(new THREE.HemisphereLight(0xeaf4fa, 0x6d6a5c, 1.5));
    const lys = this.sol = new THREE.DirectionalLight(0xfff0d8, 2.6);
    lys.position.set(mal[0] + sol[0], sol[1], mal[2] + sol[2]); lys.target.position.set(...mal);
    lys.castShadow = true; lys.shadow.mapSize.set(2048, 2048); lys.shadow.bias = -0.0004; lys.shadow.normalBias = 0.12;
    Object.assign(lys.shadow.camera, { left: -skygge, right: skygge, top: skygge, bottom: -skygge, near: 1, far: 420 });
    this.scene.add(lys, lys.target);

    this.mater = []; this.rk = 0; this.rMaal = 0; this.hver = []; this.folger = null;
    new ResizeObserver(() => this.storrelse()).observe(host);
    this.storrelse();
  }
  storrelse() {
    const w = this.host.clientWidth, h = this.host.clientHeight; if (!w || !h) return;
    this.renderer.setSize(w, h); this.lapper.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1 ? 54 : 38;       // mer synsfelt på stående mobil
    this.camera.updateProjectionMatrix();
  }
  /* Materiale som blir gjennomsiktig i røntgen. spok = hvor synlig det er da. */
  mat(color, { spok = 0.07, op = 1, ...ekstra } = {}) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.78, transparent: op < 1, opacity: op, ...ekstra });
    this.mater.push({ m, op, spok });
    return m;
  }
  boks(forelder, w, h, d, m, x = 0, y = 0, z = 0) {
    const b = new THREE.Mesh(ENHET, m); b.scale.set(w, h, d); b.position.set(x, y, z);
    b.castShadow = b.receiveShadow = true; forelder.add(b); return b;
  }
  /* Bjelke mellom to punkter */
  bjelke(forelder, a, b, tykk, m) {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), l = p.distanceTo(q);
    const o = this.boks(forelder, tykk, tykk, l, m); o.position.copy(p).lerp(q, 0.5);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), q.sub(p).normalize()); return o;
  }
  hjul(forelder, r, bredde, x, y, z, m) {
    const o = new THREE.Mesh(HJUL, m); o.scale.set(r, r, bredde); o.position.set(x, y, z); o.castShadow = true; forelder.add(o); return o;
  }
  flate(w, d, m, x, z, y = 0.02, forelder = this.scene) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); f.rotation.x = -Math.PI / 2; f.position.set(x, y, z); f.receiveShadow = true; forelder.add(f); return f;
  }
  lapp(forelder, tekst, x, y, z, klasse = '') {
    const el = document.createElement('div'); el.className = 'lapp ' + klasse; el.textContent = tekst;
    const o = new CSS2DObject(el); o.position.set(x, y, z); forelder.add(o); return o;
  }
  /* Endre hvor synlige utvalgte materialer er i røntgen */
  settSpok(ms, spok) { for (const e of this.mater) if (ms.includes(e.m)) e.spok = spok; this.rk = klem(this.rk + (this.rk > 0.5 ? -1e-4 : 1e-4), 0, 1); }
  rontgen(paa) { this.rMaal = paa ? 1 : 0; if (roligBevegelse) this.rk = this.rMaal + (paa ? -1e-6 : 1e-6); }
  fly(pos, mal, tid = 1.6) {
    this.flytur = { p0: this.camera.position.clone(), m0: this.controls.target.clone(), p1: new THREE.Vector3(...pos), m1: new THREE.Vector3(...mal), t: 0, tid: roligBevegelse ? 0.001 : tid };
  }
  /* Kameraet følger punktet fn() gir, men brukeren kan fortsatt snu og zoome */
  folg(fn, avstand) {
    this.folger = fn; if (!fn) return;
    const p = fn(); this.fly([p.x + avstand[0], p.y + avstand[1], p.z + avstand[2]], [p.x, p.y, p.z], 1.3);
  }
  tegn(dt) {
    if (this.flytur) {
      const f = this.flytur; f.t += dt; const k = myk(f.t / f.tid);
      if (this.folger) { const p = this.folger(), d = p.clone().sub(f.m1); f.m1.copy(p); f.p1.add(d); }
      this.camera.position.lerpVectors(f.p0, f.p1, k); this.controls.target.lerpVectors(f.m0, f.m1, k);
      if (f.t >= f.tid) this.flytur = null;
    } else if (this.folger) {
      const d = this.folger().clone().sub(this.controls.target).multiplyScalar(1 - Math.exp(-dt * 7));
      this.controls.target.add(d); this.camera.position.add(d);
    }
    if (this.rk !== this.rMaal) {
      const d = this.rMaal - this.rk; this.rk = Math.abs(d) < 0.012 ? this.rMaal : this.rk + d * (1 - Math.exp(-dt * 6));
      const k = this.rk;
      for (const { m, op, spok } of this.mater) {
        const gj = op < 1 || (k > 0 && spok < 1);
        if (m.transparent !== gj) { m.transparent = gj; m.needsUpdate = true; }
        m.opacity = bland(op, Math.min(op, spok), k); m.depthWrite = op === 1 && (k < 0.5 || spok >= 1);
      }
      this.sol.shadow.intensity = 1 - k;
      this.scene.background.lerpColors(this.dag, this.natt, k); this.scene.fog.color.copy(this.scene.background);
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera); this.lapper.render(this.scene, this.camera);
  }
  /* Klikk uten å dra. fn får en Raycaster. */
  vedKlikk(fn) {
    const c = this.renderer.domElement; let ned = null; const r = new THREE.Raycaster();
    c.addEventListener('pointerdown', e => { ned = [e.clientX, e.clientY]; });
    c.addEventListener('pointerup', e => {
      if (!ned || Math.hypot(e.clientX - ned[0], e.clientY - ned[1]) > 6) return;
      const b = c.getBoundingClientRect();
      r.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), this.camera); fn(r);
    });
  }
}

/* ---------- Kjøretøy og konteinere ---------- */
export const KONT = { l: 12.19, h: 2.59, b: 2.44 };   // 40-fots konteiner i meter

function ribbe(ende) {
  const c = document.createElement('canvas'); c.width = ende ? 64 : 256; c.height = 64; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, 64);
  if (!ende) for (let x = 6; x < 250; x += 8) { g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(x, 5, 3, 54); g.fillStyle = 'rgba(0,0,0,.1)'; g.fillRect(x + 3, 5, 1.5, 54); }
  else { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(31, 4, 2, 56); g.fillStyle = 'rgba(255,255,255,1)'; g.fillStyle = 'rgba(0,0,0,.3)'; [12, 23, 41, 52].forEach(x => g.fillRect(x, 5, 2, 54)); }
  g.strokeStyle = 'rgba(0,0,0,.38)'; g.lineWidth = 5; g.strokeRect(0, 0, c.width, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
let ribbeS, ribbeE;
export function konteinerMat(S, valg = {}) {
  ribbeS ??= ribbe(false); ribbeE ??= ribbe(true);
  const s = S.mat(0xffffff, { map: ribbeS, roughness: 0.6, ...valg }), e = S.mat(0xffffff, { map: ribbeE, roughness: 0.6, ...valg }), t = S.mat(0xf2f2f2, { roughness: 0.7, ...valg });
  return [e, e, t, t, s, s];
}
export const KONT_GEO = new THREE.BoxGeometry(KONT.l, KONT.h, KONT.b);
export const KONT_FARGER = [0xa8452f, 0x2f5f86, 0x3e7a5e, 0x8b9299, 0xc08a35, 0xd9dcd6, 0x7a3440, 0x4a5560, 0x5a88a5];

/* Trekkvogn. Kjører mot +x. */
export function trekkvogn(S, farge) {
  const g = new THREE.Group(), kropp = S.mat(farge), sv = S.felles ??= { sort: S.mat(0x20262b), glass: S.mat(0x24394a, { roughness: 0.2 }), hvit: S.mat(0xeef0ee), graa: S.mat(0x5d666d) };
  S.boks(g, 5.6, 0.35, 1.1, sv.sort, -0.6, 0.85, 0);
  S.boks(g, 2.1, 2.5, 2.4, kropp, 1.5, 2.1, 0);
  S.boks(g, 0.06, 0.95, 2.1, sv.glass, 2.57, 2.55, 0);
  S.boks(g, 1.1, 0.75, 2.44, sv.glass, 1.75, 2.6, 0);
  S.boks(g, 0.1, 0.55, 2.3, sv.sort, 2.56, 1.0, 0);
  [[1.5, 1], [-1.6, 1], [-2.8, 1]].forEach(([x]) => [-1, 1].forEach(z => S.hjul(g, 0.5, 0.34, x, 0.5, z * 1.02, sv.sort)));
  return g;
}
/* Konteinerhenger: senter av lasteplanet i origo. */
export function konteinerhenger(S) {
  const g = new THREE.Group(), f = S.felles;
  S.boks(g, 12.6, 0.28, 1.0, f.graa, 0, 1.2, 0);
  [-5.9, 0, 5.9].forEach(x => S.boks(g, 0.3, 0.2, 2.4, f.graa, x, 1.25, 0));
  [-3.2, -4.5, -5.8].forEach(x => [-1, 1].forEach(z => S.hjul(g, 0.5, 0.34, x, 0.5, z, f.sort)));
  return g;
}
/* Skap (kjøl, tørrgods) på hjul: senter i origo, l meter langt. */
export function skaphenger(S, l, m, aksler = 3) {
  const g = new THREE.Group(), f = S.felles;
  S.boks(g, l, 2.8, 2.5, m, 0, 2.55, 0); S.boks(g, l - 0.4, 0.25, 1.2, f.sort, 0, 1.02, 0);
  for (let i = 0; i < aksler; i++) [-1, 1].forEach(z => S.hjul(g, 0.5, 0.34, -l / 2 + 1.4 + i * 1.3, 0.5, z, f.sort));
  return g;
}
/* Trær som instanser */
export function traer(S, punkter, rnd) {
  const krone = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), S.mat(0xffffff, { flatShading: true, spok: 0.03 }), punkter.length);
  const o = new THREE.Object3D(), c = new THREE.Color();
  punkter.forEach(([x, z, y = 0], i) => {
    const s = 1.5 + rnd() * 1.7; o.position.set(x, y + s * 0.75, z); o.scale.set(s * 1.15, s * 1.1, s * 1.15); o.rotation.y = rnd() * 6; o.updateMatrix();
    krone.setMatrixAt(i, o.matrix); krone.setColorAt(i, c.setHSL(0.25 + rnd() * 0.08, 0.26, 0.27 + rnd() * 0.1));
  });
  krone.castShadow = true; S.scene.add(krone); return krone;
}
export function bolger() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), r = lagTilfeldig(4);
  g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) { const x = r() * 256, y = r() * 256, l = 8 + r() * 26; g.strokeStyle = `rgba(${r() < .5 ? '0,30,40' : '255,255,255'},${.04 + r() * .13})`; g.lineWidth = 1 + r() * 1.6; for (const dx of [0, -256]) { g.beginPath(); g.moveTo(x + dx, y); g.quadraticCurveTo(x + dx + l / 2, y - 3, x + dx + l, y); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}

/* ---------- Veg: rette strekk med runde svinger. p(s) gir punkt s meter ut i vegen. ---------- */
export class Veg {
  constructor(punkter, radius = 7, lukket = false) {
    const n = punkter.length, V = a => new THREE.Vector2(a[0], a[1]), ut = [];
    for (let i = 0; i < n; i++) {
      const b = V(punkter[i]);
      if (!lukket && (i === 0 || i === n - 1)) { ut.push(b); continue; }
      const a = V(punkter[(i + n - 1) % n]), c = V(punkter[(i + 1) % n]), r = Math.min(radius, a.distanceTo(b) / 2, c.distanceTo(b) / 2);
      const p = b.clone().add(a.sub(b).setLength(r)), q = b.clone().add(c.sub(b).setLength(r));
      for (let j = 0; j <= 10; j++) { const k = j / 10; ut.push(p.clone().multiplyScalar((1 - k) ** 2).addScaledVector(b, 2 * k * (1 - k)).addScaledVector(q, k * k)); }
    }
    if (lukket) ut.push(ut[0].clone());
    this.pt = ut; this.lukket = lukket; this.sum = [0];
    for (let i = 1; i < ut.length; i++) this.sum.push(this.sum[i - 1] + ut[i].distanceTo(ut[i - 1]));
    this.l = this.sum.at(-1);
  }
  p(s) {
    s = this.lukket ? ((s % this.l) + this.l) % this.l : s;
    let i = 1; const S = this.sum; while (i < S.length - 1 && S[i] < s) i++;
    const k = (s - S[i - 1]) / (S[i] - S[i - 1] || 1), a = this.pt[i - 1], b = this.pt[i];
    return { x: a.x + (b.x - a.x) * k, z: a.y + (b.y - a.y) * k };
  }
  /* Plasser et objekt med midten i s, akslene ±a meter unna */
  sett(obj, s, a = 5, y = 0) {
    const f = this.p(s + a), b = this.p(s - a);
    obj.position.set((f.x + b.x) / 2, y, (f.z + b.z) / 2); obj.rotation.y = Math.atan2(-(f.z - b.z), f.x - b.x);
  }
  /* s for punktet nærmest (x, z) */
  ved(x, z) { let best = 0, d = 1e9; for (let s = 0; s < this.l; s += 0.1) { const p = this.p(s), e = Math.hypot(p.x - x, p.z - z); if (e < d) { d = e; best = s; } } return best; }
}

/* Vegbane som følger et Veg-objekt */
export function vegbane(S, veg, bredde, m, midt) {
  const p = [], idx = [], N = Math.ceil(veg.l / 0.8);
  for (let i = 0; i <= N; i++) { const s = veg.l * i / N, a = veg.p(Math.max(0, s - 0.2)), b = veg.p(Math.min(veg.l, s + 0.2)), l = Math.hypot(b.x - a.x, b.z - a.z), nx = -(b.z - a.z) / l, nz = (b.x - a.x) / l, c = veg.p(s); p.push(c.x + nx * bredde / 2, 0, c.z + nz * bredde / 2, c.x - nx * bredde / 2, 0, c.z - nz * bredde / 2); if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals();
  m.side = THREE.DoubleSide; const o = new THREE.Mesh(g, m); o.position.y = 0.04; o.receiveShadow = true; S.scene.add(o);
  if (midt) for (let s = 3; s < veg.l - 3; s += 5) { const f = S.boks(S.scene, 2, 0.02, 0.16, midt); f.castShadow = false; veg.sett(f, s, 1, 0.06); }
}
/* Skilt med tekst */
export function skilt(S, forelder, tekst, w, h, x, y, z, bak = '#17232e', fram = '#fff', ry = 0) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const g = c.getContext('2d');
  g.fillStyle = bak; g.fillRect(0, 0, 512, c.height); g.fillStyle = fram; g.textAlign = 'center'; g.textBaseline = 'middle'; let f = c.height * 0.62; g.font = `800 ${f}px system-ui,sans-serif`; f *= Math.min(1, 460 / g.measureText(tekst).width); g.font = `800 ${f}px system-ui,sans-serif`; g.fillText(tekst, 256, c.height * 0.53);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S.mat(0xffffff, { map: t, spok: 0.5 })); o.position.set(x, y, z); o.rotation.y = ry; forelder.add(o); return o;
}
/* Saltak */
export function saltak(S, forelder, w, h, d, m, x, y, z) {
  const f = new THREE.Shape(); f.moveTo(-d / 2, 0); f.lineTo(0, h); f.lineTo(d / 2, 0); f.closePath();
  const o = new THREE.Mesh(new THREE.ExtrudeGeometry(f, { depth: w, bevelEnabled: false }), m); o.rotation.y = Math.PI / 2; o.position.set(x - w / 2, y, z); o.castShadow = o.receiveShadow = true; forelder.add(o); return o;
}

/* ---------- Avspiller: spill, spol, fart, steg og fullskjerm ---------- */
export class Avspiller {
  constructor(S, { vis, fart = 1 }) {
    this.S = S; this.vis = vis; this.t = 0; this.fra = 0; this.til = 10; this.fart = fart; this.gaar = !roligBevegelse; this.steg = [];
    const h = S.host, q = s => h.querySelector(s);
    h.insertAdjacentHTML('beforeend', `<div class="panel3d"><div class="tekst3d" aria-live="polite"><p class="tittel3d"></p><p class="om3d"></p></div>
      <div class="styr3d"><button type="button" class="spill3d"></button><input type="range" class="spol3d" min="0" max="1000" value="0" aria-label="Spol i animasjonen">
      <button type="button" class="fart3d" aria-label="Endre fart"></button><button type="button" class="full3d" aria-label="Fullskjerm">⛶</button></div></div>`);
    this.el = { tittel: q('.tittel3d'), om: q('.om3d'), spill: q('.spill3d'), spol: q('.spol3d'), fart: q('.fart3d'), full: q('.full3d') };
    this.el.spill.onclick = () => { if (this.t >= this.til - 0.01) this.t = this.fra; this.spill(!this.gaar); };
    this.el.spol.oninput = e => { this.t = bland(this.fra, this.til, e.target.value / 1000); this.dirty = true; };
    this.el.fart.onclick = () => { const f = [0.5, 1, 2, 4]; this.fart = f[(f.indexOf(this.fart) + 1) % f.length]; this.knapper(); };
    if (!h.requestFullscreen) this.el.full.hidden = true;
    this.el.full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : h.requestFullscreen().catch(() => {});
    this.stegEl = document.getElementById('steg');
    this.knapper();
    let sist = performance.now(), synlig = true;
    new IntersectionObserver(e => { synlig = e.at(-1).isIntersecting; }).observe(h);
    const lokke = naa => { if (this.stopp) return; requestAnimationFrame(lokke); const dt = klem((naa - sist) / 1000, 0, 0.1); sist = Math.max(sist, naa); if (synlig) this.ramme(dt); };
    requestAnimationFrame(lokke);
  }
  ramme(dt) {
    if (this.gaar) { this.t += dt * this.fart; if (this.t >= this.til) { this.t = this.til; this.spill(false); this.ferdig?.(); } }
    this.vis(this.t, dt);
    this.el.spol.value = (this.t - this.fra) / (this.til - this.fra) * 1000;
    let n = -1; this.steg.forEach((s, i) => { if (this.t >= s.t - 0.01) n = i; });
    if (n !== this.naa) { this.naa = n; this.stegEl?.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-current', i === n ? 'step' : 'false')); if (n >= 0 && this.steg[n].om) this.si(this.steg[n].tittel, this.steg[n].om); }
    this.S.tegn(dt);
  }
  spill(paa) { this.gaar = paa; this.knapper(); }
  knapper() { this.el.spill.textContent = this.gaar ? '❚❚' : '▶'; this.el.spill.setAttribute('aria-label', this.gaar ? 'Pause' : 'Spill av'); this.el.fart.textContent = String(this.fart).replace('.', ',') + '×'; }
  si(tittel, om = '') { if (this.el.tittel.textContent !== tittel) this.el.tittel.textContent = tittel; if (this.el.om.textContent !== om) this.el.om.textContent = om; }
  /* Tidsrom og steg. steg = [{ t, tittel, om }] */
  sett(fra, til, steg = [], start = fra) {
    Object.assign(this, { fra, til, steg, t: start, naa: -2 });
    if (this.stegEl) {
      this.stegEl.replaceChildren(...steg.map(s => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = s.tittel; b.onclick = () => { this.t = s.t; }; li.append(b); return li; }));
      this.stegEl.hidden = !steg.length;
    }
  }
}

/* Faneknapper med data-modus */
export function faner(velg) {
  const k = [...document.querySelectorAll('[data-modus]')];
  const sett = m => { k.forEach(b => b.setAttribute('aria-pressed', b.dataset.modus === m)); velg(m); };
  k.forEach(b => b.onclick = () => sett(b.dataset.modus)); return sett;
}
/* Start scenen, eller si fra hvis maskinen ikke har WebGL */
export function start(fn) {
  const h = document.getElementById('scene');
  try { fn(h); } catch (e) { console.error(e); h.innerHTML = '<p class="ingen3d">3D-visningen virker ikke i denne nettleseren. Les stegene og forklaringene under i stedet.</p>'; }
}
