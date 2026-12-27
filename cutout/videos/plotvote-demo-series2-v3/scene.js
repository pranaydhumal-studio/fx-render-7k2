// Series 2 demo V3 — CINEMATIC engine mode proof: StickRig v2 thin limbs, spot cones + dust,
// cast shadows ON (cinematic:true), textured dressing, particles, camera presets per beat.
import * as THREE from 'three';
import { StickRig, film, World, cineShot, cineBox, cineAtmosphere, spotCone, warmGlow,
  dustMotes, sparks, smokePuff, sparkle, crackLines } from 'cutout';
import { buildHub, buildInterior, buildIntersection, tomorrowPhone, parcel } from './props.js';
import WORDS from './words.js';
import PARAMS from './params.json' with { type: 'json' };
import { setCineParams, CINE_PARAMS } from 'cutout';
setCineParams(PARAMS); // zero-token improver edits params.json, never this file
const LEO={id:'leo',body:'#f2762e',accent:'#16283a',hat:'cap',badge:true,turn:0.4,carry:true};
const ZARA={id:'zara',body:'#12808a',accent:'#0d3a3e',hair:'ponytail',hairColor:'#241a12',turn:-0.35};
const T=[0.12,2.282,4.615,6.755,8.725,10.781,12.461], END=15.0;
const DUR=T.map((s,i)=>(i===T.length-1?END:T[i+1]-0.1)-(i===0?0:s-0.1));
function dress(w,set){
  cineAtmosphere(w,{fog:set==='road'?0x10131e:0x1c140e,near:15,far:48,ambK:0.5});
  dustMotes(w,{});
  // textured foreground dressing: brick pier left, wood crates right (3rd depth layer)
  w.scene.add(cineBox('brick','#9a5a44',0.7,3.4,0.7,-2.9,1.7,0.9,0.2));
  w.scene.add(cineBox('wood','#a97a4a',0.85,0.85,0.85,2.85,0.43,0.75,-0.25));
  w.scene.add(cineBox('wood','#96703f',0.66,0.66,0.66,2.7,1.18,0.7,0.15));
  w.scene.add(cineBox('dirt','#7a6248',9,0.08,1.1,0,0.01,1.55));
  // extra foreground dressing pieces (improver param: dressing count, reference sets are dense)
  const extra=[['wood','#8a6238',-2.2,0.3,1.15],['brick','#7d4c38',2.35,0.35,1.2],['metal','#5d6a72',-3.3,0.5,0.2],
    ['wood','#a97a4a',3.35,0.3,0.1],['brick','#9a5a44',-1.7,0.25,1.35],['metal','#6b7a80',1.85,0.28,1.3]];
  for(let k=4;k<Math.min(10,CINE_PARAMS.dressing);k++){const[kind,col,x,y,z]=extra[k-4];
    w.scene.add(cineBox(kind,col,0.6,0.6,0.6,x,y,z,k*0.35));}
}
function make(o){ return ()=>{
  const w=new World({grade:'interior',cinematic:true});
  const refs=o.set==='interior'?buildInterior(w,{screen:o.screen})
    :o.set==='road'?buildIntersection(w,{screen:o.screen})
    :buildHub(w,{screen:o.screen,lightsOut:!!o.lightsOut});
  dress(w,o.set);
  const rigs={};
  for(const c of o.chars){
    const rig=w.addCard(new StickRig(c.who==='leo'?LEO:ZARA,{pose:c.pose,expr:c.expr,name:c.who})).at(...c.pos);
    rig.turn=c.turn??0; rigs[c.who]=rig;
    if(c.holdPhone)rig.hold(tomorrowPhone(c.phoneLines||['47 ORDERS','TOMORROW']),{y:0.8,scale:0.7});
    if(c.holdParcel)rig.hold(parcel(),{y:0.82,scale:0.78});
    if(c.nod)rig.nodding=true;
    if(c.move){const[fx,fz]=c.move[0],[tx,tz]=c.move[1],dur=DUR[o.i];
      rig.group.position.set(fx,0,fz);
      w.onUpdate((t)=>{const u=Math.min(1,t/Math.max(0.1,dur-0.08));
        const e=c.run?u:u*u*(3-2*u);
        rig.group.position.set(fx+(tx-fx)*e,0,fz+(tz-fz)*e);});}
    if(c.exprAt)w.onUpdate((t)=>{ if(t>c.exprAt[0]*CINE_PARAMS.exprTimeK) rig.set(c.exprAt[2]||c.pose,c.exprAt[1]); });
  }
  if(rigs.leo&&rigs.zara){rigs.leo.lookAt(rigs.zara);rigs.zara.lookAt(rigs.leo);}
  // cinematic light + fx per beat
  const hero=rigs.leo||rigs.zara, hp=hero.group.position;
  spotCone(w,{at:[hp.x-1.4,4.4,hp.z+1.6],target:[hp.x,0.8,hp.z],intensity:o.set==='road'?85:62,opacity:0.07});
  warmGlow(w,{at:[hp.x+1.7,1.9,hp.z-0.7],intensity:7,halo:0.7});
  if(o.fx==='sparkle')sparkle(w,{at:[hp.x,1.05,hp.z+0.25]});
  if(o.fx==='crack')crackLines(w,{at:[hp.x+0.75,1.5,-2.55],t0:0.55,r:0.85});
  if(o.fx==='brake'){sparks(w,{at:[-1.15,0.3,-0.1],t0:0.95});smokePuff(w,{at:[-1.3,0.45,-0.1],t0:1.0});}
  if(o.car&&refs.car){const[from,to]=o.car,dur=DUR[o.i];
    w.onUpdate((t)=>{const u=Math.min(1,t/Math.max(0.1,dur-0.05));const e=1-Math.pow(1-u,3);
      refs.car.position.x=from+(to-from)*e;});}
  w.onUpdate((t)=>{if(refs.redMat)refs.redMat.color.setHex(Math.sin(t*6.28)>0.2?0xff2222:0x661111);});
  const tgt=o.cam.target==='leo'?rigs.leo:o.cam.target==='zara'?rigs.zara:o.cam.target;
  w.cameraFn=cineShot(o.cam.kind,{target:tgt,dur:DUR[o.i],size:o.cam.size,yaw:o.cam.yaw||0,
    x:o.cam.x??0.5,fov:o.cam.fov||56,seed:41+o.i});
  return w;
};}
const DEFS=[
 make({i:0,set:'street',screen:['47 ORDERS','TOMORROW'],fx:'sparkle',
  chars:[{who:'leo',pose:'hold',expr:'shocked',pos:[-0.3,0,-0.55],turn:0.4,holdPhone:true,exprAt:[1.15,'smug','hold']}],
  cam:{kind:'pushIn',target:'leo',size:0.32,yaw:-0.28,fov:52}}),
 make({i:1,set:'interior',screen:['ZOOM EATS','PICKUP'],
  chars:[{who:'leo',pose:'run',expr:'shocked',pos:[1.85,0,0.45],move:[[1.85,0.45],[0.28,-0.1]],run:true,turn:-0.9,holdParcel:true},
         {who:'zara',pose:'point',expr:'angry',pos:[-0.68,0,-0.85],turn:0.9}],
  cam:{kind:'tracking',target:[0.2,0,-0.35],size:0.115,yaw:0.05,fov:68}}),
 make({i:2,set:'interior',screen:['LEO','CRASH 9:14'],fx:'crack',
  chars:[{who:'leo',pose:'hold',expr:'stunned',pos:[-0.25,0,-0.45],turn:0.3,holdPhone:true,phoneLines:['LEO','CRASH 9:14']}],
  cam:{kind:'macro',target:'leo',yaw:-0.16}}),
 make({i:3,set:'interior',screen:['CRASH?','9:14'],
  chars:[{who:'zara',pose:'point',expr:'shout',pos:[-0.85,0,-0.75],turn:-0.7,nod:true,exprAt:[0.9,'angry','hips']}],
  cam:{kind:'overShoulder',target:'zara',size:0.3,yaw:0.3,fov:54}}),
 make({i:4,set:'road',screen:['9:14 PM',''],car:[-4.3,-1.8],fx:'brake',
  chars:[{who:'leo',pose:'run',expr:'shocked',pos:[1.15,0,0.85],move:[[1.15,0.85],[0.05,0.85]],run:true,turn:-0.9,holdParcel:true}],
  cam:{kind:'lowHero',target:[0.35,0,0.5],size:0.14,yaw:0.1,fov:66}}),
 make({i:5,set:'road',screen:['STOP',''],car:[-1.7,-1.35],fx:'brake',
  chars:[{who:'leo',pose:'stunned',expr:'stunned',pos:[0.35,0,0.55],turn:-0.6,holdParcel:true,exprAt:[0.8,'shocked','stunned']}],
  cam:{kind:'lowHero',target:'leo',size:0.27,yaw:0.4,x:0.6,fov:50}}),
 make({i:6,set:'street',screen:['ACCEPTED',''],lightsOut:true,fx:'sparkle',
  chars:[{who:'leo',pose:'hold',expr:'stunned',pos:[-0.2,0,-0.5],turn:0.35,holdPhone:true,phoneLines:['ACCEPTED','9:14'],exprAt:[1.2,'smug','hold']}],
  cam:{kind:'zoomReveal',target:'leo',size:0.3,yaw:0.2,fov:52}}),
];
const shots=DEFS.map((build,i)=>({from:i===0?0:+(T[i]-0.1).toFixed(3),
  to:i===DEFS.length-1?END:+(T[i+1]-0.1).toFixed(3),build}));
export default film({words:WORDS,caption:false,shots});
