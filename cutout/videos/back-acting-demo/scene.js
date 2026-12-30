// Back to 2010 — CONTINUOUS scene demo (Pranay 30 Dec: "Cut wala scene abhi bhi ho raha hai").
// ONE shot, ONE dukaan set, ZERO cuts for the full 14.78s: Meera runs in with the copy,
// Arjun reacts, Papa steps forward from behind, Kabir runs in from the right, Arjun
// turns to Papa — all in the same continuous space. Only the camera moves (slow pan /
// pull-back / push-in keys, eased). Smooth gait + pose crossfade from the smooth demo.
// Same 5 lines/timings/wide framing/shadows as the acting demo; movement rebuilt smooth:
//  - real walk/run gait cycles (walk0..11 / run0..11, arms opposite legs) instead of a
//    static walk pose sliding across the set;
//  - pose crossfades (per-entry blend: gait step = step length, acting beat = 0.24 s)
//    instead of hard texture swaps;
//  - smootherstep (quintic) position tracks: zero velocity AND zero acceleration at keys;
//  - bob/rock frequency constant per actor, amplitude follows speed smoothly (the old
//    code toggled bobHz 3.4<->1.8 mid-shot, which jumped the sine phase = visible jerk);
//  - lean into travel from velocity, anticipation squash on acting beats, sin^2 hops
//    (zero derivative at take-off/landing), prop glides between grips over 0.3 s and
//    swings with the carrying hand during gait instead of teleporting on re-grip;
//  - one continuous eased camera move for the whole shot (old: move ended at 1.6 s then
//    linear drift started = velocity jump), wobble halved.
// Everything is a pure function of shot-local t (chunk workers seek any frame).
import * as THREE from 'three';
import { Card, film, frameShot, keyedCamera, World } from 'cutout';
import { buildDukaan, buildStreet, rupeeNote, sign } from './props.js';

const CHARS = {
  Arjun: { cfg: { id: 'arjun', body: '#ffffff', pattern: ['collar', 'tie'], tie: '#e3262b', hair: 'tuft' }, scale: [0.96, 0.96, 0.96] },
  Papa:  { cfg: { id: 'papa', body: '#f3e2b8', pattern: ['vest', 'buttons'], hair: 'part' }, scale: [1.14, 1.03, 1] },
  Kabir: { cfg: { id: 'kabir', body: '#2470c9', pattern: ['pinstripe'], hat: 'cap', hatColor: '#123a8c', hair: 'curls' }, scale: [1, 1.05, 1] },
  Meera: { cfg: { id: 'meera', body: '#ff8fb5', pattern: ['stripes'], patternColor: 'rgba(255,255,255,0.6)', hair: 'curls' }, scale: [0.8, 0.78, 0.8] },
};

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
const ease = (u) => { u = clamp01(u); return u * u * u * (u * (u * 6 - 15) + 10); };
const lerp = (a, b, u) => a + (b - a) * u;
const trackX = (keys) => (t) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++)
    if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], ease((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  return keys[keys.length - 1][1];
};

function gaitEntries(g, expr) {
  const step = g.kind === 'run' ? 0.075 : 0.1;
  const out = [];
  for (let k = 0, t = g.from; t < g.to - 0.001; k++, t = g.from + k * step)
    out.push({ t: +t.toFixed(3), pose: `${g.kind}${k % 12}`, expr, blend: k === 0 && g.from > 0 ? 0.2 : step });
  return out;
}


const TOTAL = 14.778;

// One continuous scene. Every actor lives in the same dukaan for the whole demo;
// entrances are walks/runs inside the frame, never a cut to another set/shot.
const ACTORS = [
  { name: 'Meera', expr: 'surprised', turn: 1, z: -0.28,
    gaits: [{ kind: 'run', from: 0, to: 1.25, expr: 'surprised' },
            { kind: 'walk', from: 6.6, to: 7.3, expr: 'surprised' }],
    move: [[0, -0.96], [1.35, -0.80], [6.6, -0.80], [7.4, -0.92], [TOTAL, -0.92]],
    swaps: [{ t: 1.25, pose: 'hold', expr: 'surprised' }, { t: 2.25, pose: 'lift', expr: 'shout' },
            { t: 3.4, pose: 'hold', expr: 'surprised' }, { t: 4.6, pose: 'lift', expr: 'shout' },
            { t: 7.3, pose: 'stunned', expr: 'surprised' }, { t: 9.6, pose: 'hold', expr: 'surprised' },
            { t: 12.4, pose: 'lift', expr: 'happy', marks: { turn: 1 } }],
    hop: { t0: 7.3, dur: 0.45, h: 0.10 } },
  { name: 'Arjun', expr: 'surprised', turn: -1, z: -0.55,
    gaits: [{ kind: 'walk', from: 0, to: 1.15, expr: 'surprised' },
            { kind: 'walk', from: 3.1, to: 3.95, expr: 'surprised' },
            { kind: 'walk', from: 5.15, to: 5.8, expr: 'surprised' },
            { kind: 'walk', from: 11.9, to: 12.6, expr: 'shout' }],
    move: [[0, 0.12], [1.25, -0.12], [3.1, -0.12], [4.05, -0.38], [5.15, -0.38], [5.9, -0.08],
           [11.9, -0.08], [12.7, 0.0], [TOTAL, 0.0]],
    swaps: [{ t: 1.15, pose: 'stunned', expr: 'surprised' }, { t: 2.25, pose: 'point', expr: 'surprised' },
            { t: 3.95, pose: 'peek', expr: 'surprised' }, { t: 4.9, pose: 'stunned', expr: 'surprised' },
            { t: 5.8, pose: 'lean', expr: 'surprised', marks: { turn: 1 } },
            { t: 7.6, pose: 'stunned', expr: 'surprised' },
            { t: 9.8, pose: 'point', expr: 'surprised' },
            { t: 12.6, pose: 'point', expr: 'shout', marks: { turn: 1 } },
            { t: 13.5, pose: 'raise', expr: 'shout', marks: { turn: 1 } }],
    hop: { t0: 4.9, dur: 0.5, h: 0.14 } },
  { name: 'Papa', expr: 'angry', turn: -1, z: -0.95, pose: 'hips',
    gaits: [{ kind: 'walk', from: 5.95, to: 7.25, expr: 'angry' },
            { kind: 'walk', from: 13.2, to: 13.9, expr: 'surprised' }],
    move: [[0, 0.75], [5.95, 0.75], [7.35, 0.48], [13.2, 0.48], [14.0, 0.62], [TOTAL, 0.62]],
    zmove: [[0, -0.95], [5.95, -0.95], [7.35, -0.55], [TOTAL, -0.55]],
    swaps: [{ t: 7.25, pose: 'point', expr: 'angry', marks: { turn: -1 } },
            { t: 8.0, pose: 'hips', expr: 'angry' },
            { t: 8.55, pose: 'point', expr: 'shout' },
            { t: 9.9, pose: 'stunned', expr: 'surprised', marks: { turn: 1 } },
            { t: 11.0, pose: 'lean', expr: 'surprised' },
            { t: 12.7, pose: 'shrug', expr: 'surprised', marks: { turn: -1 } },
            { t: 13.9, pose: 'stunned', expr: 'surprised' }] },
  { name: 'Kabir', expr: 'happy', turn: -1, z: -0.38, pose: 'stand',
    gaits: [{ kind: 'run', from: 8.95, to: 10.05, expr: 'happy' }],
    move: [[0, 2.35], [8.95, 2.35], [10.15, 0.98], [TOTAL, 0.98]],
    swaps: [{ t: 10.05, pose: 'wave', expr: 'happy', marks: { turn: -1 } },
            { t: 10.9, pose: 'point', expr: 'happy' },
            { t: 11.45, pose: 'cheer', expr: 'happy' },
            { t: 12.6, pose: 'thumb', expr: 'happy', marks: { turn: -1 } }],
    hop: { t0: 11.45, dur: 0.5, h: 0.16 } },
];

function buildContinuous() {
  const w = new World({ grade: 'exterior', cinematic: true });
  const refs = buildDukaan(w, { board: ['RATAN', 'KAUN?'] }) || {};
  if (refs.fanRotor) w.onUpdate((t) => { refs.fanRotor.rotation.y = t * 7; });

  const actors = ACTORS.map((a, i) => {
    const c = CHARS[a.name];
    const startPose = a.gaits[0] && a.gaits[0].from === 0 ? `${a.gaits[0].kind}0` : (a.pose || 'stand');
    const card = w.addCard(new Card(c.cfg, { pose: startPose, expr: a.expr, name: a.name, marks: { turn: a.turn }, contact: true }))
      .at(a.move[0][1], 0, a.z);
    card.group.scale.set(...c.scale);
    card.blendDur = 0.24;
    const run = a.gaits.some((g) => g.kind === 'run');
    card.motion.phase = [0.13, 0.41, 0.67, 0.29][i];
    card.motion.bobHz = run ? 2.4 : 1.7;
    card.motion.rockHz = run ? 1.2 : 0.85;
    card.motion.hop = null;
    const entries = [
      ...a.gaits.flatMap((g) => gaitEntries(g, g.expr || a.expr)),
      ...(a.swaps || []).map((s) => ({ blend: 0.24, ...s })),
    ].sort((p, q) => p.t - q.t);
    card.swaps(entries.filter((e, k) => k === entries.length - 1 || entries[k + 1].t > e.t + 0.001));
    return { a, card, baseScale: c.scale, x: trackX(a.move), z: trackX(a.zmove || [[0, a.z], [TOTAL, a.z]]),
             actingTimes: (a.swaps || []).map((s) => s.t) };
  });
  const byName = Object.fromEntries(actors.map((A) => [A.a.name, A.card]));

  // Copy stays in Meera's hands the whole scene; grip glides between poses, swings while running.
  const meera = actors[0];
  const copyPhases = [[0, 'run'], [1.25, 'hold'], [2.25, 'lift'], [3.4, 'hold'], [4.6, 'lift'],
                     [6.6, 'walk'], [7.3, 'stunned'], [9.6, 'hold'], [12.4, 'lift']];
  const targets = copyPhases.map(([pt, hand]) => {
    meera.card.hold(copyBook(), { hand });
    return { t: pt, pos: meera.card.held.position.clone(), rotZ: meera.card.held.rotation.z,
             fists: meera.card.fists.map((f) => f.position.clone()) };
  });
  const held = meera.card.held, fists = meera.card.fists;
  const propAt = (t) => {
    let k = 0; while (k < targets.length - 1 && t >= targets[k + 1].t) k++;
    const cur = targets[k], prev = targets[Math.max(0, k - 1)];
    const u = k === 0 ? 1 : ease((t - cur.t) / 0.3);
    let sx = 0, sy = 0;
    if (t < 1.25) {
      const th = Math.PI * 2 * (t / 0.9 + 0.5);
      const fade = Math.min(1, t / 0.25, (1.25 - t) / 0.25);
      sx = -Math.sin(th) * 0.038 * Math.max(0, fade);
      sy = Math.max(0, Math.sin(th)) * 0.016 * Math.max(0, fade);
    }
    held.position.lerpVectors(prev.pos, cur.pos, u); held.position.x += sx; held.position.y += sy;
    held.rotation.z = lerp(prev.rotZ, cur.rotZ, u);
    fists.forEach((f, j) => {
      const p = prev.fists[Math.min(j, prev.fists.length - 1)], q = cur.fists[Math.min(j, cur.fists.length - 1)];
      f.position.lerpVectors(p, q, u); f.position.x += sx; f.position.y += sy;
    });
  };

  // Eye-lines follow the conversation inside the one scene (pure function of t).
  const gaze = (t) => {
    byName.Meera.lookAt(t < 5.91 ? byName.Arjun : t < 8.95 ? byName.Papa : byName.Kabir);
    byName.Arjun.lookAt(t < 5.91 ? byName.Meera : t < 8.95 ? byName.Papa : t < 11.75 ? byName.Kabir : byName.Papa);
    byName.Papa.lookAt(t < 8.95 ? byName.Meera : t < 11.75 ? byName.Kabir : byName.Arjun);
    byName.Kabir.lookAt(byName.Arjun);
  };

  w.onUpdate((t) => {
    gaze(t);
    for (const A of actors) {
      const x = A.x(t), vx = (A.x(t + 0.02) - A.x(t - 0.02)) / 0.04;
      const amp = Math.min(1, Math.abs(vx) / 0.5);
      A.card.group.position.x = x;
      A.card.group.position.z = A.z(t);
      let hopY = 0;
      if (A.a.hop) { const u = (t - A.a.hop.t0) / A.a.hop.dur; if (u > 0 && u < 1) hopY = A.a.hop.h * Math.sin(Math.PI * u) ** 2; }
      A.card.group.position.y = hopY;
      const running = A.a.gaits.some((g) => g.kind === 'run' && t >= g.from && t < g.to);
      A.card.motion.bob = lerp(0.011, running ? 0.04 : 0.032, amp);
      A.card.motion.rock = lerp(0.018, 0.05, amp);
      A.card.motion.lean = Math.max(-0.07, Math.min(0.07, -vx * 0.14));
      let sy = 1;
      for (const ts of A.actingTimes) {
        sy -= 0.03 * Math.exp(-(((t - (ts - 0.07)) / 0.07) ** 2));
        const dt = t - ts;
        if (dt > 0 && dt < 0.45) sy += 0.025 * Math.sin(dt * 14) * Math.exp(-dt * 7);
      }
      A.card.group.scale.set(A.baseScale[0] * (2 - sy) ** 0.5, A.baseScale[1] * sy, A.baseScale[2]);
    }
    propAt(t);
  });

  // Camera: ONE continuous move — keys only, eased between them, never a cut.
  // Frame on the group at each beat by temporarily placing cards at their beat positions.
  const keyAt = (t, size, yaw, x) => {
    const saved = actors.map((A) => A.card.group.position.clone());
    actors.forEach((A) => A.card.group.position.set(A.a.name === 'Kabir' && t >= 8.9 ? A.x(10.15) : A.x(t), 0, A.z(t)));
    // Kabir is off-frame right before his entrance; exclude him so the opening stays wide-but-readable.
    const targets = t < 8.9 ? actors.slice(0, 3).map((A) => A.card) : actors.map((A) => A.card);
    const k = frameShot(targets, { size, yaw, x, angle: 'eye', fov: 72, headAt: 0.50 });
    actors.forEach((A, i) => A.card.group.position.copy(saved[i]));
    return { t, ...k };
  };
  w.cameraFn = keyedCamera([
    keyAt(0, 0.145, 0.24, 0.50),
    keyAt(3.0, 0.140, 0.17, 0.50),
    keyAt(5.91, 0.138, 0.22, 0.51),
    keyAt(8.95, 0.135, 0.28, 0.52),
    keyAt(11.75, 0.132, 0.20, 0.51),
    keyAt(TOTAL, 0.138, 0.15, 0.50),
  ], { drift: [0, 0, 0], wobble: 0.045, seed: 7 });
  return w;
}

export default film({ words: [], caption: false, shots: [{ from: 0, to: TOTAL, build: buildContinuous }] });
