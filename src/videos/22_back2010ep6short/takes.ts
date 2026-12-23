import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'sethi50', why: '₹50,000! JAGAH KHALI KARO!', keys: [K(R.sethi50, 'babu', 'CU', 12, 3, 40, {push: 1.07, track: 6}), K(R.sethi50 + 1.6, 'babu', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'tees', why: 'NAHI! 30 SAAL KI DUKAAN HAI!', keys: [K(R.tees, 'chacha', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.tees + 1.6, 'chacha', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'haath', why: 'PAPA, GUPTA JI SE HAATH MILAO!', keys: [K(R.haath, 'arjun', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.haath + 1.6, 'arjun', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'dushman', why: 'GUPTA?! 30 SAAL KA DUSHMAN?!', keys: [K(R.dushman, 'chacha', 'CU', -12, 3, 40, {push: 1.07, track: 6}), K(R.dushman + 1.6, 'chacha', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'saath', why: 'DONO SAATH, TO SETHI HAREGA!', keys: [K(R.saath, 'arjun', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.saath + 1.6, 'arjun', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'kyon', why: 'ARJUN, MAIN KYON SAATH DOON?!', keys: [K(R.kyon, 'lalbihari', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.kyon + 1.6, 'lalbihari', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'counter', why: 'EK COUNTER, AADHI AADHI KAMAI!', keys: [K(R.counter, 'arjun', 'CU', 12, 3, 40, {push: 1.07, track: 6}), K(R.counter + 1.6, 'arjun', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'std', why: 'RECHARGE, RINGTONE FREE, STD FREE?', keys: [K(R.std, 'lalbihari', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.std + 1.6, 'lalbihari', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'chai', why: 'CHAI ₹5, BHEED AAYEGI!', keys: [K(R.chai, 'arjun', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.chai + 1.6, 'arjun', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'jeb450', why: 'BANNER ₹200 GAYE, JEB ₹450!', keys: [K(R.jeb450, 'chacha', 'CU', -12, 3, 40, {push: 1.07, track: 6}), K(R.jeb450 + 1.6, 'chacha', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'customer', why: 'DEKHO! CUSTOMER AA RAHE HAIN!', keys: [K(R.customer, 'lalbihari', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.customer + 1.6, 'lalbihari', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'kamai', why: 'SHAAM TAK ₹780 KAMAI!', keys: [K(R.kamai, 'arjun', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.kamai + 1.6, 'arjun', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'jeb840', why: 'GUPTA ₹390, JEB ₹840!', keys: [K(R.jeb840, 'chacha', 'CU', 12, 3, 40, {push: 1.07, track: 6}), K(R.jeb840 + 1.6, 'chacha', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'sethi75', why: 'AB ₹75,000, DONO KO ALAG!', keys: [K(R.sethi75, 'babu', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.sethi75 + 1.6, 'babu', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'sharma', why: 'SHARMA KAL ₹4,500 LEGA?!', keys: [K(R.sharma, 'chacha', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.sharma + 1.6, 'chacha', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'vote', why: 'AGLA EPISODE TUMHARE VOTE SE BANEGA!', keys: [K(R.vote, 'arjun', 'MS', -12, 3, 40, {push: 1.07, track: 6}), K(R.vote + 1.6, 'arjun', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.7, z: 0.012}, {t: 7.756, a: 0.7, z: 0.012}, {t: 15.574, a: 0.7, z: 0.012}, {t: 23.651, a: 0.7, z: 0.012}, {t: 31.505, a: 0.7, z: 0.012}, {t: 40.989, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
