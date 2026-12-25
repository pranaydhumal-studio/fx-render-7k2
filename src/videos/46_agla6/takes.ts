import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'dare', why: 'duo', keys: [K(R.dare, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.dare + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'run', why: 'duo', keys: [K(R.run, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.run + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'voteremind', why: 'duo', keys: [K(R.voteremind, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.voteremind + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'phone', why: 'duo', keys: [K(R.phone, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.phone + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'chance', why: 'duo', keys: [K(R.chance, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.chance + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'gate', why: 'duo', keys: [K(R.gate, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.gate + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'guard', why: 'duo', keys: [K(R.guard, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.guard + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'plea', why: 'duo', keys: [K(R.plea, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.plea + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'cliff', why: 'duo', keys: [K(R.cliff, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.cliff + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'vote', why: 'duo', keys: [K(R.vote, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.vote + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.85, z: 0.015}, {t: 7.842, a: 0.85, z: 0.015}, {t: 14.189, a: 0.85, z: 0.015}, {t: 20.981, a: 0.85, z: 0.015}, {t: 28.069, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
