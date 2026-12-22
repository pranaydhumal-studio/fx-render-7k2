import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const A: V3 = [-0.42, 0, 11.5];
const PP: V3 = [0.55, 0, 11.45];
export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = shotAt(f).name;
  const crowd = ['gramin1', 'gramin3', 'gramin5'] as const;
  crowd.forEach((who, i) => {
    const x = (((f * (0.035 + i * 0.007) + i * 8) % 26) - 13) * (i % 2 ? -1 : 1);
    P.push({who, p: [x, 0, 7.8 + (i % 2) * 0.9], act: 'walk', expr: 'neutral', bg: true, seed: i + 21, dir: i % 2 ? -1 : 1, view: 'side'});
  });
  const arjun = (list: any, extra: Partial<PersonP> = {}) => P.push({who: 'arjun', p: A, ...seq(f, list), ...extra});
  const papa = (list: any, extra: Partial<PersonP> = {}) => P.push({who: 'chacha', p: PP, ...seq(f, list), ...extra});
  switch (sc) {
    case 'hook':
      papa([[0,'present','shock'],[45,'cross','worried']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'future':
      arjun([[0,'point','shock'],[45,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[50,'think','worried']],{gaze:A});
      break;
    case 'dukaanq':
      papa([[0,'shrug','worried'],[45,'cheer','grin']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'bikgayi':
      arjun([[0,'cross','worried'],[45,'bounce','happy']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[50,'think','worried']],{gaze:A});
      break;
    case 'tees':
      papa([[0,'think','shock'],[45,'present','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'bachaunga':
      arjun([[0,'cheer','grin'],[45,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[50,'think','worried']],{gaze:A});
      break;
    case 'jeb330':
      papa([[0,'bounce','happy'],[45,'point','shock']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'ringtone':
      arjun([[0,'present','surprised'],[45,'shrug','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[50,'think','worried']],{gaze:A});
      break;
    case 'gupta':
      papa([[0,'present','shock'],[45,'cross','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'customer':
      arjun([[0,'point','shock'],[45,'think','shock']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[50,'think','worried']],{gaze:A});
      break;
    case 'sharma':
      papa([[0,'shrug','worried'],[45,'cheer','grin']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'chhedin':
      arjun([[0,'cross','worried'],[45,'bounce','happy']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[50,'think','worried']],{gaze:A});
      break;
    case 'offer':
      papa([[0,'think','shock'],[45,'present','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'jagah':
      arjun([[0,'cheer','grin'],[45,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[50,'think','worried']],{gaze:A});
      break;
    case 'kyakarein':
      papa([[0,'bounce','happy'],[45,'point','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'vote':
      arjun([[0,'point','grin'],[35,'cheer','happy']],{gaze:'cam'});
      papa([[0,'present','grin'],[40,'bounce','happy']],{gaze:'cam'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 17.5, nStoryCars: 0};
}
