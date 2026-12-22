import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const R: V3 = [-0.38, 0, 11.5];
export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = shotAt(f).name;
  const crowd = ['gramin1', 'gramin3'] as const;
  crowd.forEach((who, i) => {
    const x = (((f * (0.03 + i * 0.006) + i * 7) % 26) - 13) * (i % 2 ? -1 : 1);
    P.push({who, p: [x, 0, 7.6 + (i % 2) * 0.9], act: 'walk', expr: 'neutral', bg: true, seed: i + 11, dir: i % 2 ? -1 : 1, view: 'side'});
  });
  const rohan = (list: any, extra: Partial<PersonP> = {}, p: V3 = R) =>
    P.push({who: 'gramin4', p, ...seq(f, list), ...extra});
  const sharma = (list: any) =>
    P.push({who: 'chacha', p: [0.58, 0, 11.45], ...seq(f, list), gaze: R});
  const chotu = (list: any) =>
    P.push({who: 'kid', p: [1.35, 0, 11.3], ...seq(f, list), gaze: R});
  const lf = f - ({hook:0,wash:108,sharma:202,shrug:283,shock:364} as any)[sc];
  switch (sc) {
    case 'hook': { // walk in from left, then talk to camera (no bounce)
      const k = Math.min(1, lf / 55);
      const x = -2.2 + 1.82 * k;
      if (k < 1) rohan([[0,'walk','surprised']], {view:'side', dir:1}, [x,0,11.5]);
      else rohan([[0,'talk','grin'],[40,'point','grin']], {gaze:'cam'});
      sharma([[0,'cross','smug']]); break; }
    case 'wash': // wash plates: push/scrub arms, feet planted
      rohan([[0,'push','worried'],[50,'talk','worried']], {gaze:[0.58,1.3,11.45]});
      sharma([[0,'cross','smug'],[45,'point','smug']]); break;
    case 'sharma': // Sharma points, Rohan turns + listens, Chotu waves
      rohan([[0,'idle','worried'],[35,'slump','sad']], {gaze:[0.58,1.3,11.45]});
      sharma([[0,'point','smug'],[40,'cross','smug']]);
      chotu([[0,'wave','happy']]); break;
    case 'shrug': // shrug + head shake, then back to scrubbing
      rohan([[0,'shrug','worried'],[45,'push','grin']], {gaze:'cam'});
      sharma([[0,'cross','surprised']]);
      chotu([[0,'talk','happy']]); break;
    case 'shock': // ONE justified jump, then settle to talk
      rohan([[0,'bounce','shock'],[28,'talk','grin']], {gaze:'cam', sweat:true});
      sharma([[0,'idle','surprised'],[30,'cross','grin']]);
      chotu([[0,'cheer','happy'],[35,'idle','happy']]); break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21.5, nStoryCars: 0};
}
