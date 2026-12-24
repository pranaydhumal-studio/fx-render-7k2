import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {dukaan: [[0, 1.7, 10.0], [2.3, 1.6, 1.3]]};
export const TAKES: Take[] = [
  {name: 's1', why: 'demo', keys: [K(R.s1, ['arjun', 'chacha', 'prop:dukaan'], 'WS', 18, 6, 55, {push: 1.05, track: 6}), K(R.s1 + 1.4, ['arjun', 'chacha', 'prop:dukaan'], 'WS', -18, 6, 55, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6}) ]},
  {name: 's2', why: 'demo', keys: [K(R.s2, ['arjun', 'chacha', 'prop:dukaan'], 'WS', -18, 6, 55, {push: 1.05, track: 6}), K(R.s2 + 1.4, ['arjun', 'chacha', 'prop:dukaan'], 'WS', 18, 6, 55, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6}) ]},
  {name: 's3', why: 'demo', keys: [K(R.s3, ['arjun', 'chacha', 'prop:dukaan'], 'WS', 18, 6, 55, {push: 1.05, track: 6}), K(R.s3 + 1.4, ['arjun', 'chacha', 'prop:dukaan'], 'WS', -18, 6, 55, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6}) ]},
  {name: 's4', why: 'demo', keys: [K(R.s4, ['arjun', 'chacha', 'prop:dukaan'], 'WS', -18, 6, 55, {push: 1.05, track: 6}), K(R.s4 + 1.4, ['arjun', 'chacha', 'prop:dukaan'], 'WS', 18, 6, 55, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6}) ]},
  {name: 's5', why: 'demo', keys: [K(R.s5, ['arjun', 'chacha', 'prop:dukaan'], 'WS', 18, 6, 55, {push: 1.05, track: 6}), K(R.s5 + 1.4, ['arjun', 'chacha', 'prop:dukaan'], 'WS', -18, 6, 55, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6}) ]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
