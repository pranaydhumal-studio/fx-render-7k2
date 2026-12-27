
// PlotVote SERIES 2 SHOT-VARIETY DEMO 15s — Leo (rider) + Zara (dispatcher), tomorrow-phone.
// 7 shots: solo close, walking entry wide, phone/scooter OTS, Zara solo insert,
// tracking walking two-shot, phone prop insert, solo low cliffhanger + vote tease.
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildHub, tomorrowPhone, parcel } from './props.js';
import WORDS from './words.js';
const LEO = { id:'leo', body:'#f2762e', pattern:['vest','collar','belt'], hat:'cap', hatColor:'#16283a', hair:'tuft', turn:0.4 };
const ZARA = { id:'zara', body:'#12808a', pattern:['collar','belt'], hair:'ponytail', hairColor:'#241a12', hairTie:'#ffd23f', turn:-0.35 };
const T = [0.15, 2.342, 4.811, 6.47, 8.618, 10.703, 12.701];
const END = 15.0;
const DUR = T.map((s,i)=> (i===T.length-1? END : T[i+1]-0.12) - (i===0?0:s-0.12));
function make(o){
  return () => {
    const w = new World({ grade:'interior' });
    const refs = buildHub(w, { screen:o.screen, lightsOut:!!o.lightsOut });
    const cards = {};
    for (const c of o.chars){
      const def = c.who==='leo'? LEO : ZARA;
      const card = w.addCard(new Card(def,{pose:c.pose,expr:c.expr,name:c.who,marks:{turn:c.turn??0}})).at(...c.pos);
      cards[c.who]=card;
      if (c.holdPhone) card.hold(tomorrowPhone(c.phoneLines||['47 ORDERS','TOMORROW']),{hand:'hold'});
      if (c.holdParcel) card.hold(parcel(),{hand:'hold'});
      if (c.nod) card.nodding=true;
      if (c.move){
        const [fx,fz]=c.move[0],[tx,tz]=c.move[1],dur=DUR[o.i];
        card.group.position.set(fx,0,fz);
        w.onUpdate((t)=>{ const u=Math.min(1,t/Math.max(0.1,dur-0.15)); const e=u*u*(3-2*u);
          card.group.position.set(fx+(tx-fx)*e, Math.abs(Math.sin(t*7.5))*0.035, fz+(tz-fz)*e); });
      }
    }
    if (cards.leo && cards.zara && o.gaze==='partner'){ cards.leo.lookAt(cards.zara); cards.zara.lookAt(cards.leo); }
    if (cards.leo && o.gaze==='scooter') cards.leo.lookAt([1.55,0.9,-1.15],0.6);
    if (cards.zara && o.gaze==='offleft') cards.zara.lookAt([-2.4,1.3,-0.5],0.6);
    w.onUpdate((t)=>{ refs.redMat.color.setHex(Math.sin(t*6.28)>0.2?0xff2222:0x661111);
      refs.glowPt.intensity=(o.lightsOut?12:3)+Math.sin(t*9)*0.8; });
    const tgt=(s)=> s==='leo'?[cards.leo] : s==='zara'?[cards.zara] : s==='both'?[cards.leo,cards.zara] : [s];
    const A=frameShot(tgt(o.cam.target),o.cam);
    const B=o.camTo? frameShot(tgt(o.camTo.target),o.camTo)
      : frameShot(tgt(o.cam.target),{...o.cam,yaw:(o.cam.yaw||0)+0.18,x:(o.cam.x??0.5)+0.04});
    const dur=DUR[o.i];
    w.cameraFn=keyedCamera([{t:0,...A},{t:Math.max(0.6,dur-0.1),...B}],{drift:[0.02,0,-0.015],wobble:0.12,seed:21+o.i});
    return w;
  };
}
const DEFS=[
 // 1 Leo SOLO close hook, phone in hand (Zara absent)
 make({i:0,screen:['47 ORDERS','TOMORROW'],gaze:'camera',
   chars:[{who:'leo',pose:'hold',expr:'surprised',pos:[-0.3,0,-0.55],turn:0.4,holdPhone:true}],
   cam:{target:'leo',size:'close',yaw:-0.28,x:0.5}}),
 // 2 WIDE entry: Leo walks in carrying parcel, Zara at door left pointing
 make({i:1,screen:['ZOOM EATS','PICKUP'],gaze:'partner',
   chars:[{who:'leo',pose:'walk',expr:'neutral',pos:[1.35,0,0.35],move:[[1.35,0.35],[0.4,-0.3]],turn:-0.9,holdParcel:true,nod:true},
          {who:'zara',pose:'point',expr:'angry',pos:[-1.05,0,-0.95],turn:0.9}],
   cam:{target:[0.05,0,-0.5],size:0.125,yaw:-0.05,x:0.5,fov:72,headAt:0.4}}),
 // 3 OVER-SHOULDER: Leo foreground, scooter + order board behind, phone up
 make({i:2,screen:['LEO','CRASH 9:14'],gaze:'scooter',
   chars:[{who:'leo',pose:'hold',expr:'surprised',pos:[-0.15,0,-0.45],turn:0.9,holdPhone:true,phoneLines:['LEO','CRASH 9:14']}],
   cam:{target:'leo',size:'medium',yaw:-0.38,x:0.36}}),
 // 4 Zara SOLO reaction insert close (Leo absent)
 make({i:3,screen:['CRASH?','9:14'],lightsOut:true,gaze:'offleft',
   chars:[{who:'zara',pose:'stunned',expr:'surprised',pos:[-0.75,0,-0.6],turn:-0.7}],
   cam:{target:'zara',size:'close',yaw:0.3,x:0.5}}),
 // 5 TRACKING walking two-shot along sidewalk, camera tracks
 make({i:4,screen:['LAST','DELIVERY'],gaze:'partner',
   chars:[{who:'leo',pose:'walk',expr:'surprised',pos:[-1.7,0,-0.25],move:[[-1.7,-0.25],[-0.3,-0.25]],turn:-0.7,holdParcel:true},
          {who:'zara',pose:'walk',expr:'neutral',pos:[-2.5,0,-0.65],move:[[-2.5,-0.65],[-1.1,-0.65]],turn:0.7,nod:true}],
   cam:{target:[-2.1,0,-0.45],size:'medium',yaw:-0.15,x:0.5},
   camTo:{target:[-0.7,0,-0.45],size:'medium',yaw:0.1,x:0.5}}),
 // 6 PROP INSERT: phone tight in Leo hands, Zara voice offscreen
 make({i:5,screen:['ORDER 47','9:14 PM'],lightsOut:true,gaze:'camera',
   chars:[{who:'leo',pose:'hold',expr:'stunned',pos:[-0.3,0,-0.5],turn:0.3,holdPhone:true,phoneLines:['ORDER 47','9:14 PM']}],
   cam:{target:'leo',size:0.42,yaw:-0.2,x:0.5}}),
 // 7 SOLO low cliffhanger + vote tease (ASS card)
 make({i:6,screen:['ACCEPTED',''],lightsOut:true,gaze:'camera',
   chars:[{who:'leo',pose:'stunned',expr:'stunned',pos:[-0.2,0,-0.5],turn:0.35,holdPhone:true,phoneLines:['ACCEPTED','9:14']}],
   cam:{target:'leo',size:'close',yaw:0.22,x:0.5,angle:'low'}}),
];
const shots=DEFS.map((build,i)=>({from:i===0?0:+(T[i]-0.12).toFixed(3),
  to:i===DEFS.length-1?END:+(T[i+1]-0.12).toFixed(3),build}));
export default film({words:WORDS,caption:false,shots});
