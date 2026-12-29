// Detailed bank/ATM set for PlotVote Part 11 (code-built 3D props, no external models).
import * as THREE from 'three';
import { contactShadow, lambert, merge, PALETTE, place, roundedBox } from 'cutout';

const M = (c, o) => lambert(c, o);
function box(w, h, d, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(place(new THREE.BoxGeometry(w, h, d), [x, y, z], [0, ry, 0]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function rbox(w, h, d, r, c, x, y, z, ry = 0) {
  const m = new THREE.Mesh(place(roundedBox(w, h, d, r), [x, y, z], [0, ry, 0]), M(c));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function textTex(lines, { w = 512, h = 320, bg = '#0a2e3f', fg = '#7df9ff', accent = '#ffd23f' } = {}) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accent; ctx.lineWidth = 10; ctx.strokeRect(8, 8, w - 16, h - 16);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const n = lines.length;
  lines.forEach((ln, i) => {
    ctx.fillStyle = i === 0 && n > 1 ? accent : fg;
    let px = ln.length > 14 ? 52 : ln.length > 9 ? 68 : 92;
    ctx.font = `900 ${px}px Montserrat, sans-serif`;
    while (ctx.measureText(ln).width > w - 60 && px > 24) { px -= 4; ctx.font = `900 ${px}px Montserrat, sans-serif`; }
    ctx.fillText(ln, w / 2, h * (i + 1) / (n + 1));
  });
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function sign(lines, w, h, opts) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: textTex(lines, opts) }));
  return m;
}

/** Big detailed ATM at (0.85, 0, -1.6) facing +z. Screen shows `screen` lines. */
export function makeATM(screen = ['HELLO, MILO.'], { blackCard = false, billOut = 0 } = {}) {
  const g = new THREE.Group();
  const body = '#2b4a67', dark = '#16283a', trim = '#ffd23f';
  g.add(rbox(1.15, 2.15, 0.62, 0.07, body, 0, 1.08, 0));                 // cabinet
  g.add(rbox(1.25, 0.16, 0.72, 0.04, dark, 0, 0.08, 0));                 // plinth
  g.add(rbox(1.25, 0.2, 0.7, 0.04, trim, 0, 2.22, 0));                   // top band
  const top = sign(['ATM 24 HOURS'], 1.1, 0.17, { w: 640, h: 96, bg: '#ffd23f', fg: '#16283a', accent: '#16283a' });
  top.position.set(0, 2.22, 0.36); g.add(top);
  // screen with bezel
  g.add(rbox(0.86, 0.62, 0.06, 0.03, dark, -0.08, 1.62, 0.3));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.52),
    new THREE.MeshBasicMaterial({ map: textTex(screen, { w: 512, h: 352 }) }));
  scr.position.set(-0.08, 1.62, 0.34); g.add(scr);
  // side buttons column
  for (let i = 0; i < 4; i++) g.add(rbox(0.13, 0.09, 0.05, 0.02, i === 1 ? '#e3262b' : '#9fb6c9', 0.45, 1.82 - i * 0.16, 0.31));
  // card slot + green light
  g.add(box(0.3, 0.035, 0.04, '#0a0a0a', 0.38, 1.08, 0.32));
  const gl = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8),
    new THREE.MeshBasicMaterial({ color: '#39ff6a' }));
  gl.position.set(0.38, 1.16, 0.33); g.add(gl);
  // keypad 3x4 with red CANCEL key
  g.add(rbox(0.44, 0.52, 0.05, 0.02, dark, -0.28, 0.92, 0.3));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++)
    g.add(rbox(0.1, 0.085, 0.035, 0.015, (r === 3 && c === 2) ? '#e3262b' : '#d7e3ee', -0.42 + c * 0.14, 1.1 - r * 0.13, 0.33));
  const cancel = sign(['CANCEL'], 0.2, 0.07, { w: 256, h: 80, bg: '#e3262b', fg: '#ffffff', accent: '#ffffff' });
  cancel.position.set(-0.14, 0.62, 0.34); g.add(cancel);
  // cash slot + bill sliding out
  g.add(box(0.62, 0.07, 0.05, '#0a0a0a', 0.05, 0.42, 0.32));
  if (billOut > 0) {
    const bill = sign(['$100'], 0.5, 0.24, { w: 384, h: 184, bg: '#3f9e4d', fg: '#eaffea', accent: '#eaffea' });
    bill.position.set(0.05, 0.42 - billOut * 0.1, 0.34 + billOut * 0.16);
    bill.rotation.x = -0.5 * billOut; g.add(bill);
  }
  if (blackCard) {
    const card = rbox(0.34, 0.22, 0.02, 0.02, '#111116', 0.38, 0.98, 0.42);
    card.rotation.x = 0.35; g.add(card);
    const cs = sign(['$900'], 0.3, 0.12, { w: 256, h: 96, bg: '#111116', fg: '#ffd23f', accent: '#ffd23f' });
    cs.position.set(0.38, 0.99, 0.435); cs.rotation.x = 0.35; g.add(cs);
  }
  // receipt slot + paper
  g.add(box(0.34, 0.03, 0.04, '#0a0a0a', 0.32, 1.32, 0.32));
  g.add(box(0.26, 0.2, 0.012, '#ffffff', 0.32, 1.2, 0.34));
  const sh = contactShadow(1.6, 1.1); sh.position.set(0, 0.02, 0.1); g.add(sh);
  g.position.set(0.58, 0, -1.6);
  return g;
}

export function moneyBill() {
  const g = new THREE.Group();
  const b = sign(['$100'], 0.42, 0.2, { w: 384, h: 184, bg: '#3f9e4d', fg: '#eaffea', accent: '#eaffea' });
  g.add(b); g.userData.grips = [[-0.19, 0], [0.19, 0]];
  return g;
}

/** Bank interior: floor tiles, back wall, windows+city, pillars, sign, camera dome, plants, queue rope, desk. */
export function buildBank(w, { screen = ['HELLO, MILO.'], lightsOut = false, blackCard = false, billOut = 0 } = {}) {
  const s = w.scene;
  const dim = lightsOut ? 0.25 : 1;
  // floor: checker tiles
  const tiles = [];
  for (let ix = -5; ix < 5; ix++) for (let iz = -4; iz < 5; iz++)
    tiles.push(place(new THREE.BoxGeometry(0.98, 0.06, 0.98), [ix + 0.5, -0.03, iz + 0.5]));
  const floor = new THREE.Mesh(merge(tiles), M(lightsOut ? '#5a6672' : '#cfd8e2'));
  floor.receiveShadow = true; s.add(floor);
  const rug = box(3.4, 0.03, 1.6, lightsOut ? '#3d2b3a' : '#7b2d5b', -0.1, 0.02, -0.7); rug.castShadow = false; s.add(rug);
  // back wall + panels + wainscot
  s.add(box(11, 4.4, 0.3, lightsOut ? '#33404f' : '#8fb4d6', 0, 2.2, -2.85));
  s.add(box(11, 1.0, 0.34, lightsOut ? '#22303f' : '#2b4a67', 0, 0.5, -2.83));
  for (let i = -2; i <= 2; i++) s.add(box(0.14, 4.4, 0.1, lightsOut ? '#46586a' : '#e8f1f8', i * 2.2, 2.2, -2.66));
  // side walls
  s.add(box(0.3, 4.4, 9, lightsOut ? '#2c3947' : '#7aa3c4', -3.6, 2.2, 0.5));
  s.add(box(0.3, 4.4, 9, lightsOut ? '#2c3947' : '#7aa3c4', 3.6, 2.2, 0.5));
  // BANK sign (uncropped, above ATM)
  const bank = sign(['CITY BANK'], 1.9, 0.42, { w: 768, h: 160, bg: '#16283a', fg: '#ffd23f', accent: '#ffd23f' });
  bank.position.set(-0.35, 3.3, -2.56); s.add(bank);
  const sub = sign(['OPEN 24 HOURS'], 1.25, 0.26, { w: 640, h: 128, bg: '#ffffff', fg: '#16283a', accent: '#e3262b' });
  sub.position.set(-1.5, 2.72, -2.56); s.add(sub);
  // windows left with city buildings outside
  for (let i = 0; i < 2; i++) {
    const z = -1.7 + i * 2.0;
    s.add(box(0.08, 2.2, 1.5, '#bfe3ff', -3.42, 2.1, z));
    s.add(box(0.1, 2.3, 0.1, '#ffffff', -3.4, 2.1, z - 0.78));
    s.add(box(0.1, 2.3, 0.1, '#ffffff', -3.4, 2.1, z + 0.78));
    s.add(box(0.1, 0.1, 1.6, '#ffffff', -3.4, 3.22, z));
    for (let b = 0; b < 4; b++)
      s.add(box(0.5, 1.2 + (b % 3) * 0.7, 0.42, ['#5b7fa6', '#7d9cbd', '#49698c', '#93b2cf'][b], -4.6 - (b % 2) * 0.5, 0.9 + (b % 3) * 0.35, z - 0.55 + b * 0.36));
  }
  // pillars with gold bands
  for (const x of [-3.05, 3.05]) {
    const p = new THREE.Mesh(place(new THREE.CylinderGeometry(0.24, 0.28, 4.4, 14), [x, 2.2, -2.2]), M(lightsOut ? '#4a5a6a' : '#e8f1f8'));
    p.castShadow = true; p.receiveShadow = true; s.add(p);
    const band = new THREE.Mesh(place(new THREE.CylinderGeometry(0.27, 0.27, 0.22, 14), [x, 3.1, -2.2]), M('#ffd23f'));
    s.add(band);
  }
  // security camera dome + red blink light (animated by caller via userData)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    M('#22262e'));
  dome.position.set(-0.4, 3.85, -2.55); dome.rotation.x = Math.PI; s.add(dome);
  s.add(box(0.08, 0.5, 0.08, '#22262e', -0.4, 4.1, -2.62));
  const redMat = new THREE.MeshBasicMaterial({ color: '#ff2222' });
  const red = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), redMat);
  red.position.set(-0.4, 3.78, -2.4); s.add(red);
  // wall clock
  const clock = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 24).rotateX(Math.PI / 2), M('#ffffff'));
  clock.position.set(2.35, 2.9, -2.66); s.add(clock);
  s.add(box(0.035, 0.2, 0.03, '#16283a', 2.35, 2.98, -2.62));
  s.add(box(0.16, 0.035, 0.03, '#16283a', 2.42, 2.9, -2.62));
  // poster: rates
  const poster = sign(['SAVE', '5% APY'], 0.72, 0.98, { w: 384, h: 512, bg: '#fff6e0', fg: '#16283a', accent: '#e3262b' });
  poster.position.set(-1.62, 1.8, -2.56);
  // desk right background with monitor + chair
  s.add(rbox(1.7, 0.09, 0.75, 0.03, '#8a5a34', 2.45, 0.78, -1.15));
  s.add(box(0.09, 0.75, 0.65, '#6e4525', 1.7, 0.38, -1.15));
  s.add(box(0.09, 0.75, 0.65, '#6e4525', 3.2, 0.38, -1.15));
  s.add(box(0.62, 0.42, 0.05, '#16283a', 2.45, 1.12, -1.32));
  const mon = sign(['$ $ $'], 0.54, 0.34, { w: 320, h: 200, bg: '#0a2e3f', fg: '#39ff6a', accent: '#39ff6a' });
  mon.position.set(2.45, 1.12, -1.29); s.add(mon);
  s.add(rbox(0.52, 0.08, 0.5, 0.03, '#34479a', 2.45, 0.48, -0.45));
  s.add(rbox(0.52, 0.62, 0.08, 0.03, '#34479a', 2.45, 0.85, -0.22));
  // plants in pots
  for (const x of [-2.9, 1.95]) {
    const pot = new THREE.Mesh(place(new THREE.CylinderGeometry(0.24, 0.18, 0.42, 12), [x, 0.21, -2.25]), M('#b85c38'));
    pot.castShadow = true; s.add(pot);
    for (let i = 0; i < 6; i++) {
      const leaf = new THREE.Mesh(place(new THREE.ConeGeometry(0.09, 0.85, 6),
        [x + Math.cos(i * 1.05) * 0.14, 0.8, -2.25 + Math.sin(i * 1.05) * 0.14],
        [Math.sin(i * 1.05) * 0.45, 0, Math.cos(i * 1.05) * 0.45]), M('#2e8b57'));
      leaf.castShadow = true; s.add(leaf);
    }
  }
  // queue posts + red rope (foreground sides, clear of characters)
  for (const x of [-2.2, 2.2]) {
    const post = new THREE.Mesh(place(new THREE.CylinderGeometry(0.045, 0.045, 0.95, 10), [x, 0.48, 1.9]), M('#c9a227'));
    post.castShadow = true; s.add(post);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), M('#ffd23f'));
    ball.position.set(x, 0.99, 1.9); s.add(ball);
    const base = new THREE.Mesh(place(new THREE.CylinderGeometry(0.2, 0.24, 0.06, 14), [x, 0.03, 1.9]), M('#8a6d1a'));
    s.add(base);
  }
  const rope = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.035, 8, 32, Math.PI), M('#c81e3a'));
  rope.position.set(0, 0.95, 1.9); rope.rotation.z = Math.PI; rope.scale.y = 0.22; s.add(rope);
  // ceiling light panels
  for (const x of [-1.6, 0.4, 2.2]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.06, 0.5),
      new THREE.MeshBasicMaterial({ color: lightsOut ? '#2a3138' : '#fff6dc' }));
    panel.position.set(x, 4.25, -0.9); s.add(panel);
  }
  s.add(box(11, 0.25, 9, lightsOut ? '#232d38' : '#dfe9f2', 0, 4.45, 0.5));
  // ATM
  s.add(makeATM(screen, { blackCard, billOut }));
  // lights
  const hemi = new THREE.HemisphereLight('#dfeaff', '#4a3a30', 0.95 * dim + 0.12); s.add(hemi);
  const key = new THREE.DirectionalLight('#fff1dc', 5.2 * dim);
  key.position.set(-3.5, 5.5, 3.5); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02;
  key.shadow.camera.left = -6; key.shadow.camera.right = 6; key.shadow.camera.top = 7; key.shadow.camera.bottom = -3;
  s.add(key, key.target); key.target.position.set(0, 1, -1.4);
  const glowPt = new THREE.PointLight('#7df9ff', lightsOut ? 14 : 3, 5, 1.8);
  glowPt.position.set(0.8, 1.7, -0.9); s.add(glowPt);
  const warm = new THREE.PointLight('#ffd9a0', 10 * dim, 9, 1.8);
  warm.position.set(-0.6, 3.6, 0.6); s.add(warm);
  return { redMat, key, hemi, glowPt };
}

export function goldenKey() {
  const g = new THREE.Group();
  const gold = '#f5b301';
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.028, 10, 24), M(gold));
  ring.position.set(-0.16, 0, 0); g.add(ring);
  g.add(rbox(0.34, 0.055, 0.04, 0.02, gold, 0.05, 0, 0));
  g.add(rbox(0.055, 0.13, 0.04, 0.015, gold, 0.16, -0.07, 0));
  g.add(rbox(0.055, 0.09, 0.04, 0.015, gold, 0.23, -0.05, 0));
  g.userData.grips = [[-0.22, 0], [0.24, 0]];
  return g;
}

/** Street outside bank at night: purple facade, glass door, lamp, buildings, screen board. */
export function buildStreet(w, { screen = ['MAYA',''], dawn = false } = {}) {
  const s = w.scene;
  s.add(box(12, 0.12, 10, dawn ? '#8a5a44' : '#4a3a5e', 0, -0.06, 0.5));                       // pavement
  for (let i = -4; i < 5; i++) s.add(box(0.06, 0.02, 9, '#6b5688', i * 1.2, 0.01, 0.5));
  s.add(box(12, 5.2, 0.3, dawn ? '#ff9e57' : '#2e1a47', 0, 2.6, -3.0));                       // night sky wall
  for (let i = 0; i < 26; i++) { const st = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6),
    new THREE.MeshBasicMaterial({ color: '#ffe9a8' }));
    st.position.set(-5 + (i * 1.37) % 10, 3.4 + (i * 0.53) % 1.6, -2.8); s.add(st); }
  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 14),
    new THREE.MeshBasicMaterial({ color: '#fff3c4' }));
  moon.position.set(2.9, 4.35, -2.75); s.add(moon);
  // bank facade right with glass door + sign
  s.add(box(3.4, 3.9, 0.35, dawn ? '#b84a39' : '#5b2a86', 2.15, 1.95, -2.55));
  s.add(box(1.25, 2.5, 0.1, '#bfe9ff', 1.55, 1.25, -2.34));
  s.add(box(0.08, 2.5, 0.12, '#ffd23f', 1.55, 1.25, -2.3));
  s.add(box(0.5, 0.07, 0.12, '#ffd23f', 1.85, 1.25, -2.28));
  const bs = sign(['CITY BANK'], 2.2, 0.45, { w: 768, h: 160, bg: '#ffd23f', fg: '#2e1a47', accent: '#2e1a47' });
  bs.position.set(2.15, 3.45, -2.35); s.add(bs);
  // buildings left, lit windows
  for (let b = 0; b < 3; b++) {
    const bx = -3.3 + b * 1.55, bh = 2.6 + b * 0.7;
    s.add(box(1.35, bh, 0.4, dawn ? ['#c46a4a','#a85438','#d98a5a'][b] : ['#3d2b63','#4a3278','#35245a'][b], bx, bh / 2, -2.6));
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++)
      if ((r + c + b) % 2 === 0) s.add(box(0.34, 0.4, 0.06, '#ffb84d', bx - 0.32 + c * 0.64, 0.7 + r * 0.72, -2.38));
  }
  // street lamp left foreground
  const pole = new THREE.Mesh(place(new THREE.CylinderGeometry(0.05, 0.06, 3.1, 10), [-2.45, 1.55, -0.9]), M('#1d1430'));
  pole.castShadow = true; s.add(pole);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12),
    new THREE.MeshBasicMaterial({ color: '#ffb84d' }));
  lamp.position.set(-2.45, 3.2, -0.9); s.add(lamp);
  s.add(box(0.55, 0.09, 0.55, '#1d1430', -2.45, 3.42, -0.9));
  // screen board centre-back (story text)
  s.add(rbox(1.7, 1.15, 0.1, 0.04, '#1d1430', -0.55, 2.35, -2.5));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.98),
    new THREE.MeshBasicMaterial({ map: textTex(screen, { w: 512, h: 352, bg: '#2e1a47', fg: '#ffb84d', accent: '#ffd23f' }) }));
  scr.position.set(-0.55, 2.35, -2.44); s.add(scr);
  // parked scooter silhouette right foreground edge + cones
  s.add(rbox(1.15, 0.34, 0.4, 0.12, '#e3262b', 2.9, 0.55, 0.9));
  for (const x of [2.45, 3.35]) { const wh = new THREE.Mesh(place(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 16).rotateX(Math.PI/2), [x, 0.24, 0.9]), M('#14101f')); s.add(wh); }
  for (const x of [-3.1, 3.3]) { const cone = new THREE.Mesh(place(new THREE.ConeGeometry(0.22, 0.55, 12), [x, 0.28, 1.5]), M('#ff7a1a')); cone.castShadow = true; s.add(cone); }
  const hemi = new THREE.HemisphereLight('#c9b8ff', '#2e1a47', 0.85); s.add(hemi);
  const key = new THREE.DirectionalLight('#ffd9a0', 4.6);
  key.position.set(-3.5, 5.5, 3.5); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02;
  key.shadow.camera.left = -6; key.shadow.camera.right = 6; key.shadow.camera.top = 7; key.shadow.camera.bottom = -3;
  s.add(key, key.target); key.target.position.set(0, 1, -1.4);
  const glowPt = new THREE.PointLight('#ffb84d', 16, 7, 1.8);
  glowPt.position.set(-2.45, 3.1, -0.6); s.add(glowPt);
  const redMat = new THREE.MeshBasicMaterial({ color: '#ff2222' });
  const red = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), redMat);
  red.position.set(1.55, 2.85, -2.3); s.add(red);
  return { redMat, key, hemi, glowPt };
}

/** Vault interior: dark green/gold, giant round door, gold bars, memory boxes, screen. */
export function buildVault(w, { screen = ['VAULT 7',''], bright = false } = {}) {
  const s = w.scene;
  s.add(box(12, 0.12, 10, bright ? '#b08a2e' : '#173d2e', 0, -0.06, 0.5));
  for (let i = -4; i < 5; i++) s.add(box(0.07, 0.02, 9, '#c9a227', i * 1.25, 0.01, 0.5));
  s.add(box(12, 5.0, 0.3, bright ? '#8a6d1a' : '#0f2e22', 0, 2.5, -3.0));
  s.add(box(0.3, 5.0, 9, bright ? '#a8842a' : '#123a2a', -3.7, 2.5, 0.5));
  s.add(box(0.3, 5.0, 9, bright ? '#a8842a' : '#123a2a', 3.7, 2.5, 0.5));
  // giant round vault door right-back
  const door = new THREE.Mesh(place(new THREE.CylinderGeometry(1.45, 1.45, 0.28, 36).rotateX(Math.PI/2), [1.95, 1.75, -2.6]), M('#8a6d1a'));
  door.castShadow = true; s.add(door);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.09, 10, 40), M('#ffd23f'));
  ring.position.set(1.95, 1.75, -2.42); s.add(ring);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.07, 10, 32), M('#5c4a10'));
  wheel.position.set(1.95, 1.75, -2.38); s.add(wheel);
  for (let i = 0; i < 4; i++) { const spoke = box(1.0, 0.09, 0.07, '#5c4a10', 1.95, 1.75, -2.38); spoke.rotation.z = i * Math.PI / 4; s.add(spoke); }
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), M('#ffd23f'));
  hub.position.set(1.95, 1.75, -2.36); s.add(hub);
  const vs = sign(['VAULT 7'], 1.7, 0.42, { w: 640, h: 160, bg: '#ffd23f', fg: '#0f2e22', accent: '#0f2e22' });
  vs.position.set(1.95, 3.62, -2.8); s.add(vs);
  // safety-deposit / memory boxes wall left
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    s.add(rbox(0.62, 0.52, 0.18, 0.03, (r + c) % 3 === 0 ? '#c9a227' : '#1d5c43', -3.05 + c * 0.72, 0.75 + r * 0.64, -2.72));
    s.add(box(0.16, 0.05, 0.05, '#ffd23f', -3.05 + c * 0.72, 0.75 + r * 0.64, -2.6));
  }
  // screen board centre-back
  s.add(rbox(1.7, 1.15, 0.1, 0.04, '#081f16', -0.55, 2.5, -2.78));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.98),
    new THREE.MeshBasicMaterial({ map: textTex(screen, { w: 512, h: 352, bg: '#0f2e22', fg: '#ffd23f', accent: '#7df9ff' }) }));
  scr.position.set(-0.55, 2.5, -2.72); s.add(scr);
  // gold bar stacks foreground sides
  for (const gx of [-2.9, 3.05]) for (let r = 0; r < 3; r++) for (let c = 0; c < 3 - r; c++)
    s.add(rbox(0.52, 0.17, 0.3, 0.04, '#f5b301', gx + (c - (2 - r) / 2) * 0.56, 0.12 + r * 0.19, 1.35));
  // hanging lamp
  s.add(box(0.05, 0.9, 0.05, '#081f16', -0.4, 4.4, -0.8));
  const shade = new THREE.Mesh(place(new THREE.ConeGeometry(0.42, 0.4, 18), [-0.4, 3.85, -0.8]), M('#c9a227'));
  s.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10),
    new THREE.MeshBasicMaterial({ color: '#ffe9a8' }));
  bulb.position.set(-0.4, 3.68, -0.8); s.add(bulb);
  const hemi = new THREE.HemisphereLight('#d8ffe9', '#0f2e22', 0.8); s.add(hemi);
  const key = new THREE.DirectionalLight('#fff1dc', 4.8);
  key.position.set(-3.5, 5.5, 3.5); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02;
  key.shadow.camera.left = -6; key.shadow.camera.right = 6; key.shadow.camera.top = 7; key.shadow.camera.bottom = -3;
  s.add(key, key.target); key.target.position.set(0, 1, -1.4);
  const glowPt = new THREE.PointLight('#ffd23f', 18, 8, 1.8);
  glowPt.position.set(1.2, 2.2, -1.2); s.add(glowPt);
  const redMat = new THREE.MeshBasicMaterial({ color: '#ff2222' });
  const red = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), redMat);
  red.position.set(-0.55, 3.3, -2.7); s.add(red);
  return { redMat, key, hemi, glowPt };
}
