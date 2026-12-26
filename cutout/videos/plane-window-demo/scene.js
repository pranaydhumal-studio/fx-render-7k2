// LightEngine demo2 "Hawai jahaz ki khidki me chhota chhed kyu hai?!" — NASA-style:
// 14 shots, 5 places, every cut on a word, every shot a different camera move.
// Captions burned later as big yellow-keyword ASS (caption:false here).
import { Card, film, frameShot, keyedCamera, World } from 'cutout';
import { buildPlace } from './props.js';
import WORDS from './words.js';

const RAJU = { id: 'raju', body: '#e86a17', pattern: ['vest', 'collar'], hat: 'cap', hatColor: '#ffd23f', hair: 'tuft', turn: 0.4 };
const CHACHA = { id: 'chacha', body: '#2e7d5b', pattern: ['pinstripe', 'belt'], hat: 'cap', hatColor: '#37404a', hair: 'part', turn: -0.35 };
const END = 42.839;
const WIN = [1.02, 1.1, -2.6]; // window / cross-section hero point

// cam: [target, size, yaw, x, angle, fov]  target: 'both'|'raju'|'chacha'
function shot({ place = 'cabin', highlight = null, board, speak = 'raju', gaze = 'partner',
  raju = ['stand', 'neutral'], chacha = ['stand', 'neutral'],
  rajuPos = [-1.02, -0.55, -0.3], chachaPos = [-1.85, -0.55, -0.5],
  camA, camB, swapsR = [], swapsC = [], seed = 7 }) {
  return () => {
    const w = new World({ grade: 'exterior' });
    buildPlace(w, { place, highlight, board });
    const turnR = gaze === 'camera' ? 0.4 : gaze === 'window' ? 1 : -1;
    const turnC = gaze === 'camera' ? -0.35 : gaze === 'window' ? 1 : 1;
    const r = w.addCard(new Card(RAJU, { pose: raju[0], expr: raju[1], name: 'raju', marks: { turn: turnR } })).at(...rajuPos);
    const c = w.addCard(new Card(CHACHA, { pose: chacha[0], expr: chacha[1], name: 'chacha', marks: { turn: turnC } })).at(...chachaPos);
    if (gaze === 'partner') { r.lookAt(c); c.lookAt(r); }
    else if (gaze === 'window') { r.lookAt(WIN, 0.7); c.lookAt(r); }
    if (speak === 'raju') c.nodding = true; else r.nodding = true;
    if (swapsR.length) r.swaps(swapsR);
    if (swapsC.length) c.swaps(swapsC);
    const key = ([tgt, size, yaw, x, angle = 'eye', fov = 65]) =>
      frameShot(tgt === 'raju' ? [r] : tgt === 'chacha' ? [c] : [r, c], { size, yaw, x, angle, fov });
    const A = key(camA), B = key(camB);
    const nudge = (k, s) => ({ ...k, pos: k.pos.map((v, i) => v + [0.03, 0, -0.02][i] * s), look: k.look.map((v, i) => v + [0.03, 0, -0.02][i] * s) });
    w.cameraFn = keyedCamera([
      { t: 0, ...A }, { t: 0.45, ...nudge(A, 0.45), ease: 'linear' }, { t: 2.0, ...B },
    ], { drift: [0.03, 0, -0.02], wobble: 0.12, seed });
    return w;
  };
}

// [cutTime, shotDef] — cuts land on words (words.js), NASA pattern
const DEFS = [
  // 1 cabin seat, hook shocked close, PUSH-IN on Raju face (fov tightens)
  [0, shot({ place: 'cabin', highlight: 'hole', board: ['HAWAI JAHAZ', 'KHIDKI'], speak: 'raju', gaze: 'window',
    raju: ['point', 'surprised'], chacha: ['stand', 'surprised'], seed: 31,
    camA: ['both', 'medium', -0.3, 0.34], camB: ['both', 'close', -0.18, 0.36, 'eye', 54],
    swapsR: [{ t: 1.0, pose: 'stunned', expr: 'shout' }] })],
  // 2 cross-section EXTREME CLOSE, SWING pan across panes to the hole (cut on "CHHED")
  [2.28, shot({ place: 'cross', highlight: 'hole', board: ['CHHOTA CHHED', 'BLEED HOLE'], speak: 'raju', gaze: 'window',
    raju: ['point', 'surprised'], chacha: ['lean', 'surprised'], seed: 32,
    rajuPos: [-0.85, -0.55, -0.1], chachaPos: [-1.7, -0.55, -0.45],
    camA: ['both', 'close', -0.62, 0.32, 'eye', 52], camB: ['both', 'close', 0.22, 0.34, 'eye', 52] })],
  // 3 terminal, SLOW ARC around Chacha explaining (line 2)
  [4.60, shot({ place: 'terminal', board: ['AIRPORT', 'TERMINAL'], speak: 'chacha',
    raju: ['lean', 'surprised'], chacha: ['point', 'neutral'], seed: 33,
    camA: ['both', 'medium', 0.45, 0.38], camB: ['both', 'medium', -0.25, 0.38] })],
  // 4 runway, plane outside, LOW angle TILT-UP feel (line 3)
  [8.17, shot({ place: 'runway', board: ['RUNWAY', 'PLANE READY'], speak: 'raju',
    raju: ['shrug', 'surprised'], chacha: ['hips', 'neutral'], seed: 34,
    camA: ['both', 'full', -0.2, 0.42, 'low'], camB: ['both', 'medium', 0.12, 0.44, 'low'] })],
  // 5 cabin again, ARC the other way, Chacha: teen parat (line 4 start)
  [11.80, shot({ place: 'cabin', highlight: 'panes', board: ['TEEN PARAT', '3 LAYERS'], speak: 'chacha',
    raju: ['stunned', 'surprised'], chacha: ['point', 'happy'], seed: 35,
    camA: ['both', 'medium', -0.4, 0.34], camB: ['both', 'medium', 0.3, 0.36] })],
  // 6 cross-section, CRANE OUT medium->full showing all 3 panes (cut on "TEEN")
  [13.45, shot({ place: 'cross', highlight: 'panes', board: ['TEEN PARAT', '3 LAYERS'], speak: 'chacha', gaze: 'window',
    raju: ['point', 'surprised'], chacha: ['point', 'neutral'], seed: 36,
    camA: ['both', 'medium', 0.15, 0.36], camB: ['both', 'full', -0.1, 0.38, 'eye', 72] })],
  // 7 cabin seat CLOSE push on Raju question (line 5)
  [15.28, shot({ place: 'cabin', highlight: 'hole', board: ['CHHED KAHAN?', 'KIS PARAT ME'], speak: 'raju', gaze: 'window',
    raju: ['point', 'neutral'], chacha: ['lean', 'neutral'], seed: 37,
    camA: ['both', 'medium', 0.32, 0.34], camB: ['both', 'close', 0.15, 0.36, 'eye', 54] })],
  // 8 cross EXTREME CLOSE middle pane, SWING reverse (line 6 beech wali)
  [18.46, shot({ place: 'cross', highlight: 'middle', board: ['BEECH WALI', 'PARAT'], speak: 'chacha', gaze: 'window',
    raju: ['lean', 'surprised'], chacha: ['point', 'neutral'], seed: 38,
    rajuPos: [-0.9, -0.55, -0.15], chachaPos: [-1.75, -0.55, -0.5],
    camA: ['both', 'close', 0.35, 0.32, 'eye', 52], camB: ['both', 'close', -0.4, 0.34, 'eye', 52] })],
  // 9 ON THE WING outside, LOW wide, Raju shocked raise (line 7)
  [22.57, shot({ place: 'wing', board: ['WING PAR', 'BAHAR VIEW'], speak: 'raju',
    raju: ['raise', 'shout'], chacha: ['stand', 'happy'], seed: 39,
    camA: ['both', 'full', -0.35, 0.42, 'low', 72], camB: ['both', 'medium', -0.05, 0.44, 'low'],
    swapsR: [{ t: 1.2, pose: 'shrug', expr: 'surprised' }] })],
  // 10 pressure arrows cross-section, ARC + push (line 8 dabav)
  [25.60, shot({ place: 'cross', highlight: 'pressure', board: ['HAWA KA', 'DABAV'], speak: 'chacha',
    raju: ['lean', 'surprised'], chacha: ['push', 'neutral'], seed: 40,
    camA: ['both', 'medium', -0.45, 0.34], camB: ['both', 'close', -0.1, 0.36, 'eye', 54] })],
  // 11 wing HIGH WIDE drop toward characters (cut on "BARABAR")
  [28.87, shot({ place: 'wing', board: ['DABAV', 'BARABAR'], speak: 'chacha',
    raju: ['stunned', 'surprised'], chacha: ['point', 'happy'], seed: 41,
    camA: ['both', 'full', 0.3, 0.46, 'high', 72], camB: ['both', 0.19, 0.05, 0.46, 'high'] })],
  // 12 cabin FOG close, push-in, Raju cheer (line 9 dhund)
  [31.47, shot({ place: 'cabin', highlight: 'fog', board: ['DHUND NAHI', 'JAMTI!'], speak: 'raju', gaze: 'window',
    raju: ['cheer', 'happy'], chacha: ['thumb', 'happy'], seed: 42,
    camA: ['both', 'medium', 0.25, 0.36], camB: ['both', 'close', 0.05, 0.38, 'eye', 52] })],
  // 13 terminal CRANE OUT full->wide farewell (line 10 agli flight)
  [34.55, shot({ place: 'terminal', board: ['AGLI FLIGHT', 'DEKHNA!'], speak: 'chacha',
    raju: ['stand', 'happy'], chacha: ['point', 'happy'], seed: 43,
    camA: ['both', 'medium', -0.15, 0.44], camB: ['both', 0.175, 0.25, 0.46, 'eye', 70] })],
  // 14 cabin CTA close, slow arc, camera gaze (line 11 comment)
  [38.45, shot({ place: 'cabin', highlight: 'hole', board: ['DEKHA THA?', 'COMMENT KARO'], speak: 'raju', gaze: 'camera',
    raju: ['point', 'happy'], chacha: ['point', 'happy'], seed: 44,
    rajuPos: [-0.7, -0.55, -0.2], chachaPos: [-1.55, -0.55, -0.4],
    camA: ['both', 'medium', -0.3, 0.44], camB: ['both', 'close', 0.18, 0.48, 'eye', 52] })],
];

const shots = DEFS.map(([from, build], i) => ({
  from, to: i === DEFS.length - 1 ? END : DEFS[i + 1][0], build,
}));

export default film({ words: WORDS, caption: false, shots });
