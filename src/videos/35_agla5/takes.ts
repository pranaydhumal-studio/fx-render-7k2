import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'run', why: 'duo', keys: [K(R.run, 'gramin4', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.run + 1.3, 'gramin4', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'chance', why: 'duo', keys: [K(R.chance, 'chacha', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.chance + 1.3, 'chacha', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'auto', why: 'duo', keys: [K(R.auto, 'gramin4', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.auto + 1.3, 'gramin4', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'voteremind', why: 'duo', keys: [K(R.voteremind, 'gramin4', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.voteremind + 1.3, 'gramin4', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'run2', why: 'duo', keys: [K(R.run2, 'gramin4', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.run2 + 1.3, 'gramin4', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'dhaba', why: 'duo', keys: [K(R.dhaba, 'gramin4', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.dhaba + 1.3, 'gramin4', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'chotufile', why: 'duo', keys: [K(R.chotufile, 'chacha', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.chotufile + 1.3, 'chacha', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'shock', why: 'duo', keys: [K(R.shock, 'gramin4', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.shock + 1.3, 'gramin4', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'cliff', why: 'duo', keys: [K(R.cliff, 'gramin4', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.cliff + 1.3, 'gramin4', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'vote', why: 'duo', keys: [K(R.vote, 'gramin4', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.vote + 1.3, 'gramin4', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.85, z: 0.015}, {t: 6.9079999999999995, a: 0.85, z: 0.015}, {t: 13.270000000000001, a: 0.85, z: 0.015}, {t: 20.062, a: 0.85, z: 0.015}, {t: 27.217000000000002, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
