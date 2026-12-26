// Multi-place plane-window set for LightEngine demo V2 (NASA grammar: animated panes/arrows/fog refs returned) (code-built 3D, no external models).
// Places: cabin | cross (exploded 3-pane cross-section) | terminal | runway | wing.
// highlight: 'hole' | 'panes' | 'middle' | 'pressure' | 'fog' | null
import * as THREE from 'three';
import { addDaylight, contactShadow, fitSun, lambert, makeSky, merge, place, roundedBox } from 'cutout';

const M = (c, o) => lambert(c, o);
const BASIC = (c, o = {}) => new THREE.MeshBasicMaterial({ color: c, ...o });
function box(w, h, d, c, x, y, z, ry = 0, rz = 0) {
  const m = new THREE.Mesh(place(new THREE.BoxGeometry(w, h, d), [x, y, z], [0, ry, rz]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function rbox(w, h, d, r, c, x, y, z, ry = 0, rz = 0) {
  const m = new THREE.Mesh(place(roundedBox(w, h, d, r), [x, y, z], [0, ry, rz]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function cyl(rt, rb, h, c, x, y, z, rx = 0, rz = 0, seg = 20) {
  const m = new THREE.Mesh(place(new THREE.CylinderGeometry(rt, rb, h, seg), [x, y, z], [rx, 0, rz]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function ball(r, c, x, y, z, sx = 1, sy = 1, sz = 1, basic = false) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), basic ? BASIC(c) : M(c));
  m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; return m;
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
function boardSign(s, board, x = -0.95, y = 2.42, z = -1.35) {
  for (const px of [x - 0.72, x + 0.72]) s.add(cyl(0.05, 0.05, 3.0, '#37404a', px, 0.95, z - 0.06));
  const bd = sign(board, 1.7, 0.6, { w: 768, h: 272 });
  bd.position.set(x, y, z); s.add(bd);
  s.add(box(1.8, 0.7, 0.07, '#0e2c52', x, y, z - 0.06));
}
function cloud(s, x, y, z, sc = 1) {
  for (const [dx, dy, r] of [[-0.55, 0, 0.42], [0, 0.16, 0.55], [0.55, 0, 0.44], [0.1, -0.14, 0.5]])
    s.add(ball(r * sc, '#ffffff', x + dx * sc, y + dy * sc, z, 1.25, 0.72, 0.7, true));
}
function arrow(s, x, y, z, len = 0.85, c = '#ffd23f') {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, len, 10), BASIC(c));
  shaft.rotation.z = Math.PI / 2; g.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 12), BASIC(c));
  head.rotation.z = -Math.PI / 2; head.position.x = len / 2 + 0.16; g.add(head);
  g.position.set(x, y, z); s.add(g); return g;
}
/** One oval window pane: translucent glass + frame ring. hl = yellow frame. */
function pane(s, x, y, z, sc, hl, glass = '#bfe3ff') {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.62 * sc, 36),
    BASIC(glass, { transparent: true, opacity: 0.42, side: THREE.DoubleSide }));
  disc.scale.set(1, 1.28, 1); g.add(disc);
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.62 * sc, 0.075 * sc, 10, 44),
    hl ? BASIC('#ffd23f') : M('#e8eef5'));
  frame.position.z = 0.02; frame.scale.set(1, 1.28, 1); frame.castShadow = true; g.add(frame);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.52 * sc, 0.028 * sc, 8, 40), M('#9fb4c8'));
  rim.position.z = 0.03; rim.scale.set(1, 1.28, 1); g.add(rim);
  s.add(g); return g;
}
/** Bleed hole: dark dot + yellow ring (+ pointer arrow when big). */
function bleedHole(s, x, y, z, big = false) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const dot = new THREE.Mesh(new THREE.CircleGeometry(big ? 0.085 : 0.06, 20), BASIC('#1c2733'));
  g.add(dot);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(big ? 0.17 : 0.12, 0.035, 8, 28), BASIC('#ffd23f'));
  ring.position.z = 0.01; g.add(ring);
  s.add(g);
  if (big) { const a = arrow(s, x - 0.62, y - 0.42, z + 0.05, 0.55); a.rotation.z = 0.65; }
  return g;
}
function wingShape(s, x, y, z, sc = 1, rz = -0.16) {
  const g = new THREE.Group();
  g.add(rbox(2.9 * sc, 0.16 * sc, 0.95 * sc, 0.06, '#c8d2dc', 0, 0, 0, 0, rz));
  g.add(box(2.9 * sc, 0.05 * sc, 0.3 * sc, '#2456a6', 0, -0.05 * sc, 0.3 * sc, 0, rz));
  const tip = box(0.16 * sc, 0.62 * sc, 0.7 * sc, '#e3262b', 1.42 * sc, 0.3 * sc, 0, 0, rz - 0.25); g.add(tip);
  const eng = cyl(0.34 * sc, 0.38 * sc, 0.95 * sc, '#e8eef5', -0.55 * sc, -0.42 * sc, 0.25 * sc, Math.PI / 2, 0, 24); g.add(eng);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.28 * sc, 24), BASIC('#23272e'));
  mouth.position.set(-0.55 * sc, -0.42 * sc, 0.74 * sc); g.add(mouth);
  g.position.set(x, y, z); s.add(g); return g;
}
function seat(s, x, z, c = '#2456a6') {
  const g = new THREE.Group();
  g.add(rbox(0.95, 1.25, 0.28, 0.1, c, 0, 0.25, 0));
  g.add(rbox(0.7, 0.34, 0.32, 0.09, '#173a6e', 0, 0.95, 0));                 // headrest
  g.add(rbox(0.95, 0.22, 0.85, 0.08, c, 0, -0.38, 0.42));                    // cushion
  g.add(box(0.14, 0.12, 0.7, '#37404a', -0.55, -0.05, 0.4));                  // armrests
  g.add(box(0.14, 0.12, 0.7, '#37404a', 0.55, -0.05, 0.4));
  g.add(box(0.6, 0.42, 0.06, '#d7dde6', 0, 0.35, 0.17));                      // tray table
  g.position.set(x, -0.05, z); s.add(g);
}
function suitcase(s, x, z, c) {
  s.add(rbox(0.52, 0.68, 0.24, 0.06, c, x, -0.2, z));
  s.add(box(0.28, 0.06, 0.06, '#37404a', x, 0.18, z));
  s.add(box(0.52, 0.08, 0.26, '#ffffff', x, -0.2, z));
}

function buildCabin(s, { highlight, board }) {
  s.add(box(16, 6.5, 0.3, '#f2e8d5', 0, 1.6, -3.25));                        // cabin wall
  for (let x = -6; x <= 6; x += 2) s.add(box(0.06, 6.5, 0.34, '#e0d2b8', x, 1.6, -3.22));
  s.add(box(16, 0.35, 6, '#7a4a6e', 0, -0.73, 0.4));                         // carpet floor top -0.55
  s.add(box(1.05, 0.04, 6, '#e8c766', -0.4, -0.54, 0.4));                    // aisle stripe
  // hero window with sky + wing outside
  s.add(rbox(2.5, 3.1, 0.18, 0.3, '#8fd0ff', 1.02, 1.32, -3.05));
  cloud(s, 0.45, 2.25, -2.92, 0.8); cloud(s, 1.75, 1.8, -2.92, 0.6);
  s.add(ball(0.28, '#fff3b0', 1.85, 2.52, -2.92, 1, 1, 0.4, true));            // sun
  wingShape(s, 1.1, 0.3, -2.88, 0.85);
  pane(s, 1.02, 1.32, -2.82, 1.5, highlight === 'panes');
  bleedHole(s, 1.28, 0.66, -2.74, highlight === 'hole' || highlight === 'fog');
  const fogBlobs = [];
  if (highlight === 'fog') {                                                 // dhund blobs + sparkle clear
    for (const [x, y, r] of [[0.45, 0.85, 0.32], [1.6, 0.72, 0.28], [1.0, 2.15, 0.26]]) {
      const b = ball(r, '#ffffff', x, y, -2.7, 1.3, 0.75, 0.35, true); s.add(b); fogBlobs.push(b);
    }
    for (const [x, y] of [[0.35, 1.9], [1.72, 1.3], [1.02, 1.6]])
      s.add(ball(0.07, '#ffd23f', x, y, -2.66, 1, 1, 0.5, true));
  }
  // small side windows left
  for (const x of [-3.6, -5.3]) {
    s.add(rbox(1.05, 1.5, 0.16, 0.24, '#8fd0ff', x, 1.5, -3.08));
    cloud(s, x, 1.7, -2.98, 0.45);
    pane(s, x, 1.5, -2.9, 0.72, false);
  }
  // overhead bins + reading lights
  s.add(rbox(13, 0.85, 1.1, 0.22, '#e8eef5', 0, 3.55, -2.75));
  for (let x = -5.4; x <= 5.4; x += 1.8) s.add(box(0.06, 0.7, 0.06, '#b9c6d4', x, 3.55, -2.18));
  for (let x = -4.5; x <= 4.5; x += 1.5) s.add(ball(0.07, '#fff3b0', x, 3.08, -2.5, 1, 1, 0.6, true));
  seat(s, -2.75, -1.3); seat(s, 2.55, -1.2, '#c23b2e');
  suitcase(s, -2.35, -0.35, '#e86a17');
  boardSign(s, board);
  return { fogBlobs };
}
function buildCross(s, { highlight, board }) {
  s.add(makeSky({}));
  s.add(box(18, 0.35, 7, '#cfd8e2', 0, -0.73, 0.2));                         // lab floor
  s.add(box(18, 0.05, 0.5, '#2456a6', 0, -0.54, -1.5));
  s.add(rbox(4.4, 3.9, 0.18, 0.25, '#8fd0ff', 0.95, 1.45, -3.35));            // sky backdrop panel
  cloud(s, 0.1, 2.65, -3.2, 0.75); cloud(s, 2.0, 2.25, -3.2, 0.58);
  s.add(ball(0.3, '#fff3b0', 2.45, 2.95, -3.2, 1, 1, 0.4, true));
  wingShape(s, 1.1, -0.05, -3.15, 0.88);
  // exploded 3 panes: BAHAR (back-top) / BEECH (middle, hole) / ANDAR (front-low)
  const P = [[1.62, 1.95, -2.75, 'BAHAR'], [1.0, 1.42, -2.35, 'BEECH'], [0.38, 0.9, -1.95, 'ANDAR']];
  const paneGroups = [];
  P.forEach(([x, y, z, label], i) => {
    const hl = highlight === 'panes' || (highlight !== 'panes' && i === 1 && ['middle', 'hole', 'pressure'].includes(highlight));
    paneGroups.push(pane(s, x, y, z, 1.02, hl));
    const tag = sign([label], 0.78, 0.26, { w: 384, h: 128, bg: i === 1 ? '#c23b2e' : '#123a6d', fg: '#ffffff', accent: '#ffd23f' });
    tag.position.set(x + 0.78, y - 0.66, z + 0.1); s.add(tag);
    s.add(cyl(0.035, 0.035, y + 0.55, '#59626e', x, (y - 0.55) / 2 - 0.28, z - 0.12)); // stand pole
  });
  // dashed connectors between panes
  for (let i = 0; i < 3; i++) s.add(ball(0.045, '#37404a', 1.45 - i * 0.22, 1.78 - i * 0.18, -2.6 + i * 0.14, 1, 1, 1, true));
  const hole = bleedHole(s, 1.0, 0.82, -2.24, true);
  const arrows = [];
  if (highlight === 'pressure') {
    for (const y of [2.3, 1.72, 1.14]) arrows.push(arrow(s, -0.38, y, -1.85, 0.75));
    const t = sign(['DABAV'], 0.95, 0.32, { w: 384, h: 128, bg: '#e86a17', fg: '#ffffff', accent: '#ffffff' });
    t.position.set(-0.38, 2.78, -1.8); s.add(t);
  }
  boardSign(s, board);
  return { paneGroups, hole, arrows, paneBase: P.map(([x, y, z]) => [x, y, z]) };
}
function buildTerminal(s, { board }) {
  s.add(makeSky({}));
  s.add(box(20, 0.35, 8, '#d9dee6', 0, -0.73, 0.2));                         // shiny floor
  for (let x = -7; x <= 7; x += 1.75) s.add(box(0.05, 0.02, 7.6, '#b9c6d4', x, -0.55, 0.2));
  // glass wall + plane tail/wing outside
  s.add(box(18, 5.6, 0.18, '#a8d8f5', 0, 2.1, -3.6));
  for (let x = -7.5; x <= 7.5; x += 2.5) s.add(box(0.14, 5.6, 0.24, '#59626e', x, 2.1, -3.55));
  s.add(box(18, 0.18, 0.24, '#59626e', 0, 3.4, -3.55));
  const tail = box(0.28, 2.6, 1.5, '#2456a6', 2.35, 2.5, -3.45, 0, -0.32); s.add(tail);
  s.add(box(0.3, 0.7, 1.52, '#e3262b', 2.73, 3.55, -3.45, 0, -0.32));
  wingShape(s, 1.25, 0.55, -3.4, 1.05);
  cloud(s, -3.5, 3.6, -3.5, 0.9);
  // check-in counter + suitcases + plant + pillar
  s.add(rbox(2.3, 1.05, 0.8, 0.08, '#123a6d', -3.05, 0.0, -1.85));
  s.add(box(2.3, 0.16, 0.84, '#ffd23f', -3.05, 0.6, -1.85));
  const ck = sign(['CHECK-IN'], 1.5, 0.36, { w: 640, h: 160, bg: '#ffffff', fg: '#123a6d', accent: '#e3262b' });
  ck.position.set(-3.05, 0.05, -1.43); s.add(ck);
  suitcase(s, -2.15, -1.25, '#c23b2e'); suitcase(s, -4.05, -1.2, '#2e7d5b');
  for (const x of [-6.2, 6.2]) { s.add(cyl(0.24, 0.28, 5.4, '#e8eef5', x, 2.1, -2.2)); }
  s.add(cyl(0.34, 0.26, 0.55, '#c23b2e', 4.35, -0.28, -0.7));
  s.add(ball(0.52, '#3e9e4f', 4.35, 0.45, -0.7, 1, 1.15, 1));
  s.add(box(14, 0.3, 0.5, '#37404a', 0, 4.35, -1.6));                        // ceiling beam
  boardSign(s, board);
}
function buildRunway(s, { board }) {
  s.add(makeSky({}));
  for (const [x, y, sc] of [[-6, 4.2, 1.1], [5.5, 4.6, 0.9], [0, 5.2, 0.7]]) cloud(s, x, y, -12, sc);
  s.add(box(30, 0.35, 10, '#4a5058', 0, -0.73, -1));                         // tarmac
  for (let x = -9; x <= 9; x += 2.2) s.add(box(1.3, 0.03, 0.28, '#ffffff', x, -0.55, 0.9));
  s.add(box(30, 0.03, 0.22, '#ffd23f', 0, -0.55, -0.6));
  // plane side: fuselage, stripe, windows, nose, tail, wing, engine, gear
  const fus = cyl(1.18, 1.18, 11.5, '#f4f7fa', 0.6, 2.0, -3.9, 0, Math.PI / 2, 28); s.add(fus);
  s.add(ball(1.18, '#f4f7fa', 6.35, 2.0, -3.9, 1.25, 1, 1));                 // nose
  s.add(box(11.5, 0.34, 0.1, '#2456a6', 0.6, 1.62, -2.78));
  for (let i = 0; i < 9; i++) s.add(rbox(0.42, 0.52, 0.08, 0.14, '#8fd0ff', -3.6 + i * 1.05, 2.35, -2.76));
  for (const x of [-4.9, 5.2]) s.add(rbox(0.62, 1.5, 0.09, 0.2, '#d7dde6', x, 2.0, -2.74)); // doors
  const tail = box(0.3, 2.7, 1.7, '#2456a6', -5.35, 3.9, -3.9, 0, 0.38); s.add(tail);
  s.add(box(0.32, 0.8, 1.72, '#e3262b', -5.95, 5.0, -3.9, 0, 0.38));
  wingShape(s, 1.6, 1.05, -2.9, 1.5);
  for (const x of [-2.6, 2.2, 5.4]) {                                        // landing gear
    s.add(cyl(0.07, 0.07, 0.95, '#59626e', x, 0.35, -3.2));
    s.add(cyl(0.3, 0.3, 0.22, '#23272e', x, -0.28, -3.2, Math.PI / 2, 0, 20));
  }
  const sh = contactShadow(13, 3, { strength: 0.35 }); sh.position.set(0.6, -0.54, -3.4); s.add(sh);
  for (const x of [-3.4, 3.9]) {                                             // cones
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.62, 14), M('#e86a17'));
    cone.position.set(x, -0.24, -0.9); cone.castShadow = true; s.add(cone);
    s.add(box(0.5, 0.07, 0.5, '#e86a17', x, -0.52, -0.9));
  }
  // luggage cart right
  s.add(rbox(1.5, 0.75, 0.8, 0.06, '#e8eef5', 4.6, 0.05, -1.4));
  suitcase(s, 4.35, -1.35, '#2456a6');
  for (const x of [4.05, 5.15]) s.add(cyl(0.17, 0.17, 0.12, '#23272e', x, -0.4, -1.05, Math.PI / 2, 0, 16));
  boardSign(s, board);
}
function buildWing(s, { board }) {
  s.add(makeSky({}));
  s.add(ball(0.55, '#fff3b0', 4.6, 3.9, -9, 1, 1, 0.5, true));
  for (const [x, y, z, sc] of [[-5, 1.8, -8, 1.3], [4.5, 0.6, -7, 1.1], [0, -1.9, -6, 1.5], [-4.5, -1.6, -5, 1.0], [5, -2.0, -5.5, 1.2]])
    cloud(s, x, y, z, sc);
  // fuselage edge left with windows
  const fus = cyl(1.5, 1.5, 7.5, '#f4f7fa', -4.6, 1.1, -3.4, 0, Math.PI / 2, 24); s.add(fus);
  for (let i = 0; i < 4; i++) s.add(rbox(0.45, 0.55, 0.08, 0.15, '#8fd0ff', -6.4 + i * 1.1, 1.55, -2.05));
  s.add(box(7.5, 0.36, 0.1, '#2456a6', -4.6, 0.72, -2.02));
  // giant wing the characters stand on (top y=-0.55)
  const wing = rbox(11, 0.22, 3.4, 0.08, '#c8d2dc', 0.8, -0.66, -1.7, 0.1, 0.045); s.add(wing);
  for (let i = 0; i < 5; i++) s.add(box(0.06, 0.03, 3.1, '#9fb4c8', -2.6 + i * 1.7, -0.54, -1.7, 0.1));
  s.add(box(11, 0.06, 0.4, '#2456a6', 0.8, -0.56, -0.18, 0.1));
  const let1 = box(0.2, 1.5, 1.1, '#e3262b', 5.9, 0.15, -2.1, 0.1, -0.3); s.add(let1); // winglet
  const eng = cyl(0.62, 0.68, 1.6, '#e8eef5', 2.9, -1.35, -0.7, Math.PI / 2, 0, 26); s.add(eng);
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.5, 26), BASIC('#23272e'));
  mouth.position.set(2.9, -1.35, 0.12); s.add(mouth);
  cloud(s, 3.6, 2.3, -6.5, 1.0);
  boardSign(s, board, -0.95, 2.42, -1.9);
}

export function buildPlace(w, { place = 'cabin', highlight = null, board = ['HAWAI JAHAZ', 'KHIDKI'] } = {}) {
  const s = w.scene;
  const dl = addDaylight(s, { dir: [0.45, 0.75, 0.85], hemi: 0.65 });
  w.sun = dl.sun; fitSun(dl.sun, [0, -1], 10);
  return ({ cabin: buildCabin, cross: buildCross, terminal: buildTerminal, runway: buildRunway, wing: buildWing }[place] || buildCabin)(s, { highlight, board }) || {};
}
