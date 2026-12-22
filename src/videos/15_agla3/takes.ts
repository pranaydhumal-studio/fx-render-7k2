import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'duo', keys: [K(R.hook, 'gramin4', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.hook + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'shart', why: 'duo', keys: [K(R.shart, 'chacha', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.shart + 1.3, 'chacha', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'wash', why: 'duo', keys: [K(R.wash, 'gramin4', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.wash + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'shirt', why: 'duo', keys: [K(R.shirt, 'gramin4', 'MS', -14, 3, 40, {push: 1.09, track: 6}), K(R.shirt + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'hasi', why: 'duo', keys: [K(R.hasi, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.hasi + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'dil', why: 'duo', keys: [K(R.dil, 'gramin4', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.dil + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'chai', why: 'duo', keys: [K(R.chai, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.chai + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'bus', why: 'duo', keys: [K(R.bus, 'gramin4', 'MS', -14, 3, 40, {push: 1.09, track: 6}), K(R.bus + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'cliff', why: 'duo', keys: [K(R.cliff, 'gramin4', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.cliff + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'vote', why: 'duo', keys: [K(R.vote, 'gramin4', 'MS', -14, 3, 40, {push: 1.09, track: 6}), K(R.vote + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.85, z: 0.015}, {t: 8.38, a: 0.85, z: 0.015}, {t: 15.768, a: 0.85, z: 0.015}, {t: 22.622, a: 0.85, z: 0.015}, {t: 28.754, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
