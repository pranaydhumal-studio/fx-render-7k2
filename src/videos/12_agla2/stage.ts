// STAGE - Agla Part 2: Rohan (gramin4) + Sharma ji (chacha) + Chotu (kid).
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
  const crowd = ['gramin1', 'gramin3', 'gramin5', 'gramin2'] as const;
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
  switch (sc) {
    case 'hook':
      rohan([[0,'present','shock'],[45,'bounce','shock']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','smug'],[50,'present','smug']]);
      break;
    case 'sharma':
      rohan([[0,'shrug','worried'],[45,'bounce','worried']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'point','smug'],[50,'present','smug']]);
      break;
    case 'paisa':
      rohan([[0,'think','shock'],[45,'bounce','shock']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','worried'],[50,'present','worried']]);
      break;
    case 'sach':
      rohan([[0,'present','worried'],[45,'bounce','worried']],{gaze:'cam',sweat:false});
      sharma([[0,'think','worried'],[50,'present','worried']]);
      break;
    case 'shart':
      rohan([[0,'cross','worried'],[45,'bounce','worried']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'point','smug'],[50,'present','smug']]);
      break;
    case 'dare':
      rohan([[0,'point','grin'],[45,'bounce','grin']],{gaze:'cam',sweat:true});
      sharma([[0,'idle','surprised'],[50,'present','surprised']]);
      chotu([[0,'cheer','happy'],[40,'bounce','happy']]);
      break;
    case 'mehnat':
      rohan([[0,'bounce','happy'],[45,'bounce','happy']],{gaze:'cam',sweat:false});
      sharma([[0,'cross','surprised'],[50,'present','surprised']]);
      break;
    case 'khana':
      rohan([[0,'present','surprised'],[45,'bounce','surprised']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'present','grin'],[50,'present','grin']]);
      break;
    case 'maa':
      rohan([[0,'slump','sad'],[45,'bounce','sad']],{gaze:'cam',sweat:false});
      sharma([[0,'idle','worried'],[50,'present','worried']]);
      break;
    case 'kona':
      rohan([[0,'idle','surprised'],[45,'bounce','surprised']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'present','grin'],[50,'present','grin']]);
      break;
    case 'subah':
      rohan([[0,'present','shock'],[45,'bounce','shock']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','smug'],[50,'present','smug']]);
      chotu([[0,'cheer','happy'],[40,'bounce','happy']]);
      break;
    case 'vote':
      rohan([[0,'point','grin'],[45,'bounce','grin']],{gaze:'cam',sweat:false});
      sharma([[0,'present','grin'],[50,'present','grin']]);
      chotu([[0,'cheer','happy'],[40,'bounce','happy']]);
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 21.5, nStoryCars: 0};
}
