import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'bikgayi', why: 'DUKAAN BIK GAYI, KAL TAALA!', keys: [K(R.bikgayi, 'chacha', 'EWS', 12, 3, 40, {push: 1.03, track: 6}), K(R.bikgayi + 1.6, 'chacha', 'EWS', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'aaya2026', why: 'PAPA, MAIN 2026 SE AAYA!', keys: [K(R.aaya2026, 'arjun', 'EWS', -12, 3, 40, {push: 1.03, track: 6}), K(R.aaya2026 + 1.6, 'arjun', 'EWS', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'karza50', why: 'KARZA ₹50,000, 30 DIN BAAKI!', keys: [K(R.karza50, 'chacha', 'EWS', 12, 3, 40, {push: 1.03, track: 6}), K(R.karza50 + 1.6, 'chacha', 'EWS', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'jeb500', why: 'JEB MEIN SIRF ₹500!', keys: [K(R.jeb500, 'arjun', 'EWS', -12, 3, 40, {push: 1.03, track: 6}), K(R.jeb500 + 1.6, 'arjun', 'EWS', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'noteasli', why: 'BHAI, YE NOTE ASLI HAI!', keys: [K(R.noteasli, 'gramin4', 'EWS', 12, 3, 40, {push: 1.03, track: 6}), K(R.noteasli + 1.6, 'gramin4', 'EWS', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'recharge', why: '2010 MEIN RECHARGE LINE LAGEGI!', keys: [K(R.recharge, 'arjun', 'EWS', -12, 3, 40, {push: 1.03, track: 6}), K(R.recharge + 1.6, 'arjun', 'EWS', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'bachegi', why: '₹500 SE DUKAAN BACHEGI?', keys: [K(R.bachegi, 'chacha', 'EWS', 12, 3, 40, {push: 1.03, track: 6}), K(R.bachegi + 1.6, 'chacha', 'EWS', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'counter', why: 'KAL SUBAH PEHLA COUNTER!', keys: [K(R.counter, 'arjun', 'EWS', -12, 3, 40, {push: 1.03, track: 6}), K(R.counter + 1.6, 'arjun', 'EWS', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'sachhai', why: 'BETA, YE BAAT SACH HAI?', keys: [K(R.sachhai, 'patni', 'EWS', 12, 3, 40, {push: 1.03, track: 6}), K(R.sachhai + 1.6, 'patni', 'EWS', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'bachaunga', why: 'MAA, DUKAAN MAIN BACHAUNGA!', keys: [K(R.bachaunga, 'arjun', 'EWS', -12, 3, 40, {push: 1.03, track: 6}), K(R.bachaunga + 1.6, 'arjun', 'EWS', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'kharidaar', why: 'KHARIDAAR KAL PAISE LAYEGA!', keys: [K(R.kharidaar, 'chacha', 'EWS', 12, 3, 40, {push: 1.03, track: 6}), K(R.kharidaar + 1.6, 'chacha', 'EWS', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'rukna', why: 'USE 30 DIN RUKNA HOGA!', keys: [K(R.rukna, 'arjun', 'EWS', -12, 3, 40, {push: 1.03, track: 6}), K(R.rukna + 1.6, 'arjun', 'EWS', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'saath', why: 'MAIN SAATH HU, KYA KARNA?', keys: [K(R.saath, 'gramin4', 'EWS', 12, 3, 40, {push: 1.03, track: 6}), K(R.saath + 1.6, 'gramin4', 'EWS', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'pehlarupya', why: 'PEHLA DIN, PEHLA RUPYA!', keys: [K(R.pehlarupya, 'arjun', 'EWS', -12, 3, 40, {push: 1.03, track: 6}), K(R.pehlarupya + 1.6, 'arjun', 'EWS', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'badalgaya', why: 'ARJUN, TU BADAL GAYA!', keys: [K(R.badalgaya, 'chacha', 'EWS', 12, 3, 40, {push: 1.03, track: 6}), K(R.badalgaya + 1.6, 'chacha', 'EWS', -12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
  {name: 'vote', why: 'AGLA EPISODE TUMHARE VOTE SE BANEGA!', keys: [K(R.vote, 'arjun', 'EWS', -12, 3, 40, {push: 1.03, track: 6}), K(R.vote + 1.6, 'arjun', 'EWS', 12, 4, 40, {move: 'arc', lead: 0.12, dur: 0.8, push: 1.02, track: 6}) ]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.7, z: 0.012}, {t: 8.386000000000001, a: 0.7, z: 0.012}, {t: 16.240000000000002, a: 0.7, z: 0.012}, {t: 23.206, a: 0.7, z: 0.012}, {t: 30.134, a: 0.7, z: 0.012}, {t: 37.544999999999995, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
