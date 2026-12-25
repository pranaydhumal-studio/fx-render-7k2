// STAGE - PlotVote Ep4 preview: Milo presses Cancel in front of the guard (default C).
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const F = (s: number) => Math.round(s * 30);
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const MILO: V3 = [-0.2, 0, 11.5];
const GUARD: V3 = [2.3, 0, 11.4];

export function stage(f: number): Stage {
  const P: PersonP[] = [], K: CarP[] = [], sc = shotAt(f).name;
  const crowd = ['woman', 'shopper', 'grandma', 'kid', 'youngwoman'] as const;
  crowd.forEach((who, i) => P.push({who, p: [-5 + i * 2.4, 0, 6.8], act: i % 2 ? 'wave' : 'idle', expr: 'happy', bg: true, seed: i + 5}));
  const milo = (list: [number, any, any?][], extra: Partial<PersonP> = {}) =>
    P.push({who: 'youngman', p: MILO, ...seq(f, list), gaze: [1.15, 1.4, 11.2], ...extra});
  const guard = (list: [number, any, any?][], extra: Partial<PersonP> = {}) =>
    P.push({who: 'cop', p: GUARD, ...seq(f, list), dir: -1, view: 'side', gaze: MILO, ...extra});
  switch (sc) {
    case 'press':
      milo([[0, 'push', 'shock'], [w('press', 'left!'), 'present', 'shock']]);
      guard([[0, 'point', 'shock']]);
      break;
    case 'bill':
      milo([[0, 'bounce', 'grin'], [w('bill', '$300.'), 'cheer', 'grin']]);
      guard([[0, 'cross', 'neutral'], [w('bill', '$300.'), 'present', 'shock']]);
      break;
    case 'rent':
      milo([[0, 'present', 'proud'], [w('rent', 'button.'), 'slump', 'worried'], [w('rent', 'button.'), 'shrug', 'worried']], {gaze: 'cam', sweat: true});
      guard([[0, 'cross', 'neutral']]);
      break;
    case 'stare':
      milo([[0, 'idle', 'shock'], [w('stare', 'down.'), 'cross', 'shock']], {gaze: GUARD});
      guard([[0, 'point', 'neutral'], [w('stare', 'down.'), 'present', 'shock']]);
      break;
    case 'ask':
      milo([[0, 'shrug', 'worried']], {gaze: GUARD, sweat: true});
      guard([[0, 'point', 'shock'], [w('ask', 'Together."'), 'present', 'neutral']]);
      break;
    case 'heart':
      milo([[0, 'cross', 'shock'], [w('heart', 'Camera'), 'idle', 'shock']], {gaze: [1.15, 2.6, 11.2], sweat: true});
      guard([[0, 'cross', 'neutral']]);
      break;
    case 'watch':
      milo([[0, 'present', 'grin'], [w('watch', 'once.'), 'point', 'grin']], {gaze: GUARD});
      guard([[0, 'think', 'neutral']]);
      break;
    case 'guardpress':
      milo([[0, 'present', 'shock']], {gaze: GUARD});
      guard([[0, 'think', 'neutral'], [w('guardpress', 'together!'), 'push', 'shock']], {gaze: [1.15, 1.4, 11.2]});
      break;
    case 'whir':
      milo([[0, 'bounce', 'grin'], [w('whir', 'cards!'), 'cheer', 'grin']]);
      guard([[0, 'idle', 'shock'], [w('whir', 'cards!'), 'present', 'shock']], {gaze: [1.15, 1.4, 11.2]});
      break;
    case 'guardmoney':
      milo([[0, 'present', 'grin']], {gaze: GUARD});
      guard([[0, 'present', 'shock'], [w('guardmoney', 'gold!'), 'bounce', 'grin']], {gaze: 'cam'});
      break;
    case 'look':
      milo([[0, 'idle', 'shock']], {gaze: GUARD, sweat: true});
      guard([[0, 'idle', 'shock'], [w('look', 'Milo.'), 'lookSide', 'shock']], {gaze: [1.15, 2.6, 11.2]});
      break;
    case 'delete':
      milo([[0, 'shrug', 'grin'], [w('delete', 'alone."'), 'point', 'grin']], {gaze: GUARD});
      guard([[0, 'think', 'neutral']]);
      break;
    case 'pocket':
      milo([[0, 'idle', 'shock']], {gaze: GUARD});
      guard([[0, 'present', 'grin'], [w('pocket', 'shaking.'), 'cross', 'grin']], {gaze: 'cam'});
      break;
    case 'whisper':
      milo([[0, 'idle', 'shock'], [w('whisper', 'midnight.'), 'shrug', 'worried']], {gaze: GUARD, sweat: true});
      guard([[0, 'point', 'grin'], [w('whisper', 'midnight.'), 'present', 'grin']], {gaze: MILO});
      break;
    case 'siren':
      milo([[0, 'cross', 'shock'], [w('siren', 'coming!'), 'idle', 'shock']], {sweat: true});
      guard([[0, 'idle', 'shock'], [w('siren', 'coming!'), 'point', 'shock']]);
      break;
    case 'saw':
      milo([[0, 'present', 'worried'], [w('saw', 'cards.'), 'cross', 'shock']], {gaze: [1.15, 2.6, 11.2], sweat: true});
      guard([[0, 'cross', 'worried']]);
      break;
    case 'vote':
      milo([[0, 'shrug', 'shock']], {gaze: 'cam', sweat: true});
      guard([[0, 'point', 'shock']], {gaze: 'cam'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 11.0, nStoryCars: 0};
}
