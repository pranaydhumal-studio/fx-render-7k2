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
    case 's1':
      arjun([[0,'point','shock'],[50,'present','shock']],{gaze:'cam'});
      papa([[0,'idle','shock'],[55,'present','surprised']],{gaze:A});
      break;
    case 's2':
      papa([[0,'point','grin'],[50,'present','grin']],{gaze:A});
      arjun([[0,'idle','grin'],[55,'cheer','happy']],{gaze:PP});
      break;
    case 's3':
      arjun([[0,'cheer','happy'],[50,'present','grin']],{gaze:PP});
      papa([[0,'idle','grin'],[55,'present','happy']],{gaze:A});
      break;
    case 's4':
      papa([[0,'present','grin'],[50,'present','grin']],{gaze:A});
      arjun([[0,'idle','grin'],[55,'cheer','happy']],{gaze:PP});
      break;
    case 's5':
      arjun([[0,'cheer','happy'],[50,'present','grin']],{gaze:PP});
      papa([[0,'idle','grin'],[55,'present','happy']],{gaze:A});
      break;
    case 's6':
      papa([[0,'wave','happy'],[50,'present','happy']],{gaze:A});
      arjun([[0,'cheer','grin'],[55,'present','grin']],{gaze:PP});
      break;
    case 's7':
      arjun([[0,'present','shock'],[50,'cheer','grin']],{gaze:'cam'});
      papa([[0,'idle','surprised'],[55,'cheer','happy']],{gaze:A});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10.5, nStoryCars: 0};
}
