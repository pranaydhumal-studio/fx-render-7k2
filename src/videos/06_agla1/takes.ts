import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'big face, duo partner in frame', keys: [K(R.hook, 'gramin4', 'MCU', 14, 3, 40, {push: 1.07, track: 6}), K(R.hook + 1.4, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'stack', why: 'big face, duo partner in frame', keys: [K(R.stack, 'gramin4', 'MCU', -14, 3, 40, {push: 1.07, track: 6}), K(R.stack + 1.4, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'rohan', why: 'big face, duo partner in frame', keys: [K(R.rohan, 'gramin4', 'MS', 14, 3, 40, {push: 1.07, track: 6}), K(R.rohan + 1.4, 'gramin4', 'MS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'paper', why: 'big face, duo partner in frame', keys: [K(R.paper, 'gramin4', 'MCU', -14, 3, 40, {push: 1.07, track: 6}), K(R.paper + 1.4, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'maa', why: 'big face, duo partner in frame', keys: [K(R.maa, 'gramin4', 'CU', 14, 3, 40, {push: 1.07, track: 6}), K(R.maa + 1.4, 'gramin4', 'CU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'band', why: 'big face, duo partner in frame', keys: [K(R.band, 'gramin4', 'CU', -14, 3, 40, {push: 1.07, track: 6}), K(R.band + 1.4, 'gramin4', 'CU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'chotu', why: 'big face, duo partner in frame', keys: [K(R.chotu, 'kid', 'MCU', 14, 3, 40, {push: 1.07, track: 6}), K(R.chotu + 1.4, 'kid', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'dhaba', why: 'big face, duo partner in frame', keys: [K(R.dhaba, 'chacha', 'MCU', -14, 3, 40, {push: 1.07, track: 6}), K(R.dhaba + 1.4, 'chacha', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'station', why: 'big face, duo partner in frame', keys: [K(R.station, 'gramin4', 'MS', 14, 3, 40, {push: 1.07, track: 6}), K(R.station + 1.4, 'gramin4', 'MS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'ajnabi', why: 'big face, duo partner in frame', keys: [K(R.ajnabi, 'gramin6', 'MCU', -14, 3, 40, {push: 1.07, track: 6}), K(R.ajnabi + 1.4, 'gramin6', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'teen', why: 'big face, duo partner in frame', keys: [K(R.teen, 'gramin4', 'CU', 14, 3, 40, {push: 1.07, track: 6}), K(R.teen + 1.4, 'gramin4', 'CU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
  {name: 'vote', why: 'big face, duo partner in frame', keys: [K(R.vote, 'gramin4', 'MCU', -14, 3, 40, {push: 1.07, track: 6}), K(R.vote + 1.4, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.04, track: 6})] },
];
export const KICKS: Kick[] = [{t: 0.1, a: 0.8, z: 0.014}, {t: R.paper, a: 0.7, z: 0.012}, {t: R.teen, a: 0.8, z: 0.014}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
