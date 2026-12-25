import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'stack', why: 'duo', keys: [K(R.stack, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.stack + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'sach', why: 'duo', keys: [K(R.sach, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.sach + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'andar', why: 'duo', keys: [K(R.andar, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.andar + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'voteremind', why: 'duo', keys: [K(R.voteremind, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.voteremind + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'kagaz', why: 'duo', keys: [K(R.kagaz, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.kagaz + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'letter', why: 'duo', keys: [K(R.letter, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.letter + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'sifarish', why: 'duo', keys: [K(R.sifarish, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.sifarish + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'naukri', why: 'duo', keys: [K(R.naukri, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.naukri + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'cliff', why: 'duo', keys: [K(R.cliff, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.cliff + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'vote', why: 'duo', keys: [K(R.vote, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.vote + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.85, z: 0.015}, {t: 10.138, a: 0.85, z: 0.015}, {t: 16.004, a: 0.85, z: 0.015}, {t: 23.389, a: 0.85, z: 0.015}, {t: 30.143, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
