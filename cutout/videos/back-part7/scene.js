
// Back to 2010 India Part 7 — LightEngine cutout, bright detailed set, distinct characters,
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
const SHOTS = [{"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "point", "expr": "shout", "ppose": "hold", "pexpr": "surprised", "holdPartner": "brief", "size": "close", "from": 0.0, "to": 2.738}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "size": "close", "from": 2.738, "to": 6.316}, {"scene": "dukaan", "speaker": "Papa", "partner": "Kharidaar", "pose": "hips", "expr": "surprised", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "from": 6.316, "to": 9.007}, {"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "shrug", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "from": 9.007, "to": 11.302}, {"scene": "street", "speaker": "Arjun", "partner": "Meera", "pose": "thumb", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "from": 11.302, "to": 14.04}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "raise", "expr": "happy", "ppose": "stunned", "pexpr": "surprised", "from": 14.04, "to": 16.727}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "stand", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "from": 16.727, "to": 19.164}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "point", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "size": "full", "from": 19.164, "to": 21.939}, {"scene": "street", "speaker": "Arjun", "partner": "Papa", "pose": "point", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "from": 21.939, "to": 24.937}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "lean", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "size": "close", "from": 24.937, "to": 27.303}, {"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "hips", "expr": "happy", "ppose": "stunned", "pexpr": "surprised", "from": 27.303, "to": 30.124}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Meera", "pose": "shrug", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "from": 30.124, "to": 32.936}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "thumb", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "from": 32.936, "to": 35.48}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "raise", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 35.48, "to": 38.087}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "stand", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "size": "full", "from": 38.087, "to": 40.595}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "point", "expr": "happy", "ppose": "stunned", "pexpr": "surprised", "from": 40.595, "to": 42.783}, {"scene": "home", "speaker": "Maa", "partner": "Kabir", "pose": "point", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 42.783, "to": 46.332}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "lean", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 46.332, "to": 49.303}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "size": "close", "from": 49.303, "to": 52.881}, {"scene": "street", "speaker": "Kharidaar", "partner": "Papa", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 52.881, "to": 55.704}, {"scene": "home", "speaker": "Maa", "partner": "Arjun", "pose": "thumb", "expr": "surprised", "ppose": "stunned", "pexpr": "surprised", "from": 55.704, "to": 58.758}, {"scene": "street", "speaker": "Arjun", "partner": "Papa", "pose": "raise", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "size": "full", "from": 58.758, "to": 61.655}, {"scene": "street", "speaker": "Arjun", "partner": "Kabir", "pose": "stand", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "gaze": "camera", "size": "close", "from": 61.655, "to": 66.513}];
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
