import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0.3;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const OVERLAY = {
  badge: 'DEMO \u2022 PROPS DETAIL',
  hudFn: (_t: number) => 'TABLE \u2022 SHELF \u2022 CYCLE \u2022 TV \u2022 STD BOOTH',
  cardsAt: 99,
  cards: ['A: -', 'B: -', 'C: -'],
  voteAt: 99.4,
  vote: 'Agla episode tumhare vote se banega',
};
