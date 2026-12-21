// STAGE - Agla Ep1 StickVerse: Rohan (gramin4) + Chotu (kid) + Sharma ji (chacha) + ajnabi (gramin6).
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
const R: V3 = [-0.38, 0, 11.5];
export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = shotAt(f).name;
  const crowd = ['gramin1', 'gramin3', 'gramin5', 'gramin2'] as const;
  crowd.forEach((who, i) => {
    const x = (((f * (0.03 + i * 0.006) + i * 7) % 26) - 13) * (i % 2 ? -1 : 1);
    P.push({who, p: [x, 0, 7.6 + (i % 2) * 0.9], act: 'walk', expr: 'neutral', bg: true, seed: i + 11, dir: i % 2 ? -1 : 1, view: 'side'});
  });
  const rohan = (list: any, extra: Partial<PersonP> = {}, p: V3 = R) =>
    P.push({who: 'gramin4', p, ...seq(f, list), ...extra});
  const chotu = (list: any, p: V3 = [0.48, 0, 11.45]) =>
    P.push({who: 'kid', p, ...seq(f, list), gaze: R});
  switch (sc) {
    case 'hook':
      rohan([[0, 'present', 'shock'], [w('hook', 'JEB'), 'shrug', 'shock']], {gaze: 'cam', sweat: true});
      chotu([[0, 'idle', 'surprised'], [w('hook', 'SIRF'), 'bounce', 'surprised']]);
      break;
    case 'stack':
      rohan([[0, 'point', 'worried'], [w('stack', 'SONE'), 'slump', 'sad'], [w('stack', 'FAISLA'), 'point', 'grin']], {gaze: 'cam', sweat: true});
      chotu([[0, 'think', 'worried'], [w('stack', 'FAISLA'), 'cheer', 'happy']]);
      break;
    case 'rohan': {
      const x = -2.6 + 2.05 * ease(k01(f, w('rohan', 'MAIN'), w('rohan', 'AKELA')));
      rohan([[w('rohan', 'MAIN'), 'walk', 'worried'], [w('rohan', 'AKELA'), 'present', 'sad']], {dir: 1, view: f < w('rohan', 'AKELA') ? 'side' : 'front', pace: 1.7}, [x, 0, 11.5]);
      chotu([[0, 'wave', 'happy'], [w('rohan', 'SHEHER'), 'bounce', 'happy']]);
      break;
    }
    case 'paper':
      rohan([[0, 'think', 'shock'], [w('paper', 'AAKHRI'), 'point', 'shock'], [w('paper', 'NIKAL'), 'slump', 'sad']], {gaze: [3.5, 1.2, 9], sweat: true});
      chotu([[0, 'idle', 'surprised'], [w('paper', 'BUS'), 'point', 'shock']]);
      break;
    case 'maa':
      rohan([[0, 'present', 'surprised'], [w('maa', 'BETA'), 'bounce', 'happy']], {gaze: 'cam'});
      chotu([[0, 'idle', 'happy'], [w('maa', 'KHAYA'), 'cheer', 'happy']]);
      break;
    case 'band':
      rohan([[0, 'slump', 'sad'], [w('band', 'KAT'), 'shrug', 'shock']], {gaze: 'cam', sweat: true});
      chotu([[0, 'think', 'worried'], [w('band', 'MAA'), 'present', 'worried']]);
      break;
    case 'chotu':
      rohan([[0, 'idle', 'surprised'], [w('chotu', 'CHAI'), 'bounce', 'happy']], {gaze: [0.48, 0.9, 11.45]});
      chotu([[0, 'present', 'grin'], [w('chotu', 'MERI'), 'cheer', 'happy']]);
      break;
    case 'dhaba':
      P.push({who: 'chacha', p: [0.58, 0, 11.45], ...seq(f, [[0, 'cross', 'smug'], [w('dhaba', '47'), 'point', 'smug'], [w('dhaba', 'KONA'), 'present', 'grin']]), gaze: R});
      rohan([[0, 'idle', 'worried'], [w('dhaba', '47'), 'present', 'shock'], [w('dhaba', 'KHANA'), 'bounce', 'happy']], {gaze: [0.58, 1.3, 11.45]});
      break;
    case 'station':
      rohan([[0, 'present', 'worried'], [w('station', 'BAG'), 'shrug', 'shock']], {gaze: 'cam', sweat: true}, [-0.55, 0, 11.5]);
      chotu([[0, 'idle', 'worried'], [w('station', 'CHORI'), 'cross', 'worried']], [0.45, 0, 11.45]);
      break;
    case 'ajnabi':
      P.push({who: 'gramin6', p: [0.58, 0, 11.45], ...seq(f, [[0, 'present', 'smirk'], [w('ajnabi', 'ABHI'), 'point', 'smirk'], [w('ajnabi', 'AADHA'), 'wink', 'smirk']]), gaze: R});
      rohan([[0, 'idle', 'surprised'], [w('ajnabi', '500'), 'think', 'worried'], [w('ajnabi', 'GAYA'), 'shrug', 'shock']], {gaze: [0.58, 1.3, 11.45], sweat: true});
      break;
    case 'teen':
      rohan([[0, 'present', 'shock'], [w('teen', 'GALTI'), 'shrug', 'shock']], {gaze: 'cam', sweat: true});
      chotu([[0, 'bounce', 'surprised'], [w('teen', 'INTERVIEW'), 'think', 'worried']]);
      P.push({who: 'chacha', p: [1.85, 0, 11.2], ...seq(f, [[0, 'cross', 'smug']]), gaze: R, bg: true});
      break;
    case 'vote':
      rohan([[0, 'point', 'grin'], [w('vote', 'AGLA'), 'cheer', 'happy'], [w('vote', 'BANEGA'), 'present', 'grin']], {gaze: 'cam'});
      chotu([[0, 'cheer', 'happy'], [w('vote', 'VOTE'), 'bounce', 'happy']]);
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 19.0, nStoryCars: 0};
}
