// Muscle Mistakes LightVerse/LightEngine sample v2 — RIPPED gym guy (yellow headband) in detailed 3D gym,
// upper chest topic, red target muscle. Pranay 26 Dec fix: dumbbells gripped in the fists every frame
// (17 quantised press steps, dumbbell centre = GRIPS[pose] of the same step), torso reclined on the bench
// pad with legs upright and feet planted (split torso/legs cards bending at the hip).
import * as THREE from 'three';
import { Card, CARD_M, film, GRIPS, keyedCamera, World } from 'cutout';
import { bench, buildGym, dumbbell } from './props.js';

const GYM = { id: 'gymguy', body: '#dda06b', skin: '#dda06b', pattern: ['gym'], hair: 'gym', shoe: '#ffffff', turn: 0.15 };
const HIP_Y = CARD_M * (1 - 650 / 1024); // hip line of the ripped card, metres from its foot

function standing(pose, expr, x = 0, z = -0.4) {
  const w = new World({ grade: 'interior' });
  buildGym(w);
  const card = w.addCard(new Card(GYM, { pose, expr, name: 'gymguy', marks: { turn: 0.15 } })).at(x, 0, z);
  card.group.scale.setScalar(1.12); // uniform: v1 stretched x1.38 and made the head a wide oval
  return { w, card };
}

// Crop a card's plane to a vertical slice of its texture (v0..v1, 0 = foot, 1 = head), keeping scale.
function cropCard(card, v0, v1) {
  const h = CARD_M * (v1 - v0);
  const geo = new THREE.PlaneGeometry(CARD_M / 2, h).translate(0, CARD_M * v0 + h / 2, 0);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, v0 + uv.getY(i) * (v1 - v0));
  card.mesh.geometry = geo;
  if (card.proxy) card.proxy.geometry = geo;
  if (card.contact) card.contact.visible = false;
  card.motion.rock = 0; card.motion.bob = 0; // a lifter on a bench does not sway or bob
  card.face = () => {};                      // never billboard: the body stays aligned with the bench
  return card;
}

function pressShot(angleDeg, reps, expr) {
  const w = new World({ grade: 'interior' });
  buildGym(w);
  const b = bench(angleDeg); b.position.set(0, 0, -0.15); w.scene.add(b);
  // legs: upright card (legs slice only), feet planted on the floor in front of the seat
  const legs = cropCard(w.addCard(new Card({ ...GYM, id: 'gymguy-legs', part: 'legs', seated: true },
    { pose: 'pressDown', expr, name: 'gymlegs', marks: { turn: 0.1 } })), 0, 0.42);
  legs.at(0, -0.06, angleDeg === 0 ? 0.56 : 0.36);
  // seated foreshortening: hip line meets the torso hip at seat height, feet stay planted
  legs.group.scale.set(1.12, 0.88, 1.12);
  // torso: reclined on the pad, pivoting at the hip line just above the seat
  const torso = cropCard(w.addCard(new Card({ ...GYM, id: 'gymguy-torso', part: 'torso' },
    { pose: 'pressDown', expr, name: 'gymtorso', marks: { turn: 0.1 } })), 0.36, 1);
  w.scene.remove(torso.group);
  const holder = new THREE.Group();
  holder.position.set(0, 0.52, angleDeg === 0 ? 0.55 : 0.34);
  holder.scale.setScalar(1.12);
  holder.rotation.x = -((90 - angleDeg) * Math.PI / 180); // back flat on the pad
  torso.group.position.set(0, -HIP_Y, 0.05);               // hip at the holder origin, body just off the pad
  holder.add(torso.group);
  w.scene.add(holder);
  // dumbbells parented to the torso card: centre exactly on the fist of the current press step
  const dbs = [-1, 1].map(() => { const d = dumbbell(0.9); torso.pivot.add(d); return d; });
  w.onUpdate((t) => {
    const u = 0.5 - 0.5 * Math.cos(t * reps * Math.PI * 2); // 0 down .. 1 up
    const step = Math.round(u * 16), pose = `press${step}`;
    torso.set(pose, expr, { turn: 0.1 });
    const g = GRIPS[pose];
    dbs[0].position.set(g.L[0], g.L[1], 0.045);
    dbs[1].position.set(g.R[0], g.R[1], 0.045);
  });
  return w;
}
const cam = (w, a, b, t1 = 2.2) => { w.cameraFn = keyedCamera([{ t: 0, ...a }, { t: t1, ...b }], { drift: [0.02, 0, -0.012], wobble: 0.1, seed: 5 }); return w; };

const shots = [
  { from: 0, to: 5, build: () => { // hook: point at red upper chest, shocked
      const { w, card } = standing('pointChest', 'surprised');
      card.swaps([{ t: 0, pose: 'pointChest', expr: 'surprised' }, { t: 2.4, pose: 'shrug', expr: 'stunned' }, { t: 3.8, pose: 'pointChest', expr: 'surprised' }]);
      return cam(w, { pos: [0.55, 1.5, 2.5], look: [0, 1.05, -0.4], fov: 58 }, { pos: [0.25, 1.42, 2.15], look: [0, 1.02, -0.4], fov: 52 });
  } },
  { from: 5, to: 8, build: () => // mistake: flat bench press
      cam(pressShot(0, 0.55, 'angry'), { pos: [1.65, 2.05, 2.75], look: [0, 0.62, -0.05], fov: 58 }, { pos: [1.3, 1.9, 2.4], look: [0, 0.6, -0.05], fov: 54 }) },
  { from: 8, to: 14, build: () => // fix 1: incline press 30 degrees, reps
      cam(pressShot(30, 0.6, 'shout'), { pos: [-1.4, 1.88, 2.65], look: [0, 0.82, -0.1], fov: 58 }, { pos: [-0.95, 1.76, 2.3], look: [0, 0.84, -0.1], fov: 52 }, 3.2) },
  { from: 14, to: 17, build: () => { // squeeze: flex, grin
      const { w, card } = standing('flex', 'happy');
      card.motion.hop = { t0: 0.4, every: 1.1, dur: 0.45, h: 0.07 };
      return cam(w, { pos: [-0.5, 1.45, 2.4], look: [0, 1.05, -0.4], fov: 56 }, { pos: [-0.2, 1.4, 2.05], look: [0, 1.03, -0.4], fov: 50 });
  } },
  { from: 17, to: 20.6, build: () => { // payoff + FOLLOW FOR MORE
      const { w, card } = standing('thumb', 'happy');
      card.swaps([{ t: 0, pose: 'flex', expr: 'happy' }, { t: 1.6, pose: 'thumb', expr: 'happy' }]);
      return cam(w, { pos: [0.45, 1.5, 2.6], look: [0, 1.02, -0.4], fov: 58 }, { pos: [0.1, 1.42, 2.2], look: [0, 1.0, -0.4], fov: 52 });
  } },
];
export default film({ words: [], caption: false, shots });
