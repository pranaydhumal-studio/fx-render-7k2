// STAGE - Kiribati LightVerse: Seth ji babu (suit+glasses), Meera patni (saree+bun),
// Dada ji gramin2 (grey hair, kurta+jacket+glasses). NOT strawberry cast. Eye-lines partner; camera hook/CTA only.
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
  const crowd = ['shopper2', 'kid', 'grandma', 'rancher'] as const;
  crowd.forEach((who, i) => Pp.push({who, p: [-4.2 + i * 2.6, 0, 6.9], act: i % 2 ? 'wave' : 'idle', expr: 'happy', bg: true, seed: i + 11}));
  const seth = (act: any, expr: any, gaze: any, talk = false, p: V3 = R) =>
    Pp.push({who: 'youngman', seed: 21, p, ...seq(f, [[SS[sc], act, expr]]), gaze, talk});
  const meera = (act: any, expr: any, gaze: any, talk = false, p: V3 = P) =>
    Pp.push({who: 'youngwoman', seed: 14, p, ...seq(f, [[SS[sc], act, expr]]), gaze, talk});
  const dada = (act: any, expr: any, gaze: any, talk = false) =>
    Pp.push({who: 'babu', seed: 17, p: B, ...seq(f, [[SS[sc], act, expr]]), gaze, talk});
  switch (sc) {
    case 's01hook': {
      const k = Math.min(1, Math.max(0, (f - 20) / 32));
      const x = 2.7 + (R[0] - 2.7) * k;
      meera('present', 'happy', B, f < 55);
      Pp.push({who: 'youngman', seed: 21, p: [x, 0, 11.5], ...seq(f, [[0, 'walk', 'shock'], [57, 'point', 'shock']]), gaze: P, talk: f >= 57, dir: -1});
      dada('present', 'happy', P); break; }
    case 's02confused': meera('shrug', 'surprised', R, true); seth('cross', 'shock', P); dada('idle', 'happy', P); break;
    case 's03hookcam': seth('point', 'shock', 'cam', true); meera('think', 'surprised', R); dada('idle', 'neutral', R); break;
    case 's04react': meera('think', 'shock', R, true); seth('present', 'grin', P); break;
    case 's05globe': seth('point', 'surprised', P, true); meera('think', 'neutral', R); break;
    case 's06utc': meera('point', 'surprised', R, true); seth('present', 'grin', P); break;
    case 's07dada': dada('present', 'grin', P, true); meera('think', 'surprised', B); seth('idle', 'grin', B); break;
    case 's08kaise': meera('shrug', 'surprised', B, true); dada('think', 'neutral', P); seth('idle', 'neutral', P); break;
    case 's09reveal': seth('point', 'shock', P, true); meera('shrug', 'shock', R); dada('idle', 'happy', R); break;
    case 's10shock': meera('shrug', 'shock', R, true); seth('present', 'surprised', P); break;
    case 's11calendar': dada('present', 'grin', P, true); meera('cheer', 'happy', B); seth('cheer', 'grin', B); break;
    case 's12party': meera('cheer', 'shock', 'cam', true); seth('cheer', 'grin', P); dada('wave', 'happy', P); break;
    case 's13share': seth('present', 'happy', 'cam', true); meera('wave', 'happy', R); dada('wave', 'happy', 'cam'); break;
    case 's14question': meera('shrug', 'surprised', 'cam', true); seth('think', 'neutral', P); dada('idle', 'happy', P); break;
    case 's15cta': seth('wave', 'grin', 'cam', true); meera('cheer', 'happy', R); dada('wave', 'happy', 'cam'); break;
    case 's16loop': meera('present', 'happy', B); seth('wave', 'grin', 'cam', true); dada('present', 'happy', P); break;
  }
  autoGaze(Pp, []);
  return {people: Pp, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 15.5, nStoryCars: 0};
}
