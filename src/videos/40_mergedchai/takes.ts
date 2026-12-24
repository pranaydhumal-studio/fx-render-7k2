import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {dukaan: [[0, 1.7, 10.0], [2.3, 1.6, 1.3]]};
// Merged format: frame-1 shocked CU hook, then FS full-shot (dukaan demo v3
// framing) characters ~50-60% frame height, close set, beat/arc every 2-3s.
const fs = (t: number, az: number) => K(t, ['arjun', 'chacha'], 'FS', az, 6, 55, {push: 1.05, track: 6});
const arc = (t: number, az: number) => K(t, ['arjun', 'chacha'], 'FS', az, 6, 55, {move: 'arc', lead: 0.12, dur: 0.9, push: 1.03, track: 6});
export const TAKES: Take[] = [
  {name: 's1', why: 'shocked CU hook then reveal FS set', keys: [
    K(R.s1, ['arjun', 'chacha'], 'FS', 10, 6, 55, {push: 1.08, track: 6, settle: [0.1, 0.35]}),
    arc(R.s1 + 1.15, 14)]},
  {name: 's2', why: '5000 saal beat', keys: [fs(R.s2, -14), arc(R.s2 + 1.4, 14)]},
  {name: 's3', why: 'pattiyan khushboo', keys: [fs(R.s3, 14), arc(R.s3 + 1.4, -14)]},
  {name: 's4', why: 'samrat taazgi', keys: [fs(R.s4, -14), arc(R.s4 + 1.2, 14)]},
  {name: 's5', why: 'dawa mehman-nawazi', keys: [fs(R.s5, 14), arc(R.s5 + 1.4, -14)]},
  {name: 's6', why: 'har nukkad', keys: [fs(R.s6, -14), arc(R.s6 + 1.3, 14)]},
  {name: 's7', why: 'twist + CTA loop to hook', keys: [fs(R.s7, 10), arc(R.s7 + 1.6, -8)]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
