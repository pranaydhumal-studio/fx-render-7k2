import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'papa closeup notebook shock', keys: [K(R.hook, 'chacha', 'MCU', 14, 3, 40, {push: 1.08, track: 6}), K(R.hook + 1.6, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'paisa', why: 'arjun numbers panic', keys: [K(R.paisa, 'arjun', 'MCU', -14, 3, 40, {push: 1.08, track: 6}), K(R.paisa + 2.0, 'arjun', 'CU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'sach', why: 'papa face-off', keys: [K(R.sach, 'chacha', 'CU', 14, 3, 40, {push: 1.1, track: 6})]},
  {name: 'future', why: 'arjun decision', keys: [K(R.future, 'arjun', 'MCU', -14, 3, 40, {push: 1.08, track: 6}), K(R.future + 1.4, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'vote', why: 'duo vote', keys: [K(R.vote, 'arjun', 'MS', 10, 3, 40, {push: 1.05, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.1, a: 0.9, z: 0.016}, {t: R.paisa, a: 0.8, z: 0.014}, {t: R.sach, a: 0.9, z: 0.016}, {t: R.vote, a: 0.8, z: 0.014}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
