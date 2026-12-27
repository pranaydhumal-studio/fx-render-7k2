
// Series 2 demo V2 — reference grammar: 3 locations, action every beat, macro inserts.
import { Card, film, frameShot, keyedCamera, World } from 'cutout';
import { buildHub, buildInterior, buildIntersection, tomorrowPhone, parcel } from './props.js';
import WORDS from './words.js';
const LEO={id:'leo',body:'#f2762e',pattern:['vest','collar','belt'],hat:'cap',hatColor:'#16283a',hair:'tuft',turn:0.4};
const ZARA={id:'zara',body:'#12808a',pattern:['collar','belt'],hair:'ponytail',hairColor:'#241a12',hairTie:'#ffd23f',turn:-0.35};
const T=[0.12, 2.282, 4.615, 6.755, 8.725, 10.781, 12.461], END=15.0;
const DUR=T.map((s,i)=>(i===T.length-1?END:T[i+1]-0.1)-(i===0?0:s-0.1));
function make(o){ return ()=>{
  const w=new World({grade:'interior'});
  const refs=o.set==='interior'?buildInterior(w,{screen:o.screen})
    :o.set==='road'?buildIntersection(w,{screen:o.screen})
    :buildHub(w,{screen:o.screen,lightsOut:!!o.lightsOut});
  const cards={};
  for(const c of o.chars){
    const card=w.addCard(new Card(c.who==='leo'?LEO:ZARA,{pose:c.pose,expr:c.expr,name:c.who,marks:{turn:c.turn??0}})).at(...c.pos);
    cards[c.who]=card;
    if(c.holdPhone)card.hold(tomorrowPhone(c.phoneLines||['47 ORDERS','TOMORROW']),{hand:'hold'});
    if(c.holdParcel)card.hold(parcel(),{hand:'hold'});
    if(c.nod)card.nodding=true;
    if(c.move){const[fx,fz]=c.move[0],[tx,tz]=c.move[1],dur=DUR[o.i],bob=c.run?0.07:0.035,fr=c.run?11:7.5;
      card.group.position.set(fx,c.y||0,fz);
      w.onUpdate((t)=>{const u=Math.min(1,t/Math.max(0.1,dur-0.1));const e=c.run?u:u*u*(3-2*u);
        card.group.position.set(fx+(tx-fx)*e,(c.y||0)+Math.abs(Math.sin(t*fr))*bob,fz+(tz-fz)*e);});}
  }
  if(cards.leo&&cards.zara&&o.gaze==='partner'){cards.leo.lookAt(cards.zara);cards.zara.lookAt(cards.leo);}
  if(cards.zara&&o.gaze==='offright')cards.zara.lookAt([2.2,1.3,-0.4],0.6);
  if(o.car&&refs.car){const[from,to]=o.car,dur=DUR[o.i];
    w.onUpdate((t)=>{const u=Math.min(1,t/Math.max(0.1,dur-0.05));const e=1-Math.pow(1-u,3);
      refs.car.position.x=from+(to-from)*e;});}
  w.onUpdate((t)=>{if(refs.redMat)refs.redMat.color.setHex(Math.sin(t*6.28)>0.2?0xff2222:0x661111);
    if(refs.glowPt)refs.glowPt.intensity=4+Math.sin(t*9)*0.9;});
  const tgt=(s)=>s==='leo'?[cards.leo]:s==='zara'?[cards.zara]:s==='both'?[cards.leo,cards.zara]:[s];
  const A=frameShot(tgt(o.cam.target),o.cam);
  const B=o.camTo?frameShot(tgt(o.camTo.target),o.camTo)
    :frameShot(tgt(o.cam.target),{...o.cam,yaw:(o.cam.yaw||0)+0.16,size:typeof o.cam.size==='number'?o.cam.size*1.18:o.cam.size});
  const dur=DUR[o.i];
  w.cameraFn=keyedCamera([{t:0,...A},{t:Math.max(0.5,dur-0.08),...B}],{drift:[0.02,0,-0.015],wobble:0.14,seed:31+o.i});
  return w;
};}
const DEFS=[
 // 1 STREET solo close push-in, phone macro-ish
 make({i:0,set:'street',screen:['47 ORDERS','TOMORROW'],gaze:'camera',
  chars:[{who:'leo',pose:'hold',expr:'surprised',pos:[-0.3,0,-0.55],turn:0.4,holdPhone:true}],
  cam:{target:'leo',size:0.34,yaw:-0.3,x:0.5,fov:52}}),
 // 2 INTERIOR: Leo RUNS in with parcel past counter, Zara points (action, new location)
 make({i:1,set:'interior',screen:['ZOOM EATS','PICKUP'],gaze:'partner',
  chars:[{who:'leo',pose:'run',expr:'surprised',pos:[1.85,0,0.45],move:[[1.85,0.45],[0.45,-0.1]],run:true,turn:-0.9,holdParcel:true},
         {who:'zara',pose:'point',expr:'angry',pos:[-0.95,0,-0.85],turn:0.9}],
  cam:{target:[0.25,0,-0.45],size:0.115,yaw:-0.08,x:0.5,fov:72,headAt:0.42},
  camTo:{target:[-0.15,0,-0.55],size:0.145,yaw:0.12,x:0.5,fov:64,headAt:0.42}}),
 // 3 PHONE MACRO insert interior, screen fills frame edge
 make({i:2,set:'interior',screen:['LEO','CRASH 9:14'],gaze:'camera',
  chars:[{who:'leo',pose:'hold',expr:'stunned',pos:[-0.25,0,-0.45],turn:0.3,holdPhone:true,phoneLines:['LEO','CRASH 9:14']}],
  cam:{target:'leo',size:0.46,yaw:-0.18,x:0.5,fov:46}}),
 // 4 INTERIOR Zara solo reaction, lamp glow, tracking drift
 make({i:3,set:'interior',screen:['CRASH?','9:14'],gaze:'offright',
  chars:[{who:'zara',pose:'shout',expr:'shout',pos:[-0.85,0,-0.75],turn:-0.7,nod:true}],
  cam:{target:'zara',size:'close',yaw:0.32,x:0.46,fov:54}}),
 // 5 ROAD intersection: Leo runs crosswalk, car brakes toward him (near-miss)
 make({i:4,set:'road',screen:['9:14 PM',''],gaze:'camera',car:[-4.3,-1.75],
  chars:[{who:'leo',pose:'run',expr:'surprised',pos:[1.15,0,0.85],move:[[1.15,0.85],[0.1,0.85]],run:true,turn:-0.9,holdParcel:true}],
  cam:{target:[0.35,0,0.25],size:0.16,yaw:0.14,x:0.55,fov:72,headAt:0.44,angle:'low'},
  camTo:{target:[-0.15,0,0.35],size:0.2,yaw:-0.05,x:0.5,fov:62,headAt:0.42,angle:'low'}}),
 // 6 ROAD low macro: car headlights/plate + Leo stunned, Zara shouts offscreen
 make({i:5,set:'road',screen:['STOP',''],gaze:'camera',car:[-1.55,-1.3],
  chars:[{who:'leo',pose:'stunned',expr:'stunned',pos:[0.35,0,0.55],turn:-0.6,holdParcel:true}],
  cam:{target:'leo',size:0.3,yaw:0.42,x:0.62,fov:50,angle:'low'}}),
 // 7 STREET solo low cliffhanger + vote
 make({i:6,set:'street',screen:['ACCEPTED',''],lightsOut:true,gaze:'camera',
  chars:[{who:'leo',pose:'stunned',expr:'stunned',pos:[-0.2,0,-0.5],turn:0.35,holdPhone:true,phoneLines:['ACCEPTED','9:14']}],
  cam:{target:'leo',size:'close',yaw:0.22,x:0.5,angle:'low',fov:52}}),
];
const shots=DEFS.map((build,i)=>({from:i===0?0:+(T[i]-0.1).toFixed(3),
  to:i===DEFS.length-1?END:+(T[i+1]-0.1).toFixed(3),build}));
export default film({words:WORDS,caption:false,shots});
