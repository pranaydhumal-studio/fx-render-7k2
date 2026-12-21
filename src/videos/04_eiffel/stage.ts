// STAGE - Eiffel Tower con 15s sample: Lustig (preacher, black suit) sells the tower to Poisson (shopper2).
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

export function stage(f: number): Stage {
  const P: PersonP[] = [], K: CarP[] = [], sc = shotAt(f).name;
  const crowd = ['woman', 'youngwoman', 'shopper', 'grandma', 'kid'] as const;
  crowd.forEach((who, i) => P.push({who, p: [-4.5 + i * 2.2, 0, 6.6], act: i % 2 ? 'wave' : 'idle', expr: 'happy', bg: true, seed: i + 3}));
  switch (sc) {
    case 'hook': {
      P.push({who: 'preacher', p: [-0.55, 0, 11.5], ...seq(f, [[0, 'present', 'grin'], [w('hook', 'Tower'), 'point', 'grin'], [w('hook', 'bech'), 'wink', 'grin']]), gaze: 'cam'});
      P.push({who: 'shopper2', p: [0.85, 0, 11.4], ...seq(f, [[0, 'idle', 'shock'], [w('hook', 'bech'), 'shrug', 'shock']]), gaze: [-0.55, 1.3, 11.5]});
      break;
    }
    case 'deal': {
      P.push({who: 'shopper2', p: [0.85, 0, 11.4], ...seq(f, [[F(2.728), 'present', 'proud'], [w('deal', 'francs'), 'present', 'grin']]), gaze: [-0.55, 1.3, 11.5]});
      P.push({who: 'preacher', p: [-0.55, 0, 11.5], ...seq(f, [[F(2.728), 'idle', 'grin'], [w('deal', '70,000'), 'cheer', 'grin'], [w('deal', 'diye'), 'wink', 'grin']]), gaze: 'cam'});
      break;
    }
    case 'lie': {
      P.push({who: 'preacher', p: [-0.7, 0, 11.5], ...seq(f, [[F(6.4), 'present', 'proud'], [w('lie', 'tower'), 'point', 'grin'], [w('lie', 'scrap'), 'point', 'proud']]), gaze: [5.5, 6, 0]});
      P.push({who: 'shopper2', p: [0.8, 0, 11.4], ...seq(f, [[F(6.4), 'think', 'worried'], [w('lie', 'scrap'), 'idle', 'shock']]), gaze: [5.5, 6, 0]});
      break;
    }
    case 'shame': {
      const lx = -0.7 - 3.4 * ease(k01(f, F(9.121), F(11.4)));
      P.push({who: 'preacher', p: [lx, 0, 11.5], pace: 1.7, ...seq(f, [[F(9.121), 'walk', 'grin']]), dir: -1, view: 'side'});
      P.push({who: 'shopper2', p: [0.8, 0, 11.4], ...seq(f, [[F(9.121), 'idle', 'shock'], [w('shame', 'police'), 'slump', 'worried'], [w('shame', 'sharm'), 'slump', 'tired']]), gaze: 'cam'});
      const cx = -6 + 7 * ease(k01(f, F(9.121), F(11.6)));
      P.push({who: 'cop', p: [cx, 0, 7.4], pace: 1.6, ...seq(f, [[F(9.121), 'walk', 'neutral']]), dir: 1, view: 'side', bg: true});
      break;
    }
    case 'tease': {
      const lx = -4.2 + 3.5 * ease(k01(f, F(11.604), F(13.2)));
      P.push({who: 'preacher', p: [lx, 0, 11.5], pace: 1.8, ...seq(f, [[F(11.604), 'walk', 'grin'], [w('tease', 'wapas'), 'wave', 'grin'], [w('tease', 'dobara'), 'point', 'grin']]), gaze: 'cam'});
      P.push({who: 'shopper2', p: [1.6, 0, 11.4], ...seq(f, [[F(11.604), 'idle', 'tired'], [w('tease', 'dobara'), 'idle', 'shock']]), gaze: [lx, 1.3, 11.5]});
      K.push({p: [4.6, 0, 9.45], ry: -0.5, col: '#a8443a', spin: 0});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 11.0, nStoryCars: K.length};
}
