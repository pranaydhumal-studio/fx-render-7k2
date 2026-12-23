// STAGE - Hairaan Hub 24 Dec santahouses: duo StickVerse, scene-true prop behind.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const P: PersonP[] = [], K: CarP[] = [], sc = shotAt(f).name;
  const crowd = ['woman', 'shopper', 'grandma', 'kid'] as const;
  crowd.forEach((who, i) => P.push({who, p: [-4.2 + i * 2.6, 0, 6.9], act: i % 2 ? 'wave' : 'idle', expr: 'happy', bg: true, seed: i + 5}));
  switch (sc) {
    case 'hook': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[0, 'point', 'shock'], [55, 'talk', 'shock']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[0, 'shrug', 'shock'], [65, 'idle', 'shock']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'proof': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[106, 'present', 'grin'], [161, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[106, 'think', 'worried'], [171, 'idle', 'worried']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'why': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[315, 'talk', 'grin'], [370, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[315, 'point', 'surprised'], [380, 'idle', 'surprised']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'payoff': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[412, 'cheer', 'grin'], [467, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[412, 'cheer', 'happy'], [477, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'share': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[510, 'present', 'grin'], [565, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[510, 'wave', 'happy'], [575, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'question': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[589, 'shrug', 'grin'], [644, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[589, 'think', 'surprised'], [654, 'idle', 'surprised']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'end': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[674, 'wave', 'grin'], [729, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[674, 'wave', 'happy'], [739, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 11.0, nStoryCars: 0};
}
