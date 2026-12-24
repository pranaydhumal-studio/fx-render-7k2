import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const MILO: V3 = [1.3, 0, 11.55];
const GUARD: V3 = [0.05, 0, 11.45];
const ATM: V3 = [2.35, 1.2, 11.15];
const CAM: V3 = [2.35, 2.95, 10.98];
export function stage(f: number): Stage {
  const P: PersonP[] = [], sc = shotAt(f).name;
  const milo = (list: any, extra: Partial<PersonP> = {}) => P.push({who: 'youngman', p: MILO, ...seq(f, list), ...extra});
  const guard = (list: any, extra: Partial<PersonP> = {}) => P.push({who: 'cop', p: GUARD, ...seq(f, list), ...extra});
  switch (sc) {
    case 's1': // Milo points at ATM, amazed; guard watches neutral
      milo([[0,'point','shocked'],[55,'present','shocked']],{gaze:ATM});
      guard([[0,'idle','neutral'],[55,'idle','neutral']],{gaze:MILO});
      break;
    case 's2': // guard warns, points at Milo; Milo hands up-ish present, worried
      guard([[0,'point','angry'],[45,'present','angry']],{gaze:MILO});
      milo([[0,'present','worried'],[45,'idle','worried']],{gaze:GUARD});
      break;
    case 's3': // Milo shows bill toward guard
      milo([[0,'present','grin'],[55,'present','grin']],{gaze:GUARD});
      guard([[0,'idle','neutral'],[55,'idle','shocked']],{gaze:MILO});
      break;
    case 's4': // guard points up at camera; Milo looks up worried
      guard([[0,'point','neutral'],[45,'point','neutral']],{gaze:CAM});
      milo([[0,'idle','worried'],[45,'idle','worried']],{gaze:CAM});
      break;
    case 's5': // Milo points at ATM printing again, shocked; guard looks at ATM
      milo([[0,'point','shocked'],[40,'present','shocked']],{gaze:ATM});
      guard([[0,'idle','shocked'],[40,'idle','shocked']],{gaze:ATM});
      break;
    case 's6': // guard warns both off button
      guard([[0,'present','angry'],[45,'point','angry']],{gaze:MILO});
      milo([[0,'idle','worried'],[45,'idle','worried']],{gaze:ATM});
      break;
    case 's7': // Milo to camera vote line, present; guard neutral
      milo([[0,'present','grin'],[55,'present','grin']],{gaze:GUARD});
      guard([[0,'idle','neutral'],[55,'idle','neutral']],{gaze:MILO});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10.5, nStoryCars: 0};
}
