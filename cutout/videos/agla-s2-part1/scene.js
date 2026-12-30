// Agla Series 2 Part 1 Cricket Trial — LightVerse cricket ground. Captions ASS later.
import { Card, film, frameShot, keyedCamera, World } from 'cutout';
import { buildGround, cricketBall, moneyBundle, phoneCall, tornShoes, trialLetter } from './props.js';
import WORDS from './words.js';
const ARMAAN = { id: 'armaan', body: '#1f6fd1', pattern: ['collar'], hair: 'tuft', turn: 0.4 };
const COACH = { id: 'coach', body: '#d97b2f', pattern: ['collar', 'belt'], hair: 'part', turn: -0.35 };
const MAA = { id: 'maa', body: '#b83a6e', pattern: ['collar'], hair: 'curls', turn: -0.35 };
const T = [0.0, 3.822, 8.051, 12.426, 16.676, 21.132, 24.702, 27.813, 31.599, 35.708, 39.498];
const END = 48.398;
function shot({ screen, a = ['stand', 'neutral'], b = ['stand', 'neutral'],
  aPos = [-0.52, 0, -0.55], bPos = [-1.22, 0, -0.78], size = 'medium', yaw = -0.15, x = 0.46,
  holdBall = false, holdLetter = false, holdShoes = false, holdMoney = false, moneyLabel = '₹300', holdPhone = false,
  swapsA = [], speak = 'armaan', gaze = 'partner', partner = 'coach' }) {
  return () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildGround(w, { screen });
    const turnA = gaze === 'camera' ? 0.4 : -1;
    const turnB = gaze === 'camera' ? -0.35 : 1;
    const r = w.addCard(new Card(ARMAAN, { pose: a[0], expr: a[1], name: 'armaan', marks: { turn: turnA } })).at(...aPos);
    const o = w.addCard(new Card(partner === 'maa' ? MAA : COACH, { pose: b[0], expr: b[1], name: 'partner', marks: { turn: turnB } })).at(...bPos);
    if (gaze === 'partner') { r.lookAt(o); o.lookAt(r); }
    if (speak === 'armaan') o.nodding = true; else r.nodding = true;
    if (holdBall) r.hold(cricketBall(), { hand: 'hold' });
    if (holdLetter) o.hold(trialLetter(), { hand: 'hold' });
    if (holdShoes) r.hold(tornShoes(), { hand: 'hold' });
    if (holdMoney) r.hold(moneyBundle(moneyLabel), { hand: 'hold' });
    if (holdPhone) r.hold(phoneCall(), { hand: 'hold' });
    if (swapsA.length) r.swaps(swapsA);
    const A = frameShot([r, o], { size, yaw, x, angle: 'eye' });
    const B = frameShot([r, o], { size: size === 'close' ? 'close' : 'medium', yaw: yaw + 0.22, x: x + 0.05, angle: 'eye' });
    const nudge = (k, s) => ({ ...k, pos: k.pos.map((v, i) => v + [0.03, 0, -0.02][i] * s), look: k.look.map((v, i) => v + [0.03, 0, -0.02][i] * s) });
    w.cameraFn = keyedCamera([{ t: 0, ...A }, { t: 0.55, ...nudge(A, 0.55), ease: 'linear' }, { t: 1.55, ...B }],
      { drift: [0.03, 0, -0.02], wobble: 0.12, seed: 31 });
    return w;
  };
}
const DEFS = [
  shot({ gaze: 'camera', screen: ['TRIAL 7 DIN!', 'JEB ₹300!'], a: ['raise', 'shout'], b: ['lean', 'surprised'], holdShoes: true, size: 'close', yaw: -0.3, x: 0.42,
    swapsA: [{ t: 1.6, pose: 'point', expr: 'surprised' }] }),
  shot({ speak: 'coach', screen: ['DISTRICT TRIAL!', '7 DIN BAS!'], a: ['hold', 'surprised'], b: ['point', 'happy'], holdLetter: true, yaw: 0.18, x: 0.5 }),
  shot({ screen: ['SHOES ₹1,200!', 'PAAS ₹300!'], a: ['hold', 'surprised'], b: ['stand', 'neutral'], holdShoes: true, size: 'close', yaw: -0.2, x: 0.46 }),
  shot({ speak: 'maa', partner: 'maa', screen: ['GHAR KA', 'KHAANA?'], a: ['stand', 'surprised'], b: ['shrug', 'neutral'], holdBall: true, yaw: -0.1, x: 0.48 }),
  shot({ partner: 'maa', gaze: 'camera', screen: ['EK MAUKA!', 'GHAR BADLEGA!'], a: ['point', 'happy'], b: ['stand', 'neutral'], holdBall: true, yaw: -0.28, x: 0.44 }),
  shot({ speak: 'coach', screen: ['YORKER', 'DIKHA!'], a: ['lean', 'surprised'], b: ['point', 'neutral'], holdBall: true, yaw: 0.05, x: 0.48 }),
  shot({ gaze: 'camera', screen: ['STUMPS UDD!', 'SPEED 120!'], a: ['raise', 'shout'], b: ['lean', 'surprised'], holdBall: true, size: 'close', yaw: -0.35, x: 0.4,
    swapsA: [{ t: 1.4, pose: 'point', expr: 'happy' }] }),
  shot({ speak: 'coach', screen: ['SHABAASH!', 'SHOES PHATE?'], a: ['hold', 'surprised'], b: ['point', 'neutral'], holdShoes: true, yaw: -0.15, x: 0.46 }),
  shot({ screen: ['₹900 KA', 'JUGAAD?'], a: ['hold', 'surprised'], b: ['shrug', 'neutral'], holdMoney: true, moneyLabel: 'JEB ₹300', size: 'close', yaw: 0.15, x: 0.5 }),
  shot({ gaze: 'camera', screen: ['7 DIN!', 'EK TRIAL!'], a: ['raise', 'happy'], b: ['point', 'happy'], holdBall: true, yaw: -0.25, x: 0.44 }),
  shot({ gaze: 'camera', screen: ['SERIES 2', 'VOTE KARO!'], a: ['point', 'surprised'], b: ['point', 'neutral'], holdBall: true,
    aPos: [-0.46, 0, -0.45], bPos: [-1.16, 0, -0.62], yaw: 0, x: 0.5 }),
];
const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));
export default film({ words: WORDS, caption: false, shots });
