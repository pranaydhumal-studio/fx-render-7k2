import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 's1', why: 'demo', keys: [K(R.s1, ['arjun','chacha'], 'WS', 10, 3, 40, {push: 1.05, track: 6, sy: 0.18}), K(R.s1 + 1.4, ['arjun','chacha'], 'WS', -10, 4, 40, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6, sy: 0.18}) ]},
  {name: 's2', why: 'demo', keys: [K(R.s2, ['arjun','chacha'], 'WS', -10, 3, 40, {push: 1.05, track: 6, sy: 0.18}), K(R.s2 + 1.4, ['arjun','chacha'], 'WS', 10, 4, 40, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6, sy: 0.18}) ]},
  {name: 's3', why: 'demo', keys: [K(R.s3, ['arjun','chacha'], 'WS', 10, 3, 40, {push: 1.05, track: 6, sy: 0.18}), K(R.s3 + 1.4, ['arjun','chacha'], 'WS', -10, 4, 40, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6, sy: 0.18}) ]},
  {name: 's4', why: 'demo', keys: [K(R.s4, ['arjun','chacha'], 'WS', -10, 3, 40, {push: 1.05, track: 6, sy: 0.18}), K(R.s4 + 1.4, ['arjun','chacha'], 'WS', 10, 4, 40, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6, sy: 0.18}) ]},
  {name: 's5', why: 'demo', keys: [K(R.s5, ['arjun','chacha'], 'WS', 10, 3, 40, {push: 1.05, track: 6, sy: 0.18}), K(R.s5 + 1.4, ['arjun','chacha'], 'WS', -10, 4, 40, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6, sy: 0.18}) ]},
  {name: 's6', why: 'nukkad chai reveal', keys: [K(R.s6, ['arjun','chacha'], 'WS', -10, 3, 40, {push: 1.05, track: 6, sy: 0.18}), K(R.s6 + 1.4, ['arjun','chacha'], 'WS', 10, 4, 40, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6, sy: 0.18}) ]},
  {name: 's7', why: 'payoff loop to hook', keys: [K(R.s7, ['arjun','chacha'], 'WS', 10, 3, 40, {push: 1.06, track: 6, sy: 0.18}), K(R.s7 + 1.6, ['arjun','chacha'], 'WS', -10, 4, 40, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6, sy: 0.18}) ]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
