// STAGE - 1904 marathon sample (15s): flat 2D cast in the downtown street set. Frame = voice time f/30.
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
type Act = Parameters<typeof seq>[1];
const RUNNERS = ['man', 'rancher', 'shopper2', 'preacher', 'magee', 'goldman'] as const;

export function stage(f: number): Stage {
  const P: PersonP[] = [], K: CarP[] = [], t = f / 30, sc = shotAt(f).name;
  // crowd on near sidewalk, always alive
  const crowd = ['woman', 'grandma', 'shopper', 'youngwoman', 'kid'] as const;
  crowd.forEach((who, i) => P.push({who, p: [-4.5 + i * 2.2, 0, 6.6], act: i % 2 ? 'cheer' : 'wave', expr: 'happy', bg: true, seed: i + 3}));
  P.push({who: 'cop', p: [5.6, 0, 7.2], act: 'idle', expr: 'neutral', bg: true});
  const runner = (who: typeof RUNNERS[number], x: number, z: number, list: Act, o: Partial<PersonP> = {}) =>
    P.push({who, p: [x, 0, z], pace: 1.9, ...seq(f, list), ...o});
  switch (sc) {
    case 'hook': { // Lorz waves from the moving car while runners chase on foot
      const cx = -5.5 + 8.5 * ease(k01(f, 0, F(4.4)));
      K.push({p: [cx, 0, 9.45], ry: -0.5, col: '#a8443a', spin: f * 0.55});
      P.push({who: 'youngman', p: [cx + 0.22, 0.52, 9.57], sit: true, inCar: true, ...seq(f, [[0, 'wave', 'grin'], [w('hook', 'jeet'), 'cheer', 'grin']]), gaze: 'cam'});
      RUNNERS.slice(0, 4).forEach((who, i) => runner(who, cx - 3.2 - i * 1.5, 10.9 + (i % 2) * 0.7,
        [[0, 'walk', i % 2 ? 'shock' : 'angry']], {dir: 1, view: 'side'}));
      break;
    }
    case 'count': { // the field sets off; on "sirf 14" half of them fold
      RUNNERS.forEach((who, i) => {
        const x = -4.6 + i * 1.45 + Math.min(1.6, (t - 4.543) * 0.55);
        runner(who, x, 10.2 + (i % 3) * 0.45,
          [[F(4.543), 'walk', 'happy'], [w('count', 'sirf'), i % 2 ? 'slump' : 'walk', i % 2 ? 'tired' : 'proud']], {dir: 1, view: 'side'});
      });
      P.push({who: 'youngman', p: [3.7, 0, 12.3], pace: 1.9, ...seq(f, [[F(4.543), 'walk', 'grin'], [w('count', 'finish'), 'cheer', 'grin']]), dir: 1, view: 'side'});
      break;
    }
    case 'heat': { // brutal heat: tired walk, sweat, dust
      RUNNERS.slice(0, 5).forEach((who, i) => runner(who, -4.2 + i * 1.4 + (t - 8.031) * 0.35, 10.5 + (i % 2) * 0.7,
        [[F(8.031), 'tiredWalk', 'tired']], {dir: 1, view: 'side', sweat: true}));
      P.push({who: 'youngman', p: [2.9, 0, 11.5], pace: 1.4, sweat: true, ...seq(f, [[F(8.031), 'tiredWalk', 'tired'], [w('heat', 'dhool'), 'slump', 'worried']]), dir: 1, view: 'side'});
      break;
    }
    case 'cramp': { // Lorz cramps, the car pulls up, he climbs in and waves
      const carIn = ease(k01(f, w('cramp', 'aur'), w('cramp', 'seedha')));
      const cx = -7 + 5.8 * carIn;
      K.push({p: [cx, 0, 9.45], ry: -0.5, col: '#a8443a', spin: carIn < 1 ? f * 0.55 : 0});
      const seated = f >= w('cramp', 'baith');
      if (seated) P.push({who: 'youngman', p: [cx + 0.22, 0.52, 9.57], sit: true, inCar: true, ...seq(f, [[w('cramp', 'baith'), 'wave', 'grin']]), gaze: 'cam'});
      else { const wk = ease(k01(f, w('cramp', 'seedha'), w('cramp', 'baith')));
        P.push({who: 'youngman', p: [0.6 - 1.55 * wk, 0, 11.6 - 2.15 * wk], pace: 1.6, sweat: true, inCar: true,
        ...seq(f, [[F(11.076), 'tiredWalk', 'tired'], [w('cramp', 'cramp'), 'slump', 'shock'], [w('cramp', 'seedha'), 'walk', 'grin']]),
        gaze: f >= w('cramp', 'aur') ? [cx, 1.2, 9.45] : undefined}); }
      RUNNERS.slice(0, 3).forEach((who, i) => runner(who, [-6.5, 4.2, 6.8][i], 11.9,
        [[F(11.076), 'tiredWalk', 'tired'], [w('cramp', 'car'), 'idle', 'shock']], {dir: 1, view: 'side', sweat: true}));
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: K, meters: [], things: {}, clock: 14.5, nStoryCars: K.length};
}
