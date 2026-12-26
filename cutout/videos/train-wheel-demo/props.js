// Detailed railway station + train bogie set for LightEngine demo (code-built 3D, no external models).
import * as THREE from 'three';
import { addDaylight, contactShadow, fitSun, lambert, makeSky, merge, PALETTE, place, roundedBox } from 'cutout';

const M = (c, o) => lambert(c, o);
function box(w, h, d, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(place(new THREE.BoxGeometry(w, h, d), [x, y, z], [0, ry, 0]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function rbox(w, h, d, r, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(place(roundedBox(w, h, d, r), [x, y, z], [0, ry, 0]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function cyl(rt, rb, h, c, x, y, z, rx = 0, rz = 0, seg = 20) {
  const m = new THREE.Mesh(place(new THREE.CylinderGeometry(rt, rb, h, seg), [x, y, z], [rx, 0, rz]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function textTex(lines, { w = 512, h = 160, bg = '#123a6d', fg = '#ffffff', accent = '#ffd23f' } = {}) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accent; ctx.lineWidth = 8; ctx.strokeRect(6, 6, w - 12, h - 12);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((ln, i) => {
    ctx.fillStyle = i === 0 && lines.length > 1 ? accent : fg;
    let px = 84; ctx.font = `900 ${px}px Montserrat, sans-serif`;
    while (ctx.measureText(ln).width > w - 50 && px > 24) { px -= 4; ctx.font = `900 ${px}px Montserrat, sans-serif`; }
    ctx.fillText(ln, w / 2, h * (i + 1) / (lines.length + 1));
  });
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function sign(lines, w, h, opts) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: textTex(lines, opts) }));
}

/** One train wheel: tyre disc, hub, spokes, flange ring (inner lip). Highlight: 'flange'|'cone'|null */
function wheel(x, highlight) {
  const g = new THREE.Group();
  const steel = '#3a4149', dark = '#23272e';
  const tyre = cyl(0.55, 0.55, 0.14, steel, 0, 0, 0, Math.PI / 2, 0, 36); g.add(tyre);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.055, 10, 40), M('#59626e'));
  rim.castShadow = true; rim.position.z = 0.07; g.add(rim);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    const sp = box(0.11, 0.82, 0.06, dark, 0, 0, 0.075);
    sp.rotation.z = a; g.add(sp);
  }
  g.add(cyl(0.17, 0.17, 0.2, '#6b7480', 0, 0, 0.03, Math.PI / 2, 0, 24));       // hub
  g.add(cyl(0.07, 0.07, 0.26, '#22262c', 0, 0, 0.05, Math.PI / 2, 0, 16));       // axle cap
  // flange: the round lip, slightly bigger radius, on inner face (shown front for readability)
  const flMat = highlight === 'flange'
    ? new THREE.MeshBasicMaterial({ color: '#ffd23f' }) : M('#2c3138');
  const flange = new THREE.Mesh(new THREE.TorusGeometry(0.585, 0.045, 10, 44), flMat);
  flange.position.z = 0.1; flange.castShadow = true; g.add(flange);
  if (highlight === 'cone') {  // cone tread band across tyre face
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.05, 10, 44),
      new THREE.MeshBasicMaterial({ color: '#ffd23f' }));
    band.position.z = 0.09; g.add(band);
  }
  g.position.set(x, -0.34, -2.55);
  return g;
}

/** Station: platform, tracks, coach with bogie, sign board, bench, lamp, chai stall, poles, sky. */
export function buildStation(w, { highlight = null, board = ['STATION', 'PLATFORM 1'] } = {}) {
  const s = w.scene;
  const dl = addDaylight(s, { dir: [0.45, 0.75, 0.85], hemi: 0.6 });
  w.sun = dl.sun; fitSun(dl.sun, [0, -1], 10);
  s.add(makeSky({}));
  // distant buildings + trees (depth layer)
  for (let i = 0; i < 6; i++)
    s.add(box(3.2, 3 + (i % 3) * 1.6, 2.4, ['#9db8d2', '#b7c9dc', '#8aa8c4'][i % 3], -13 + i * 5.2, 1.2 + (i % 3) * 0.8, -17 - (i % 2) * 3));
  for (const x of [-8.5, 8.8, -5.5, 6.2]) {
    s.add(cyl(0.09, 0.13, 1.4, '#6b4a2f', x, 0.2, -9.5));
    const blob = new THREE.Mesh(new THREE.SphereGeometry(1.05, 14, 10), M('#3e9e4f'));
    blob.position.set(x, 1.7, -9.5); blob.castShadow = true; s.add(blob);
  }
  // track bed + sleepers + rails
  s.add(box(26, 0.25, 3.4, '#5c554c', 0, -1.05, -2.9));
  const sleepers = [];
  for (let x = -9; x <= 9; x += 0.62) sleepers.push(place(new THREE.BoxGeometry(0.34, 0.09, 2.3), [x, -0.9, -2.9]));
  const sl = new THREE.Mesh(merge(sleepers), M('#4a3826')); sl.receiveShadow = true; s.add(sl);
  for (const z of [-2.35, -3.45]) {
    const rail = box(26, 0.13, 0.09, '#c8ccd2', 0, -0.82, z); rail.castShadow = false; s.add(rail);
    s.add(box(26, 0.05, 0.2, '#7d838c', 0, -0.9, z));
  }
  // platform (characters stand y=0) + edge stripe + tiles
  s.add(box(26, 1.0, 5.6, '#b9b2a4', 0, -1.05, 1.35));  // platform top y=-0.55, bogie visible over edge
  s.add(box(26, 0.06, 0.5, '#ffd23f', 0, -0.52, -1.15));
  s.add(box(26, 0.06, 0.16, '#ffffff', 0, -0.52, -0.78));
  for (let x = -6; x <= 6; x += 1.2) s.add(box(0.05, 0.02, 5.2, '#9d968a', x, -0.54, 1.4));
  // ---- train coach (side facing camera), bogie wheels below ----
  const coach = new THREE.Group();
  coach.add(rbox(11.5, 2.15, 1.7, 0.12, '#2456a6', 0, 1.85, -3.35));            // body blue
  coach.add(box(11.5, 0.5, 1.74, '#ffd23f', 0, 1.05, -3.35));                    // yellow band
  coach.add(rbox(11.7, 0.34, 1.9, 0.14, '#d7dde6', 0, 3.05, -3.35));             // roof
  coach.add(box(11.5, 0.34, 1.72, '#173a6e', 0, 0.68, -3.35));                   // skirt
  for (let i = 0; i < 7; i++) {                                                  // windows with bars
    const x = -4.5 + i * 1.5;
    coach.add(rbox(0.95, 0.95, 0.08, 0.06, '#bfe3ff', x, 2.2, -2.47));
    coach.add(box(1.05, 0.08, 0.1, '#e8eef5', x, 2.72, -2.47));
    coach.add(box(1.05, 0.08, 0.1, '#e8eef5', x, 1.68, -2.47));
    for (let b = -1; b <= 1; b++) coach.add(box(0.045, 0.95, 0.05, '#5a6672', x + b * 0.3, 2.2, -2.42));
  }
  for (const x of [-5.35, 5.35]) {                                               // doors
    coach.add(rbox(0.85, 1.95, 0.09, 0.05, '#1c4480', x, 1.78, -2.47));
    coach.add(box(0.05, 1.7, 0.05, '#ffd23f', x, 1.78, -2.4));
    coach.add(box(0.7, 0.09, 0.3, '#8a929c', x, 0.72, -2.35));                   // step
  }
  const dest = sign(['EXPRESS'], 1.7, 0.42, { w: 640, h: 160, bg: '#ffffff', fg: '#123a6d', accent: '#e3262b' });
  dest.position.set(0, 2.95, -2.44); coach.add(dest);
  // bogie: frame, springs, axle, two big wheels (hero prop right side)
  coach.add(box(3.6, 0.34, 0.5, '#23272e', 1.55, 0.32, -2.75));
  for (const x of [0.45, 2.65]) for (let i = 0; i < 3; i++)
    coach.add(cyl(0.13, 0.13, 0.1, '#59626e', x - 0.16 + i * 0.16, 0.08, -2.6, 0, 0, 12));
  const axleMat = highlight === 'axle' ? new THREE.MeshBasicMaterial({ color: '#ffd23f' }) : M('#454c55');
  const axle = new THREE.Mesh(place(new THREE.CylinderGeometry(0.09, 0.09, 2.2, 14), [1.55, -0.34, -2.55], [0, 0, Math.PI / 2]), axleMat);
  axle.castShadow = true; coach.add(axle);
  coach.add(wheel(0.45, highlight));
  coach.add(wheel(2.65, highlight));
  coach.add(wheel(-3.4, null)); coach.add(wheel(-5.2, null));                    // far bogie hint
  coach.add(box(2.6, 0.3, 0.5, '#23272e', -4.3, 0.32, -2.75));
  const sh = contactShadow(12, 2.6, { strength: 0.4 }); sh.position.set(0, -0.88, -2.9); coach.add(sh);
  coach.position.set(1.45, 0, 0.55);  // bogie wheels clear of platform edge, readable
  s.add(coach);
  // station board on poles (uncropped, left)
  for (const x of [-2.5, -0.66]) s.add(cyl(0.06, 0.06, 3.1, '#37404a', x, 1.0, -1.15));
  const bd = sign(board, 1.85, 0.64, { w: 768, h: 264 });
  bd.position.set(-1.58, 2.3, -1.12); s.add(bd);
  s.add(box(1.95, 0.74, 0.07, '#0e2c52', -1.58, 2.3, -1.18));
  // bench + suitcase (left foreground dressing)
  for (let i = 0; i < 3; i++) s.add(box(1.7, 0.07, 0.16, '#8a5a33', -2.9, -0.07, 0.55 + i * 0.2));
  for (const x of [-3.6, -2.2]) s.add(box(0.09, 0.48, 0.55, '#37404a', x, -0.31, 0.75));
  s.add(rbox(0.5, 0.62, 0.22, 0.05, '#c23b2e', -2.75, -0.24, 0.3));
  s.add(box(0.26, 0.06, 0.06, '#5a2d20', -2.75, 0.11, 0.3));
  // lamp post right + chai stall far right
  s.add(cyl(0.055, 0.075, 3.3, '#2e6b4f', 3.6, 1.1, -0.9));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10),
    new THREE.MeshBasicMaterial({ color: '#fff3b0' }));
  lamp.position.set(3.6, 2.87, -0.9); s.add(lamp);
  s.add(box(1.5, 1.05, 0.8, '#e8e0cc', 4.7, -0.02, 0.4));
  s.add(box(1.7, 0.09, 1.0, '#c23b2e', 4.7, 0.77, 0.4));
  for (const x of [4.05, 5.35]) s.add(cyl(0.04, 0.04, 1.3, '#6b4a2f', x, 0.1, 0.75));
  const chai = sign(['CHAI'], 0.9, 0.34, { w: 384, h: 144, bg: '#c23b2e', fg: '#ffffff', accent: '#ffd23f' });
  chai.position.set(4.7, 0.5, 0.82); s.add(chai);
  s.add(cyl(0.16, 0.13, 0.34, '#c8ccd2', 4.45, 0.67, 0.55));                    // kettle
  // overhead wire poles + wires
  for (const x of [-6.5, 6.5]) {
    s.add(cyl(0.07, 0.09, 5.6, '#59626e', x, 1.9, -4.6));
    s.add(box(1.7, 0.09, 0.09, '#59626e', x, 4.55, -4.6));
  }
  for (const y of [4.55, 4.2]) s.add(box(15, 0.025, 0.025, '#2c3138', 0, y, -4.6));
  return { coach };
}
