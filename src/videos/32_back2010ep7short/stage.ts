import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const A: V3 = [-0.42, 0, 11.5];
const PP: V3 = [0.55, 0, 11.45];
const TP: V3 = [1.6, 0, 11.25];
export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = shotAt(f).name;
  const crowd = ['gramin1', 'gramin3', 'gramin5'] as const;
  crowd.forEach((who, i) => {
    const x = (((f * (0.035 + i * 0.007) + i * 8) % 26) - 13) * (i % 2 ? -1 : 1);
    P.push({who, p: [x, 0, 7.8 + (i % 2) * 0.9], act: 'walk', expr: 'neutral', bg: true, seed: i + 21, dir: i % 2 ? -1 : 1, view: 'side'});
  });
  const arjun = (list: any, extra: Partial<PersonP> = {}) => P.push({who: 'arjun', p: A, ...seq(f, list), ...extra});
  const papa = (list: any, extra: Partial<PersonP> = {}) => P.push({who: 'chacha', p: PP, ...seq(f, list), ...extra});
  const third = (who: any, list: any, extra: Partial<PersonP> = {}) => P.push({who, p: TP, ...seq(f, list), gaze: A, ...extra});
  switch (sc) {
    case 'taala':
      third('gramin2',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 'jeb840':
      papa([[0,'point','shock'],[50,'think','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'counter':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 'cake':
      third('lalbihari',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 'kamai':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 'jeb1310':
      papa([[0,'cheer','grin'],[50,'present','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'sethi75':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 'eklaakh':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 'shock':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'teesdin':
      third('babu',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 'shart':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 'token':
      third('babu',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 'sharmapaid':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 'jeb1810':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 'doguna':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 'vote':
      arjun([[0,'point','grin'],[40,'cheer','happy']],{gaze:'cam'});
      papa([[0,'present','grin'],[45,'cheer','happy']],{gaze:'cam'});
      third('lalbihari',[[0,'present','grin'],[45,'cheer','happy']]);
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10.5, nStoryCars: 0};
}
