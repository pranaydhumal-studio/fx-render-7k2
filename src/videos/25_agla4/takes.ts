import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'duo', keys: [K(R.hook, 'gramin4', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.hook + 1.3, 'gramin4', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'button', why: 'duo', keys: [K(R.button, 'chacha', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.button + 1.3, 'chacha', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'conf', why: 'duo', keys: [K(R.conf, 'gramin4', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.conf + 1.3, 'gramin4', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'hero', why: 'duo', keys: [K(R.hero, 'gramin4', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.hero + 1.3, 'gramin4', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'voteremind', why: 'duo', keys: [K(R.voteremind, 'gramin4', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.voteremind + 1.3, 'gramin4', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'bus', why: 'duo', keys: [K(R.bus, 'gramin4', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.bus + 1.3, 'gramin4', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'docs', why: 'duo', keys: [K(R.docs, 'chacha', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.docs + 1.3, 'chacha', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'shock', why: 'duo', keys: [K(R.shock, 'gramin4', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.shock + 1.3, 'gramin4', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'cliff', why: 'duo', keys: [K(R.cliff, 'gramin4', 'FS', 14, 3, 40, {push: 1.03, track: 6}), K(R.cliff + 1.3, 'gramin4', 'FS', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
  {name: 'vote', why: 'duo', keys: [K(R.vote, 'gramin4', 'FS', -14, 3, 40, {push: 1.03, track: 6}), K(R.vote + 1.3, 'gramin4', 'FS', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.02, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.85, z: 0.015}, {t: 8.164000000000001, a: 0.85, z: 0.015}, {t: 14.295, a: 0.85, z: 0.015}, {t: 20.392, a: 0.85, z: 0.015}, {t: 26.423000000000002, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
