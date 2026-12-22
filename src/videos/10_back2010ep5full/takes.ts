import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'ARJUN! YE 2026 WALI NOTEBOOK KYA HAI?!', keys: [K(R.hook, 'chacha', 'CU', 14, 3, 40, {push: 1.09, track: 6}), K(R.hook + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'future', why: 'PAPA! MAIN FUTURE SE AAYA HOON!', keys: [K(R.future, 'arjun', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.future + 1.3, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'dukaanq', why: 'FUTURE? DUKAAN KA KYA HOGA?!', keys: [K(R.dukaanq, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.dukaanq + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'bikgayi', why: '2026 MEIN DUKAAN BIK GAYI THI!', keys: [K(R.bikgayi, 'arjun', 'CU', -14, 3, 40, {push: 1.09, track: 6}), K(R.bikgayi + 1.3, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'tees', why: 'BIK GAYI?! MERI 30 SAAL KI DUKAAN?!', keys: [K(R.tees, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.tees + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'bachaunga', why: 'ISILIYE LAUTA HOON! DUKAAN BACHAUNGA!', keys: [K(R.bachaunga, 'arjun', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.bachaunga + 1.3, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'jeb330', why: 'KAISE?! JEB MEIN SIRF ₹330!', keys: [K(R.jeb330, 'chacha', 'CU', 14, 3, 40, {push: 1.09, track: 6}), K(R.jeb330 + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'ringtone', why: 'RECHARGE COUNTER! RINGTONE FREE DUNGA!', keys: [K(R.ringtone, 'arjun', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.ringtone + 1.3, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'gupta', why: 'GUPTA NE BOARD COPY KAR LIYA!', keys: [K(R.gupta, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.gupta + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'customer', why: 'PHIR BHI CUSTOMER HUMARE PAAS AAYENGE!', keys: [K(R.customer, 'arjun', 'CU', -14, 3, 40, {push: 1.09, track: 6}), K(R.customer + 1.3, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'sharma', why: 'SHARMA KO ₹500 DIYE, KARZA ₹17,500!', keys: [K(R.sharma, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.sharma + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'chhedin', why: 'JEB ₹650, ₹4,500 BAKI, 6 DIN!', keys: [K(R.chhedin, 'arjun', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.chhedin + 1.3, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'offer', why: 'KAL BADA AADMI ₹50,000 DEGA?!', keys: [K(R.offer, 'chacha', 'CU', 14, 3, 40, {push: 1.09, track: 6}), K(R.offer + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'jagah', why: 'DUKAAN KI JAGAH KE LIYE, PAPA!', keys: [K(R.jagah, 'arjun', 'MCU', -14, 3, 40, {push: 1.09, track: 6}), K(R.jagah + 1.3, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'kyakarein', why: 'ARJUN! AB HUM KYA KAREIN?!', keys: [K(R.kyakarein, 'chacha', 'MCU', 14, 3, 40, {push: 1.09, track: 6}), K(R.kyakarein + 1.3, 'chacha', 'MCU', -14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
  {name: 'vote', why: 'AGLA EPISODE TUMHARE VOTE SE BANEGA!', keys: [K(R.vote, 'arjun', 'MS', -14, 3, 40, {push: 1.09, track: 6}), K(R.vote + 1.3, 'arjun', 'MCU', 14, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, push: 1.05, track: 6})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.85, z: 0.015}, {t: 5.952999999999999, a: 0.85, z: 0.015}, {t: 11.671000000000001, a: 0.85, z: 0.015}, {t: 17.426000000000002, a: 0.85, z: 0.015}, {t: 23.884, a: 0.85, z: 0.015}, {t: 28.935000000000002, a: 0.85, z: 0.015}, {t: 36.837999999999994, a: 0.85, z: 0.015}, {t: 42.148999999999994, a: 0.85, z: 0.015}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
