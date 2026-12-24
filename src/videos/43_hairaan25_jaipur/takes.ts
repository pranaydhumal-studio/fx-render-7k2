import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'duo reaction, prop behind', keys: [K(R.hook, 'youngman', 'CU', 10, 3, 40, {push: 1.18, track: 6}), K(R.hook + 1.6, 'youngman', 'MCU', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'proof', why: 'duo reaction, prop behind', keys: [K(R.proof, ['youngman','youngwoman'], 'FS', 10, 3, 40, {push: 1.05, track: 6}), K(R.proof + 1.6, ['youngman','youngwoman'], 'FS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'why', why: 'duo reaction, prop behind', keys: [K(R.why, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6}), K(R.why + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'payoff', why: 'duo reaction, prop behind', keys: [K(R.payoff, ['youngman','youngwoman'], 'FS', 10, 3, 40, {push: 1.05, track: 6}), K(R.payoff + 1.6, ['youngman','youngwoman'], 'FS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'share', why: 'duo reaction, prop behind', keys: [K(R.share, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6}), K(R.share + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'question', why: 'duo reaction, prop behind', keys: [K(R.question, 'youngwoman', 'MS', 10, 3, 40, {push: 1.05, track: 6}), K(R.question + 1.6, 'youngwoman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'end', why: 'duo reaction, prop behind', keys: [K(R.end, ['youngman','youngwoman'], 'FS', 10, 3, 40, {push: 1.05, track: 6}), K(R.end + 1.6, ['youngman','youngwoman'], 'FS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
];
export const KICKS: Kick[] = [{t: R.payoff, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
