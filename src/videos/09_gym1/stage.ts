// STAGE - Gym Day 1 sample: original gymbro doing struggling push-ups, buddies training behind.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = shotAt(f).name, t = f / 30;
  // background buddies: flexing + bouncing, genuinely moving
  P.push({who: 'man', p: [-2.3, 0, 9.4], act: 'flex', expr: 'proud', bg: true, seed: 5});
  P.push({who: 'youngwoman', p: [2.4, 0, 9.5], act: 'bounce', expr: 'happy', bg: true, seed: 9});
  P.push({who: 'shopper2', p: [-3.6, 0, 9.6], act: 'tired', expr: 'tired', bg: true, seed: 3, sweat: true});
  // hero: push-ups whole sample; pace slows as he tires, form shot = slower + deeper struggle
  const pace = (sc === 'hook' || sc === 'hook2') ? 1.8 : (sc === 'struggle' || sc === 'struggle2') ? 1.3 : sc === 'reps' ? 0.92 : sc === 'form' ? 0.78 : 0.85;
  const expr = sc === 'tease' ? 'shock' : sc === 'form' ? 'tired' : 'worried';
  if (sc === 'tease' && t > 9.2) {
    // final beat: collapses to knees? keep pushup but head up shock - use tired stand for payoff face
    P.push({who: 'gymbro', p: [0, 0, 11], act: 'flex', expr: 'shock', lf: f - Math.round(9.2 * 30), sweat: true, gaze: 'cam'});
  } else {
    P.push({who: 'gymbro', p: [0, 0, 11], act: 'pushup', expr: expr as any, view: 'side', dir: 1, pace, sweat: true, lf: f});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 7.0, nStoryCars: 0};
}
