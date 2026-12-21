// LOOK - Agla Ep1: golden evening outside station/dhaba, StickVerse physics pack.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0.25;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'SERIES 1 \u2022 PART 1',
  hud: '\u20B91,000  \u2022  PHONE 3%  \u2022  INTERVIEW 14H',
  cardsAt: 30.26,
  cards: ['A: DHABA MEIN KAAM', 'B: STATION PAR RAAT', 'C: AJNABI PAR BHAROSA'],
  voteAt: 35.26,
  vote: 'Agla episode tumhare vote se banega',
};
