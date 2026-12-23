import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0.3;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'PART 6 \u2022 2010',
  hudFn: (t: number) => t < 23.601 ? 'JEB ₹650  •  KARZA ₹17,500  •  5 DIN BAKI'
    : t < 28.8 ? 'JEB ₹450  •  KARZA ₹17,500  •  COUNTER KHULA!'
    : t < 31.455 ? 'KAMAI ₹780!  •  KARZA ₹17,500'
    : 'JEB ₹840  •  KARZA ₹17,500  •  SHARMA KAL!',
  cardsAt: 40.939,
  cards: ['A: 75K THUKRAO, GUPTA SAATH', 'B: SETHI SE 1 LAKH MAANGO', 'C: SHARMA KO SACH, MOHLAT MAANGO'],
  voteAt: 41.339,
  vote: 'Agla episode tumhare vote se banega',
};
