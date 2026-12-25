
// Back to 2010 India Part 2 — LightEngine cutout, bright detailed set, distinct characters,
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
const SHOTS = [{"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "stunned", "expr": "surprised", "ppose": "hips", "pexpr": "angry", "holdPartner": "brief", "size": "close", "from": 0.0, "to": 2.886}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "point", "expr": "shout", "ppose": "stand", "pexpr": "surprised", "board": ["RECHARGE", "COUNTER"], "from": 2.886, "to": 7.217}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "shrug", "expr": "surprised", "ppose": "stand", "pexpr": "neutral", "from": 7.217, "to": 11.252}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "point", "expr": "happy", "ppose": "lean", "pexpr": "neutral", "board": ["RECHARGE", "Rs.10 SE"], "from": 11.252, "to": 14.928}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "push", "expr": "happy", "ppose": "stand", "pexpr": "happy", "board": ["RECHARGE", "YAHAN"], "from": 14.928, "to": 18.151}, {"scene": "street", "speaker": "Meera", "partner": "Arjun", "pose": "cheer", "expr": "happy", "ppose": "stunned", "pexpr": "surprised", "from": 18.151, "to": 21.124}, {"scene": "home", "speaker": "Maa", "partner": "Arjun", "pose": "point", "expr": "surprised", "ppose": "hold", "pexpr": "neutral", "holdPartner": "note", "from": 21.124, "to": 24.573}, {"scene": "home", "speaker": "Arjun", "partner": "Maa", "pose": "lean", "expr": "neutral", "ppose": "stand", "pexpr": "neutral", "size": "close", "from": 24.573, "to": 27.762}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "point", "expr": "angry", "ppose": "stunned", "pexpr": "surprised", "from": 27.762, "to": 31.595}, {"scene": "street", "speaker": "Arjun", "partner": "Kabir", "pose": "raise", "expr": "shout", "ppose": "stand", "pexpr": "happy", "board": ["RECHARGE", "Rs.10 SE"], "from": 31.595, "to": 34.518}, {"scene": "street", "speaker": "Kabir", "partner": "Arjun", "pose": "cheer", "expr": "happy", "ppose": "point", "pexpr": "happy", "from": 34.518, "to": 37.313}, {"scene": "street", "speaker": "Meera", "partner": "Arjun", "pose": "cheer", "expr": "happy", "ppose": "hold", "pexpr": "happy", "holdPartner": "note2", "from": 37.313, "to": 40.39}, {"scene": "dukaan", "speaker": "Papa", "partner": "Arjun", "pose": "stunned", "expr": "surprised", "ppose": "thumb", "pexpr": "happy", "from": 40.39, "to": 43.319}, {"scene": "dukaan", "speaker": "Arjun", "partner": "Papa", "pose": "thumb", "expr": "happy", "ppose": "stand", "pexpr": "happy", "from": 43.319, "to": 46.15}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "hips", "expr": "angry", "ppose": "stand", "pexpr": "neutral", "hold": "brief", "from": 46.15, "to": 48.875}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "lean", "expr": "neutral", "ppose": "hips", "pexpr": "angry", "holdPartner": "brief", "size": "close", "from": 48.875, "to": 52.155}, {"scene": "street", "speaker": "Kharidaar", "partner": "Arjun", "pose": "point", "expr": "angry", "ppose": "stunned", "pexpr": "surprised", "hold": "brief", "from": 52.155, "to": 55.733}, {"scene": "street", "speaker": "Arjun", "partner": "Kharidaar", "pose": "point", "expr": "happy", "ppose": "point", "pexpr": "neutral", "gaze": "camera", "size": "full", "from": 55.733, "to": 60.946}];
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
    const sp = mk(d.speaker, d.pose, d.expr, -0.58, cam ? 0.15 : 1);
    const pa = mk(d.partner, d.ppose, d.pexpr, 0.58, cam ? -0.15 : -1);
    if (!cam) { sp.lookAt(pa); pa.lookAt(sp); pa.nodding = true; }
    if (d.hold) sp.hold(HOLD[d.hold](), { hand: d.pose === 'hold' ? 'hold' : d.pose });
    if (d.holdPartner) pa.hold(HOLD[d.holdPartner](), { hand: d.ppose === 'hold' ? 'hold' : d.ppose });
    const size = d.size === 'full' ? 'medium' : (d.size || (i % 3 === 2 ? 'medium' : 'close'));
    const yaw = [-0.18, 0.14, -0.08, 0.2][i % 4];
    const A = frameShot([sp, pa], { size, yaw, x: 0.5, angle: 'eye' });
    const B = frameShot([sp, pa], { size: size === 'close' ? 'medium' : size, yaw: yaw + 0.16, x: 0.52, angle: 'eye' });
    w.cameraFn = keyedCamera([{ t: 0, ...A }, { t: 1.6, ...B }], { drift: [0.025, 0, -0.015], wobble: 0.1, seed: 7 + i });
    return w;
  };
}
const shots = SHOTS.map((d, i) => ({ from: d.from, to: d.to, build: makeShot(d, i) }));
export default film({ words: [], caption: false, shots });
