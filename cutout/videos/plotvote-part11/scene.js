// PlotVote Part 11 "The Big ATM Said Milo's Name" — true 3D cutout engine (NASA style), detailed bank set.
// Captions are burned later as big yellow-keyword ASS (caption:false here). Vote card also ASS overlay.
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildBank, moneyBill } from './props.js';
import WORDS from './words.js';

const MILO = { id: 'milo', body: PALETTE.outfitTeal, pattern: ['vest', 'collar'], hat: 'cap', hatColor: PALETTE.hatRed, hair: 'tuft', turn: 0.4 };
const GUARD = { id: 'guard', body: '#34479a', pattern: ['pinstripe', 'tie', 'belt'], tie: '#ffd23f', hat: 'cap', hatColor: '#16283a', hair: 'part', turn: -0.35 };
// line start times (voice-ep11 timing), shot cuts 0.15s before each line; last shot holds vote card
const T = [0.4, 2.472, 6.23, 8.632, 12.0, 13.924, 16.745, 18.61, 21.142, 22.473, 24.437, 25.359, 28.318, 30.593, 33.072, 34.794, 38.026];
const END = 43.493;

function shot({ screen, lightsOut = false, blackCard = false, billOut = 0,
  milo = ['stand', 'neutral'], guard = ['stand', 'neutral'],
  miloPos = [-0.58, 0, -0.55], guardPos = [-1.28, 0, -0.78],
  size = 'medium', yaw = -0.15, x = 0.46, angle = 'eye', holdBill = false,
  swapsM = [], swapsG = [], camTo = null, shakeMilo = false, speak = 'milo', gaze = 'partner' }) {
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
  // 1 hook: shocked close, ATM screen HELLO MILO behind
  shot({ speak: 'milo', screen: ['HELLO,', 'MILO.'], milo: ['stunned', 'surprised'], guard: ['point', 'surprised'], size: 'close', yaw: -0.3, x: 0.42,
    swapsM: [{ t: 1.1, pose: 'point', expr: 'shout' }] }),
  // 2 Milo $100 guard $300 — both hold money stance
  shot({ speak: 'guard', screen: ['BALANCE', '$100'], milo: ['hold', 'neutral'], guard: ['hips', 'neutral'], holdBill: true, yaw: 0.18, x: 0.5 }),
  // 3 rent paid, Christmas over — calm, poster/sign visible wider
  shot({ speak: 'milo', screen: ['RENT', 'PAID ✓'], milo: ['thumb', 'happy'], guard: ['stand', 'happy'], size: 'full', yaw: 0.3, x: 0.5 }),
  // 4 screen lit HELLO MILO — push toward ATM side
  shot({ speak: 'guard', screen: ['HELLO,', 'MILO.'], milo: ['point', 'surprised'], guard: ['lean', 'neutral'], yaw: -0.42, x: 0.4 }),
  // 5 guard whispers it remembers you
  shot({ speak: 'milo', screen: ['I REMEMBER', 'YOU'], milo: ['lean', 'surprised'], guard: ['point', 'angry'], size: 'close', yaw: 0.25, x: 0.52 }),
  // 6 camera blinked red — low angle, dome above
  shot({ speak: 'guard', screen: ['RECORDING', '● REC'], milo: ['peek', 'surprised'], guard: ['point', 'angry'], angle: 'low', yaw: -0.1, x: 0.48 }),
  // 7 reached for Cancel then stopped — hand toward ATM
  shot({ speak: 'milo', screen: ['PRESS', 'CANCEL?'], milo: ['push', 'neutral'], guard: ['raise', 'shout'], miloPos: [0.05, 0, -0.75], yaw: -0.35, x: 0.44,
    swapsM: [{ t: 1.15, pose: 'stunned', expr: 'surprised' }] }),
  // 8 one press three choices
  shot({ speak: 'guard', screen: ['ONE PRESS', '3 CHOICES'], milo: ['shrug', 'surprised'], guard: ['hips', 'neutral'], yaw: 0.15, x: 0.5 }),
  // 9 whirred, black card printed
  shot({ speak: 'milo', gaze: 'atm', screen: ['PRINTING…'], blackCard: true, milo: ['point', 'surprised'], guard: ['lean', 'neutral'], miloPos: [0.0, 0, -0.7], yaw: -0.3, x: 0.44 }),
  // 10 PRESS ONCE TAKE $900
  shot({ speak: 'milo', gaze: 'atm', screen: ['PRESS ONCE', 'TAKE $900'], blackCard: true, milo: ['cheer', 'happy'], guard: ['stunned', 'stunned'], yaw: -0.2, x: 0.46 }),
  // 11 $900 that's my rent
  shot({ speak: 'milo', screen: ['$900', 'YOUR RENT'], milo: ['raise', 'shout'], guard: ['point', 'angry'], size: 'close', yaw: 0.28, x: 0.52 }),
  // 12 guard grabbed arm, that's the trap
  shot({ speak: 'guard', screen: ['TRUST ME', 'MILO'], milo: ['lean', 'surprised'], guard: ['push', 'angry'], guardPos: [-1.15, 0, -0.62], yaw: 0.1, x: 0.48 }),
  // 13 held last hundred shaking
  shot({ speak: 'milo', screen: ['LAST $100', 'KEEP IT?'], milo: ['hold', 'stunned'], guard: ['stand', 'neutral'], holdBill: true, shakeMilo: true, size: 'close', yaw: -0.25, x: 0.46 }),
  // 14 OR PRESS TWICE
  shot({ speak: 'guard', gaze: 'atm', screen: ['OR PRESS', 'TWICE'], milo: ['point', 'surprised'], guard: ['raise', 'shout'], yaw: -0.38, x: 0.42 }),
  // 15 lights OUT — dark bank, screen glow only
  shot({ speak: 'milo', screen: ['CHOOSE', 'NOW'], lightsOut: true, milo: ['stunned', 'stunned'], guard: ['stunned', 'surprised'], angle: 'low', yaw: 0.05, x: 0.48 }),
  // 16 Milo $100 ATM wants $900 — dark, bill in hand
  shot({ speak: 'guard', screen: ['GIVE BACK', '$900'], lightsOut: true, milo: ['hold', 'surprised'], guard: ['hips', 'angry'], holdBill: true, yaw: 0.2, x: 0.5 }),
  // 17 vote — both face camera, screen asks
  shot({ speak: 'milo', gaze: 'camera', screen: ['YOUR VOTE', 'DECIDES'], lightsOut: true, milo: ['point', 'surprised'], guard: ['point', 'neutral'],
    miloPos: [-0.52, 0, -0.45], guardPos: [-1.22, 0, -0.62], size: 'medium', yaw: 0, x: 0.5 }),
];

const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));

export default film({ words: WORDS, caption: false, shots });
