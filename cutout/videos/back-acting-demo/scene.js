// Back to 2010 — ACTING demo (Pranay 30 Dec: "2 log khade rehkar bas conversation karte hai,
// kuch acting ya movement character nahi kar raha"). Same 5 lines/timings as wide demo, wide
// framing + shadows like long Ep6 (cinematic:true + Ep6 props lighting), but every shot is
// choreographed action: run/walk in, pick up + show the copy, stride in angry, wave + point
// down the gali, lift the note. Positions/poses/props are pure functions of shot-local t.
import * as THREE from 'three';
import { Card, film, frameShot, keyedCamera, World } from 'cutout';
import { buildDukaan, buildStreet, rupeeNote, sign } from './props.js';

const CHARS = {
  Arjun: { cfg: { id: 'arjun', body: '#ffffff', pattern: ['collar', 'tie'], tie: '#e3262b', hair: 'tuft' }, scale: [0.96, 0.96, 0.96] },
  Papa:  { cfg: { id: 'papa', body: '#f3e2b8', pattern: ['vest', 'buttons'], hair: 'part' }, scale: [1.14, 1.03, 1] },
  Kabir: { cfg: { id: 'kabir', body: '#2470c9', pattern: ['pinstripe'], hat: 'cap', hatColor: '#123a8c', hair: 'curls' }, scale: [1, 1.05, 1] },
  Meera: { cfg: { id: 'meera', body: '#ff8fb5', pattern: ['stripes'], patternColor: 'rgba(255,255,255,0.6)', hair: 'curls' }, scale: [0.8, 0.78, 0.8] },
};

// the hisaab copy Meera carries in and shows
function copyBook() {
  const g = new THREE.Group();
  const cover = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.44, 0.035),
    new THREE.MeshLambertMaterial({ color: '#b3232a' }));
  cover.castShadow = true;
  const pages = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.41, 0.045),
    new THREE.MeshLambertMaterial({ color: '#fff8e6' }));
  pages.position.z = 0.004;
  const label = sign(['COPY'], 0.24, 0.13, { w: 256, h: 140, bg: '#fff6e0', fg: '#20242e', accent: '#b3232a' });
  label.position.set(0, 0.05, 0.032);
  g.add(cover, pages, label);
  g.userData.grips = [[-0.13, -0.18], [0.13, -0.18]];
  return g;
}

const clamp01 = (u) => Math.max(0, Math.min(1, u));
const smooth = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
const seg = (t, a, b) => smooth((t - a) / (b - a));
const lerp = (a, b, u) => a + (b - a) * u;
// x position from keyframes [[t, x], ...], smooth between keys
const trackX = (keys) => (t) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++)
    if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], seg(t, keys[i - 1][0], keys[i][0]));
  return keys[keys.length - 1][1];
};

function makeShot(d, i) {
  return () => {
    const w = new World({ grade: 'exterior', cinematic: true });   // shadows ON, like long Ep6
    const refs = (d.scene === 'street' ? buildStreet : buildDukaan)(w, { board: d.board || null }) || {};
    if (refs.fanRotor) w.onUpdate((t) => { refs.fanRotor.rotation.y = t * 9; });
    const gy = d.scene === 'street' ? 0.10 : 0;
    const mk = (name, pose, expr, x, turn) => {
      const c = CHARS[name];
      const card = w.addCard(new Card(c.cfg, { pose, expr, name, marks: { turn }, contact: true })).at(x, gy, -0.55);
      card.group.scale.set(...c.scale);
      return card;
    };
    // left actor looks right (turn 1), right actor looks left (turn -1)
    const L = mk(d.left[0], d.left[1], d.left[2], -0.72, 1);
    const R = mk(d.right[0], d.right[1], d.right[2], 0.72, -1);
    L.lookAt(R); R.lookAt(L);
    if (d.swapsL) L.swaps(d.swapsL);
    if (d.swapsR) R.swaps(d.swapsR);
    if (d.hopL) L.motion.hop = d.hopL;
    if (d.hopR) R.motion.hop = d.hopR;
    // prop phase sync: re-grip when the acting phase changes (pure function of t)
    let applied = '';
    const syncProp = (t) => {
      if (!d.prop) return;
      const phase = d.prop.phases.filter(([pt]) => t >= pt).pop()[1];
      if (phase !== applied) {
        applied = phase;
        const card = d.prop.side === 'L' ? L : R;
        card.hold(d.prop.make(), { hand: phase });
      }
    };
    const xL = trackX(d.moveL), xR = trackX(d.moveR);
    w.onUpdate((t) => {
      L.group.position.x = xL(t);
      R.group.position.x = xR(t);
      // acting energy: bigger bob/rock while moving, settle when stopped
      const moving = (keys) => keys.some(([kt], j) => j > 0 && t > keys[j - 1][0] && t < kt && Math.abs(keys[j][1] - keys[j - 1][1]) > 0.05);
      for (const [card, keys] of [[L, d.moveL], [R, d.moveR]]) {
        const mv = moving(keys);
        card.motion.bob = mv ? 0.045 : 0.02;
        card.motion.bobHz = mv ? 3.4 : 1.8;
        card.motion.rock = mv ? 0.07 : 0.035;
        card.motion.rockHz = mv ? 1.7 : 0.9;
      }
      syncProp(t);
    });
    const size = d.size === 'full' ? 0.145 : d.size === 'close' ? 0.185 : 0.165;
    const yaw = [0.26, 0.16, 0.22, 0.30, 0.18][i % 5];
    const A = frameShot([L, R], { size, yaw, x: 0.5, angle: 'eye', fov: 72, headAt: 0.50 });
    const B = frameShot([L, R], { size: size * 0.88, yaw: yaw + 0.20, x: 0.52, angle: 'eye', fov: 74, headAt: 0.50 });
    w.cameraFn = keyedCamera([{ t: 0, ...A }, { t: 1.6, ...B }], { drift: [0.025, 0, -0.015], wobble: 0.1, seed: 7 + i });
    return w;
  };
}

// same shot timings as the wide demo (voice reuse, zero new voice cost)
const DEFS = [
  { // Meera RUNS in with the copy, skids to a stop, lifts it at Arjun; Arjun walks in, recoils, points
    scene: 'dukaan', board: ['RATAN', 'KAUN?'], size: 'close', from: 0.0, to: 3.002,
    left: ['Meera', 'run', 'surprised'], right: ['Arjun', 'walk', 'surprised'],
    moveL: [[0, -1.18], [1.1, -0.68], [3.0, -0.68]],
    moveR: [[0, 1.18], [0.95, 0.72], [1.5, 0.82], [3.0, 0.82]],
    swapsL: [{ t: 1.15, pose: 'hold', expr: 'surprised' }, { t: 2.2, pose: 'lift', expr: 'shout' }],
    swapsR: [{ t: 0.5, pose: 'lean', expr: 'surprised' }, { t: 1.15, pose: 'stunned', expr: 'surprised' }, { t: 2.2, pose: 'point', expr: 'surprised' }],
    prop: { side: 'L', make: copyBook, phases: [[0, 'run'], [1.15, 'hold'], [2.2, 'lift']] },
  },
  { // Arjun walks up and leans in to read the copy, then jumps back; Meera steps back, lifts copy high
    scene: 'dukaan', board: ['RATAN', 'KAUN?'], from: 3.002, to: 5.91,
    left: ['Meera', 'hold', 'surprised'], right: ['Arjun', 'walk', 'surprised'],
    moveL: [[0, -0.68], [0.9, -0.88], [2.9, -0.88]],
    moveR: [[0, 0.82], [1.0, 0.28], [2.0, 0.28], [2.45, 0.58], [2.9, 0.58]],
    swapsL: [{ t: 1.6, pose: 'lift', expr: 'shout' }],
    swapsR: [{ t: 1.05, pose: 'peek', expr: 'surprised' }, { t: 2.0, pose: 'stunned', expr: 'surprised' }],
    prop: { side: 'L', make: copyBook, phases: [[0, 'hold'], [1.6, 'lift']] },
    hopR: { t0: 2.0, every: 10, dur: 0.45, h: 0.16 },
  },
  { // Papa STRIDES in angry, points, hands on hips, points again; Meera backs away clutching the copy
    scene: 'dukaan', from: 5.91, to: 8.952,
    left: ['Meera', 'hold', 'surprised'], right: ['Papa', 'walk', 'angry'],
    moveL: [[0, -0.88], [1.3, -0.88], [1.9, -0.98], [3.04, -0.98]],
    moveR: [[0, 1.18], [1.25, 0.55], [3.04, 0.55]],
    swapsL: [{ t: 1.3, pose: 'stunned', expr: 'surprised' }],
    swapsR: [{ t: 0.6, pose: 'lean', expr: 'angry' }, { t: 1.3, pose: 'point', expr: 'angry' },
             { t: 2.1, pose: 'hips', expr: 'angry' }, { t: 2.55, pose: 'point', expr: 'shout' }],
    prop: { side: 'L', make: copyBook, phases: [[0, 'hold'], [1.3, 'stunned']] },
    hopL: { t0: 1.3, every: 10, dur: 0.4, h: 0.12 },
  },
  { // street: Kabir RUNS in waving, points down the gali, cheers with a hop; Arjun walks to meet him
    scene: 'street', board: ['RATAN', 'CHACHA'], size: 'full', from: 8.952, to: 11.753,
    left: ['Kabir', 'run', 'happy'], right: ['Arjun', 'walk', 'surprised'],
    moveL: [[0, -1.2], [1.0, -0.55], [2.8, -0.55]],
    moveR: [[0, 1.15], [1.0, 0.55], [2.8, 0.55]],
    swapsL: [{ t: 1.05, pose: 'wave', expr: 'happy' }, { t: 1.8, pose: 'point', expr: 'happy' }, { t: 2.35, pose: 'cheer', expr: 'happy' }],
    swapsR: [{ t: 1.05, pose: 'lean', expr: 'surprised' }, { t: 1.8, pose: 'point', expr: 'surprised' }, { t: 2.35, pose: 'thumb', expr: 'happy' }],
    hopL: { t0: 2.35, every: 10, dur: 0.45, h: 0.18 },
  },
  { // Arjun strides in with the note, lifts it, points, fist up; Papa walks in, shrugs, recoils
    scene: 'dukaan', board: ['26 DIN', 'BACHE'], size: 'close', from: 11.753, to: 14.778,
    left: ['Arjun', 'walk', 'shout'], right: ['Papa', 'walk', 'surprised'],
    moveL: [[0, -1.18], [1.05, -0.55], [3.03, -0.55]],
    moveR: [[0, 1.18], [1.05, 0.72], [1.95, 0.72], [2.4, 0.85], [3.03, 0.85]],
    swapsL: [{ t: 1.1, pose: 'lift', expr: 'shout' }, { t: 1.9, pose: 'point', expr: 'shout' }, { t: 2.5, pose: 'raise', expr: 'shout' }],
    swapsR: [{ t: 1.1, pose: 'shrug', expr: 'surprised' }, { t: 1.9, pose: 'stunned', expr: 'surprised' }],
    prop: { side: 'L', make: () => rupeeNote('Rs.500'), phases: [[0, 'walk'], [1.1, 'lift'], [1.9, 'point'], [2.5, 'raise']] },
  },
];

const shots = DEFS.map((d, i) => ({ from: d.from, to: d.to, build: makeShot(d, i) }));
export default film({ words: [], caption: false, shots });
