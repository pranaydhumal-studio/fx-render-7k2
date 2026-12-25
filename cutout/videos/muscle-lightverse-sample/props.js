// Muscle Mistakes — LightEngine detailed gym set, code-built 3D, no external models.
import * as THREE from 'three';
import { lambert, merge, place, roundedBox } from 'cutout';

const M = (c, o) => lambert(c, o);
function box(w, h, d, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(place(new THREE.BoxGeometry(w, h, d), [x, y, z], [0, ry, 0]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function rbox(w, h, d, r, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(place(roundedBox(w, h, d, r), [x, y, z], [0, ry, 0]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function cyl(rt, rb, h, c, x, y, z, seg = 18) {
  const m = new THREE.Mesh(place(new THREE.CylinderGeometry(rt, rb, h, seg), [x, y, z]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function textTex(lines, { w = 512, h = 256, bg = '#14181f', fg = '#ffffff', accent = '#ffd23f' } = {}) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accent; ctx.lineWidth = 10; ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((ln, i) => {
    ctx.fillStyle = i === 0 && lines.length > 1 ? accent : fg;
    let px = ln.length > 16 ? 44 : ln.length > 10 ? 60 : 84;
    ctx.font = `900 ${px}px Montserrat, sans-serif`;
    while (ctx.measureText(ln).width > w - 48 && px > 22) { px -= 4; ctx.font = `900 ${px}px Montserrat, sans-serif`; }
    ctx.fillText(ln, w / 2, h * (i + 1) / (lines.length + 1));
  });
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function sign(lines, w, h, opts) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: textTex(lines, opts) }));
}
function lights(s) {
  s.add(new THREE.HemisphereLight('#ffffff', '#3a4152', 1.7));
  const key = new THREE.DirectionalLight('#fff2dc', 4.0);
  key.position.set(-2.2, 4.4, 3.4); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02;
  key.shadow.camera.left = -7; key.shadow.camera.right = 7; key.shadow.camera.top = 8; key.shadow.camera.bottom = -3;
  s.add(key, key.target); key.target.position.set(0, 1, -1.2);
  const pt = new THREE.PointLight('#ffe2b0', 12, 11, 1.8); pt.position.set(0, 3.7, 0.9); s.add(pt);
  return key;
}
export function dumbbell(scale = 1) {
  const g = new THREE.Group();
  const bar = cyl(0.022, 0.022, 0.34, '#9aa3b2', 0, 0, 0); bar.rotation.z = Math.PI / 2; g.add(bar);
  for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) {
    const plate = cyl(0.11 - i * 0.018, 0.11 - i * 0.018, 0.045, '#20242e', sx * (0.11 + i * 0.05), 0, 0, 24);
    plate.rotation.z = Math.PI / 2; g.add(plate);
    const rim = cyl(0.112 - i * 0.018, 0.112 - i * 0.018, 0.012, '#ffd23f', sx * (0.088 + i * 0.05), 0, 0, 24);
    rim.rotation.z = Math.PI / 2; g.add(rim);
  }
  g.scale.setScalar(scale);
  return g;
}
export function bench(angleDeg = 30) {
  const g = new THREE.Group();
  const a = angleDeg * Math.PI / 180;
  const pad = rbox(0.34, 1.25, 0.09, 0.03, '#c81e2b', 0, 0, 0);
  pad.position.set(0, 0.45 + Math.sin(a) * 0.55, -Math.cos(a) * 0.1);
  pad.rotation.x = -(Math.PI / 2 - a);
  g.add(pad);
  const seat = rbox(0.34, 0.09, 0.42, 0.03, '#c81e2b', 0, 0.44, 0.32); g.add(seat);
  for (const sx of [-1, 1]) {
    g.add(box(0.06, 0.44, 0.06, '#2b303c', sx * 0.14, 0.22, 0.48));
    g.add(box(0.06, 0.44, 0.06, '#2b303c', sx * 0.14, 0.22, 0.14));
    g.add(box(0.06, 0.06, 0.85, '#2b303c', sx * 0.14, 0.05, 0.1));
  }
  g.add(box(0.5, 0.05, 0.08, '#2b303c', 0, 0.03, 0.52));
  g.add(box(0.5, 0.05, 0.08, '#2b303c', 0, 0.03, -0.32));
  return g;
}
export function buildGym(w) {
  const s = w.scene;
  w.sun = lights(s);
  // rubber mat floor tiles
  const tiles = [];
  for (let ix = -5; ix < 5; ix++) for (let iz = -4; iz < 5; iz++)
    tiles.push(place(new THREE.BoxGeometry(0.98, 0.06, 0.98), [ix + 0.5, -0.03, iz + 0.5]));
  const floor = new THREE.Mesh(merge(tiles), M('#2e3442')); floor.receiveShadow = true; s.add(floor);
  const stripe = box(10, 0.065, 0.14, '#ffd23f', 0, -0.028, 1.65); s.add(stripe);
  s.add(box(11, 4.8, 0.3, '#dfe7f2', 0, 2.4, -3.1));            // back wall
  s.add(box(11, 1.05, 0.34, '#14181f', 0, 0.52, -3.08));        // dark wainscot
  s.add(box(0.3, 4.8, 9, '#cdd8ea', -3.9, 2.4, 0.4));
  s.add(box(0.3, 4.8, 9, '#cdd8ea', 3.9, 2.4, 0.4));
  s.add(box(11, 0.25, 9, '#f4f7fc', 0, 4.85, 0.4));             // ceiling
  for (const lx of [-2.2, 0, 2.2]) {                            // ceiling light panels
    const p = box(1.5, 0.06, 0.5, '#ffffff', lx, 4.7, -0.6); s.add(p);
  }
  const board = sign(['MUSCLE MISTAKES', 'FIX THE MISTAKE. GROW THE MUSCLE.'], 3.1, 0.72, { w: 1024, h: 240 });
  board.position.set(0, 3.95, -2.92); s.add(board);
  // mirror wall left with frame + shine streaks
  s.add(box(1.9, 2.2, 0.06, '#8fb6c9', -2.55, 1.95, -2.93));
  s.add(box(2.02, 0.08, 0.08, '#14181f', -2.55, 3.08, -2.92));
  s.add(box(2.02, 0.08, 0.08, '#14181f', -2.55, 0.82, -2.92));
  for (let i = 0; i < 3; i++) { const sh = box(0.16, 1.9, 0.02, '#e8f6ff', -3.05 + i * 0.5, 1.95, -2.89); sh.rotation.z = 0.35; s.add(sh); }
  // dumbbell rack right: 2 tiers, 5 pairs growing
  const rack = new THREE.Group(); rack.position.set(2.45, 0, -2.35); rack.rotation.y = -0.12;
  for (const sx of [-1, 1]) rack.add(box(0.07, 0.85, 0.5, '#2b303c', sx * 0.95, 0.42, 0));
  rack.add(box(2.0, 0.06, 0.44, '#3a4152', 0, 0.82, 0));
  rack.add(box(2.0, 0.06, 0.44, '#3a4152', 0, 0.38, 0.06));
  for (let i = 0; i < 5; i++) {
    const d1 = dumbbell(0.75 + i * 0.13); d1.position.set(-0.76 + i * 0.38, 0.97, 0); rack.add(d1);
    const d2 = dumbbell(0.65 + i * 0.11); d2.position.set(-0.76 + i * 0.38, 0.52, 0.06); rack.add(d2);
  }
  s.add(rack);
  // cable machine far right
  const cable = new THREE.Group(); cable.position.set(3.35, 0, -1.1); cable.rotation.y = -0.5;
  for (const sx of [-1, 1]) cable.add(box(0.09, 2.5, 0.09, '#2b303c', sx * 0.42, 1.25, 0));
  cable.add(box(0.95, 0.12, 0.12, '#2b303c', 0, 2.52, 0));
  for (let i = 0; i < 6; i++) cable.add(box(0.5, 0.09, 0.3, '#14181f', 0, 0.35 + i * 0.11, 0));
  const pulley = cyl(0.11, 0.11, 0.05, '#ffd23f', 0, 2.32, 0.06); pulley.rotation.x = Math.PI / 2; cable.add(pulley);
  cable.add(box(0.025, 1.5, 0.025, '#9aa3b2', 0, 1.6, 0.06));
  cable.add(box(0.5, 0.04, 0.04, '#9aa3b2', 0, 0.85, 0.06));
  s.add(cable);
  // squat rack + barbell left
  const sq = new THREE.Group(); sq.position.set(-3.15, 0, -1.15); sq.rotation.y = 0.45;
  for (const sx of [-1, 1]) { sq.add(box(0.09, 2.3, 0.09, '#2b303c', sx * 0.65, 1.15, 0)); sq.add(box(0.09, 0.07, 0.9, '#2b303c', sx * 0.65, 0.04, 0)); }
  sq.add(box(1.4, 0.09, 0.09, '#2b303c', 0, 2.3, 0));
  const bar = cyl(0.025, 0.025, 2.0, '#9aa3b2', 0, 1.72, 0.05); bar.rotation.z = Math.PI / 2; sq.add(bar);
  for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) {
    const pl = cyl(0.3 - i * 0.05, 0.3 - i * 0.05, 0.06, i ? '#c81e2b' : '#14181f', sx * (0.78 + i * 0.07), 1.72, 0.05, 28);
    pl.rotation.z = Math.PI / 2; sq.add(pl);
  }
  s.add(sq);
  // posters
  const p1 = sign(['NO PAIN', 'NO GAIN'], 0.8, 1.0, { w: 448, h: 544, bg: '#ffd23f', fg: '#14181f', accent: '#c81e2b' });
  p1.position.set(1.55, 2.5, -2.92); s.add(p1);
  const p2 = sign(['UPPER', 'CHEST DAY'], 0.8, 1.0, { w: 448, h: 544, bg: '#c81e2b', fg: '#ffffff', accent: '#ffd23f' });
  p2.position.set(-1.35, 2.55, -2.92); s.add(p2);
  // kettlebell + plates on floor, water bottle, towel on bench-side
  const kb = new THREE.Group(); kb.position.set(-1.7, 0, 0.55);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 16), M('#14181f')); bell.position.y = 0.16; bell.castShadow = true; kb.add(bell);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.028, 10, 20, Math.PI), M('#2b303c')); handle.position.y = 0.3; kb.add(handle);
  s.add(kb);
  for (let i = 0; i < 3; i++) { const pl = cyl(0.26 - i * 0.04, 0.26 - i * 0.04, 0.05, '#20242e', 1.85, 0.03 + i * 0.055, 0.7, 28); s.add(pl); }
  const bottle = cyl(0.05, 0.055, 0.26, '#2470c9', 1.15, 0.13, 0.95); s.add(bottle);
  s.add(cyl(0.025, 0.025, 0.06, '#ffd23f', 1.15, 0.29, 0.95));
  return {};
}
