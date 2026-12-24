import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'taala', why: '₹4,500 AAJ, WARNA TAALA!', keys: [K(R.taala, 'gramin2', 'CU', 12, 3, 40, {push: 1.07, track: 6}), K(R.taala + 1.6, 'gramin2', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'jeb840', why: 'JEB MEIN SIRF ₹840!', keys: [K(R.jeb840, 'chacha', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.jeb840 + 1.6, 'chacha', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'counter', why: 'PAPA, COUNTER AAJ BHI CHALEGA!', keys: [K(R.counter, 'arjun', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.counter + 1.6, 'arjun', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'cake', why: 'CHRISTMAS CAKE, BHEED AAYEGI!', keys: [K(R.cake, 'lalbihari', 'CU', -12, 3, 40, {push: 1.07, track: 6}), K(R.cake + 1.6, 'lalbihari', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'kamai', why: 'SHAAM TAK ₹940 KAMAI!', keys: [K(R.kamai, 'arjun', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.kamai + 1.6, 'arjun', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'jeb1310', why: 'GUPTA ₹470, JEB ₹1,310!', keys: [K(R.jeb1310, 'chacha', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.jeb1310 + 1.6, 'chacha', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'sethi75', why: '₹75,000, JAWAB ABHI DO!', keys: [K(R.sethi75, 'babu', 'CU', 12, 3, 40, {push: 1.07, track: 6}), K(R.sethi75 + 1.6, 'babu', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'eklaakh', why: 'NAHI! ₹1,00,000 CHAHIYE!', keys: [K(R.eklaakh, 'arjun', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.eklaakh + 1.6, 'arjun', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'shock', why: 'ARJUN, YE KYA BOL DIYA?!', keys: [K(R.shock, 'chacha', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.shock + 1.6, 'chacha', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'teesdin', why: '₹1 LAKH? 30 DIN MEIN?', keys: [K(R.teesdin, 'babu', 'CU', -12, 3, 40, {push: 1.07, track: 6}), K(R.teesdin + 1.6, 'babu', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'shart', why: '30 DIN, DUKAAN MERI SHART!', keys: [K(R.shart, 'arjun', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.shart + 1.6, 'arjun', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'token', why: 'TOKEN ₹5,000, KAAGAZ KAL!', keys: [K(R.token, 'babu', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.token + 1.6, 'babu', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'sharmapaid', why: 'SHARMA KO ₹4,500 DE DIYA!', keys: [K(R.sharmapaid, 'chacha', 'CU', 12, 3, 40, {push: 1.07, track: 6}), K(R.sharmapaid + 1.6, 'chacha', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'jeb1810', why: 'JEB ₹1,810, KARZA ₹13,000!', keys: [K(R.jeb1810, 'arjun', 'MCU', -12, 3, 40, {push: 1.07, track: 6}), K(R.jeb1810 + 1.6, 'arjun', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'doguna', why: 'DASTAKHAT NAHI, DOGUNA WAPAS!', keys: [K(R.doguna, 'babu', 'MCU', 12, 3, 40, {push: 1.07, track: 6}), K(R.doguna + 1.6, 'babu', 'MCU', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
  {name: 'vote', why: 'AGLA EPISODE TUMHARE VOTE SE BANEGA!', keys: [K(R.vote, 'arjun', 'MS', -12, 3, 40, {push: 1.07, track: 6}), K(R.vote + 1.6, 'arjun', 'MCU', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.04, track: 6}) ]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.7, z: 0.012}, {t: 7.571, a: 0.7, z: 0.012}, {t: 16.315, a: 0.7, z: 0.012}, {t: 23.391000000000002, a: 0.7, z: 0.012}, {t: 30.801000000000002, a: 0.7, z: 0.012}, {t: 39.025999999999996, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
