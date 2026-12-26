// LightEngine demo "Train ke pahiye ka gol kinara" — NASA cutout style, Hinglish conversation.
// Captions burned later as big yellow-keyword ASS (caption:false here).
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildStation } from './props.js';
import WORDS from './words.js';

const RAJU = { id: 'raju', body: '#e86a17', pattern: ['vest', 'collar'], hat: 'cap', hatColor: '#ffd23f', hair: 'tuft', turn: 0.4 };
const CHACHA = { id: 'chacha', body: '#2e7d5b', pattern: ['pinstripe', 'belt'], hat: 'cap', hatColor: '#37404a', hair: 'part', turn: -0.35 };
// line start times (demo voice timing.json), cuts 0.15s before each line
const T = [0.35, 4.085, 8.097, 11.511, 14.955, 17.943, 22.111, 25.206, 29.716, 32.875, 36.716];
const END = 41.004;
const WHEEL = [1.55, -0.2, -2.55];

function shot({ highlight = null, board = ['STATION', 'PLATFORM 1'],
  raju = ['stand', 'neutral'], chacha = ['stand', 'neutral'],
  rajuPos = [-0.8, -0.55, -0.3], chachaPos = [-1.65, -0.55, -0.5],
  size = 'medium', yaw = -0.15, x = 0.46, angle = 'eye',
  swapsR = [], swapsC = [], speak = 'raju', gaze = 'partner', seed = 7 }) {
  return () => {
    const w = new World({ grade: 'exterior' });
    buildStation(w, { highlight, board });
    // eye-lines: dialogue = look at EACH OTHER; gaze 'wheel' when pointing at bogie; 'camera' only CTA
    const turnR = gaze === 'camera' ? 0.4 : gaze === 'wheel' ? 1 : -1;
    const turnC = gaze === 'camera' ? -0.35 : gaze === 'wheel' ? 1 : 1;
    const r = w.addCard(new Card(RAJU, { pose: raju[0], expr: raju[1], name: 'raju', marks: { turn: turnR } })).at(...rajuPos);
    const c = w.addCard(new Card(CHACHA, { pose: chacha[0], expr: chacha[1], name: 'chacha', marks: { turn: turnC } })).at(...chachaPos);
    if (gaze === 'partner') { r.lookAt(c); c.lookAt(r); }
    else if (gaze === 'wheel') { r.lookAt(WHEEL, 0.6); c.lookAt(r); }
    if (speak === 'raju') c.nodding = true; else r.nodding = true;
    if (swapsR.length) r.swaps(swapsR);
    if (swapsC.length) c.swaps(swapsC);
    const A = frameShot([r, c], { size, yaw, x, angle });
    const B = frameShot([r, c], { size: size === 'close' ? 'close' : 'medium', yaw: yaw + 0.24, x: x + 0.05, angle });
    const nudge = (k, s) => ({ ...k, pos: k.pos.map((v, i) => v + [0.03, 0, -0.02][i] * s), look: k.look.map((v, i) => v + [0.03, 0, -0.02][i] * s) });
    w.cameraFn = keyedCamera([
      { t: 0, ...A }, { t: 0.55, ...nudge(A, 0.55), ease: 'linear' }, { t: 1.7, ...B },
    ], { drift: [0.03, 0, -0.02], wobble: 0.12, seed });
    return w;
  };
}

const DEFS = [
  // 1 hook: shocked close, Raju points at wheel flange (yellow), train behind
  shot({ speak: 'raju', gaze: 'wheel', highlight: 'flange', raju: ['point', 'surprised'], chacha: ['stand', 'surprised'],
    size: 'close', yaw: -0.32, x: 0.4, seed: 11, swapsR: [{ t: 1.2, pose: 'stunned', expr: 'shout' }] }),
  // 2 Chacha explains flange, look at each other
  shot({ speak: 'chacha', highlight: 'flange', raju: ['lean', 'surprised'], chacha: ['point', 'neutral'], yaw: 0.18, x: 0.5, seed: 12 }),
  // 3 Raju: wheel runs on top na?
  shot({ speak: 'raju', raju: ['shrug', 'surprised'], chacha: ['hips', 'neutral'], yaw: -0.2, x: 0.46, seed: 13 }),
  // 4 curve: flange catches rail — wider, board visible
  shot({ speak: 'chacha', highlight: 'flange', board: ['MOD', 'CURVE'], raju: ['point', 'surprised'], chacha: ['push', 'neutral'],
    size: 'full', yaw: 0.3, x: 0.5, seed: 14 }),
  // 5 cone shape question, gaze wheel
  shot({ speak: 'raju', gaze: 'wheel', highlight: 'cone', raju: ['point', 'neutral'], chacha: ['lean', 'neutral'],
    yaw: -0.38, x: 0.42, seed: 15 }),
  // 6 outer wheel more distance
  shot({ speak: 'chacha', highlight: 'cone', raju: ['stunned', 'surprised'], chacha: ['point', 'happy'], yaw: 0.22, x: 0.52, seed: 16 }),
  // 7 bina steering?! shocked close
  shot({ speak: 'raju', raju: ['raise', 'shout'], chacha: ['stand', 'happy'], size: 'close', yaw: -0.25, x: 0.44, seed: 17,
    swapsR: [{ t: 1.1, pose: 'shrug', expr: 'surprised' }] }),
  // 8 axle joined, cone turns it — axle highlighted
  shot({ speak: 'chacha', highlight: 'axle', board: ['EK DHURI', 'ONE AXLE'], raju: ['lean', 'surprised'], chacha: ['point', 'neutral'],
    yaw: 0.12, x: 0.48, angle: 'low', seed: 18 }),
  // 9 wah chhota kinara bada kaam — cheer
  shot({ speak: 'raju', highlight: 'flange', raju: ['cheer', 'happy'], chacha: ['thumb', 'happy'], yaw: -0.15, x: 0.46, seed: 19 }),
  // 10 station par dekhna — wider farewell
  shot({ speak: 'chacha', raju: ['stand', 'happy'], chacha: ['point', 'happy'], size: 'full', yaw: 0.28, x: 0.5, seed: 20 }),
  // 11 CTA camera
  shot({ speak: 'raju', gaze: 'camera', highlight: 'flange', raju: ['point', 'happy'], chacha: ['point', 'happy'],
    rajuPos: [-0.7, -0.55, -0.2], chachaPos: [-1.55, -0.55, -0.4], yaw: 0, x: 0.5, seed: 21 }),
];

const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));

export default film({ words: WORDS, caption: false, shots });
