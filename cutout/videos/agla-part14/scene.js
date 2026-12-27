// Agla Episode Part 14 "Room mila, 6 log?!" — LightVerse, detailed Sharma dhaba set.
// Captions burned later as big yellow-keyword ASS (caption:false). Vote card + badge also ASS overlay.
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildOffice, moneyBundle, plateStack, phoneCall, uniformShirt } from './props.js';
import WORDS from './words.js';

const ROHAN = { id: 'rohan', body: '#3f9a5c', pattern: ['collar'], hair: 'tuft', turn: 0.4 };
const OFFICER = { id: 'officer', body: '#d97b2f', pattern: ['collar', 'belt'], hair: 'part', turn: -0.35 };
// line start times (ep9 timing.json), shot cuts 0.15s before each line; last shot holds vote card
const T = [0.0, 2.862, 6.827, 10.614, 15.315, 18.276, 21.643, 25.432, 29.18, 32.129, 35.458];
const END = 44.787;

function shot({ screen, rohan = ['stand', 'neutral'], officer = ['stand', 'neutral'],
  rohanPos = [-0.52, 0, -0.55], officerPos = [-1.22, 0, -0.78],
  size = 'medium', yaw = -0.15, x = 0.46, angle = 'eye', holdShirt = false, holdPhone = false, holdMoney = false, holdPlate = false,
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
    if (holdShirt) r.hold(uniformShirt(), { hand: 'hold' });
    if (holdPhone) r.hold(phoneCall(), { hand: 'hold' });
    if (holdMoney) o.hold(moneyBundle(), { hand: 'hold' });
    if (holdPlate) o.hold(plateStack(), { hand: 'hold' });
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
    ], { drift: [0.03, 0, -0.02], wobble: 0.12, seed: 14 });
    return w;
  };
}

const DEFS = [
  shot({ speak: 'rohan', gaze: 'camera', screen: ['₹2,000 KE NOTE', 'GIR GAYE!'], holdMoney: true, rohan: ['raise', 'shout'], officer: ['lean', 'surprised'], size: 'close', yaw: -0.3, x: 0.42,
    swapsR: [{ t: 1.2, pose: 'point', expr: 'surprised' }] }),
  shot({ speak: 'officer', screen: ['SHART PAKKI?', '2 GHANTE BARTAN!'], rohan: ['stand', 'surprised'], officer: ['point', 'neutral'], holdPlate: true, yaw: 0.18, x: 0.5 }),
  shot({ speak: 'rohan', screen: ['MAA KO', 'SACH BATANA HAI!'], rohan: ['hold', 'surprised'], officer: ['stand', 'neutral'], holdPhone: true, size: 'close', yaw: -0.2, x: 0.46 }),
  shot({ speak: 'rohan', screen: ['NAUKRI MILI!', 'UDHAAR ₹2,000'], rohan: ['stunned', 'surprised'], officer: ['point', 'neutral'], holdPhone: true, yaw: 0.05, x: 0.48 }),
  shot({ speak: 'rohan', gaze: 'camera', screen: ['SHART MAANNE', 'KAHA THA NA?'], rohan: ['point', 'happy'], officer: ['shrug', 'neutral'], holdMoney: true, yaw: -0.1, x: 0.48 }),
  shot({ speak: 'officer', screen: ['ROOM ADVANCE', '₹2,000 DE AA!'], rohan: ['hold', 'surprised'], officer: ['point', 'surprised'], holdMoney: true, yaw: -0.35, x: 0.4,
    swapsR: [{ t: 1.4, pose: 'lean', expr: 'shout' }] }),
  shot({ speak: 'rohan', screen: ['JEB ₹170', 'KHAANA KAISE?'], rohan: ['raise', 'shout'], officer: ['stand', 'neutral'], holdMoney: true, size: 'close', yaw: 0.2, x: 0.5 }),
  shot({ speak: 'officer', screen: ['KAL 9 BAJE', 'UNIFORM DUTY!'], rohan: ['hold', 'surprised'], officer: ['point', 'neutral'], holdShirt: true, yaw: -0.28, x: 0.44 }),
  shot({ speak: 'rohan', screen: ['ROOM MILA!', '6 LOG?!'], rohan: ['lean', 'surprised'], officer: ['shrug', 'neutral'], yaw: 0.15, x: 0.5 }),
  shot({ speak: 'officer', screen: ['SALARY ₹12,000', 'TAK RUKNA!'], rohan: ['point', 'happy'], officer: ['point', 'happy'], holdMoney: true, yaw: -0.15, x: 0.46 }),
  shot({ speak: 'rohan', gaze: 'camera', screen: ['VOTE', 'KARO!'], rohan: ['point', 'surprised'], officer: ['point', 'neutral'], holdMoney: true,
    rohanPos: [-0.46, 0, -0.45], officerPos: [-1.16, 0, -0.62], size: 'medium', yaw: 0, x: 0.5 }),
];

const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));

export default film({ words: WORDS, caption: false, shots });
