import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'motion sample', keys: [K(R.hook, 'gramin4', 'CU', 14, 3, 40, {push: 1.09, track: 6}), K(R.hook + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'wash', why: 'motion sample', keys: [K(R.wash, 'gramin4', 'MS', -14, 3, 40, {push: 1.09, track: 6}), K(R.wash + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'sharma', why: 'motion sample', keys: [K(R.sharma, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.sharma + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'shrug', why: 'motion sample', keys: [K(R.shrug, 'gramin4', 'MS', -14, 3, 40, {push: 1.09, track: 6}), K(R.shrug + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'shock', why: 'motion sample', keys: [K(R.shock, 'gramin4', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.shock + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
];
export const KICKS: Kick[] = [{t: 12.190000000000001, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
