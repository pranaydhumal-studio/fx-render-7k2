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
    case 's000':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's001':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's002':
      third('babu',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's003':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's004':
      third('babu',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's005':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's006':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's007':
      papa([[0,'present','surprised'],[50,'shrug','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's008':
      third('babu',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's009':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's010':
      papa([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's011':
      third('babu',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's012':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's013':
      papa([[0,'cheer','grin'],[50,'present','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's014':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's015':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's016':
      third('patni',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's017':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's018':
      third('gramin3',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's019':
      third('babu',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's020':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's021':
      third('gramin4',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's022':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's023':
      third('babu',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's024':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's025':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's026':
      papa([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's027':
      third('lalbihari',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's028':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's029':
      third('lalbihari',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's030':
      papa([[0,'talk','surprised'],[50,'point','shock']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's031':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's032':
      third('lalbihari',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's033':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's034':
      third('lalbihari',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's035':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's036':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's037':
      third('lalbihari',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's038':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's039':
      third('gramin4',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's040':
      third('gramin3',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's041':
      third('patni',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's042':
      third('lalbihari',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's043':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's044':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's045':
      third('lalbihari',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's046':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's047':
      third('gramin4',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's048':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's049':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's050':
      third('lalbihari',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's051':
      arjun([[0,'cross','worried'],[50,'talk','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's052':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's053':
      third('lalbihari',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's054':
      third('patni',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's055':
      third('gramin3',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's056':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's057':
      third('gramin4',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's058':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's059':
      third('lalbihari',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's060':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's061':
      papa([[0,'cheer','grin'],[50,'present','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's062':
      third('gramin3',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's063':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's064':
      third('gramin4',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's065':
      third('lalbihari',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's066':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's067':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's068':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's069':
      third('patni',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's070':
      third('lalbihari',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's071':
      third('gramin4',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's072':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's073':
      papa([[0,'point','shock'],[50,'think','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's074':
      third('gramin3',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's075':
      arjun([[0,'cross','worried'],[50,'talk','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's076':
      third('lalbihari',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's077':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's078':
      third('lalbihari',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's079':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's080':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's081':
      third('patni',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's082':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's083':
      third('gramin4',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's084':
      third('lalbihari',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's085':
      papa([[0,'cheer','grin'],[50,'present','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's086':
      third('gramin3',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's087':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's088':
      third('gramin4',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's089':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's090':
      papa([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's091':
      third('lalbihari',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's092':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's093':
      papa([[0,'cheer','grin'],[50,'present','shock']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's094':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's095':
      third('lalbihari',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's096':
      third('lalbihari',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's097':
      papa([[0,'point','shock'],[50,'think','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's098':
      third('lalbihari',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's099':
      third('patni',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's100':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's101':
      third('gramin4',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's102':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's103':
      third('gramin3',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's104':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's105':
      third('lalbihari',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's106':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's107':
      third('patni',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's108':
      third('gramin3',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's109':
      third('gramin4',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's110':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's111':
      papa([[0,'present','surprised'],[50,'shrug','worried']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's112':
      third('lalbihari',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's113':
      third('gramin3',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's114':
      third('patni',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's115':
      third('babu',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's116':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's117':
      third('lalbihari',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's118':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's119':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's120':
      third('babu',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's121':
      papa([[0,'point','shock'],[50,'think','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's122':
      third('lalbihari',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's123':
      arjun([[0,'cross','worried'],[50,'talk','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's124':
      third('babu',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's125':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's126':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's127':
      third('gramin4',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's128':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's129':
      third('gramin4',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's130':
      papa([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's131':
      third('patni',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's132':
      third('babu',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's133':
      third('lalbihari',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's134':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's135':
      papa([[0,'present','surprised'],[50,'shrug','worried']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's136':
      third('babu',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's137':
      third('lalbihari',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's138':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's139':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's140':
      third('patni',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's141':
      third('gramin3',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's142':
      third('gramin4',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's143':
      arjun([[0,'point','grin'],[40,'cheer','happy']],{gaze:'cam'});
      papa([[0,'present','grin'],[45,'cheer','happy']],{gaze:'cam'});
      third('lalbihari',[[0,'present','grin'],[45,'cheer','happy']]);
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10.5, nStoryCars: 0};
}
