
// Back to 2010 India Part 6 — LightEngine cutout, bright detailed set, distinct characters,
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
const SHOTS = [{"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "point", "expr": "happy", "ppose": "stunned", "pexpr": "surprised", "size": "close", "from": 0.0, "to": 3.102}, {"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "lean", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "size": "close", "from": 3.102, "to": 6.11}, {"scene": "dukaan", "speaker": "Papa", "partner": "Meera", "pose": "hips", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 6.11, "to": 9.252}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "shrug", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "from": 9.252, "to": 11.657}, {"scene": "home", "speaker": "Maa", "partner": "Arjun", "pose": "thumb", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 11.657, "to": 15.041}, {"scene": "dukaan", "speaker": "Papa", "partner": "Meera", "pose": "raise", "expr": "surprised", "ppose": "stunned", "pexpr": "surprised", "from": 15.041, "to": 18.616}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "stand", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "from": 18.616, "to": 21.267}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "point", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "size": "full", "from": 21.267, "to": 23.704}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "point", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "from": 23.704, "to": 25.82}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "lean", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "size": "close", "from": 25.82, "to": 28.932}, {"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "hips", "expr": "happy", "ppose": "stunned", "pexpr": "surprised", "from": 28.932, "to": 31.928}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Meera", "pose": "shrug", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "from": 31.928, "to": 34.659}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "thumb", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 34.659, "to": 37.908}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "raise", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "from": 37.908, "to": 40.692}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "size": "full", "from": 40.692, "to": 43.737}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "point", "expr": "shout", "ppose": "hold", "pexpr": "surprised", "holdPartner": "brief", "from": 43.737, "to": 45.882}, {"scene": "street", "speaker": "Kharidaar", "partner": "Papa", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 45.882, "to": 48.66}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 48.66, "to": 51.705}, {"scene": "street", "speaker": "Kharidaar", "partner": "Papa", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "size": "close", "from": 51.705, "to": 54.617}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 54.617, "to": 58.195}, {"scene": "street", "speaker": "Arjun", "partner": "Papa", "pose": "thumb", "expr": "shout", "ppose": "stunned", "pexpr": "surprised", "from": 58.195, "to": 61.167}, {"scene": "street", "speaker": "Arjun", "partner": "Kabir", "pose": "raise", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "gaze": "camera", "size": "close", "from": 61.167, "to": 66.025}];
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
