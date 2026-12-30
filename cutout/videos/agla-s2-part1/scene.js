// Agla S2 Part1 v2 — Ricks/NASA grammar (Pranay 30 Dec: standing dialogue boring).
// 22 shots, movement every shot, 4 locations: gali / coach ground / ghar / pitch close.
// Same voice/timing/captions. Captions ASS later.
import { Card, film, frameShot, keyedCamera, World } from 'cutout';
import { buildGround, buildHome, buildGali, buildPitch, cricketBall, moneyBundle, tornShoes, trialLetter, stumpSet, thali } from './props.js';
import WORDS from './words.js';
const CAST = {
  armaan: { id:'armaan', body:'#1f6fd1', pattern:['collar'], hair:'tuft', turn:0.4 },
  coach: { id:'coach', body:'#d97b2f', pattern:['collar','belt'], hair:'part', turn:-0.35 },
  maa: { id:'maa', body:'#b83a6e', pattern:['collar'], hair:'curls', turn:-0.35 },
};
const END = 48.398;
// shot boundaries: pattern interrupt ~2.2s, cuts inside lines on beats
const B = [0,1.9,3.67,5.9,7.9,10.1,12.27,14.5,16.5,18.7,20.78,22.6,24.55,26.1,27.66,29.6,31.45,33.5,35.55,37.4,39.35,43.0,END];
const DUR = B.slice(0,-1).map((s,i)=>B[i+1]-s);
function make(o){
  return () => {
    const w = new World({ grade:'exterior', shadows:false });
    const loc = o.loc||'ground';
    if(loc==='ground') buildGround(w,{screen:o.screen});
    else if(loc==='home') buildHome(w,{screen:o.screen});
    else if(loc==='gali') buildGali(w,{screen:o.screen});
    else buildPitch(w,{screen:o.screen});
    const cards={};
    for(const c of o.chars){
      const card=w.addCard(new Card(CAST[c.who],{pose:c.pose,expr:c.expr,name:c.who,marks:{turn:c.turn??0}})).at(...c.pos);
      cards[c.who]=card;
      if(c.holdBall) card.hold(cricketBall(),{hand:'hold'});
      if(c.holdLetter) card.hold(trialLetter(),{hand:'hold'});
      if(c.holdShoes) card.hold(tornShoes(),{hand:'hold'});
      if(c.holdMoney) card.hold(moneyBundle(c.moneyLabel||'₹300'),{hand:'hold'});
      if(c.holdThali) card.hold(thali(),{hand:'hold'});
      if(c.nod) card.nodding=true;
      if(c.swaps) card.swaps(c.swaps);
      if(c.rock){ card.motion.rock=c.rock; card.motion.rockHz=c.rockHz||1.6; }
      if(c.move){
        const [fx,fz]=c.move[0],[tx,tz]=c.move[1],dur=DUR[o.i];
        const t0=c.moveT0??0, t1=c.moveT1??Math.max(0.2,dur-0.1);
        const bounce=c.bounce??0.04, hz=c.hz??7.5;
        card.group.position.set(fx,0,fz);
        w.onUpdate((t)=>{ const u=Math.min(1,Math.max(0,(t-t0)/(t1-t0))); const e=u*u*(3-2*u);
          const moving=(t>t0&&t<t1)?1:0;
          card.group.position.set(fx+(tx-fx)*e, moving*Math.abs(Math.sin(t*hz))*bounce, fz+(tz-fz)*e); });
      }
    }
    if(o.gaze==='partner'&&cards.armaan&&(cards.coach||cards.maa)){
      const p=cards.coach||cards.maa; cards.armaan.lookAt(p); p.lookAt(cards.armaan);
    }
    if(o.ballFly){ // yorker: ball streaks to stumps, bails fly
      const ball=cricketBall(); ball.scale.setScalar(0.75); w.scene.add(ball);
      const st=stumpSet(); st.position.set(0.4,0,-3.35); w.scene.add(st);
      const dur=DUR[o.i];
      w.onUpdate((t)=>{ const u=Math.min(1,t/Math.max(0.2,dur*0.55));
        ball.position.set(0.4, 1.55-1.15*u+0.25*Math.sin(u*Math.PI), 0.9-4.15*u);
        if(u>=1){ st.rotation.x=-Math.min(1,(t-dur*0.55)*3)*1.25; st.position.y=Math.sin(Math.min(1,(t-dur*0.55)*3)*Math.PI)*0.35; } });
    }
    if(o.stumps){ const st=stumpSet(); st.position.set(...o.stumps); w.scene.add(st);
      w.onUpdate((t)=>{ st.rotation.x=-Math.min(1,t*2.2)*1.3; st.position.y=Math.sin(Math.min(1,t*2.2)*Math.PI)*0.4; }); }
    const tgt=(s)=> Array.isArray(s)?[s]:[cards[s]];
    const A=frameShot(tgt(o.cam.target),o.cam);
    const Bm=o.camTo?frameShot(tgt(o.camTo.target),o.camTo)
      :frameShot(tgt(o.cam.target),{...o.cam,yaw:(o.cam.yaw||0)+0.22,x:(o.cam.x??0.5)+0.04});
    const dur=DUR[o.i];
    w.cameraFn=keyedCamera([{t:0,...A},{t:Math.max(0.5,dur-0.08),...Bm}],{drift:[0.03,0,-0.02],wobble:0.12,seed:41+o.i});
    return w;
  };
}
const DEFS=[
// 1 HOOK gali: Armaan RUNS toward camera, ball in hand, torn-shoe energy
make({i:0,loc:'gali',screen:['TRIAL 7 DIN!','JEB ₹300!'],
 chars:[{who:'armaan',pose:'run',expr:'shout',pos:[0.1,0,0.9],move:[[0.1,0.9],[-0.25,-0.55]],turn:0.35,holdBall:true,bounce:0.06,hz:9}],
 cam:{target:[0,0.4,0.2],size:'medium',yaw:-0.25,x:0.5},
 camTo:{target:'armaan',size:'close',yaw:-0.1,x:0.48}}),
// 2 ZOOM-OUT reveal maidan: Armaan runs to pitch, coach enters left
make({i:1,loc:'ground',screen:['TRIAL 7 DIN!','SHOES PHATE!'],
 chars:[{who:'armaan',pose:'run',expr:'surprised',pos:[-0.3,0,0.7],move:[[-0.3,0.7],[0.55,-0.9]],turn:-0.6,holdBall:true,bounce:0.06,hz:9},
        {who:'coach',pose:'walk',expr:'happy',pos:[-2.6,0,-1.1],move:[[-2.6,-1.1],[-1.35,-0.95]],turn:0.8,holdLetter:true}],
 cam:{target:'armaan',size:'close',yaw:-0.3,x:0.45},
 camTo:{target:[0,0.3,-0.7],size:0.12,yaw:0.05,x:0.5,fov:72,headAt:0.42}}),
// 3 Coach walks in waving letter, Armaan turns
make({i:2,loc:'ground',screen:['DISTRICT TRIAL!','7 DIN BAS!'],gaze:'partner',
 chars:[{who:'coach',pose:'walk',expr:'happy',pos:[-1.75,0,-0.5],move:[[-1.75,-0.5],[-1.15,-0.8]],turn:0.85,holdLetter:true,swaps:[{t:1.5,pose:'point',expr:'happy'}]},
        {who:'armaan',pose:'stand',expr:'surprised',pos:[-0.15,0,-0.6],move:[[-0.15,-0.6],[-0.35,-0.6]],turn:-0.9,nod:true}],
 cam:{target:[-1.2,0.3,-0.7],size:'medium',yaw:0.2,x:0.5},
 camTo:{target:[-0.75,0.3,-0.7],size:0.20,yaw:-0.12,x:0.5,headAt:0.4}}),
// 4 Letter insert close + Armaan solo reaction
make({i:3,loc:'ground',screen:['LETTER AAYA!','7 DIN!'],
 chars:[{who:'coach',pose:'hold',expr:'happy',pos:[-0.85,0,-0.7],move:[[-0.85,-0.7],[-0.7,-0.55]],turn:0.5,holdLetter:true},
        {who:'armaan',pose:'stunned',expr:'stunned',pos:[0.35,0,-0.5],turn:-0.7,swaps:[{t:0.9,pose:'cheer',expr:'happy'}],rock:0.05,rockHz:2.4}],
 cam:{target:[-0.25,0.3,-0.6],size:0.20,yaw:0.2,x:0.5,headAt:0.4},
 camTo:{target:'armaan',size:'medium',yaw:-0.25,x:0.5}}),
// 5 Gali shoe dukaan: Armaan walks holding torn shoes, coach follows
make({i:4,loc:'gali',screen:['SHOES ₹1,200!','PAAS ₹300!'],gaze:'partner',
 chars:[{who:'armaan',pose:'walk',expr:'surprised',pos:[-1.9,0,-0.2],move:[[-1.9,-0.2],[-0.5,-0.7]],turn:-0.7,holdShoes:true},
        {who:'coach',pose:'walk',expr:'neutral',pos:[-2.25,0,-0.7],move:[[-2.25,-0.7],[-1.55,-0.95]],turn:0.8,nod:true}],
 cam:{target:[-1.9,0.3,-0.4],size:'medium',yaw:-0.15,x:0.5},
 camTo:{target:[-0.9,0.3,-0.8],size:0.20,yaw:0.15,x:0.5,headAt:0.4}}),
// 6 Shoes+money close orbit, Armaan solo
make({i:5,loc:'gali',screen:['₹1,200 vs ₹300',''],
 chars:[{who:'armaan',pose:'hold',expr:'surprised',pos:[-0.3,0,-0.55],move:[[-0.3,-0.55],[-0.15,-0.45]],turn:0.4,holdShoes:true,swaps:[{t:1.1,pose:'shrug',expr:'stunned'}],rock:0.04}],
 cam:{target:'armaan',size:0.30,yaw:-0.35,x:0.5},
 camTo:{target:'armaan',size:'close',yaw:0.3,x:0.5}}),
// 7 GHAR: Maa enters with thali, Armaan walks in
make({i:6,loc:'home',screen:['GHAR KA','KHAANA?'],gaze:'partner',
 chars:[{who:'maa',pose:'walk',expr:'neutral',pos:[-1.15,0,-1.0],move:[[-1.15,-1.0],[-0.85,-0.85]],turn:0.85,holdThali:true},
        {who:'armaan',pose:'walk',expr:'neutral',pos:[0.55,0,-0.3],move:[[0.55,-0.3],[0.05,-0.65]],turn:-0.85,holdBall:true,nod:true}],
 cam:{target:[-0.3,0.3,-0.8],size:0.20,yaw:0.08,x:0.5,fov:70,headAt:0.4},
 camTo:{target:[-0.55,0.3,-0.75],size:0.20,yaw:-0.1,x:0.5,headAt:0.4}}),
// 8 Maa solo close, walks to charpai, shrug
make({i:7,loc:'home',screen:['PET BHAREGA','KYA?'],
 chars:[{who:'maa',pose:'walk',expr:'neutral',pos:[-1.3,0,-0.7],move:[[-1.3,-0.7],[-0.35,-0.6]],turn:0.55,holdThali:true,swaps:[{t:1.2,pose:'shrug',expr:'surprised'}]}],
 cam:{target:'maa',size:'medium',yaw:0.3,x:0.45},
 camTo:{target:'maa',size:'close',yaw:-0.2,x:0.52}}),
// 9 Armaan promise low angle, steps toward Maa
make({i:8,loc:'home',screen:['EK MAUKA!','GHAR BADLEGA!'],gaze:'partner',
 chars:[{who:'armaan',pose:'point',expr:'happy',pos:[0.5,0,-0.4],move:[[0.5,-0.4],[-0.1,-0.6]],turn:-0.8,holdBall:true,swaps:[{t:1.2,pose:'raise',expr:'shout'}]},
        {who:'maa',pose:'stand',expr:'neutral',pos:[-1.25,0,-0.85],turn:0.85,nod:true}],
 cam:{target:'armaan',size:'medium',yaw:-0.3,x:0.45,angle:'low'},
 camTo:{target:[-0.6,0.3,-0.7],size:0.20,yaw:0.12,x:0.5,headAt:0.4}}),
// 10 Armaan RUNS OUT door into gali (exit -> tracking)
make({i:9,loc:'gali',screen:['EK TRIAL!','BAS EK MAUKA!'],
 chars:[{who:'armaan',pose:'run',expr:'happy',pos:[-2.5,0,-1.2],move:[[-2.5,-1.2],[0.6,-0.35]],turn:-1.0,holdBall:true,bounce:0.06,hz:9}],
 cam:{target:[-2.2,0.3,-1.0],size:'medium',yaw:0.2,x:0.5},
 camTo:{target:[0.3,0.3,-0.4],size:'medium',yaw:-0.2,x:0.5}}),
// 11 Coach ground challenge: coach points, Armaan run-up starts behind
make({i:10,loc:'pitch',screen:['YORKER','DIKHA!'],gaze:'partner',
 chars:[{who:'coach',pose:'point',expr:'neutral',pos:[-1.5,0,-1.6],move:[[-1.5,-1.6],[-1.15,-1.3]],turn:0.9,swaps:[{t:1.0,pose:'raise',expr:'shout'}]},
        {who:'armaan',pose:'run',expr:'surprised',pos:[1.8,0,1.2],move:[[1.8,1.2],[0.7,0.2]],turn:-0.5,holdBall:true,bounce:0.06,hz:9}],
 cam:{target:'coach',size:'medium',yaw:0.25,x:0.42},
 camTo:{target:[0,0.3,-0.5],size:0.15,yaw:-0.05,x:0.5,fov:70,headAt:0.42}}),
// 12 RUN-UP tracking side shot pitch
make({i:11,loc:'pitch',screen:['PHATE SHOES','MEIN YORKER!'],
 chars:[{who:'armaan',pose:'run',expr:'shout',pos:[-2.4,0,0.6],move:[[-2.4,0.6],[0.35,-0.5]],turn:-1.05,holdBall:true,bounce:0.07,hz:10}],
 cam:{target:[-2.2,0.3,0.5],size:'medium',yaw:-0.1,x:0.5},
 camTo:{target:[0.2,0.3,-0.5],size:'medium',yaw:0.2,x:0.5}}),
// 13 BOWLING ACTION: leap + arm swing swaps, ball flies, stumps hit
make({i:12,loc:'pitch',screen:['YE LO SIR!',''],ballFly:true,
 chars:[{who:'armaan',pose:'run',expr:'shout',pos:[0.15,0,0.75],move:[[0.15,0.75],[0.4,-0.15]],moveT1:0.75,turn:-0.4,bounce:0.09,hz:10,
   swaps:[{t:0.55,pose:'lift',expr:'shout'},{t:0.85,pose:'push',expr:'shout'},{t:1.2,pose:'cheer',expr:'happy'}]}],
 cam:{target:'armaan',size:'medium',yaw:-0.35,x:0.42},
 camTo:{target:[0.3,0.5,-1.9],size:0.16,yaw:0.35,x:0.5,fov:70,headAt:0.38}}),
// 14 Stumps insert flying + coach cheer entry
make({i:13,loc:'pitch',screen:['STUMPS UDD!','SPEED 120!'],stumps:[0.4,0,-3.35],
 chars:[{who:'coach',pose:'run',expr:'happy',pos:[-1.9,0,-1.8],move:[[-1.9,-1.8],[-0.9,-2.2]],turn:0.9,bounce:0.05,hz:8,swaps:[{t:0.9,pose:'cheer',expr:'happy'}]},
        {who:'armaan',pose:'cheer',expr:'happy',pos:[1.15,0,-0.9],move:[[1.15,-0.9],[0.95,-1.5]],turn:-0.8,rock:0.06,rockHz:2.6}],
 cam:{target:[0.2,0.3,-2.6],size:0.17,yaw:0.12,x:0.5,fov:70,headAt:0.4},
 camTo:{target:[0,0.3,-1.8],size:0.16,yaw:-0.12,x:0.5,fov:70,headAt:0.4}}),
// 15 Coach walks to Armaan, warning point at shoes
make({i:14,loc:'ground',screen:['SHABAASH!','SHOES PHATE?'],gaze:'partner',
 chars:[{who:'coach',pose:'walk',expr:'happy',pos:[-2.3,0,-0.6],move:[[-2.3,-0.6],[-1.2,-0.8]],turn:0.85,swaps:[{t:1.1,pose:'point',expr:'neutral'}]},
        {who:'armaan',pose:'hold',expr:'happy',pos:[-0.1,0,-0.6],move:[[-0.1,-0.6],[-0.3,-0.6]],turn:-0.9,holdShoes:true,nod:true}],
 cam:{target:[-0.85,0.3,-0.7],size:0.18,yaw:0.15,x:0.5,headAt:0.4},
 camTo:{target:[-0.75,0.3,-0.7],size:0.20,yaw:-0.15,x:0.5,headAt:0.4}}),
// 16 Armaan solo stunned close, coach exits frame
make({i:15,loc:'ground',screen:['BAHAR KAR','DENGE!'],
 chars:[{who:'armaan',pose:'stunned',expr:'stunned',pos:[-0.3,0,-0.55],move:[[-0.3,-0.55],[-0.2,-0.45]],turn:0.45,holdShoes:true,rock:0.05,rockHz:2.2},
        {who:'coach',pose:'walk',expr:'neutral',pos:[-1.3,0,-0.9],move:[[-1.3,-0.9],[-2.9,-1.1]],turn:1.0}],
 cam:{target:'armaan',size:'close',yaw:-0.3,x:0.5},
 camTo:{target:'armaan',size:0.30,yaw:0.25,x:0.5}}),
// 17 Gali dukaan walk counting money
make({i:16,loc:'gali',screen:['₹300 JEB MEIN','₹1,200 SHOES'],
 chars:[{who:'armaan',pose:'walk',expr:'surprised',pos:[1.9,0,-0.3],move:[[1.9,-0.3],[0.45,-0.75]],turn:0.9,holdMoney:true,moneyLabel:'JEB ₹300'}],
 cam:{target:[1.7,0.3,-0.4],size:'medium',yaw:0.15,x:0.5},
 camTo:{target:[0.6,0.3,-0.75],size:'medium',yaw:-0.2,x:0.48}}),
// 18 Money/shoes shop-window close zoom-out
make({i:17,loc:'gali',screen:['₹900 KA','JUGAAD?'],
 chars:[{who:'armaan',pose:'hold',expr:'stunned',pos:[0.55,0,-0.7],move:[[0.55,-0.7],[0.4,-0.6]],turn:-0.5,holdMoney:true,moneyLabel:'₹900?',swaps:[{t:1.0,pose:'shrug',expr:'surprised'}]}],
 cam:{target:'armaan',size:0.30,yaw:0.3,x:0.45},
 camTo:{target:[0.9,0.4,-1.2],size:0.15,yaw:-0.1,x:0.5,fov:70,headAt:0.42}}),
// 19 Maidan wide zoom-out: Armaan bowls again far
make({i:18,loc:'pitch',screen:['7 DIN!','EK TRIAL!'],
 chars:[{who:'armaan',pose:'run',expr:'happy',pos:[-0.6,0,1.0],move:[[-0.6,1.0],[0.35,-0.6]],turn:-0.5,holdBall:true,bounce:0.06,hz:9,
   swaps:[{t:1.25,pose:'lift',expr:'shout'},{t:1.55,pose:'push',expr:'happy'}]},
        {who:'coach',pose:'walk',expr:'happy',pos:[-2.7,0,-2.0],move:[[-2.7,-2.0],[-1.7,-1.9]],turn:0.9,nod:true}],
 cam:{target:'armaan',size:'medium',yaw:-0.25,x:0.45},
 camTo:{target:[0,0.3,-0.8],size:0.11,yaw:0.08,x:0.5,fov:72,headAt:0.42}}),
// 20 Solo low hero: raise ball, step in
make({i:19,loc:'ground',screen:['POORA GHAR','MERI BALL PAR!'],
 chars:[{who:'armaan',pose:'raise',expr:'happy',pos:[-0.45,0,-0.2],move:[[-0.45,-0.2],[-0.25,-0.55]],turn:0.4,holdBall:true,swaps:[{t:1.0,pose:'point',expr:'shout'}],rock:0.04}],
 cam:{target:'armaan',size:'medium',yaw:-0.3,x:0.48,angle:'low'},
 camTo:{target:'armaan',size:'close',yaw:0.2,x:0.5,angle:'low'}}),
// 21 Vote walk toward camera gali
make({i:20,loc:'gali',screen:['SERIES 2','VOTE KARO!'],
 chars:[{who:'armaan',pose:'walk',expr:'surprised',pos:[-1.6,0,0.5],move:[[-1.6,0.5],[-0.35,-0.5]],turn:-0.6,holdBall:true,swaps:[{t:1.8,pose:'point',expr:'happy'}]}],
 cam:{target:[-1.4,0.3,0.3],size:'medium',yaw:0.15,x:0.5},
 camTo:{target:'armaan',size:'close',yaw:-0.2,x:0.5}}),
// 22 Vote tracking two-shot ground, both walk, end point camera
make({i:21,loc:'ground',screen:['VOTE KARO!','A / B / C'],gaze:'partner',
 chars:[{who:'armaan',pose:'walk',expr:'happy',pos:[-2.0,0,-0.35],move:[[-2.0,-0.35],[-0.45,-0.6]],turn:-0.7,holdBall:true,swaps:[{t:3.6,pose:'point',expr:'shout'}]},
        {who:'coach',pose:'walk',expr:'happy',pos:[-2.9,0,-0.8],move:[[-2.9,-0.8],[-1.45,-0.95]],turn:0.8,nod:true,swaps:[{t:3.8,pose:'cheer',expr:'happy'}]}],
 cam:{target:[-2.3,0.3,-0.55],size:0.19,yaw:-0.1,x:0.5,headAt:0.4},
 camTo:{target:[-0.85,0.3,-0.75],size:0.20,yaw:0.15,x:0.5,headAt:0.4}}),
];
const shots=DEFS.map((build,i)=>({from:B[i],to:B[i+1],build}));
export default film({words:WORDS,caption:false,shots});
