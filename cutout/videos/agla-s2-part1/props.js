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



export function buildGround(w, { screen = ['TRIAL', '7 DIN'] } = {}) {
  const s = w.scene;
  // grass field + pitch strip
  s.add(box(14, 0.06, 12, '#3f9a4c', 0, -0.03, 0.5));
  for (let i=-3;i<4;i++) s.add(box(1.8,0.02,12, i%2?'#359145':'#46a856', i*1.8, 0.005, 0.5));
  s.add(box(1.5, 0.04, 7, '#d9b878', 0.9, 0.02, -0.6));
  s.add(box(1.5, 0.045, 0.09, '#ffffff', 0.9, 0.03, -2.2));
  s.add(box(1.5, 0.045, 0.09, '#ffffff', 0.9, 0.03, 1.0));
  // sky backdrop + boundary wall + trees
  s.add(box(16, 7, 0.3, '#8fd0f2', 0, 3.5, -4.2));
  s.add(box(16, 1.0, 0.35, '#e8f1f8', 0, 0.5, -3.6));
  for (const x of [-3.4,-1.8,2.6,3.8]) {
    const trunk=new THREE.Mesh(place(new THREE.CylinderGeometry(0.09,0.13,1.2,8),[x,1.4,-3.3]),M('#6e4525')); s.add(trunk);
    const crown=new THREE.Mesh(place(new THREE.SphereGeometry(0.62,14,10),[x,2.45,-3.3]),M('#2e8b57')); crown.castShadow=true; s.add(crown);
    const crown2=new THREE.Mesh(place(new THREE.SphereGeometry(0.45,12,9),[x+0.4,2.1,-3.25]),M('#359145')); s.add(crown2);
  }
  // scoreboard with story screen
  s.add(box(0.12,2.4,0.12,'#34479a',-2.35,1.2,-2.9)); s.add(box(0.12,2.4,0.12,'#34479a',-0.75,1.2,-2.9));
  s.add(rbox(2.0,1.25,0.1,0.03,'#16283a',-1.55,2.85,-2.9));
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.85,1.1),new THREE.MeshBasicMaterial({map:textTex(screen,{w:640,h:384})}));
  scr.position.set(-1.55,2.85,-2.84); s.add(scr);
  const board=sign(['CRICKET GROUND'],1.7,0.34,{w:768,h:160,bg:'#ffd23f',fg:'#16283a',accent:'#16283a'});
  board.position.set(1.9,3.35,-3.0); s.add(board);
  // stumps at pitch end + bails
  for (const dx of [-0.14,0,0.14]) {
    const st=new THREE.Mesh(place(new THREE.CylinderGeometry(0.035,0.035,0.72,10),[0.9+dx,0.38,-2.2]),M('#ffd23f'));
    st.castShadow=true; s.add(st);
  }
  s.add(box(0.34,0.04,0.05,'#e67e22',0.9,0.76,-2.2));
  // kit bag, bat leaning, cones, water bottle crate
  s.add(rbox(0.95,0.42,0.45,0.08,'#34479a',2.35,0.22,-1.5));
  s.add(box(0.95,0.1,0.47,'#ffd23f',2.35,0.45,-1.5));
  const bat=new THREE.Group(); bat.position.set(1.75,0,-1.2); bat.rotation.z=0.35;
  bat.add(rbox(0.16,0.85,0.05,0.02,'#e8c98a',0,0.45,0));
  const grip=new THREE.Mesh(place(new THREE.CylinderGeometry(0.03,0.03,0.35,8),[0,1.02,0]),M('#16283a')); bat.add(grip); s.add(bat);
  for (const x of [-2.6,2.9]) {
    const cone=new THREE.Mesh(place(new THREE.ConeGeometry(0.17,0.42,12),[x,0.21,0.9]),M('#e67e22')); cone.castShadow=true; s.add(cone);
    s.add(box(0.36,0.04,0.36,'#c0392b',x,0.02,0.9));
  }
  for (let i=0;i<4;i++){ const b=new THREE.Mesh(place(new THREE.CylinderGeometry(0.05,0.05,0.3,8),[-2.85+i*0.14,0.28,-1.4]),M('#7df9ff')); s.add(b); }
  s.add(rbox(0.66,0.26,0.3,0.02,'#c0392b',-2.64,0.13,-1.4));
  const redMat=new THREE.MeshBasicMaterial({color:'#ff2222'});
  const hemi=new THREE.HemisphereLight('#eaf6ff','#3f7a3a',1.15); s.add(hemi);
  const key=new THREE.DirectionalLight('#fff1dc',5.2); key.position.set(-3.5,5.5,3.5); key.castShadow=true;
  key.shadow.mapSize.set(2048,2048); key.shadow.bias=-0.0005; key.shadow.normalBias=0.02;
  key.shadow.camera.left=-6;key.shadow.camera.right=6;key.shadow.camera.top=7;key.shadow.camera.bottom=-3;
  s.add(key,key.target); key.target.position.set(0,1,-1.4);
  const glowPt=new THREE.PointLight('#fff2cc',3,6,1.8); glowPt.position.set(0.5,2.2,0.5); s.add(glowPt);
  return { redMat, key, hemi, glowPt };
}
export function cricketBall(){ const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.SphereGeometry(0.17,18,14),M('#c81e3a')); b.castShadow=true; g.add(b);
  const seam=new THREE.Mesh(new THREE.TorusGeometry(0.165,0.012,6,32),M('#ffffff')); seam.rotation.x=0.7; g.add(seam);
  g.userData.grips=[[-0.14,-0.08],[0.14,-0.08]]; return g; }
export function trialLetter(){ const g=new THREE.Group();
  g.add(sign(['DISTRICT','TRIAL LETTER'],0.46,0.36,{w:448,h:352,bg:'#ffffff',fg:'#16283a',accent:'#e3262b'}));
  g.userData.grips=[[-0.19,-0.12],[0.19,-0.12]]; return g; }
export function tornShoes(){ const g=new THREE.Group();
  for (const dx of [-0.16,0.16]){ g.add(rbox(0.26,0.13,0.42,0.05,'#e8f1f8',dx,0,0));
    g.add(box(0.27,0.05,0.43,'#c0392b',dx,-0.08,0)); g.add(box(0.12,0.05,0.1,'#8a6d1a',dx+0.05,0.07,0.14)); }
  const tag=sign(['PHATE SHOES'],0.44,0.13,{w:512,h:144,bg:'#ffd23f',fg:'#16283a',accent:'#16283a'}); tag.position.set(0,0.24,0.05); g.add(tag);
  g.userData.grips=[[-0.2,-0.1],[0.2,-0.1]]; return g; }
export function moneyBundle(label='₹300'){ const g=new THREE.Group();
  g.add(rbox(0.42,0.2,0.12,0.02,'#3f9a5c',0,0,0));
  const t=sign([label],0.4,0.16,{w:448,h:176,bg:'#eaffea',fg:'#14532d',accent:'#3f9a5c'}); t.position.z=0.07; g.add(t);
  g.userData.grips=[[-0.17,-0.06],[0.17,-0.06]]; return g; }
export function phoneCall(){ const g=new THREE.Group();
  g.add(rbox(0.2,0.4,0.04,0.02,'#16283a',0,0,0));
  const t=sign(['MAA'],0.16,0.2,{w:192,h:240,bg:'#0a2e3f',fg:'#7df9ff',accent:'#ffd23f'}); t.position.z=0.03; g.add(t);
  g.userData.grips=[[-0.08,-0.14],[0.08,-0.14]]; return g; }
