import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0.3;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'PART 7 \u2022 2010',
  hudFn: (t: number) => t < 150 ? 'JEB ₹840  •  KARZA ₹17,500  •  SHARMA AAJ AAYA!'
    : t < 260 ? 'KAMAI ₹320  •  SHARMA SHAAM TAK!'
    : t < 340 ? 'KAMAI ₹730  •  KARZA ₹17,500'
    : t < 400 ? 'JEB ₹1,310  •  KAMAI ₹940  •  SETHI AA RAHA HAI!'
    : t < 460 ? 'SETHI SE ₹1,00,000 KI SHART!'
    : 'JEB ₹1,810  •  KARZA ₹13,000  •  TOKEN ₹5,000 KA JAAL!',
  cardsAt: 500.669,
  cards: ['A: TOKEN WAPAS, COUNTER SE LADHO', 'B: KAAGAZ PAR 30 DIN KI SHART', 'C: GUPTA KO POORA SACH BATAO'],
  voteAt: 501.06899999999996,
  vote: 'Agla episode tumhare vote se banega',
};
