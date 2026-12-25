/* Aymati ana sayfa: kaydırmayla açılan 3D tesis maketi.
   Sahne tamamen koddan üretilir (hazır model yok). Bölümler (.ch) HTML'dedir; burada yalnız kamera ve ışık yönetilir. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, LineSegments, BoxGeometry, CylinderGeometry,
  SphereGeometry, EdgesGeometry, BufferGeometry, MeshStandardMaterial, MeshBasicMaterial, LineBasicMaterial,
  Float32BufferAttribute, CanvasTexture, HemisphereLight, DirectionalLight, PointLight, Color, Vector3, Matrix4, Quaternion, Euler, ShadowMaterial, PlaneGeometry,
  PCFSoftShadowMap, NeutralToneMapping, DoubleSide,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const story = document.querySelector('.story'), stage = document.querySelector('.stage'), canvas = document.getElementById('sahne');
const chapters = [...document.querySelectorAll('.ch')], tag = document.getElementById('etiket'), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

function start() {
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return; }
  const small = innerWidth < 900;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = NeutralToneMapping;
  const scene = new Scene(), cam = new PerspectiveCamera(26, 1, 5, 900);

  /* ---- malzemeler ---- */
  const std = (c, o) => new MeshStandardMaterial({ color: c, roughness: .82, metalness: 0, ...o });
  const M = {
    white: std('#fbfaf6'), panel: std('#eceae3'), grey: std('#cfccc2'), mid: std('#a5a298'), ink: std('#1d1b17', { roughness: .6 }),
    y: std('#ffc400'), red: std('#e2401b'), kraft: std('#dcc7a0'), kraft2: std('#e9dbbf'), glass: std('#33414b', { roughness: .25, metalness: .2 }),
    base: std('#f4f2ec'), slab: std('#e2dfd6'),
  };
  const dayCol = {}; for (const k in M) dayCol[k] = M[k].color.clone();
  const edgeMat = new LineBasicMaterial({ color: '#1d1b17', transparent: true, opacity: .3 });

  /* ---- parça birleştirici: aynı gruptaki aynı malzemeler tek çizim çağrısı olur ---- */
  const m4 = new Matrix4(), q = new Quaternion(), eu = new Euler(), v1 = new Vector3(), one = new Vector3(1, 1, 1);
  class Part {
    constructor() { this.g = new Group(); this.mats = {}; this.edges = []; scene.add(this.g); }
    add(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, edge = true) {
      geo.applyMatrix4(m4.compose(v1.set(x, y, z), q.setFromEuler(eu.set(rx, ry, rz)), one));
      (this.mats[mat] ||= []).push(geo);
      if (edge) this.edges.push(new EdgesGeometry(geo, 30));
      return this;
    }
    box(w, h, d, mat, x, y, z, ry = 0, edge = true) { return this.add(new BoxGeometry(w, h, d), mat, x, y + h / 2, z, 0, ry, 0, edge); }
    cyl(r, h, mat, x, y, z, seg = 20, r2 = r, edge = true) { return this.add(new CylinderGeometry(r2, r, h, seg), mat, x, y + h / 2, z, 0, 0, 0, edge); }
    done(cast = true) {
      for (const k in this.mats) { const me = new Mesh(mergeGeometries(this.mats[k]), M[k]); me.castShadow = cast; me.receiveShadow = true; this.g.add(me); }
      if (this.edges.length) this.g.add(new LineSegments(mergeGeometries(this.edges), edgeMat));
      return this.g;
    }
  }
  const L = 20, W = 12, H = 9; // yarı boy, yarı en, saçak

  /* ---- taban ve bina ---- */
  const plate = new Part(), plateEdge = edgeMat.clone(); plate.box(76, 1.4, 50, 'base', 0, -1.5, 2); plate.done().children[1].material = plateEdge;
  const site = new Part();
  site.box(2 * L + .6, .1, 2 * W + .6, 'slab', 0, -.08, 0);
  for (let x = -L + 5; x < L; x += 5) site.box(.05, .02, 2 * W, 'grey', x, .02, 0, 0, false);
  for (let z = -W + 6; z < W; z += 6) site.box(2 * L, .02, .05, 'grey', 0, .02, z, 0, false);
  site.box(2 * L - 2, .03, .16, 'y', 0, .03, 1.2, 0, false).box(2 * L - 2, .03, .16, 'y', 0, .03, 5, 0, false);
  site.box(2 * L, H, .35, 'white', 0, 0, -W).box(.35, H, 2 * W, 'white', -L, 0, 0);
  for (let x = -L; x <= L; x += 8) { site.box(.45, H, .45, 'mid', x, 0, -W + .4); }
  for (let x = -L + 4; x < L; x += 8) site.box(4.6, 1.2, .1, 'glass', x, 7, -W + .22);
  // ofis bloğu
  site.box(9, 7.4, 15, 'white', -L - 4.7, 0, 1).box(9.4, .5, 15.4, 'grey', -L - 4.7, 7.4, 1);
  for (const y of [1.3, 4.6]) { site.box(7.6, 1.5, .12, 'glass', -L - 4.7, y, 8.52); site.box(.12, 1.5, 13, 'glass', -L - 9.22, y, 1); }
  site.box(2, 2.6, .16, 'y', -L - 2.2, 0, 8.54);
  // dış saha: otopark çizgileri, ağaçlar, tır
  for (let i = 0; i < 7; i++) site.box(.14, .02, 4.6, 'grey', -34 + i * 2.7, -.09, 20, 0, false);
  const tree = (x, z, s) => { site.cyl(.12, 1.6 * s, 'mid', x, -.1, z, 6, .12, false); site.add(new SphereGeometry(1.25 * s, 18, 14), 'panel', x, 2.3 * s, z, 0, 0, 0, false); };
  [[-33, 24, 1], [-29, 25, 1.25], [-24.5, 24.3, .9], [30, 23.5, 1.2], [34, 20, 1], [34.5, -6, 1.3], [33.5, -12, 1], [34.5, -18, 1.15], [-35, -14, 1.2], [-33, -19, .95], [26, 24.6, .9]].forEach(a => tree(...a));
  site.box(9.5, 3.1, 2.7, 'white', -5.2, .75, 19.6).box(9.5, .25, 2.5, 'ink', -5.2, .5, 19.6).box(2.4, 2.7, 2.6, 'y', 1.3, .35, 19.6).box(.1, 1, 2.2, 'glass', 2.52, 1.7, 19.6);
  for (const x of [-9, -7.8, -6.6, 1.4]) for (const z of [18.5, 20.7]) site.add(new CylinderGeometry(.52, .52, .4, 18), 'ink', x, .42, z, Math.PI / 2, 0, 0, false);
  // insanlar: baretli mühendisler ve ölçüm sehpası
  const man = (p, x, z, r = 0, hat = 'y') => { p.cyl(.24, 1.15, 'ink', x, 0, z, 10, .28, false); p.cyl(.3, .62, 'white', x, .85, z, 10, .24, false); p.add(new SphereGeometry(.2, 12, 10), 'kraft', x, 1.68, z, 0, 0, 0, false); p.add(new SphereGeometry(.25, 14, 8, 0, 6.3, 0, 1.6), hat, x, 1.72, z, 0, 0, 0, false); };
  man(site, 9, 17); man(site, 10.6, 17.6); man(site, -9, 3); man(site, 5.4, -1.2);
  site.cyl(.05, 1.5, 'ink', 7.6, 0, 17.4, 6, .05, false).box(.42, .36, .42, 'red', 7.6, 1.45, 17.4);
  for (const a of [0, 2.1, 4.2]) site.add(new CylinderGeometry(.03, .03, 1.5, 5), 'ink', 7.6 + Math.cos(a) * .3, .7, 17.4 + Math.sin(a) * .3, Math.sin(a) * -.4, 0, Math.cos(a) * .4, false);

  /* ---- raflar ---- */
  const bays = 6, bw = 2.75, lv = [0.25, 2.2, 4.1, 6];
  const boxes = [];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sagBay = { row: 2, bay: 3 };
  [-10, -6, -2].forEach((z, r) => {
    for (let b = 0; b <= bays; b++) for (const dz of [-.55, .55]) site.box(.13, 7.4, .13, 'ink', -18.4 + b * bw, 0, z + dz, 0, false);
    for (let b = 0; b <= bays; b++) for (let k = 0; k < 5; k++) site.add(new BoxGeometry(.05, .05, 1.5), 'ink', -18.4 + b * bw, .8 + k * 1.4, z, k % 2 ? .75 : -.75, 0, 0, false);
    for (let b = 0; b < bays; b++) lv.forEach((y, l) => {
      const bad = r === sagBay.row && b === sagBay.bay && l > 0;
      if (l && !bad) for (const dz of [-.55, .55]) site.box(bw - .13, .16, .09, 'y', -18.4 + (b + .5) * bw, y - .16, z + dz, 0, false);
      for (const s of [-.62, .62]) { if (!bad && rnd() < .16) continue; const h = .95 + rnd() * .55; boxes.push({ x: -18.4 + (b + .5) * bw + s, y, z, h, bad, l, c: rnd() }); }
    });
  });
  const boxMesh = new InstancedMesh(new BoxGeometry(1.08, 1, 1.05), std('#ffffff'), boxes.length); boxMesh.castShadow = boxMesh.receiveShadow = true; scene.add(boxMesh);
  const cA = new Color('#dcc7a0'), cB = new Color('#f1e8d4'), cW = new Color('#ffffff'), cR = new Color('#e2401b'), cc = new Color();
  // aşırı yüklü göz: sarkan kirişler
  const sagX = -18.4 + (sagBay.bay + .5) * bw, sagSeg = 8, sag = new InstancedMesh(new BoxGeometry((bw - .1) / sagSeg + .03, .17, .1), std('#ffffff', { emissive: '#e2401b', emissiveIntensity: 0 }), sagSeg * 2 * 3);
  sag.castShadow = true; scene.add(sag);
  function setRack(s, draw) {
    let i = 0;
    for (const l of [1, 2, 3]) for (const dz of [-.55, .55]) for (let k = 0; k < sagSeg; k++) {
      const u = (k + .5) / sagSeg, y = lv[l] - .08 - Math.sin(u * Math.PI) * s * .34, sl = -Math.cos(u * Math.PI) * s * .34 * Math.PI / bw;
      sag.setMatrixAt(i++, m4.compose(v1.set(sagX - bw / 2 + u * bw, y, -2 + dz), q.setFromEuler(eu.set(0, 0, sl)), one));
    }
    sag.instanceMatrix.needsUpdate = true; sag.material.color.copy(dayCol.y).lerp(dayCol.red, s).lerp(cW, draw * .15); sag.material.emissiveIntensity = s * .25;
    const sc = new Vector3();
    boxes.forEach((b, n) => {
      const d = b.bad ? s * .27 : 0;
      boxMesh.setMatrixAt(n, m4.compose(v1.set(b.x, b.y - d + b.h / 2, b.z), q.identity(), sc.set(1, b.h, 1)));
      cc.copy(cA).lerp(cB, b.c); if (b.bad) cc.lerp(cR, s * .18); boxMesh.setColorAt(n, cc.lerp(cW, draw));
    });
    boxMesh.instanceMatrix.needsUpdate = true; boxMesh.instanceColor.needsUpdate = true;
  }

  /* ---- makineler, pano, trafo ---- */
  const cnc = (x, z) => site.box(3.4, 2.5, 2.2, 'panel', x, 0, z).box(1.7, 1.3, .08, 'glass', x - .35, .8, z + 1.12).box(.5, .9, .14, 'ink', x + 1.2, 1, z + 1.14).box(3.5, .18, 2.3, 'y', x, 2.5, z);
  cnc(6, -6.5); cnc(11.5, -6.5); cnc(17, -6.5);
  site.box(2.2, 4.6, 2, 'panel', 15.6, 0, -1.6).box(2.6, .9, 2.4, 'y', 15.6, 3.2, -1.6).box(3, .7, 2.6, 'ink', 15.6, 0, -1.6);
  site.box(4.6, 1, 1.4, 'panel', 9.6, 0, -1.6).cyl(.42, 3.6, 'mid', 9.6, 1, -1.6, 18);
  for (let i = 0; i < 4; i++) site.box(1.05, 2.5, .8, 'panel', .6 + i * 1.1, 0, -11.2).box(.7, .5, .05, 'ink', .6 + i * 1.1, 1.6, -10.78, 0, false).box(.12, .5, .08, 'red', .95 + i * 1.1, .9, -10.78, 0, false);
  // boya / solvent odası (Ex alan)
  site.box(.2, 2.6, 6.2, 'panel', 9.4, 0, 8.6).box(10.4, 2.6, .2, 'panel', 14.6, 0, 5.6);
  site.cyl(1.35, 3.6, 'white', 13.8, .5, 8.8, 32).add(new SphereGeometry(1.35, 32, 10, 0, 6.3, 0, 1.6), 'white', 13.8, 4.1, 8.8, 0, 0, 0, false).cyl(.2, .8, 'red', 13.8, 5.4, 8.8, 14);
  for (const a of [.8, 2.4, 3.9, 5.5]) site.box(.2, .6, .2, 'ink', 13.8 + Math.cos(a) * 1.1, 0, 8.8 + Math.sin(a) * 1.1, 0, false);
  [[17, 7], [18, 7.3], [17.4, 8.2], [18.4, 8.4], [11, 10.6], [10.7, 7]].forEach(([x, z], i) => site.cyl(.42, 1.15, i % 3 ? 'ink' : 'red', x, 0, z, 18));
  site.done();

  /* ---- ön ve yan duvar, çatı ---- */
  const wf = new Part(); wf.box(2 * L, H, .35, 'white', 0, 0, 0);
  for (let i = 0; i < 3; i++) { const x = -13 + i * 7; wf.box(4.2, 4.6, .2, 'grey', x, 0, .16); for (let k = 1; k < 6; k++) wf.box(4.2, .04, .06, 'mid', x, k * .78, .28, 0, false); }
  wf.box(24, 1.2, .12, 'glass', -5, 6.4, .16).box(7.6, 2.3, .16, 'y', 14.3, 5.5, .2).box(1.4, 2.4, .2, 'ink', 14.4, 0, .16);
  const wallF = wf.done(); wallF.position.z = W;
  const wr = new Part(); wr.box(.35, H, 2 * W, 'white', 0, 0, 0).box(.12, 1.2, 16, 'glass', .16, 6.4, 0).box(.2, 5.2, 5, 'grey', .14, 0, -5); const wallR = wr.done(); wallR.position.x = L;

  const rise = 2.2, ang = Math.atan(rise / W), sl = Math.hypot(rise, W) + .35, rf = new Part();
  for (const s of [-1, 1]) {
    rf.add(new BoxGeometry(2 * L + .9, .28, sl), 'white', 0, rise / 2, s * W / 2, s * ang);
    for (let x = -L; x <= L; x += 1.25) rf.add(new BoxGeometry(.09, .12, sl), 'panel', x, rise / 2 + .2, s * W / 2, s * ang, 0, 0, false);
    for (const x of [-13, -4, 5]) rf.add(new BoxGeometry(1.15, .14, 6.4), 'glass', x + .6, rise / 2 + .24, s * W / 2, s * ang);
  }
  for (const x of [-L, L]) { // üçgen alınlık
    const e = x > 0 ? .17 : -.17, A = [e, 0, W], B = [e, 0, -W], C = [e, rise, 0], g = new BufferGeometry(), n = e > 0 ? 1 : -1;
    g.setAttribute('position', new Float32BufferAttribute(n > 0 ? [...A, ...B, ...C] : [...B, ...A, ...C], 3)); g.setAttribute('normal', new Float32BufferAttribute([n, 0, 0, n, 0, 0, n, 0, 0], 3));
    g.setAttribute('uv', new Float32BufferAttribute([0, 0, 1, 0, .5, 1], 2)); g.setIndex([0, 1, 2]); rf.add(g, 'white', x, 0, 0);
  }
  rf.box(2 * L + 1, .2, .7, 'mid', 0, rise + .02, 0);
  for (const [x, z] of [[-9, 5], [11, -5], [14.5, -5]]) rf.box(2.4, 1.5, 2, 'grey', x, 1.2, z).cyl(.7, .12, 'ink', x, 2.7, z, 20);
  rf.cyl(.55, 4.6, 'panel', 16.5, 1, 6, 22).cyl(.62, .3, 'red', 16.5, 5.6, 6, 22);
  const roof = rf.done(); roof.position.y = H;

  /* ---- vinç ve forklift ---- */
  const ra = new Part(); ra.box(17, .5, .4, 'y', 11.2, 6.6, -10.6).box(17, .5, .4, 'y', 11.2, 6.6, 1.6);
  for (const x of [3, 11.2, 19.4]) for (const z of [-10.6, 1.6]) ra.box(.4, 6.6, .4, 'mid', x, 0, z); ra.done();
  const cr = new Part(); cr.box(.6, .85, 12.8, 'y', -.5, 7.1, -4.5).box(.6, .85, 12.8, 'y', .7, 7.1, -4.5); const crane = cr.done();
  const ho = new Part(); ho.box(1.9, .7, 1.3, 'ink', .1, 7.9, 0).cyl(.04, 3.4, 'ink', -.2, 4.5, 0, 6, .04, false).cyl(.04, 3.4, 'ink', .4, 4.5, 0, 6, .04, false).box(.8, .5, .5, 'red', .1, 4.1, 0).box(2.6, .9, 1.3, 'mid', .1, 2.6, 0).cyl(.03, .7, 'ink', .1, 3.5, 0, 6, .03, false); const hook = ho.done(); crane.add(hook);
  const fk = new Part(); fk.box(1.9, .8, 1.15, 'y', 0, .3, 0).box(.7, .7, 1.1, 'ink', -.75, .75, 0).box(.1, 2.9, .1, 'ink', 1.05, .2, .38).box(.1, 2.9, .1, 'ink', 1.05, .2, -.38).box(1.2, .08, .14, 'mid', 1.7, .55, .3).box(1.2, .08, .14, 'mid', 1.7, .55, -.3)
    .box(1.05, .06, 1.1, 'ink', -.1, 2.25, 0).box(.07, 1.2, .07, 'ink', .4, 1.1, .5, 0, false).box(.07, 1.2, .07, 'ink', .4, 1.1, -.5, 0, false).box(.07, 1.2, .07, 'ink', -.6, 1.1, .5, 0, false).box(.07, 1.2, .07, 'ink', -.6, 1.1, -.5, 0, false).box(1.1, 1, 1, 'kraft', 1.75, .63, 0);
  for (const x of [-.65, .65]) for (const z of [-.55, .55]) fk.add(new CylinderGeometry(.32, .32, .24, 16), 'ink', x, .32, z, Math.PI / 2, 0, 0, false);
  man(fk, -.1, 0); const fork = fk.done(); fork.position.set(-6, 0, 3.1);

  /* ---- elektrik hatları: ışıyan kablolar ---- */
  const wire = new MeshBasicMaterial({ color: '#ffd23c', transparent: true, opacity: 0 }), lamp = new MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: 0 });
  const wg = [], lg = [], runs = [];
  const run = (...p) => { let len = 0; for (let i = 1; i < p.length; i++) { const a = new Vector3(...p[i - 1]), b = new Vector3(...p[i]), d = b.clone().sub(a), g = new BoxGeometry(Math.abs(d.x) + .15, Math.abs(d.y) + .15, Math.abs(d.z) + .15); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); wg.push(g); len += d.length(); } runs.push({ p: p.map(a => new Vector3(...a)), len }); };
  const Y = 6.2, Zb = -11.4;
  run([.6, 2.5, Zb], [.6, Y + 1.6, Zb], [-19, Y + 1.6, Zb], [-19, Y + 1.6, 3.2], [-2, Y + 1.6, 3.2]);
  run([1.7, 2.5, Zb], [1.7, Y, Zb], [6, Y, Zb], [6, Y, -6.5], [6, 2.7, -6.5]);
  run([2.8, 2.5, Zb], [2.8, Y - .3, Zb], [11.5, Y - .3, Zb], [11.5, Y - .3, -6.5], [11.5, 2.7, -6.5]);
  run([3.9, 2.5, Zb], [3.9, Y - .6, Zb], [17, Y - .6, Zb], [17, Y - .6, -6.5], [17, 2.7, -6.5]);
  run([3.9, 3.4, Zb], [19.6, 3.4, Zb], [19.6, 3.4, 5.2], [13.8, 3.4, 5.2], [13.8, 3.4, 7.4]);
  run([.6, .06, -10.4], [.6, .06, 6.6], [-15, .06, 6.6]); run([.6, .06, 6.6], [8.6, .06, 6.6]);
  for (const x of [-16, -10, -4]) for (const z of [-8, -4, 3.2]) { const g = new BoxGeometry(2.2, .1, .22); g.translate(x, 7.7, z); lg.push(g); }
  for (const x of [6, 11.5, 17]) { const g = new BoxGeometry(2.2, .1, .22); g.translate(x, 5.6, -3.6); lg.push(g); }
  scene.add(new Mesh(mergeGeometries(wg), wire), new Mesh(mergeGeometries(lg), lamp));
  const pulse = new InstancedMesh(new SphereGeometry(.22, 12, 10), new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 }), runs.length * 2); scene.add(pulse);

  /* ---- Faraday kafesi ---- */
  const cage = new MeshBasicMaterial({ color: '#ffcf33', transparent: true, opacity: 0 }), cg = new Group(); scene.add(cg);
  const bar = (a, b, t = .17) => { const A = new Vector3(...a), B = new Vector3(...b), me = new Mesh(new BoxGeometry(t, t, 1), cage), d = B.clone().sub(A); me.position.copy(A); me.lookAt(B); me.userData = { A, d, len: d.length() }; cg.add(me); };
  const ry = z => H + rise * (1 - Math.abs(z) / W) + .42;
  for (let i = 0; i <= 5; i++) { const x = -L + i * 8; bar([x, ry(0), 0], [x, ry(W), W + .2]); bar([x, ry(0), 0], [x, ry(W), -W - .2]); bar([x, ry(W), W + .3], [x, .05, W + .3]); }
  for (const z of [-W, -W / 2, 0, W / 2, W]) bar([-L, ry(z), z], [L, ry(z), z]);
  for (const z of [-4, 4]) bar([L + .3, ry(W), z], [L + .3, .05, z]);
  bar([-L, .05, W + 1.6], [L + 1.6, .05, W + 1.6]); bar([L + 1.6, .05, W + 1.6], [L + 1.6, .05, -W - 1]);
  bar([12, ry(0), 0], [12, ry(0) + 3, 0], .22);
  const bolt = new Group(), boltM = new MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 });
  { let p = [12, ry(0) + 3, 0]; const pts = [[13.2, 18.4, .4], [11.4, 20.6, -.3], [14, 25, .2], [12.6, 26.4, 0], [16, 33, .5], [14.4, 34.6, 0], [18, 46, 0]]; for (const n of pts) { const A = new Vector3(...p), d = new Vector3(...n).sub(A), me = new Mesh(new BoxGeometry(.3, .3, d.length() + .2), boltM); me.position.copy(A).addScaledVector(d, .5); me.lookAt(new Vector3(...n)); bolt.add(me); p = n; } }
  scene.add(bolt);

  /* ---- patlayıcı ortam bölgeleri ---- */
  const zones = [[2.1, .62], [3.7, .34], [5.6, .2]].map(([r, o]) => { const me = new Mesh(new SphereGeometry(r, 48, 24), new MeshBasicMaterial({ color: '#e2401b', transparent: true, opacity: 0, depthWrite: false, side: DoubleSide })); me.position.set(13.8, 4.6, 8.8); me.userData = { r, o }; me.renderOrder = 5; scene.add(me); return me; });

  /* ---- plan ölçüleri ---- */
  const dims = new Group(), dimM = new MeshBasicMaterial({ color: '#1d1b17', transparent: true, opacity: 0 }); let dimT;
  { const g = [], b = (w, d, x, z) => { const q = new BoxGeometry(w, .05, d); q.translate(x, .2, z); g.push(q); };
    b(2 * L, .1, 0, -W - 3); b(.1, 2 * W, L + 3, 0); for (const x of [-L, L]) b(.1, 2, x, -W - 3); for (const z of [-W, W]) b(2, .1, L + 3, z);
    dims.add(new Mesh(mergeGeometries(g), dimM));
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.font = '600 92px Archivo, Arial'; x.fillStyle = '#1d1b17'; x.textAlign = 'center'; x.fillText('40,00 m', 256, 100); x.fillText('24,00 m', 256, 228);
    const tx = new CanvasTexture(c); dimT = new MeshBasicMaterial({ map: tx, transparent: true, opacity: 0 });
    const lb = (v0, X, Z, r) => { const q = new PlaneGeometry(8, 2), uv = q.attributes.uv; for (let i = 0; i < 4; i++) uv.setY(i, v0 + uv.getY(i) * .5); q.rotateX(-Math.PI / 2); q.rotateY(r); const me = new Mesh(q, dimT); me.position.set(X, .3, Z); dims.add(me); };
    lb(.5, 0, -W - 4.3, 0); lb(0, L + 4.4, 0, Math.PI / 2); dims.visible = false; scene.add(dims); }

  /* ---- ışık ---- */
  const hemi = new HemisphereLight('#ffffff', '#ece6d8', 1.75), sun = new DirectionalLight('#fffaf0', 2.5); sun.position.set(-26, 52, 34); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1536 : 3072); Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 40, bottom: -40, near: 5, far: 130 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .06; sun.shadow.radius = 3; scene.add(hemi, sun);
  const pl = [[6, 5.5, -3, 0], [15, 5.5, -3, 0], [-10, 7.6, 2, 0]].map(([x, y, z]) => { const p = new PointLight('#ffd98a', 0, 26, 1.5); p.position.set(x, y, z); scene.add(p); return p; });
  const floor = new Mesh(new PlaneGeometry(400, 400), new ShadowMaterial({ opacity: .2 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.52; floor.receiveShadow = true; scene.add(floor);

  /* ---- bölümler: hedef, yön, yükseklik açısı, çerçeve boyu, mercek ---- */
  const K = [
    { t: [1, 4, 3], az: 36, el: 27, s: 54, f: 24, o: .16, roof: 0, bg: '#ffc800' },
    { t: [-8.5, 3.4, -1], az: 24, el: 17, s: 16, f: 26, roof: 1, rack: 1, bg: '#ffc800', tag: [sagX, 6.9, -1.4], tx: 'Bu göz kaç kg taşır?' },
    { t: [2, 2, -2], az: 16, el: 38, s: 35, f: 26, roof: 1, wire: 1, night: 1, bg: '#12110e', tag: [2.3, 3, -10.8], tx: 'Pano: tek hat şeması yok' },
    { t: [3, 9, 1], az: 44, el: 21, s: 46, f: 30, roof: 0, cage: 1, night: 1, bg: '#12110e', tag: [12, 14.6, 0], tx: 'TS EN 62305-3' },
    { t: [13, 3, 7], az: 22, el: 25, s: 19, f: 28, roof: 1, zone: 1, bg: '#ffc800', tag: [13.8, 6.6, 8.8], tx: 'Bölge 0, 1, 2' },
    { t: [8, 3.6, -2], az: -20, el: 22, s: 20, f: 26, roof: 1, bg: '#ffc800', tag: [11, 8.6, -3], tx: 'Vinç: kontrol raporu?' },
    { t: [-1.5, 0, 1.5], az: 0, el: 89.2, s: 60, f: 12, roof: 1, draw: 1, bg: '#ffffff' },
  ].map(k => ({ roof: 0, rack: 0, wire: 0, night: 0, cage: 0, zone: 0, draw: 0, o: .215, ...k, bgc: new Color(k.bg), tv: new Vector3(...k.t) }));
  const N = K.length, mix = (a, b, t) => a + (b - a) * t, ss = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  const S = {}, tgt = new Vector3(), bg = new Color(), white = new Color('#fff'), inkC = new Color('#1d1b17'), nightEdge = new Color('#8d8570'), pv = new Vector3();
  let vw = 0, vh = 0, cur = -1, want = 0, dirty = true, shadowKey = '', visible = true, theme = '';

  function size() { vw = stage.clientWidth; vh = stage.clientHeight; const mob = vw < 900; renderer.setPixelRatio(Math.min(devicePixelRatio, mob ? 1.75 : 2)); renderer.setSize(vw, vh, false); cam.aspect = vw / vh; dirty = true; }
  function measure() { const mid = innerHeight * .5; let p = 0; for (let i = 0; i < N; i++) { const r = chapters[i].getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { p = i + (mid - r.top) / r.height - .5; break; } if (r.bottom <= mid) p = i + .5; } return Math.max(0, Math.min(N - 1, p)); }
  const put = (o, on) => { o.visible = on > .004; };

  function apply(p, time) {
    const i = Math.min(N - 2, Math.floor(p)), u = calm ? Math.round(p - i) : ss((p - i - .22) / .56), a = K[i], b = K[i + 1];
    for (const k of ['az', 'el', 's', 'f', 'o', 'roof', 'rack', 'wire', 'night', 'cage', 'zone', 'draw']) S[k] = mix(a[k], b[k], u);
    tgt.lerpVectors(a.tv, b.tv, u);
    const mob = vw < 900, asp = vw / vh, sz = S.s * (mob ? Math.max(1, 1.02 / asp) * .92 : Math.max(1, 1.5 / asp));
    cam.fov = S.f; const dist = sz / (2 * Math.tan(S.f * Math.PI / 360)), idle = calm || S.draw > .02 ? 0 : Math.sin(time * .22) * 1.6;
    const az = (S.az + idle) * Math.PI / 180, el = S.el * Math.PI / 180;
    cam.position.set(tgt.x + dist * Math.cos(el) * Math.sin(az), tgt.y + dist * Math.sin(el), tgt.z + dist * Math.cos(el) * Math.cos(az));
    cam.near = Math.max(1, dist - 90); cam.far = dist + 140; cam.lookAt(tgt);
    mob ? cam.setViewOffset(vw, vh, 0, vh * .2, vw, vh) : cam.setViewOffset(vw, vh, -vw * S.o, 0, vw, vh);

    bg.lerpColors(a.bgc, b.bgc, u); root.style.setProperty('--st', '#' + bg.getHexString());
    const th = bg.r + bg.g < .9 ? 'gece' : 'gun'; if (th !== theme) { theme = th; root.dataset.sahne = th; }

    // çatı kalkar, ön duvarlar iner
    const r1 = ss(S.roof * 1.15); roof.position.y = H + r1 * 34; roof.visible = r1 < .97; roof.rotation.z = r1 * .06;
    const w1 = Math.max(.07, 1 - ss(S.roof * 1.4)); wallF.scale.y = w1; wallR.scale.y = w1;
    // çizim modu
    const d = S.draw, n = S.night;
    for (const k in M) M[k].color.copy(dayCol[k]).lerp(white, d * (k === 'y' || k === 'red' ? .15 : k === 'ink' ? .55 : 1));
    edgeMat.color.copy(inkC).lerp(nightEdge, n); edgeMat.opacity = mix(mix(.26, .3, n), 1, d); plateEdge.color.copy(edgeMat.color); plateEdge.opacity = .3 * (1 - d); dimM.opacity = dimT.opacity = ss(d * 2 - 1); dims.visible = d > .5;
    hemi.intensity = mix(mix(1.7, .26, n), 3.4, d); sun.intensity = mix(mix(2.5, .34, n), .5, d);
    hemi.color.set('#ffffff').lerp(cc.set('#8fa4d8'), n); sun.color.set('#fffaf0').lerp(cc.set('#9db4ff'), n);
    floor.material.opacity = mix(.2, 0, Math.max(d, n * .6));
    // elektrik
    wire.opacity = S.wire; lamp.opacity = S.wire; pulse.material.opacity = S.wire; pl.forEach((l, k) => l.intensity = S.wire * (k < 2 ? 120 : 110));
    pulse.visible = S.wire > .02 && !calm;
    if (pulse.visible) { runs.forEach((r, k) => { for (let j = 0; j < 2; j++) { let s = ((time * 6 + k * 5 + j * r.len / 2) % r.len), e = 1; while (e < r.p.length - 1 && s > r.p[e].distanceTo(r.p[e - 1])) { s -= r.p[e].distanceTo(r.p[e - 1]); e++; } v1.copy(r.p[e]).sub(r.p[e - 1]).setLength(s).add(r.p[e - 1]); pulse.setMatrixAt(k * 2 + j, m4.makeTranslation(v1.x, v1.y, v1.z)); } }); pulse.instanceMatrix.needsUpdate = true; }
    // kafes sırayla çizilir
    put(cg, S.cage); cage.opacity = Math.min(1, S.cage * 2);
    if (cg.visible) cg.children.forEach((c, k) => { const g = ss(S.cage * 2.2 - k / cg.children.length * 1.2), { A, d: dd, len } = c.userData; c.scale.z = Math.max(.001, g * len); c.position.copy(A).addScaledVector(dd, g / 2); });
    const ph = (time % 5.5), fl = S.cage > .9 ? (calm ? .8 : Math.exp(-ph * 2.4)) : 0; boltM.opacity = fl; bolt.visible = fl > .02; if (fl) { hemi.intensity += fl * .7; }
    // bölgeler
    zones.forEach((z, k) => { put(z, S.zone); z.material.opacity = z.userData.o * S.zone; const br = calm ? 1 : 1 + Math.sin(time * 1.1 - k * .7) * .025; z.scale.setScalar(Math.max(.01, ss(S.zone * 1.6 - k * .2) * br)); });
    // hareketliler
    const mv = calm || d > .02 ? 0 : time; crane.position.x = 11 + Math.sin(mv * .16) * 5.4; hook.position.z = -4.2 + Math.sin(mv * .23) * 3; const fx = Math.sin(mv * .2 + .5); fork.position.x = -7 + fx * 8.5; fork.rotation.y = Math.cos(mv * .2 + .5) >= 0 ? 0 : Math.PI;
    setRack(ss(S.rack), d);
    // etiket
    const kc = K[Math.round(p)], near = 1 - Math.min(1, Math.abs(p - Math.round(p)) * 3.4);
    if (kc.tag && near > .02) { cam.updateMatrixWorld(); cam.updateProjectionMatrix(); pv.set(...kc.tag).project(cam); if (tag.dataset.t !== kc.tx) { tag.dataset.t = kc.tx; tag.firstElementChild.textContent = kc.tx; } tag.style.opacity = near; const hw = tag.offsetWidth / 2 + 10; tag.style.transform = `translate(${Math.max(hw, Math.min(vw - hw, (pv.x + 1) / 2 * vw))}px,${(1 - pv.y) / 2 * vh}px)`; } else tag.style.opacity = 0;
  }

  let last = 0, t0 = performance.now();
  function frame(now) {
    if (!visible) return; requestAnimationFrame(frame);
    if (now - last < 12) return; const dt = Math.min(.1, (now - last) / 1000); last = now;
    want = measure(); if (cur < 0) cur = want; const k = calm ? 1 : 1 - Math.exp(-dt * 7), prev = cur; cur += (want - cur) * k; if (Math.abs(want - cur) < .0005) cur = want;
    if (calm && !dirty && prev === cur) return;
    apply(cur, calm ? 4.5 : (now - t0) / 1000); dirty = false; cam.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = S.night < .98 || shadowKey !== 'n'; shadowKey = S.night < .98 ? 'g' : 'n';
    renderer.render(scene, cam);
    if (!stage.classList.contains('hazir')) stage.classList.add('hazir');
  }
  size(); new ResizeObserver(size).observe(stage);
  new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !visible) { visible = true; last = performance.now(); requestAnimationFrame(frame); } visible = v; }).observe(story);
  requestAnimationFrame(frame);
}
if (story && canvas) start();
