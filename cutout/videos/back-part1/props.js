// Back to 2010 India — LightEngine detailed bright sets (dukaan / ghar / street), code-built 3D, no external models.
import * as THREE from 'three';
import { contactShadow, lambert, merge, place, roundedBox, makeSky, makeClouds } from 'cutout';

const M = (c, o) => lambert(c, o);
function box(w, h, d, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(place(new THREE.BoxGeometry(w, h, d), [x, y, z], [0, ry, 0]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function rbox(w, h, d, r, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(place(roundedBox(w, h, d, r), [x, y, z], [0, ry, 0]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function cyl(rt, rb, h, c, x, y, z, seg = 14) {
  const m = new THREE.Mesh(place(new THREE.CylinderGeometry(rt, rb, h, seg), [x, y, z]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function textTex(lines, { w = 512, h = 256, bg = '#fff6e0', fg = '#20242e', accent = '#e3262b' } = {}) {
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
function lights(s, warm = 10) {
  s.add(new THREE.HemisphereLight('#eaf4ff', '#8a6a4a', 1.05));
  const key = new THREE.DirectionalLight('#fff0d6', 5.4);
  key.position.set(-3.5, 6, 4); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02;
  key.shadow.camera.left = -7; key.shadow.camera.right = 7; key.shadow.camera.top = 8; key.shadow.camera.bottom = -3;
  s.add(key, key.target); key.target.position.set(0, 1, -1.2);
  const pt = new THREE.PointLight('#ffd9a0', warm, 10, 1.8); pt.position.set(0, 3.6, 0.8); s.add(pt);
  return key;
}
const PACK = ['#e3262b', '#ffd23f', '#2e8b57', '#2470c9', '#ff7a1a', '#7b2d5b', '#12a5a5', '#f4f6f8'];
function shelfUnit(x, z, ry = 0, wdt = 1.7) {
  const g = new THREE.Group();
  g.add(box(0.08, 2.5, 0.42, '#6e4525', -wdt / 2, 1.25, 0));
  g.add(box(0.08, 2.5, 0.42, '#6e4525', wdt / 2, 1.25, 0));
  g.add(box(wdt + 0.1, 0.08, 0.46, '#8a5a34', 0, 2.52, 0));
  for (let r = 0; r < 4; r++) {
    const y = 0.35 + r * 0.58;
    g.add(box(wdt, 0.06, 0.44, '#a06a3a', 0, y, 0));
    const n = 6;
    for (let i = 0; i < n; i++) {
      const px = -wdt / 2 + 0.18 + i * (wdt - 0.3) / (n - 1);
      if ((i + r) % 3 === 2) { // jar with lid + label
        g.add(cyl(0.085, 0.085, 0.3, '#dff2ff', px, y + 0.18, 0.02, 12));
        g.add(cyl(0.09, 0.09, 0.05, PACK[(i + r) % 8], px, y + 0.36, 0.02, 12));
        g.add(box(0.12, 0.13, 0.02, PACK[(i * 2 + r) % 8], px, y + 0.17, 0.11));
      } else { // packet with label stripe
        g.add(rbox(0.19, 0.34, 0.09, 0.02, PACK[(i + r * 3) % 8], px, y + 0.2, 0.03));
        g.add(box(0.15, 0.1, 0.02, '#ffffff', px, y + 0.24, 0.085));
      }
    }
  }
  g.position.set(x, 0, z); g.rotation.y = ry; return g;
}
function counter(x, z) {
  const g = new THREE.Group();
  g.add(rbox(2.5, 0.95, 0.7, 0.04, '#7a4a26', 0, 0.48, 0));
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.55, 0.04),
    new THREE.MeshLambertMaterial({ color: '#bfe9ff', transparent: true, opacity: 0.35 }));
  glass.position.set(0, 0.62, 0.37); g.add(glass);
  for (let i = 0; i < 5; i++) g.add(cyl(0.11, 0.11, 0.34, PACK[i % 8], -0.9 + i * 0.45, 0.45, 0.18, 12)); // jars inside
  g.add(box(2.6, 0.07, 0.8, '#a06a3a', 0, 0.99, 0)); // top plank
  g.add(cyl(0.035, 0.035, 2.5, '#c9a227', 0, 0.92, 0.42, 10)).children;
  g.children[g.children.length - 1].rotation.z = Math.PI / 2; // brass rail
  // weighing scale
  g.add(box(0.34, 0.06, 0.26, '#34479a', -0.85, 1.06, 0));
  g.add(cyl(0.025, 0.025, 0.42, '#8a8f99', -0.85, 1.3, 0, 8));
  g.add(box(0.62, 0.03, 0.03, '#8a8f99', -0.85, 1.52, 0));
  for (const dx of [-1.13, -0.57]) {
    g.add(cyl(0.14, 0.09, 0.05, '#c9a227', dx, 1.38, 0, 14));
    g.add(box(0.015, 0.14, 0.015, '#555', dx, 1.46, 0));
  }
  // ledger + pen + cash box + candy jars on top
  const led = rbox(0.5, 0.05, 0.36, 0.01, '#c81e3a', 0.15, 1.05, 0.05); led.rotation.y = 0.25; g.add(led);
  g.add(box(0.44, 0.02, 0.3, '#fff6e0', 0.15, 1.08, 0.05));
  g.add(rbox(0.42, 0.22, 0.3, 0.03, '#2e8b57', 0.85, 1.14, -0.05));
  g.add(box(0.1, 0.06, 0.03, '#ffd23f', 0.85, 1.18, 0.11));
  for (let i = 0; i < 3; i++) {
    g.add(cyl(0.1, 0.1, 0.3, '#dff2ff', -0.25 + i * 0.26, 1.18, -0.22, 12));
    g.add(cyl(0.105, 0.105, 0.05, PACK[(i + 2) % 8], -0.25 + i * 0.26, 1.36, -0.22, 12));
  }
  const sh = contactShadow(3, 1.3); sh.position.set(0, 0.02, 0.15); g.add(sh);
  g.position.set(x, 0, z); return g;
}
function cycle(x, z, ry = 0.4) {
  const g = new THREE.Group();
  for (const dx of [-0.52, 0.52]) {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.028, 8, 28), M('#20242e'));
    wheel.position.set(dx, 0.34, 0); wheel.castShadow = true; g.add(wheel);
    for (let i = 0; i < 6; i++) {
      const sp = box(0.015, 0.64, 0.015, '#c9ced6', dx, 0.34, 0); sp.rotation.z = i * Math.PI / 6; g.add(sp);
    }
    g.add(cyl(0.045, 0.045, 0.06, '#8a8f99', dx, 0.34, 0, 10)).children;
    g.children[g.children.length - 1].rotation.x = Math.PI / 2;
  }
  const bar = (x1, y1, x2, y2) => {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const b = cyl(0.025, 0.025, len, '#c81e3a', (x1 + x2) / 2, (y1 + y2) / 2, 0, 8);
    b.rotation.z = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2; g.add(b);
  };
  bar(-0.52, 0.34, -0.08, 0.82); bar(-0.08, 0.82, 0.42, 0.86); bar(0.42, 0.86, 0.52, 0.34);
  bar(-0.08, 0.82, 0.02, 0.38); bar(0.02, 0.38, 0.42, 0.86); bar(0.02, 0.38, -0.52, 0.34);
  g.add(rbox(0.3, 0.07, 0.16, 0.03, '#20242e', -0.12, 0.88, 0)); // seat
  g.add(box(0.04, 0.2, 0.04, '#8a8f99', 0.46, 0.95, 0));
  const hb = cyl(0.02, 0.02, 0.44, '#8a8f99', 0.46, 1.06, 0, 8); hb.rotation.x = Math.PI / 2; g.add(hb);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), M('#ffd23f'));
  bell.position.set(0.46, 1.1, 0.12); g.add(bell);
  g.add(box(0.42, 0.03, 0.3, '#8a8f99', -0.58, 0.74, 0)); // carrier
  const sh = contactShadow(1.7, 0.7); sh.position.set(0, 0.02, 0); g.add(sh);
  g.position.set(x, 0, z); g.rotation.y = ry; return g;
}
function fan(x, y, z) {
  const g = new THREE.Group();
  g.add(cyl(0.03, 0.03, 0.5, '#555', 0, 0.25, 0, 8));
  const rotor = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const blade = rbox(0.85, 0.02, 0.2, 0.02, '#e8e2d4', 0.48, 0, 0);
    const holder = new THREE.Group(); holder.rotation.y = i * Math.PI * 2 / 3; holder.add(blade); rotor.add(holder);
  }
  rotor.add(cyl(0.11, 0.13, 0.16, '#8a8f99', 0, 0, 0, 12));
  g.add(rotor); g.position.set(x, y, z);
  return { group: g, rotor };
}

/** Bright kirana dukaan interior: shelves, glass counter, sign, fan, sachets, crates. */
export function buildDukaan(w, { board = null } = {}) {
  const s = w.scene;
  const tiles = [];
  for (let ix = -5; ix < 5; ix++) for (let iz = -4; iz < 5; iz++)
    tiles.push(place(new THREE.BoxGeometry(0.98, 0.06, 0.98), [ix + 0.5, -0.03, iz + 0.5]));
  const floor = new THREE.Mesh(merge(tiles), M('#e8dcc4')); floor.receiveShadow = true; s.add(floor);
  s.add(box(11, 4.6, 0.3, '#ffe3b3', 0, 2.3, -3.0));            // back wall warm
  s.add(box(11, 1.0, 0.34, '#0f766e', 0, 0.5, -2.98));          // teal wainscot
  s.add(box(0.3, 4.6, 9, '#ffd9a0', -3.8, 2.3, 0.4));
  s.add(box(0.3, 4.6, 9, '#ffd9a0', 3.8, 2.3, 0.4));
  s.add(box(11, 0.25, 9, '#fff3da', 0, 4.65, 0.4));             // ceiling
  const boardSign = sign(['PAPA KIRANA DUKAAN'], 3.1, 0.55, { w: 1024, h: 180, bg: '#0f766e', fg: '#ffffff', accent: '#ffd23f' });
  boardSign.position.set(0, 3.85, -2.8); s.add(boardSign);
  s.add(shelfUnit(-2.15, -2.55)); s.add(shelfUnit(0, -2.6)); s.add(shelfUnit(2.15, -2.55));
  s.add(shelfUnit(-3.45, -0.6, Math.PI / 2, 2.2));
  s.add(counter(0.55, -1.55));
  // sachet strips hanging front-left
  for (let i = 0; i < 4; i++) {
    const x = -2.9 + i * 0.34;
    s.add(box(0.02, 1.15, 0.02, '#888', x, 2.75, -1.7));
    for (let j = 0; j < 5; j++) s.add(rbox(0.2, 0.2, 0.03, 0.01, PACK[(i + j) % 8], x, 3.15 - j * 0.23, -1.68));
  }
  // calendar + poster + clock
  const cal = sign(['2010', 'JANUARY'], 0.62, 0.85, { w: 384, h: 512, bg: '#ffffff', fg: '#20242e', accent: '#e3262b' });
  cal.position.set(3.15, 2.6, -2.8); s.add(cal);
  const poster = sign(['RECHARGE', 'Rs.10 SE!'], 0.85, 1.05, { w: 448, h: 544, bg: '#ffd23f', fg: '#20242e', accent: '#e3262b' });
  poster.position.set(-3.2, 2.45, -2.8); s.add(poster);
  const clock = cyl(0.3, 0.3, 0.06, '#ffffff', 1.65, 3.35, -2.8, 24); clock.rotation.x = Math.PI / 2; s.add(clock);
  s.add(box(0.035, 0.2, 0.03, '#20242e', 1.65, 3.43, -2.75));
  s.add(box(0.16, 0.035, 0.03, '#20242e', 1.72, 3.35, -2.75));
  // crates + sacks floor right
  for (let i = 0; i < 3; i++) s.add(rbox(0.62, 0.42, 0.48, 0.03, ['#2470c9', '#e3262b', '#2e8b57'][i], 2.9, 0.21 + (i === 2 ? 0.44 : 0), -0.7 + (i % 2) * 0.75));
  for (let i = 0; i < 2; i++) {
    const sack = new THREE.Mesh(place(new THREE.SphereGeometry(0.34, 12, 10), [-3.0 + i * 0.62, 0.3, -0.55]), M('#d9c39a'));
    sack.scale.y = 0.85; sack.castShadow = true; s.add(sack);
  }
  // table + chairs left
  s.add(rbox(1.15, 0.07, 0.75, 0.02, '#8a5a34', -2.35, 0.74, 0.55));
  for (const [dx, dz] of [[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.3], [0.5, 0.3]])
    s.add(box(0.07, 0.72, 0.07, '#6e4525', -2.35 + dx, 0.36, 0.55 + dz));
  for (const dx of [-3.15, -1.55]) {
    s.add(rbox(0.48, 0.07, 0.46, 0.02, '#0f766e', dx, 0.47, 0.55));
    s.add(rbox(0.48, 0.55, 0.07, 0.02, '#0f766e', dx, 0.78, 0.8));
  }
  const f = fan(0, 4.05, -0.7); s.add(f.group);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff2b0' }));
  bulb.position.set(-1.8, 3.5, 0.4); s.add(bulb);
  s.add(box(0.02, 0.9, 0.02, '#555', -1.8, 4.0, 0.4));
  if (board) {
    const b = sign(board, 1.5, 0.95, { w: 640, h: 400, bg: '#ffd23f', fg: '#20242e', accent: '#e3262b' });
    b.position.set(2.35, 1.55, -1.15); b.rotation.y = -0.18; s.add(b);
    s.add(box(0.06, 1.1, 0.06, '#6e4525', 1.85, 0.55, -1.05));
    s.add(box(0.06, 1.1, 0.06, '#6e4525', 2.85, 0.55, -1.25));
  }
  lights(s, 12);
  return { fanRotor: f.rotor };
}

/** Bright ghar interior: CRT TV, calendar 2010, window, charpai/sofa, table. */
export function buildHome(w) {
  const s = w.scene;
  const tiles = [];
  for (let ix = -5; ix < 5; ix++) for (let iz = -4; iz < 5; iz++)
    tiles.push(place(new THREE.BoxGeometry(0.98, 0.06, 0.98), [ix + 0.5, -0.03, iz + 0.5]));
  const floor = new THREE.Mesh(merge(tiles), M('#e5cfa8')); floor.receiveShadow = true; s.add(floor);
  s.add(box(3.6, 0.03, 2.0, '#c81e3a', 0, 0.02, -0.6)); // rug
  s.add(box(11, 4.6, 0.3, '#ffe8c2', 0, 2.3, -3.0));
  s.add(box(11, 1.0, 0.34, '#b85c38', 0, 0.5, -2.98));
  s.add(box(0.3, 4.6, 9, '#ffdfae', -3.8, 2.3, 0.4));
  s.add(box(0.3, 4.6, 9, '#ffdfae', 3.8, 2.3, 0.4));
  s.add(box(11, 0.25, 9, '#fff6e0', 0, 4.65, 0.4));
  // window with daylight + curtains (left)
  s.add(box(1.7, 2.1, 0.08, '#bfe9ff', -2.35, 2.45, -2.82));
  s.add(box(1.85, 0.1, 0.12, '#8a5a34', -2.35, 3.55, -2.8));
  s.add(box(1.85, 0.1, 0.12, '#8a5a34', -2.35, 1.35, -2.8));
  s.add(box(0.08, 2.2, 0.12, '#8a5a34', -2.35, 2.45, -2.8));
  for (const dx of [-3.28, -1.42]) s.add(rbox(0.34, 2.3, 0.1, 0.03, '#e3262b', dx, 2.45, -2.74));
  const sunBall = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), new THREE.MeshBasicMaterial({ color: '#ffd23f' }));
  sunBall.position.set(-2.8, 3.05, -2.86); s.add(sunBall);
  // CRT TV on stand (right) with antenna + screen
  s.add(rbox(1.5, 0.75, 0.55, 0.03, '#6e4525', 2.45, 0.38, -2.35));
  s.add(rbox(1.25, 0.95, 0.62, 0.08, '#34404e', 2.45, 1.28, -2.4));
  const scr = sign(['DD NATIONAL', '2010'], 0.92, 0.66, { w: 512, h: 368, bg: '#123a5c', fg: '#bfe9ff', accent: '#ffd23f' });
  scr.position.set(2.32, 1.3, -2.07); s.add(scr);
  for (const dx of [2.98, 2.98]) s.add(cyl(0.07, 0.07, 0.05, '#c9ced6', dx, 1.45, -2.07, 12)).children;
  s.children[s.children.length - 1].rotation.x = Math.PI / 2;
  const ant1 = cyl(0.012, 0.012, 1.15, '#8a8f99', 2.2, 2.25, -2.45, 6); ant1.rotation.z = 0.55; s.add(ant1);
  const ant2 = cyl(0.012, 0.012, 1.15, '#8a8f99', 2.7, 2.25, -2.45, 6); ant2.rotation.z = -0.55; s.add(ant2);
  // calendar 2010 big + cricket poster + family photo frame
  const cal = sign(['2010', 'HAPPY NEW YEAR'], 1.0, 1.3, { w: 512, h: 640, bg: '#ffffff', fg: '#20242e', accent: '#e3262b' });
  cal.position.set(0.15, 2.75, -2.82); s.add(cal);
  const poster = sign(['CRICKET', 'INDIA'], 0.8, 1.05, { w: 448, h: 576, bg: '#2470c9', fg: '#ffffff', accent: '#ffd23f' });
  poster.position.set(1.35, 2.8, -2.82); s.add(poster);
  s.add(rbox(0.72, 0.55, 0.05, 0.02, '#c9a227', -0.95, 3.15, -2.82));
  s.add(box(0.6, 0.43, 0.03, '#ffe3b3', -0.95, 3.15, -2.8));
  // sofa/charpai left + table with chai + school bag
  s.add(rbox(2.0, 0.42, 0.85, 0.06, '#0f766e', -2.3, 0.42, -1.15));
  s.add(rbox(2.0, 0.75, 0.22, 0.06, '#0b5c55', -2.3, 0.95, -1.5));
  for (const dx of [-3.15, -1.45]) s.add(rbox(0.24, 0.62, 0.85, 0.05, '#0b5c55', dx, 0.68, -1.15));
  s.add(rbox(0.45, 0.45, 0.14, 0.05, '#ffd23f', -2.75, 0.82, -1.32));
  s.add(rbox(0.45, 0.45, 0.14, 0.05, '#e3262b', -1.85, 0.82, -1.32));
  s.add(rbox(1.1, 0.07, 0.65, 0.02, '#8a5a34', -0.35, 0.52, -0.55));
  for (const [dx, dz] of [[-0.45, -0.25], [0.45, -0.25], [-0.45, 0.25], [0.45, 0.25]])
    s.add(box(0.06, 0.5, 0.06, '#6e4525', -0.35 + dx, 0.25, -0.55 + dz));
  for (const dx of [-0.62, -0.15]) {
    s.add(cyl(0.07, 0.055, 0.11, '#ffffff', dx, 0.62, -0.55, 12));
    s.add(cyl(0.06, 0.06, 0.02, '#b85c38', dx, 0.68, -0.55, 12));
  }
  const bag = rbox(0.48, 0.62, 0.26, 0.07, '#2470c9', 0.75, 0.32, -0.35); bag.rotation.y = -0.3; s.add(bag);
  s.add(rbox(0.36, 0.3, 0.08, 0.03, '#e3262b', 0.68, 0.3, -0.2));
  // Nokia phone on table
  const nokia = rbox(0.13, 0.26, 0.04, 0.02, '#20242e', 0.05, 0.58, -0.5); nokia.rotation.x = -1.2; s.add(nokia);
  const f = fan(0.4, 4.05, -0.8); s.add(f.group);
  lights(s, 11);
  return { fanRotor: f.rotor };
}

/** Bright street: dukaan facade, STD booth, chai stall, cycle, buildings, road. */
export function buildStreet(w, { board = null } = {}) {
  const s = w.scene;
  s.add(makeSky({}));
  s.add(makeClouds([[6, 11, -30], [-9, 13, -34], [0, 15, -40]]));
  // road + pavement
  s.add(box(26, 0.08, 7, '#4a5058', 0, -0.04, 3.6));
  for (let i = -4; i <= 4; i++) s.add(box(1.1, 0.02, 0.16, '#ffffff', i * 2.4, 0.01, 3.6));
  s.add(box(26, 0.16, 3.4, '#d9cdb4', 0, 0.02, -0.6)); // pavement slab top y=0.10
  for (let i = -5; i <= 5; i++) s.add(box(0.04, 0.02, 3.3, '#b8a888', i * 2.2, 0.11, -0.6));
  s.add(box(26, 0.18, 0.3, '#8a8f99', 0, 0.03, 1.25)); // curb
  // neighbouring buildings depth
  const bcols = ['#f2c14e', '#7ec8e3', '#f49ac1', '#9fd49a', '#ffb27d'];
  for (let i = 0; i < 5; i++) {
    const x = -9 + i * 4.6, h = 4.6 + (i % 3) * 1.1;
    if (Math.abs(x) < 3.4) continue;
    s.add(box(3.6, h, 2.4, bcols[i], x, h / 2, -5.4));
    for (let wy = 0; wy < 3; wy++) for (let wx = 0; wx < 3; wx++)
      s.add(box(0.55, 0.7, 0.06, '#dff2ff', x - 1 + wx, 1.3 + wy * 1.35, -4.16));
  }
  // dukaan facade centre
  s.add(box(5.6, 3.9, 0.4, '#ffe3b3', 0, 1.95, -2.75));
  s.add(box(5.9, 0.35, 0.7, '#0f766e', 0, 4.05, -2.7)); // parapet
  const fascia = sign(['PAPA KIRANA DUKAAN'], 4.4, 0.72, { w: 1280, h: 210, bg: '#0f766e', fg: '#ffffff', accent: '#ffd23f' });
  fascia.position.set(0, 3.45, -2.5); s.add(fascia);
  // open front: dark interior + shelves visible + counter
  s.add(box(4.2, 2.5, 0.15, '#5c4326', -0.35, 1.45, -2.6));
  s.add(shelfUnit(-1.55, -2.42, 0, 1.5)); s.add(shelfUnit(0.15, -2.42, 0, 1.5));
  s.add(counter(0.9, -1.95));
  // pillars + striped awning
  for (const x of [-2.55, 2.55]) s.add(box(0.3, 3.1, 0.3, '#0f766e', x, 1.55, -2.15));
  for (let i = 0; i < 9; i++) {
    const stripe = box(0.62, 0.05, 1.5, i % 2 ? '#ffffff' : '#e3262b', -2.5 + i * 0.62, 3.02, -1.85);
    stripe.rotation.x = 0.32; s.add(stripe);
  }
  // half-open rolling shutter right
  for (let i = 0; i < 6; i++) s.add(box(1.15, 0.16, 0.06, '#9fb6c9', 2.0, 2.62 - i * 0.17, -2.52));
  // sachet strips
  for (let i = 0; i < 3; i++) {
    const x = -2.35 + i * 0.34;
    for (let j = 0; j < 5; j++) s.add(rbox(0.2, 0.2, 0.03, 0.01, PACK[(i + j) % 8], x, 2.55 - j * 0.23, -2.05));
  }
  // STD booth left
  const booth = new THREE.Group();
  booth.add(rbox(1.05, 2.35, 1.0, 0.04, '#ffd23f', 0, 1.18, 0));
  booth.add(box(0.8, 1.5, 0.05, '#bfe9ff', 0, 1.35, 0.52));
  booth.add(box(0.06, 1.5, 0.7, '#bfe9ff', 0.54, 1.35, 0));
  const std = sign(['STD PCO'], 0.95, 0.34, { w: 512, h: 180, bg: '#e3262b', fg: '#ffffff', accent: '#ffffff' });
  std.position.set(0, 2.55, 0.3); booth.add(std);
  booth.add(rbox(0.4, 0.55, 0.16, 0.03, '#20242e', 0, 1.35, 0.42)); // phone box
  booth.add(box(0.1, 0.3, 0.08, '#e3262b', -0.28, 1.35, 0.46));   // handset
  booth.position.set(-3.6, 0.1, -1.5); booth.rotation.y = 0.22; s.add(booth);
  // chai stall right
  const chai = new THREE.Group();
  chai.add(rbox(1.5, 0.95, 0.75, 0.03, '#8a5a34', 0, 0.48, 0));
  for (const dx of [-0.68, 0.68]) chai.add(cyl(0.035, 0.035, 2.1, '#6e4525', dx, 1.05, 0.3, 8));
  const canopy = box(1.8, 0.06, 1.15, '#ff7a1a', 0, 2.12, 0.05); canopy.rotation.x = 0.16; chai.add(canopy);
  const chaiSign = sign(['CHAI Rs.5'], 1.15, 0.36, { w: 576, h: 180, bg: '#ffffff', fg: '#20242e', accent: '#e3262b' });
  chaiSign.position.set(0, 1.82, 0.42); chai.add(chaiSign);
  chai.add(cyl(0.17, 0.2, 0.34, '#c9ced6', -0.35, 1.13, 0, 14)); // kettle body
  chai.add(cyl(0.05, 0.08, 0.12, '#8a8f99', -0.35, 1.36, 0, 10));
  for (let i = 0; i < 4; i++) chai.add(cyl(0.055, 0.045, 0.1, '#ffffff', 0.15 + i * 0.17, 1.01, 0.18, 10));
  chai.position.set(3.65, 0.1, -1.35); chai.rotation.y = -0.2; s.add(chai);
  s.add(cycle(-2.75, -0.55, 0.5));
  // crates + sacks near dukaan
  for (let i = 0; i < 2; i++) s.add(rbox(0.62, 0.42, 0.48, 0.03, ['#2470c9', '#2e8b57'][i], 2.75, 0.31 + i * 0.44, -0.75));
  const sack = new THREE.Mesh(place(new THREE.SphereGeometry(0.34, 12, 10), [-1.95, 0.38, -0.7]), M('#d9c39a'));
  sack.scale.y = 0.85; sack.castShadow = true; s.add(sack);
  if (board) {
    const b = sign(board, 1.6, 1.0, { w: 640, h: 400, bg: '#ffd23f', fg: '#20242e', accent: '#e3262b' });
    b.position.set(2.15, 1.5, -0.85); b.rotation.y = -0.22; s.add(b);
    s.add(box(0.06, 1.05, 0.06, '#6e4525', 1.62, 0.6, -0.72));
    s.add(box(0.06, 1.05, 0.06, '#6e4525', 2.68, 0.6, -0.98));
  }
  lights(s, 6);
  return {};
}

export function rupeeNote(label = 'Rs.500') {
  const g = new THREE.Group();
  const b = sign([label], 0.46, 0.22, { w: 420, h: 200, bg: '#7fb069', fg: '#ffffff', accent: '#ffffff' });
  g.add(b); g.userData.grips = [[-0.2, 0], [0.2, 0]];
  return g;
}
export function briefcase() {
  const g = new THREE.Group();
  g.add(rbox(0.52, 0.4, 0.14, 0.03, '#20242e', 0, -0.28, 0));
  g.add(box(0.52, 0.04, 0.15, '#c9a227', 0, -0.16, 0));
  g.add(box(0.2, 0.05, 0.05, '#8a8f99', 0, -0.04, 0));
  g.userData.grips = [[0, 0]];
  return g;
}
export function nokiaPhone() {
  const g = new THREE.Group();
  g.add(rbox(0.15, 0.32, 0.045, 0.03, '#20242e', 0, 0.08, 0));
  const scr = sign(['2010'], 0.11, 0.1, { w: 128, h: 112, bg: '#b7e4a8', fg: '#20242e', accent: '#20242e' });
  scr.position.set(0, 0.16, 0.03); g.add(scr);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++)
    g.add(box(0.03, 0.025, 0.01, '#c9ced6', -0.04 + c * 0.04, 0.02 - r * 0.045, 0.03));
  g.userData.grips = [[0, -0.05]];
  return g;
}
