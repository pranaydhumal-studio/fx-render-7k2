// LOOK - Agla Ep1: golden evening outside station/dhaba, StickVerse physics pack.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: ['hook','wash','sharma','shrug','shock'], centre: [0, 11.5] as [number, number], pool: [0, 0, 11.4] as [number, number, number],
  lamp: [0, 3.1, 11.3] as [number, number, number], lampPt: [0, 3.0, 11.3] as [number, number, number], cool: [-2.5, 2.4, 12.5] as [number, number, number], warm: [0, 3.0, 11.3] as [number, number, number]};
export const MOOD = (_f: number) => 0.25;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'MOTION FIX V4',
  hud: 'NO JUMP IDLE',
  cardsAt: 25.508,
  cards: ['A: SHART NIBHAUN', 'B: INTERVIEW BHAAGUN', 'C: CHOTU SE MADAD'],
  voteAt: 25.508,
  vote: 'Agla episode tumhare vote se banega',
};
