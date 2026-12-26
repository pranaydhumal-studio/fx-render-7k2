
// Back to 2010 India Part 3 — LightEngine cutout, bright detailed set, distinct characters,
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
const SHOTS = [{"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "point", "expr": "angry", "ppose": "stunned", "pexpr": "surprised", "hold": "brief", "size": "close", "from": 0.0, "to": 3.594}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "lean", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "size": "close", "from": 3.594, "to": 8.369}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "hips", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "board": ["KARZA", "Rs.50,000"], "from": 8.369, "to": 13.229}, {"scene": "street", "speaker": "Meera", "partner": "Arjun", "pose": "hold", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "hold": "note", "from": 13.229, "to": 16.445}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hold", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 16.445, "to": 20.246}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "raise", "expr": "shout", "ppose": "hold", "pexpr": "surprised", "holdPartner": "brief", "from": 20.246, "to": 23.746}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "stand", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "board": ["ADVANCE", "Rs.10,000"], "from": 23.746, "to": 26.983}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "point", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "board": ["Rs.58,000", "30 DIN"], "size": "full", "from": 26.983, "to": 30.828}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "point", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "board": ["SIGN", "PAPA"], "from": 30.828, "to": 34.806}, {"scene": "street", "speaker": "Arjun", "partner": "Kabir", "pose": "lean", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "size": "close", "from": 34.806, "to": 38.345}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "hips", "expr": "shout", "ppose": "stunned", "pexpr": "surprised", "board": ["Rs.58,000", "30 DIN"], "from": 38.345, "to": 41.368}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "shrug", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 41.368, "to": 45.165}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "thumb", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "from": 45.165, "to": 48.445}, {"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "hold", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "hold": "note", "from": 48.445, "to": 51.522}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Meera", "pose": "hold", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "hold": "note", "size": "full", "from": 51.522, "to": 54.107}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "point", "expr": "angry", "ppose": "stunned", "pexpr": "surprised", "board": ["KAGAZ", "SIGN"], "from": 54.107, "to": 57.907}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Kharidaar", "pose": "point", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "from": 57.907, "to": 61.257}, {"scene": "dukaan", "speaker": "Meera", "partner": "Arjun", "pose": "lean", "expr": "happy", "ppose": "stand", "pexpr": "neutral", "from": 61.257, "to": 64.48}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Meera", "pose": "hips", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "board": ["GHAR", "KAMRA?!"], "size": "close", "from": 64.48, "to": 67.388}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Kharidaar", "pose": "shrug", "expr": "shout", "ppose": "hold", "pexpr": "neutral", "holdPartner": "brief", "from": 67.388, "to": 70.361}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "thumb", "expr": "surprised", "ppose": "stunned", "pexpr": "surprised", "from": 70.361, "to": 73.8}, {"scene": "street", "speaker": "Arjun", "partner": "Kabir", "pose": "raise", "expr": "shout", "ppose": "stand", "pexpr": "neutral", "gaze": "camera", "size": "close", "from": 73.8, "to": 78.547}];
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
