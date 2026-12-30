// Detailed office set for Agla Part 10 (adapted LightEngine bank interior, code-built, no external models) (code-built 3D props, no external models).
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


function shirtTex() {
  const c = document.createElement('canvas'); c.width = 640; c.height = 640;
  const g = c.getContext('2d'); g.clearRect(0,0,640,640); g.lineJoin='round';
  g.beginPath(); g.moveTo(225,70); g.lineTo(150,95); g.lineTo(55,235); g.lineTo(150,285);
  g.lineTo(175,250); g.lineTo(175,570); g.lineTo(465,570); g.lineTo(465,250); g.lineTo(490,285);
  g.lineTo(585,235); g.lineTo(490,95); g.lineTo(415,70); g.quadraticCurveTo(320,150,225,70); g.closePath();
  g.fillStyle='#3f8fd2'; g.fill(); g.lineWidth=16; g.strokeStyle='#173a5e'; g.stroke();
  g.fillStyle='#bfe0f7'; g.lineWidth=9;
  g.beginPath(); g.moveTo(225,70); g.lineTo(320,175); g.lineTo(262,78); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(415,70); g.lineTo(320,175); g.lineTo(378,78); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle='#173a5e'; g.lineWidth=8; g.beginPath(); g.moveTo(320,175); g.lineTo(320,570); g.stroke();
  g.fillStyle='#fff'; [230,305,380,455,525].forEach(y=>{g.beginPath();g.arc(320,y,15,0,Math.PI*2);g.fill();g.lineWidth=6;g.stroke();});
  g.fillStyle='#bfe0f7'; g.beginPath(); g.rect(205,300,78,88); g.fill(); g.stroke();
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t;
}
/** Office counter at (0.72,0,-1.55): desk, monitor screen, open register, stamp, bell, uniform on hanger. */
export function makeCounter(screen = ['NAAM', 'KISI AUR KA']) {
  const g = new THREE.Group();
  // counter body + top slab + front panels
  g.add(rbox(1.7, 1.02, 0.72, 0.05, '#8a5a34', 0, 0.51, 0));
  g.add(rbox(1.86, 0.09, 0.86, 0.03, '#5f3d22', 0, 1.06, 0));
  for (const x of [-0.55, 0, 0.55]) g.add(rbox(0.44, 0.72, 0.04, 0.02, '#a9713f', x, 0.52, 0.37));
  g.add(rbox(1.86, 0.14, 0.86, 0.03, '#3d2817', 0, 0.07, 0));
  // monitor on stand with story screen
  g.add(box(0.09, 0.42, 0.09, '#16283a', -0.28, 1.32, -0.18));
  g.add(rbox(0.52, 0.06, 0.34, 0.02, '#16283a', -0.28, 1.13, -0.12));
  g.add(rbox(1.02, 0.72, 0.06, 0.03, '#16283a', -0.28, 1.78, -0.18));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.62),
    new THREE.MeshBasicMaterial({ map: textTex(screen, { w: 512, h: 352 }) }));
  scr.position.set(-0.28, 1.78, -0.14); g.add(scr);
  // keyboard with keys
  g.add(rbox(0.78, 0.045, 0.3, 0.02, '#d7e3ee', -0.28, 1.13, 0.22));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++)
    g.add(rbox(0.07, 0.025, 0.06, 0.01, '#5b7fa6', -0.6 + c * 0.092, 1.165, 0.14 + r * 0.085));
  // open register book: cover, two pages, ruled lines, red stamp
  const reg = new THREE.Group(); reg.position.set(0.52, 1.13, 0.18); reg.rotation.set(-0.32, -0.25, 0);
  reg.add(rbox(0.72, 0.05, 0.5, 0.02, '#7b1f2b', 0, 0, 0));
  reg.add(box(0.33, 0.03, 0.44, '#fff6e0', -0.17, 0.035, 0));
  reg.add(box(0.33, 0.03, 0.44, '#ffffff', 0.17, 0.035, 0));
  for (let i = 0; i < 5; i++) {
    reg.add(box(0.26, 0.012, 0.025, '#8fb4d6', -0.17, 0.055, -0.16 + i * 0.08));
    reg.add(box(0.26, 0.012, 0.025, i === 3 ? '#e3262b' : '#8fb4d6', 0.17, 0.055, -0.16 + i * 0.08));
  }
  const stampTxt = sign(['₹3,000'], 0.16, 0.12, { w: 192, h: 144, bg: '#ffffff', fg: '#e3262b', accent: '#e3262b' });
  stampTxt.position.set(0.2, 0.075, 0.1); stampTxt.rotation.x = -Math.PI / 2; reg.add(stampTxt);
  g.add(reg);
  // rubber stamp + ink pad + desk bell + pen cup with pens
  g.add(rbox(0.16, 0.05, 0.16, 0.02, '#16283a', 0.78, 1.13, -0.22));
  const stampHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.16, 12), M('#c0392b'));
  stampHandle.position.set(0.78, 1.24, -0.22); stampHandle.castShadow = true; g.add(stampHandle);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#ffd23f'));
  bell.position.set(0.05, 1.11, 0.3); bell.castShadow = true; g.add(bell);
  g.add(box(0.16, 0.03, 0.16, '#8a6d1a', 0.05, 1.1, 0.3));
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.16, 12), M('#2f6f73'));
  cup.position.set(-0.78, 1.19, 0.25); cup.castShadow = true; g.add(cup);
  for (const [dx, col] of [[-0.03, '#e3262b'], [0.02, '#16283a'], [0.05, '#ffd23f']]) {
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 8), M(col));
    pen.position.set(-0.78 + dx, 1.34, 0.25); pen.rotation.z = dx * 4; g.add(pen);
  }
  // file stack on counter left
  for (let i = 0; i < 3; i++) g.add(rbox(0.42, 0.055, 0.32, 0.015, ['#e67e22', '#3f9a5c', '#34479a'][i], -0.72, 1.14 + i * 0.06, -0.18));
  // uniform shirt on hanger stand, right of counter (recognisable: collar, sleeves, buttons, pocket)
  const stand = new THREE.Group(); stand.position.set(0.88, 0, -0.05);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.95, 10), M('#5f3d22'));
  pole.position.y = 0.98; pole.castShadow = true; stand.add(pole);
  stand.add(box(0.55, 0.06, 0.4, '#5f3d22', 0, 0.03, 0));
  stand.add(box(0.62, 0.045, 0.045, '#8a5a34', 0, 1.86, 0));
  const shirt = new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.78),
    new THREE.MeshBasicMaterial({ map: shirtTex(), transparent: true, alphaTest: 0.08, side: THREE.DoubleSide }));
  shirt.position.set(0, 1.42, 0.03); stand.add(shirt);
  const tag = sign(['DUTY UNIFORM'], 0.52, 0.14, { w: 512, h: 128, bg: '#ffd23f', fg: '#16283a', accent: '#16283a' });
  tag.position.set(0, 0.92, 0.05); stand.add(tag);
  g.add(stand);
  const sh = contactShadow(2.2, 1.2); sh.position.set(0.2, 0.02, 0.1); g.add(sh);
  g.position.set(0.3, 0, -1.55); g.scale.setScalar(0.92);
  return g;
}
export function receiptPaper() {
  const g = new THREE.Group();
  const b = sign(['RECEIPT', '₹500'], 0.4, 0.34, { w: 384, h: 320, bg: '#ffffff', fg: '#c0392b', accent: '#16283a' });
  g.add(b); g.userData.grips = [[-0.17, -0.1], [0.17, -0.1]];
  return g;
}

/** Bank interior: floor tiles, back wall, windows+city, pillars, sign, camera dome, plants, queue rope, desk. */
export function buildOffice(w, { screen = ['NAAM', 'KISI AUR KA'] } = {}) {
  const s = w.scene;
  const lightsOut = false; const dim = 1;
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
  const bank = sign(['DELIVERY OFFICE'], 1.9, 0.42, { w: 768, h: 160, bg: '#16283a', fg: '#ffd23f', accent: '#ffd23f' });
  bank.position.set(-0.75, 3.3, -2.56); s.add(bank);
  const sub = sign(['ADVANCE • SALARY • RECORD'], 1.25, 0.26, { w: 640, h: 128, bg: '#ffffff', fg: '#16283a', accent: '#e3262b' });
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
  const poster = sign(['RECORD', '20 PARCEL'], 0.72, 0.98, { w: 384, h: 512, bg: '#fff6e0', fg: '#16283a', accent: '#e3262b' });
  poster.position.set(-1.35, 1.8, -2.56); s.add(poster);
  // desk right background with monitor + chair
  s.add(rbox(1.7, 0.09, 0.75, 0.03, '#8a5a34', 2.45, 0.78, -1.15));
  s.add(box(0.09, 0.75, 0.65, '#6e4525', 1.7, 0.38, -1.15));
  s.add(box(0.09, 0.75, 0.65, '#6e4525', 3.2, 0.38, -1.15));
  s.add(box(0.62, 0.42, 0.05, '#16283a', 2.45, 1.12, -1.32));
  const mon = sign(['ADVANCE?'], 0.54, 0.34, { w: 320, h: 200, bg: '#0a2e3f', fg: '#39ff6a', accent: '#39ff6a' });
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
  s.add(makeCounter(screen));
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

export function registerBook() {
  const g = new THREE.Group();
  g.add(rbox(0.62, 0.44, 0.05, 0.02, '#7b1f2b', 0, 0, -0.02));
  g.add(box(0.28, 0.38, 0.02, '#fff6e0', -0.15, 0, 0.02));
  g.add(box(0.28, 0.38, 0.02, '#ffffff', 0.15, 0, 0.02));
  for (let i = 0; i < 5; i++) {
    g.add(box(0.22, 0.022, 0.012, '#8fb4d6', -0.15, 0.14 - i * 0.07, 0.04));
    g.add(box(0.22, 0.022, 0.012, i === 3 ? '#e3262b' : '#8fb4d6', 0.15, 0.14 - i * 0.07, 0.04));
  }
  const t = sign(['SIGN REGISTER'], 0.44, 0.11, { w: 512, h: 128, bg: '#7b1f2b', fg: '#ffffff', accent: '#ffd23f' });
  t.position.set(0, 0.27, 0.03); g.add(t);
  const z = sign(['₹3,000'], 0.15, 0.11, { w: 192, h: 144, bg: '#ffffff', fg: '#e3262b', accent: '#e3262b' });
  z.position.set(0.16, -0.1, 0.045); g.add(z);
  g.userData.grips = [[-0.28, -0.18], [0.28, -0.18]];
  return g;
}
export function uniformShirt() {
  const g = new THREE.Group();
  const shirt = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62),
    new THREE.MeshBasicMaterial({ map: shirtTex(), transparent: true, alphaTest: 0.08, side: THREE.DoubleSide }));
  g.add(shirt);
  g.userData.grips = [[-0.24, 0.18], [0.24, 0.18]];
  return g;
}
export function idCard() {
  const g = new THREE.Group();
  const card = sign(['ID CARD', 'ROHAN K.'], 0.44, 0.3, { w: 448, h: 320, bg: '#ffffff', fg: '#16283a', accent: '#e3262b' });
  g.add(card);
  g.add(box(0.09, 0.1, 0.015, '#8fb4d6', -0.15, -0.08, 0.012));
  const clip = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 16), M('#c9a227'));
  clip.position.set(0, 0.16, 0.01); clip.scale.setScalar(0.7); g.add(clip);
  
  g.userData.grips = [[-0.19, -0.11], [0.19, -0.11]];
  return g;
}
export function salarySlip() {
  const g = new THREE.Group();
  const b = sign(['SALARY SLIP', '₹12,000'], 0.46, 0.36, { w: 448, h: 352, bg: '#fff6e0', fg: '#1a7a3c', accent: '#16283a' });
  g.add(b); g.userData.grips = [[-0.2, -0.12], [0.2, -0.12]];
  return g;
}

export function phoneCall() {
  const g = new THREE.Group();
  g.add(rbox(0.30, 0.58, 0.045, 0.03, '#16283a', 0, 0, 0));
  const scr = sign(['CALL', 'MAA'], 0.25, 0.42, { w: 320, h: 512, bg: '#0a2e3f', fg: '#39ff6a', accent: '#39ff6a' });
  scr.position.set(0, 0.03, 0.028); g.add(scr);
  const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 20).rotateX(Math.PI/2), M('#e3262b'));
  btn.position.set(0, -0.22, 0.03); g.add(btn);
  g.add(box(0.10, 0.018, 0.012, '#8fb4d6', 0, 0.26, 0.03));
  g.userData.grips = [[-0.13, -0.24], [0.13, -0.24]];
  return g;
}

export function moneyBundle(label = 'PAISA') {
  const g = new THREE.Group();
  for (let i=0;i<5;i++) g.add(rbox(0.46,0.035,0.24,0.01, i%2?'#7fc97f':'#a8dba8', 0, -0.07+i*0.036, 0));
  g.add(box(0.12,0.2,0.26,'#e3262b',0,0,0));
  const t=sign([label],0.4,0.16,{w:384,h:160,bg:'#ffffff',fg:'#1a7a3c',accent:'#1a7a3c'});
  t.position.set(0,0.02,0.14); g.add(t);
  g.userData.grips=[[-0.2,-0.1],[0.2,-0.1]];
  return g;
}
export function plateStack() {
  const g=new THREE.Group();
  for(let i=0;i<4;i++){ const pl=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.18,0.035,20),M('#e8eef4')); pl.position.y=-0.08+i*0.045; pl.castShadow=true; g.add(pl); }
  const t=sign(['BARTAN'],0.34,0.12,{w:384,h:128,bg:'#16283a',fg:'#ffd23f',accent:'#ffd23f'});
  t.position.set(0,0.16,0.1); g.add(t);
  g.userData.grips=[[-0.2,-0.12],[0.2,-0.12]];
  return g;
}
export function parcelBox() {
  const g=new THREE.Group();
  g.add(rbox(0.56,0.42,0.34,0.02,'#c98d4b',0,0,0));
  g.add(box(0.57,0.07,0.35,'#a96f35',0,0.12,0));
  g.add(box(0.09,0.43,0.35,'#e8dcc3',0,0,0));
  const t=sign(['PARCEL','GALI 7 ?'],0.4,0.2,{w:384,h:192,bg:'#ffffff',fg:'#16283a',accent:'#e3262b'});
  t.position.set(0,-0.04,0.18); g.add(t);
  g.userData.grips=[[-0.24,-0.18],[0.24,-0.18]];
  return g;
}
