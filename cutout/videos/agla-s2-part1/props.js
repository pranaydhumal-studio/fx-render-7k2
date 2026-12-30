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
  for (const x of [-3.6,3.2,4.2]) {
    const trunk=new THREE.Mesh(place(new THREE.CylinderGeometry(0.09,0.13,1.2,8),[x,1.4,-3.3]),M('#6e4525')); s.add(trunk);
    const crown=new THREE.Mesh(place(new THREE.SphereGeometry(0.62,14,10),[x,2.45,-3.3]),M('#2e8b57')); crown.castShadow=true; s.add(crown);
    const crown2=new THREE.Mesh(place(new THREE.SphereGeometry(0.45,12,9),[x+0.4,2.1,-3.25]),M('#359145')); s.add(crown2);
  }
  // scoreboard with story screen
  s.add(box(0.12,2.6,0.12,'#34479a',-2.1,1.3,-3.1)); s.add(box(0.12,2.6,0.12,'#34479a',-0.5,1.3,-3.1));
  s.add(rbox(1.9,1.15,0.1,0.03,'#16283a',-1.3,3.1,-3.1));
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.85,1.1),new THREE.MeshBasicMaterial({map:textTex(screen,{w:640,h:384})}));
  scr.position.set(-1.3,3.1,-3.04); s.add(scr);
  const board=sign(['CRICKET GROUND'],1.7,0.34,{w:768,h:160,bg:'#ffd23f',fg:'#16283a',accent:'#16283a'});
  board.position.set(1.8,3.5,-3.2); s.add(board);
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

// ---- v2 locations (Pranay 30 Dec: movement + background change) ----
function lights(w){ const s=w.scene;
  s.add(new THREE.HemisphereLight('#fff4e0','#8a6a4a',1.25));
  const k=new THREE.DirectionalLight('#fff1dc',4.6); k.position.set(-3,5.5,4); k.castShadow=false; s.add(k,k.target); k.target.position.set(0,1,-1);
  const p=new THREE.PointLight('#ffe9c4',3,7,1.8); p.position.set(0.4,2.4,0.6); s.add(p); }
export function buildHome(w,{screen=['GHAR','']}={}){ const s=w.scene;
  s.add(box(14,0.06,12,'#c98d5f',0,-0.03,0.5));
  for(let i=-3;i<4;i++) s.add(box(1.8,0.02,12,i%2?'#bd8154':'#d49a68',i*1.8,0.005,0.5));
  s.add(box(14,7,0.3,'#f3dfc2',0,3.5,-3.4));
  s.add(box(14,0.5,0.34,'#b83a6e',0,0.25,-3.35));
  // window with bars + curtain
  s.add(rbox(1.5,1.7,0.1,0.03,'#8fd0f2',2.2,2.6,-3.2));
  for(const dx of[-0.45,0,0.45]) s.add(box(0.06,1.7,0.06,'#5a3a22',2.2+dx,2.6,-3.12));
  s.add(box(0.4,1.8,0.08,'#e67e22',1.35,2.6,-3.1)); s.add(box(0.4,1.8,0.08,'#e67e22',3.05,2.6,-3.1));
  // door left (exit)
  s.add(rbox(1.1,2.5,0.12,0.03,'#6e4525',-2.7,1.25,-3.2));
  s.add(box(0.08,0.08,0.08,'#ffd23f',-2.3,1.25,-3.1));
  const ds=sign(['GHAR'],0.8,0.3,{w:384,h:144,bg:'#ffd23f',fg:'#16283a',accent:'#16283a'}); ds.position.set(-2.7,2.85,-3.1); s.add(ds);
  // charpai, matka, shelf with dabbe, photo frame, fan
  s.add(rbox(1.9,0.18,0.8,0.04,'#2e8b57',1.9,0.45,-2.2));
  for(const dx of[-0.85,0.85])for(const dz of[-0.3,0.3]) s.add(box(0.09,0.45,0.09,'#6e4525',1.9+dx,0.22,-2.2+dz));
  const matka=new THREE.Mesh(place(new THREE.SphereGeometry(0.34,16,12),[-1.5,0.34,-2.4]),M('#b85c38')); s.add(matka);
  s.add(box(1.7,0.08,0.4,'#6e4525',-0.2,2.5,-3.15));
  ['#e67e22','#3f9a5c','#34479a','#ffd23f'].forEach((c,i)=>s.add(rbox(0.3,0.42,0.3,0.03,c,-0.8+i*0.42,2.76,-3.15)));
  s.add(rbox(0.8,1.0,0.07,0.02,'#16283a',0.9,3.1,-3.2));
  const ph=sign(['FAMILY'],0.68,0.86,{w:320,h:400,bg:'#ffe9c4',fg:'#b83a6e',accent:'#b83a6e'}); ph.position.set(0.9,3.1,-3.14); s.add(ph);
  const scr=sign(screen,1.5,0.55,{w:640,h:240}); scr.position.set(-0.6,3.7,-3.15); s.add(scr);
  lights(w); return {}; }
export function buildGali(w,{screen=['SHOES','₹1,200']}={}){ const s=w.scene;
  s.add(box(16,0.06,12,'#9aa0a8',0,-0.03,0.5));
  for(let i=-4;i<5;i++) s.add(box(0.12,0.02,12,'#ffffff',i*1.6,0.005,0.5));
  s.add(box(16,8,0.3,'#a8dcf5',0,4,-4.4));
  // houses both sides receding
  const cols=['#f2c14e','#e88ca0','#7fc8bc','#f2997a','#a3b8e8'];
  cols.forEach((c,i)=>{ const x=-4.6+i*2.3;
    s.add(box(2.0,3.4+(i%3)*0.7,0.5,c,x,1.9,-3.6));
    s.add(rbox(0.7,1.5,0.1,0.03,'#6e4525',x-0.4,0.75,-3.3));
    s.add(rbox(0.65,0.8,0.1,0.03,'#dff3ff',x+0.45,2.2,-3.3)); });
  // shoe dukaan centre-right with awning + shoe shelf
  s.add(box(2.6,2.9,0.5,'#fff3d6',2.0,1.45,-3.2));
  const aw=box(2.9,0.1,1.0,'#c0392b',2.0,2.75,-2.8); aw.rotation.x=0.35; s.add(aw);
  const bs=sign(['SHOE DUKAAN'],2.0,0.45,{w:768,h:176,bg:'#c0392b',fg:'#ffffff',accent:'#ffd23f'}); bs.position.set(2.0,3.25,-3.05); s.add(bs);
  for(let r=0;r<3;r++){ s.add(box(2.2,0.07,0.35,'#6e4525',2.0,0.75+r*0.62,-2.95));
    for(let i=0;i<4;i++) s.add(rbox(0.34,0.18,0.4,0.05,['#e8f1f8','#34479a','#e67e22','#3f9a5c'][(i+r)%4],1.25+i*0.5,0.9+r*0.62,-2.95)); }
  const price=sign(screen,1.5,0.7,{w:640,h:300}); price.position.set(-1.9,3.3,-3.2); s.add(price);
  // cycle, crates, lamp post
  for(const dx of[-0.45,0.45]){ const wh=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.035,8,24),M('#16283a')); wh.position.set(-3.1+dx,0.36,-1.6); s.add(wh); }
  s.add(box(1.0,0.07,0.07,'#c0392b',-3.1,0.72,-1.6));
  s.add(rbox(0.6,0.45,0.5,0.03,'#e67e22',-2.2,0.23,-1.2)); s.add(rbox(0.55,0.4,0.45,0.03,'#3f9a5c',-2.15,0.66,-1.2));
  s.add(box(0.09,3.2,0.09,'#34479a',3.9,1.6,-1.4));
  const lamp=new THREE.Mesh(place(new THREE.SphereGeometry(0.17,12,10),[3.9,3.3,-1.4]),M('#ffd23f')); s.add(lamp);
  lights(w); return {}; }
export function buildPitch(w,{screen=['SPEED','120!']}={}){ const s=w.scene;
  s.add(box(16,0.06,14,'#3f9a4c',0,-0.03,0));
  for(let i=-4;i<5;i++) s.add(box(1.8,0.02,14,i%2?'#359145':'#46a856',i*1.8,0.005,0));
  s.add(box(1.7,0.05,11,'#e3c184',0.4,0.02,-0.8));
  s.add(box(1.7,0.055,0.1,'#ffffff',0.4,0.035,-3.4)); s.add(box(1.7,0.055,0.1,'#ffffff',0.4,0.035,1.8));
  s.add(box(16,8,0.3,'#8fd0f2',0,4,-5));
  s.add(box(16,1.1,0.35,'#e8f1f8',0,0.55,-4.3));
  for(const x of[-4,3.6,4.6]){ s.add(box(0.18,1.4,0.18,'#6e4525',x,1.5,-4.0));
    const cr=new THREE.Mesh(place(new THREE.SphereGeometry(0.75,14,10),[x,2.7,-4.0]),M('#2e8b57')); s.add(cr); }
  const scr=sign(screen,1.9,0.95,{w:640,h:320}); scr.position.set(-2.4,3.2,-4.2); s.add(scr);
  const bs=sign(['PITCH'],1.2,0.4,{w:512,h:176,bg:'#ffd23f',fg:'#16283a',accent:'#16283a'}); bs.position.set(2.6,3.4,-4.2); s.add(bs);
  lights(w); return {}; }
export function stumpSet(){ const g=new THREE.Group();
  for(const dx of[-0.16,0,0.16]){ const st=new THREE.Mesh(place(new THREE.CylinderGeometry(0.04,0.04,0.85,10),[dx,0.43,0]),M('#ffd23f')); g.add(st); }
  g.add(box(0.4,0.05,0.06,'#e67e22',0,0.9,0)); return g; }
export function thali(){ const g=new THREE.Group();
  const p=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.26,0.06,20),M('#d9dee6')); g.add(p);
  for(const [x,z,c] of [[-0.14,0,'#e8c98a'],[0.13,0.08,'#3f9a5c'],[0.05,-0.15,'#e67e22']]){
    const f=new THREE.Mesh(place(new THREE.SphereGeometry(0.11,12,8),[x,0.06,z]),M(c)); g.add(f); }
  g.userData.grips=[[-0.3,-0.05],[0.3,-0.05]]; return g; }
