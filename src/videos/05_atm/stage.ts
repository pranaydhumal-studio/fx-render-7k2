// STAGE - PlotVote Ep1+Ep2: Milo (youngman) at a glitching ATM, guard (cop) in Ep2.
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
const MILO: V3 = [-0.2, 0, 11.5];

export function stage(f: number): Stage {
  const P: PersonP[] = [], K: CarP[] = [], sc = shotAt(f).name;
  const crowd = ['woman', 'shopper', 'grandma', 'kid', 'youngwoman'] as const;
  crowd.forEach((who, i) => P.push({who, p: [-5 + i * 2.4, 0, 6.8], act: i % 2 ? 'wave' : 'idle', expr: 'happy', bg: true, seed: i + 5}));
  const milo = (list: [number, any, any?][], extra: Partial<PersonP> = {}) =>
    P.push({who: 'youngman', p: MILO, ...seq(f, list), gaze: [1.15, 1.4, 11.2], ...extra});
  switch (sc) {
    case 'hook':
      milo([[0, 'present', 'shock'], [w('hook', '$100'), 'point', 'shock'], [w('hook', 'Cancel'), 'push', 'shock'], [w('hook', 'came'), 'bounce', 'grin']]);
      break;
    case 'money':
      milo([[0, 'present', 'grin'], [w('money', 'free'), 'cheer', 'grin']], {gaze: 'cam'});
      break;
    case 'rent':
      milo([[0, 'slump', 'worried'], [w('rent', 'delivers'), 'tired', 'tired'], [w('rent', '$210'), 'shrug', 'worried']], {gaze: 'cam', sweat: true});
      break;
    case 'camera':
      milo([[0, 'idle', 'shock'], [w('camera', 'froze'), 'cross', 'shock'], [w('camera', 'stealing'), 'think', 'worried']], {gaze: [1.15, 2.6, 11.2]});
      break;
    case 'choice':
      milo([[0, 'think', 'worried'], [w('choice', 'shook'), 'present', 'shock'], [w('choice', 'flashed'), 'point', 'shock']], {sweat: true});
      break;
    case 'vote':
      milo([[0, 'shrug', 'shock'], [w('vote', 'A,'), 'present', 'worried'], [w('vote', 'Your'), 'point', 'grin']], {gaze: 'cam'});
      break;
    case 'again':
      milo([[0, 'push', 'grin'], [w('again', 'another'), 'bounce', 'grin'], [w('again', 'laughed'), 'cheer', 'grin']]);
      break;
    case 'nine':
      milo([[0, 'present', 'proud'], [w('nine', 'covered'), 'cheer', 'grin']], {gaze: 'cam'});
      break;
    case 'guard': {
      milo([[0, 'idle', 'shock'], [w('guard', 'Hey'), 'cross', 'shock']], {gaze: [3.2, 1.4, 11.4]});
      const gx = 5.5 - 2.3 * ease(k01(f, w('guard', 'guard'), w('guard', 'Hey')));
      P.push({who: 'cop', p: [gx, 0, 11.4], pace: 1.6, ...seq(f, [[0, 'walk', 'neutral'], [w('guard', 'Hey'), 'point', 'shock']]), dir: -1, view: 'side'});
      break;
    }
    case 'bike': {
      milo([[0, 'present', 'worried'], [w('bike', 'closer'), 'lookSide', 'shock']], {gaze: [-2.2, 0.8, 11.8], sweat: true});
      const gx = 3.2 - 0.9 * ease(k01(f, F(T('bike', 'bike')), F(T('bike', 'closer'))));
      P.push({who: 'cop', p: [gx, 0, 11.4], pace: 1.4, ...seq(f, [[0, 'walk', 'neutral']]), dir: -1, view: 'side'});
      break;
    }
    case 'dilemma': {
      milo([[0, 'think', 'worried'], [w('dilemma', 'explain'), 'shrug', 'shock'], [w('dilemma', 'buzzed'), 'present', 'shock']], {gaze: 'cam', sweat: true});
      P.push({who: 'cop', p: [2.3, 0, 11.4], ...seq(f, [[0, 'cross', 'neutral']]), gaze: MILO});
      break;
    }
    case 'vote2': {
      milo([[0, 'shrug', 'shock'], [w('vote2', 'A,'), 'present', 'worried'], [w('vote2', 'Your'), 'point', 'grin']], {gaze: 'cam'});
      P.push({who: 'cop', p: [2.3, 0, 11.4], ...seq(f, [[0, 'point', 'neutral']]), gaze: MILO});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 11.0, nStoryCars: 0};
}
