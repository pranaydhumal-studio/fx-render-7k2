// STAGE - Hairaan Kaise Banta Hai Maggi test: duo in noodle factory.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const P: PersonP[] = [], K: CarP[] = [], sc = shotAt(f).name;
  switch (sc) {
    case 'hook': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[0, 'point', 'shock'], [55, 'talk', 'shock']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[0, 'shrug', 'shock'], [65, 'idle', 'shock']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'dough': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[177, 'present', 'surprised'], [232, 'talk', 'surprised']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[177, 'think', 'neutral'], [242, 'idle', 'neutral']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'rollers': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[255, 'talk', 'neutral'], [310, 'talk', 'neutral']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[255, 'point', 'neutral'], [320, 'idle', 'neutral']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'cutter': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[345, 'point', 'surprised'], [400, 'talk', 'surprised']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[345, 'shrug', 'surprised'], [410, 'idle', 'surprised']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'waves': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[446, 'present', 'happy'], [501, 'talk', 'happy']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[446, 'cheer', 'happy'], [511, 'idle', 'happy']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'steam': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[622, 'talk', 'neutral'], [677, 'talk', 'neutral']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[622, 'think', 'neutral'], [687, 'idle', 'neutral']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'cake': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[697, 'cheer', 'grin'], [752, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[697, 'cheer', 'happy'], [762, 'idle', 'happy']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'fryer': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[786, 'point', 'shock'], [841, 'talk', 'shock']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[786, 'shrug', 'shock'], [851, 'idle', 'shock']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'sachet': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[1065, 'present', 'happy'], [1120, 'talk', 'happy']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[1065, 'wave', 'happy'], [1130, 'idle', 'happy']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'pack': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[1154, 'cheer', 'grin'], [1209, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[1154, 'cheer', 'happy'], [1219, 'idle', 'happy']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'tip': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[1326, 'talk', 'happy'], [1381, 'talk', 'happy']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[1326, 'point', 'happy'], [1391, 'idle', 'happy']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
    case 'end': {
      P.push({who: 'youngman', seed: 7, p: [-0.95, 0, 11.5], ...seq(f, [[1499, 'wave', 'grin'], [1554, 'talk', 'grin']]), gaze: 'cam'});
      P.push({who: 'youngwoman', p: [0.45, 0, 11.4], ...seq(f, [[1499, 'wave', 'happy'], [1564, 'idle', 'happy']]), gaze: [-0.95, 1.3, 11.5]});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 11.0, nStoryCars: 0};
}
