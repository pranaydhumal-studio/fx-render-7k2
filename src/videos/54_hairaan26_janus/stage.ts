// STAGE - Hairaan Hub 26 Dec janus: duo StickVerse, scene-true prop behind.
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
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[97, 'present', 'surprised'], [152, 'talk', 'surprised']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[97, 'think', 'neutral'], [162, 'idle', 'neutral']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'why': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[251, 'talk', 'neutral'], [306, 'talk', 'neutral']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[251, 'point', 'neutral'], [316, 'idle', 'neutral']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'payoff': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[317, 'cheer', 'grin'], [372, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[317, 'cheer', 'happy'], [382, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'share': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[391, 'present', 'happy'], [446, 'talk', 'happy']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[391, 'wave', 'happy'], [456, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'question': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[462, 'shrug', 'neutral'], [517, 'talk', 'neutral']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[462, 'think', 'surprised'], [527, 'idle', 'surprised']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'end': {
      P.push({who: 'youngman', seed: 7, p: [-0.55, 0, 11.5], ...seq(f, [[567, 'wave', 'grin'], [622, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[567, 'wave', 'happy'], [632, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 11.0, nStoryCars: 0};
}
