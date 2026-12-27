
// Series 2 demo set: Burger Barn delivery hub street (code-built detailed props).
import * as THREE from 'three';
import { contactShadow, lambert, merge, PALETTE, place, roundedBox } from 'cutout';
const M = (c,o)=>lambert(c,o);
function box(w,h,d,c,x,y,z,ry=0){ const m=new THREE.Mesh(place(new THREE.BoxGeometry(w,h,d),[x,y,z],[0,ry,0]),M(c)); m.castShadow=true; m.receiveShadow=true; return m; }
function rbox(w,h,d,r,c,x,y,z,ry=0){ const m=new THREE.Mesh(place(roundedBox(w,h,d,r),[x,y,z],[0,ry,0]),M(c)); m.castShadow=true; m.receiveShadow=true; return m; }
function cyl(rt,rb,h,c,x,y,z,rx=0,rz=0){ const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,20),M(c)); m.position.set(x,y,z); m.rotation.set(rx,0,rz); m.castShadow=true; return m; }
function textTex(lines,{w=512,h=320,bg='#101828',fg='#7df9ff',accent='#ffd23f'}={}){
  const cv=document.createElement('canvas'); cv.width=w; cv.height=h; const ctx=cv.getContext('2d');
  ctx.fillStyle=bg; ctx.fillRect(0,0,w,h); ctx.strokeStyle=accent; ctx.lineWidth=10; ctx.strokeRect(8,8,w-16,h-16);
  ctx.textAlign='center'; ctx.textBaseline='middle'; const n=lines.length;
  lines.forEach((ln,i)=>{ ctx.fillStyle=i===0&&n>1?accent:fg;
    let px=ln.length>14?52:ln.length>9?68:92; ctx.font=`900 ${px}px Montserrat, sans-serif`;
    while(ctx.measureText(ln).width>w-60&&px>24){px-=4;ctx.font=`900 ${px}px Montserrat, sans-serif`;}
    ctx.fillText(ln,w/2,h*(i+1)/(n+1)); });
  const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; }
function sign(lines,w,h,opts){ return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:textTex(lines,opts)})); }

/** Held phone showing tomorrow's orders. */
export function tomorrowPhone(lines=['47 ORDERS','TOMORROW']){
  const g=new THREE.Group();
  g.add(rbox(0.34,0.62,0.05,0.04,'#14181f',0,0,0));
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.29,0.54),new THREE.MeshBasicMaterial({map:textTex(lines,{w:320,h:600,bg:'#0a2e3f'})}));
  scr.position.set(0,0,0.032); g.add(scr);
  const dot=new THREE.Mesh(new THREE.SphereGeometry(0.02,10,8),new THREE.MeshBasicMaterial({color:'#ff2222'}));
  dot.position.set(0.12,0.26,0.04); g.add(dot);
  g.userData.grips=[[-0.15,-0.1],[0.15,-0.1]]; return g; }
/** Delivery parcel with tape + label. */
export function parcel(){
  const g=new THREE.Group();
  g.add(rbox(0.55,0.42,0.45,0.03,'#c98d4e',0,0,0));
  g.add(box(0.57,0.06,0.1,'#e8dcc4',0,0.2,0)); g.add(box(0.1,0.06,0.47,'#e8dcc4',0,0.2,0));
  const lab=sign(['LEO','9:14 PM'],0.34,0.2,{w:384,h:224,bg:'#ffffff',fg:'#16283a',accent:'#e3262b'});
  lab.position.set(0,0.02,0.235); g.add(lab);
  g.userData.grips=[[-0.26,-0.12],[0.26,-0.12]]; return g; }
/** Detailed delivery scooter at right of set. */
function scooter(){
  const g=new THREE.Group(); const body='#e8641c', dark='#22262e';
  for (const x of [-0.62,0.62]){
    const wheel=new THREE.Mesh(new THREE.TorusGeometry(0.26,0.09,12,28),M(dark));
    wheel.position.set(x,0.3,0); wheel.castShadow=true; g.add(wheel);
    g.add(cyl(0.1,0.1,0.09,'#9fb6c9',x,0.3,0,Math.PI/2));
    for(let i=0;i<3;i++){ const sp=box(0.44,0.035,0.03,'#c7d3df',x,0.3,0.02); sp.rotation.z=i*Math.PI/3; g.add(sp); } }
  g.add(rbox(1.15,0.34,0.42,0.12,body,-0.05,0.62,0));                 // body
  g.add(rbox(0.72,0.16,0.4,0.07,dark,-0.28,0.88,0));                  // seat
  g.add(rbox(0.5,0.55,0.46,0.08,body,0.62,0.78,0));                   // front shield
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.11,16,12),new THREE.MeshBasicMaterial({color:'#fff3b0'}));
  lamp.position.set(0.9,0.95,0); g.add(lamp);
  g.add(cyl(0.03,0.03,0.55,dark,0.62,1.18,0,Math.PI/2));              // handlebar
  g.add(cyl(0.025,0.025,0.34,'#9fb6c9',0.58,1.02,0,0,0.5));           // stem
  for (const z of [-0.3,0.3]){ const mir=new THREE.Mesh(new THREE.SphereGeometry(0.07,12,10),M('#c7d3df'));
    mir.position.set(0.58,1.32,z); mir.scale.set(1,1.25,0.4); g.add(mir); }
  g.add(rbox(0.62,0.62,0.62,0.06,'#f2762e',-0.78,1.18,0));            // delivery box
  const logo=sign(['ZOOM','EATS'],0.5,0.42,{w:384,h:320,bg:'#f2762e',fg:'#ffffff',accent:'#ffffff'});
  logo.position.set(-0.78,1.18,0.325); g.add(logo);
  const sh=contactShadow(2.2,0.9); sh.position.set(0,0.02,0.05); g.add(sh);
  g.position.set(1.55,0,-1.15); g.rotation.y=-0.18; return g; }

/** Burger Barn street: sidewalk, road, shopfront, awning, menu, door, crates, lamp, buildings. */
export function buildHub(w,{screen=['47 ORDERS','TOMORROW'],lightsOut=false}={}){
  const s=w.scene; const dim=lightsOut?0.55:1;
  // sidewalk + road with dashes
  const tiles=[]; for(let ix=-6;ix<6;ix++) for(let iz=-3;iz<2;iz++)
    tiles.push(place(new THREE.BoxGeometry(0.98,0.06,0.98),[ix+0.5,-0.03,iz+0.5]));
  const walk=new THREE.Mesh(merge(tiles),M(lightsOut?'#6b7280':'#d8cfc0')); walk.receiveShadow=true; s.add(walk);
  s.add(box(12,0.05,3.2,lightsOut?'#2e3440':'#3c4450',0,-0.045,3.4));
  for(let i=-4;i<=4;i++) s.add(box(0.7,0.02,0.12,'#ffd23f',i*1.4,0.0,3.4));
  s.add(box(12,0.14,0.24,'#9aa3ad',0,0.02,1.85));                     // kerb
  // shopfront wall + pillars
  s.add(box(11,4.6,0.3,lightsOut?'#7a4a3a':'#e8a06a',0,2.3,-2.9));
  s.add(box(11,1.0,0.34,lightsOut?'#4a2e28':'#8a4b2a',0,0.5,-2.88));
  for(const x of [-3.3,-1.1,1.1,3.3]) s.add(box(0.28,4.6,0.14,'#fff2df',x,2.3,-2.72));
  // big sign
  const shop=sign(['BURGER BARN'],2.6,0.5,{w:1024,h:192,bg:'#b33a1e',fg:'#ffe9b0',accent:'#ffe9b0'});
  shop.position.set(-0.7,3.85,-2.7); s.add(shop);
  const sub=sign(['ZOOM EATS PICKUP'],1.9,0.3,{w:768,h:128,bg:'#16283a',fg:'#7df9ff',accent:'#ffd23f'});
  sub.position.set(-0.7,3.32,-2.7); s.add(sub);
  // striped awning
  for(let i=0;i<8;i++){ const a=box(0.62,0.06,1.05,i%2?'#ffffff':'#d94f30',-2.6+i*0.63,2.78,-2.25); a.rotation.x=0.42; s.add(a); }
  // glass door + windows with warm interior + counter silhouettes
  s.add(rbox(1.1,2.5,0.1,0.04,'#5a3a26',-2.2,1.25,-2.72));
  const doorGlass=sign(['OPEN'],0.8,1.5,{w:320,h:600,bg:'#ffd98a',fg:'#8a4b2a',accent:'#d94f30'});
  doorGlass.position.set(-2.2,1.45,-2.66); s.add(doorGlass);
  for(const x of [-0.55,0.75]){
    s.add(rbox(1.15,1.5,0.08,0.03,'#5a3a26',x,1.75,-2.72));
    const win=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.35),
      new THREE.MeshBasicMaterial({map:textTex(x<0?['MENU','$5 BURGER']:['FRIES','SHAKES'],{w:384,h:512,bg:'#ffe3ae',fg:'#8a4b2a',accent:'#d94f30'})}));
    win.position.set(x,1.75,-2.67); s.add(win); }
  // order screen board (dynamic screen lines) on wall right
  s.add(rbox(1.25,0.95,0.09,0.04,'#14181f',2.35,2.15,-2.7));
  const board=new THREE.Mesh(new THREE.PlaneGeometry(1.12,0.82),
    new THREE.MeshBasicMaterial({map:textTex(screen,{w:512,h:384})}));
  board.position.set(2.35,2.15,-2.64); s.add(board);
  // crates + parcels stack left, planter, bin
  for(const [x,y,z,c] of [[-3.1,0.28,-1.7,'#2e7d6b'],[-3.1,0.84,-1.7,'#e8a13a'],[-2.45,0.28,-1.75,'#c98d4e']]){
    s.add(rbox(0.56,0.52,0.56,0.03,c,x,y,z));
    s.add(box(0.58,0.07,0.12,'#e8dcc4',x,y+0.24,z)); }
  s.add(cyl(0.3,0.24,0.55,'#8a4b2a',3.25,0.28,-1.8));
  const bush=new THREE.Mesh(new THREE.SphereGeometry(0.42,14,12),M('#3f9e4d'));
  bush.position.set(3.25,0.85,-1.8); bush.castShadow=true; s.add(bush);
  s.add(cyl(0.26,0.22,0.7,'#3c6e8a',-3.35,0.35,-0.5));
  // street lamp with glowing head
  s.add(cyl(0.05,0.07,3.4,'#2b3440',3.45,1.7,-0.4));
  s.add(box(0.9,0.07,0.07,'#2b3440',3.05,3.38,-0.4));
  const lampHead=new THREE.Mesh(new THREE.SphereGeometry(0.14,14,12),new THREE.MeshBasicMaterial({color:'#fff3b0'}));
  lampHead.position.set(2.65,3.3,-0.4); s.add(lampHead);
  // background buildings silhouettes above shop
  for(const [x,h,c] of [[-4.4,6.5,'#7d94b8'],[4.5,7.5,'#6d84a8'],[0.5,5.6,'#8fa8c8']]){
    s.add(box(2.2,h,0.4,c,x,h/2,-4.6));
    for(let r=0;r<4;r++) for(let cc=0;cc<3;cc++)
      s.add(box(0.34,0.44,0.05,(r+cc)%3?'#ffe9a8':'#33415c',x-0.65+cc*0.65,1.4+r*1.25,-4.38)); }
  s.add(scooter());
  // lights
  const key=new THREE.DirectionalLight(0xfff1d6,lightsOut?1.4:2.6);
  key.position.set(-3.5,5.5,3.5); key.castShadow=true; s.add(key,key.target); key.target.position.set(0,1,-1.2);
  const glowPt=new THREE.PointLight(0x7df9ff,3,7); glowPt.position.set(1.6,1.8,-0.8); s.add(glowPt);
  const warm=new THREE.PointLight(0xffc98a,lightsOut?26:14,12); warm.position.set(-0.6,3.2,0.6); s.add(warm);
  const redMat=new THREE.MeshBasicMaterial({color:0xff2222});
  const beacon=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),redMat);
  beacon.position.set(2.35,2.72,-2.62); s.add(beacon);
  return { redMat, glowPt };
}

/** Shop INTERIOR: counter, shelves+jars, menu wall, hanging glow lamps, tables. */
export function buildInterior(w,{screen=['ORDER 47','9:14 PM']}={}){
  const s=w.scene;
  const tiles=[]; for(let ix=-6;ix<6;ix++) for(let iz=-3;iz<3;iz++)
    tiles.push(place(new THREE.BoxGeometry(0.98,0.06,0.98),[ix+0.5,-0.03,iz+0.5]));
  const floor=new THREE.Mesh(merge(tiles),M('#b98a5e')); floor.receiveShadow=true; s.add(floor);
  s.add(box(12,5,0.3,'#f2d7ae',0,2.5,-3.0)); s.add(box(12,1.1,0.34,'#8a4b2a',0,0.55,-2.98));
  for(const x of [-3.6,3.6]) s.add(box(0.3,5,0.16,'#fff2df',x,2.5,-2.82));
  const menu=sign(['BURGER  $5','FRIES  $3','SHAKE  $4'],2.4,1.15,{w:768,h:384,bg:'#16283a',fg:'#ffe9b0',accent:'#ffd23f'});
  menu.position.set(-1.9,3.15,-2.8); s.add(menu);
  s.add(rbox(1.35,1.0,0.09,0.04,'#14181f',1.55,3.05,-2.82));
  const board=new THREE.Mesh(new THREE.PlaneGeometry(1.22,0.88),new THREE.MeshBasicMaterial({map:textTex(screen,{w:512,h:384})}));
  board.position.set(1.55,3.05,-2.76); s.add(board);
  // shelves with jars/bottles right
  for(const y of [1.75,2.25]){ s.add(box(2.2,0.07,0.4,'#8a4b2a',2.6,y,-2.72));
    for(let i=0;i<6;i++) s.add(cyl(0.09,0.09,0.32,['#d94f30','#e8a13a','#2e7d6b','#c93a5e'][i%4],1.75+i*0.35,y+0.2,-2.72)); }
  // counter with top, register, burger dome, cups
  s.add(rbox(3.4,1.05,0.8,0.05,'#b33a1e',-0.9,0.53,-1.85));
  s.add(box(3.6,0.09,0.95,'#fff2df',-0.9,1.1,-1.85));
  s.add(rbox(0.5,0.42,0.42,0.04,'#2b3440',-2.2,1.36,-1.9));
  const reg=sign(['$47.00'],0.42,0.2,{w:384,h:192,bg:'#0a2e3f'}); reg.position.set(-2.2,1.42,-1.68); s.add(reg);
  const dome=new THREE.Mesh(new THREE.SphereGeometry(0.3,18,12,0,Math.PI*2,0,Math.PI/2),M('#c7d3df'));
  dome.position.set(-0.9,1.15,-1.85); s.add(dome);
  for(let i=0;i<3;i++) s.add(cyl(0.07,0.055,0.2,'#ffffff',0.15+i*0.28,1.25,-1.8));
  // hanging lamps: cord + cone shade + warm glow ball (light cone feel, no cast shadow)
  const lampMats=[];
  for(const x of [-2.4,-0.6,1.2,2.9]){
    s.add(cyl(0.015,0.015,1.1,'#2b3440',x,4.2,-1.5));
    const shade=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.34,20,1,true),M('#d94f30'));
    shade.position.set(x,3.62,-1.5); s.add(shade);
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.11,14,12),new THREE.MeshBasicMaterial({color:'#ffe9a8'}));
    bulb.position.set(x,3.48,-1.5); s.add(bulb); lampMats.push(bulb.material);
    const cone=new THREE.Mesh(new THREE.ConeGeometry(0.85,2.2,20,1,true),
      new THREE.MeshBasicMaterial({color:'#ffdf9e',transparent:true,opacity:0.13,side:THREE.DoubleSide,depthWrite:false}));
    cone.position.set(x,2.4,-1.5); s.add(cone); }
  // tables + stools foreground sides
  for(const x of [-3.1,3.2]){ s.add(cyl(0.55,0.55,0.07,'#fff2df',x,0.95,-0.2));
    s.add(cyl(0.05,0.05,0.92,'#2b3440',x,0.47,-0.2));
    s.add(cyl(0.24,0.24,0.08,'#d94f30',x-0.75,0.58,0.25)); s.add(cyl(0.04,0.04,0.55,'#2b3440',x-0.75,0.28,0.25)); }
  const key=new THREE.DirectionalLight(0xffe2b8,2.2); key.position.set(-3,5.5,3.5); s.add(key,key.target); key.target.position.set(0,1,-1.5);
  const warm=new THREE.PointLight(0xffc98a,30,13); warm.position.set(0,3.4,0.4); s.add(warm);
  const glowPt=new THREE.PointLight(0x7df9ff,4,7); glowPt.position.set(1.55,3.0,-1.9); s.add(glowPt);
  const redMat=new THREE.MeshBasicMaterial({color:0xff2222});
  const beacon=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),redMat); beacon.position.set(1.55,3.62,-2.74); s.add(beacon);
  return {redMat,glowPt};
}
/** Road INTERSECTION night: crosswalk, traffic light, car, buildings, lamps. */
export function buildIntersection(w,{screen=['9:14 PM','']}={}){
  const s=w.scene;
  s.add(box(14,0.06,9,'#2e3440',0,-0.05,0.5));
  for(let i=-3;i<=3;i++) s.add(box(0.55,0.02,2.6,'#f4f6f8',i*0.95,0.0,0.9));       // crosswalk
  for(let i=-4;i<=4;i++) s.add(box(0.8,0.02,0.13,'#ffd23f',i*1.5,0.0,-1.7));       // lane dashes
  s.add(box(14,0.16,1.6,'#9aa3ad',0,0.03,-3.1));                                   // far sidewalk
  for(const [x,h,c] of [[-4.6,7,'#54678c'],[-1.6,5.4,'#66799e'],[1.8,6.4,'#54678c'],[4.8,7.6,'#42557a']]){
    s.add(box(2.6,h,0.5,c,x,h/2,-4.4));
    for(let r=0;r<5;r++) for(let cc=0;cc<3;cc++)
      s.add(box(0.36,0.46,0.05,(r*3+cc)%3?'#ffe9a8':'#22304a',x-0.75+cc*0.75,1.2+r*1.15,-4.12)); }
  const shop=sign(['ZOOM EATS'],2.0,0.42,{w:768,h:160,bg:'#b33a1e',fg:'#ffe9b0',accent:'#ffe9b0'});
  shop.position.set(-1.6,3.1,-4.1); s.add(shop);
  // traffic light pole right
  s.add(cyl(0.05,0.07,3.6,'#2b3440',2.75,1.8,-1.15));
  s.add(rbox(0.34,0.95,0.24,0.05,'#14181f',2.75,3.35,-1.15));
  const tl={};
  for(const [n,y,c] of [['red',3.66,'#ff2222'],['amber',3.35,'#ffb020'],['green',3.04,'#2ee66b']]){
    const m=new THREE.MeshBasicMaterial({color:c}); tl[n]=m;
    const lamp=new THREE.Mesh(new THREE.SphereGeometry(0.1,14,12),m); lamp.position.set(2.75,y,-1.0); s.add(lamp); }
  // street lamps + glow cones
  for(const x of [-3.4,3.6]){ s.add(cyl(0.05,0.07,3.5,'#2b3440',x,1.75,-2.2));
    const head=new THREE.Mesh(new THREE.SphereGeometry(0.14,14,12),new THREE.MeshBasicMaterial({color:'#fff3b0'}));
    head.position.set(x,3.55,-2.2); s.add(head);
    const cone=new THREE.Mesh(new THREE.ConeGeometry(1.0,3.0,20,1,true),
      new THREE.MeshBasicMaterial({color:'#ffdf9e',transparent:true,opacity:0.10,side:THREE.DoubleSide,depthWrite:false}));
    cone.position.set(x,2.0,-2.2); s.add(cone); }
  // car (animated by scene): body, cabin, wheels, headlights
  const car=new THREE.Group();
  car.add(rbox(2.3,0.55,1.05,0.14,'#2e6fd8',0,0.55,0));
  car.add(rbox(1.25,0.52,0.95,0.14,'#9fd4ff',-0.1,1.05,0));
  car.add(box(1.3,0.1,1.0,'#2e6fd8',-0.1,1.34,0));
  for(const x of [-0.78,0.78]) for(const z of [-0.52,0.52]){
    const wh=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.09,12,24),M('#14181f'));
    wh.position.set(x,0.28,z); car.add(wh);
    car.add(cyl(0.1,0.1,0.08,'#c7d3df',x,0.28,z,Math.PI/2)); }
  for(const z of [-0.34,0.34]){ const hl=new THREE.Mesh(new THREE.SphereGeometry(0.1,14,12),new THREE.MeshBasicMaterial({color:'#fff3b0'}));
    hl.position.set(1.16,0.62,z); car.add(hl); }
  const plate=sign(['9:14'],0.44,0.2,{w:384,h:160,bg:'#ffffff',fg:'#16283a',accent:'#e3262b'});
  plate.position.set(1.17,0.38,0); plate.rotation.y=Math.PI/2; car.add(plate);
  car.position.set(-4.6,0,-0.55); s.add(car);
  const key=new THREE.DirectionalLight(0xbfd4ff,1.5); key.position.set(3.5,6,3.5); s.add(key,key.target); key.target.position.set(0,1,-1);
  const warm=new THREE.PointLight(0xffc98a,22,13); warm.position.set(0,3.4,1.2); s.add(warm);
  const glowPt=new THREE.PointLight(0x7df9ff,4,7); glowPt.position.set(0,1.8,0.6); s.add(glowPt);
  return {redMat:tl.red,glowPt,car,tl};
}
