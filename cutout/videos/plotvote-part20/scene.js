// PlotVote Part 20 — multi-location LightEngine (bank/street/vault), Maya joins.
// Captions burned later as big yellow-keyword ASS (caption:false). Vote card also ASS.
import { Card, film, frameShot, keyedCamera, PALETTE, World } from 'cutout';
import { buildBank, buildStreet, buildVault, moneyBill, goldenKey } from './props.js';
import WORDS from './words.js';

const MILO = { id: 'milo', body: PALETTE.outfitTeal, pattern: ['vest', 'collar'], hat: 'cap', hatColor: PALETTE.hatRed, hair: 'tuft', turn: 0.4 };
const GUARD = { id: 'guard', body: '#34479a', pattern: ['pinstripe', 'tie', 'belt'], tie: '#ffd23f', hat: 'cap', hatColor: '#16283a', hair: 'part', turn: -0.35 };
const MAYA = { id: 'maya', body: '#d81b74', pattern: ['collar', 'buttons'], hair: 'ponytail', hairTie: '#ffd23f', earrings: '#ffd23f', headShape: 'egg', turn: 0.35 };
const T = [0.4, 2.577, 4.906, 7.624, 9.569, 11.6, 14.638, 16.306, 18.764, 21.575, 23.712, 26.597, 29.621, 31.524, 33.896, 36.55, 38.798];
const END = 44.854;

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
  shot({'loc': 'vaultBright', 'screen': ['BREAK', 'THEM'], 'speak': 'maya', 'milo': ['point', 'shout'], 'guard': ['raise', 'shout'], 'maya': ['hold', 'surprised'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'camera', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['$10,000?', ''], 'speak': 'milo', 'milo': ['lean', 'surprised'], 'guard': ['lean', 'surprised'], 'maya': ['lean', 'surprised'], 'size': 'medium', 'yaw': 0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['WE WILL NOT', 'FORGET'], 'speak': 'guard', 'milo': ['hold', 'surprised'], 'guard': ['point', 'neutral'], 'maya': ['point', 'shout'], 'size': 'close', 'yaw': 0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['I CHOOSE', 'YOU'], 'speak': 'milo', 'milo': ['stunned', 'stunned'], 'guard': ['hips', 'neutral'], 'maya': ['shrug', 'surprised'], 'size': 'medium', 'yaw': -0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['BREAK!', ''], 'speak': 'maya', 'milo': ['point', 'surprised'], 'guard': ['stunned', 'surprised'], 'maya': ['cheer', 'happy'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'low', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['MEMORIES', 'RETURN'], 'speak': 'guard', 'milo': ['point', 'shout'], 'guard': ['raise', 'shout'], 'maya': ['hold', 'surprised'], 'size': 'medium', 'yaw': 0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['EVERY', 'NAME'], 'speak': 'milo', 'milo': ['lean', 'surprised'], 'guard': ['lean', 'surprised'], 'maya': ['lean', 'surprised'], 'size': 'close', 'yaw': 0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['EVERYTHING', ''], 'speak': 'maya', 'milo': ['hold', 'surprised'], 'guard': ['point', 'neutral'], 'maya': ['point', 'shout'], 'size': 'medium', 'yaw': -0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['YOU ARE', 'HOME'], 'speak': 'guard', 'milo': ['stunned', 'stunned'], 'guard': ['hips', 'neutral'], 'maya': ['shrug', 'surprised'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['THANK YOU', 'MILO'], 'speak': 'milo', 'milo': ['point', 'surprised'], 'guard': ['stunned', 'surprised'], 'maya': ['cheer', 'happy'], 'size': 'medium', 'yaw': 0.18, 'x': 0.42, 'angle': 'low', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['ATM', 'DARK'], 'speak': 'maya', 'milo': ['point', 'shout'], 'guard': ['raise', 'shout'], 'maya': ['hold', 'surprised'], 'size': 'close', 'yaw': 0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['WE ARE', 'FREE'], 'speak': 'guard', 'milo': ['lean', 'surprised'], 'guard': ['lean', 'surprised'], 'maya': ['lean', 'surprised'], 'size': 'medium', 'yaw': -0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['$100', 'ENOUGH'], 'speak': 'milo', 'milo': ['hold', 'surprised'], 'guard': ['point', 'neutral'], 'maya': ['point', 'shout'], 'size': 'close', 'yaw': -0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'streetDawn', 'screen': ['GLOWING', ''], 'speak': 'maya', 'milo': ['stunned', 'stunned'], 'guard': ['hips', 'neutral'], 'maya': ['shrug', 'surprised'], 'size': 'medium', 'yaw': 0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'vaultBright', 'screen': ['NEW KEY', ''], 'speak': 'guard', 'milo': ['point', 'surprised'], 'guard': ['stunned', 'surprised'], 'maya': ['cheer', 'happy'], 'size': 'close', 'yaw': 0.18, 'x': 0.58, 'angle': 'low', 'lightsOut': false, 'holdKey': false, 'gaze': 'partner', 'solo': true, 'shakeMilo': false}),
  shot({'loc': 'bankDark', 'screen': ['NEW', 'SERIES'], 'speak': 'milo', 'milo': ['point', 'shout'], 'guard': ['raise', 'shout'], 'maya': ['hold', 'surprised'], 'size': 'medium', 'yaw': -0.18, 'x': 0.58, 'angle': 'eye', 'lightsOut': false, 'holdKey': true, 'gaze': 'partner', 'solo': true, 'shakeMilo': true}),
  shot({'loc': 'bankDark', 'screen': ['YOUR VOTE', 'DECIDES'], 'speak': 'milo', 'milo': ['lean', 'surprised'], 'guard': ['lean', 'surprised'], 'maya': ['lean', 'surprised'], 'size': 'medium', 'yaw': -0.18, 'x': 0.42, 'angle': 'eye', 'lightsOut': true, 'holdKey': false, 'gaze': 'camera', 'solo': false, 'shakeMilo': false}),
];

const shots = DEFS.map((build, i) => ({
  from: i === 0 ? 0 : +(T[i] - 0.15).toFixed(3),
  to: i === DEFS.length - 1 ? END : +(T[i + 1] - 0.15).toFixed(3),
  build,
}));

export default film({ words: WORDS, caption: false, shots });
