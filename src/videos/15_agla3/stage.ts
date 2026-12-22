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
    P.push({who: 'kid', p: [1.35, 0, 11.3], ...seq(f, list), gaze: R});
  switch (sc) {
    case 'hook':
      rohan([[0,'point','shock'],[50,'talk','shock']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','smug'],[50,'cross','smug']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'shart':
      rohan([[0,'push','worried'],[50,'talk','worried']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'point','smug'],[50,'cross','smug']]);
      break;
    case 'wash':
      rohan([[0,'push','worried'],[50,'talk','worried']],{gaze:'cam',sweat:true});
      sharma([[0,'cross','smug'],[50,'cross','smug']]);
      break;
    case 'shirt':
      rohan([[0,'bounce','surprised'],[50,'talk','surprised']],{gaze:'cam',sweat:false});
      sharma([[0,'idle','surprised'],[50,'cross','surprised']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'hasi':
      rohan([[0,'shrug','worried'],[50,'talk','worried']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'talk','grin'],[50,'cross','grin']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'dil':
      rohan([[0,'present','grin'],[50,'talk','grin']],{gaze:'cam',sweat:false});
      sharma([[0,'cross','grin'],[50,'cross','grin']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'chai':
      rohan([[0,'present','surprised'],[50,'talk','surprised']],{gaze:[0.58,1.3,11.45],sweat:false});
      sharma([[0,'present','grin'],[50,'cross','grin']]);
      break;
    case 'bus':
      rohan([[0,'walk','shock'],[50,'talk','shock']],{gaze:'cam',sweat:true});
      sharma([[0,'point','grin'],[50,'cross','grin']]);
      chotu([[0,'wave','happy'],[45,'talk','happy']]);
      break;
    case 'cliff':
      rohan([[0,'think','worried'],[50,'talk','worried']],{gaze:'cam',sweat:false});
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
