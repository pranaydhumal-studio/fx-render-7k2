// PlotVote Part teaser — multi-location LightEngine (bank/street/vault), Maya joins.
// Captions burned later as big yellow-keyword ASS (caption:false). Vote card also ASS.
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildBank, buildStreet, buildVault, moneyBill, goldenKey } from './props.js';
import WORDS from './words.js';

const MILO = { id: 'milo', body: PALETTE.outfitTeal, pattern: ['vest', 'collar'], hat: 'cap', hatColor: PALETTE.hatRed, hair: 'tuft', turn: 0.4 };
const GUARD = { id: 'guard', body: '#34479a', pattern: ['pinstripe', 'tie', 'belt'], tie: '#ffd23f', hat: 'cap', hatColor: '#16283a', hair: 'part', turn: -0.35 };
const MAYA = { id: 'maya', body: '#d81b74', pattern: ['collar', 'buttons'], hair: 'ponytail', hairTie: '#ffd23f', earrings: '#ffd23f', headShape: 'egg', turn: 0.35 };
const T = [0.4, 2.705, 6.357, 8.946, 11.831, 14.246, 17.304, 20.235, 22.33, 25.034, 27.556, 29.651, 32.867, 34.984, 36.759, 39.561, 41.383];
const END = 46.329;

function shot({ screen, loc = 'bank', lightsOut = false, blackCard = false, billOut = 0,
  milo = ['stand', 'neutral'], guard = ['stand', 'neutral'], maya = ['stand', 'neutral'],
  size = 'medium', yaw = -0.15, x = 0.46, angle = 'eye',
  shakeMilo = false, speak = 'milo', gaze = 'partner', holdKey = false, solo = true }) {
  return () => {
    const w = new World({ grade: 'interior' });
    const refs = loc === 'street' ? buildStreet(w, { screen })
      : loc === 'streetDawn' ? buildStreet(w, { screen, dawn: true })
      : loc === 'vault' ? buildVault(w, { screen })
      : loc === 'vaultBright' ? buildVault(w, { screen, bright: true })
      : buildBank(w, { screen, lightsOut: lightsOut || loc === 'bankDark', blackCard, billOut });
    const turn = gaze === 'camera' ? 0.4 : -0.6;
    const m = w.addCard(new Card(MILO, { pose: milo[0], expr: milo[1], name: 'milo', marks: { turn } })).at(-0.55, 0, -0.55);
    const g = w.addCard(new Card(GUARD, { pose: guard[0], expr: guard[1], name: 'guard', marks: { turn: -turn } })).at(-1.45, 0, -0.8);
    const y = w.addCard(new Card(MAYA, { pose: maya[0], expr: maya[1], name: 'maya', marks: { turn } })).at(0.35, 0, -0.7);
    const cast = { milo: m, guard: g, maya: y };
    const lead = cast[speak];
    if (solo) { for (const [k, c] of Object.entries(cast)) if (k !== speak) c.at(c === g ? -1.45 : 0.35, 0, 2.4); }
    else { m.at(-0.65, 0, -0.55); g.at(-1.25, 0, -0.7); y.at(-0.05, 0, -0.6);
      m.lookAt(y); y.lookAt(m); g.lookAt(y); }
    if (gaze === 'camera') lead.lookAt([0, 1.4, 4], 0.6);
    if (holdKey) lead.hold(goldenKey(), { hand: 'hold' });
    if (shakeMilo && speak === 'milo') { m.motion.rock = 0.045; m.motion.rockHz = 3.2; }
    w.onUpdate((t) => {
      refs.redMat.color.setHex(Math.sin(t * 6.28) > 0.2 ? 0xff2222 : 0x661111);
      refs.glowPt.intensity = 10 + Math.sin(t * 9) * 1.2;
    });
    const subjects = solo ? [lead] : [m, g, y];
    const A = frameShot(subjects, { size, yaw, x, angle });
    const B = frameShot(subjects, { size: size === 'close' ? 'close' : 'medium', yaw: yaw + 0.22, x: x + 0.05, angle });
    const nudge = (k, s) => ({ ...k, pos: k.pos.map((v, i) => v + [0.03, 0, -0.02][i] * s), look: k.look.map((v, i) => v + [0.03, 0, -0.02][i] * s) });
    w.cameraFn = keyedCamera([
      { t: 0, ...A }, { t: 0.55, ...nudge(A, 0.55), ease: 'linear' }, { t: 1.55, ...B },
    ], { drift: [0.03, 0, -0.02], wobble: 0.12, seed: 11 });
    return w;
  };
}

const DEFS = [
  shot({'loc': 'bankDark', 'screen': ['FINALE', 'TONIGHT'], 'speak': 'milo', 'milo': ['point', 'shout'], 'guard': ['raise', 'shout'], 'maya': ['hold', 'surprised'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'camera', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['$10,000', ''], 'speak': 'maya', 'milo': ['lean', 'surprised'], 'guard': ['lean', 'surprised'], 'maya': ['lean', 'surprised'], 'size': 'medium', 'yaw': 0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['FORGET', 'FOREVER'], 'speak': 'guard', 'milo': ['hold', 'surprised'], 'guard': ['point', 'neutral'], 'maya': ['point', 'shout'], 'size': 'close', 'yaw': 0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['$900 RENT', ''], 'speak': 'milo', 'milo': ['stunned', 'stunned'], 'guard': ['hips', 'neutral'], 'maya': ['shrug', 'surprised'], 'size': 'medium', 'yaw': -0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['CANCEL', '= $100'], 'speak': 'maya', 'milo': ['point', 'surprised'], 'guard': ['stunned', 'surprised'], 'maya': ['cheer', 'happy'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'low', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['STOLEN', 'MEMORIES'], 'speak': 'guard', 'milo': ['point', 'shout'], 'guard': ['raise', 'shout'], 'maya': ['hold', 'surprised'], 'size': 'medium', 'yaw': 0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['VAULT 7', 'OPEN'], 'speak': 'milo', 'milo': ['lean', 'surprised'], 'guard': ['lean', 'surprised'], 'maya': ['lean', 'surprised'], 'size': 'close', 'yaw': 0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['AGE', 'SEVEN'], 'speak': 'maya', 'milo': ['hold', 'surprised'], 'guard': ['point', 'neutral'], 'maya': ['point', 'shout'], 'size': 'medium', 'yaw': -0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['MY', 'DAUGHTER'], 'speak': 'guard', 'milo': ['stunned', 'stunned'], 'guard': ['hips', 'neutral'], 'maya': ['shrug', 'surprised'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['BREAK', 'THE KEYS?'], 'speak': 'milo', 'milo': ['point', 'surprised'], 'guard': ['stunned', 'surprised'], 'maya': ['cheer', 'happy'], 'size': 'medium', 'yaw': 0.18, 'x': 0.42, 'angle': 'low', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['PRESS 7?', ''], 'speak': 'maya', 'milo': ['point', 'shout'], 'guard': ['raise', 'shout'], 'maya': ['hold', 'surprised'], 'size': 'close', 'yaw': 0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['TONIGHT', ''], 'speak': 'guard', 'milo': ['lean', 'surprised'], 'guard': ['lean', 'surprised'], 'maya': ['lean', 'surprised'], 'size': 'medium', 'yaw': -0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['NEW', 'SERIES'], 'speak': 'milo', 'milo': ['hold', 'surprised'], 'guard': ['point', 'neutral'], 'maya': ['point', 'shout'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['TOMORROW', 'PHONE'], 'speak': 'maya', 'milo': ['stunned', 'stunned'], 'guard': ['hips', 'neutral'], 'maya': ['shrug', 'surprised'], 'size': 'medium', 'yaw': 0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['YESTERDAY', 'DOOR'], 'speak': 'guard', 'milo': ['point', 'surprised'], 'guard': ['stunned', 'surprised'], 'maya': ['cheer', 'happy'], 'size': 'close', 'yaw': 0.18, 'x': 0.58, 'angle': 'low', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['RENT A', 'MEMORY'], 'speak': 'milo', 'milo': ['point', 'shout'], 'guard': ['raise', 'shout'], 'maya': ['hold', 'surprised'], 'size': 'medium', 'yaw': -0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': true}),
  shot({'loc': 'bankDark', 'screen': ['YOUR VOTE', 'DECIDES'], 'speak': 'milo', 'milo': ['lean', 'surprised'], 'guard': ['lean', 'surprised'], 'maya': ['lean', 'surprised'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'camera', 'solo': false, 'shakeMilo': false}),
];

const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));

export default film({ words: WORDS, caption: false, shots });
