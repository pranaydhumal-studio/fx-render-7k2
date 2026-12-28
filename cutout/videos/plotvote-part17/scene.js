// PlotVote Part 17 — true 3D cutout engine (NASA style), detailed bank set.
// Captions are burned later as big yellow-keyword ASS (caption:false here). Vote card also ASS overlay.
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildBank, moneyBill, goldenKey } from './props.js';
import WORDS from './words.js';

const MILO = { id: 'milo', body: PALETTE.outfitTeal, pattern: ['vest', 'collar'], hat: 'cap', hatColor: PALETTE.hatRed, hair: 'tuft', turn: 0.4 };
const GUARD = { id: 'guard', body: '#34479a', pattern: ['pinstripe', 'tie', 'belt'], tie: '#ffd23f', hat: 'cap', hatColor: '#16283a', hair: 'part', turn: -0.35 };
// line start times (voice-ep11 timing), shot cuts 0.15s before each line; last shot holds vote card
const T = [0.4, 2.385, 5.141, 7.172, 9.876, 11.676, 14.786, 16.863, 19.44, 21.56, 24.285, 25.979, 28.547, 30.454, 33.03, 35.223, 37.727];
const END = 43.5;

function shot({ screen, lightsOut = false, blackCard = false, billOut = 0,
  milo = ['stand', 'neutral'], guard = ['stand', 'neutral'],
  miloPos = [-0.58, 0, -0.55], guardPos = [-1.28, 0, -0.78],
  size = 'medium', yaw = -0.15, x = 0.46, angle = 'eye', holdBill = false,
  swapsM = [], swapsG = [], camTo = null, shakeMilo = false, speak = 'milo', gaze = 'partner', holdKey = false, solo = false }) {
  return () => {
    const w = new World({ grade: 'interior' });
    const refs = buildBank(w, { screen, lightsOut, blackCard, billOut });
    // eye-lines (Pranay 25 Dec 2026): dialogue = look at EACH OTHER (pupils + body turn + listener nod);
    // gaze 'camera' only for vote/hook-to-audience, 'atm' when reading the screen then back to partner.
    const turnM = gaze === 'camera' ? 0.4 : gaze === 'atm' ? 1 : -1;    // Milo right of Guard: partner is screen-left, ATM screen-right
    const turnG = gaze === 'camera' ? -0.35 : gaze === 'atm' ? 1 : 1;
    const m = w.addCard(new Card(MILO, { pose: milo[0], expr: milo[1], name: 'milo', marks: { turn: turnM } })).at(...miloPos);
    const g = w.addCard(new Card(GUARD, { pose: guard[0], expr: guard[1], name: 'guard', marks: { turn: turnG } })).at(...guardPos);
    if (gaze === 'partner') { m.lookAt(g); g.lookAt(m); }
    else if (gaze === 'atm') { m.lookAt([0.85, 1.2, -1.6], 0.5); g.lookAt(m); }
    if (speak === 'milo') g.nodding = true; else if (speak === 'guard') m.nodding = true;
    if (holdBill) m.hold(moneyBill(), { hand: 'hold' });
    if (holdKey) m.hold(goldenKey(), { hand: 'hold' });
    if (solo && speak === 'milo') g.at(guardPos[0], 0, 2.2);
    if (solo && speak === 'guard') m.at(miloPos[0], 0, 2.2);
    if (shakeMilo) { m.motion.rock = 0.045; m.motion.rockHz = 3.2; }
    if (swapsM.length) m.swaps(swapsM);
    if (swapsG.length) g.swaps(swapsG);
    // red camera light blink + screen glow pulse (pure function of shot-local t)
    w.onUpdate((t) => {
      refs.redMat.color.setHex(Math.sin(t * 6.28) > 0.2 ? 0xff2222 : 0x661111);
      refs.glowPt.intensity = (lightsOut ? 14 : 3) + Math.sin(t * 9) * 0.8;
    });
    const A = frameShot(solo ? [speak === 'milo' ? m : g] : [m, g], { size, yaw, x, angle });
    const B = camTo || frameShot(solo ? [speak === 'milo' ? m : g] : [m, g], { size: size === 'close' ? 'close' : 'medium', yaw: yaw + 0.22, x: x + 0.05, angle });
    const nudge = (k, s) => ({ ...k, pos: k.pos.map((v, i) => v + [0.03, 0, -0.02][i] * s), look: k.look.map((v, i) => v + [0.03, 0, -0.02][i] * s) });
    w.cameraFn = keyedCamera([
      { t: 0, ...A }, { t: 0.55, ...nudge(A, 0.55), ease: 'linear' }, { t: 1.55, ...B },
    ], { drift: [0.03, 0, -0.02], wobble: 0.12, seed: 11 });
    return w;
  };
}

const DEFS = [
  shot({'milo': ['hold', 'happy'], 'guard': ['stand', 'neutral'], 'yaw': 0.28, 'x': 0.53, 'gaze': 'camera', 'miloPos': [-0.34, 0, -0.42], 'guardPos': [-1.19, 0, -0.6], 'holdBill': true, 'lightsOut': true, 'speak': 'milo', 'screen': ['ONE', 'BILL']}),
  shot({'milo': ['lean', 'surprised'], 'guard': ['raise', 'shout'], 'yaw': 0.28, 'x': 0.36, 'miloPos': [-0.62, 0, -0.72], 'guardPos': [-1.47, 0, -0.9], 'lightsOut': false, 'solo': true, 'size': 'close', 'speak': 'guard', 'screen': ['MAYA', '']}),
  shot({'milo': ['cheer', 'happy'], 'guard': ['hips', 'angry'], 'yaw': 0.28, 'x': 0.64, 'gaze': 'atm', 'miloPos': [-0.32, 0, -0.68], 'guardPos': [-1.17, 0, -0.86], 'billOut': 1, 'lightsOut': true, 'solo': true, 'size': 'close', 'speak': 'milo', 'screen': ['ACCEPTED', '\u2713']}),
  shot({'milo': ['hold', 'surprised'], 'guard': ['point', 'surprised'], 'yaw': -0.28, 'x': 0.64, 'miloPos': [-0.42, 0, -0.42], 'guardPos': [-1.27, 0, -0.6], 'holdKey': true, 'lightsOut': false, 'solo': true, 'size': 'medium', 'speak': 'guard', 'screen': ['KEY', 'GLOWING']}),
  shot({'milo': ['stunned', 'shout'], 'guard': ['lean', 'neutral'], 'yaw': -0.28, 'x': 0.36, 'gaze': 'camera', 'miloPos': [-0.33, 0, -0.42], 'guardPos': [-1.18, 0, -0.6], 'shakeMilo': true, 'lightsOut': true, 'solo': true, 'size': 'medium', 'speak': 'milo', 'screen': ['5 OF 7', '']}),
  shot({'milo': ['lean', 'surprised'], 'guard': ['point', 'angry'], 'yaw': 0.28, 'x': 0.36, 'miloPos': [-0.62, 0, -0.72], 'guardPos': [-1.47, 0, -0.9], 'lightsOut': false, 'solo': true, 'size': 'close', 'speak': 'guard', 'screen': ['SPEND =', 'PRESS']}),
  shot({'milo': ['hold', 'stunned'], 'guard': ['stunned', 'stunned'], 'yaw': 0.28, 'x': 0.64, 'lightsOut': true, 'miloPos': [-0.58, 0, -0.5], 'guardPos': [-1.43, 0, -0.68], 'holdBill': true, 'solo': true, 'size': 'close', 'speak': 'milo', 'screen': ['$2,000', 'GONE']}),
  shot({'milo': ['shrug', 'surprised'], 'guard': ['hips', 'neutral'], 'yaw': -0.28, 'x': 0.64, 'miloPos': [-0.62, 0, -0.72], 'guardPos': [-1.47, 0, -0.9], 'lightsOut': false, 'solo': true, 'size': 'medium', 'speak': 'guard', 'screen': ['TAKES', 'MORE']}),
  shot({'milo': ['hold', 'neutral'], 'guard': ['stand', 'neutral'], 'yaw': -0.28, 'x': 0.43, 'miloPos': [-0.35, 0, -0.42], 'guardPos': [-1.2, 0, -0.6], 'holdBill': true, 'lightsOut': true, 'speak': 'milo', 'screen': ['$100', 'LEFT']}),
  shot({'milo': ['point', 'surprised'], 'guard': ['lean', 'surprised'], 'yaw': 0.28, 'x': 0.36, 'gaze': 'atm', 'blackCard': true, 'miloPos': [-0.32, 0, -0.72], 'guardPos': [-1.17, 0, -0.9], 'lightsOut': false, 'solo': true, 'size': 'close', 'speak': 'guard', 'screen': ['CAMERA', 'DOOR']}),
  shot({'milo': ['lean', 'surprised'], 'guard': ['point', 'surprised'], 'yaw': 0.28, 'x': 0.64, 'gaze': 'atm', 'miloPos': [-0.62, 0, -0.58], 'guardPos': [-1.47, 0, -0.76], 'lightsOut': true, 'solo': true, 'size': 'close', 'speak': 'milo', 'screen': ['OUTSIDE', '']}),
  shot({'milo': ['stunned', 'surprised'], 'guard': ['raise', 'shout'], 'yaw': -0.28, 'x': 0.64, 'miloPos': [-0.62, 0, -0.72], 'guardPos': [-1.47, 0, -0.9], 'lightsOut': false, 'solo': true, 'size': 'medium', 'speak': 'guard', 'screen': ['MAYA', '']}),
  shot({'milo': ['hold', 'surprised'], 'guard': ['lean', 'neutral'], 'yaw': -0.28, 'x': 0.36, 'miloPos': [-0.4, 0, -0.42], 'guardPos': [-1.25, 0, -0.6], 'holdKey': true, 'lightsOut': true, 'solo': true, 'size': 'medium', 'speak': 'milo', 'screen': ['GOLDEN', 'KEY']}),
  shot({'milo': ['lean', 'neutral'], 'guard': ['point', 'neutral'], 'yaw': 0.28, 'x': 0.36, 'lightsOut': false, 'miloPos': [-0.62, 0, -0.62], 'guardPos': [-1.47, 0, -0.8], 'solo': true, 'size': 'close', 'speak': 'guard', 'screen': ['SHE PRESSED', 'CANCEL']}),
  shot({'milo': ['point', 'shout'], 'guard': ['stunned', 'stunned'], 'yaw': 0.28, 'x': 0.64, 'gaze': 'atm', 'blackCard': true, 'miloPos': [-0.32, 0, -0.72], 'guardPos': [-1.17, 0, -0.9], 'lightsOut': true, 'solo': true, 'size': 'close', 'speak': 'milo', 'screen': ['PRESS 6', 'OR SHE PAYS']}),
  shot({'milo': ['lean', 'surprised'], 'guard': ['raise', 'shout'], 'yaw': -0.28, 'x': 0.64, 'miloPos': [-0.62, 0, -0.72], 'guardPos': [-1.47, 0, -0.9], 'lightsOut': false, 'solo': true, 'size': 'medium', 'speak': 'guard', 'screen': ['OPEN', 'THE DOOR']}),
  shot({'milo': ['point', 'surprised'], 'guard': ['point', 'neutral'], 'yaw': 0, 'x': 0.5, 'gaze': 'camera', 'miloPos': [-0.36, 0, -0.45], 'guardPos': [-1.21, 0, -0.63], 'lightsOut': true, 'speak': 'milo', 'screen': ['YOUR VOTE', 'DECIDES']}),
];

const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));

export default film({ words: WORDS, caption: false, shots });
