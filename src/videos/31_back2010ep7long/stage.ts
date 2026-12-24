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
      third('gramin2',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's003':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's004':
      third('gramin2',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's005':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's006':
      third('gramin2',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's007':
      third('lalbihari',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's008':
      third('gramin2',[[0,'present','shock'],[50,'cross','worried']]);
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
      third('gramin2',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's012':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's013':
      third('gramin2',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's014':
      third('patni',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's015':
      third('gramin2',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's016':
      third('gramin3',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's017':
      third('gramin4',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's018':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's019':
      third('lalbihari',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's020':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's021':
      papa([[0,'cheer','grin'],[50,'present','shock']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's022':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's023':
      papa([[0,'present','surprised'],[50,'shrug','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's024':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's025':
      third('lalbihari',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's026':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's027':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's028':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's029':
      third('gramin3',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's030':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's031':
      third('gramin4',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's032':
      third('lalbihari',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's033':
      papa([[0,'point','shock'],[50,'think','shock']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's034':
      third('lalbihari',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's035':
      third('patni',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's036':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's037':
      third('gramin4',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's038':
      papa([[0,'talk','surprised'],[50,'point','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's039':
      third('gramin3',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's040':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's041':
      third('lalbihari',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's042':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's043':
      third('gramin4',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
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
      papa([[0,'talk','surprised'],[50,'point','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's047':
      third('lalbihari',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's048':
      third('gramin3',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's049':
      third('patni',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's050':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's051':
      third('gramin2',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's052':
      arjun([[0,'think','shock'],[50,'present','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's053':
      third('gramin2',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's054':
      third('gramin4',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's055':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's056':
      third('lalbihari',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's057':
      third('gramin4',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's058':
      third('gramin3',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's059':
      arjun([[0,'cross','worried'],[50,'talk','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's060':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's061':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's062':
      third('patni',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's063':
      third('gramin2',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's064':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's065':
      third('lalbihari',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's066':
      third('gramin3',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's067':
      arjun([[0,'cross','worried'],[50,'talk','surprised']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's068':
      third('patni',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's069':
      papa([[0,'cheer','grin'],[50,'present','shock']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's070':
      third('lalbihari',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's071':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's072':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's073':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's074':
      third('gramin4',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's075':
      third('gramin3',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's076':
      third('patni',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's077':
      third('babu',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's078':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's079':
      papa([[0,'present','surprised'],[50,'shrug','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's080':
      third('babu',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's081':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's082':
      third('lalbihari',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's083':
      third('gramin2',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's084':
      third('babu',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's085':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's086':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's087':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's088':
      papa([[0,'present','shock'],[50,'cross','worried']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's089':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's090':
      third('babu',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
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
      third('babu',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's094':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's095':
      third('babu',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's096':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's097':
      third('babu',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's098':
      third('lalbihari',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's099':
      arjun([[0,'cross','worried'],[50,'talk','surprised']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's100':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's101':
      third('babu',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's102':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's103':
      arjun([[0,'present','surprised'],[50,'shrug','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's104':
      third('lalbihari',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's105':
      papa([[0,'point','shock'],[50,'think','shock']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's106':
      third('gramin2',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's107':
      third('babu',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's108':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's109':
      third('babu',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's110':
      arjun([[0,'talk','surprised'],[50,'point','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's111':
      third('babu',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's112':
      third('lalbihari',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's113':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's114':
      third('gramin2',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's115':
      third('patni',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's116':
      third('gramin3',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's117':
      third('gramin4',[[0,'cheer','grin'],[50,'present','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's118':
      papa([[0,'talk','surprised'],[50,'point','shock']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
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
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's122':
      third('babu',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's123':
      third('lalbihari',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's124':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's125':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's126':
      third('gramin2',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's127':
      third('babu',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's128':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's129':
      third('gramin2',[[0,'point','shock'],[50,'think','shock']]);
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
      third('gramin3',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's133':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's134':
      third('gramin4',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's135':
      third('lalbihari',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's136':
      third('babu',[[0,'present','shock'],[50,'cross','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's137':
      arjun([[0,'point','shock'],[50,'think','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's138':
      third('babu',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's139':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:false});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's140':
      third('lalbihari',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's141':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's142':
      third('patni',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's143':
      third('gramin3',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's144':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:true});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's145':
      third('gramin4',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's146':
      arjun([[0,'shrug','worried'],[50,'cheer','grin']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's147':
      papa([[0,'cross','worried'],[50,'talk','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's148':
      third('lalbihari',[[0,'think','shock'],[50,'present','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's149':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's150':
      third('babu',[[0,'talk','surprised'],[50,'point','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's151':
      third('patni',[[0,'present','surprised'],[50,'shrug','worried']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's152':
      arjun([[0,'present','shock'],[50,'cross','worried']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's153':
      third('gramin3',[[0,'point','shock'],[50,'think','shock']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's154':
      third('gramin4',[[0,'shrug','worried'],[50,'cheer','grin']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:true});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's155':
      third('lalbihari',[[0,'cross','worried'],[50,'talk','surprised']]);
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:TP,sweat:false});
      papa([[0,'idle','worried'],[55,'think','shock']],{gaze:TP});
      break;
    case 's156':
      papa([[0,'think','shock'],[50,'present','surprised']],{gaze:A,sweat:true});
      arjun([[0,'idle','shock'],[55,'shrug','worried']],{gaze:PP,sweat:true});
      break;
    case 's157':
      arjun([[0,'cheer','grin'],[50,'present','shock']],{gaze:PP,sweat:false});
      papa([[0,'idle','shock'],[55,'think','worried']],{gaze:A});
      break;
    case 's158':
      arjun([[0,'point','grin'],[40,'cheer','happy']],{gaze:'cam'});
      papa([[0,'present','grin'],[45,'cheer','happy']],{gaze:'cam'});
      third('lalbihari',[[0,'present','grin'],[45,'cheer','happy']]);
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10.5, nStoryCars: 0};
}
