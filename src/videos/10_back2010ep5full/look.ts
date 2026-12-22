import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0.3;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'PART 5 \u2022 2010',
  hud: 'JEB \u20B9650  \u2022  KARZA \u20B917,500  \u2022  6 DIN BAKI',
  cardsAt: 44.198,
  cards: ['A: OFFER THUKRAO', 'B: OFFER SUNO', 'C: GUPTA SE HAATH MILAO'],
  voteAt: 44.598,
  vote: 'Agla episode tumhare vote se banega',
};
