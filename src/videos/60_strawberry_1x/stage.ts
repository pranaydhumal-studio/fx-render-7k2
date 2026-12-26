// STAGE - strawberry v2 dialogue (PROMPT.md): Rohit youngman ball+boater, Priya youngwoman round-egg,
// Bhaiya man squarish+mustache behind stall. Eye-lines to partner; camera hook/CTA only.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_START as SS} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const R: V3 = [-0.55, 0, 11.5], P: V3 = [0.85, 0, 11.4], B: V3 = [2.05, 0, 9.7];
export function stage(f: number): Stage {
  const Pp: PersonP[] = [], sc = shotAt(f).name;
  const crowd = ['woman', 'shopper', 'grandma', 'kid'] as const;
  crowd.forEach((who, i) => Pp.push({who, p: [-4.2 + i * 2.6, 0, 6.9], act: i % 2 ? 'wave' : 'idle', expr: 'happy', bg: true, seed: i + 5}));
  const rohit = (act: any, expr: any, gaze: any, talk = false, p: V3 = R) =>
    Pp.push({who: 'youngman', seed: 7, p, ...seq(f, [[SS[sc], act, expr]]), gaze, talk});
  const priya = (act: any, expr: any, gaze: any, talk = false, p: V3 = P) =>
    Pp.push({who: 'youngwoman', seed: 3, p, ...seq(f, [[SS[sc], act, expr]]), gaze, talk});
  const bhaiya = (act: any, expr: any, gaze: any, talk = false) =>
    Pp.push({who: 'man', seed: 9, p: B, ...seq(f, [[SS[sc], act, expr]]), gaze, talk});
  switch (sc) {
    case 's01hook': { // Priya buys, Rohit WALK-IN entry from right, stops her
      const k = Math.min(1, Math.max(0, (f - 20) / 32));
      const x = 2.7 + (R[0] - 2.7) * k;
      priya('present', 'happy', B, f < 50);
      Pp.push({who: 'youngman', seed: 7, p: [x, 0, 11.5], ...seq(f, [[0, 'walk', 'shock'], [52, 'point', 'shock']]), gaze: P, talk: f >= 52, dir: -1});
      bhaiya('present', 'happy', P); break; }
    case 's02market': priya('shrug', 'surprised', R, true); rohit('cross', 'shock', P); bhaiya('idle', 'happy', P); break;
    case 's03hookcam': rohit('point', 'shock', 'cam', true); priya('think', 'surprised', R); bhaiya('idle', 'neutral', R); break;
    case 's04react': priya('think', 'shock', R, true); rohit('present', 'grin', P); break;
    case 's05lab': rohit('point', 'surprised', P, true); priya('think', 'neutral', R); break;
    case 's06banana': priya('point', 'surprised', R, true); rohit('present', 'grin', P); break;
    case 's07pass': rohit('cheer', 'grin', P, true); priya('cheer', 'happy', R); break;
    case 's08counter': priya('present', 'surprised', R, true); rohit('think', 'neutral', P); break;
    case 's09fail': rohit('point', 'shock', P, true); priya('shrug', 'shock', R); break;
    case 's10shock': priya('shrug', 'shock', R, true); rohit('present', 'surprised', P); break;
    case 's11giant': rohit('point', 'surprised', P, true); priya('think', 'shock', R); break;
    case 's12tarazu': bhaiya('present', 'grin', P, true); priya('shrug', 'happy', B); rohit('idle', 'grin', B); break;
    case 's13hasi': priya('cheer', 'happy', 'cam', true); rohit('cheer', 'grin', P); bhaiya('wave', 'happy', P); break;
    case 's14share': rohit('present', 'happy', 'cam', true); priya('wave', 'happy', R); break;
    case 's15question': priya('shrug', 'surprised', 'cam', true); rohit('think', 'neutral', P); break;
    case 's16cta': rohit('wave', 'grin', 'cam', true); priya('cheer', 'happy', R); bhaiya('wave', 'happy', 'cam'); break;
    case 's17loop': priya('present', 'happy', B); rohit('wave', 'grin', 'cam', true); bhaiya('present', 'happy', P); break;
  }
  autoGaze(Pp, []);
  return {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 11.0, nStoryCars: 0};
}
