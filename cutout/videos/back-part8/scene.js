
// Back to 2010 India Part 8 — LightEngine cutout, bright detailed set, distinct characters,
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
const SHOTS = [{"scene": "street", "speaker": "Arjun", "partner": "Kabir", "pose": "point", "expr": "shout", "ppose": "stunned", "pexpr": "surprised", "size": "close", "from": 0.0, "to": 2.442}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "lean", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "size": "close", "from": 2.442, "to": 5.259}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 5.259, "to": 7.993}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Kharidaar", "pose": "shrug", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "from": 7.993, "to": 10.916}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "thumb", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "from": 10.916, "to": 13.247}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stunned", "pexpr": "surprised", "hold": "brief", "from": 13.247, "to": 16.38}, {"scene": "dukaan", "speaker": "Kabir", "partner": "Arjun", "pose": "stand", "expr": "happy", "ppose": "hold", "pexpr": "neutral", "holdPartner": "note", "from": 16.38, "to": 19.032}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Kabir", "pose": "point", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "note", "size": "full", "from": 19.032, "to": 21.77}, {"scene": "home", "speaker": "Maa", "partner": "Arjun", "pose": "point", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 21.77, "to": 24.783}, {"scene": "home", "speaker": "Maa", "partner": "Arjun", "pose": "lean", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "size": "close", "from": 24.783, "to": 28.167}, {"scene": "street", "speaker": "Meera", "partner": "Arjun", "pose": "hips", "expr": "happy", "ppose": "stunned", "pexpr": "surprised", "from": 28.167, "to": 30.918}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "shrug", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "from": 30.918, "to": 33.545}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 33.545, "to": 36.856}, {"scene": "home", "speaker": "Maa", "partner": "Papa", "pose": "raise", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 36.856, "to": 39.333}, {"scene": "dukaan", "speaker": "Meera", "partner": "Maa", "pose": "stand", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "size": "full", "from": 39.333, "to": 42.014}, {"scene": "street", "speaker": "Kabir", "partner": "Papa", "pose": "point", "expr": "happy", "ppose": "stunned", "pexpr": "surprised", "from": 42.014, "to": 44.415}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "point", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "from": 44.415, "to": 46.924}, {"scene": "street", "speaker": "Kharidaar", "partner": "Kabir", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 46.924, "to": 49.969}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Kharidaar", "pose": "hips", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "size": "close", "from": 49.969, "to": 52.633}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 52.633, "to": 55.633}, {"scene": "street", "speaker": "Arjun", "partner": "Papa", "pose": "thumb", "expr": "shout", "ppose": "stunned", "pexpr": "surprised", "from": 55.633, "to": 58.568}, {"scene": "street", "speaker": "Arjun", "partner": "Kabir", "pose": "raise", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "gaze": "camera", "size": "close", "from": 58.568, "to": 63.352}];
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
    const sp = mk(d.speaker, d.pose, d.expr, -0.44, cam ? 0.15 : 1);
    const pa = mk(d.partner, d.ppose, d.pexpr, 0.44, cam ? -0.15 : -1);
    if (!cam) { sp.lookAt(pa); pa.lookAt(sp); pa.nodding = true; }
    if (d.hold) sp.hold(HOLD[d.hold](), { hand: d.pose === 'hold' ? 'hold' : d.pose });
    if (d.holdPartner) pa.hold(HOLD[d.holdPartner](), { hand: d.ppose === 'hold' ? 'hold' : d.ppose });
    const size = d.size === 'full' ? 0.2 : d.size === 'close' ? 0.27 : (i % 3 === 2 ? 0.2 : 0.24);
    const yaw = [-0.18, 0.14, -0.08, 0.2][i % 4];
    const A = frameShot([sp, pa], { size, yaw, x: 0.5, angle: 'eye' });
    const B = frameShot([sp, pa], { size: size > 0.22 ? 0.21 : size, yaw: yaw + 0.16, x: 0.52, angle: 'eye' });
    w.cameraFn = keyedCamera([{ t: 0, ...A }, { t: 1.6, ...B }], { drift: [0.025, 0, -0.015], wobble: 0.1, seed: 7 + i });
    return w;
  };
}
const shots = SHOTS.map((d, i) => ({ from: d.from, to: d.to, build: makeShot(d, i) }));
export default film({ words: [], caption: false, shots });
