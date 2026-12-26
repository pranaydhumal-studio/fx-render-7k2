// Cast library lineup proof (26 Dec 2026): one shot per character from kit/cast.js, board mode only.
// Not an episode — nothing posts from here. Board sheet -> labelled lineup image for Pranay.
import { addDaylight, Card, CAST, CAST_ORDER, film, fitSun, frameShot, keyedCamera, makeConcretePad, makeSky, World } from 'cutout';

const POSES = [
  ['wave', 'happy'], ['point', 'neutral'], ['thumb', 'happy'], ['hips', 'smug'], ['stand', 'surprised'],
  ['point', 'angry'], ['wave', 'happy'], ['stand', 'neutral'], ['hips', 'smug'], ['point', 'neutral'],
];

function shot(key, i) {
  return () => {
    const w = new World({ grade: 'exterior' });
    const dl = addDaylight(w.scene, { dir: [0.45, 0.75, 0.85], hemi: 0.65 });
    w.sun = dl.sun; fitSun(dl.sun, [0, 0], 6);
    w.scene.add(makeSky({}));
    const pad = makeConcretePad(14, 10, '#f6e3c2'); pad.position.y = -0.12; w.scene.add(pad);
    const [pose, expr] = POSES[i % POSES.length];
    const c = w.addCard(new Card(CAST[key].cfg, { pose, expr, name: key, marks: { turn: 0 } })).at(0, 0, 0);
    const A = frameShot([c], { size: 0.62, yaw: 0, x: 0.5, angle: 'eye', fov: 60 });
    const B = { ...A, pos: A.pos.map((v, k) => v + [0.05, 0.02, -0.12][k]), look: A.look.map((v, k) => v + [0.05, 0, 0][k]) };
    w.cameraFn = keyedCamera([{ t: 0, ...A }, { t: 1, ...B }], { drift: [0.02, 0, -0.01], wobble: 0.05, seed: 3 + i });
    return w;
  };
}

export default film({
  shots: CAST_ORDER.map((key, i) => ({ from: i, to: i + 1, build: shot(key, i), caption: '' })),
  caption: false,
});
