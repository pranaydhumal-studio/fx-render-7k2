// Agla Episode Part 10 "Uniform pocket mein ID card!" — LightVerse (LightEngine cutout), detailed office set.
// Captions burned later as big yellow-keyword ASS (caption:false). Vote card + badge also ASS overlay.
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildOffice, idCard, receiptPaper, registerBook, uniformShirt } from './props.js';
import WORDS from './words.js';

const ROHAN = { id: 'rohan', body: '#3f9a5c', pattern: ['collar'], hair: 'tuft', turn: 0.4 };
const OFFICER = { id: 'officer', body: '#34479a', pattern: ['pinstripe', 'tie', 'belt'], tie: '#e3262b', hair: 'part', turn: -0.35 };
// line start times (ep9 timing.json), shot cuts 0.15s before each line; last shot holds vote card
const T = [0.0, 4.263, 7.38, 9.891, 14.102, 17.469, 20.621, 23.889, 26.732, 30.099, 33.755];
const END = 43.226;

function shot({ screen, rohan = ['stand', 'neutral'], officer = ['stand', 'neutral'],
  rohanPos = [-0.52, 0, -0.55], officerPos = [-1.22, 0, -0.78],
  size = 'medium', yaw = -0.15, x = 0.46, angle = 'eye', holdReceipt = false, holdRegister = false, holdShirt = false, holdId = false,
  swapsR = [], swapsO = [], speak = 'rohan', gaze = 'partner' }) {
  return () => {
    const w = new World({ grade: 'interior' });
    const refs = buildOffice(w, { screen });
    // eye-lines: dialogue = look at EACH OTHER; camera only hook/vote-reminder/vote (audience address)
    const turnR = gaze === 'camera' ? 0.4 : -1;
    const turnO = gaze === 'camera' ? -0.35 : 1;
    const r = w.addCard(new Card(ROHAN, { pose: rohan[0], expr: rohan[1], name: 'rohan', marks: { turn: turnR } })).at(...rohanPos);
    const o = w.addCard(new Card(OFFICER, { pose: officer[0], expr: officer[1], name: 'officer', marks: { turn: turnO } })).at(...officerPos);
    if (gaze === 'partner') { r.lookAt(o); o.lookAt(r); }
    if (speak === 'rohan') o.nodding = true; else r.nodding = true;
    if (holdReceipt) r.hold(receiptPaper(), { hand: 'hold' });
    if (holdRegister) o.hold(registerBook(), { hand: 'hold' });
    if (holdShirt) r.hold(uniformShirt(), { hand: 'hold' });
    if (holdId) r.hold(idCard(), { hand: 'hold' });
    if (swapsR.length) r.swaps(swapsR);
    if (swapsO.length) o.swaps(swapsO);
    w.onUpdate((t) => {
      refs.redMat.color.setHex(Math.sin(t * 6.28) > 0.2 ? 0xff2222 : 0x661111);
      refs.glowPt.intensity = 3 + Math.sin(t * 9) * 0.8;
    });
    const A = frameShot([r, o], { size, yaw, x, angle });
    const B = frameShot([r, o], { size: size === 'close' ? 'close' : 'medium', yaw: yaw + 0.22, x: x + 0.05, angle });
    const nudge = (k, s) => ({ ...k, pos: k.pos.map((v, i) => v + [0.03, 0, -0.02][i] * s), look: k.look.map((v, i) => v + [0.03, 0, -0.02][i] * s) });
    w.cameraFn = keyedCamera([
      { t: 0, ...A }, { t: 0.55, ...nudge(A, 0.55), ease: 'linear' }, { t: 1.55, ...B },
    ], { drift: [0.03, 0, -0.02], wobble: 0.12, seed: 10 });
    return w;
  };
}

const DEFS = [
  shot({ speak: 'rohan', gaze: 'camera', screen: ['₹500 DEPOSIT', 'JEB ₹470'], rohan: ['hold', 'surprised'], officer: ['stand', 'neutral'], size: 'close', yaw: -0.3, x: 0.42, holdReceipt: true,
    swapsR: [{ t: 1.4, pose: 'point', expr: 'shout' }] }),
  shot({ speak: 'officer', screen: ['RECEIPT THEEK', 'STAMP LAG GAYA'], rohan: ['hold', 'surprised'], officer: ['hold', 'happy'], holdReceipt: true, holdRegister: true, yaw: 0.18, x: 0.5 }),
  shot({ speak: 'rohan', screen: ['NAUKRI', 'PAKKI?'], rohan: ['lean', 'surprised'], officer: ['thumb', 'happy'], holdReceipt: true, yaw: -0.2, x: 0.46 }),
  shot({ speak: 'officer', screen: ['UNIFORM ₹300', 'ABHI LO'], rohan: ['stunned', 'surprised'], officer: ['point', 'neutral'], yaw: 0.05, x: 0.48 }),
  shot({ speak: 'rohan', gaze: 'camera', screen: ['RECEIPT', 'THEEK HO GAYA!'], rohan: ['point', 'happy'], officer: ['shrug', 'happy'], holdReceipt: true, yaw: -0.1, x: 0.48 }),
  shot({ speak: 'rohan', screen: ['₹300 DIYA', 'JEB ₹170'], rohan: ['hold', 'surprised'], officer: ['stand', 'neutral'], holdShirt: true, yaw: -0.35, x: 0.4,
    swapsR: [{ t: 1.4, pose: 'lean', expr: 'shout' }] }),
  shot({ speak: 'officer', screen: ['DUTY KAL', '9 BAJE'], rohan: ['hold', 'neutral'], officer: ['point', 'neutral'], holdShirt: true, yaw: 0.2, x: 0.5 }),
  shot({ speak: 'rohan', screen: ['POCKET MEIN', 'ID CARD?'], rohan: ['hold', 'surprised'], officer: ['lean', 'surprised'], holdId: true, size: 'close', yaw: -0.28, x: 0.44 }),
  shot({ speak: 'officer', screen: ['DUSRA ROHAN', 'ID CARD!'], rohan: ['hold', 'stunned'], officer: ['point', 'surprised'], holdId: true, yaw: 0.15, x: 0.5 }),
  shot({ speak: 'rohan', screen: ['KAL AAYEGA', 'YA NAHI?'], rohan: ['raise', 'shout'], officer: ['shrug', 'surprised'], holdId: true, yaw: -0.15, x: 0.46 }),
  shot({ speak: 'rohan', gaze: 'camera', screen: ['VOTE', 'KARO!'], rohan: ['point', 'surprised'], officer: ['point', 'neutral'], holdId: true,
    rohanPos: [-0.46, 0, -0.45], officerPos: [-1.16, 0, -0.62], size: 'medium', yaw: 0, x: 0.5 }),
];

const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));

export default film({ words: WORDS, caption: false, shots });
