// PlotVote Part 14 — true 3D cutout engine (NASA style), detailed bank set.
// Captions are burned later as big yellow-keyword ASS (caption:false here). Vote card also ASS overlay.
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildBank, moneyBill, goldenKey } from './props.js';
import WORDS from './words.js';

const MILO = { id: 'milo', body: PALETTE.outfitTeal, pattern: ['vest', 'collar'], hat: 'cap', hatColor: PALETTE.hatRed, hair: 'tuft', turn: 0.4 };
const GUARD = { id: 'guard', body: '#34479a', pattern: ['pinstripe', 'tie', 'belt'], tie: '#ffd23f', hat: 'cap', hatColor: '#16283a', hair: 'part', turn: -0.35 };
// line start times (voice-ep11 timing), shot cuts 0.15s before each line; last shot holds vote card
const T = [0.4, 2.342, 5.568, 7.364, 9.544, 11.124, 13.564, 15.787, 18.64, 20.671, 23.453, 25.41, 28.256, 29.566, 32.518, 35.044, 38.294];
const END = 43.5;

function shot({ screen, lightsOut = false, blackCard = false, billOut = 0,
  milo = ['stand', 'neutral'], guard = ['stand', 'neutral'],
  miloPos = [-0.58, 0, -0.55], guardPos = [-1.28, 0, -0.78],
  size = 'medium', yaw = -0.15, x = 0.46, angle = 'eye', holdBill = false,
  swapsM = [], swapsG = [], camTo = null, shakeMilo = false, speak = 'milo', gaze = 'partner', holdKey = false }) {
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
    if (shakeMilo) { m.motion.rock = 0.045; m.motion.rockHz = 3.2; }
    if (swapsM.length) m.swaps(swapsM);
    if (swapsG.length) g.swaps(swapsG);
    // red camera light blink + screen glow pulse (pure function of shot-local t)
    w.onUpdate((t) => {
      refs.redMat.color.setHex(Math.sin(t * 6.28) > 0.2 ? 0xff2222 : 0x661111);
      refs.glowPt.intensity = (lightsOut ? 14 : 3) + Math.sin(t * 9) * 0.8;
    });
    const A = frameShot([m, g], { size, yaw, x, angle });
    const B = camTo || frameShot([m, g], { size: size === 'close' ? 'close' : 'medium', yaw: yaw + 0.22, x: x + 0.05, angle });
    const nudge = (k, s) => ({ ...k, pos: k.pos.map((v, i) => v + [0.03, 0, -0.02][i] * s), look: k.look.map((v, i) => v + [0.03, 0, -0.02][i] * s) });
    w.cameraFn = keyedCamera([
      { t: 0, ...A }, { t: 0.55, ...nudge(A, 0.55), ease: 'linear' }, { t: 1.55, ...B },
    ], { drift: [0.03, 0, -0.02], wobble: 0.12, seed: 11 });
    return w;
  };
}

const DEFS = [
  shot({'milo': ['hold', 'surprised'], 'guard': ['point', 'surprised'], 'size': 'close', 'yaw': -0.3, 'x': 0.42, 'gaze': 'camera', 'holdKey': true, 'speak': 'milo', 'screen': ['VAULT 7', 'TONIGHT']}),
  shot({'milo': ['push', 'neutral'], 'guard': ['raise', 'angry'], 'yaw': -0.2, 'x': 0.46, 'miloPos': [0.05, 0, -0.75], 'speak': 'guard', 'screen': ['SEALED', '10 YEARS']}),
  shot({'milo': ['hold', 'surprised'], 'guard': ['lean', 'neutral'], 'yaw': -0.38, 'x': 0.42, 'gaze': 'atm', 'miloPos': [0.0, 0, -0.7], 'holdKey': true, 'speak': 'milo', 'screen': ['KEY', 'TURNING']}),
  shot({'milo': ['lean', 'surprised'], 'guard': ['point', 'neutral'], 'yaw': 0.2, 'x': 0.5, 'gaze': 'atm', 'speak': 'guard', 'screen': ['GUARD', '']}),
  shot({'milo': ['hold', 'surprised'], 'guard': ['hips', 'neutral'], 'size': 'close', 'yaw': 0.28, 'x': 0.52, 'holdKey': true, 'speak': 'milo', 'screen': ['BOX 7', 'GUARD']}),
  shot({'milo': ['lean', 'neutral'], 'guard': ['point', 'angry'], 'yaw': 0.1, 'x': 0.48, 'speak': 'guard', 'screen': ['DO NOT', 'OPEN']}),
  shot({'milo': ['hold', 'happy'], 'guard': ['stunned', 'stunned'], 'yaw': -0.2, 'x': 0.46, 'blackCard': true, 'holdKey': true, 'speak': 'milo', 'screen': ['MILO', 'TOMORROW']}),
  shot({'milo': ['hold', 'neutral'], 'guard': ['point', 'angry'], 'yaw': 0.18, 'x': 0.5, 'holdBill': true, 'speak': 'guard', 'screen': ['10 YEARS', 'AGO']}),
  shot({'milo': ['hold', 'shout'], 'guard': ['raise', 'shout'], 'size': 'close', 'yaw': -0.35, 'x': 0.44, 'miloPos': [0.05, 0, -0.75], 'gaze': 'atm', 'holdBill': true, 'speak': 'milo', 'screen': ['$700', 'INSIDE']}),
  shot({'milo': ['stunned', 'surprised'], 'guard': ['point', 'surprised'], 'yaw': 0.25, 'x': 0.52, 'lightsOut': true, 'speak': 'guard', 'screen': ['A PRICE', 'FOR EVERY $']}),
  shot({'milo': ['hold', 'stunned'], 'guard': ['stand', 'neutral'], 'size': 'close', 'yaw': -0.25, 'x': 0.46, 'shakeMilo': true, 'lightsOut': true, 'speak': 'milo', 'screen': ['ONE', 'MEMORY'], 'miloPos': [-0.36, 0, -0.45], 'guardPos': [-1.36, 0, -0.62]}),
  shot({'milo': ['lean', 'surprised'], 'guard': ['hips', 'angry'], 'yaw': 0.2, 'x': 0.5, 'lightsOut': true, 'speak': 'guard', 'screen': ['DAUGHTER', 'NAME']}),
  shot({'milo': ['point', 'surprised'], 'guard': ['lean', 'neutral'], 'yaw': -0.3, 'x': 0.44, 'gaze': 'atm', 'miloPos': [0.0, 0, -0.7], 'billOut': 1, 'speak': 'milo', 'screen': ['FORGOT', 'HER NAME?']}),
  shot({'milo': ['lean', 'neutral'], 'guard': ['point', 'neutral'], 'yaw': 0.15, 'x': 0.5, 'blackCard': true, 'gaze': 'atm', 'speak': 'guard', 'screen': ['FACE YES', 'NAME NO']}),
  shot({'milo': ['point', 'shout'], 'guard': ['stunned', 'stunned'], 'size': 'close', 'yaw': 0.28, 'x': 0.52, 'blackCard': true, 'speak': 'milo', 'screen': ['$700 OR', 'MEMORY?']}),
  shot({'milo': ['shrug', 'surprised'], 'guard': ['raise', 'shout'], 'yaw': -0.1, 'x': 0.48, 'angle': 'low', 'speak': 'guard', 'screen': ['60', 'SECONDS'], 'miloPos': [-0.36, 0, -0.45], 'guardPos': [-1.36, 0, -0.62]}),
  shot({'milo': ['point', 'surprised'], 'guard': ['point', 'neutral'], 'yaw': 0, 'x': 0.5, 'gaze': 'camera', 'miloPos': [-0.36, 0, -0.45], 'guardPos': [-1.36, 0, -0.62], 'speak': 'milo', 'screen': ['YOUR VOTE', 'DECIDES']}),
];

const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));

export default film({ words: WORDS, caption: false, shots });
