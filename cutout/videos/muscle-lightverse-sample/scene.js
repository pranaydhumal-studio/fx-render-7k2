// Muscle Mistakes LightVerse/LightEngine sample — gym guy (yellow headband) in detailed 3D gym,
// upper chest topic, red target muscle, incline press reps genuinely moving (pose swaps + dumbbells).
import * as THREE from 'three';
import { Card, film, keyedCamera, World } from 'cutout';
import { bench, buildGym, dumbbell } from './props.js';

const GYM = { id: 'gymguy', body: '#dda06b', skin: '#dda06b', pattern: ['gym'], hair: 'gym', shoe: '#ffffff', turn: 0.15 };

function standing(pose, expr, x = 0, z = -0.4) {
  const w = new World({ grade: 'interior' });
  buildGym(w);
  const card = w.addCard(new Card(GYM, { pose, expr, name: 'gymguy', marks: { turn: 0.15 } })).at(x, 0, z);
  card.group.scale.set(1.38, 1.08, 1.12);
  return { w, card };
}
function pressShot(angleDeg, reps, expr) {
  const w = new World({ grade: 'interior' });
  buildGym(w);
  const b = bench(angleDeg); b.position.set(0, 0, -0.15); w.scene.add(b);
  const holder = new THREE.Group();
  holder.position.set(0, 0.55, angleDeg === 0 ? 0.32 : 0.36);
  holder.rotation.x = -((90 - angleDeg) * Math.PI / 180);
  w.scene.add(holder);
  const card = w.addCard(new Card(GYM, { pose: 'pressDown', expr, name: 'gymguy', marks: { turn: 0.1 } }));
  card.at(0, 0, 0.02);
  holder.remove(card.group); // addCard put it in scene; move under holder
  w.scene.remove(card.group); holder.add(card.group);
  const dbs = [-1, 1].map((sd) => { const d = dumbbell(0.95); d.position.set(sd * 0.37, 1.0, 0.3); holder.add(d); return d; });
  w.onUpdate((t) => {
    const u = 0.5 - 0.5 * Math.cos(t * reps * Math.PI * 2); // 0 down .. 1 up
    const y = 1.02 + u * 0.42, x = 0.37 + u * 0.04;
    dbs[0].position.set(-x, y, 0.3); dbs[1].position.set(x, y, 0.3);
    card.set(u > 0.72 ? 'pressUp' : u > 0.34 ? 'pressMid' : 'pressDown', expr, { turn: 0.1 });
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
      cam(pressShot(0, 0.55, 'angry'), { pos: [1.5, 1.9, 2.3], look: [0, 0.75, -0.3], fov: 58 }, { pos: [1.15, 1.75, 2.0], look: [0, 0.72, -0.3], fov: 54 }) },
  { from: 8, to: 14, build: () => // fix 1: incline press 30 degrees, reps
      cam(pressShot(30, 0.6, 'shout'), { pos: [-1.35, 1.8, 2.45], look: [0, 0.95, -0.35], fov: 58 }, { pos: [-0.8, 1.62, 2.1], look: [0, 0.98, -0.35], fov: 52 }, 3.2) },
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
