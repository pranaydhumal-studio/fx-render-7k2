
// Back to 2010 India Part 6-WIDE-DEMO — LightEngine cutout, bright detailed set, distinct characters,
// dialogue eye-contact (lookAt partner + pupil turn + listener nod), captions/HUD burned later as ASS.
import { Card, film, frameShot, keyedCamera, World } from 'cutout';
import { buildDukaan, buildHome, buildStreet, rupeeNote, briefcase, nokiaPhone } from './props.js';

const CHARS = {
  Arjun:    { cfg: { id:'arjun', body:'#ffffff', pattern:['collar','tie'], tie:'#e3262b', hair:'tuft' }, scale:[0.96,0.96,0.96] },
  Papa:     { cfg: { id:'papa', body:'#f3e2b8', pattern:['vest','buttons'], hair:'part' }, scale:[1.14,1.03,1] },
  Maa:      { cfg: { id:'maa', body:'#a4133c', pattern:['stripes','vest'], patternColor:'rgba(255,210,63,0.28)', hair:'curls' }, scale:[1.02,0.97,1] },
  Kabir:    { cfg: { id:'kabir', body:'#2470c9', pattern:['pinstripe'], hat:'cap', hatColor:'#123a8c', hair:'curls' }, scale:[1,1.05,1] },
  Meera:    { cfg: { id:'meera', body:'#ff8fb5', pattern:['stripes'], patternColor:'rgba(255,255,255,0.6)', hair:'curls' }, scale:[0.8,0.78,0.8] },
  Kharidaar:{ cfg: { id:'kharidaar', body:'#f4f1e6', pattern:['buttons','belt'], hair:'none' }, scale:[1.28,1.05,1] },
};
const SHOTS = [{"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "point", "expr": "surprised", "ppose": "stunned", "pexpr": "surprised", "board": ["RATAN", "KAUN?"], "size": "close", "from": 0.0, "to": 3.002}, {"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "lean", "expr": "surprised", "ppose": "stunned", "pexpr": "surprised", "board": ["RATAN", "KAUN?"], "from": 3.002, "to": 5.91}, {"scene": "dukaan", "speaker": "Papa", "partner": "Meera", "pose": "point", "expr": "angry", "ppose": "stunned", "pexpr": "surprised", "from": 5.91, "to": 8.952}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "point", "expr": "happy", "ppose": "lean", "pexpr": "surprised", "board": ["RATAN", "CHACHA"], "size": "full", "from": 8.952, "to": 11.753}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "point", "expr": "shout", "ppose": "stunned", "pexpr": "surprised", "board": ["26 DIN", "BACHE"], "size": "close", "from": 11.753, "to": 14.778}];
const HOLD = { note: () => rupeeNote('Rs.500'), note2: () => rupeeNote('Rs.600'), brief: () => briefcase(), nokia: () => nokiaPhone() };
const BUILD = { dukaan: buildDukaan, home: buildHome, street: buildStreet };

function makeShot(d, i) {
  return () => {
    const w = new World({ grade: 'exterior' });
    const refs = BUILD[d.scene](w, { board: d.board || null }) || {};
    if (refs.fanRotor) w.onUpdate((t) => { refs.fanRotor.rotation.y = t * 9; });
    const gy = d.scene === 'street' ? 0.10 : 0;
    // speaker left, partner right — face each other
    const mk = (name, pose, expr, x, turn) => {
      const c = CHARS[name];
      const card = w.addCard(new Card(c.cfg, { pose, expr, name, marks: { turn } })).at(x, gy, -0.55);
      card.group.scale.set(...c.scale);
      return card;
    };
    const cam = d.gaze === 'camera';
    const sp = mk(d.speaker, d.pose, d.expr, -0.72, cam ? 0.15 : 1);
    const pa = mk(d.partner, d.ppose, d.pexpr, 0.72, cam ? -0.15 : -1);
    if (!cam) { sp.lookAt(pa); pa.lookAt(sp); pa.nodding = true; }
    if (d.hold) sp.hold(HOLD[d.hold](), { hand: d.pose === 'hold' ? 'hold' : d.pose });
    if (d.holdPartner) pa.hold(HOLD[d.holdPartner](), { hand: d.ppose === 'hold' ? 'hold' : d.ppose });
    const size = d.size === 'full' ? 0.145 : d.size === 'close' ? 0.185 : 0.165;
    const yaw = [0.26, 0.16, 0.22, 0.30, 0.18][i % 5];
    const A = frameShot([sp, pa], { size, yaw, x: 0.5, angle: 'eye', fov: 72, headAt: 0.50 });
    const B = frameShot([sp, pa], { size: size * 0.88, yaw: yaw + 0.20, x: 0.52, angle: 'eye', fov: 74, headAt: 0.50 });
    w.cameraFn = keyedCamera([{ t: 0, ...A }, { t: 1.6, ...B }], { drift: [0.025, 0, -0.015], wobble: 0.1, seed: 7 + i });
    return w;
  };
}
const shots = SHOTS.map((d, i) => ({ from: d.from, to: d.to, build: makeShot(d, i) }));
export default film({ words: [], caption: false, shots });
