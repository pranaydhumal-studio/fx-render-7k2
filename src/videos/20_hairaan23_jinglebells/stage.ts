// STAGE - Hairaan Hub 23 Dec jinglebells: duo StickVerse, scene-true prop behind.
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
      P.push({who: 'youngman', p: [-0.55, 0, 11.5], ...seq(f, [[0, 'point', 'shock'], [55, 'talk', 'shock']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[0, 'shrug', 'shock'], [65, 'idle', 'shock']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'proof': {
      P.push({who: 'youngman', p: [-0.55, 0, 11.5], ...seq(f, [[89, 'present', 'grin'], [144, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[89, 'think', 'worried'], [154, 'idle', 'worried']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'why': {
      P.push({who: 'youngman', p: [-0.55, 0, 11.5], ...seq(f, [[288, 'talk', 'grin'], [343, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[288, 'point', 'surprised'], [353, 'idle', 'surprised']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'payoff': {
      P.push({who: 'youngman', p: [-0.55, 0, 11.5], ...seq(f, [[383, 'cheer', 'grin'], [438, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[383, 'cheer', 'happy'], [448, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'share': {
      P.push({who: 'youngman', p: [-0.55, 0, 11.5], ...seq(f, [[460, 'present', 'grin'], [515, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[460, 'wave', 'happy'], [525, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'question': {
      P.push({who: 'youngman', p: [-0.55, 0, 11.5], ...seq(f, [[566, 'shrug', 'grin'], [621, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[566, 'think', 'surprised'], [631, 'idle', 'surprised']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'end': {
      P.push({who: 'youngman', p: [-0.55, 0, 11.5], ...seq(f, [[647, 'wave', 'grin'], [702, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.85, 0, 11.4], ...seq(f, [[647, 'wave', 'happy'], [712, 'idle', 'happy']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 11.0, nStoryCars: 0};
}
