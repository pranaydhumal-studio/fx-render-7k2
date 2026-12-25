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
  const rohan = (list: any, extra: Partial<PersonP> = {}, p: V3 = R) =>
    P.push({who: 'gramin4', p, ...seq(f, list), ...extra});
  const sharma = (list: any) =>
    P.push({who: 'chacha', p: [0.58, 0, 11.45], ...seq(f, list), gaze: R});
  const chotu = (list: any) =>
    P.push({who: 'kid', p: [1.02, 0, 11.2], ...seq(f, list), gaze: R});
  switch (sc) {
    case 'stack':
      rohan([[0,'point','shock'],[50,'talk','shock']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','worried'],[50,'cross','worried']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'sach':
      rohan([[0,'present','worried'],[50,'talk','worried']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','worried'],[50,'cross','worried']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'andar':
      rohan([[0,'present','grin'],[50,'talk','grin']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'point','smug'],[50,'cross','smug']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'voteremind':
      rohan([[0,'point','grin'],[50,'talk','grin']],{gaze:'cam',sweat:false});
      sharma([[0,'cross','grin'],[50,'cross','grin']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'kagaz':
      rohan([[0,'present','shock'],[50,'talk','shock']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','worried'],[50,'cross','worried']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'letter':
      rohan([[0,'shrug','shock'],[50,'talk','shock']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'point','smug'],[50,'cross','smug']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'sifarish':
      rohan([[0,'present','grin'],[50,'talk','grin']],{gaze:'cam',sweat:false});
      sharma([[0,'cross','worried'],[50,'cross','worried']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'naukri':
      rohan([[0,'point','grin'],[50,'talk','grin']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'point','smug'],[50,'cross','smug']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'cliff':
      rohan([[0,'think','worried'],[50,'talk','worried']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','worried'],[50,'cross','worried']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'vote':
      rohan([[0,'point','grin'],[50,'talk','grin']],{gaze:'cam',sweat:false});
      sharma([[0,'present','grin'],[50,'cross','grin']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 5.2, nStoryCars: 0};
}
