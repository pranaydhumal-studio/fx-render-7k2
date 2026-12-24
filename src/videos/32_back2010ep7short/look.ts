import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0.3;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'PART 7 \u2022 2010',
  hudFn: (t: number) => t < 12.35 ? 'JEB ₹840  •  KARZA ₹17,500  •  TAALA AAJ?!'
    : t < 16.265 ? 'JEB ₹1,310  •  KARZA ₹17,500  •  COUNTER CHALA!'
    : t < 28.022 ? 'SETHI ₹75,000?  •  ARJUN: ₹1,00,000!'
    : t < 33.48 ? 'TOKEN ₹5,000  •  KAAGAZ KAL SUBAH!'
    : 'JEB ₹1,810  •  KARZA ₹13,000  •  DOGUNA JAAL!',
  cardsAt: 38.976,
  cards: ['A: TOKEN WAPAS', 'B: 30 DIN SHART', 'C: GUPTA KO SACH'],
  voteAt: 39.376,
  vote: 'Agla episode tumhare vote se banega',
};
