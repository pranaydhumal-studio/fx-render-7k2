import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'duo', keys: [K(R.hook, 'gramin4', 'CU', 14, 3, 40, {push: 1.09, track: 6}), K(R.hook + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'sharma', why: 'duo', keys: [K(R.sharma, 'chacha', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.sharma + 1.3, 'chacha', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'paisa', why: 'duo', keys: [K(R.paisa, 'gramin4', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.paisa + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'sach', why: 'duo', keys: [K(R.sach, 'gramin4', 'CU', -14, 3, 40, {push: 1.09, track: 6}), K(R.sach + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'shart', why: 'duo', keys: [K(R.shart, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.shart + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'dare', why: 'duo', keys: [K(R.dare, 'gramin4', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.dare + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'mehnat', why: 'duo', keys: [K(R.mehnat, 'gramin4', 'CU', 14, 3, 40, {push: 1.09, track: 6}), K(R.mehnat + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'khana', why: 'duo', keys: [K(R.khana, 'chacha', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.khana + 1.3, 'chacha', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'maa', why: 'duo', keys: [K(R.maa, 'gramin4', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.maa + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'kona', why: 'duo', keys: [K(R.kona, 'chacha', 'CU', -14, 3, 40, {push: 1.09, track: 6}), K(R.kona + 1.3, 'chacha', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'subah', why: 'duo', keys: [K(R.subah, 'gramin4', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.subah + 1.3, 'gramin4', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'vote', why: 'duo', keys: [K(R.vote, 'gramin4', 'MS', -14, 3, 40, {push: 1.09, track: 6}), K(R.vote + 1.3, 'gramin4', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.85, z: 0.015}, {t: 6.08, a: 0.85, z: 0.015}, {t: 12.687000000000001, a: 0.85, z: 0.015}, {t: 18.428, a: 0.85, z: 0.015}, {t: 24.891000000000002, a: 0.85, z: 0.015}, {t: 30.255, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
