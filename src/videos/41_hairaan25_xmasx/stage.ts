// STAGE - Hairaan Hub 25 Dec xmasx: duo StickVerse, scene-true prop behind.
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
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[83, 'present', 'surprised'], [138, 'talk', 'surprised']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[83, 'think', 'neutral'], [148, 'idle', 'neutral']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'why': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[221, 'talk', 'neutral'], [276, 'talk', 'neutral']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[221, 'point', 'neutral'], [286, 'idle', 'neutral']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'payoff': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[327, 'cheer', 'grin'], [382, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[327, 'cheer', 'happy'], [392, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'share': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[413, 'present', 'happy'], [468, 'talk', 'happy']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[413, 'wave', 'happy'], [478, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'question': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[496, 'shrug', 'neutral'], [551, 'talk', 'neutral']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[496, 'think', 'surprised'], [561, 'idle', 'surprised']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'end': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[577, 'wave', 'grin'], [632, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[577, 'wave', 'happy'], [642, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 11.0, nStoryCars: 0};
}
