// Back to 2010 — SMOOTH acting demo (Pranay 30 Dec: "Movement smooth karo").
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

function makeShot(d, i) {
  return () => {
    const w = new World({ grade: 'exterior', cinematic: true });
    const refs = (d.scene === 'street' ? buildStreet : buildDukaan)(w, { board: d.board || null }) || {};
    if (refs.fanRotor) w.onUpdate((t) => { refs.fanRotor.rotation.y = t * 7; });
    const gy = d.scene === 'street' ? 0.10 : 0;
    const shotLen = d.to - d.from;

    const mkActor = (a, x0, turn, phase) => {
      const c = CHARS[a.name];
      const startPose = a.gait && a.gait.from === 0 ? `${a.gait.kind}0` : a.pose;
      const card = w.addCard(new Card(c.cfg, { pose: startPose, expr: a.expr, name: a.name, marks: { turn }, contact: true })).at(x0, gy, -0.55);
      card.group.scale.set(...c.scale);
      card.blendDur = 0.24;
      const run = a.gait?.kind === 'run';
      card.motion.phase = phase;
      card.motion.bobHz = run ? 2.4 : 1.7;
      card.motion.rockHz = run ? 1.2 : 0.85;
      card.motion.hop = null;
      const entries = [
        ...(a.gait ? gaitEntries(a.gait, a.expr) : []),
        ...(a.swaps || []).map((s) => ({ blend: 0.24, ...s })),
      ].sort((p, q) => p.t - q.t);
      card.swaps(entries.filter((e, k) => k === entries.length - 1 || entries[k + 1].t > e.t + 0.001));
      return { a, card, baseScale: c.scale, x: trackX(a.move), actingTimes: (a.swaps || []).map((s) => s.t) };
    };
    const L = mkActor(d.left, -0.72, 1, 0.13);
    const R = mkActor(d.right, 0.72, -1, 0.41);
    L.card.lookAt(R.card); R.card.lookAt(L.card);

    let propAt = null;
    if (d.prop) {
      const holder = (d.prop.side === 'L' ? L : R).card;
      const targets = d.prop.phases.map(([pt, hand]) => {
        holder.hold(d.prop.make(), { hand });
        return { t: pt, pos: holder.held.position.clone(), rotZ: holder.held.rotation.z,
                 fists: holder.fists.map((f) => f.position.clone()) };
      });
      const held = holder.held, fists = holder.fists;
      propAt = (t) => {
        let k = 0; while (k < targets.length - 1 && t >= targets[k + 1].t) k++;
        const cur = targets[k], prev = targets[Math.max(0, k - 1)];
        const u = k === 0 ? 1 : ease((t - cur.t) / 0.3);
        const g = (d.prop.side === 'L' ? d.left : d.right).gait;
        let sx = 0, sy = 0;
        if (g && t >= g.from && t < g.to) {
          const step = g.kind === 'run' ? 0.075 : 0.1, cyc = step * 12;
          const th = Math.PI * 2 * ((t - g.from) / cyc + 0.5);
          const fade = Math.min(1, (t - g.from) / 0.25, (g.to - t) / 0.25);
          sx = -Math.sin(th) * 0.038 * Math.max(0, fade);
          sy = Math.max(0, Math.sin(th)) * 0.016 * Math.max(0, fade);
        }
        held.position.lerpVectors(prev.pos, cur.pos, u); held.position.x += sx; held.position.y += sy;
        held.rotation.z = lerp(prev.rotZ, cur.rotZ, u);
        fists.forEach((f, j) => {
          const a = prev.fists[Math.min(j, prev.fists.length - 1)], b = cur.fists[Math.min(j, cur.fists.length - 1)];
          f.position.lerpVectors(a, b, u); f.position.x += sx; f.position.y += sy;
        });
      };
    }

    w.onUpdate((t) => {
      for (const A of [L, R]) {
        const x = A.x(t), vx = (A.x(t + 0.02) - A.x(t - 0.02)) / 0.04;
        const amp = Math.min(1, Math.abs(vx) / 0.5);
        A.card.group.position.x = x;
        let hopY = 0;
        if (A.a.hop) { const u = (t - A.a.hop.t0) / A.a.hop.dur; if (u > 0 && u < 1) hopY = A.a.hop.h * Math.sin(Math.PI * u) ** 2; }
        A.card.group.position.y = gy + hopY;
        A.card.motion.bob = lerp(0.011, A.a.gait?.kind === 'run' ? 0.04 : 0.032, amp);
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
      if (propAt) propAt(t);
    });

    const size = d.size === 'full' ? 0.13 : d.size === 'close' ? 0.155 : 0.145;
    const yaw = [0.26, 0.16, 0.22, 0.30, 0.18][i % 5];
    const A = frameShot([L.card, R.card], { size, yaw, x: 0.5, angle: 'eye', fov: 72, headAt: 0.50 });
    const B = frameShot([L.card, R.card], { size: size * 0.9, yaw: yaw + 0.16, x: 0.52, angle: 'eye', fov: 74, headAt: 0.50 });
    w.cameraFn = keyedCamera([{ t: 0, ...A }, { t: shotLen, ...B }], { drift: [0, 0, 0], wobble: 0.045, seed: 7 + i });
    return w;
  };
}

const DEFS = [
  {
    scene: 'dukaan', board: ['RATAN', 'KAUN?'], size: 'close', from: 0.0, to: 3.002,
    left: { name: 'Meera', expr: 'surprised', gait: { kind: 'run', from: 0, to: 1.25 },
            move: [[0, -1.02], [1.35, -0.68], [3.0, -0.68]],
            swaps: [{ t: 1.25, pose: 'hold', expr: 'surprised' }, { t: 2.25, pose: 'lift', expr: 'shout' }] },
    right: { name: 'Arjun', expr: 'surprised', gait: { kind: 'walk', from: 0, to: 1.15 },
             move: [[0, 0.92], [1.2, 0.74], [1.85, 0.84], [3.0, 0.84]],
             swaps: [{ t: 1.15, pose: 'stunned', expr: 'surprised' }, { t: 2.25, pose: 'point', expr: 'surprised' }] },
    prop: { side: 'L', make: copyBook, phases: [[0, 'run'], [1.25, 'hold'], [2.25, 'lift']] },
  },
  {
    scene: 'dukaan', board: ['RATAN', 'KAUN?'], from: 3.002, to: 5.91,
    left: { name: 'Meera', pose: 'hold', expr: 'surprised', gait: { kind: 'walk', from: 0.85, to: 1.6 },
            move: [[0, -0.68], [0.8, -0.72], [1.75, -0.9], [2.9, -0.9]],
            swaps: [{ t: 1.6, pose: 'lift', expr: 'shout' }] },
    right: { name: 'Arjun', expr: 'surprised', gait: { kind: 'walk', from: 0, to: 1.05 },
             move: [[0, 0.84], [1.1, 0.3], [1.95, 0.3], [2.7, 0.58], [2.9, 0.58]],
             swaps: [{ t: 1.05, pose: 'peek', expr: 'surprised' }, { t: 2.0, pose: 'stunned', expr: 'surprised' }],
             hop: { t0: 2.0, dur: 0.5, h: 0.15 } },
    prop: { side: 'L', make: copyBook, phases: [[0, 'hold'], [0.85, 'walk'], [1.6, 'lift']] },
  },
  {
    scene: 'dukaan', from: 5.91, to: 8.952,
    left: { name: 'Meera', pose: 'hold', expr: 'surprised',
            move: [[0, -0.88], [1.25, -0.88], [2.1, -0.99], [3.04, -0.99]],
            swaps: [{ t: 1.35, pose: 'stunned', expr: 'surprised' }],
            hop: { t0: 1.35, dur: 0.45, h: 0.11 } },
    right: { name: 'Papa', expr: 'angry', gait: { kind: 'walk', from: 0, to: 1.3 },
             move: [[0, 0.95], [1.4, 0.55], [3.04, 0.55]],
             swaps: [{ t: 1.3, pose: 'point', expr: 'angry' }, { t: 2.1, pose: 'hips', expr: 'angry' },
                     { t: 2.55, pose: 'point', expr: 'shout' }] },
    prop: { side: 'L', make: copyBook, phases: [[0, 'hold'], [1.35, 'stunned']] },
  },
  {
    scene: 'street', board: ['RATAN', 'CHACHA'], size: 'full', from: 8.952, to: 11.753,
    left: { name: 'Kabir', expr: 'happy', gait: { kind: 'run', from: 0, to: 1.05 },
            move: [[0, -1.02], [1.15, -0.55], [2.8, -0.55]],
            swaps: [{ t: 1.05, pose: 'wave', expr: 'happy' }, { t: 1.8, pose: 'point', expr: 'happy' },
                    { t: 2.35, pose: 'cheer', expr: 'happy' }],
            hop: { t0: 2.35, dur: 0.5, h: 0.17 } },
    right: { name: 'Arjun', expr: 'surprised', gait: { kind: 'walk', from: 0, to: 1.05 },
             move: [[0, 0.98], [1.15, 0.55], [2.8, 0.55]],
             swaps: [{ t: 1.05, pose: 'lean', expr: 'surprised' }, { t: 1.8, pose: 'point', expr: 'surprised' },
                     { t: 2.35, pose: 'thumb', expr: 'happy' }] },
  },
  {
    scene: 'dukaan', board: ['26 DIN', 'BACHE'], size: 'close', from: 11.753, to: 14.778,
    left: { name: 'Arjun', expr: 'shout', gait: { kind: 'walk', from: 0, to: 1.1 },
            move: [[0, -0.98], [1.2, -0.55], [3.03, -0.55]],
            swaps: [{ t: 1.1, pose: 'lift', expr: 'shout' }, { t: 1.9, pose: 'point', expr: 'shout' },
                    { t: 2.5, pose: 'raise', expr: 'shout' }] },
    right: { name: 'Papa', expr: 'surprised', gait: { kind: 'walk', from: 0, to: 1.1 },
             move: [[0, 0.92], [1.2, 0.72], [1.9, 0.72], [2.6, 0.86], [3.03, 0.86]],
             swaps: [{ t: 1.1, pose: 'shrug', expr: 'surprised' }, { t: 1.9, pose: 'stunned', expr: 'surprised' }] },
    prop: { side: 'L', make: () => rupeeNote('Rs.500'), phases: [[0, 'walk'], [1.1, 'lift'], [1.9, 'point'], [2.5, 'raise']] },
  },
];

const shots = DEFS.map((d, i) => ({ from: d.from, to: d.to, build: makeShot(d, i) }));
export default film({ words: [], caption: false, shots });
