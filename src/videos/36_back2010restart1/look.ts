import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0.3;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'PART 1 • 2010',
  hudFn: (t: number) => t < 5.533 ? 'DUKAAN BIK GAYI?!  •  KAL TAALA!'
    : t < 18.29 ? 'JEB ₹500  •  KARZA ₹50,000  •  30 DIN!'
    : t < 25.589 ? 'PEHLA COUNTER KAL SUBAH!'
    : t < 32.703 ? 'KHARIDAAR KAL AAYEGA!'
    : 'JEB ₹500  •  30 DIN KA CHALLENGE!',
  cardsAt: 37.495,
  cards: ['A: PAPA KO SACH', 'B: RECHARGE COUNTER', 'C: KABIR SE MADAD'],
  voteAt: 37.894999999999996,
  vote: 'Agla episode tumhare vote se banega',
};
