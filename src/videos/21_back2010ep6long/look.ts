import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0.3;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'PART 6 \u2022 2010',
  hudFn: (t: number) => t < 213 ? 'JEB \u20B9650  \u2022  KARZA \u20B917,500  \u2022  5 DIN BAKI'
    : t < 226 ? 'JEB \u20B9450  \u2022  KARZA \u20B917,500  \u2022  COUNTER KHULA!'
    : t < 243 ? 'JEB \u20B9630  \u2022  KAMAI \u20B9180  \u2022  KARZA \u20B917,500'
    : t < 300 ? 'JEB \u20B9890  \u2022  KAMAI \u20B9440  \u2022  KARZA \u20B917,500'
    : t < 307 ? 'KAMAI \u20B9780!  \u2022  KARZA \u20B917,500  \u2022  5 DIN BAKI'
    : 'JEB \u20B9840  \u2022  KARZA \u20B917,500  \u2022  SHARMA KAL AAYEGA!',
  cardsAt: 475.285,
  cards: ['A: 75K THUKRAO, GUPTA SAATH', 'B: SETHI SE 1 LAKH MAANGO', 'C: SHARMA KO SACH, MOHLAT MAANGO'],
  voteAt: 475.685,
  vote: 'Agla episode tumhare vote se banega',
};
