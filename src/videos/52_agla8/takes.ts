import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'receipt', why: 'duo', keys: [K(R.receipt, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.receipt + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'print', why: 'duo', keys: [K(R.print, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.print + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'jeb', why: 'duo', keys: [K(R.jeb, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.jeb + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'voteremind', why: 'duo', keys: [K(R.voteremind, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.voteremind + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'photo', why: 'duo', keys: [K(R.photo, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.photo + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'band', why: 'duo', keys: [K(R.band, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.band + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'uniform', why: 'duo', keys: [K(R.uniform, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.uniform + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'khana', why: 'duo', keys: [K(R.khana, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.khana + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'dusra', why: 'duo', keys: [K(R.dusra, ['gramin4','chacha'], 'FS', 14, 3, 55, {push: 1.03, track: 6}), K(R.dusra + 1.3, ['gramin4','chacha'], 'FS', -14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'vote', why: 'duo', keys: [K(R.vote, ['gramin4','chacha'], 'FS', -14, 3, 55, {push: 1.03, track: 6}), K(R.vote + 1.3, ['gramin4','chacha'], 'FS', 14, 4, 55, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.85, z: 0.015}, {t: 7.359999999999999, a: 0.85, z: 0.015}, {t: 14.745000000000001, a: 0.85, z: 0.015}, {t: 22.129, a: 0.85, z: 0.015}, {t: 31.106, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
